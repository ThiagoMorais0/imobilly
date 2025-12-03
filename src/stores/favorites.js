import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { usePropertiesStore } from './properties'

const FAVORITES_KEY = 'imobilly_favorites'

export const useFavoritesStore = defineStore('favorites', () => {
  // State
  const favoriteIds = ref(JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [])

  // Watch and persist to localStorage
  watch(favoriteIds, (newValue) => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(newValue))
  }, { deep: true })

  // Getters
  const count = computed(() => favoriteIds.value.length)

  const favorites = computed(() => {
    const propertiesStore = usePropertiesStore()
    return favoriteIds.value
      .map(id => propertiesStore.getPropertyById(id))
      .filter(Boolean)
  })

  const isFavorite = computed(() => (propertyId) => {
    return favoriteIds.value.includes(propertyId)
  })

  // Actions
  function addFavorite(propertyId) {
    if (!favoriteIds.value.includes(propertyId)) {
      favoriteIds.value.push(propertyId)
      return true
    }
    return false
  }

  function removeFavorite(propertyId) {
    const index = favoriteIds.value.indexOf(propertyId)
    if (index !== -1) {
      favoriteIds.value.splice(index, 1)
      return true
    }
    return false
  }

  function toggleFavorite(propertyId) {
    if (favoriteIds.value.includes(propertyId)) {
      removeFavorite(propertyId)
      return false
    } else {
      addFavorite(propertyId)
      return true
    }
  }

  function clearFavorites() {
    favoriteIds.value = []
  }

  function checkIsFavorite(propertyId) {
    return favoriteIds.value.includes(propertyId)
  }

  return {
    // State
    favoriteIds,
    // Getters
    count,
    favorites,
    isFavorite,
    // Actions
    addFavorite,
    removeFavorite,
    toggleFavorite,
    clearFavorites,
    checkIsFavorite
  }
})
