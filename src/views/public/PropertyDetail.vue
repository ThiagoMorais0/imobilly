<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import PropertyCard from '@/components/property/PropertyCard.vue'
import ShareModal from '@/components/ui/ShareModal.vue'
import Modal from '@/components/ui/Modal.vue'
import { usePropertiesStore } from '@/stores/properties'
import { useRealtorsStore } from '@/stores/realtors'
import { useFavoritesStore } from '@/stores/favorites'
import { useLeadsStore } from '@/stores/leads'
import { useFormat } from '@/composables/useFormat'
import { useShare } from '@/composables/useShare'
import { useToast } from '@/composables/useToast'
import { vMaska } from 'maska/vue'
import {
  Heart,
  Share2,
  MapPin,
  Bed,
  Bath,
  Car,
  Maximize,
  Calendar,
  Phone,
  Mail,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  Check,
  Building2,
  Ruler,
  DollarSign,
  Home,
  Printer
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const propertiesStore = usePropertiesStore()
const realtorsStore = useRealtorsStore()
const favoritesStore = useFavoritesStore()
const leadsStore = useLeadsStore()
const { formatCurrency, formatArea, formatAddress, formatPhone, formatType, formatPurpose } = useFormat()
const share = useShare()
const toast = useToast()

// State
const loading = ref(true)
const currentImageIndex = ref(0)
const showGalleryModal = ref(false)
const showScheduleModal = ref(false)
const shareModal = ref(false)
const submitting = ref(false)

// Schedule form
const scheduleForm = ref({
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  message: ''
})

// Property data
const property = computed(() => propertiesStore.getPropertyById(route.params.id))
const realtor = computed(() => property.value ? realtorsStore.getRealtorById(property.value.realtorId) : null)
const relatedProperties = computed(() => property.value ? propertiesStore.getRelatedProperties(property.value) : [])
const isFavorite = computed(() => property.value ? favoritesStore.checkIsFavorite(property.value.id) : false)

// Address formatted
const addressFormatted = computed(() => property.value ? formatAddress(property.value.address) : null)

// Amenities with labels
const amenitiesWithLabels = computed(() => {
  if (!property.value) return []
  const allAmenities = propertiesStore.amenities
  return property.value.amenities.map(id => {
    const amenity = allAmenities.find(a => a.id === id)
    return amenity || { id, label: id }
  })
})

// Gallery navigation
const nextImage = () => {
  if (property.value) {
    currentImageIndex.value = (currentImageIndex.value + 1) % property.value.images.length
  }
}

const prevImage = () => {
  if (property.value) {
    currentImageIndex.value = (currentImageIndex.value - 1 + property.value.images.length) % property.value.images.length
  }
}

const selectImage = (index) => {
  currentImageIndex.value = index
}

// Toggle favorite
const toggleFavorite = () => {
  if (property.value) {
    const added = favoritesStore.toggleFavorite(property.value.id)
    toast.success(added ? 'Adicionado aos favoritos!' : 'Removido dos favoritos')
  }
}

// Open WhatsApp
const openWhatsApp = () => {
  if (realtor.value && property.value) {
    const message = `Olá! Tenho interesse no imóvel: ${property.value.title}. Podemos conversar?`
    share.openWhatsAppChat(realtor.value.whatsapp, message)
  }
}

// Submit schedule form
const submitSchedule = async () => {
  if (!scheduleForm.value.name || !scheduleForm.value.phone || !scheduleForm.value.date) {
    toast.error('Preencha os campos obrigatórios')
    return
  }

  submitting.value = true

  const result = await leadsStore.submitContactForm({
    ...scheduleForm.value,
    propertyId: property.value.id,
    propertyTitle: property.value.title,
    type: 'visita'
  })

  submitting.value = false

  if (result.success) {
    toast.success('Visita agendada com sucesso! Entraremos em contato em breve.')
    showScheduleModal.value = false
    scheduleForm.value = { name: '', email: '', phone: '', date: '', time: '', message: '' }
  } else {
    toast.error('Erro ao agendar visita. Tente novamente.')
  }
}

// Print page
const printPage = () => {
  window.print()
}

// Load data
onMounted(async () => {
  await new Promise(resolve => setTimeout(resolve, 500))
  loading.value = false

  if (!property.value) {
    router.push('/imoveis')
  }
})
</script>

<template>
  <PublicLayout>
    <!-- Loading State -->
    <div v-if="loading" class="min-h-screen flex items-center justify-center">
      <div class="w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin"></div>
    </div>

    <!-- Property Content -->
    <template v-else-if="property">
      <!-- Breadcrumb -->
      <div class="bg-gray-50 border-b border-gray-100">
        <div class="container-custom py-4">
          <nav class="flex items-center gap-2 text-sm">
            <RouterLink to="/" class="text-gray-500 hover:text-primary-500">Início</RouterLink>
            <span class="text-gray-300">/</span>
            <RouterLink to="/imoveis" class="text-gray-500 hover:text-primary-500">Imóveis</RouterLink>
            <span class="text-gray-300">/</span>
            <span class="text-gray-700 truncate max-w-xs">{{ property.title }}</span>
          </nav>
        </div>
      </div>

      <!-- Gallery Section -->
      <section class="bg-gray-900">
        <div class="container-custom py-4">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <!-- Main Image -->
            <div class="lg:col-span-2 relative aspect-[16/10] rounded-2xl overflow-hidden group">
              <img
                :src="property.images[currentImageIndex]"
                :alt="property.title"
                class="w-full h-full object-cover"
              />
              
              <!-- Navigation -->
              <button
                @click="prevImage"
                class="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-gray-800 hover:bg-white transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft class="w-6 h-6" />
              </button>
              <button
                @click="nextImage"
                class="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-gray-800 hover:bg-white transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronRight class="w-6 h-6" />
              </button>

              <!-- Zoom button -->
              <button
                @click="showGalleryModal = true"
                class="absolute bottom-4 right-4 px-4 py-2 bg-white/90 rounded-xl flex items-center gap-2 text-gray-800 hover:bg-white transition-all"
              >
                <ZoomIn class="w-5 h-5" />
                <span class="font-medium">Ver fotos</span>
              </button>

              <!-- Image counter -->
              <div class="absolute bottom-4 left-4 px-3 py-1.5 bg-black/50 rounded-full text-white text-sm">
                {{ currentImageIndex + 1 }} / {{ property.images.length }}
              </div>
            </div>

            <!-- Thumbnails -->
            <div class="hidden lg:grid grid-cols-2 gap-4">
              <button
                v-for="(image, index) in property.images.slice(0, 4)"
                :key="index"
                @click="selectImage(index)"
                :class="[
                  'relative aspect-square rounded-xl overflow-hidden',
                  currentImageIndex === index ? 'ring-2 ring-primary-500' : ''
                ]"
              >
                <img :src="image" :alt="`Foto ${index + 1}`" class="w-full h-full object-cover" />
                <div
                  v-if="index === 3 && property.images.length > 4"
                  class="absolute inset-0 bg-black/50 flex items-center justify-center"
                >
                  <span class="text-white font-semibold">+{{ property.images.length - 4 }}</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Property Info -->
      <section class="py-8 lg:py-12">
        <div class="container-custom">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Main Content -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Header -->
              <div>
                <div class="flex flex-wrap items-center gap-3 mb-4">
                  <span
                    :class="[
                      'px-3 py-1 rounded-full text-sm font-semibold',
                      property.purpose === 'aluguel' 
                        ? 'bg-purple-100 text-purple-700' 
                        : 'bg-primary-100 text-primary-700'
                    ]"
                  >
                    {{ formatPurpose(property.purpose) }}
                  </span>
                  <span class="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm font-medium">
                    {{ formatType(property.type) }}
                  </span>
                  <span v-if="property.featured" class="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-sm font-semibold">
                    Destaque
                  </span>
                </div>

                <h1 class="text-2xl lg:text-3xl font-display font-bold text-gray-800 mb-4">
                  {{ property.title }}
                </h1>

                <div class="flex items-center gap-2 text-gray-600">
                  <MapPin class="w-5 h-5 text-primary-500" />
                  <span>{{ addressFormatted?.full }}</span>
                </div>
              </div>

              <!-- Quick Features -->
              <div class="flex flex-wrap gap-6 p-6 bg-gray-50 rounded-2xl">
                <div v-if="property.bedrooms > 0" class="flex items-center gap-3">
                  <div class="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Bed class="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <p class="text-lg font-semibold text-gray-800">{{ property.bedrooms }}</p>
                    <p class="text-sm text-gray-500">Quartos</p>
                  </div>
                </div>

                <div v-if="property.bathrooms > 0" class="flex items-center gap-3">
                  <div class="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Bath class="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <p class="text-lg font-semibold text-gray-800">{{ property.bathrooms }}</p>
                    <p class="text-sm text-gray-500">Banheiros</p>
                  </div>
                </div>

                <div v-if="property.parkingSpots > 0" class="flex items-center gap-3">
                  <div class="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Car class="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <p class="text-lg font-semibold text-gray-800">{{ property.parkingSpots }}</p>
                    <p class="text-sm text-gray-500">Vagas</p>
                  </div>
                </div>

                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Maximize class="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <p class="text-lg font-semibold text-gray-800">{{ property.area }}</p>
                    <p class="text-sm text-gray-500">m² área</p>
                  </div>
                </div>
              </div>

              <!-- Description -->
              <div>
                <h2 class="text-xl font-semibold text-gray-800 mb-4">Descrição</h2>
                <div class="prose prose-gray max-w-none rich-text-content" v-html="property.description"></div>
              </div>

              <!-- Characteristics Table -->
              <div>
                <h2 class="text-xl font-semibold text-gray-800 mb-4">Características</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div class="flex items-center gap-3">
                      <Home class="w-5 h-5 text-gray-400" />
                      <span class="text-gray-600">Tipo</span>
                    </div>
                    <span class="font-medium text-gray-800">{{ formatType(property.type) }}</span>
                  </div>

                  <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div class="flex items-center gap-3">
                      <Ruler class="w-5 h-5 text-gray-400" />
                      <span class="text-gray-600">Área</span>
                    </div>
                    <span class="font-medium text-gray-800">{{ formatArea(property.area) }}</span>
                  </div>

                  <div v-if="property.suites" class="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div class="flex items-center gap-3">
                      <Bed class="w-5 h-5 text-gray-400" />
                      <span class="text-gray-600">Suítes</span>
                    </div>
                    <span class="font-medium text-gray-800">{{ property.suites }}</span>
                  </div>

                  <div v-if="property.condoFee" class="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div class="flex items-center gap-3">
                      <Building2 class="w-5 h-5 text-gray-400" />
                      <span class="text-gray-600">Condomínio</span>
                    </div>
                    <span class="font-medium text-gray-800">{{ formatCurrency(property.condoFee) }}/mês</span>
                  </div>

                  <div v-if="property.iptu" class="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div class="flex items-center gap-3">
                      <DollarSign class="w-5 h-5 text-gray-400" />
                      <span class="text-gray-600">IPTU</span>
                    </div>
                    <span class="font-medium text-gray-800">{{ formatCurrency(property.iptu) }}/mês</span>
                  </div>
                </div>
              </div>

              <!-- Amenities -->
              <div v-if="amenitiesWithLabels.length > 0">
                <h2 class="text-xl font-semibold text-gray-800 mb-4">Comodidades</h2>
                <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <div
                    v-for="amenity in amenitiesWithLabels"
                    :key="amenity.id"
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
                  >
                    <Check class="w-5 h-5 text-green-500" />
                    <span class="text-gray-700">{{ amenity.label }}</span>
                  </div>
                </div>
              </div>

              <!-- Location Map -->
              <div>
                <h2 class="text-xl font-semibold text-gray-800 mb-4">Localização</h2>
                <div class="aspect-video bg-gray-100 rounded-2xl overflow-hidden relative">
                  <!-- Mock Map -->
                  <div class="absolute inset-0 bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center">
                    <div class="text-center">
                      <MapPin class="w-16 h-16 text-primary-500 mx-auto mb-4" />
                      <p class="text-gray-600 font-medium">{{ addressFormatted?.line2 }}</p>
                      <p class="text-sm text-gray-500 mt-2">Mapa ilustrativo</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Sidebar -->
            <div class="lg:col-span-1">
              <div class="sticky top-28 space-y-6">
                <!-- Price Card -->
                <div class="card p-6">
                  <div class="mb-6">
                    <p v-if="property.purpose === 'aluguel'" class="text-sm text-gray-500 mb-1">Aluguel mensal</p>
                    <p class="text-3xl font-bold text-primary-500">
                      {{ formatCurrency(property.price) }}
                      <span v-if="property.purpose === 'aluguel'" class="text-lg font-normal text-gray-500">/mês</span>
                    </p>
                  </div>

                  <div class="space-y-3 mb-6">
                    <button
                      @click="openWhatsApp"
                      class="w-full btn bg-green-500 hover:bg-green-600 text-white gap-2"
                    >
                      <MessageCircle class="w-5 h-5" />
                      Chamar no WhatsApp
                    </button>

                    <button
                      @click="showScheduleModal = true"
                      class="w-full btn btn-primary gap-2"
                    >
                      <Calendar class="w-5 h-5" />
                      Agendar visita
                    </button>
                  </div>

                  <div class="flex gap-3">
                    <button
                      @click="toggleFavorite"
                      :class="[
                        'flex-1 btn gap-2',
                        isFavorite ? 'bg-red-50 text-red-500 border border-red-200' : 'btn-ghost'
                      ]"
                    >
                      <Heart :class="['w-5 h-5', isFavorite ? 'fill-current' : '']" />
                      {{ isFavorite ? 'Salvo' : 'Salvar' }}
                    </button>
                    <button
                      @click="shareModal = true"
                      class="flex-1 btn btn-ghost gap-2"
                    >
                      <Share2 class="w-5 h-5" />
                      Compartilhar
                    </button>
                  </div>
                </div>

                <!-- Realtor Card -->
                <div v-if="realtor" class="card p-6">
                  <h3 class="font-semibold text-gray-800 mb-4">Corretor responsável</h3>
                  <div class="flex items-center gap-4 mb-4">
                    <img
                      :src="realtor.avatar"
                      :alt="realtor.name"
                      class="w-16 h-16 rounded-xl object-cover"
                    />
                    <div>
                      <p class="font-semibold text-gray-800">{{ realtor.name }}</p>
                      <p class="text-sm text-gray-500">{{ realtor.creci }}</p>
                    </div>
                  </div>
                  <div class="space-y-2">
                    <a
                      :href="`tel:${realtor.phone}`"
                      class="flex items-center gap-3 text-gray-600 hover:text-primary-500 transition-colors"
                    >
                      <Phone class="w-4 h-4" />
                      <span>{{ formatPhone(realtor.phone) }}</span>
                    </a>
                    <a
                      :href="`mailto:${realtor.email}`"
                      class="flex items-center gap-3 text-gray-600 hover:text-primary-500 transition-colors"
                    >
                      <Mail class="w-4 h-4" />
                      <span>{{ realtor.email }}</span>
                    </a>
                  </div>
                </div>

                <!-- Actions -->
                <button
                  @click="printPage"
                  class="w-full btn btn-ghost gap-2"
                >
                  <Printer class="w-5 h-5" />
                  Imprimir
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Related Properties -->
      <section v-if="relatedProperties.length > 0" class="py-12 bg-gray-50">
        <div class="container-custom">
          <h2 class="text-2xl font-display font-bold text-gray-800 mb-8">Imóveis relacionados</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <PropertyCard
              v-for="prop in relatedProperties"
              :key="prop.id"
              :property="prop"
            />
          </div>
        </div>
      </section>
    </template>

    <!-- Gallery Modal -->
    <Modal v-model="showGalleryModal" size="xl" :hide-close="false">
      <div class="relative">
        <img
          :src="property?.images[currentImageIndex]"
          :alt="property?.title"
          class="w-full max-h-[70vh] object-contain rounded-lg"
        />
        <button
          @click="prevImage"
          class="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-gray-800 hover:bg-white transition-all shadow-lg"
        >
          <ChevronLeft class="w-6 h-6" />
        </button>
        <button
          @click="nextImage"
          class="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-gray-800 hover:bg-white transition-all shadow-lg"
        >
          <ChevronRight class="w-6 h-6" />
        </button>
      </div>
      <div class="flex gap-2 mt-4 overflow-x-auto pb-2">
        <button
          v-for="(image, index) in property?.images"
          :key="index"
          @click="selectImage(index)"
          :class="[
            'flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden',
            currentImageIndex === index ? 'ring-2 ring-primary-500' : ''
          ]"
        >
          <img :src="image" :alt="`Foto ${index + 1}`" class="w-full h-full object-cover" />
        </button>
      </div>
    </Modal>

    <!-- Schedule Modal -->
    <Modal v-model="showScheduleModal" title="Agendar visita" size="md">
      <form @submit.prevent="submitSchedule" class="space-y-4">
        <div>
          <label class="label">Nome completo *</label>
          <input
            v-model="scheduleForm.name"
            type="text"
            class="input"
            placeholder="Seu nome"
            required
          />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="label">Telefone *</label>
            <input
              v-model="scheduleForm.phone"
              v-maska
              data-maska="(##) #####-####"
              type="text"
              class="input"
              placeholder="(00) 00000-0000"
              required
            />
          </div>
          <div>
            <label class="label">E-mail</label>
            <input
              v-model="scheduleForm.email"
              type="email"
              class="input"
              placeholder="seu@email.com"
            />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="label">Data preferencial *</label>
            <input
              v-model="scheduleForm.date"
              v-maska
              data-maska="##/##/####"
              type="text"
              class="input"
              placeholder="DD/MM/AAAA"
              required
            />
          </div>
          <div>
            <label class="label">Horário</label>
            <select v-model="scheduleForm.time" class="select">
              <option value="">Selecione</option>
              <option value="09:00">09:00</option>
              <option value="10:00">10:00</option>
              <option value="11:00">11:00</option>
              <option value="14:00">14:00</option>
              <option value="15:00">15:00</option>
              <option value="16:00">16:00</option>
              <option value="17:00">17:00</option>
            </select>
          </div>
        </div>

        <div>
          <label class="label">Mensagem</label>
          <textarea
            v-model="scheduleForm.message"
            class="input min-h-[100px]"
            placeholder="Alguma observação?"
          ></textarea>
        </div>

        <button
          type="submit"
          :disabled="submitting"
          class="w-full btn btn-primary"
        >
          <span v-if="submitting" class="flex items-center gap-2">
            <div class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            Agendando...
          </span>
          <span v-else>Confirmar agendamento</span>
        </button>
      </form>
    </Modal>

    <!-- Share Modal -->
    <ShareModal
      v-model="shareModal"
      :title="property?.title || ''"
      :url="property ? `/imoveis/${property.id}` : ''"
    />
  </PublicLayout>
</template>
