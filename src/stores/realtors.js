import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase, uploadFile } from '@/lib/supabase'

export const useRealtorsStore = defineStore('realtors', () => {
  // State
  const realtors = ref([])
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const activeRealtors = computed(() => {
    return realtors.value.filter(r => r.active)
  })

  const allRealtors = computed(() => realtors.value)

  // Actions
  function getRealtorById(id) {
    return realtors.value.find(r => r.id === id)
  }

  // Fetch all realtors from Supabase
  async function fetchRealtors() {
    loading.value = true
    error.value = null
    try {
      const { data, error: fetchError } = await supabase
        .from('realtors')
        .select('*')
        .order('name')

      if (fetchError) throw fetchError
      
      realtors.value = data.map(r => ({
        ...r,
        avatar: r.avatar_url,
        propertiesCount: r.properties_count,
        salesCount: r.sales_count,
        createdAt: r.created_at,
        updatedAt: r.updated_at
      }))
    } catch (err) {
      error.value = err.message
      console.error('Error fetching realtors:', err)
    } finally {
      loading.value = false
    }
  }

  // Add realtor to Supabase
  async function addRealtor(realtor) {
    loading.value = true
    try {
      const { data, error: insertError } = await supabase
        .from('realtors')
        .insert({
          name: realtor.name,
          email: realtor.email,
          phone: realtor.phone,
          whatsapp: realtor.whatsapp,
          creci: realtor.creci,
          bio: realtor.bio,
          avatar_url: realtor.avatar || null,
          specialties: realtor.specialties || [],
          active: realtor.active !== undefined ? realtor.active : true
        })
        .select()
        .single()

      if (insertError) throw insertError
      
      await fetchRealtors()
      return data
    } catch (err) {
      error.value = err.message
      console.error('Error adding realtor:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  // Update realtor in Supabase
  async function updateRealtor(id, updates) {
    loading.value = true
    try {
      const updateData = {}
      
      if (updates.name !== undefined) updateData.name = updates.name
      if (updates.email !== undefined) updateData.email = updates.email
      if (updates.phone !== undefined) updateData.phone = updates.phone
      if (updates.whatsapp !== undefined) updateData.whatsapp = updates.whatsapp
      if (updates.creci !== undefined) updateData.creci = updates.creci
      if (updates.bio !== undefined) updateData.bio = updates.bio
      if (updates.avatar !== undefined) updateData.avatar_url = updates.avatar
      if (updates.specialties !== undefined) updateData.specialties = updates.specialties
      if (updates.active !== undefined) updateData.active = updates.active

      const { data, error: updateError } = await supabase
        .from('realtors')
        .update(updateData)
        .eq('id', id)
        .select()
        .single()

      if (updateError) throw updateError
      
      await fetchRealtors()
      return data
    } catch (err) {
      error.value = err.message
      console.error('Error updating realtor:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  // Delete realtor from Supabase
  async function deleteRealtor(id) {
    loading.value = true
    try {
      const { error: deleteError } = await supabase
        .from('realtors')
        .delete()
        .eq('id', id)

      if (deleteError) throw deleteError
      
      realtors.value = realtors.value.filter(r => r.id !== id)
      return true
    } catch (err) {
      error.value = err.message
      console.error('Error deleting realtor:', err)
      return false
    } finally {
      loading.value = false
    }
  }

  // Toggle active status
  async function toggleActive(id) {
    const realtor = realtors.value.find(r => r.id === id)
    if (realtor) {
      return await updateRealtor(id, { active: !realtor.active })
    }
    return null
  }

  // Upload realtor avatar
  async function uploadAvatar(realtorId, file) {
    try {
      const fileName = `${realtorId}-${Date.now()}.${file.name.split('.').pop()}`
      
      // Timeout de 30 segundos
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Upload timeout - verifique se o bucket "avatars" existe no Supabase')), 30000)
      )
      
      const uploadPromise = uploadFile('avatars', fileName, file)
      const url = await Promise.race([uploadPromise, timeoutPromise])
      
      return url
    } catch (err) {
      console.error('Error uploading avatar:', err)
      error.value = err.message
      return null
    }
  }

  return {
    // State
    realtors,
    loading,
    error,
    // Getters
    activeRealtors,
    allRealtors,
    // Actions
    getRealtorById,
    addRealtor,
    updateRealtor,
    deleteRealtor,
    toggleActive,
    fetchRealtors,
    uploadAvatar
  }
})
