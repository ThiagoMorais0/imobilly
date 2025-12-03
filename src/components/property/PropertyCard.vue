<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useFavoritesStore } from '@/stores/favorites'
import { useFormat } from '@/composables/useFormat'
import { 
  Heart, 
  MapPin, 
  Bed, 
  Bath, 
  Car,
  Maximize,
  Share2
} from 'lucide-vue-next'

const props = defineProps({
  property: {
    type: Object,
    required: true
  },
  showActions: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['share'])

const favoritesStore = useFavoritesStore()
const { formatCurrency, formatArea } = useFormat()

const isFavorite = computed(() => favoritesStore.checkIsFavorite(props.property.id))

const toggleFavorite = (e) => {
  e.preventDefault()
  e.stopPropagation()
  favoritesStore.toggleFavorite(props.property.id)
}

const handleShare = (e) => {
  e.preventDefault()
  e.stopPropagation()
  emit('share', props.property)
}

const purposeLabel = computed(() => {
  return props.property.purpose === 'aluguel' ? 'Aluguel' : 'Venda'
})

const purposeClass = computed(() => {
  return props.property.purpose === 'aluguel' 
    ? 'bg-purple-500' 
    : 'bg-primary-500'
})
</script>

<template>
  <RouterLink
    :to="`/imoveis/${property.id}`"
    class="group card card-hover overflow-hidden block"
  >
    <!-- Image -->
    <div class="relative aspect-[4/3] overflow-hidden">
      <img
        :src="property.images[0]"
        :alt="property.title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      
      <!-- Overlay Gradient -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <!-- Badges -->
      <div class="absolute top-4 left-4 flex flex-wrap gap-2">
        <span :class="[purposeClass, 'px-3 py-1 rounded-full text-white text-xs font-semibold shadow-md']">
          {{ purposeLabel }}
        </span>
        <span v-if="property.featured" class="px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-semibold shadow-md">
          Destaque
        </span>
      </div>

      <!-- Actions -->
      <div v-if="showActions" class="absolute top-4 right-4 flex flex-col gap-2">
        <button
          @click="toggleFavorite"
          :class="[
            'w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shadow-md',
            isFavorite 
              ? 'bg-red-500 text-white' 
              : 'bg-white/90 text-gray-600 hover:bg-white hover:text-red-500'
          ]"
        >
          <Heart :class="['w-4 h-4', isFavorite ? 'fill-current' : '']" />
        </button>
        <button
          @click="handleShare"
          class="w-9 h-9 rounded-full bg-white/90 text-gray-600 flex items-center justify-center hover:bg-white hover:text-primary-500 transition-all duration-300 shadow-md"
        >
          <Share2 class="w-4 h-4" />
        </button>
      </div>

      <!-- Price -->
      <div class="absolute bottom-4 left-4 right-4">
        <div class="flex items-end justify-between">
          <div>
            <p v-if="property.purpose === 'aluguel'" class="text-white/80 text-xs mb-1">
              A partir de
            </p>
            <p class="text-white font-bold text-xl drop-shadow-lg">
              {{ formatCurrency(property.price) }}
              <span v-if="property.purpose === 'aluguel'" class="text-sm font-normal">/mês</span>
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Content -->
    <div class="p-5">
      <!-- Title -->
      <h3 class="font-semibold text-gray-800 line-clamp-2 mb-2 group-hover:text-primary-500 transition-colors">
        {{ property.title }}
      </h3>

      <!-- Location -->
      <div class="flex items-center gap-1.5 text-gray-500 text-sm mb-4">
        <MapPin class="w-4 h-4 text-primary-500 flex-shrink-0" />
        <span class="line-clamp-1">
          {{ property.address.neighborhood }}, {{ property.address.city }}
        </span>
      </div>

      <!-- Features -->
      <div class="flex items-center gap-4 pt-4 border-t border-gray-100">
        <div v-if="property.bedrooms > 0" class="flex items-center gap-1.5 text-gray-600">
          <Bed class="w-4 h-4 text-gray-400" />
          <span class="text-sm">{{ property.bedrooms }}</span>
        </div>
        <div v-if="property.bathrooms > 0" class="flex items-center gap-1.5 text-gray-600">
          <Bath class="w-4 h-4 text-gray-400" />
          <span class="text-sm">{{ property.bathrooms }}</span>
        </div>
        <div v-if="property.parkingSpots > 0" class="flex items-center gap-1.5 text-gray-600">
          <Car class="w-4 h-4 text-gray-400" />
          <span class="text-sm">{{ property.parkingSpots }}</span>
        </div>
        <div class="flex items-center gap-1.5 text-gray-600 ml-auto">
          <Maximize class="w-4 h-4 text-gray-400" />
          <span class="text-sm">{{ formatArea(property.area) }}</span>
        </div>
      </div>
    </div>
  </RouterLink>
</template>
