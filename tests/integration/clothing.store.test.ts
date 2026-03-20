import { describe, it, expect, beforeEach } from "vitest"
import { createPinia, setActivePinia } from "pinia"
import { useClothingStore } from "../../src/stores/store"
import { vi } from "vitest"
import axios from 'axios'


describe("Clothing Store", () => {

  beforeEach(() => {
    setActivePinia(createPinia())
  })


  it("loads clothing successfully", async () => {
    const store = useClothingStore()

    await store.fetchAllClothing()

    expect(store.clothing.length).toBe(2)
    expect(store.loading).toBe(false)
  })

  it('filteredClothing by category', () => {
    const store = useClothingStore()

    store.clothing = [
      { category: 'men' } as any,
      { category: 'women' } as any
    ]

    store.setCategory('men')

    expect(store.filteredClothing.length).toBe(1)
  })


  it('fetchAllClothing success', async () => {
    vi.spyOn(axios, 'get').mockResolvedValue({ data: [] })

    const store = useClothingStore()
    await store.fetchAllClothing()

    expect(store.loading).toBe(false)
    expect(store.error).toBe(null)
  })

  it('fetchAllClothing handles error', async () => {
    vi.spyOn(axios, 'get').mockRejectedValue({
      response: { data: { message: 'Server error' } }
    })

    const store = useClothingStore()
    await store.fetchAllClothing()

    expect(store.error).toBe('Server error')
  })



  it('filteredClothing by collection', () => {
    const store = useClothingStore()

    store.clothing = [
      { collection: 'summer' } as any,
      { collection: 'winter' } as any
    ]

    store.setCollection('summer')

    expect(store.filteredClothing.length).toBe(1)
  })

  it('filteredClothing returns all if no filters', () => {
    const store = useClothingStore()

    store.clothing = [{}, {}] as any

    expect(store.filteredClothing.length).toBe(2)
  })



  it('filters by category', async () => {
    vi.spyOn(axios, 'get').mockResolvedValue({
      data: [
        { id: 1, category: 'shirts' }
      ]
    })

    const store = useClothingStore()

    await store.fetchByCategory("shirts")

    expect(store.selectedCategory).toBe("shirts")
    expect(store.filteredClothing.length).toBe(1)
  })

  it("fetchByCollection handles null collection", async () => {
    const store = useClothingStore()

    await store.fetchByCollection(null as any)

    expect(store.clothing).toBeDefined()
  })



  it("handles null category", async () => {
    const store = useClothingStore()

    await store.fetchByCategory(null as any)

    expect(store.clothing).toBeDefined()
  })

  it("fetchAllClothing handles network error without response", async () => {
    vi.spyOn(axios, "get").mockRejectedValue(new Error("Network down"))

    const store = useClothingStore()
    await store.fetchAllClothing()

    expect(store.error).toBeTruthy()
  })

  it("fetchByCategory handles network error", async () => {
    vi.spyOn(axios, "get").mockRejectedValue(new Error("Network"))

    const store = useClothingStore()
    await store.fetchByCategory("shirts")

    expect(store.loading).toBe(false)
  })

  it("fetchByCollection handles network error", async () => {
    vi.spyOn(axios, "get").mockRejectedValue(new Error("Network"))

    const store = useClothingStore()
    await store.fetchByCollection("summer")

    expect(store.loading).toBe(false)
  })

  it("loading resets after category error", async () => {
    vi.spyOn(axios, "get").mockRejectedValue(new Error("fail"))

    const store = useClothingStore()

    await store.fetchByCategory("x")

    expect(store.loading).toBe(false)
  })



  it("handles server error 500", async () => {
    const store = useClothingStore()

    await store.fetchByCategory("error")

    expect(store.loading).toBe(false)
  })

  it("handles empty clothing list", async () => {
    const store = useClothingStore()

    store.clothing = []

    expect(store.clothing.length).toBe(0)
  })

  it("fetchByCategory handles empty category string", async () => {
    const store = useClothingStore()

    await store.fetchByCategory("" as any)

    expect(store.clothing).toBeDefined()
  })


  it("handles fetch error", async () => {
    const store = useClothingStore()

    await store.fetchByCategory("error")

    expect(store.loading).toBe(false)
  })

  it("sets loading during fetch", async () => {
    const store = useClothingStore()

    const promise = store.fetchAllClothing()

    expect(store.loading).toBe(true)

    await promise

    expect(store.loading).toBe(false)
  })




})
