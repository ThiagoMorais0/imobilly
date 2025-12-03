<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePropertiesStore } from '@/stores/properties'
import { useRealtorsStore } from '@/stores/realtors'
import { useToast } from '@/composables/useToast'
import { vMaska } from 'maska/vue'
import {
  Save,
  ArrowLeft,
  Upload,
  X,
  Image as ImageIcon,
  MapPin,
  Check
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const propertiesStore = usePropertiesStore()
const realtorsStore = useRealtorsStore()
const toast = useToast()

const isEditing = computed(() => !!route.params.id)
const loading = ref(false)
const saving = ref(false)

const form = ref({
  title: '',
  type: '',
  purpose: 'venda',
  price: '',
  condoFee: '',
  iptu: '',
  area: '',
  bedrooms: '',
  suites: '',
  bathrooms: '',
  parkingSpots: '',
  description: '',
  address: {
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: '',
    zipCode: '',
    latitude: '',
    longitude: ''
  },
  amenities: [],
  images: [],
  featured: false,
  status: 'ativo',
  realtorId: ''
})

// Image upload
const fileInput = ref(null)
const uploadingImages = ref(false)

// CEP search
const searchingCep = ref(false)

const searchCep = async () => {
  const cep = form.value.address.zipCode?.replace(/\D/g, '')
  if (!cep || cep.length !== 8) return

  searchingCep.value = true
  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    const data = await response.json()

    if (data.erro) {
      toast.error('CEP não encontrado')
      return
    }

    // Preencher campos automaticamente
    form.value.address.street = data.logradouro || ''
    form.value.address.neighborhood = data.bairro || ''
    form.value.address.city = data.localidade || ''
    form.value.address.state = data.uf || ''
    form.value.address.complement = data.complemento || ''

    toast.success('Endereço encontrado!')
  } catch (error) {
    console.error('Erro ao buscar CEP:', error)
    toast.error('Erro ao buscar CEP')
  } finally {
    searchingCep.value = false
  }
}

// Watch para buscar CEP automaticamente quando completar 9 caracteres (com máscara)
const handleCepInput = (event) => {
  const value = event.target.value
  if (value.length === 9) { // 00000-000
    searchCep()
  }
}

const types = computed(() => propertiesStore.types)
const statuses = computed(() => propertiesStore.statuses)
const amenities = computed(() => propertiesStore.amenities)
const realtors = computed(() => realtorsStore.activeRealtors)

const parsePrice = (value) => {
  if (!value) return 0
  return parseInt(value.replace(/\D/g, '')) || 0
}

// Formatar valor como moeda brasileira
const formatCurrency = (value) => {
  if (!value) return ''
  const number = parseInt(value.toString().replace(/\D/g, ''))
  if (isNaN(number)) return ''
  return number.toLocaleString('pt-BR')
}

// Handler para input de preço
const handlePriceInput = (event, field) => {
  const rawValue = event.target.value.replace(/\D/g, '')
  form.value[field] = formatCurrency(rawValue)
}

const toggleAmenity = (amenityId) => {
  const index = form.value.amenities.indexOf(amenityId)
  if (index === -1) {
    form.value.amenities.push(amenityId)
  } else {
    form.value.amenities.splice(index, 1)
  }
}

const triggerFileInput = () => {
  fileInput.value?.click()
}

const handleImageUpload = async (event) => {
  const files = event.target.files
  if (!files || files.length === 0) return

  uploadingImages.value = true

  try {
    for (const file of files) {
      // Validar tipo de arquivo
      if (!file.type.startsWith('image/')) {
        toast.error(`Arquivo ${file.name} não é uma imagem`)
        continue
      }

      // Validar tamanho (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast.error(`Arquivo ${file.name} é muito grande (máx 10MB)`)
        continue
      }

      // Fazer upload para Supabase
      const url = await propertiesStore.uploadPropertyImage(
        isEditing.value ? route.params.id : 'temp',
        file
      )

      if (url) {
        form.value.images.push(url)
        toast.success(`Imagem enviada com sucesso!`)
      } else {
        toast.error(`Erro ao enviar ${file.name}`)
      }
    }
  } catch (error) {
    console.error('Erro no upload:', error)
    toast.error('Erro ao fazer upload das imagens')
  } finally {
    uploadingImages.value = false
    // Limpar o input para permitir selecionar o mesmo arquivo novamente
    event.target.value = ''
  }
}

const removeImage = (index) => {
  form.value.images.splice(index, 1)
}

const handleSubmit = async () => {
  // Validação de campos obrigatórios
  const errors = []
  if (!form.value.title) errors.push('título')
  if (!form.value.type) errors.push('tipo')
  if (!form.value.purpose) errors.push('finalidade')
  if (!form.value.price) errors.push('preço')
  if (!form.value.area) errors.push('área')
  if (!form.value.address.city) errors.push('cidade')
  if (!form.value.address.state) errors.push('estado')

  if (errors.length > 0) {
    toast.error(`Preencha: ${errors.join(', ')}`)
    return
  }

  saving.value = true

  try {
    const propertyData = {
      title: form.value.title,
      type: form.value.type,
      purpose: form.value.purpose,
      status: form.value.status || 'ativo',
      price: parsePrice(form.value.price),
      condoFee: parsePrice(form.value.condoFee) || null,
      iptu: parsePrice(form.value.iptu) || null,
      area: parseInt(form.value.area) || 1,
      bedrooms: parseInt(form.value.bedrooms) || 0,
      suites: parseInt(form.value.suites) || 0,
      bathrooms: parseInt(form.value.bathrooms) || 0,
      parkingSpots: parseInt(form.value.parkingSpots) || 0,
      description: form.value.description || '',
      address: {
        street: form.value.address.street || '',
        number: form.value.address.number || '',
        complement: form.value.address.complement || '',
        neighborhood: form.value.address.neighborhood || '',
        city: form.value.address.city,
        state: form.value.address.state,
        zipCode: form.value.address.zipCode || '',
        latitude: form.value.address.latitude || null,
        longitude: form.value.address.longitude || null
      },
      amenities: form.value.amenities || [],
      images: form.value.images || [],
      featured: form.value.featured || false,
      realtorId: form.value.realtorId || null
    }

    console.log('Enviando dados:', propertyData)
    
    let result
    if (isEditing.value) {
      result = await propertiesStore.updateProperty(route.params.id, propertyData)
    } else {
      result = await propertiesStore.addProperty(propertyData)
    }

    if (result) {
      toast.success(isEditing.value ? 'Imóvel atualizado com sucesso!' : 'Imóvel cadastrado com sucesso!')
      router.push('/admin/imoveis')
    } else {
      // Mostrar erro detalhado
      const errorMsg = propertiesStore.error || 'Erro desconhecido'
      console.error('Erro ao salvar:', errorMsg)
      toast.error(`Erro: ${errorMsg}`)
    }
  } catch (error) {
    console.error('Exceção ao salvar:', error)
    toast.error(`Erro: ${error.message || 'Erro ao salvar imóvel'}`)
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  if (isEditing.value) {
    const property = propertiesStore.getPropertyById(route.params.id)
    if (property) {
      form.value = {
        ...property,
        price: formatCurrency(property.price),
        condoFee: formatCurrency(property.condoFee),
        iptu: formatCurrency(property.iptu),
        area: property.area?.toString() || '',
        bedrooms: property.bedrooms?.toString() || '',
        suites: property.suites?.toString() || '',
        bathrooms: property.bathrooms?.toString() || '',
        parkingSpots: property.parkingSpots?.toString() || ''
      }
    } else {
      router.push('/admin/imoveis')
    }
  }
})
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-4">
        <RouterLink
          to="/admin/imoveis"
          class="p-2 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600"
        >
          <ArrowLeft class="w-5 h-5" />
        </RouterLink>
        <div>
          <h1 class="text-2xl font-display font-bold text-gray-800">
            {{ isEditing ? 'Editar Imóvel' : 'Novo Imóvel' }}
          </h1>
          <p class="text-gray-500">
            {{ isEditing ? 'Altere as informações do imóvel' : 'Preencha as informações do imóvel' }}
          </p>
        </div>
      </div>
      <button
        @click="handleSubmit"
        :disabled="saving"
        class="btn btn-primary gap-2"
      >
        <Save v-if="!saving" class="w-5 h-5" />
        <div v-else class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
        {{ saving ? 'Salvando...' : 'Salvar' }}
      </button>
    </div>

    <form @submit.prevent="handleSubmit" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Main Content -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Basic Info -->
        <div class="bg-white rounded-2xl p-6 shadow-soft space-y-6">
          <h2 class="text-lg font-semibold text-gray-800">Informações básicas</h2>

          <div>
            <label class="label">Título do anúncio *</label>
            <input
              v-model="form.title"
              type="text"
              class="input"
              placeholder="Ex: Apartamento 3 quartos no Centro"
              required
            />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="label">Tipo *</label>
              <select v-model="form.type" class="select" required>
                <option value="">Selecione</option>
                <option v-for="type in types" :key="type.id" :value="type.id">
                  {{ type.label }}
                </option>
              </select>
            </div>
            <div>
              <label class="label">Finalidade *</label>
              <div class="flex gap-3">
                <button
                  type="button"
                  @click="form.purpose = 'venda'"
                  :class="[
                    'flex-1 py-3 rounded-xl border-2 font-medium transition-all',
                    form.purpose === 'venda'
                      ? 'border-primary-500 bg-primary-50 text-primary-600'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  ]"
                >
                  Venda
                </button>
                <button
                  type="button"
                  @click="form.purpose = 'aluguel'"
                  :class="[
                    'flex-1 py-3 rounded-xl border-2 font-medium transition-all',
                    form.purpose === 'aluguel'
                      ? 'border-primary-500 bg-primary-50 text-primary-600'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  ]"
                >
                  Aluguel
                </button>
              </div>
            </div>
          </div>

          <div>
            <label class="label">Descrição</label>
            <textarea
              v-model="form.description"
              class="input min-h-[200px]"
              placeholder="Descreva o imóvel em detalhes..."
            ></textarea>
            <p class="text-xs text-gray-400 mt-1">Você pode usar HTML básico para formatação</p>
          </div>
        </div>

        <!-- Characteristics -->
        <div class="bg-white rounded-2xl p-6 shadow-soft space-y-6">
          <h2 class="text-lg font-semibold text-gray-800">Características</h2>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label class="label">Área (m²)</label>
              <input v-model="form.area" type="number" class="input" placeholder="150" />
            </div>
            <div>
              <label class="label">Quartos</label>
              <input v-model="form.bedrooms" type="number" class="input" placeholder="3" />
            </div>
            <div>
              <label class="label">Suítes</label>
              <input v-model="form.suites" type="number" class="input" placeholder="1" />
            </div>
            <div>
              <label class="label">Banheiros</label>
              <input v-model="form.bathrooms" type="number" class="input" placeholder="2" />
            </div>
          </div>

          <div>
            <label class="label">Vagas de Garagem</label>
            <input v-model="form.parkingSpots" type="number" class="input w-32" placeholder="2" />
          </div>

          <div>
            <label class="label">Comodidades</label>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-2">
              <label
                v-for="amenity in amenities"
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

        <!-- Location -->
        <div class="bg-white rounded-2xl p-6 shadow-soft space-y-6">
          <h2 class="text-lg font-semibold text-gray-800">Localização</h2>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="label">CEP</label>
              <div class="relative">
                <input
                  v-model="form.address.zipCode"
                  v-maska
                  data-maska="#####-###"
                  type="text"
                  class="input pr-10"
                  placeholder="00000-000"
                  @input="handleCepInput"
                />
                <div v-if="searchingCep" class="absolute right-3 top-1/2 -translate-y-1/2">
                  <div class="w-5 h-5 border-2 border-gray-300 border-t-primary-500 rounded-full animate-spin"></div>
                </div>
              </div>
              <p class="text-xs text-gray-400 mt-1">Digite o CEP para preencher automaticamente</p>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-4">
            <div class="col-span-2">
              <label class="label">Rua</label>
              <input v-model="form.address.street" type="text" class="input" placeholder="Nome da rua" />
            </div>
            <div>
              <label class="label">Número</label>
              <input v-model="form.address.number" type="text" class="input" placeholder="123" />
            </div>
          </div>

          <div>
            <label class="label">Complemento</label>
            <input v-model="form.address.complement" type="text" class="input" placeholder="Apt, Bloco, etc." />
          </div>

          <div class="grid grid-cols-3 gap-4">
            <div>
              <label class="label">Bairro</label>
              <input v-model="form.address.neighborhood" type="text" class="input" placeholder="Bairro" />
            </div>
            <div>
              <label class="label">Cidade</label>
              <input v-model="form.address.city" type="text" class="input" placeholder="Cidade" />
            </div>
            <div>
              <label class="label">Estado</label>
              <select v-model="form.address.state" class="select">
                <option value="">UF</option>
                <option value="AC">AC</option>
                <option value="AL">AL</option>
                <option value="AP">AP</option>
                <option value="AM">AM</option>
                <option value="BA">BA</option>
                <option value="CE">CE</option>
                <option value="DF">DF</option>
                <option value="ES">ES</option>
                <option value="GO">GO</option>
                <option value="MA">MA</option>
                <option value="MT">MT</option>
                <option value="MS">MS</option>
                <option value="MG">MG</option>
                <option value="PA">PA</option>
                <option value="PB">PB</option>
                <option value="PR">PR</option>
                <option value="PE">PE</option>
                <option value="PI">PI</option>
                <option value="RJ">RJ</option>
                <option value="RN">RN</option>
                <option value="RS">RS</option>
                <option value="RO">RO</option>
                <option value="RR">RR</option>
                <option value="SC">SC</option>
                <option value="SP">SP</option>
                <option value="SE">SE</option>
                <option value="TO">TO</option>
              </select>
            </div>
          </div>

          <!-- Mock Map -->
          <div class="aspect-video bg-gray-100 rounded-xl flex items-center justify-center">
            <div class="text-center">
              <MapPin class="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p class="text-gray-400 text-sm">Mapa será exibido após salvar</p>
            </div>
          </div>
        </div>

        <!-- Images -->
        <div class="bg-white rounded-2xl p-6 shadow-soft space-y-6">
          <h2 class="text-lg font-semibold text-gray-800">Fotos</h2>

          <!-- Upload Area -->
          <input
            ref="fileInput"
            type="file"
            accept="image/*"
            multiple
            class="hidden"
            @change="handleImageUpload"
          />
          <div
            @click="triggerFileInput"
            :class="[
              'border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors',
              uploadingImages 
                ? 'border-primary-500 bg-primary-50' 
                : 'border-gray-300 hover:border-primary-500 hover:bg-primary-50/50'
            ]"
          >
            <div v-if="uploadingImages" class="flex flex-col items-center">
              <div class="w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mb-3"></div>
              <p class="text-primary-600 font-medium">Enviando imagens...</p>
            </div>
            <div v-else>
              <Upload class="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p class="text-gray-600 font-medium">Clique para adicionar fotos</p>
              <p class="text-sm text-gray-400 mt-1">PNG, JPG até 10MB</p>
            </div>
          </div>

          <!-- Image Grid -->
          <div v-if="form.images.length > 0" class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div
              v-for="(image, index) in form.images"
              :key="index"
              class="relative aspect-square rounded-xl overflow-hidden group"
            >
              <img :src="image" class="w-full h-full object-cover" />
              <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button
                  type="button"
                  @click="removeImage(index)"
                  class="p-2 bg-red-500 text-white rounded-full hover:bg-red-600"
                >
                  <X class="w-5 h-5" />
                </button>
              </div>
              <span
                v-if="index === 0"
                class="absolute top-2 left-2 px-2 py-1 bg-primary-500 text-white text-xs rounded-full"
              >
                Principal
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-6">
        <!-- Pricing -->
        <div class="bg-white rounded-2xl p-6 shadow-soft space-y-4">
          <h2 class="text-lg font-semibold text-gray-800">Valores</h2>

          <div>
            <label class="label">Preço *</label>
            <div class="relative">
              <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">R$</span>
              <input
                :value="form.price"
                @input="handlePriceInput($event, 'price')"
                type="text"
                class="input pl-12"
                placeholder="0"
                required
              />
            </div>
          </div>

          <div>
            <label class="label">Condomínio</label>
            <div class="relative">
              <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">R$</span>
              <input
                :value="form.condoFee"
                @input="handlePriceInput($event, 'condoFee')"
                type="text"
                class="input pl-12"
                placeholder="0"
              />
            </div>
          </div>

          <div>
            <label class="label">IPTU (mensal)</label>
            <div class="relative">
              <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">R$</span>
              <input
                :value="form.iptu"
                @input="handlePriceInput($event, 'iptu')"
                type="text"
                class="input pl-12"
                placeholder="0"
              />
            </div>
          </div>
        </div>

        <!-- Status & Options -->
        <div class="bg-white rounded-2xl p-6 shadow-soft space-y-4">
          <h2 class="text-lg font-semibold text-gray-800">Publicação</h2>

          <div>
            <label class="label">Status</label>
            <select v-model="form.status" class="select">
              <option v-for="status in statuses" :key="status.id" :value="status.id">
                {{ status.label }}
              </option>
            </select>
          </div>

          <div>
            <label class="label">Corretor responsável</label>
            <select v-model="form.realtorId" class="select">
              <option value="">Selecione</option>
              <option v-for="realtor in realtors" :key="realtor.id" :value="realtor.id">
                {{ realtor.name }}
              </option>
            </select>
          </div>

          <label class="flex items-center gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer">
            <input
              v-model="form.featured"
              type="checkbox"
              class="w-5 h-5 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
            />
            <div>
              <p class="font-medium text-gray-800">Imóvel em destaque</p>
              <p class="text-sm text-gray-500">Exibir na página inicial</p>
            </div>
          </label>
        </div>
      </div>
    </form>
  </div>
</template>
