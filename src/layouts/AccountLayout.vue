<template>
  <div class="wrap">
    <navbar/>
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.wrap { max-width: 1200px; margin: 0 auto; padding: 16px; }
.top { display: flex; align-items: center; gap: 16px; justify-content: space-between; }
.tabs { display: flex; gap: 12px; }
.content { margin-top: 16px; }
.logo { font-weight: 700; text-decoration: none; }
</style>
<script setup lang="ts">
import Navbar from '@/components/UI/Navbar.vue'
</script>
