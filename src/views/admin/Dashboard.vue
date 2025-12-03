<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { usePropertiesStore } from '@/stores/properties'
import { useLeadsStore } from '@/stores/leads'
import { useRealtorsStore } from '@/stores/realtors'
import { useBlogStore } from '@/stores/blog'
import { useFormat } from '@/composables/useFormat'
import { 
  Building2, 
  Users, 
  Eye, 
  MessageSquare,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  AlertCircle,
  CheckCircle2,
  Home,
  UserPlus,
  FileText
} from 'lucide-vue-next'

const propertiesStore = usePropertiesStore()
const leadsStore = useLeadsStore()
const realtorsStore = useRealtorsStore()
const blogStore = useBlogStore()

const { formatNumber, formatRelativeTime } = useFormat()

// Stats computadas com dados reais
const totalProperties = computed(() => propertiesStore.properties.length)
const activeProperties = computed(() => propertiesStore.properties.filter(p => p.status === 'ativo').length)
const newLeads = computed(() => leadsStore.newLeadsCount)
const totalViews = computed(() => propertiesStore.properties.reduce((sum, p) => sum + (p.views || 0), 0))

const stats = computed(() => [
  {
    title: 'Total de Imóveis',
    value: totalProperties.value,
    icon: Building2,
    color: 'bg-blue-500',
    link: '/admin/imoveis'
  },
  {
    title: 'Imóveis Ativos',
    value: activeProperties.value,
    icon: Home,
    color: 'bg-green-500',
    link: '/admin/imoveis'
  },
  {
    title: 'Novos Leads',
    value: newLeads.value,
    icon: MessageSquare,
    color: 'bg-purple-500',
    link: '/admin/leads'
  },
  {
    title: 'Visualizações',
    value: totalViews.value,
    icon: Eye,
    color: 'bg-amber-500',
    link: '/admin/imoveis'
  }
])

// Imóveis por tipo
const propertiesByType = computed(() => {
  const counts = {}
  propertiesStore.properties.forEach(p => {
    const type = propertiesStore.types.find(t => t.id === p.type)?.label || p.type
    counts[type] = (counts[type] || 0) + 1
  })
  return Object.entries(counts)
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
})

const maxPropertyCount = computed(() => {
  return Math.max(...propertiesByType.value.map(p => p.count), 1)
})

// Atividades recentes (leads mais recentes)
const recentActivities = computed(() => {
  return leadsStore.leads
    .slice(0, 5)
    .map(lead => ({
      id: lead.id,
      type: 'lead',
      message: `Novo lead: ${lead.name} - ${lead.propertyTitle || 'Contato geral'}`,
      time: formatRelativeTime(lead.createdAt || lead.created_at)
    }))
})

// Leads por mês (últimos 5 meses)
const leadsByMonth = computed(() => {
  const months = []
  const now = new Date()
  
  for (let i = 4; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const monthName = date.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')
    const monthStart = new Date(date.getFullYear(), date.getMonth(), 1)
    const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0)
    
    const count = leadsStore.leads.filter(lead => {
      const leadDate = new Date(lead.createdAt || lead.created_at)
      return leadDate >= monthStart && leadDate <= monthEnd
    }).length
    
    months.push({ month: monthName, count })
  }
  
  return months
})

const maxLeadCount = computed(() => {
  return Math.max(...leadsByMonth.value.map(m => m.count), 1)
})

const activityColors = {
  lead: 'bg-purple-100 text-purple-600',
  property: 'bg-blue-100 text-blue-600',
  visit: 'bg-amber-100 text-amber-600',
  sale: 'bg-green-100 text-green-600'
}

const activityIcons = {
  lead: MessageSquare,
  property: Building2,
  visit: Clock,
  sale: CheckCircle2
}

// Carregar dados
onMounted(async () => {
  await Promise.all([
    propertiesStore.fetchProperties(),
    leadsStore.fetchLeads(),
    realtorsStore.fetchRealtors(),
    blogStore.fetchPosts()
  ])
})
</script>

<template>
  <div class="space-y-8">
    <!-- Page Header -->
    <div>
      <h1 class="text-2xl font-display font-bold text-gray-800">Dashboard</h1>
      <p class="text-gray-500">Visão geral do seu portal imobiliário</p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <RouterLink
        v-for="stat in stats"
        :key="stat.title"
        :to="stat.link"
        class="bg-white rounded-2xl p-6 shadow-soft hover:shadow-md transition-shadow"
      >
        <div class="flex items-start justify-between mb-4">
          <div :class="[stat.color, 'w-12 h-12 rounded-xl flex items-center justify-center']">
            <component :is="stat.icon" class="w-6 h-6 text-white" />
          </div>
        </div>
        <p class="text-3xl font-bold text-gray-800 mb-1">{{ formatNumber(stat.value) }}</p>
        <p class="text-gray-500 text-sm">{{ stat.title }}</p>
      </RouterLink>
    </div>

    <!-- Charts & Activity -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Properties by Type -->
      <div class="lg:col-span-2 bg-white rounded-2xl p-6 shadow-soft">
        <h3 class="font-semibold text-gray-800 mb-6">Imóveis por Tipo</h3>
        <div v-if="propertiesByType.length > 0" class="space-y-4">
          <div
            v-for="item in propertiesByType"
            :key="item.type"
            class="flex items-center gap-4"
          >
            <span class="w-24 text-sm text-gray-600 truncate">{{ item.type }}</span>
            <div class="flex-1 h-8 bg-gray-100 rounded-lg overflow-hidden">
              <div
                class="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-lg transition-all duration-500"
                :style="{ width: `${(item.count / maxPropertyCount) * 100}%` }"
              ></div>
            </div>
            <span class="w-12 text-right font-semibold text-gray-800">{{ item.count }}</span>
          </div>
        </div>
        <div v-else class="text-center py-8 text-gray-400">
          <Building2 class="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>Nenhum imóvel cadastrado</p>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="bg-white rounded-2xl p-6 shadow-soft">
        <h3 class="font-semibold text-gray-800 mb-6">Atividade Recente</h3>
        <div v-if="recentActivities.length > 0" class="space-y-4">
          <div
            v-for="activity in recentActivities"
            :key="activity.id"
            class="flex items-start gap-3"
          >
            <div :class="[activityColors[activity.type], 'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0']">
              <component :is="activityIcons[activity.type]" class="w-5 h-5" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm text-gray-700 line-clamp-2">{{ activity.message }}</p>
              <p class="text-xs text-gray-400 mt-1">{{ activity.time }}</p>
            </div>
          </div>
        </div>
        <div v-else class="text-center py-8 text-gray-400">
          <MessageSquare class="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>Nenhuma atividade</p>
        </div>
        <RouterLink
          to="/admin/leads"
          class="block mt-4 text-center text-sm text-primary-500 hover:underline"
        >
          Ver todos os leads
        </RouterLink>
      </div>
    </div>

    <!-- Leads Chart -->
    <div class="bg-white rounded-2xl p-6 shadow-soft">
      <div class="flex items-center justify-between mb-6">
        <h3 class="font-semibold text-gray-800">Leads por Mês</h3>
        <span class="text-sm text-gray-500">Últimos 5 meses</span>
      </div>
      <div class="flex items-end justify-between gap-4 h-48">
        <div
          v-for="item in leadsByMonth"
          :key="item.month"
          class="flex-1 flex flex-col items-center gap-2"
        >
          <span class="text-xs font-semibold text-gray-600">{{ item.count }}</span>
          <div
            class="w-full bg-gradient-to-t from-primary-500 to-primary-400 rounded-lg transition-all duration-500 hover:opacity-80"
            :style="{ height: `${maxLeadCount > 0 ? (item.count / maxLeadCount) * 100 : 0}%`, minHeight: item.count > 0 ? '8px' : '0' }"
          ></div>
          <span class="text-xs text-gray-500 capitalize">{{ item.month }}</span>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <RouterLink
        to="/admin/imoveis/novo"
        class="bg-gradient-blue p-6 rounded-2xl text-white hover:shadow-blue transition-shadow group"
      >
        <Building2 class="w-8 h-8 mb-4" />
        <h3 class="font-semibold text-lg mb-1">Novo Imóvel</h3>
        <p class="text-white/80 text-sm">Cadastrar um novo imóvel</p>
      </RouterLink>

      <RouterLink
        to="/admin/leads"
        class="bg-white p-6 rounded-2xl shadow-soft hover:shadow-md transition-shadow group"
      >
        <MessageSquare class="w-8 h-8 mb-4 text-purple-500" />
        <h3 class="font-semibold text-gray-800 text-lg mb-1">Ver Leads</h3>
        <p class="text-gray-500 text-sm">{{ newLeads }} novos leads</p>
      </RouterLink>

      <RouterLink
        to="/admin/blog/novo"
        class="bg-white p-6 rounded-2xl shadow-soft hover:shadow-md transition-shadow group"
      >
        <Users class="w-8 h-8 mb-4 text-amber-500" />
        <h3 class="font-semibold text-gray-800 text-lg mb-1">Novo Post</h3>
        <p class="text-gray-500 text-sm">Criar artigo para o blog</p>
      </RouterLink>
    </div>
  </div>
</template>
