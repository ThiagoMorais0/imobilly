<script setup>
import { ref, computed } from 'vue'
import { useLeadsStore } from '@/stores/leads'
import { useFormat } from '@/composables/useFormat'
import { useToast } from '@/composables/useToast'
import Modal from '@/components/ui/Modal.vue'
import {
  Search,
  Filter,
  Eye,
  Trash2,
  Phone,
  Mail,
  Calendar,
  MessageSquare,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-vue-next'

const leadsStore = useLeadsStore()
const { formatPhone, formatDateTime } = useFormat()
const toast = useToast()

const search = ref('')
const statusFilter = ref('')
const typeFilter = ref('')
const detailModal = ref(false)
const selectedLead = ref(null)

const filteredLeads = computed(() => {
  let result = [...leadsStore.allLeads]

  if (search.value) {
    const searchLower = search.value.toLowerCase()
    result = result.filter(l =>
      l.name.toLowerCase().includes(searchLower) ||
      l.email.toLowerCase().includes(searchLower)
    )
  }

  if (statusFilter.value) {
    result = result.filter(l => l.status === statusFilter.value)
  }

  if (typeFilter.value) {
    result = result.filter(l => l.type === typeFilter.value)
  }

  return result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
})

const statusColors = {
  novo: 'bg-blue-100 text-blue-700',
  'em-andamento': 'bg-amber-100 text-amber-700',
  respondido: 'bg-green-100 text-green-700',
  convertido: 'bg-purple-100 text-purple-700',
  perdido: 'bg-red-100 text-red-700'
}

const statusIcons = {
  novo: MessageSquare,
  'em-andamento': Clock,
  respondido: CheckCircle,
  convertido: CheckCircle,
  perdido: XCircle
}

const openDetail = (lead) => {
  selectedLead.value = lead
  detailModal.value = true
}

const updateStatus = (leadId, status) => {
  leadsStore.updateLeadStatus(leadId, status)
  toast.success('Status atualizado!')
}

const deleteLead = (leadId) => {
  if (confirm('Tem certeza que deseja excluir este lead?')) {
    leadsStore.deleteLead(leadId)
    toast.success('Lead excluído!')
    detailModal.value = false
  }
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-2xl font-display font-bold text-gray-800">Leads</h1>
      <p class="text-gray-500">Gerencie os contatos recebidos</p>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div class="bg-white rounded-xl p-4 shadow-soft">
        <p class="text-2xl font-bold text-gray-800">{{ leadsStore.allLeads.length }}</p>
        <p class="text-sm text-gray-500">Total de leads</p>
      </div>
      <div class="bg-blue-50 rounded-xl p-4">
        <p class="text-2xl font-bold text-blue-600">{{ leadsStore.newLeadsCount }}</p>
        <p class="text-sm text-blue-600">Novos</p>
      </div>
      <div class="bg-amber-50 rounded-xl p-4">
        <p class="text-2xl font-bold text-amber-600">
          {{ leadsStore.allLeads.filter(l => l.status === 'em-andamento').length }}
        </p>
        <p class="text-sm text-amber-600">Em andamento</p>
      </div>
      <div class="bg-green-50 rounded-xl p-4">
        <p class="text-2xl font-bold text-green-600">
          {{ leadsStore.allLeads.filter(l => l.status === 'convertido').length }}
        </p>
        <p class="text-sm text-green-600">Convertidos</p>
      </div>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-2xl p-4 shadow-soft">
      <div class="flex flex-col md:flex-row gap-4">
        <div class="flex-1 relative">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            v-model="search"
            type="text"
            placeholder="Buscar por nome ou email..."
            class="input pl-10"
          />
        </div>
        <select v-model="statusFilter" class="select w-40">
          <option value="">Todos os status</option>
          <option v-for="status in leadsStore.leadStatuses" :key="status.id" :value="status.id">
            {{ status.label }}
          </option>
        </select>
        <select v-model="typeFilter" class="select w-48">
          <option value="">Todos os tipos</option>
          <option v-for="type in leadsStore.leadTypes" :key="type.id" :value="type.id">
            {{ type.label }}
          </option>
        </select>
      </div>
    </div>

    <!-- Leads List -->
    <div class="space-y-4">
      <div
        v-for="lead in filteredLeads"
        :key="lead.id"
        class="bg-white rounded-2xl p-6 shadow-soft hover:shadow-md transition-shadow cursor-pointer"
        @click="openDetail(lead)"
      >
        <div class="flex items-start justify-between gap-4">
          <div class="flex-1">
            <div class="flex items-center gap-3 mb-2">
              <h3 class="font-semibold text-gray-800">{{ lead.name }}</h3>
              <span :class="[statusColors[lead.status], 'px-2 py-0.5 rounded-full text-xs font-medium']">
                {{ leadsStore.leadStatuses.find(s => s.id === lead.status)?.label }}
              </span>
            </div>
            <p class="text-sm text-gray-500 mb-3">{{ lead.propertyTitle }}</p>
            <div class="flex flex-wrap items-center gap-4 text-sm text-gray-500">
              <span class="flex items-center gap-1">
                <Mail class="w-4 h-4" />
                {{ lead.email }}
              </span>
              <span class="flex items-center gap-1">
                <Phone class="w-4 h-4" />
                {{ formatPhone(lead.phone) }}
              </span>
              <span class="flex items-center gap-1">
                <Calendar class="w-4 h-4" />
                {{ formatDateTime(lead.createdAt) }}
              </span>
            </div>
          </div>
          <component 
            :is="statusIcons[lead.status]" 
            :class="['w-8 h-8', statusColors[lead.status].replace('bg-', 'text-').replace('-100', '-500')]" 
          />
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredLeads.length === 0" class="text-center py-12">
        <MessageSquare class="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <p class="text-gray-500">Nenhum lead encontrado</p>
      </div>
    </div>

    <!-- Lead Detail Modal -->
    <Modal v-model="detailModal" :title="selectedLead?.name || 'Lead'" size="lg">
      <div v-if="selectedLead" class="space-y-6">
        <div class="flex items-center gap-3">
          <span :class="[statusColors[selectedLead.status], 'px-3 py-1 rounded-full text-sm font-medium']">
            {{ leadsStore.leadStatuses.find(s => s.id === selectedLead.status)?.label }}
          </span>
          <span class="text-gray-400">•</span>
          <span class="text-gray-500">{{ formatDateTime(selectedLead.createdAt) }}</span>
        </div>

        <div class="bg-gray-50 rounded-xl p-4">
          <p class="text-sm text-gray-500 mb-1">Imóvel de interesse</p>
          <p class="font-medium text-gray-800">{{ selectedLead.propertyTitle }}</p>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <p class="text-sm text-gray-500 mb-1">Email</p>
            <a :href="`mailto:${selectedLead.email}`" class="text-primary-500 hover:underline">
              {{ selectedLead.email }}
            </a>
          </div>
          <div>
            <p class="text-sm text-gray-500 mb-1">Telefone</p>
            <a :href="`tel:${selectedLead.phone}`" class="text-primary-500 hover:underline">
              {{ formatPhone(selectedLead.phone) }}
            </a>
          </div>
        </div>

        <div>
          <p class="text-sm text-gray-500 mb-2">Mensagem</p>
          <div class="bg-gray-50 rounded-xl p-4">
            <p class="text-gray-700">{{ selectedLead.message }}</p>
          </div>
        </div>

        <div>
          <p class="text-sm text-gray-500 mb-2">Atualizar status</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="status in leadsStore.leadStatuses"
              :key="status.id"
              @click="updateStatus(selectedLead.id, status.id)"
              :class="[
                'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                selectedLead.status === status.id
                  ? statusColors[status.id]
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              ]"
            >
              {{ status.label }}
            </button>
          </div>
        </div>

        <div class="flex justify-between pt-4 border-t border-gray-100">
          <button
            @click="deleteLead(selectedLead.id)"
            class="btn text-red-500 hover:bg-red-50"
          >
            <Trash2 class="w-4 h-4 mr-2" />
            Excluir
          </button>
          <button @click="detailModal = false" class="btn btn-primary">
            Fechar
          </button>
        </div>
      </div>
    </Modal>
  </div>
</template>
