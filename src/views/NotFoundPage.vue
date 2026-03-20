<script setup lang="ts">
defineOptions({ name: "NotFoundPage" })
</script>

<template>
  <div class="nf">
    <h1>404</h1>
    <p>Page not found</p>

    <div class="actions">
      <router-link to="/" class="btn">Go Home</router-link>
      <router-link to="/clothing" class="btn secondary">Open Catalog</router-link>
    </div>
  </div>
</template>

<style scoped>
.nf {
  min-height: 60vh;
  display: grid;
  place-content: center;
  gap: 10px;
  text-align: center;
  padding: 24px;
}
h1 { font-size: 64px; margin: 0; }
p { opacity: 0.8; margin: 0; }
.actions { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; margin-top: 10px; }
.btn {
  padding: 10px 14px;
  background: #111;
  color: #fff;
  text-decoration: none;
  border-radius: 8px;
}
.secondary { background: #444; }
</style>
