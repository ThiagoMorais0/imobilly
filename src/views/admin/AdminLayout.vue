<script setup>
import { ref, computed } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useLeadsStore } from '@/stores/leads'
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  FileText, 
  Image, 
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  ChevronDown,
  Search
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const leadsStore = useLeadsStore()

const sidebarOpen = ref(false)
const userMenuOpen = ref(false)

const menuItems = [
  { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, exact: true },
  { name: 'Imóveis', path: '/admin/imoveis', icon: Building2 },
  { name: 'Leads', path: '/admin/leads', icon: MessageSquare, badge: computed(() => leadsStore.newLeadsCount) },
  { name: 'Blog', path: '/admin/blog', icon: FileText },
  { name: 'Corretores', path: '/admin/corretores', icon: Users },
  { name: 'Banners', path: '/admin/banners', icon: Image },
  { name: 'Configurações', path: '/admin/configuracoes', icon: Settings }
]

const isActive = (item) => {
  if (item.exact) {
    return route.path === item.path
  }
  return route.path.startsWith(item.path)
}

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const handleLogout = async () => {
  await authStore.logout()
  router.push('/admin/login')
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex">
    <!-- Sidebar -->
    <aside
      :class="[
        'fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-gray-800 to-gray-900 transform transition-transform duration-300 lg:translate-x-0',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      ]"
    >
      <!-- Logo -->
      <div class="h-16 flex items-center justify-between px-6 border-b border-gray-700/50">
        <RouterLink to="/admin" class="flex items-center gap-2">
          <div class="w-8 h-8 bg-gradient-blue rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-sm">I</span>
          </div>
          <span class="font-display font-bold text-xl text-white">
            Imo<span class="text-primary-400">billy</span>
          </span>
        </RouterLink>
        <button
          @click="toggleSidebar"
          class="lg:hidden p-1 text-gray-400 hover:text-white"
        >
          <X class="w-5 h-5" />
        </button>
      </div>

      <!-- Navigation -->
      <nav class="p-4 space-y-1">
        <RouterLink
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          @click="sidebarOpen = false"
          :class="[
            'flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all',
            isActive(item)
              ? 'bg-primary-500/20 text-primary-400'
              : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
          ]"
        >
          <component :is="item.icon" class="w-5 h-5" />
          <span>{{ item.name }}</span>
          <span
            v-if="item.badge?.value > 0"
            class="ml-auto px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full"
          >
            {{ item.badge.value }}
          </span>
        </RouterLink>
      </nav>

      <!-- User Section -->
      <div class="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700/50">
        <div class="flex items-center gap-3 mb-4">
          <img
            :src="authStore.userAvatar"
            :alt="authStore.userName"
            class="w-10 h-10 rounded-xl object-cover"
          />
          <div class="flex-1 min-w-0">
            <p class="text-white font-medium truncate">{{ authStore.userName }}</p>
            <p class="text-gray-400 text-sm truncate">{{ authStore.userEmail }}</p>
          </div>
        </div>
        <button
          @click="handleLogout"
          class="flex items-center gap-2 w-full px-4 py-2 rounded-xl text-gray-400 hover:bg-gray-700/50 hover:text-white transition-colors"
        >
          <LogOut class="w-4 h-4" />
          <span>Sair</span>
        </button>
      </div>
    </aside>

    <!-- Mobile Overlay -->
    <div
      v-if="sidebarOpen"
      class="fixed inset-0 bg-black/50 z-40 lg:hidden"
      @click="sidebarOpen = false"
    ></div>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col min-h-screen">
      <!-- Top Bar -->
      <header class="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8">
        <div class="flex items-center gap-4">
          <!-- Mobile Menu Toggle -->
          <button
            @click="toggleSidebar"
            class="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100"
          >
            <Menu class="w-5 h-5" />
          </button>

          <!-- Search -->
          <div class="hidden md:block relative">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar..."
              class="pl-10 pr-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 w-64"
            />
          </div>
        </div>

        <div class="flex items-center gap-4">
          <!-- Notifications -->
          <button class="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100">
            <Bell class="w-5 h-5" />
            <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <!-- User Menu -->
          <div class="relative">
            <button
              @click="userMenuOpen = !userMenuOpen"
              class="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100"
            >
              <img
                :src="authStore.userAvatar"
                :alt="authStore.userName"
                class="w-8 h-8 rounded-lg object-cover"
              />
              <ChevronDown class="w-4 h-4 text-gray-500" />
            </button>

            <!-- Dropdown -->
            <Transition name="fade">
              <div
                v-if="userMenuOpen"
                class="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2"
              >
                <RouterLink
                  to="/"
                  class="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50"
                >
                  Ver site
                </RouterLink>
                <hr class="my-2" />
                <button
                  @click="handleLogout"
                  class="flex items-center gap-2 w-full px-4 py-2 text-red-600 hover:bg-red-50"
                >
                  <LogOut class="w-4 h-4" />
                  Sair
                </button>
              </div>
            </Transition>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="flex-1 p-4 lg:p-8">
        <RouterView v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </RouterView>
      </main>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
