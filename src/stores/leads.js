import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase } from '@/lib/supabase'

export const useLeadsStore = defineStore('leads', () => {
  // State
  const leads = ref([])
  const loading = ref(false)
  const error = ref(null)
  const filters = ref({
    status: '',
    type: '',
    search: ''
  })

  // Getters
  const filteredLeads = computed(() => {
    let result = [...leads.value]

    if (filters.value.status) {
      result = result.filter(l => l.status === filters.value.status)
    }

    if (filters.value.type) {
      result = result.filter(l => l.type === filters.value.type)
    }

    if (filters.value.search) {
      const searchLower = filters.value.search.toLowerCase()
      result = result.filter(l =>
        l.name.toLowerCase().includes(searchLower) ||
        l.email.toLowerCase().includes(searchLower) ||
        l.propertyTitle.toLowerCase().includes(searchLower)
      )
    }

    return result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  })

  const newLeadsCount = computed(() => {
    return leads.value.filter(l => l.status === 'novo').length
  })

  const allLeads = computed(() => leads.value)

  const leadStatuses = computed(() => [
    { id: 'novo', label: 'Novo', color: 'blue' },
    { id: 'em-andamento', label: 'Em Andamento', color: 'yellow' },
    { id: 'respondido', label: 'Respondido', color: 'green' },
    { id: 'convertido', label: 'Convertido', color: 'purple' },
    { id: 'perdido', label: 'Perdido', color: 'red' }
  ])

  const leadTypes = computed(() => [
    { id: 'visita', label: 'Agendamento de Visita' },
    { id: 'informacao', label: 'Solicitação de Informação' },
    { id: 'proposta', label: 'Proposta' },
    { id: 'contato', label: 'Contato Geral' }
  ])

  // Actions
  function setFilters(newFilters) {
    filters.value = { ...filters.value, ...newFilters }
  }

  function resetFilters() {
    filters.value = {
      status: '',
      type: '',
      search: ''
    }
  }

  function getLeadById(id) {
    return leads.value.find(l => l.id === id)
  }

  // Fetch all leads from Supabase
  async function fetchLeads() {
    loading.value = true
    error.value = null
    try {
      const { data, error: fetchError } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError
      
      leads.value = data.map(l => ({
        ...l,
        propertyId: l.property_id,
        propertyTitle: l.property_title,
        createdAt: l.created_at,
        updatedAt: l.updated_at
      }))
    } catch (err) {
      error.value = err.message
      console.error('Error fetching leads:', err)
    } finally {
      loading.value = false
    }
  }

  // Add lead to Supabase
  async function addLead(lead) {
    try {
      const { data, error: insertError } = await supabase
        .from('leads')
        .insert({
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          message: lead.message,
          property_id: lead.propertyId || null,
          property_title: lead.propertyTitle || null,
          type: lead.type || 'contato',
          status: 'novo'
        })
        .select()
        .single()

      if (insertError) throw insertError
      
      await fetchLeads()
      return data
    } catch (err) {
      console.error('Error adding lead:', err)
      return null
    }
  }

  // Update lead status in Supabase
  async function updateLeadStatus(id, status) {
    try {
      const { data, error: updateError } = await supabase
        .from('leads')
        .update({ status })
        .eq('id', id)
        .select()
        .single()

      if (updateError) throw updateError
      
      // Update local state
      const index = leads.value.findIndex(l => l.id === id)
      if (index !== -1) {
        leads.value[index].status = status
      }
      
      return data
    } catch (err) {
      console.error('Error updating lead status:', err)
      return null
    }
  }

  // Delete lead from Supabase
  async function deleteLead(id) {
    try {
      const { error: deleteError } = await supabase
        .from('leads')
        .delete()
        .eq('id', id)

      if (deleteError) throw deleteError
      
      leads.value = leads.value.filter(l => l.id !== id)
      return true
    } catch (err) {
      console.error('Error deleting lead:', err)
      return false
    }
  }

  // Submit contact form (public)
  async function submitContactForm(formData) {
    loading.value = true
    try {
      const newLead = await addLead({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        propertyId: formData.propertyId,
        propertyTitle: formData.propertyTitle,
        type: formData.type || 'contato'
      })
      
      if (!newLead) throw new Error('Erro ao enviar formulário')
      
      return { success: true, lead: newLead }
    } catch (err) {
      return { success: false, error: err.message }
    } finally {
      loading.value = false
    }
  }

  return {
    // State
    leads,
    loading,
    error,
    filters,
    // Getters
    filteredLeads,
    newLeadsCount,
    allLeads,
    leadStatuses,
    leadTypes,
    // Actions
    setFilters,
    resetFilters,
    getLeadById,
    addLead,
    updateLeadStatus,
    deleteLead,
    fetchLeads,
    submitContactForm
  }
})
