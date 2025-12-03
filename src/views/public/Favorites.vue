<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import PropertyCard from '@/components/property/PropertyCard.vue'
import ShareModal from '@/components/ui/ShareModal.vue'
import { useFavoritesStore } from '@/stores/favorites'
import { ref } from 'vue'
import { Heart, Trash2, Search } from 'lucide-vue-next'

const favoritesStore = useFavoritesStore()

const shareModal = ref(false)
const shareProperty = ref(null)

const favorites = computed(() => favoritesStore.favorites)

const handleShare = (property) => {
  shareProperty.value = property
  shareModal.value = true
}

const clearAll = () => {
  if (confirm('Tem certeza que deseja remover todos os favoritos?')) {
    favoritesStore.clearFavorites()
  }
}
</script>

<template>
  <PublicLayout>
    <!-- Hero Section -->
    <section class="relative py-16 bg-gradient-to-br from-primary-500 to-primary-600 overflow-hidden">
      <div class="absolute inset-0 bg-pattern-waves opacity-10"></div>
      <div class="container-custom relative z-10">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 class="text-3xl md:text-4xl font-display font-bold text-white mb-2">
              Meus Favoritos
            </h1>
            <p class="text-primary-100">
              {{ favorites.length }} {{ favorites.length === 1 ? 'imóvel salvo' : 'imóveis salvos' }}
            </p>
          </div>
          <button
            v-if="favorites.length > 0"
            @click="clearAll"
            class="btn bg-white/10 text-white border border-white/20 hover:bg-white/20 gap-2"
          >
            <Trash2 class="w-4 h-4" />
            Limpar todos
          </button>
        </div>
      </div>
    </section>

    <!-- Content -->
    <section class="py-12 bg-gray-50 min-h-[50vh]">
      <div class="container-custom">
        <!-- Favorites Grid -->
        <div v-if="favorites.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <PropertyCard
            v-for="property in favorites"
            :key="property.id"
            :property="property"
            @share="handleShare"
          />
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-16">
          <div class="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart class="w-10 h-10 text-gray-400" />
          </div>
          <h2 class="text-2xl font-display font-bold text-gray-800 mb-4">
            Nenhum favorito ainda
          </h2>
          <p class="text-gray-500 mb-8 max-w-md mx-auto">
            Explore nossos imóveis e salve seus favoritos clicando no ícone de coração.
          </p>
          <RouterLink to="/imoveis" class="btn btn-primary gap-2">
            <Search class="w-5 h-5" />
            Buscar imóveis
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Share Modal -->
    <ShareModal
      v-model="shareModal"
      :title="shareProperty?.title || ''"
      :url="shareProperty ? `/imoveis/${shareProperty.id}` : ''"
    />
  </PublicLayout>
</template>
