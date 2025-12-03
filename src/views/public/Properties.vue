<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import PropertyCard from '@/components/property/PropertyCard.vue'
import PropertyCardSkeleton from '@/components/property/PropertyCardSkeleton.vue'
import ShareModal from '@/components/ui/ShareModal.vue'
import { usePropertiesStore } from '@/stores/properties'
import { useFormat } from '@/composables/useFormat'
import { vMaska } from 'maska/vue'
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  List,
  MapPin
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const propertiesStore = usePropertiesStore()
const { formatCurrency } = useFormat()

// State
const loading = ref(true)
const showFilters = ref(false)
const viewMode = ref('grid')
const shareModal = ref(false)
const shareProperty = ref(null)

// Local filters
const localFilters = ref({
  search: '',
  type: '',
  purpose: '',
  minPrice: '',
  maxPrice: '',
  minArea: '',
  maxArea: '',
  bedrooms: '',
  bathrooms: '',
  parkingSpots: '',
  amenities: [],
  city: '',
  neighborhood: ''
})

// Sort options
const sortOptions = [
  { value: 'newest', label: 'Mais recentes' },
  { value: 'oldest', label: 'Mais antigos' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'area-asc', label: 'Menor área' },
  { value: 'area-desc', label: 'Maior área' }
]

// Bedroom options
const bedroomOptions = [
  { value: '', label: 'Qualquer' },
  { value: 1, label: '1+' },
  { value: 2, label: '2+' },
  { value: 3, label: '3+' },
  { value: 4, label: '4+' }
]

// Computed
const properties = computed(() => propertiesStore.paginatedProperties)
const totalProperties = computed(() => propertiesStore.filteredProperties.length)
const currentPage = computed(() => propertiesStore.currentPage)
const totalPages = computed(() => propertiesStore.totalPages)
const types = computed(() => propertiesStore.types)
const purposes = computed(() => propertiesStore.purposes)
const amenities = computed(() => propertiesStore.amenities)

const hasActiveFilters = computed(() => {
  return Object.entries(localFilters.value).some(([key, value]) => {
    if (key === 'amenities') return value.length > 0
    return value !== '' && value !== null
  })
})

// Parse price from masked input
const parsePrice = (value) => {
  if (!value) return null
  return parseInt(value.replace(/\D/g, '')) || null
}

// Apply filters
const applyFilters = () => {
  propertiesStore.setFilters({
    search: localFilters.value.search,
    type: localFilters.value.type,
    purpose: localFilters.value.purpose,
    minPrice: parsePrice(localFilters.value.minPrice),
    maxPrice: parsePrice(localFilters.value.maxPrice),
    minArea: localFilters.value.minArea ? parseInt(localFilters.value.minArea) : null,
    maxArea: localFilters.value.maxArea ? parseInt(localFilters.value.maxArea) : null,
    bedrooms: localFilters.value.bedrooms ? parseInt(localFilters.value.bedrooms) : null,
    bathrooms: localFilters.value.bathrooms ? parseInt(localFilters.value.bathrooms) : null,
    parkingSpots: localFilters.value.parkingSpots ? parseInt(localFilters.value.parkingSpots) : null,
    amenities: localFilters.value.amenities,
    city: localFilters.value.city,
    neighborhood: localFilters.value.neighborhood
  })
  
  showFilters.value = false
  updateURL()
}

// Reset filters
const resetFilters = () => {
  localFilters.value = {
    search: '',
    type: '',
    purpose: '',
    minPrice: '',
    maxPrice: '',
    minArea: '',
    maxArea: '',
    bedrooms: '',
    bathrooms: '',
    parkingSpots: '',
    amenities: [],
    city: '',
    neighborhood: ''
  }
  propertiesStore.resetFilters()
  updateURL()
}

// Update URL with filters
const updateURL = () => {
  const query = {}
  if (localFilters.value.type) query.type = localFilters.value.type
  if (localFilters.value.purpose) query.purpose = localFilters.value.purpose
  if (localFilters.value.search) query.search = localFilters.value.search
  
  router.replace({ query })
}

// Handle sort change
const handleSortChange = (value) => {
  propertiesStore.setSortBy(value)
}

// Handle page change
const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    propertiesStore.setPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

// Handle share
const handleShare = (property) => {
  shareProperty.value = property
  shareModal.value = true
}

// Toggle amenity
const toggleAmenity = (amenityId) => {
  const index = localFilters.value.amenities.indexOf(amenityId)
  if (index === -1) {
    localFilters.value.amenities.push(amenityId)
  } else {
    localFilters.value.amenities.splice(index, 1)
  }
}

// Load from URL params
const loadFromURL = () => {
  const { type, purpose, search } = route.query
  if (type) localFilters.value.type = type
  if (purpose) localFilters.value.purpose = purpose
  if (search) localFilters.value.search = search
  
  applyFilters()
}

// Simulate loading
onMounted(async () => {
  loadFromURL()
  await new Promise(resolve => setTimeout(resolve, 800))
  loading.value = false
})

// Watch route changes
watch(() => route.query, loadFromURL)
</script>

<template>
  <PublicLayout>
    <!-- Header -->
    <section class="bg-gradient-to-br from-primary-500 to-primary-600 py-16 relative overflow-hidden">
      <div class="absolute inset-0 bg-pattern-waves opacity-10"></div>
      <div class="container-custom relative z-10">
        <h1 class="text-3xl md:text-4xl font-display font-bold text-white mb-4">
          Encontre seu imóvel ideal
        </h1>
        <p class="text-primary-100 text-lg">
          {{ totalProperties }} imóveis disponíveis
        </p>
      </div>
    </section>

    <!-- Main Content -->
    <section class="py-8 bg-gray-50 min-h-screen">
      <div class="container-custom">
        <!-- Top Bar -->
        <div class="flex flex-col lg:flex-row gap-4 mb-8">
          <!-- Search -->
          <div class="flex-1 relative">
            <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              v-model="localFilters.search"
              @keyup.enter="applyFilters"
              type="text"
              placeholder="Buscar por título, bairro ou cidade..."
              class="input pl-12 pr-4"
            />
          </div>

          <!-- Quick Filters -->
          <div class="flex gap-3">
            <select
              v-model="localFilters.type"
              @change="applyFilters"
              class="select w-40"
            >
              <option value="">Tipo</option>
              <option v-for="type in types" :key="type.id" :value="type.id">
                {{ type.label }}
              </option>
            </select>

            <select
              v-model="localFilters.purpose"
              @change="applyFilters"
              class="select w-36"
            >
              <option value="">Finalidade</option>
              <option v-for="purpose in purposes" :key="purpose.id" :value="purpose.id">
                {{ purpose.label }}
              </option>
            </select>

            <button
              @click="showFilters = true"
              class="btn btn-outline flex items-center gap-2"
            >
              <SlidersHorizontal class="w-4 h-4" />
              <span class="hidden sm:inline">Filtros</span>
              <span
                v-if="hasActiveFilters"
                class="w-2 h-2 bg-primary-500 rounded-full"
              ></span>
            </button>
          </div>
        </div>

        <!-- Results Bar -->
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <p class="text-gray-600">
            Mostrando <span class="font-semibold">{{ properties.length }}</span> de 
            <span class="font-semibold">{{ totalProperties }}</span> imóveis
          </p>

          <div class="flex items-center gap-4">
            <!-- Sort -->
            <select
              :value="propertiesStore.sortBy"
              @change="handleSortChange($event.target.value)"
              class="select w-44"
            >
              <option v-for="option in sortOptions" :key="option.value" :value="option.value">
                {{ option.label }}
              </option>
            </select>

            <!-- View Mode -->
            <div class="hidden md:flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
              <button
                @click="viewMode = 'grid'"
                :class="[
                  'p-2 rounded-md transition-colors',
                  viewMode === 'grid' ? 'bg-white shadow text-primary-500' : 'text-gray-500 hover:text-gray-700'
                ]"
              >
                <Grid3X3 class="w-4 h-4" />
              </button>
              <button
                @click="viewMode = 'list'"
                :class="[
                  'p-2 rounded-md transition-colors',
                  viewMode === 'list' ? 'bg-white shadow text-primary-500' : 'text-gray-500 hover:text-gray-700'
                ]"
              >
                <List class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <!-- Active Filters -->
        <div v-if="hasActiveFilters" class="flex flex-wrap items-center gap-2 mb-6">
          <span class="text-sm text-gray-500">Filtros ativos:</span>
          <button
            v-if="localFilters.type"
            @click="localFilters.type = ''; applyFilters()"
            class="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
          >
            {{ types.find(t => t.id === localFilters.type)?.label }}
            <X class="w-3 h-3" />
          </button>
          <button
            v-if="localFilters.purpose"
            @click="localFilters.purpose = ''; applyFilters()"
            class="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
          >
            {{ purposes.find(p => p.id === localFilters.purpose)?.label }}
            <X class="w-3 h-3" />
          </button>
          <button
            @click="resetFilters"
            class="text-sm text-gray-500 hover:text-primary-500 underline"
          >
            Limpar todos
          </button>
        </div>

        <!-- Properties Grid -->
        <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <PropertyCardSkeleton v-for="i in 6" :key="i" />
        </div>

        <div
          v-else-if="properties.length > 0"
          :class="[
            'grid gap-8',
            viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
          ]"
        >
          <PropertyCard
            v-for="property in properties"
            :key="property.id"
            :property="property"
            @share="handleShare"
          />
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-16">
          <div class="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <MapPin class="w-10 h-10 text-gray-400" />
          </div>
          <h3 class="text-xl font-semibold text-gray-800 mb-2">Nenhum imóvel encontrado</h3>
          <p class="text-gray-500 mb-6">Tente ajustar os filtros para ver mais resultados</p>
          <button @click="resetFilters" class="btn btn-primary">
            Limpar filtros
          </button>
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="flex items-center justify-center gap-2 mt-12">
          <button
            @click="goToPage(currentPage - 1)"
            :disabled="currentPage === 1"
            class="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft class="w-5 h-5" />
          </button>

          <template v-for="page in totalPages" :key="page">
            <button
              v-if="page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1)"
              @click="goToPage(page)"
              :class="[
                'w-10 h-10 rounded-lg font-medium transition-colors',
                page === currentPage
                  ? 'bg-primary-500 text-white'
                  : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
              ]"
            >
              {{ page }}
            </button>
            <span
              v-else-if="page === currentPage - 2 || page === currentPage + 2"
              class="px-2 text-gray-400"
            >
              ...
            </span>
          </template>

          <button
            @click="goToPage(currentPage + 1)"
            :disabled="currentPage === totalPages"
            class="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight class="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>

    <!-- Filters Sidebar -->
    <Teleport to="body">
      <Transition name="slide">
        <div
          v-if="showFilters"
          class="fixed inset-0 z-50 flex"
        >
          <!-- Backdrop -->
          <div
            class="absolute inset-0 bg-black/50 backdrop-blur-sm"
            @click="showFilters = false"
          ></div>

          <!-- Sidebar -->
          <div class="relative ml-auto w-full max-w-md bg-white h-full overflow-y-auto shadow-2xl">
            <!-- Header -->
            <div class="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between z-10">
              <h3 class="text-xl font-semibold text-gray-800">Filtros avançados</h3>
              <button
                @click="showFilters = false"
                class="p-2 rounded-lg text-gray-400 hover:bg-gray-100 transition-colors"
              >
                <X class="w-5 h-5" />
              </button>
            </div>

            <!-- Filters Content -->
            <div class="p-6 space-y-6">
              <!-- Price Range -->
              <div>
                <label class="label">Faixa de preço</label>
                <div class="grid grid-cols-2 gap-3">
                  <input
                    v-model="localFilters.minPrice"
                    v-maska
                    data-maska="R$ #.###.###"
                    data-maska-tokens="#:[0-9]:repeated"
                    type="text"
                    placeholder="Mínimo"
                    class="input"
                  />
                  <input
                    v-model="localFilters.maxPrice"
                    v-maska
                    data-maska="R$ #.###.###"
                    data-maska-tokens="#:[0-9]:repeated"
                    type="text"
                    placeholder="Máximo"
                    class="input"
                  />
                </div>
              </div>

              <!-- Area Range -->
              <div>
                <label class="label">Área (m²)</label>
                <div class="grid grid-cols-2 gap-3">
                  <input
                    v-model="localFilters.minArea"
                    type="number"
                    placeholder="Mínimo"
                    class="input"
                  />
                  <input
                    v-model="localFilters.maxArea"
                    type="number"
                    placeholder="Máximo"
                    class="input"
                  />
                </div>
              </div>

              <!-- Bedrooms -->
              <div>
                <label class="label">Quartos</label>
                <div class="flex gap-2">
                  <button
                    v-for="option in bedroomOptions"
                    :key="option.value"
                    @click="localFilters.bedrooms = option.value"
                    :class="[
                      'flex-1 py-2 px-3 rounded-lg border text-sm font-medium transition-colors',
                      localFilters.bedrooms === option.value
                        ? 'border-primary-500 bg-primary-50 text-primary-600'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    ]"
                  >
                    {{ option.label }}
                  </button>
                </div>
              </div>

              <!-- Bathrooms -->
              <div>
                <label class="label">Banheiros</label>
                <div class="flex gap-2">
                  <button
                    v-for="option in bedroomOptions"
                    :key="option.value"
                    @click="localFilters.bathrooms = option.value"
                    :class="[
                      'flex-1 py-2 px-3 rounded-lg border text-sm font-medium transition-colors',
                      localFilters.bathrooms === option.value
                        ? 'border-primary-500 bg-primary-50 text-primary-600'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    ]"
                  >
                    {{ option.label }}
                  </button>
                </div>
              </div>

              <!-- Parking -->
              <div>
                <label class="label">Vagas de garagem</label>
                <div class="flex gap-2">
                  <button
                    v-for="option in bedroomOptions"
                    :key="option.value"
                    @click="localFilters.parkingSpots = option.value"
                    :class="[
                      'flex-1 py-2 px-3 rounded-lg border text-sm font-medium transition-colors',
                      localFilters.parkingSpots === option.value
                        ? 'border-primary-500 bg-primary-50 text-primary-600'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    ]"
                  >
                    {{ option.label }}
                  </button>
                </div>
              </div>

              <!-- Amenities -->
              <div>
                <label class="label">Comodidades</label>
                <div class="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                  <label
                    v-for="amenity in amenities"
                    :key="amenity.id"
                    :class="[
                      'flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors',
                      localFilters.amenities.includes(amenity.id)
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    ]"
                  >
                    <input
                      type="checkbox"
                      :checked="localFilters.amenities.includes(amenity.id)"
                      @change="toggleAmenity(amenity.id)"
                      class="sr-only"
                    />
                    <span class="text-sm text-gray-700">{{ amenity.label }}</span>
                  </label>
                </div>
              </div>
            </div>

            <!-- Footer -->
            <div class="sticky bottom-0 bg-white border-t border-gray-100 p-6 flex gap-3">
              <button
                @click="resetFilters"
                class="flex-1 btn btn-ghost"
              >
                Limpar
              </button>
              <button
                @click="applyFilters"
                class="flex-1 btn btn-primary"
              >
                Aplicar filtros
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Share Modal -->
    <ShareModal
      v-model="shareModal"
      :title="shareProperty?.title || ''"
      :url="shareProperty ? `/imoveis/${shareProperty.id}` : ''"
    />
  </PublicLayout>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from > div:last-child,
.slide-leave-to > div:last-child {
  transform: translateX(100%);
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
}
</style>
