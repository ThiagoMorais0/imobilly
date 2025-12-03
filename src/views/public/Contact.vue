<script setup>
import { ref } from 'vue'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import { useLeadsStore } from '@/stores/leads'
import { useToast } from '@/composables/useToast'
import { vMaska } from 'maska/vue'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  MessageCircle,
  Facebook,
  Instagram,
  Linkedin
} from 'lucide-vue-next'

const leadsStore = useLeadsStore()
const toast = useToast()

const submitting = ref(false)
const form = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const subjects = [
  'Quero comprar um imóvel',
  'Quero vender um imóvel',
  'Quero alugar um imóvel',
  'Quero anunciar um imóvel',
  'Dúvidas gerais',
  'Trabalhe conosco',
  'Outro assunto'
]

const submitForm = async () => {
  if (!form.value.name || !form.value.email || !form.value.message) {
    toast.error('Preencha os campos obrigatórios')
    return
  }

  submitting.value = true

  const result = await leadsStore.submitContactForm({
    name: form.value.name,
    email: form.value.email,
    phone: form.value.phone,
    message: `${form.value.subject}: ${form.value.message}`,
    type: 'contato'
  })

  submitting.value = false

  if (result.success) {
    toast.success('Mensagem enviada com sucesso! Entraremos em contato em breve.')
    form.value = { name: '', email: '', phone: '', subject: '', message: '' }
  } else {
    toast.error('Erro ao enviar mensagem. Tente novamente.')
  }
}

const contactInfo = [
  {
    icon: MapPin,
    title: 'Endereço',
    content: 'Av. Paulista, 1000 - Bela Vista\nSão Paulo - SP, 01310-100',
    link: 'https://maps.google.com'
  },
  {
    icon: Phone,
    title: 'Telefone',
    content: '(11) 99999-9999',
    link: 'tel:+5511999999999'
  },
  {
    icon: Mail,
    title: 'E-mail',
    content: 'contato@imobilly.com',
    link: 'mailto:contato@imobilly.com'
  },
  {
    icon: Clock,
    title: 'Horário',
    content: 'Segunda a Sexta: 9h às 18h\nSábado: 9h às 13h'
  }
]

const socialLinks = [
  { icon: Facebook, url: '#', label: 'Facebook' },
  { icon: Instagram, url: '#', label: 'Instagram' },
  { icon: Linkedin, url: '#', label: 'LinkedIn' }
]
</script>

<template>
  <PublicLayout>
    <!-- Hero Section -->
    <section class="relative py-20 bg-gradient-to-br from-primary-500 to-primary-600 overflow-hidden">
      <div class="absolute inset-0 bg-pattern-waves opacity-10"></div>
      <div class="container-custom relative z-10">
        <div class="max-w-3xl">
          <h1 class="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Entre em Contato
          </h1>
          <p class="text-xl text-primary-100 leading-relaxed">
            Estamos prontos para ajudá-lo. Escolha a melhor forma de falar conosco
            ou preencha o formulário e retornaremos o mais breve possível.
          </p>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="py-16 bg-gray-50">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Contact Info -->
          <div class="lg:col-span-1 space-y-6">
            <!-- Info Cards -->
            <div 
              v-for="info in contactInfo" 
              :key="info.title"
              class="bg-white p-6 rounded-2xl shadow-soft"
            >
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <component :is="info.icon" class="w-6 h-6 text-primary-500" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-800 mb-1">{{ info.title }}</h3>
                  <a 
                    v-if="info.link"
                    :href="info.link"
                    class="text-gray-600 hover:text-primary-500 whitespace-pre-line transition-colors"
                  >
                    {{ info.content }}
                  </a>
                  <p v-else class="text-gray-600 whitespace-pre-line">{{ info.content }}</p>
                </div>
              </div>
            </div>

            <!-- WhatsApp CTA -->
            <a
              href="https://api.whatsapp.com/send?phone=5511999999999&text=Olá! Gostaria de mais informações."
              target="_blank"
              class="flex items-center gap-4 bg-green-500 hover:bg-green-600 text-white p-6 rounded-2xl transition-colors"
            >
              <div class="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <MessageCircle class="w-6 h-6" />
              </div>
              <div>
                <p class="font-semibold">WhatsApp</p>
                <p class="text-green-100 text-sm">Atendimento instantâneo</p>
              </div>
            </a>

            <!-- Social Links -->
            <div class="bg-white p-6 rounded-2xl shadow-soft">
              <h3 class="font-semibold text-gray-800 mb-4">Redes Sociais</h3>
              <div class="flex gap-3">
                <a
                  v-for="social in socialLinks"
                  :key="social.label"
                  :href="social.url"
                  class="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 hover:bg-primary-500 hover:text-white transition-colors"
                >
                  <component :is="social.icon" class="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="lg:col-span-2">
            <div class="bg-white p-8 rounded-2xl shadow-soft">
              <h2 class="text-2xl font-display font-bold text-gray-800 mb-6">
                Envie sua mensagem
              </h2>

              <form @submit.prevent="submitForm" class="space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="label">Nome completo *</label>
                    <input
                      v-model="form.name"
                      type="text"
                      class="input"
                      placeholder="Seu nome"
                      required
                    />
                  </div>
                  <div>
                    <label class="label">E-mail *</label>
                    <input
                      v-model="form.email"
                      type="email"
                      class="input"
                      placeholder="seu@email.com"
                      required
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="label">Telefone</label>
                    <input
                      v-model="form.phone"
                      v-maska
                      data-maska="(##) #####-####"
                      type="text"
                      class="input"
                      placeholder="(00) 00000-0000"
                    />
                  </div>
                  <div>
                    <label class="label">Assunto</label>
                    <select v-model="form.subject" class="select">
                      <option value="">Selecione</option>
                      <option v-for="subject in subjects" :key="subject" :value="subject">
                        {{ subject }}
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label class="label">Mensagem *</label>
                  <textarea
                    v-model="form.message"
                    class="input min-h-[150px]"
                    placeholder="Como podemos ajudá-lo?"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  :disabled="submitting"
                  class="btn btn-primary w-full md:w-auto gap-2"
                >
                  <span v-if="submitting" class="flex items-center gap-2">
                    <div class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Enviando...
                  </span>
                  <template v-else>
                    <Send class="w-5 h-5" />
                    Enviar mensagem
                  </template>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Map Section -->
    <section class="h-96 bg-gray-200 relative">
      <!-- Mock Map -->
      <div class="absolute inset-0 bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center">
        <div class="text-center">
          <MapPin class="w-16 h-16 text-primary-500 mx-auto mb-4" />
          <p class="text-gray-600 font-medium">Av. Paulista, 1000 - Bela Vista</p>
          <p class="text-gray-500">São Paulo - SP</p>
          <a 
            href="https://maps.google.com" 
            target="_blank"
            class="inline-block mt-4 text-primary-500 font-medium hover:underline"
          >
            Ver no Google Maps →
          </a>
        </div>
      </div>
    </section>
  </PublicLayout>
</template>
