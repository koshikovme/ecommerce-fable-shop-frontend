<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.ts'
import axios from 'axios'

defineOptions({
  name: 'Navbar'
})


const store = useAuthStore()

const router = useRouter()
function goToCollection(collection: string) {
  router.push(`/clothing/collections/${collection}`)
}

function goToCategory(category: string) {
  router.push(`/clothing/category/${category}`)
}


function handleLogout() {
  store.logout()
  router.push("/login")
}

function onBlur() {
  window.setTimeout(() => {
    showSuggestions.value = false;
  }, 200);
}

function onFocus() {
  showSuggestions.value = suggestions.value.length > 0;
}




const showCatalog = ref(false)
const showMobileCatalog = ref(false)
const isMobile = ref(window.innerWidth < 768)

function handleResize() {
  isMobile.value = window.innerWidth < 768
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
})

const searchQuery = ref('')
const suggestions = ref<any[]>([])
const showSuggestions = ref(false)
let debounceTimer: any = null

// 🔍 Автоподсказки с задержкой 300ms
watch(searchQuery, (newValue) => {
  clearTimeout(debounceTimer)
  if (!newValue.trim()) {
    suggestions.value = []
    showSuggestions.value = false
    return
  }

  debounceTimer = setTimeout(async () => {
    try {
      const res = await axios.get(`/api/v1/products/search?query=${newValue}`)
      suggestions.value = res.data.slice(0, 5) // показываем только первые 5
      showSuggestions.value = true
    } catch (e) {
      console.error(e)
    }
  }, 300)
})

function goToSearch() {
  if (!searchQuery.value.trim()) return
  router.push(`/search?query=${encodeURIComponent(searchQuery.value)}`)
  showSuggestions.value = false
}

function goToProduct(id: string) {
  router.push(`/clothing/item/${id}`)
  showSuggestions.value = false
  searchQuery.value = ''
}
</script>


<template>
  <div class="main">
    <nav class="nav-content">
      <div class="logo-wrapper">
        <a href="/">
          <img
          class="logo"
          src="@/assets/images/vector-logo-512h.png"
          alt="logo">
        </a>
      </div>
      <menu class="main-navigation">
        <!-- Desktop menu -->
        <template v-if="!isMobile">
          <li
            @mouseenter="showCatalog = true"
          >
            <a href="#">COLLECTIONS</a>
          </li>
          <li><a href="#">CUSTOMIZER</a></li>
          <li><a href="#">SALE</a></li>
        </template>

        <!-- Mobile menu -->
        <template v-else>
          <li
            @mouseenter="showMobileCatalog = true"
          >
            <a href="#">CATALOG</a>
          </li>
        </template>
      </menu>


      <menu class="user-navigation">
        <li class="search-container">
          <div class="search-wrapper">
            <svg
              class="search-icon"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
              />
            </svg>

            <input
              v-model="searchQuery"
              @keyup.enter="goToSearch"
              placeholder="Search products..."
              class="search-bar"
              @focus="onFocus"
              @blur="onBlur"
            />

            <transition name="fade">
              <ul v-if="showSuggestions" class="suggestions">
                <li
                  v-for="s in suggestions"
                  :key="s.id"
                  @click="goToProduct(s.id)"
                >
                  <img
                    :src="Array.isArray(s.imageUrls) ? s.imageUrls[0] : s.imageUrls"
                    alt="thumb"
                  />
                  <span>{{ s.name }}</span>
                </li>
              </ul>
            </transition>
          </div>
        </li>

        <li v-if="!store.isAuthenticated"><router-link to="/login">LOGIN</router-link></li>
        <li v-if="!store.isAuthenticated"><router-link to="/register">REGISTER</router-link></li>
        <li v-else><a data-cy=logout-btn @click="handleLogout">LOGOUT</a></li>
        <li v-if="store.isAuthenticated">
          <router-link to="/account/overview">PROFILE</router-link>
        </li>
        <li v-if="store.isAuthenticated">
          <router-link to="/account/checkout">CHECKOUT</router-link>
        </li>

      </menu>
    </nav>

    <div v-if="showCatalog"
         class="catalog-dropdown"
         @mouseleave="showCatalog = false"
    >
      <div class="clothing">
        <menu>
          <p>COLLECTIONS</p>
          <li><a @click="goToCollection('klassik')">KLASSIK</a></li>
          <li><a @click="goToCollection('t-collaborations')">T-COLLABORATIONS</a></li>
          <li><a @click="goToCollection('design-clothing')">DESIGN CLOTHING</a></li>
          <li><a @click="goToCollection('neaven')">NEAVEN</a></li>
          <li><a @click="goToCollection('supersport')">SUPERSPORT</a></li>
        </menu>

        <menu>
          <p>CLOTHING</p>
          <li><a @click="goToCategory('all')">VIEW ALL</a></li>
          <li><a @click="goToCategory('jackets')">JACKETS</a></li>
          <li><a @click="goToCategory('jeans')">JEANS</a></li>
          <li><a @click="goToCategory('outerwear')">OUTERWEAR</a></li>
          <li><a @click="goToCategory('shirting')">SHIRTING</a></li>
          <li><a @click="goToCategory('sweatshirt')">SWEATSHIRT</a></li>
          <li><a @click="goToCategory('trousers')">TROUSERS</a></li>
          <li><a @click="goToCategory('t-shirts')">T-SHIRTS</a></li>
          <li>
            <a
              data-cy="cat-shirts"
              @click="goToCategory('shirts')"
            >
              SHIRTS
            </a>
          </li>

          <li><a data-cy="cat-shorts" @click="goToCategory('shorts')">SHORTS</a></li>
          <li><a @click="goToCategory('waistcoat')">WAISTCOAT</a></li>
        </menu>
      </div>


      <div class="accessories">
        <menu>
          <p>ACCESSORIES</p>
          <li><a @click="goToCategory('bags')">BAGS</a></li>
          <li><a @click="goToCategory('beanies')">BEANIES</a></li>
          <li><a @click="goToCategory('hats')">HATS</a></li>
          <li><a @click="goToCategory('socks')">SOCKS</a></li>
        </menu>
      </div>
    </div>


    <div
      v-else-if="showMobileCatalog"
      class="catalog-dropdown"
      @mouseleave="showMobileCatalog = false"
    >
      <div class="clothing">
        <menu>
          <p>COLLECTIONS</p>
          <li><a @click="goToCollection('klassik')">KLASSIK</a></li>
          <li><a @click="goToCollection('t-collaborations')">T-COLLABORATIONS</a></li>
          <li><a @click="goToCollection('design-clothing')">DESIGN CLOTHING</a></li>
          <li><a @click="goToCollection('neaven')">NEAVEN</a></li>
          <li><a @click="goToCollection('supersport')">SUPERSPORT</a></li>
        </menu>

        <menu>
          <p>CLOTHING</p>
          <li><a @click="goToCategory('all')">VIEW ALL</a></li>
          <li><a @click="goToCategory('jackets')">JACKETS</a></li>
          <li><a @click="goToCategory('jeans')">JEANS</a></li>
          <li><a @click="goToCategory('outerwear')">OUTERWEAR</a></li>
          <li><a @click="goToCategory('shirting')">SHIRTING</a></li>
          <li><a @click="goToCategory('shorts')">SHORTS</a></li>
          <li><a @click="goToCategory('sweatshirt')">SWEATSHIRT</a></li>
          <li><a @click="goToCategory('trousers')">TROUSERS</a></li>
          <li><a @click="goToCategory('t-shirts')">T-SHIRTS</a></li>
          <li><a @click="goToCategory('shirts')">SHIRTS</a></li>
          <li><a @click="goToCategory('waistcoat')">WAISTCOAT</a></li>
        </menu>
      </div>


      <div class="accessories">
        <menu>
          <p>ACCESSORIES</p>
          <li><a @click="goToCategory('bags')">BAGS</a></li>
          <li><a @click="goToCategory('beanies')">BEANIES</a></li>
          <li><a @click="goToCategory('hats')">HATS</a></li>
          <li><a @click="goToCategory('socks')">SOCKS</a></li>
        </menu>
      </div>

      <div class="sale">
        <menu>
          <p>SALE</p>
          <li><a @click="goToCategory('sale')">SALE</a></li>
        </menu>
      </div>
    </div>
  </div>
</template>

<style scoped  lang="scss">
  .main {
    position: relative;
  }

 .nav-content {
   display: grid;
   grid-template-columns: repeat(12, 1fr);
   align-items: center;
   width: 100%;
   padding: 0 20px;

   @media (max-width: 768px) {
     display: grid;
     align-items: center;
     width: 100%;
     padding: 0 15px;
   }
 }

 .logo-wrapper {
   grid-column: 1 / 3;


   @media (max-width: 768px) {
     display: none;
   }
 }

 menu.user-navigation,
 menu.main-navigation {
   display: flex;
 }

 menu.main-navigation {
   grid-column: 5 / 9;
   justify-content: center;
   align-items: center;
   margin: 0;
   padding: 0;


   @media (max-width: 768px) {
     position: absolute;
     left: 0;
     margin: 0;
     padding: 0;
     grid-column-start: 1;
     grid-column-end: 6;
   }
 }

 menu.user-navigation {
   grid-column-start: 9;
   grid-column-end: 13;
   justify-content: right;

   @media (max-width: 768px) {
     grid-column-start: 6;
     grid-column-end: 13;
     justify-content: right;
   }
 }

 menu > li {
   list-style: none;
   margin: 0 15px;
 }

 menu > li > a {
   text-decoration: none;
   color: black;
   font-weight: 500;
   font-size: small;

   @media (max-width: 768px) {
     font-size: small;
   }
 }

 .logo {
   width: 150px;
   height: auto;
 }

  .catalog-dropdown {
    position: fixed;
    left: 0;
    right: 0;
    width: 100vw;
    background: white;
    display: flex;
    justify-content: center;
    z-index: 1000;
    padding: 20px 0;


    @media (max-width: 768px) {
      position: sticky;
      left: 0;
      right: 0;
      width: 100vw;
      background: white;
      display: grid;
      justify-content: center;
      z-index: 1000;
      padding: 20px 0;
    }
  }

 .catalog-dropdown > div {
   display: flex;
   padding: 30px;

   @media (max-width: 768px) {
     grid-template-columns: 1fr 1fr;
     grid-template-rows: auto auto;
     gap: 20px;
   }
 }

 .catalog-dropdown > div > menu > li {
   margin-bottom: 15px;
 }

 .catalog-dropdown > div > menu > p {
   opacity: 0.5;
   margin-bottom: 20px;
 }


  .search-container {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .search-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    width: 180px;
    transition: width 0.3s ease;
    background: #fff;
    border: 1px solid #dcdcdc;
    border-radius: 30px;
    padding: 5px 12px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

    &:focus-within {
      border-color: #000;
      width: 220px;
    }
  }

  .search-icon {
    width: 18px;
    height: 18px;
    color: #555;
    margin-right: 6px;
    transition: color 0.3s;
  }

  .search-wrapper:focus-within .search-icon {
    color: #000;
  }

  .search-bar {
    flex: 1;
    border: none;
    outline: none;
    font-size: 0.9rem;
    background: transparent;
    color: #222;

    &::placeholder {
      color: #999;
    }
  }

  .suggestions {
    position: absolute;
    top: 110%;
    left: 0;
    width: 100%;
    background: white;
    border: 1px solid #e0e0e0;
    border-radius: 12px;
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
    list-style: none;
    padding: 8px 0;
    margin: 6px 0 0;
    z-index: 100;

    li {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      cursor: pointer;
      transition: background 0.2s ease;

      img {
        width: 32px;
        height: 32px;
        object-fit: cover;
        border-radius: 6px;
      }

      span {
        font-size: 0.9rem;
        color: #333;
      }

      &:hover {
        background: #f8f8f8;
      }
    }
  }

  /* 🔄 Fade animation for dropdown */
  .fade-enter-active, .fade-leave-active {
    transition: opacity 0.2s ease;
  }
  .fade-enter-from, .fade-leave-to {
    opacity: 0;
  }

  /* 📱 Responsive tweaks */
  @media (max-width: 768px) {
    .search-wrapper {
      width: 140px;
      &:focus-within {
        width: 180px;
      }
    }

    .search-bar {
      font-size: 0.85rem;
    }
  }


</style>
