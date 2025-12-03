<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRealtorsStore } from '@/stores/realtors'
import { useToast } from '@/composables/useToast'
import { vMaska } from 'maska/vue'
import { Save, ArrowLeft, Upload, User } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const realtorsStore = useRealtorsStore()
const toast = useToast()

const isEditing = computed(() => !!route.params.id)
const saving = ref(false)
const uploadingAvatar = ref(false)
const fileInput = ref(null)

const form = ref({
  name: '',
  email: '',
  phone: '',
  whatsapp: '',
  creci: '',
  bio: '',
  specialties: '',
  avatar: '',
  active: true
})

const triggerFileInput = () => {
  fileInput.value?.click()
}

const handleAvatarUpload = async (event) => {
  const file = event.target.files[0]
  if (!file) return

  // Validar tipo
  if (!file.type.startsWith('image/')) {
    toast.error('Selecione uma imagem válida')
    return
  }

  // Validar tamanho (max 5MB)
  if (file.size > 5 * 1024 * 1024) {
    toast.error('Imagem muito grande (máx 5MB)')
    return
  }

  uploadingAvatar.value = true
  try {
    console.log('Iniciando upload de avatar...')
    const url = await realtorsStore.uploadAvatar(
      isEditing.value ? route.params.id : `new-${Date.now()}`,
      file
    )

    if (url) {
      form.value.avatar = url
      toast.success('Foto enviada!')
    } else {
      const errorMsg = realtorsStore.error || 'Erro desconhecido no upload'
      console.error('Upload falhou:', errorMsg)
      toast.error(`Erro: ${errorMsg}`)
    }
  } catch (error) {
    console.error('Exceção no upload:', error)
    toast.error(`Erro: ${error.message || 'Falha no upload'}`)
  } finally {
    uploadingAvatar.value = false
    event.target.value = ''
  }
}

const handleSubmit = async () => {
  if (!form.value.name || !form.value.email || !form.value.phone) {
    toast.error('Preencha os campos obrigatórios')
    return
  }

  saving.value = true
  try {
    const realtorData = {
      ...form.value,
      whatsapp: form.value.phone.replace(/\D/g, ''),
      specialties: form.value.specialties.split(',').map(s => s.trim()).filter(Boolean)
    }

    let result
    if (isEditing.value) {
      result = await realtorsStore.updateRealtor(route.params.id, realtorData)
    } else {
      result = await realtorsStore.addRealtor(realtorData)
    }

    if (result) {
      toast.success(isEditing.value ? 'Corretor atualizado!' : 'Corretor cadastrado!')
      router.push('/admin/corretores')
    } else {
      toast.error('Erro ao salvar corretor')
    }
  } catch (error) {
    toast.error('Erro ao salvar corretor')
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  if (isEditing.value) {
    const realtor = realtorsStore.getRealtorById(route.params.id)
    if (realtor) {
      form.value = { ...realtor, specialties: realtor.specialties?.join(', ') || '' }
    } else {
      router.push('/admin/corretores')
    }
  }
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-4">
        <RouterLink to="/admin/corretores" class="p-2 rounded-lg text-gray-400 hover:bg-gray-100">
          <ArrowLeft class="w-5 h-5" />
        </RouterLink>
        <h1 class="text-2xl font-display font-bold text-gray-800">
          {{ isEditing ? 'Editar Corretor' : 'Novo Corretor' }}
        </h1>
      </div>
      <button @click="handleSubmit" :disabled="saving" class="btn btn-primary gap-2">
        <Save v-if="!saving" class="w-5 h-5" />
        <div v-else class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
        {{ saving ? 'Salvando...' : 'Salvar' }}
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 bg-white rounded-2xl p-6 shadow-soft space-y-6">
        <div class="grid grid-cols-2 gap-4">
          <div class="col-span-2">
            <label class="label">Nome completo *</label>
            <input v-model="form.name" type="text" class="input" placeholder="Nome do corretor" />
          </div>
          <div>
            <label class="label">E-mail *</label>
            <input v-model="form.email" type="email" class="input" placeholder="email@exemplo.com" />
          </div>
          <div>
            <label class="label">Telefone / WhatsApp *</label>
            <input v-model="form.phone" v-maska data-maska="(##) #####-####" type="text" class="input" placeholder="(00) 00000-0000" />
          </div>
          <div>
            <label class="label">CRECI</label>
            <input v-model="form.creci" type="text" class="input" placeholder="CRECI-SP 123456" />
          </div>
          <div>
            <label class="label">Especialidades</label>
            <input v-model="form.specialties" type="text" class="input" placeholder="Alto Padrão, Casas, etc." />
          </div>
        </div>
        <div>
          <label class="label">Biografia</label>
          <textarea v-model="form.bio" class="input" rows="4" placeholder="Breve descrição profissional..."></textarea>
        </div>
      </div>

      <div class="space-y-6">
        <div class="bg-white rounded-2xl p-6 shadow-soft">
          <label class="label">Foto</label>
          <div class="text-center">
            <input
              ref="fileInput"
              type="file"
              accept="image/*"
              class="hidden"
              @change="handleAvatarUpload"
            />
            <div v-if="form.avatar" class="w-32 h-32 mx-auto mb-4 rounded-xl overflow-hidden">
              <img :src="form.avatar" class="w-full h-full object-cover" />
            </div>
            <div v-else class="w-32 h-32 mx-auto mb-4 bg-gray-100 rounded-xl flex items-center justify-center">
              <User class="w-12 h-12 text-gray-300" />
            </div>
            <button 
              @click="triggerFileInput" 
              type="button" 
              :disabled="uploadingAvatar"
              class="btn btn-outline text-sm gap-2"
            >
              <div v-if="uploadingAvatar" class="w-4 h-4 border-2 border-gray-300 border-t-primary-500 rounded-full animate-spin"></div>
              <Upload v-else class="w-4 h-4" />
              {{ uploadingAvatar ? 'Enviando...' : (form.avatar ? 'Trocar foto' : 'Adicionar foto') }}
            </button>
          </div>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-soft">
          <label class="flex items-center gap-3 cursor-pointer">
            <input v-model="form.active" type="checkbox" class="w-5 h-5 rounded text-primary-500" />
            <div>
              <p class="font-medium text-gray-800">Corretor ativo</p>
              <p class="text-sm text-gray-500">Exibir no site</p>
            </div>
          </label>
        </div>
      </div>
    </div>
  </div>
</template>
