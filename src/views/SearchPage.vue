<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import Navbar from '@/components/UI/Navbar.vue'
import ClothingList from '@/components/UI/ClothingList.vue'

const route = useRoute()
const results = ref([])
const loading = ref(false)

onMounted(async () => {
  const query = route.query.query as string
  if (!query) return
  loading.value = true
  try {
    const res = await axios.get(`/api/v1/products/search?query=${query}`)
    results.value = res.data
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <navbar />
  <div class="search-page">
    <h2>Search Results</h2>
    <p v-if="loading">Searching...</p>

    <clothing-list
      v-if="!loading && results.length"
      :items="results"
      :category="null"
      :collection="null"
    />

    <p v-else-if="!loading && !results.length">No products found.</p>
  </div>
</template>

<style scoped lang="scss">
.search-page {
  padding: 20px;
  text-align: center;
  h2 {
    margin-bottom: 20px;
  }
}
</style>
