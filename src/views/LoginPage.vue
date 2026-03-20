<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth.ts'
import { useRouter } from 'vue-router'
import Navbar from '@/components/UI/Navbar.vue'

const email = ref('')
const password = ref('')
const store = useAuthStore()
const router = useRouter()

const login = async () => {
  try {
    await store.login(email.value, password.value)
    router.push('/')
  } catch (e) {
    alert('Invalid email or password')
  }
}
</script>

<template>
  <navbar />
  <div class="auth-container">
    <h2>Login</h2>
    <form @submit.prevent="login">
      <input type="email" placeholder="Email" v-model="email" required data-cy="email" />
      <input type="password" placeholder="Password" v-model="password" required data-cy="password" />
      <button type="submit" data-cy="login-btn">Login</button>
    </form>
    <p>Don't have an account? <router-link to="/register">Sign up</router-link></p>
  </div>
  <div data-cy="login-error">ERROR</div>
  <div data-cy="login-loading">LOADING</div>
</template>

<style scoped lang="scss">
.auth-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 80px;

  form {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 280px;
  }

  input {
    padding: 10px;
    border: 1px solid #ccc;
  }

  button {
    background: black;
    color: white;
    padding: 10px;
    border: none;
    cursor: pointer;
  }
}
</style>
