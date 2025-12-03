<script setup>
import { ref, computed } from 'vue'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import { usePropertiesStore } from '@/stores/properties'
import { useLeadsStore } from '@/stores/leads'
import { useToast } from '@/composables/useToast'
import { vMaska } from 'maska/vue'
import { 
  Upload, 
  Home, 
  MapPin, 
  DollarSign, 
  User,
  Phone,
  Mail,
  Check,
  ArrowRight,
  ArrowLeft,
  Camera
} from 'lucide-vue-next'

const propertiesStore = usePropertiesStore()
const leadsStore = useLeadsStore()
const toast = useToast()

const currentStep = ref(1)
const submitting = ref(false)
const submitted = ref(false)

const form = ref({
  // Step 1 - Property Info
  type: '',
  purpose: '',
  title: '',
  description: '',
  
  // Step 2 - Features
  area: '',
  bedrooms: '',
  bathrooms: '',
  parkingSpots: '',
  amenities: [],
  
  // Step 3 - Location
  zipCode: '',
  street: '',
  number: '',
  complement: '',
  neighborhood: '',
  city: '',
  state: '',
  
  // Step 4 - Price & Contact
  price: '',
  condoFee: '',
  iptu: '',
  ownerName: '',
  ownerEmail: '',
  ownerPhone: ''
})

const types = computed(() => propertiesStore.types)
const purposes = computed(() => propertiesStore.purposes)
const amenities = computed(() => propertiesStore.amenities)

const steps = [
  { number: 1, title: 'Tipo do Imóvel', icon: Home },
  { number: 2, title: 'Características', icon: Check },
  { number: 3, title: 'Localização', icon: MapPin },
  { number: 4, title: 'Preço e Contato', icon: DollarSign }
]

const canProceed = computed(() => {
  switch (currentStep.value) {
    case 1:
      return form.value.type && form.value.purpose && form.value.title
    case 2:
      return form.value.area && form.value.bedrooms
    case 3:
      return form.value.zipCode && form.value.city && form.value.state
    case 4:
      return form.value.price && form.value.ownerName && form.value.ownerPhone
    default:
      return false
  }
})

const nextStep = () => {
  if (currentStep.value < 4 && canProceed.value) {
    currentStep.value++
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const prevStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const toggleAmenity = (amenityId) => {
  const index = form.value.amenities.indexOf(amenityId)
  if (index === -1) {
    form.value.amenities.push(amenityId)
  } else {
    form.value.amenities.splice(index, 1)
  }
}

const submitForm = async () => {
  if (!canProceed.value) {
    toast.error('Preencha todos os campos obrigatórios')
    return
  }

  submitting.value = true

  // Simulate form submission
  await new Promise(resolve => setTimeout(resolve, 2000))

  // Add lead
  await leadsStore.submitContactForm({
    name: form.value.ownerName,
    email: form.value.ownerEmail,
    phone: form.value.ownerPhone,
    message: `Anúncio de imóvel: ${form.value.title} - ${form.value.type} para ${form.value.purpose}`,
    type: 'anuncio'
  })

  submitting.value = false
  submitted.value = true
  toast.success('Seu anúncio foi enviado com sucesso!')
}
</script>

<template>
  <PublicLayout>
    <!-- Hero Section -->
    <section class="relative py-16 bg-gradient-to-br from-primary-500 to-primary-600 overflow-hidden">
      <div class="absolute inset-0 bg-pattern-waves opacity-10"></div>
      <div class="container-custom relative z-10">
        <div class="max-w-3xl">
          <h1 class="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Anuncie seu Imóvel
          </h1>
          <p class="text-lg text-primary-100">
            Cadastre seu imóvel e alcance milhares de potenciais compradores e locatários.
          </p>
        </div>
      </div>
    </section>

    <!-- Success State -->
    <section v-if="submitted" class="py-20 bg-gray-50">
      <div class="container-custom">
        <div class="max-w-lg mx-auto text-center">
          <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check class="w-10 h-10 text-green-500" />
          </div>
          <h2 class="text-2xl font-display font-bold text-gray-800 mb-4">
            Anúncio enviado com sucesso!
          </h2>
          <p class="text-gray-600 mb-8">
            Sua solicitação foi recebida. Nossa equipe entrará em contato em até 24 horas 
            para validar as informações e ativar seu anúncio.
          </p>
          <RouterLink to="/imoveis" class="btn btn-primary">
            Ver imóveis disponíveis
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Form -->
    <section v-else class="py-12 bg-gray-50">
      <div class="container-custom">
        <div class="max-w-3xl mx-auto">
          <!-- Progress Steps -->
          <div class="flex items-center justify-between mb-12">
            <div 
              v-for="step in steps" 
              :key="step.number"
              class="flex-1 relative"
            >
              <div class="flex items-center">
                <div
                  :class="[
                    'w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-colors',
                    currentStep >= step.number
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                  ]"
                >
                  <component :is="step.icon" class="w-5 h-5" />
                </div>
                <div 
                  v-if="step.number < 4"
                  :class="[
                    'flex-1 h-1 mx-2',
                    currentStep > step.number ? 'bg-primary-500' : 'bg-gray-200'
                  ]"
                ></div>
              </div>
              <p 
                :class="[
                  'absolute -bottom-6 left-0 text-xs font-medium whitespace-nowrap',
                  currentStep >= step.number ? 'text-primary-500' : 'text-gray-400'
                ]"
              >
                {{ step.title }}
              </p>
            </div>
          </div>

          <!-- Form Card -->
          <div class="bg-white rounded-2xl shadow-soft p-8 mt-8">
            <!-- Step 1: Property Type -->
            <div v-if="currentStep === 1" class="space-y-6">
              <h2 class="text-xl font-semibold text-gray-800 mb-6">Informações básicas</h2>

              <div>
                <label class="label">Tipo do imóvel *</label>
                <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <button
                    v-for="type in types"
                    :key="type.id"
                    @click="form.type = type.id"
                    :class="[
                      'p-4 rounded-xl border-2 text-left transition-all',
                      form.type === type.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    ]"
                  >
                    <span class="font-medium text-gray-800">{{ type.label }}</span>
                  </button>
                </div>
              </div>

              <div>
                <label class="label">Finalidade *</label>
                <div class="grid grid-cols-2 gap-3">
                  <button
                    v-for="purpose in purposes"
                    :key="purpose.id"
                    @click="form.purpose = purpose.id"
                    :class="[
                      'p-4 rounded-xl border-2 text-center transition-all',
                      form.purpose === purpose.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    ]"
                  >
                    <span class="font-medium text-gray-800">{{ purpose.label }}</span>
                  </button>
                </div>
              </div>

              <div>
                <label class="label">Título do anúncio *</label>
                <input
                  v-model="form.title"
                  type="text"
                  class="input"
                  placeholder="Ex: Apartamento 3 quartos no Centro"
                />
              </div>

              <div>
                <label class="label">Descrição</label>
                <textarea
                  v-model="form.description"
                  class="input min-h-[120px]"
                  placeholder="Descreva os detalhes e diferenciais do imóvel..."
                ></textarea>
              </div>
            </div>

            <!-- Step 2: Features -->
            <div v-if="currentStep === 2" class="space-y-6">
              <h2 class="text-xl font-semibold text-gray-800 mb-6">Características do imóvel</h2>

              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label class="label">Área (m²) *</label>
                  <input
                    v-model="form.area"
                    type="number"
                    class="input"
                    placeholder="150"
                  />
                </div>
                <div>
                  <label class="label">Quartos *</label>
                  <input
                    v-model="form.bedrooms"
                    type="number"
                    class="input"
                    placeholder="3"
                  />
                </div>
                <div>
                  <label class="label">Banheiros</label>
                  <input
                    v-model="form.bathrooms"
                    type="number"
                    class="input"
                    placeholder="2"
                  />
                </div>
                <div>
                  <label class="label">Vagas</label>
                  <input
                    v-model="form.parkingSpots"
                    type="number"
                    class="input"
                    placeholder="2"
                  />
                </div>
              </div>

              <div>
                <label class="label">Comodidades</label>
                <div class="grid grid-cols-2 md:grid-cols-3 gap-2">
                  <label
                    v-for="amenity in amenities.slice(0, 12)"
                    :key="amenity.id"
                    :class="[
                      'flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors',
                      form.amenities.includes(amenity.id)
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    ]"
                  >
                    <input
                      type="checkbox"
                      :checked="form.amenities.includes(amenity.id)"
                      @change="toggleAmenity(amenity.id)"
                      class="sr-only"
                    />
                    <Check 
                      v-if="form.amenities.includes(amenity.id)" 
                      class="w-4 h-4 text-primary-500" 
                    />
                    <div v-else class="w-4 h-4 border-2 border-gray-300 rounded"></div>
                    <span class="text-sm text-gray-700">{{ amenity.label }}</span>
                  </label>
                </div>
              </div>
            </div>

            <!-- Step 3: Location -->
            <div v-if="currentStep === 3" class="space-y-6">
              <h2 class="text-xl font-semibold text-gray-800 mb-6">Localização</h2>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="label">CEP *</label>
                  <input
                    v-model="form.zipCode"
                    v-maska
                    data-maska="#####-###"
                    type="text"
                    class="input"
                    placeholder="00000-000"
                  />
                </div>
              </div>

              <div class="grid grid-cols-3 gap-4">
                <div class="col-span-2">
                  <label class="label">Rua</label>
                  <input
                    v-model="form.street"
                    type="text"
                    class="input"
                    placeholder="Nome da rua"
                  />
                </div>
                <div>
                  <label class="label">Número</label>
                  <input
                    v-model="form.number"
                    type="text"
                    class="input"
                    placeholder="123"
                  />
                </div>
              </div>

              <div>
                <label class="label">Complemento</label>
                <input
                  v-model="form.complement"
                  type="text"
                  class="input"
                  placeholder="Apt, Bloco, etc."
                />
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="label">Bairro</label>
                  <input
                    v-model="form.neighborhood"
                    type="text"
                    class="input"
                    placeholder="Bairro"
                  />
                </div>
                <div>
                  <label class="label">Cidade *</label>
                  <input
                    v-model="form.city"
                    type="text"
                    class="input"
                    placeholder="Cidade"
                  />
                </div>
              </div>

              <div class="w-1/2">
                <label class="label">Estado *</label>
                <select v-model="form.state" class="select">
                  <option value="">Selecione</option>
                  <option value="SP">São Paulo</option>
                  <option value="RJ">Rio de Janeiro</option>
                  <option value="MG">Minas Gerais</option>
                  <option value="RS">Rio Grande do Sul</option>
                  <option value="PR">Paraná</option>
                  <!-- Add more states -->
                </select>
              </div>
            </div>

            <!-- Step 4: Price & Contact -->
            <div v-if="currentStep === 4" class="space-y-6">
              <h2 class="text-xl font-semibold text-gray-800 mb-6">Preço e Contato</h2>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label class="label">Valor *</label>
                  <input
                    v-model="form.price"
                    v-maska
                    data-maska="R$ #.###.###"
                    data-maska-tokens="#:[0-9]:repeated"
                    type="text"
                    class="input"
                    placeholder="R$ 0"
                  />
                </div>
                <div>
                  <label class="label">Condomínio</label>
                  <input
                    v-model="form.condoFee"
                    v-maska
                    data-maska="R$ #.###"
                    data-maska-tokens="#:[0-9]:repeated"
                    type="text"
                    class="input"
                    placeholder="R$ 0"
                  />
                </div>
                <div>
                  <label class="label">IPTU mensal</label>
                  <input
                    v-model="form.iptu"
                    v-maska
                    data-maska="R$ #.###"
                    data-maska-tokens="#:[0-9]:repeated"
                    type="text"
                    class="input"
                    placeholder="R$ 0"
                  />
                </div>
              </div>

              <hr class="my-6" />

              <h3 class="font-medium text-gray-800">Seus dados de contato</h3>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="label">Nome completo *</label>
                  <input
                    v-model="form.ownerName"
                    type="text"
                    class="input"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label class="label">E-mail</label>
                  <input
                    v-model="form.ownerEmail"
                    type="email"
                    class="input"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div class="w-1/2">
                <label class="label">Telefone / WhatsApp *</label>
                <input
                  v-model="form.ownerPhone"
                  v-maska
                  data-maska="(##) #####-####"
                  type="text"
                  class="input"
                  placeholder="(00) 00000-0000"
                />
              </div>
            </div>

            <!-- Navigation -->
            <div class="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
              <button
                v-if="currentStep > 1"
                @click="prevStep"
                class="btn btn-ghost gap-2"
              >
                <ArrowLeft class="w-4 h-4" />
                Voltar
              </button>
              <div v-else></div>

              <button
                v-if="currentStep < 4"
                @click="nextStep"
                :disabled="!canProceed"
                class="btn btn-primary gap-2"
              >
                Próximo
                <ArrowRight class="w-4 h-4" />
              </button>
              <button
                v-else
                @click="submitForm"
                :disabled="!canProceed || submitting"
                class="btn btn-primary gap-2"
              >
                <span v-if="submitting" class="flex items-center gap-2">
                  <div class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Enviando...
                </span>
                <template v-else>
                  Enviar anúncio
                  <Check class="w-4 h-4" />
                </template>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </PublicLayout>
</template>
