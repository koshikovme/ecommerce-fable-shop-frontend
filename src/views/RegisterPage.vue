<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth.ts'
import { useRouter } from 'vue-router'
import Navbar from '@/components/UI/Navbar.vue'

const email = ref('')
const username = ref('')
const password = ref('')
const store = useAuthStore()
const router = useRouter()

const register = async () => {
  try {
    await store.register(username.value, email.value, password.value)
    router.push('/')
  } catch (e) {
    alert('Registration failed')
  }
}
</script>

<template>
  <navbar />
  <div class="auth-container">
    <h2>Sign up</h2>
    <form @submit.prevent="register">
      <input type="text" placeholder="Username" v-model="username" required />
      <input type="email" placeholder="Email" v-model="email" required />
      <input type="password" placeholder="Password" v-model="password" required />
      <button type="submit">Register</button>
    </form>
    <p>Already have an account? <router-link to="/login">Login</router-link></p>
  </div>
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
}
</style>
