<script setup lang="ts">
import { useClothingStore } from '@/stores/store.ts'
import { useRoute } from 'vue-router'
import Navbar from '@/components/UI/Navbar.vue'
import Slider from '@/components/UI/Slider.vue'
import { onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/auth.ts'
import axios from 'axios'

const clothingStore = useClothingStore()
const route = useRoute()
const auth = useAuthStore()


const item = ref<any>(null)
const loading = ref(false)

// выбранные пользователем опции
const selectedColor = ref<string | null>(null)
const selectedSize = ref<string | null>(null)

// покупка
const buyNow = async () => {
  if (!item.value) return alert('Item not found')
  if (!auth.isAuthenticated) return alert('Please log in first')

  if (!selectedColor.value || !selectedSize.value) {
    return alert('Please select color and size before buying')
  }

  const purchase = {
    productId: item.value.id,
    color: selectedColor.value,
    size: selectedSize.value
  }

  await auth.purchaseProduct(purchase)
  alert('Purchase successful!')
}


onMounted(async () => {
  const id = route.params.id as string
  const found = clothingStore.clothing.find(i => String(i.id) === id)
  if (found) {
    item.value = found
    return
  }

  try {
    loading.value = true
    const res = await axios.get(`/api/v1/products/${id}`)
    item.value = res.data
  } catch (err) {
    console.error('Failed to fetch product:', err)
  } finally {
    loading.value = false
  }
})


defineOptions({
  name: 'ClothingItemDetails'
})
</script>

<template>
  <navbar/>
  <div class="clothing-item-details" v-if="item">
    <slider class="slider" :images="item.imageUrls" />

    <div class="options">
      <div class="header">
        <h2>{{ item.name }}</h2>
        <h3 class="price">€{{ item.price }}</h3>
      </div>

      <!-- Цвета -->
      <div class="colors">
        <h4>Choose Color:</h4>
        <div class="color-list">
          <div
            v-for="color in ['beige','black','lilac','green','grey','brown','orche','darkgreen']"
            :key="color"
            class="color"
            :class="[color, { selected: selectedColor === color }]"
            @click="selectedColor = color"
          ></div>
        </div>
      </div>

      <!-- Размеры -->
      <div class="sizes">
        <h4>Choose Size:</h4>
        <div
          v-for="size in ['XS', 'S', 'M', 'L', 'XL']"
          :key="size"
          class="size"
          :class="{ selected: selectedSize === size }"
          @click="selectedSize = size"
        >
          <span>{{ size }}</span>
        </div>
      </div>

      <!-- Кнопка покупки -->
      <div class="btns">
        <button @click="buyNow"><span>Buy Now</span></button>
      </div>

      <!-- Информация -->
      <div class="info">
        <div class="info-selector">
          <p>Product Info</p>
          <p>Size</p>
          <p>Details</p>
          <p>Delivery & Returns</p>
        </div>
        <div class="text">
          <p>
            Jacket made of a loose fit makes the product a universal element of the upper layer.
            Two patch pockets and one hidden pocket. Branded lining with FABLE pattern.
            Shoulder pads of medium rigidity for shaping.
          </p>
        </div>
      </div>
    </div>
  </div>

  <div v-else>
    <p>Товар не найден</p>
  </div>
</template>

<style scoped lang="scss">
.clothing-item-details {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 20px;
  margin: 20px;
  padding: 20px;

  .slider {
    grid-column: 1 / 7;
  }

  .options {
    grid-column: 7 / 12;

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .price {
      color: #333;
    }

    h4 {
      margin: 15px 0 10px;
      font-size: 0.95rem;
      color: #444;
    }

    /* === Цвета === */
    .color-list {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;

      .color {
        height: 32px;
        width: 32px;
        border-radius: 50%;
        border: 1px solid #aaa;
        cursor: pointer;
        transition: transform 0.2s, border 0.2s;

        &.selected {
          transform: scale(1.15);
          border: 2px solid #000;
        }

        &.beige { background-color: beige; }
        &.black { background-color: black; }
        &.lilac { background-color: mediumpurple; }
        &.green { background-color: mediumseagreen; }
        &.grey { background-color: gray; }
        &.brown { background-color: brown; }
        &.orche { background-color: orange; }
        &.darkgreen { background-color: darkgreen; }
      }
    }

    /* === Размеры === */
    .sizes {
      display: flex;
      gap: 10px;
      margin-top: 20px;
      flex-wrap: wrap;

      .size {
        border: 1px solid rgba(0, 0, 0, 0.3);
        padding: 10px 15px;
        min-width: 40px;
        text-align: center;
        cursor: pointer;
        transition: 0.2s;

        &.selected {
          border-color: #000;
          background: #000;
          color: white;
        }

        span {
          font-weight: 500;
        }
      }
    }

    /* === Кнопка покупки === */
    .btns {
      margin-top: 25px;

      button {
        width: 200px;
        height: 45px;
        background-color: #000;
        color: white;
        border: none;
        cursor: pointer;
        transition: background 0.3s ease;
        letter-spacing: 0.5px;

        &:hover {
          background-color: #333;
        }

        span {
          font-size: 1rem;
          font-weight: 600;
        }
      }
    }

    .info {
      margin-top: 30px;

      .info-selector {
        display: flex;
        gap: 20px;
        font-weight: 500;
        color: #555;
      }

      .text {
        margin-top: 10px;
        color: #666;
        line-height: 1.5;
      }
    }
  }
}
</style>
