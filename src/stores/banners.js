import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase, uploadFile } from '@/lib/supabase'

export const useBannersStore = defineStore('banners', () => {
  // State
  const banners = ref([])
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const activeBanners = computed(() => {
    return banners.value.filter(b => b.active).sort((a, b) => a.order - b.order)
  })

  const allBanners = computed(() => banners.value.sort((a, b) => a.order - b.order))

  // Fetch all banners from Supabase
  async function fetchBanners() {
    loading.value = true
    error.value = null
    try {
      const { data, error: fetchError } = await supabase
        .from('banners')
        .select('*')
        .order('order')

      if (fetchError) throw fetchError
      
      banners.value = data.map(b => ({
        ...b,
        createdAt: b.created_at,
        updatedAt: b.updated_at
      }))
    } catch (err) {
      error.value = err.message
      console.error('Error fetching banners:', err)
    } finally {
      loading.value = false
    }
  }

  // Add banner to Supabase
  async function addBanner(banner) {
    loading.value = true
    try {
      const maxOrder = banners.value.reduce((max, b) => Math.max(max, b.order || 0), 0)
      
      const { data, error: insertError } = await supabase
        .from('banners')
        .insert({
          title: banner.title,
          subtitle: banner.subtitle,
          image: banner.image,
          link: banner.link,
          active: banner.active !== undefined ? banner.active : true,
          order: maxOrder + 1
        })
        .select()
        .single()

      if (insertError) throw insertError
      
      await fetchBanners()
      return data
    } catch (err) {
      error.value = err.message
      console.error('Error adding banner:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  // Update banner in Supabase
  async function updateBanner(id, updates) {
    loading.value = true
    try {
      const { data, error: updateError } = await supabase
        .from('banners')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (updateError) throw updateError
      
      await fetchBanners()
      return data
    } catch (err) {
      error.value = err.message
      console.error('Error updating banner:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  // Delete banner from Supabase
  async function deleteBanner(id) {
    loading.value = true
    try {
      const { error: deleteError } = await supabase
        .from('banners')
        .delete()
        .eq('id', id)

      if (deleteError) throw deleteError
      
      banners.value = banners.value.filter(b => b.id !== id)
      return true
    } catch (err) {
      error.value = err.message
      console.error('Error deleting banner:', err)
      return false
    } finally {
      loading.value = false
    }
  }

  // Toggle active status
  async function toggleActive(id) {
    const banner = banners.value.find(b => b.id === id)
    if (banner) {
      return await updateBanner(id, { active: !banner.active })
    }
    return null
  }

  // Reorder banners
  async function reorderBanners(orderedIds) {
    try {
      const updates = orderedIds.map((id, index) => ({
        id,
        order: index + 1
      }))

      for (const update of updates) {
        await supabase
          .from('banners')
          .update({ order: update.order })
          .eq('id', update.id)
      }

      await fetchBanners()
    } catch (err) {
      console.error('Error reordering banners:', err)
    }
  }

  // Upload banner image
  async function uploadBannerImage(file) {
    try {
      const fileName = `${Date.now()}-${file.name}`
      const url = await uploadFile('banners', fileName, file)
      return url
    } catch (err) {
      console.error('Error uploading banner image:', err)
      return null
    }
  }

  return {
    // State
    banners,
    loading,
    error,
    // Getters
    activeBanners,
    allBanners,
    // Actions
    addBanner,
    updateBanner,
    deleteBanner,
    toggleActive,
    reorderBanners,
    fetchBanners,
    uploadBannerImage
  }
})
