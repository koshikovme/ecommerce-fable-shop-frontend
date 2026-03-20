import { defineStore } from 'pinia'
import axios from 'axios'

// Тип одной покупки
interface Purchase {
  productId: string
  color: string
  size: string
}

// Тип пользователя
interface User {
  id?: string
  username?: string
  email: string
  password: string
  likedProductIds: string[]
  purchasedProducts: Purchase[]
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    isAuthenticated: false
  }),

  actions: {
    async register(username: string, email: string, password: string) {
      const res = await axios.post('/api/v1/users/register', {
        username,
        email,
        password
      })
      this.user = res.data
      this.isAuthenticated = true
      localStorage.setItem('user', JSON.stringify(this.user))
    },

    async login(email: string, password: string) {
      const res = await axios.post('/api/v1/users/login', {
        email,
        password
      })
      this.user = res.data
      this.isAuthenticated = true
      localStorage.setItem('user', JSON.stringify(this.user))
    },

    logout() {
      this.user = null
      this.isAuthenticated = false
      localStorage.removeItem('user')
    },

    loadFromStorage() {
      const user = localStorage.getItem('user')
      if (user) {
        this.user = JSON.parse(user)
        this.isAuthenticated = true
      }
    },

    async likeProduct(productId: string) {
      if (!this.user?.id) return
      const res = await axios.put(
        `/api/v1/users/${this.user.id}/like/${productId}`
      )
      this.user = res.data
      localStorage.setItem('user', JSON.stringify(this.user))
    },

    async purchaseProduct(purchase: { productId: string; color: string; size: string }) {
      if (!this.user?.id) return
      const res = await axios.post(
        `/api/v1/users/${this.user.id}/purchase`,
        purchase
      )
      this.user = res.data
      localStorage.setItem('user', JSON.stringify(this.user))
    },

    async fetchRecommendations() {
      if (!this.user?.id) return []
      const res = await axios.get(
        `/api/v1/recommendations/${this.user.id}`
      )
      return res.data
    },


    // ✅ универсальный метод для обновления user
    setUser(newUser: User | null) {
      this.user = newUser
      this.isAuthenticated = !!newUser
      if (newUser) localStorage.setItem('user', JSON.stringify(newUser))
      else localStorage.removeItem('user')
    }
  }
})
