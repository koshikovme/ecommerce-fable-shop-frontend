<script setup lang="ts">
import type { Clothing } from '@/types'
import { computed } from 'vue'

const props = defineProps<{
  items: Clothing[]
  category: string | null
  collection: string | null
  title: string | 'Jackets KLS'
}>()

defineOptions({ name: 'ClothingList' })

const items = computed(() => props.items)

console.log('Reactive items:', items)
</script>

<template>
  <div class="main" data-cy="clothing-list">
    <h1 v-if="category" class="title">FABLE OF {{ category.toUpperCase() }}</h1>
    <h1 v-else-if="collection">FABLE OF {{ collection.toUpperCase() }}</h1>
    <div class="menu">
      <h3 data-cy="shorts-title">{{ title }}</h3>
      <div class="sort-by">
        <span class="label"><h3>Sort by</h3></span>
        <select>
          <option value="">New</option>
        </select>
      </div>
    </div>
    <div class="clothing-list">
      <clothing-item
        v-for="item in items"
        :key="item.id"
        :item="item"
        data-cy="clothing-item"/>
    </div>
  </div>
  <div v-if="items.length === 0" data-cy="skeleton">
    Loading...
  </div>
</template>

<style scoped lang="scss">
.main {
  width: 100%;
}
.clothing-list {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr; // 3 columns
  grid-template-rows: auto auto auto;

  @media (max-width: 768px) {
    display: grid;
    grid-template-columns: 1fr 1fr; // 2 columns
    grid-template-rows: auto auto;
  }
}

h1 {
  text-align: center;
}

.clothing-list > * {
  margin: 10px;

  @media (max-width: 768px) {
    margin: 20px;
  }
}

.sort-by {
  display: flex;
  align-items: center;
  justify-content: right;
  gap: 10px;

  .label {
    color: #000; // чёрный
  }

  .custom-select {
    .value {
      margin-left: 10px;
      color: #888; // серый
    }

    .arrow {
      color: #888;
    }
  }
}

.menu {
  margin: 10px;
  display: grid;

  h3 {
    grid-column-start: 1;
    grid-column-end: 7;
  }

  .sort-by {
    grid-column-start: 12;
    grid-column-end: 12;
  }
}
</style>
