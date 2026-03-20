<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{
  images: string[] | string
}>()

const images = computed(() => Array.isArray(props.images) ? props.images : [props.images])
const current = ref(0)

const next = () => current.value = (current.value + 1) % images.value.length
const prev = () => current.value = (current.value - 1 + images.value.length) % images.value.length
</script>

<template>
  <div class="fable-slider">
    <transition-group name="fade" tag="div" class="slides">
      <img
        v-for="(img, idx) in images"
        v-show="idx === current"
        :key="idx"
        :src="img"
        alt="product image"
        class="slide"
      />
    </transition-group>

    <!-- Стрелки -->
    <button class="arrow left" @click="prev">
      <svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg>
    </button>

    <button class="arrow right" @click="next">
      <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg>
    </button>
  </div>
</template>

<style scoped lang="scss">
.fable-slider {
  position: relative;
  width: 100%;
  height: auto;
  overflow: hidden;
  background: #f7f7f7;

  .slide {
    width: 100%;
    height: auto;
    display: block;
    object-fit: contain;
    transition: opacity 0.6s ease;
  }

  /* === Стрелки === */
  .arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 20; // гарантирует, что стрелка над соседними блоками
    background: rgba(255, 255, 255, 0.9);
    border: none;
    border-radius: 50%;
    width: 44px;
    height: 44px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;

    svg {
      width: 22px;
      height: 22px;
      stroke: #000;
      stroke-width: 2.2;
      fill: none;
    }

    &:hover {
      transform: translateY(-50%) scale(1.08);
      background: #fff;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
    }

    &.left {
      left: 25px;
    }

    &.right {
      right: 25px;
    }
  }

  /* === Анимация fade === */
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.8s ease;
  }

  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
}
</style>
