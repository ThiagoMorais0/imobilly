<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { usePropertiesStore } from '@/stores/properties'
import { useFormat } from '@/composables/useFormat'
import { useToast } from '@/composables/useToast'
import Modal from '@/components/ui/Modal.vue'
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Star,
  MoreVertical,
  Filter,
  ChevronLeft,
  ChevronRight
} from 'lucide-vue-next'

const propertiesStore = usePropertiesStore()
const { formatCurrency, formatArea, formatType, formatPurpose, formatStatus } = useFormat()
const toast = useToast()

const search = ref('')
const statusFilter = ref('')
const typeFilter = ref('')
const currentPage = ref(1)
const itemsPerPage = 10
const deleteModal = ref(false)
const propertyToDelete = ref(null)

const filteredProperties = computed(() => {
  let result = [...propertiesStore.allProperties]

  if (search.value) {
    const searchLower = search.value.toLowerCase()
    result = result.filter(p =>
      p.title.toLowerCase().includes(searchLower) ||
      p.address.city.toLowerCase().includes(searchLower)
    )
  }

  if (statusFilter.value) {
    result = result.filter(p => p.status === statusFilter.value)
  }

  if (typeFilter.value) {
    result = result.filter(p => p.type === typeFilter.value)
  }

  return result
})

const paginatedProperties = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredProperties.value.slice(start, start + itemsPerPage)
})

const totalPages = computed(() => Math.ceil(filteredProperties.value.length / itemsPerPage))

const statusColors = {
  ativo: 'bg-green-100 text-green-700',
  vendido: 'bg-blue-100 text-blue-700',
  alugado: 'bg-purple-100 text-purple-700',
  inativo: 'bg-gray-100 text-gray-700'
}

const openDeleteModal = (property) => {
  propertyToDelete.value = property
  deleteModal.value = true
}

const confirmDelete = () => {
  if (propertyToDelete.value) {
    propertiesStore.deleteProperty(propertyToDelete.value.id)
    toast.success('Imóvel excluído com sucesso!')
    deleteModal.value = false
    propertyToDelete.value = null
  }
}

const toggleFeatured = (property) => {
  propertiesStore.toggleFeatured(property.id)
  toast.success(property.featured ? 'Removido dos destaques' : 'Adicionado aos destaques')
}

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-display font-bold text-gray-800">Imóveis</h1>
        <p class="text-gray-500">Gerencie os imóveis cadastrados</p>
      </div>
      <RouterLink to="/admin/imoveis/novo" class="btn btn-primary gap-2">
        <Plus class="w-5 h-5" />
        Novo Imóvel
      </RouterLink>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-2xl p-4 shadow-soft">
      <div class="flex flex-col md:flex-row gap-4">
        <div class="flex-1 relative">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            v-model="search"
            type="text"
            placeholder="Buscar por título ou cidade..."
            class="input pl-10"
          />
        </div>
        <select v-model="typeFilter" class="select w-40">
          <option value="">Todos os tipos</option>
          <option v-for="type in propertiesStore.types" :key="type.id" :value="type.id">
            {{ type.label }}
          </option>
        </select>
        <select v-model="statusFilter" class="select w-40">
          <option value="">Todos os status</option>
          <option v-for="status in propertiesStore.statuses" :key="status.id" :value="status.id">
            {{ status.label }}
          </option>
        </select>
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-2xl shadow-soft overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 border-b border-gray-100">
            <tr>
              <th class="text-left px-6 py-4 text-sm font-semibold text-gray-600">Imóvel</th>
              <th class="text-left px-6 py-4 text-sm font-semibold text-gray-600">Tipo</th>
              <th class="text-left px-6 py-4 text-sm font-semibold text-gray-600">Preço</th>
              <th class="text-left px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
              <th class="text-center px-6 py-4 text-sm font-semibold text-gray-600">Destaque</th>
              <th class="text-right px-6 py-4 text-sm font-semibold text-gray-600">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr
              v-for="property in paginatedProperties"
              :key="property.id"
              class="hover:bg-gray-50 transition-colors"
            >
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <img
                    :src="property.images[0]"
                    :alt="property.title"
                    class="w-16 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <p class="font-medium text-gray-800 line-clamp-1">{{ property.title }}</p>
                    <p class="text-sm text-gray-500">{{ property.address.city }}, {{ property.address.state }}</p>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="text-gray-600">{{ formatType(property.type) }}</span>
                <span class="block text-sm text-gray-400">{{ formatPurpose(property.purpose) }}</span>
              </td>
              <td class="px-6 py-4">
                <span class="font-semibold text-gray-800">{{ formatCurrency(property.price) }}</span>
                <span v-if="property.purpose === 'aluguel'" class="text-sm text-gray-400">/mês</span>
              </td>
              <td class="px-6 py-4">
                <span :class="[statusColors[property.status], 'px-3 py-1 rounded-full text-xs font-medium']">
                  {{ formatStatus(property.status) }}
                </span>
              </td>
              <td class="px-6 py-4 text-center">
                <button
                  @click="toggleFeatured(property)"
                  :class="[
                    'p-2 rounded-lg transition-colors',
                    property.featured
                      ? 'text-amber-500 bg-amber-50 hover:bg-amber-100'
                      : 'text-gray-400 hover:bg-gray-100'
                  ]"
                >
                  <Star :class="['w-5 h-5', property.featured ? 'fill-current' : '']" />
                </button>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center justify-end gap-2">
                  <RouterLink
                    :to="`/imoveis/${property.id}`"
                    target="_blank"
                    class="p-2 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                  >
                    <Eye class="w-5 h-5" />
                  </RouterLink>
                  <RouterLink
                    :to="`/admin/imoveis/${property.id}/editar`"
                    class="p-2 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-primary-500"
                  >
                    <Edit class="w-5 h-5" />
                  </RouterLink>
                  <button
                    @click="openDeleteModal(property)"
                    class="p-2 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500"
                  >
                    <Trash2 class="w-5 h-5" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <div v-if="paginatedProperties.length === 0" class="text-center py-12">
        <p class="text-gray-500">Nenhum imóvel encontrado</p>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="flex items-center justify-between px-6 py-4 border-t border-gray-100">
        <p class="text-sm text-gray-500">
          Mostrando {{ (currentPage - 1) * itemsPerPage + 1 }} a 
          {{ Math.min(currentPage * itemsPerPage, filteredProperties.length) }} de 
          {{ filteredProperties.length }} imóveis
        </p>
        <div class="flex items-center gap-2">
          <button
            @click="goToPage(currentPage - 1)"
            :disabled="currentPage === 1"
            class="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
          >
            <ChevronLeft class="w-4 h-4" />
          </button>
          <span class="px-3 py-1 text-sm text-gray-600">
            {{ currentPage }} / {{ totalPages }}
          </span>
          <button
            @click="goToPage(currentPage + 1)"
            :disabled="currentPage === totalPages"
            class="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
          >
            <ChevronRight class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>

    <!-- Delete Modal -->
    <Modal v-model="deleteModal" title="Confirmar exclusão" size="sm">
      <p class="text-gray-600 mb-6">
        Tem certeza que deseja excluir o imóvel 
        <strong>"{{ propertyToDelete?.title }}"</strong>? 
        Esta ação não pode ser desfeita.
      </p>
      <template #footer>
        <div class="flex gap-3">
          <button @click="deleteModal = false" class="flex-1 btn btn-ghost">
            Cancelar
          </button>
          <button @click="confirmDelete" class="flex-1 btn bg-red-500 hover:bg-red-600 text-white">
            Excluir
          </button>
        </div>
      </template>
    </Modal>
  </div>
</template>
