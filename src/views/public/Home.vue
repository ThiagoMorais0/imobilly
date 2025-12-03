<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import PropertyCard from '@/components/property/PropertyCard.vue'
import ShareModal from '@/components/ui/ShareModal.vue'
import { usePropertiesStore } from '@/stores/properties'
import { useFormat } from '@/composables/useFormat'
import { 
  Search, 
  MapPin, 
  Home as HomeIcon, 
  Building2, 
  Landmark,
  TreePine,
  ArrowRight,
  Star,
  Users,
  Award,
  CheckCircle
} from 'lucide-vue-next'

const router = useRouter()
const propertiesStore = usePropertiesStore()
const { formatNumber } = useFormat()

// Search form
const searchForm = ref({
  location: '',
  type: '',
  purpose: 'venda'
})

// Share modal
const shareModal = ref(false)
const shareProperty = ref(null)

// Featured properties
const featuredProperties = computed(() => propertiesStore.featuredProperties)

// Property types for quick access
const propertyTypes = [
  { id: 'apartamento', label: 'Apartamentos', icon: Building2, count: 68 },
  { id: 'casa', label: 'Casas', icon: HomeIcon, count: 45 },
  { id: 'cobertura', label: 'Coberturas', icon: Landmark, count: 12 },
  { id: 'terreno', label: 'Terrenos', icon: TreePine, count: 13 }
]

// Stats
const stats = [
  { value: '500+', label: 'Imóveis disponíveis' },
  { value: '1.200+', label: 'Clientes satisfeitos' },
  { value: '15', label: 'Anos de experiência' },
  { value: '50+', label: 'Corretores especializados' }
]

// Features
const features = [
  {
    icon: Star,
    title: 'Imóveis Selecionados',
    description: 'Curadoria de imóveis de alta qualidade em localizações privilegiadas.'
  },
  {
    icon: Users,
    title: 'Atendimento Personalizado',
    description: 'Corretores especializados prontos para encontrar o imóvel ideal para você.'
  },
  {
    icon: Award,
    title: 'Garantia de Qualidade',
    description: 'Todos os imóveis passam por rigorosa verificação de documentação.'
  },
  {
    icon: CheckCircle,
    title: 'Processo Simplificado',
    description: 'Facilitamos toda a burocracia para você realizar seu sonho.'
  }
]

// Handle search
const handleSearch = () => {
  const query = {}
  if (searchForm.value.location) query.location = searchForm.value.location
  if (searchForm.value.type) query.type = searchForm.value.type
  if (searchForm.value.purpose) query.purpose = searchForm.value.purpose
  
  router.push({ path: '/imoveis', query })
}

// Handle share
const handleShare = (property) => {
  shareProperty.value = property
  shareModal.value = true
}

// Navigate to properties by type
const goToType = (type) => {
  router.push({ path: '/imoveis', query: { type } })
}
</script>

<template>
  <PublicLayout>
    <!-- Hero Section -->
    <section class="relative min-h-[85vh] flex items-center bg-white overflow-hidden">
      <!-- Background Pattern -->
      <div class="absolute inset-0 bg-pattern-waves"></div>
      
      <!-- Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-br from-primary-50/80 via-transparent to-primary-100/50"></div>
      
      <!-- Decorative Elements -->
      <div class="absolute top-20 right-10 w-72 h-72 bg-primary-400/10 rounded-full blur-3xl"></div>
      <div class="absolute bottom-20 left-10 w-96 h-96 bg-primary-300/10 rounded-full blur-3xl"></div>

      <div class="container-custom relative z-10 py-20">
        <div class="max-w-4xl mx-auto text-center">
          <!-- Badge -->
          <div class="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-medium mb-8 animate-fade-in">
            <Star class="w-4 h-4" />
            <span>Portal imobiliário #1 da região</span>
          </div>

          <!-- Title -->
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gray-800 mb-6 animate-fade-in-up">
            Encontre o imóvel
            <span class="text-gradient block mt-2">dos seus sonhos</span>
          </h1>

          <!-- Subtitle -->
          <p class="text-xl text-gray-600 mb-12 max-w-2xl mx-auto animate-fade-in-up" style="animation-delay: 0.1s">
            Mais de 500 imóveis selecionados esperando por você. 
            Compre, alugue ou invista com segurança e transparência.
          </p>

          <!-- Search Box -->
          <div class="bg-white rounded-2xl shadow-xl p-3 md:p-4 animate-fade-in-up" style="animation-delay: 0.2s">
            <!-- Tabs -->
            <div class="flex gap-2 mb-4 p-1 bg-gray-100 rounded-xl inline-flex mx-auto">
              <button
                @click="searchForm.purpose = 'venda'"
                :class="[
                  'px-6 py-2.5 rounded-lg font-medium transition-all duration-200',
                  searchForm.purpose === 'venda'
                    ? 'bg-white text-primary-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-800'
                ]"
              >
                Comprar
              </button>
              <button
                @click="searchForm.purpose = 'aluguel'"
                :class="[
                  'px-6 py-2.5 rounded-lg font-medium transition-all duration-200',
                  searchForm.purpose === 'aluguel'
                    ? 'bg-white text-primary-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-800'
                ]"
              >
                Alugar
              </button>
            </div>

            <!-- Search Fields -->
            <div class="flex flex-col md:flex-row gap-3">
              <!-- Location -->
              <div class="flex-1 relative">
                <MapPin class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  v-model="searchForm.location"
                  type="text"
                  placeholder="Cidade, bairro ou região..."
                  class="input input-lg pl-12"
                />
              </div>

              <!-- Type -->
              <div class="md:w-52">
                <select v-model="searchForm.type" class="select py-4 text-lg">
                  <option value="">Tipo de imóvel</option>
                  <option value="apartamento">Apartamento</option>
                  <option value="casa">Casa</option>
                  <option value="cobertura">Cobertura</option>
                  <option value="terreno">Terreno</option>
                  <option value="comercial">Comercial</option>
                </select>
              </div>

              <!-- Search Button -->
              <button @click="handleSearch" class="btn btn-primary text-lg px-8 py-4">
                <Search class="w-5 h-5 mr-2" />
                Buscar
              </button>
            </div>
          </div>

          <!-- Quick Stats -->
          <div class="flex flex-wrap justify-center gap-8 mt-12 animate-fade-in-up" style="animation-delay: 0.3s">
            <div v-for="stat in stats" :key="stat.label" class="text-center">
              <p class="text-2xl md:text-3xl font-bold text-primary-500">{{ stat.value }}</p>
              <p class="text-sm text-gray-500">{{ stat.label }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div class="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center pt-2">
          <div class="w-1 h-2 bg-gray-400 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>

    <!-- Property Types Section -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="text-center mb-12">
          <h2 class="section-title">Explore por tipo de imóvel</h2>
          <p class="section-subtitle mx-auto">
            Encontre exatamente o que você procura em nossa seleção diversificada
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <button
            v-for="type in propertyTypes"
            :key="type.id"
            @click="goToType(type.id)"
            class="group p-6 bg-gray-50 hover:bg-primary-50 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg text-left"
          >
            <div class="w-14 h-14 bg-white group-hover:bg-primary-500 rounded-xl flex items-center justify-center mb-4 shadow-md transition-colors duration-300">
              <component :is="type.icon" class="w-7 h-7 text-primary-500 group-hover:text-white transition-colors" />
            </div>
            <h3 class="font-semibold text-gray-800 mb-1">{{ type.label }}</h3>
            <p class="text-sm text-gray-500">{{ type.count }} imóveis</p>
          </button>
        </div>
      </div>
    </section>

    <!-- Featured Properties Section -->
    <section class="section bg-gray-50 bg-pattern-dots">
      <div class="container-custom">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 class="section-title">Imóveis em destaque</h2>
            <p class="section-subtitle">
              Selecionamos os melhores imóveis para você
            </p>
          </div>
          <RouterLink 
            to="/imoveis" 
            class="inline-flex items-center gap-2 text-primary-500 font-medium hover:text-primary-600 transition-colors group"
          >
            Ver todos os imóveis
            <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </RouterLink>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <PropertyCard
            v-for="property in featuredProperties"
            :key="property.id"
            :property="property"
            @share="handleShare"
          />
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="section-title">Por que escolher a Imobilly?</h2>
          <p class="section-subtitle mx-auto">
            Oferecemos uma experiência diferenciada na busca pelo seu imóvel
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div 
            v-for="(feature, index) in features" 
            :key="feature.title"
            class="text-center p-6 group"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="w-16 h-16 bg-primary-50 group-hover:bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-colors duration-300">
              <component :is="feature.icon" class="w-8 h-8 text-primary-500 group-hover:text-white transition-colors" />
            </div>
            <h3 class="font-semibold text-gray-800 text-lg mb-3">{{ feature.title }}</h3>
            <p class="text-gray-500 leading-relaxed">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gradient-blue relative overflow-hidden">
      <!-- Decorative Elements -->
      <div class="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div class="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"></div>
      
      <div class="container-custom relative z-10">
        <div class="max-w-3xl mx-auto text-center">
          <h2 class="text-3xl md:text-4xl font-display font-bold text-white mb-6">
            Quer anunciar seu imóvel?
          </h2>
          <p class="text-xl text-white/80 mb-8">
            Cadastre seu imóvel gratuitamente e alcance milhares de potenciais compradores e locatários.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <RouterLink to="/anuncie" class="btn bg-white text-primary-600 hover:bg-gray-100 shadow-lg">
              Anunciar imóvel
            </RouterLink>
            <RouterLink to="/contato" class="btn border-2 border-white text-white hover:bg-white/10">
              Falar com corretor
            </RouterLink>
          </div>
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
