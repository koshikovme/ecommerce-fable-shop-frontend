import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router"
import { useAuthStore } from "@/stores/auth"

const routes: RouteRecordRaw[] = [
  // ✅ Home
  {
    path: "/",
    name: "home",
    component: () => import("../views/HomePage.vue"), // lazy
  },
  {
    path: "/clothing",
    name: "clothing-all",
    component: () => import("../views/ClothingPage.vue"),
  },
  {
    path: "/clothing/category/:category",
    name: "clothing-category",
    component: () => import("../views/ClothingPage.vue"),
    props: true,
  },
  {
    path: "/clothing/collections/:collection",
    name: "clothing-collection",
    component: () => import("../views/ClothingPage.vue"),
    props: true,
  },

  {
    path: "/clothing/item/:id",
    name: "clothing-item",
    component: () => import("../components/UI/ClothingItemDetails.vue"),
    props: true,
  },

  {
    path: "/search",
    name: "search",
    component: () => import("../views/SearchPage.vue"),
  },

  {
    path: "/login",
    name: "login",
    component: () => import("../views/LoginPage.vue"),
    meta: { guestOnly: true },
  },
  {
    path: "/register",
    name: "register",
    component: () => import("../views/RegisterPage.vue"),
    meta: { guestOnly: true },
  },

  // Protected + Nested area: /account/*
  {
    path: "/account",
    component: () => import("@/layouts/AccountLayout.vue"), // lazy layout
    meta: { requiresAuth: true },
    children: [
      { path: "", redirect: { name: "account-overview" } },

      // можно использовать твой ProfilePage как overview
      {
        path: "overview",
        name: "account-overview",
        component: () => import("../views/ProfilePage.vue"),
      },

      // ✅ Complex form (будет ниже)
      {
        path: "checkout",
        name: "account-checkout",
        component: () => import("../views/CheckoutPage.vue"),
      },
    ],
  },

  // ✅ Backward compatibility: /profile -> /account/overview
  {
    path: "/profile",
    redirect: { name: "account-overview" },
  },

  // ✅ 404
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () => import("../views/NotFoundPage.vue"),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

// --- ✅ Global guards: protected + guestOnly ---
let authLoaded = false

router.beforeEach((to) => {
  const auth = useAuthStore()

  if (!authLoaded) {
    // у тебя в auth.ts есть loadFromStorage()
    auth.loadFromStorage()
    authLoaded = true
  }

  const requiresAuth = to.matched.some((r) => r.meta?.requiresAuth)
  if (requiresAuth && !auth.isAuthenticated) {
    return {
      name: "login",
      query: { redirect: to.fullPath },
    }
  }

  const guestOnly = to.matched.some((r) => r.meta?.guestOnly)
  if (guestOnly && auth.isAuthenticated) {
    return { name: "home" }
  }
})

export default router
