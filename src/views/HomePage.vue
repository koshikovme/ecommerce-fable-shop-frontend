<template>
  <div class="home">
    <navbar />
    <jumbotron />

    <section class="recommended">
      <clothing-list
        v-if="!loading && recommendations.length"
        :items="recommendations"
        :category="null"
        :collection="null"
        :title="'Recommended for You'"
      />
      <div v-else-if="loading" class="loading">Loading recommendations...</div>
      <div v-else class="empty">No recommendations yet — like some products!</div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Navbar from '@/components/UI/Navbar.vue'
import Jumbotron from '@/components/UI/Jumbotron.vue'
import ClothingList from '@/components/UI/ClothingList.vue'
import { useAuthStore } from '@/stores/auth.ts'
import axios from 'axios'

const auth = useAuthStore()
const recommendations = ref<any[]>([])
const loading = ref(false)

onMounted(async () => {
  if (!auth.user?.id) return
  loading.value = true
  try {
    const res = await axios.get(
      `/api/v1/recommendations/${auth.user.id}`
    )
    recommendations.value = res.data
  } catch (err) {
    console.error('Failed to load recommendations', err)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped lang="scss">

.recommended {
  h2 {
    font-size: 1.8rem;
    font-weight: 600;
  }

  .loading,
  .empty {
    color: #666;
    font-style: italic;
  }
}
</style>
