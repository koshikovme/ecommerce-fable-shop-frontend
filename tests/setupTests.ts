import { beforeAll, afterAll, afterEach } from "vitest"
import { server } from "./msw/server"

Object.defineProperty(window, "localStorage", {
  value: {
    getItem: () => null,
    setItem: () => null,
    removeItem: () => null,
    clear: () => null
  }
})


beforeAll(() => {
  if (!window.Cypress) {
    server.listen()
  }
})
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
