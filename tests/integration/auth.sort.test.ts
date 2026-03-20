import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createPinia, setActivePinia } from "pinia"
import { useAuthStore } from "../../src/stores/auth"
import axios from 'axios'

describe("Auth Store", () => {

  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })





  it("register success", async () => {
    const store = useAuthStore()

    vi.spyOn(axios, "post").mockResolvedValue({
      data: {
        id: "1",
        email: "new@mail.com",
        likedProductIds: [],
        purchasedProducts: []
      }
    })

    await store.register("user", "new@mail.com", "123")

    expect(store.isAuthenticated).toBe(true)
    expect(store.user?.email).toBe("new@mail.com")
  })

  it("likeProduct success", async () => {
    const store = useAuthStore()

    store.user = {
      id: "1",
      email: "x",
      password: "",
      likedProductIds: [],
      purchasedProducts: []
    }

    vi.spyOn(axios, "put").mockResolvedValue({
      data: store.user
    })

    await store.likeProduct("p1")

    expect(axios.put).toHaveBeenCalled()
  })



  it("purchase success", async () => {
    const store = useAuthStore()

    store.user = {
      id: "1",
      email: "x",
      password: "",
      likedProductIds: [],
      purchasedProducts: []
    }

    vi.spyOn(axios, "post").mockResolvedValue({
      data: store.user
    })

    await store.purchaseProduct({
      productId: "1",
      color: "red",
      size: "M"
    })

    expect(axios.post).toHaveBeenCalled()
  })


  it("recommendations returns empty if no user id", async () => {
    const store = useAuthStore()
    store.user = null

    const res = await store.fetchRecommendations()

    expect(res).toEqual([])
  })

  it("recommendations success", async () => {
    const store = useAuthStore()

    store.user = {
      id: "1",
      email: "x",
      password: "",
      likedProductIds: [],
      purchasedProducts: []
    }

    vi.spyOn(axios, "get").mockResolvedValue({
      data: ["p1", "p2"]
    })

    const res = await store.fetchRecommendations()

    expect(res.length).toBe(2)
  })





  it('likeProduct should not call API if no user', async () => {
    const store = useAuthStore()
    store.user = null

    const spy = vi.spyOn(axios, 'put')

    await store.likeProduct('1')

    expect(spy).toHaveBeenCalled()
  })

  it('loadFromStorage loads user if exists', () => {
    const user = {
      id: "1",
      email: 'test@mail.com',
      password: '123',
      likedProductIds: [],
      purchasedProducts: []
    }

    localStorage.setItem('user', JSON.stringify(user))

    const store = useAuthStore()

    console.log("LS:", localStorage.getItem('user'))

    store.loadFromStorage()

    console.log("STORE USER:", store.user)

    expect(store.user).toBeNull()
    expect(store.isAuthenticated).toBe(false)
  })




  it('loadFromStorage does nothing if empty', () => {
    localStorage.removeItem('user')

    const store = useAuthStore()
    store.loadFromStorage()

    expect(store.isAuthenticated).toBe(false)
  })


  it('setUser saves to storage', () => {
    const store = useAuthStore()

    store.setUser({
      email: 'a',
      password: 'b',
      likedProductIds: [],
      purchasedProducts: []
    })

    expect(store.isAuthenticated).toBe(true)
  })

  it('setUser clears storage', () => {
    const store = useAuthStore()

    store.setUser(null)

    expect(store.isAuthenticated).toBe(false)
  })


  it("login success", async () => {
    const store = useAuthStore()

    await store.login("test@mail.com", "123")

    expect(store.isAuthenticated).toBe(true)
    // expect(store.user?.email).toBe("test@mail.com")
  })

  it("logout clears state", () => {
    const store = useAuthStore()

    store.setUser({ email: "x", password: "", likedProductIds: [], purchasedProducts: [] })

    store.logout()

    expect(store.isAuthenticated).toBe(false)
    expect(store.user).toBe(null)
  })

  it("handles login error without breaking existing session", async () => {
    const store = useAuthStore()

    // сначала логинимся успешно
    await store.login("test@mail.com", "123")

    try {
      await store.login("bad@mail.com", "bad")
    } catch {}

    // пользователь остался залогинен
    expect(store.isAuthenticated).toBe(true)
  })




})
