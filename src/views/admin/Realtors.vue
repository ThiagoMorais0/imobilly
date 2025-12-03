<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useRealtorsStore } from '@/stores/realtors'
import { useFormat } from '@/composables/useFormat'
import { useToast } from '@/composables/useToast'
import Modal from '@/components/ui/Modal.vue'
import { Plus, Search, Edit, Trash2, Phone, Mail, Star, ToggleLeft, ToggleRight } from 'lucide-vue-next'

const realtorsStore = useRealtorsStore()
const { formatPhone } = useFormat()
const toast = useToast()

const search = ref('')
const deleteModal = ref(false)
const realtorToDelete = ref(null)

const filteredRealtors = computed(() => {
  let result = [...realtorsStore.allRealtors]
  if (search.value) {
    const searchLower = search.value.toLowerCase()
    result = result.filter(r => r.name.toLowerCase().includes(searchLower) || r.email.toLowerCase().includes(searchLower))
  }
  return result
})

const openDeleteModal = (realtor) => {
  realtorToDelete.value = realtor
  deleteModal.value = true
}

const confirmDelete = () => {
  if (realtorToDelete.value) {
    realtorsStore.deleteRealtor(realtorToDelete.value.id)
    toast.success('Corretor excluído!')
    deleteModal.value = false
  }
}

const toggleActive = (realtor) => {
  realtorsStore.toggleActive(realtor.id)
  toast.success(realtor.active ? 'Corretor desativado' : 'Corretor ativado')
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-display font-bold text-gray-800">Corretores</h1>
        <p class="text-gray-500">Gerencie a equipe de corretores</p>
      </div>
      <RouterLink to="/admin/corretores/novo" class="btn btn-primary gap-2">
        <Plus class="w-5 h-5" />
        Novo Corretor
      </RouterLink>
    </div>

    <div class="bg-white rounded-2xl p-4 shadow-soft">
      <div class="relative">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input v-model="search" type="text" placeholder="Buscar corretores..." class="input pl-10" />
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="realtor in filteredRealtors" :key="realtor.id" class="bg-white rounded-2xl p-6 shadow-soft">
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-center gap-4">
            <img :src="realtor.avatar" class="w-16 h-16 rounded-xl object-cover" />
            <div>
              <h3 class="font-semibold text-gray-800">{{ realtor.name }}</h3>
              <p class="text-sm text-gray-500">{{ realtor.creci }}</p>
            </div>
          </div>
          <button @click="toggleActive(realtor)" :class="realtor.active ? 'text-green-500' : 'text-gray-400'">
            <component :is="realtor.active ? ToggleRight : ToggleLeft" class="w-8 h-8" />
          </button>
        </div>

        <div class="space-y-2 mb-4 text-sm">
          <div class="flex items-center gap-2 text-gray-600">
            <Mail class="w-4 h-4 text-gray-400" />
            {{ realtor.email }}
          </div>
          <div class="flex items-center gap-2 text-gray-600">
            <Phone class="w-4 h-4 text-gray-400" />
            {{ formatPhone(realtor.phone) }}
          </div>
        </div>

        <div class="flex items-center gap-4 mb-4 text-sm">
          <div class="flex items-center gap-1">
            <Star class="w-4 h-4 text-amber-500 fill-amber-500" />
            <span class="font-medium">{{ realtor.rating }}</span>
          </div>
          <span class="text-gray-400">•</span>
          <span class="text-gray-600">{{ realtor.propertiesCount }} imóveis</span>
          <span class="text-gray-400">•</span>
          <span class="text-gray-600">{{ realtor.salesCount }} vendas</span>
        </div>

        <div class="flex gap-2">
          <RouterLink :to="`/admin/corretores/${realtor.id}/editar`" class="flex-1 btn btn-outline text-sm">
            <Edit class="w-4 h-4 mr-1" /> Editar
          </RouterLink>
          <button @click="openDeleteModal(realtor)" class="p-2 rounded-xl text-gray-400 hover:bg-red-50 hover:text-red-500">
            <Trash2 class="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>

    <div v-if="filteredRealtors.length === 0" class="text-center py-12">
      <p class="text-gray-500">Nenhum corretor encontrado</p>
    </div>

    <Modal v-model="deleteModal" title="Confirmar exclusão" size="sm">
      <p class="text-gray-600">Tem certeza que deseja excluir "<strong>{{ realtorToDelete?.name }}</strong>"?</p>
      <template #footer>
        <div class="flex gap-3">
          <button @click="deleteModal = false" class="flex-1 btn btn-ghost">Cancelar</button>
          <button @click="confirmDelete" class="flex-1 btn bg-red-500 hover:bg-red-600 text-white">Excluir</button>
        </div>
      </template>
    </Modal>
  </div>
</template>
