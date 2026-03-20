<script setup lang="ts">
import { computed, reactive, ref, watch } from "vue"
import { useAuthStore } from "@/stores/auth"
import axios from "axios"

type Delivery = "courier" | "pickup"
type Payment = "card" | "cash"

const auth = useAuthStore()

const form = reactive({
  fullName: "",
  email: auth.user?.email ?? "",
  phone: "",
  city: "",
  address: "",
  postalCode: "",
  delivery: "courier" as Delivery,
  payment: "card" as Payment,
  promoCode: "",
  agree: false,
})

const errors = reactive<Record<string, string>>({})
const submitting = ref(false)

const promoStatus = ref<"idle" | "checking" | "valid" | "invalid">("idle")
const promoMessage = ref("")
let promoTimer: any = null

async function validatePromoCodeAsync(code: string) {
  const trimmed = code.trim()
  if (!trimmed) {
    promoStatus.value = "idle"
    promoMessage.value = ""
    return
  }

  promoStatus.value = "checking"
  promoMessage.value = "Checking promo..."

  try {
    const res = await axios.get(`/api/v1/promocodes/validate?code=${encodeURIComponent(trimmed)}`)
    // ожидаем { valid: boolean, message?: string }
    if (res.data?.valid) {
      promoStatus.value = "valid"
      promoMessage.value = res.data?.message ?? "Promo applied"
    } else {
      promoStatus.value = "invalid"
      promoMessage.value = res.data?.message ?? "Invalid promo code"
    }
    return
  } catch {}

  await new Promise((r) => setTimeout(r, 450))
  const allowed = new Set(["KLS10", "FABLE20", "WELCOME5"])
  if (allowed.has(trimmed.toUpperCase())) {
    promoStatus.value = "valid"
    promoMessage.value = "Promo applied (mock)"
  } else {
    promoStatus.value = "invalid"
    promoMessage.value = "Invalid promo code"
  }
}

// debounce promo check
watch(
  () => form.promoCode,
  (v) => {
    clearTimeout(promoTimer)
    promoTimer = setTimeout(() => validatePromoCodeAsync(v), 350)
  }
)

function validateSync(): boolean {
  // очищаем прошлые ошибки
  Object.keys(errors).forEach((k) => delete errors[k])

  if (form.fullName.trim().length < 3) errors.fullName = "Full name must be at least 3 characters"
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Invalid email"
  if (!/^\+?\d[\d\s-]{7,}$/.test(form.phone)) errors.phone = "Invalid phone"
  if (form.city.trim().length < 2) errors.city = "City is required"
  if (form.address.trim().length < 5) errors.address = "Address is required"
  if (!/^\d{5,10}$/.test(form.postalCode)) errors.postalCode = "Postal code must be 5–10 digits"

  if (!form.agree) errors.agree = "You must accept terms"

  return Object.keys(errors).length === 0
}

const canSubmit = computed(() => {
  const syncOk = validateSync()
  const promoOk = promoStatus.value !== "checking"
  return syncOk && promoOk && !submitting.value
})

async function submit() {
  // синхронная валидация
  const ok = validateSync()
  if (!ok) return

  if (form.promoCode.trim() && promoStatus.value === "checking") return

  if (form.promoCode.trim() && promoStatus.value === "invalid") {
    errors.promoCode = "Promo code is invalid"
    return
  }

  submitting.value = true
  try {
    await new Promise((r) => setTimeout(r, 600))

    alert("Checkout submitted ✅")
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="checkout">
    <h2>Fill personal information</h2>

    <form @submit.prevent="submit" class="grid">
      <div class="field">
        <label>Full Name</label>
        <input v-model="form.fullName" />
        <small v-if="errors.fullName" class="err">{{ errors.fullName }}</small>
      </div>

      <div class="field">
        <label>Email</label>
        <input v-model="form.email" />
        <small v-if="errors.email" class="err">{{ errors.email }}</small>
      </div>

      <div class="field">
        <label>Phone</label>
        <input v-model="form.phone" placeholder="+7 777 123 45 67" />
        <small v-if="errors.phone" class="err">{{ errors.phone }}</small>
      </div>

      <div class="field">
        <label>City</label>
        <input v-model="form.city" />
        <small v-if="errors.city" class="err">{{ errors.city }}</small>
      </div>

      <div class="field">
        <label>Address</label>
        <input v-model="form.address" />
        <small v-if="errors.address" class="err">{{ errors.address }}</small>
      </div>

      <div class="field">
        <label>Postal Code</label>
        <input v-model="form.postalCode" />
        <small v-if="errors.postalCode" class="err">{{ errors.postalCode }}</small>
      </div>

      <div class="field">
        <label>Delivery</label>
        <select v-model="form.delivery">
          <option value="courier">Courier</option>
          <option value="pickup">Pickup</option>
        </select>
      </div>

      <div class="field">
        <label>Payment</label>
        <select v-model="form.payment">
          <option value="card">Card</option>
          <option value="cash">Cash</option>
        </select>
      </div>

      <div class="field promo">
        <label>Promo Code (async validation)</label>
        <input v-model="form.promoCode" placeholder="KLS10 / FABLE20" />
        <small v-if="promoStatus === 'checking'">⏳ {{ promoMessage }}</small>
        <small v-else-if="promoStatus === 'valid'" class="ok">✅ {{ promoMessage }}</small>
        <small v-else-if="promoStatus === 'invalid'" class="err">❌ {{ promoMessage }}</small>
        <small v-if="errors.promoCode" class="err">{{ errors.promoCode }}</small>
      </div>

      <div class="field agree">
        <label class="agree-row">
          <input type="checkbox" v-model="form.agree" />
          I agree to terms & conditions
        </label>
        <small v-if="errors.agree" class="err">{{ errors.agree }}</small>
      </div>

      <button type="submit" :disabled="!canSubmit">
        {{ submitting ? "Submitting..." : "Save" }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.checkout { max-width: 900px; margin: 0 auto; padding: 20px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.field { display: flex; flex-direction: column; gap: 6px; }
.field input, .field select { padding: 10px; border: 1px solid #ccc; }
.promo { grid-column: 1 / -1; }
.agree { grid-column: 1 / -1; }
.agree-row { display: flex; align-items: center; gap: 10px; }
.err { color: #c0392b; }
.ok { color: #27ae60; }
button { grid-column: 1 / -1; padding: 12px; border: none; background: #000; color: #fff; cursor: pointer; }
button:disabled { opacity: .6; cursor: not-allowed; }
@media (max-width: 800px) {
  .grid { grid-template-columns: 1fr; }
}
</style>
