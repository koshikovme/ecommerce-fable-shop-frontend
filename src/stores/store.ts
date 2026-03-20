import { defineStore } from "pinia";
import type { Clothing } from "@/types";
import axios from "axios";

export const useClothingStore = defineStore("clothing", {
  state: () => ({
    clothing: [] as Clothing[],
    selectedCategory: null as string | null,
    selectedCollection: null as string | null,
    loading: false,
    error: null as string | null
  }),

  getters: {
    filteredClothing(state): Clothing[] {
      if (state.selectedCategory) {
        return state.clothing.filter(
          item => item.category?.toLowerCase() === state.selectedCategory?.toLowerCase()
        );
      }
      if (state.selectedCollection) {
        return state.clothing.filter(
          item => item.collection?.toLowerCase() === state.selectedCollection?.toLowerCase()
        );
      }
      return state.clothing;
    },
  },

  actions: {
    async fetchAllClothing() {
      this.loading = true;
      this.error = null;
      try {
        const res = await axios.get("/api/v1/products");
        this.clothing = res.data;
      } catch (err: any) {
        this.error =
          err?.response?.data?.message ||
          err?.message ||
          "Unknown error";
      } finally {
        this.loading = false;
      }
    },

    async fetchByCategory(category: string) {
      this.loading = true
      this.error = null
      try {
        const res = await axios.get(`/api/v1/products/category/${category}`)
        this.clothing = res.data
        this.setCategory(category)
      } catch (err: any) {
        this.error =
          err?.response?.data?.message ||
          err?.message ||
          "Unknown error"
      } finally {
        this.loading = false
      }
    },


    async fetchByCollection(collection: string) {
      this.loading = true;
      try {
        const res = await axios.get(`/api/v1/products/collection/${collection}`);
        this.clothing = res.data;

        this.setCollection(collection);
      } catch (err: any) {
        this.error =
          err?.response?.data?.message ||
          err?.message ||
          "Unknown error"
      } finally {
        this.loading = false;
      }
    },

    setCategory(category: string | null) {
      this.selectedCategory = category;
      this.selectedCollection = null;
    },

    setCollection(collection: string | null) {
      this.selectedCollection = collection;
      this.selectedCategory = null;
    },

    clearFilters() {
      this.selectedCategory = null;
      this.selectedCollection = null;
    },
  },
});
