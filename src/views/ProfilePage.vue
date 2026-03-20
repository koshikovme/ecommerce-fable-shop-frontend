<script setup lang="ts">
import { onMounted, ref } from 'vue'
import Navbar from '@/components/UI/Navbar.vue'
import { useAuthStore } from '@/stores/auth.ts'
import { useClothingStore } from '@/stores/store.ts'

const auth = useAuthStore()
const clothingStore = useClothingStore()
const recommendations = ref([])

onMounted(async () => {
  if (!clothingStore.clothing.length) {
    await clothingStore.fetchAllClothing()
  }

  if (auth.isAuthenticated) {
    recommendations.value = await auth.fetchRecommendations()
  }
})
</script>

<template>

  <div class="profile-page" v-if="auth.user">
    <div class="user-info">
      <h2>👤 {{ auth.user.username }}</h2>
      <p>{{ auth.user.email }}</p>
    </div>

    <!-- Liked Items -->
    <div class="section">
      <h3>❤️ Liked Items</h3>
      <div v-if="auth.user.likedProductIds?.length" class="items-grid">
        <div
          v-for="id in auth.user.likedProductIds"
          :key="id"
          class="card"
        >
          <img
            :src="clothingStore.clothing.find(p => p.id === id)?.imageUrls?.[0]"
            alt="product"
          />
          <p class="name">{{ clothingStore.clothing.find(p => p.id === id)?.name }}</p>
          <p class="price">€{{ clothingStore.clothing.find(p => p.id === id)?.price }}</p>
        </div>
      </div>
      <p v-else class="empty">No liked items yet.</p>
    </div>

    <!-- Purchases -->
    <div class="section">
      <h3>My Purchases</h3>
      <div v-if="auth.user.purchasedProducts?.length" class="items-grid">
        <div
          v-for="(purchase, index) in auth.user.purchasedProducts"
          :key="index"
          class="card"
        >
          <img
            :src="clothingStore.clothing.find(p => p.id === purchase.productId)?.imageUrls?.[0]"
            alt="product"
          />
          <p class="name">{{ clothingStore.clothing.find(p => p.id === purchase.productId)?.name }}</p>
          <p class="details">
            <span>Color: {{ purchase.color }}</span> |
            <span>Size: {{ purchase.size }}</span>
          </p>
          <p class="price">€{{ clothingStore.clothing.find(p => p.id === purchase.productId)?.price }}</p>
        </div>
      </div>
      <p v-else class="empty">You haven't purchased anything yet.</p>
    </div>

    <!-- Recommendations -->
    <div class="section">
      <h3>Recommended for You</h3>
      <div v-if="recommendations.length" class="items-grid">
        <div
          v-for="item in recommendations"
          :key="item.id"
          class="card"
        >
          <img :src="item.imageUrls?.[0]" alt="product" />
          <p class="name">{{ item.name }}</p>
          <p class="price">€{{ item.price }}</p>
        </div>
      </div>
      <p v-else class="empty">No recommendations yet — like some products!</p>
    </div>

  </div>

  <div v-else class="not-logged-in">
    <h2>Please log in to view your profile</h2>
  </div>
</template>

<style scoped lang="scss">
.profile-page {
  padding: 40px;
  max-width: 1200px;
  margin: 0 auto;

  .user-info {
    text-align: center;
    margin-bottom: 40px;

    h2 {
      font-size: 2rem;
      margin-bottom: 10px;
    }

    p {
      color: #777;
    }
  }

  .section {
    margin-bottom: 40px;

    h3 {
      font-size: 1.4rem;
      margin-bottom: 20px;
      border-bottom: 1px solid #ddd;
      padding-bottom: 10px;
    }

    .items-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 20px;

      .card {
        border: 1px solid #eee;
        padding: 15px;
        border-radius: 10px;
        text-align: center;
        transition: transform 0.2s;

        &:hover {
          transform: translateY(-3px);
        }

        img {
          width: 100%;
          height: 250px;
          object-fit: cover;
          border-radius: 8px;
        }

        .name {
          margin-top: 10px;
          font-weight: 600;
          color: #333;
        }

        .details {
          font-size: 0.9rem;
          color: #777;
        }

        .price {
          font-weight: bold;
          margin-top: 5px;
          color: #000;
        }
      }
    }

    .empty {
      text-align: center;
      color: #888;
      font-style: italic;
    }
  }

  .not-logged-in {
    text-align: center;
    margin-top: 100px;
    color: #555;
  }
}
</style>
