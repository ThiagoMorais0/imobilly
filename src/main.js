import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import './assets/css/main.css'

// Create app
const app = createApp(App)
const pinia = createPinia()

// Use plugins
app.use(pinia)
app.use(router)

// Initialize stores after pinia is installed
import { useAuthStore } from './stores/auth'
import { useSettingsStore } from './stores/settings'
import { usePropertiesStore } from './stores/properties'
import { useRealtorsStore } from './stores/realtors'
import { useBannersStore } from './stores/banners'

// Initialize auth and settings
const authStore = useAuthStore()
const settingsStore = useSettingsStore()
const propertiesStore = usePropertiesStore()
const realtorsStore = useRealtorsStore()
const bannersStore = useBannersStore()

// Initialize auth FIRST, then mount app
async function initializeApp() {
  try {
    // Auth must be initialized before anything else
    await authStore.initialize()
    console.log('Auth initialized, user:', authStore.isAuthenticated ? 'logged in' : 'not logged in')
    
    // Mount app after auth is ready
    app.mount('#app')
    
    // Then load other data in background
    Promise.all([
      settingsStore.fetchSettings(),
      propertiesStore.fetchProperties(),
      realtorsStore.fetchRealtors(),
      bannersStore.fetchBanners()
    ]).then(() => {
      console.log('Imobilly data loaded')
    })
  } catch (err) {
    console.error('Error initializing app:', err)
    app.mount('#app') // Mount anyway to show error
  }
}

initializeApp()
