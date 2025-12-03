<script setup>
import { ref, computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useFavoritesStore } from '@/stores/favorites'
import { Menu, X, Heart, Search, Phone, ChevronDown } from 'lucide-vue-next'

const route = useRoute()
const favoritesStore = useFavoritesStore()

const isMenuOpen = ref(false)
const isScrolled = ref(false)

const navLinks = [
  { name: 'Início', path: '/' },
  { name: 'Imóveis', path: '/imoveis' },
  { name: 'Sobre', path: '/sobre' },
  { name: 'Corretores', path: '/corretores' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contato', path: '/contato' }
]

const isActive = (path) => {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}

// Handle scroll
if (typeof window !== 'undefined') {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 20
  })
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-soft' : 'bg-white'
    ]"
  >
    <!-- Top bar -->
    <div class="hidden lg:block bg-primary-500 text-white">
      <div class="container-custom">
        <div class="flex items-center justify-between py-2 text-sm">
          <div class="flex items-center gap-6">
            <a href="tel:+5511999999999" class="flex items-center gap-2 hover:text-primary-100 transition-colors">
              <Phone class="w-4 h-4" />
              <span>(11) 99999-9999</span>
            </a>
          </div>
          <div class="flex items-center gap-4">
            <RouterLink to="/anuncie" class="hover:text-primary-100 transition-colors">
              Anuncie seu imóvel
            </RouterLink>
            <span class="text-primary-300">|</span>
            <RouterLink to="/admin/login" class="hover:text-primary-100 transition-colors">
              Área do corretor
            </RouterLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Main navbar -->
    <div class="container-custom">
      <nav class="flex items-center justify-between h-16 lg:h-20">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2">
          <div class="w-10 h-10 bg-gradient-blue rounded-xl flex items-center justify-center shadow-blue">
            <span class="text-white font-bold text-xl">I</span>
          </div>
          <span class="font-display font-bold text-2xl text-gray-800">
            Imo<span class="text-primary-500">billy</span>
          </span>
        </RouterLink>

        <!-- Desktop Navigation -->
        <div class="hidden lg:flex items-center gap-8">
          <RouterLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            :class="[
              'relative font-medium transition-colors duration-200 py-2',
              isActive(link.path)
                ? 'text-primary-500'
                : 'text-gray-600 hover:text-primary-500'
            ]"
          >
            {{ link.name }}
            <span
              v-if="isActive(link.path)"
              class="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500 rounded-full"
            ></span>
          </RouterLink>
        </div>

        <!-- Desktop Actions -->
        <div class="hidden lg:flex items-center gap-4">
          <RouterLink
            to="/imoveis"
            class="p-2.5 rounded-xl text-gray-500 hover:text-primary-500 hover:bg-primary-50 transition-all"
          >
            <Search class="w-5 h-5" />
          </RouterLink>
          
          <RouterLink
            to="/favoritos"
            class="relative p-2.5 rounded-xl text-gray-500 hover:text-primary-500 hover:bg-primary-50 transition-all"
          >
            <Heart class="w-5 h-5" />
            <span
              v-if="favoritesStore.count > 0"
              class="absolute -top-1 -right-1 w-5 h-5 bg-primary-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
            >
              {{ favoritesStore.count }}
            </span>
          </RouterLink>

          <RouterLink to="/contato" class="btn btn-primary">
            Fale Conosco
          </RouterLink>
        </div>

        <!-- Mobile Menu Button -->
        <button
          @click="toggleMenu"
          class="lg:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors"
        >
          <Menu v-if="!isMenuOpen" class="w-6 h-6" />
          <X v-else class="w-6 h-6" />
        </button>
      </nav>
    </div>

    <!-- Mobile Menu -->
    <Transition name="slide">
      <div
        v-if="isMenuOpen"
        class="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-lg"
      >
        <div class="container-custom py-4">
          <div class="flex flex-col gap-2">
            <RouterLink
              v-for="link in navLinks"
              :key="link.path"
              :to="link.path"
              @click="isMenuOpen = false"
              :class="[
                'px-4 py-3 rounded-xl font-medium transition-colors',
                isActive(link.path)
                  ? 'bg-primary-50 text-primary-500'
                  : 'text-gray-600 hover:bg-gray-50'
              ]"
            >
              {{ link.name }}
            </RouterLink>

            <hr class="my-2 border-gray-100" />

            <RouterLink
              to="/favoritos"
              @click="isMenuOpen = false"
              class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <Heart class="w-5 h-5" />
              <span>Favoritos</span>
              <span
                v-if="favoritesStore.count > 0"
                class="ml-auto bg-primary-500 text-white text-xs font-bold px-2 py-0.5 rounded-full"
              >
                {{ favoritesStore.count }}
              </span>
            </RouterLink>

            <RouterLink
              to="/anuncie"
              @click="isMenuOpen = false"
              class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Anuncie seu imóvel
            </RouterLink>

            <RouterLink
              to="/contato"
              @click="isMenuOpen = false"
              class="btn btn-primary mt-2"
            >
              Fale Conosco
            </RouterLink>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
