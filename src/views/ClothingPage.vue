<script setup lang="ts">
import { onMounted, watch } from "vue";
import Navbar from "@/components/UI/Navbar.vue";
import ClothingList from "@/components/UI/ClothingList.vue";
import { useClothingStore } from "@/stores/store.ts";
import { useRoute } from "vue-router";

const route = useRoute();
const store = useClothingStore();

// функция для загрузки товаров
async function loadProducts() {
  const category = route.params.category as string | undefined;
  const collection = route.params.collection as string | undefined;

  if (category && category !== "all") {
    await store.fetchByCategory(category);
  } else if (collection) {
    await store.fetchByCollection(collection);
  } else {
    await store.fetchAllClothing();
  }
}

onMounted(loadProducts);

// ✅ при смене маршрута перезагружаем данные
watch(
  () => route.fullPath,
  async () => {
    await loadProducts();
  }
);
</script>

<template>
  <navbar />
  <div v-if="store.loading" data-cy="skeleton">
    Loading...
  </div>

  <div v-else-if="store.error" data-cy="error">
    error
  </div>

  <clothing-list
    v-else-if="store.filteredClothing.length"
    :items="store.filteredClothing"
    :category="store.selectedCategory"
    :collection="store.selectedCollection"
    :title="'Jackets KLS'"
  />

  <div v-else>
    No products found
  </div>


</template>



<style scoped lang="scss"></style>
