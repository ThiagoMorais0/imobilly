<script setup>
import { ref, onMounted } from 'vue'
import { useSettingsStore } from '@/stores/settings'
import { useToast } from '@/composables/useToast'
import { vMaska } from 'maska/vue'
import {
  Save,
  Upload,
  Globe,
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Palette,
  Image as ImageIcon
} from 'lucide-vue-next'

const settingsStore = useSettingsStore()
const toast = useToast()

const saving = ref(false)
const activeTab = ref('general')

const form = ref({
  site_name: '',
  site_logo: '',
  site_logo_white: '',
  contact_phone: '',
  contact_whatsapp: '',
  contact_email: '',
  address_street: '',
  address_neighborhood: '',
  address_city: '',
  address_state: '',
  address_zipcode: '',
  business_hours: '',
  social_facebook: '',
  social_instagram: '',
  social_linkedin: '',
  social_youtube: '',
  about_text: '',
  footer_text: '',
  google_maps_url: '',
  primary_color: ''
})

const tabs = [
  { id: 'general', label: 'Geral', icon: Globe },
  { id: 'contact', label: 'Contato', icon: Phone },
  { id: 'social', label: 'Redes Sociais', icon: Instagram },
  { id: 'appearance', label: 'Aparência', icon: Palette }
]

const loadSettings = () => {
  form.value = {
    site_name: settingsStore.getSetting('site_name', 'Imobilly'),
    site_logo: settingsStore.getSetting('site_logo', ''),
    site_logo_white: settingsStore.getSetting('site_logo_white', ''),
    contact_phone: settingsStore.getSetting('contact_phone', ''),
    contact_whatsapp: settingsStore.getSetting('contact_whatsapp', ''),
    contact_email: settingsStore.getSetting('contact_email', ''),
    address_street: settingsStore.getSetting('address_street', ''),
    address_neighborhood: settingsStore.getSetting('address_neighborhood', ''),
    address_city: settingsStore.getSetting('address_city', ''),
    address_state: settingsStore.getSetting('address_state', ''),
    address_zipcode: settingsStore.getSetting('address_zipcode', ''),
    business_hours: settingsStore.getSetting('business_hours', ''),
    social_facebook: settingsStore.getSetting('social_facebook', ''),
    social_instagram: settingsStore.getSetting('social_instagram', ''),
    social_linkedin: settingsStore.getSetting('social_linkedin', ''),
    social_youtube: settingsStore.getSetting('social_youtube', ''),
    about_text: settingsStore.getSetting('about_text', ''),
    footer_text: settingsStore.getSetting('footer_text', ''),
    google_maps_url: settingsStore.getSetting('google_maps_url', ''),
    primary_color: settingsStore.getSetting('primary_color', '#1A73E8')
  }
}

const handleSubmit = async () => {
  saving.value = true
  try {
    const success = await settingsStore.updateSettings(form.value)
    if (success) {
      toast.success('Configurações salvas com sucesso!')
    } else {
      toast.error('Erro ao salvar configurações')
    }
  } catch (err) {
    toast.error('Erro ao salvar configurações')
  } finally {
    saving.value = false
  }
}

const handleLogoUpload = async (event, type) => {
  const file = event.target.files[0]
  if (!file) return

  try {
    const url = await settingsStore.uploadLogo(file, type)
    if (url) {
      form.value[type] = url
      toast.success('Logo atualizada!')
    }
  } catch (err) {
    toast.error('Erro ao fazer upload da logo')
  }
}

onMounted(() => {
  loadSettings()
})
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-display font-bold text-gray-800">Configurações</h1>
        <p class="text-gray-500">Gerencie as configurações do site</p>
      </div>
      <button @click="handleSubmit" :disabled="saving" class="btn btn-primary gap-2">
        <Save v-if="!saving" class="w-5 h-5" />
        <div v-else class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
        {{ saving ? 'Salvando...' : 'Salvar' }}
      </button>
    </div>

    <!-- Tabs -->
    <div class="bg-white rounded-2xl shadow-soft overflow-hidden">
      <div class="border-b border-gray-100">
        <nav class="flex gap-1 p-2">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors',
              activeTab === tab.id
                ? 'bg-primary-50 text-primary-600'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            ]"
          >
            <component :is="tab.icon" class="w-4 h-4" />
            {{ tab.label }}
          </button>
        </nav>
      </div>

      <form @submit.prevent="handleSubmit" class="p-6">
        <!-- General Tab -->
        <div v-show="activeTab === 'general'" class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="col-span-2">
              <label class="label">Nome do Site</label>
              <input v-model="form.site_name" type="text" class="input" placeholder="Imobilly" />
            </div>

            <div>
              <label class="label">Logo Principal</label>
              <div class="flex items-center gap-4">
                <div v-if="form.site_logo" class="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden">
                  <img :src="form.site_logo" class="max-w-full max-h-full object-contain" />
                </div>
                <div v-else class="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center">
                  <ImageIcon class="w-8 h-8 text-gray-300" />
                </div>
                <label class="btn btn-outline text-sm cursor-pointer">
                  <Upload class="w-4 h-4 mr-2" />
                  Upload
                  <input type="file" accept="image/*" class="hidden" @change="handleLogoUpload($event, 'site_logo')" />
                </label>
              </div>
            </div>

            <div>
              <label class="label">Logo Branca (para fundos escuros)</label>
              <div class="flex items-center gap-4">
                <div v-if="form.site_logo_white" class="w-20 h-20 bg-gray-800 rounded-xl flex items-center justify-center overflow-hidden">
                  <img :src="form.site_logo_white" class="max-w-full max-h-full object-contain" />
                </div>
                <div v-else class="w-20 h-20 bg-gray-800 rounded-xl flex items-center justify-center">
                  <ImageIcon class="w-8 h-8 text-gray-500" />
                </div>
                <label class="btn btn-outline text-sm cursor-pointer">
                  <Upload class="w-4 h-4 mr-2" />
                  Upload
                  <input type="file" accept="image/*" class="hidden" @change="handleLogoUpload($event, 'site_logo_white')" />
                </label>
              </div>
            </div>

            <div class="col-span-2">
              <label class="label">Texto Sobre</label>
              <textarea v-model="form.about_text" class="input" rows="3" placeholder="Breve descrição sobre a empresa"></textarea>
            </div>

            <div class="col-span-2">
              <label class="label">Texto do Rodapé</label>
              <input v-model="form.footer_text" type="text" class="input" placeholder="Texto exibido no rodapé" />
            </div>
          </div>
        </div>

        <!-- Contact Tab -->
        <div v-show="activeTab === 'contact'" class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="label">Telefone</label>
              <input v-model="form.contact_phone" v-maska data-maska="(##) #####-####" type="text" class="input" placeholder="(11) 99999-9999" />
            </div>
            <div>
              <label class="label">WhatsApp (apenas números com DDI)</label>
              <input v-model="form.contact_whatsapp" type="text" class="input" placeholder="5511999999999" />
            </div>
            <div class="col-span-2">
              <label class="label">E-mail</label>
              <input v-model="form.contact_email" type="email" class="input" placeholder="contato@imobilly.com" />
            </div>
            <div class="col-span-2">
              <label class="label">Endereço</label>
              <input v-model="form.address_street" type="text" class="input" placeholder="Av. Paulista, 1000" />
            </div>
            <div>
              <label class="label">Bairro</label>
              <input v-model="form.address_neighborhood" type="text" class="input" placeholder="Bela Vista" />
            </div>
            <div>
              <label class="label">Cidade</label>
              <input v-model="form.address_city" type="text" class="input" placeholder="São Paulo" />
            </div>
            <div>
              <label class="label">Estado</label>
              <input v-model="form.address_state" type="text" class="input" maxlength="2" placeholder="SP" />
            </div>
            <div>
              <label class="label">CEP</label>
              <input v-model="form.address_zipcode" v-maska data-maska="#####-###" type="text" class="input" placeholder="01310-100" />
            </div>
            <div class="col-span-2">
              <label class="label">Horário de Funcionamento</label>
              <input v-model="form.business_hours" type="text" class="input" placeholder="Segunda a Sexta: 9h às 18h" />
            </div>
            <div class="col-span-2">
              <label class="label">Link do Google Maps</label>
              <input v-model="form.google_maps_url" type="url" class="input" placeholder="https://maps.google.com/..." />
            </div>
          </div>
        </div>

        <!-- Social Tab -->
        <div v-show="activeTab === 'social'" class="space-y-6">
          <div class="grid grid-cols-1 gap-6">
            <div>
              <label class="label flex items-center gap-2">
                <Facebook class="w-4 h-4 text-blue-600" />
                Facebook
              </label>
              <input v-model="form.social_facebook" type="url" class="input" placeholder="https://facebook.com/imobilly" />
            </div>
            <div>
              <label class="label flex items-center gap-2">
                <Instagram class="w-4 h-4 text-pink-600" />
                Instagram
              </label>
              <input v-model="form.social_instagram" type="url" class="input" placeholder="https://instagram.com/imobilly" />
            </div>
            <div>
              <label class="label flex items-center gap-2">
                <Linkedin class="w-4 h-4 text-blue-700" />
                LinkedIn
              </label>
              <input v-model="form.social_linkedin" type="url" class="input" placeholder="https://linkedin.com/company/imobilly" />
            </div>
            <div>
              <label class="label flex items-center gap-2">
                <Youtube class="w-4 h-4 text-red-600" />
                YouTube
              </label>
              <input v-model="form.social_youtube" type="url" class="input" placeholder="https://youtube.com/@imobilly" />
            </div>
          </div>
        </div>

        <!-- Appearance Tab -->
        <div v-show="activeTab === 'appearance'" class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="label">Cor Primária</label>
              <div class="flex items-center gap-3">
                <input 
                  v-model="form.primary_color" 
                  type="color" 
                  class="w-12 h-12 rounded-lg cursor-pointer border-2 border-gray-200"
                />
                <input 
                  v-model="form.primary_color" 
                  type="text" 
                  class="input flex-1" 
                  placeholder="#1A73E8"
                />
              </div>
              <p class="text-sm text-gray-500 mt-2">
                Esta cor será usada em botões, links e elementos de destaque.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>
