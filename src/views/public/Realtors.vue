<script setup>
import { computed } from 'vue'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import { useRealtorsStore } from '@/stores/realtors'
import { useFormat } from '@/composables/useFormat'
import { useShare } from '@/composables/useShare'
import { 
  Phone, 
  Mail, 
  MessageCircle, 
  Star, 
  Award,
  Building2,
  Users
} from 'lucide-vue-next'

const realtorsStore = useRealtorsStore()
const { formatPhone } = useFormat()
const share = useShare()

const realtors = computed(() => realtorsStore.activeRealtors)

const openWhatsApp = (realtor) => {
  const message = `Olá ${realtor.name}! Gostaria de mais informações sobre os imóveis.`
  share.openWhatsAppChat(realtor.whatsapp, message)
}
</script>

<template>
  <PublicLayout>
    <!-- Hero Section -->
    <section class="relative py-20 bg-gradient-to-br from-primary-500 to-primary-600 overflow-hidden">
      <div class="absolute inset-0 bg-pattern-waves opacity-10"></div>
      <div class="container-custom relative z-10">
        <div class="max-w-3xl">
          <h1 class="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Nossos Corretores
          </h1>
          <p class="text-xl text-primary-100 leading-relaxed">
            Profissionais experientes e dedicados, prontos para ajudá-lo a 
            encontrar o imóvel perfeito para você e sua família.
          </p>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="py-12 bg-white border-b border-gray-100">
      <div class="container-custom">
        <div class="grid grid-cols-3 gap-8 max-w-3xl mx-auto text-center">
          <div>
            <div class="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Users class="w-7 h-7 text-primary-500" />
            </div>
            <p class="text-2xl font-bold text-gray-800">{{ realtors.length }}</p>
            <p class="text-sm text-gray-500">Corretores ativos</p>
          </div>
          <div>
            <div class="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Building2 class="w-7 h-7 text-primary-500" />
            </div>
            <p class="text-2xl font-bold text-gray-800">500+</p>
            <p class="text-sm text-gray-500">Imóveis negociados</p>
          </div>
          <div>
            <div class="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Star class="w-7 h-7 text-primary-500" />
            </div>
            <p class="text-2xl font-bold text-gray-800">4.9</p>
            <p class="text-sm text-gray-500">Avaliação média</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Realtors Grid -->
    <section class="py-16 bg-gray-50">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="realtor in realtors" 
            :key="realtor.id"
            class="bg-white rounded-2xl shadow-soft overflow-hidden hover:shadow-lg transition-shadow group"
          >
            <!-- Image -->
            <div class="relative h-64 overflow-hidden">
              <img
                :src="realtor.avatar"
                :alt="realtor.name"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              
              <!-- Rating Badge -->
              <div class="absolute top-4 right-4 px-3 py-1.5 bg-white/90 rounded-full flex items-center gap-1">
                <Star class="w-4 h-4 text-amber-500 fill-amber-500" />
                <span class="font-semibold text-gray-800">{{ realtor.rating }}</span>
              </div>

              <!-- Name Overlay -->
              <div class="absolute bottom-4 left-4 right-4">
                <h3 class="text-xl font-semibold text-white">{{ realtor.name }}</h3>
                <p class="text-white/80 text-sm">{{ realtor.creci }}</p>
              </div>
            </div>

            <!-- Content -->
            <div class="p-6">
              <!-- Specialties -->
              <div class="flex flex-wrap gap-2 mb-4">
                <span 
                  v-for="specialty in realtor.specialties" 
                  :key="specialty"
                  class="px-3 py-1 bg-primary-50 text-primary-600 text-xs font-medium rounded-full"
                >
                  {{ specialty }}
                </span>
              </div>

              <!-- Bio -->
              <p class="text-gray-600 text-sm mb-6 line-clamp-3">
                {{ realtor.bio }}
              </p>

              <!-- Stats -->
              <div class="flex items-center gap-6 mb-6 text-sm">
                <div>
                  <p class="font-semibold text-gray-800">{{ realtor.propertiesCount }}</p>
                  <p class="text-gray-500">Imóveis</p>
                </div>
                <div>
                  <p class="font-semibold text-gray-800">{{ realtor.salesCount }}</p>
                  <p class="text-gray-500">Vendas</p>
                </div>
              </div>

              <!-- Contact -->
              <div class="flex gap-2">
                <button
                  @click="openWhatsApp(realtor)"
                  class="flex-1 btn bg-green-500 hover:bg-green-600 text-white text-sm gap-2"
                >
                  <MessageCircle class="w-4 h-4" />
                  WhatsApp
                </button>
                <a
                  :href="`tel:${realtor.phone}`"
                  class="p-3 rounded-xl border border-gray-200 text-gray-600 hover:border-primary-500 hover:text-primary-500 transition-colors"
                >
                  <Phone class="w-5 h-5" />
                </a>
                <a
                  :href="`mailto:${realtor.email}`"
                  class="p-3 rounded-xl border border-gray-200 text-gray-600 hover:border-primary-500 hover:text-primary-500 transition-colors"
                >
                  <Mail class="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Join Team CTA -->
    <section class="py-16 bg-white">
      <div class="container-custom">
        <div class="bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          <div class="absolute inset-0 bg-pattern-waves opacity-10"></div>
          <div class="relative z-10">
            <Award class="w-16 h-16 text-white/80 mx-auto mb-6" />
            <h2 class="text-3xl font-display font-bold text-white mb-4">
              Quer fazer parte do nosso time?
            </h2>
            <p class="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Estamos sempre em busca de corretores talentosos e dedicados.
            </p>
            <RouterLink to="/contato" class="btn bg-white text-primary-600 hover:bg-gray-100">
              Entre em contato
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </PublicLayout>
</template>
