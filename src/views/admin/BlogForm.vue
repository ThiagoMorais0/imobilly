<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBlogStore } from '@/stores/blog'
import { useToast } from '@/composables/useToast'
import { Save, ArrowLeft, Upload, Image as ImageIcon } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const blogStore = useBlogStore()
const toast = useToast()

const isEditing = computed(() => !!route.params.id)
const saving = ref(false)
const uploadingCover = ref(false)
const fileInput = ref(null)

const form = ref({
  title: '',
  excerpt: '',
  content: '',
  coverImage: '',
  author: 'Administrador',
  category: '',
  tags: '',
  published: false
})

const categories = ['Dicas', 'Mercado', 'Financiamento', 'Decoração', 'Investimento']

const triggerFileInput = () => {
  fileInput.value?.click()
}

const handleCoverUpload = async (event) => {
  const file = event.target.files[0]
  if (!file) return

  if (!file.type.startsWith('image/')) {
    toast.error('Selecione uma imagem válida')
    return
  }

  if (file.size > 10 * 1024 * 1024) {
    toast.error('Imagem muito grande (máx 10MB)')
    return
  }

  uploadingCover.value = true
  try {
    const url = await blogStore.uploadCoverImage(
      isEditing.value ? route.params.id : 'temp',
      file
    )

    if (url) {
      form.value.coverImage = url
      toast.success('Imagem enviada!')
    } else {
      toast.error('Erro ao enviar imagem')
    }
  } catch (error) {
    console.error('Erro no upload:', error)
    toast.error('Erro ao enviar imagem')
  } finally {
    uploadingCover.value = false
    event.target.value = ''
  }
}

const handleSubmit = async () => {
  if (!form.value.title || !form.value.content) {
    toast.error('Preencha os campos obrigatórios')
    return
  }

  saving.value = true
  try {
    const postData = {
      ...form.value,
      tags: form.value.tags.split(',').map(t => t.trim()).filter(Boolean)
    }

    let result
    if (isEditing.value) {
      result = await blogStore.updatePost(route.params.id, postData)
    } else {
      result = await blogStore.addPost(postData)
    }

    if (result) {
      toast.success(isEditing.value ? 'Post atualizado!' : 'Post criado!')
      router.push('/admin/blog')
    } else {
      toast.error('Erro ao salvar post')
    }
  } catch (error) {
    toast.error('Erro ao salvar post')
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  if (isEditing.value) {
    const post = blogStore.getPostById(route.params.id)
    if (post) {
      form.value = { ...post, tags: post.tags?.join(', ') || '' }
    } else {
      router.push('/admin/blog')
    }
  }
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-4">
        <RouterLink to="/admin/blog" class="p-2 rounded-lg text-gray-400 hover:bg-gray-100">
          <ArrowLeft class="w-5 h-5" />
        </RouterLink>
        <div>
          <h1 class="text-2xl font-display font-bold text-gray-800">
            {{ isEditing ? 'Editar Post' : 'Novo Post' }}
          </h1>
        </div>
      </div>
      <button @click="handleSubmit" :disabled="saving" class="btn btn-primary gap-2">
        <Save v-if="!saving" class="w-5 h-5" />
        <div v-else class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
        {{ saving ? 'Salvando...' : 'Salvar' }}
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 space-y-6">
        <div class="bg-white rounded-2xl p-6 shadow-soft space-y-6">
          <div>
            <label class="label">Título *</label>
            <input v-model="form.title" type="text" class="input" placeholder="Título do artigo" />
          </div>
          <div>
            <label class="label">Resumo</label>
            <textarea v-model="form.excerpt" class="input" rows="2" placeholder="Breve descrição do artigo"></textarea>
          </div>
          <div>
            <label class="label">Conteúdo *</label>
            <textarea v-model="form.content" class="input min-h-[300px]" placeholder="Escreva o conteúdo do artigo (HTML suportado)"></textarea>
          </div>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-soft">
          <label class="label">Imagem de capa</label>
          <input
            ref="fileInput"
            type="file"
            accept="image/*"
            class="hidden"
            @change="handleCoverUpload"
          />
          <div v-if="form.coverImage" class="relative mb-4">
            <img :src="form.coverImage" class="w-full h-48 object-cover rounded-xl" />
          </div>
          <button 
            @click="triggerFileInput" 
            type="button" 
            :disabled="uploadingCover"
            class="btn btn-outline gap-2 w-full"
          >
            <div v-if="uploadingCover" class="w-5 h-5 border-2 border-gray-300 border-t-primary-500 rounded-full animate-spin"></div>
            <Upload v-else class="w-5 h-5" />
            {{ uploadingCover ? 'Enviando...' : (form.coverImage ? 'Trocar imagem' : 'Adicionar imagem') }}
          </button>
        </div>
      </div>

      <div class="space-y-6">
        <div class="bg-white rounded-2xl p-6 shadow-soft space-y-4">
          <h2 class="font-semibold text-gray-800">Publicação</h2>
          <div>
            <label class="label">Categoria</label>
            <select v-model="form.category" class="select">
              <option value="">Selecione</option>
              <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
            </select>
          </div>
          <div>
            <label class="label">Tags</label>
            <input v-model="form.tags" type="text" class="input" placeholder="tag1, tag2, tag3" />
          </div>
          <div>
            <label class="label">Autor</label>
            <input v-model="form.author" type="text" class="input" />
          </div>
          <label class="flex items-center gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer">
            <input v-model="form.published" type="checkbox" class="w-5 h-5 rounded text-primary-500" />
            <div>
              <p class="font-medium text-gray-800">Publicar</p>
              <p class="text-sm text-gray-500">Tornar visível no blog</p>
            </div>
          </label>
        </div>
      </div>
    </div>
  </div>
</template>
