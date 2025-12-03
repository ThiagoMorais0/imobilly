<script setup>
import { ref, computed } from 'vue'
import { useBannersStore } from '@/stores/banners'
import { useToast } from '@/composables/useToast'
import Modal from '@/components/ui/Modal.vue'
import { Plus, Edit, Trash2, GripVertical, ToggleLeft, ToggleRight, ExternalLink, Upload, Save } from 'lucide-vue-next'

const bannersStore = useBannersStore()
const toast = useToast()

const showModal = ref(false)
const editingBanner = ref(null)
const deleteModal = ref(false)
const bannerToDelete = ref(null)

const form = ref({
  title: '',
  subtitle: '',
  image: '',
  link: '',
  active: true
})

const banners = computed(() => bannersStore.allBanners)

const openCreateModal = () => {
  editingBanner.value = null
  form.value = { title: '', subtitle: '', image: '', link: '', active: true }
  showModal.value = true
}

const openEditModal = (banner) => {
  editingBanner.value = banner
  form.value = { ...banner }
  showModal.value = true
}

const mockImage = () => {
  const images = [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=600&fit=crop',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1920&h=600&fit=crop',
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&h=600&fit=crop'
  ]
  form.value.image = images[Math.floor(Math.random() * images.length)]
}

const handleSubmit = () => {
  if (!form.value.title || !form.value.image) {
    toast.error('Preencha os campos obrigatórios')
    return
  }

  if (editingBanner.value) {
    bannersStore.updateBanner(editingBanner.value.id, form.value)
    toast.success('Banner atualizado!')
  } else {
    bannersStore.addBanner(form.value)
    toast.success('Banner criado!')
  }
  showModal.value = false
}

const toggleActive = (banner) => {
  bannersStore.toggleActive(banner.id)
  toast.success(banner.active ? 'Banner desativado' : 'Banner ativado')
}

const openDeleteModal = (banner) => {
  bannerToDelete.value = banner
  deleteModal.value = true
}

const confirmDelete = () => {
  if (bannerToDelete.value) {
    bannersStore.deleteBanner(bannerToDelete.value.id)
    toast.success('Banner excluído!')
    deleteModal.value = false
  }
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-display font-bold text-gray-800">Banners</h1>
        <p class="text-gray-500">Gerencie os banners do site</p>
      </div>
      <button @click="openCreateModal" class="btn btn-primary gap-2">
        <Plus class="w-5 h-5" />
        Novo Banner
      </button>
    </div>

    <div class="space-y-4">
      <div
        v-for="banner in banners"
        :key="banner.id"
        class="bg-white rounded-2xl shadow-soft overflow-hidden"
      >
        <div class="flex flex-col md:flex-row">
          <div class="md:w-80 h-48 md:h-auto">
            <img :src="banner.image" :alt="banner.title" class="w-full h-full object-cover" />
          </div>
          <div class="flex-1 p-6">
            <div class="flex items-start justify-between mb-4">
              <div>
                <div class="flex items-center gap-3 mb-2">
                  <h3 class="text-lg font-semibold text-gray-800">{{ banner.title }}</h3>
                  <span :class="[
                    'px-2 py-0.5 rounded-full text-xs font-medium',
                    banner.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                  ]">
                    {{ banner.active ? 'Ativo' : 'Inativo' }}
                  </span>
                </div>
                <p class="text-gray-500">{{ banner.subtitle }}</p>
              </div>
              <button @click="toggleActive(banner)" :class="banner.active ? 'text-green-500' : 'text-gray-400'">
                <component :is="banner.active ? ToggleRight : ToggleLeft" class="w-8 h-8" />
              </button>
            </div>

            <div class="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <ExternalLink class="w-4 h-4" />
              <span>{{ banner.link }}</span>
            </div>

            <div class="flex items-center gap-3">
              <span class="text-sm text-gray-400">Ordem: {{ banner.order }}</span>
              <div class="flex-1"></div>
              <button @click="openEditModal(banner)" class="btn btn-outline text-sm gap-1">
                <Edit class="w-4 h-4" /> Editar
              </button>
              <button @click="openDeleteModal(banner)" class="p-2 rounded-xl text-gray-400 hover:bg-red-50 hover:text-red-500">
                <Trash2 class="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="banners.length === 0" class="text-center py-12 bg-white rounded-2xl shadow-soft">
        <p class="text-gray-500">Nenhum banner cadastrado</p>
      </div>
    </div>

    <!-- Create/Edit Modal -->
    <Modal v-model="showModal" :title="editingBanner ? 'Editar Banner' : 'Novo Banner'" size="lg">
      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div>
          <label class="label">Imagem</label>
          <div v-if="form.image" class="relative mb-3">
            <img :src="form.image" class="w-full h-40 object-cover rounded-xl" />
          </div>
          <button @click="mockImage" type="button" class="btn btn-outline gap-2 w-full">
            <Upload class="w-5 h-5" />
            {{ form.image ? 'Trocar imagem' : 'Adicionar imagem' }}
          </button>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="col-span-2">
            <label class="label">Título *</label>
            <input v-model="form.title" type="text" class="input" placeholder="Título do banner" />
          </div>
          <div class="col-span-2">
            <label class="label">Subtítulo</label>
            <input v-model="form.subtitle" type="text" class="input" placeholder="Texto secundário" />
          </div>
          <div class="col-span-2">
            <label class="label">Link</label>
            <input v-model="form.link" type="text" class="input" placeholder="/imoveis?purpose=venda" />
          </div>
        </div>

        <label class="flex items-center gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer">
          <input v-model="form.active" type="checkbox" class="w-5 h-5 rounded text-primary-500" />
          <span class="font-medium text-gray-800">Banner ativo</span>
        </label>
      </form>

      <template #footer>
        <div class="flex gap-3">
          <button @click="showModal = false" class="flex-1 btn btn-ghost">Cancelar</button>
          <button @click="handleSubmit" class="flex-1 btn btn-primary gap-2">
            <Save class="w-4 h-4" />
            Salvar
          </button>
        </div>
      </template>
    </Modal>

    <!-- Delete Modal -->
    <Modal v-model="deleteModal" title="Confirmar exclusão" size="sm">
      <p class="text-gray-600">Tem certeza que deseja excluir este banner?</p>
      <template #footer>
        <div class="flex gap-3">
          <button @click="deleteModal = false" class="flex-1 btn btn-ghost">Cancelar</button>
          <button @click="confirmDelete" class="flex-1 btn bg-red-500 hover:bg-red-600 text-white">Excluir</button>
        </div>
      </template>
    </Modal>
  </div>
</template>
