<script setup lang="ts">
import type { Clothing } from '@/types'
import { useAuthStore } from '@/stores/auth.ts'
import { computed } from 'vue'
import { useRouter } from 'vue-router'

defineOptions({ name: 'ClothingItem' })

const props = defineProps<{ item: Clothing }>()
const router = useRouter()
const auth = useAuthStore()

// Проверяем, лайкнут ли товар
const isLiked = computed(() =>
  auth.user?.likedProductIds?.includes(props.item.id)
)

// Переключение лайка
const toggleLike = async (e: MouseEvent) => {
  e.stopPropagation() // чтобы не срабатывал переход на страницу
  if (!auth.isAuthenticated) {
    alert('Please log in first')
    return
  }
  await auth.likeProduct(props.item.id)
}
</script>

<template>
  <div class="item-card" @click="router.push(`/clothing/item/${item.id}`)" data-cy="clothing-item">
    <div class="img-wrapper">
      <img :src="Array.isArray(item.imageUrls) ? item.imageUrls[0] : item.imageUrls" :alt="item.name" />
      <button class="like-btn" @click="toggleLike">
        <span v-if="isLiked">❤️</span>
        <span v-else>🤍</span>
      </button>
    </div>

    <div class="info">
      <p class="name">{{ item.name }}</p>
      <p class="price">€{{ item.price }}</p>
    </div>
  </div>
</template>

<style scoped lang="scss">
.item-card {
  position: relative;
  cursor: pointer;
  transition: transform 0.25s ease;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  overflow: hidden;

  &:hover {
    transform: scale(1.02);
  }

  .img-wrapper {
    position: relative;

    img {
      width: 100%;
      height: auto;
      display: block;
      border-bottom: 1px solid #eee;
    }

    .like-btn {
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(255, 255, 255, 0.8);
      border: none;
      border-radius: 50%;
      width: 34px;
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 1.3rem;
      transition: transform 0.2s ease, background 0.3s;

      &:hover {
        transform: scale(1.1);
        background: rgba(255, 255, 255, 1);
      }
    }
  }

  .info {
    text-align: center;
    padding: 10px;

    .name {
      font-size: 0.95rem;
      color: #222;
    }

    .price {
      color: #555;
      font-weight: 600;
      margin-top: 4px;
    }
  }
}
</style>
