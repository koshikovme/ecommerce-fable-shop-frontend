import { setupServer } from "msw/node"
import { http, HttpResponse } from "msw"

export const server = setupServer(

  http.get("/api/v1/products", () =>
    HttpResponse.json([
      { id: "1", category: "shirts" },
      { id: "2", category: "pants" }
    ])
  ),

  http.get("/api/v1/products/category/:category", () =>
    HttpResponse.json([{ id: "1", category: "shirts" }])
  ),

  http.post("/api/v1/users/login", () =>
    HttpResponse.json({
      id: "u1",
      email: "test@mail.com",
      likedProductIds: [],
      purchasedProducts: []
    })
  )

)
