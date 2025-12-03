import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase, uploadFile } from '@/lib/supabase'

export const useSettingsStore = defineStore('settings', () => {
  // State
  const settings = ref({})
  const loading = ref(false)
  const error = ref(null)

  // Getters - Configurações individuais com valores padrão
  const siteName = computed(() => settings.value.site_name || 'Imobilly')
  const siteLogo = computed(() => settings.value.site_logo || '/favicon.svg')
  const siteLogoWhite = computed(() => settings.value.site_logo_white || '/favicon.svg')
  const contactPhone = computed(() => settings.value.contact_phone || '(11) 99999-9999')
  const contactWhatsapp = computed(() => settings.value.contact_whatsapp || '5511999999999')
  const contactEmail = computed(() => settings.value.contact_email || 'contato@imobilly.com')
  
  const address = computed(() => ({
    street: settings.value.address_street || '',
    neighborhood: settings.value.address_neighborhood || '',
    city: settings.value.address_city || 'São Paulo',
    state: settings.value.address_state || 'SP',
    zipcode: settings.value.address_zipcode || ''
  }))

  const fullAddress = computed(() => {
    const a = address.value
    return `${a.street}, ${a.neighborhood} - ${a.city}/${a.state}`
  })

  const businessHours = computed(() => settings.value.business_hours || 'Segunda a Sexta: 9h às 18h')
  
  const socialLinks = computed(() => ({
    facebook: settings.value.social_facebook || '',
    instagram: settings.value.social_instagram || '',
    linkedin: settings.value.social_linkedin || '',
    youtube: settings.value.social_youtube || ''
  }))

  const aboutText = computed(() => settings.value.about_text || '')
  const footerText = computed(() => settings.value.footer_text || 'Imobilly - Seu portal imobiliário de confiança')
  const googleMapsUrl = computed(() => settings.value.google_maps_url || 'https://maps.google.com')
  const primaryColor = computed(() => settings.value.primary_color || '#1A73E8')

  // Fetch all settings from Supabase
  async function fetchSettings() {
    loading.value = true
    error.value = null
    try {
      const { data, error: fetchError } = await supabase
        .from('site_settings')
        .select('key, value, type')

      if (fetchError) throw fetchError
      
      // Convert array to object
      const settingsObj = {}
      data.forEach(item => {
        settingsObj[item.key] = item.value
      })
      settings.value = settingsObj
    } catch (err) {
      error.value = err.message
      console.error('Error fetching settings:', err)
    } finally {
      loading.value = false
    }
  }

  // Get single setting
  function getSetting(key, defaultValue = '') {
    return settings.value[key] || defaultValue
  }

  // Update single setting
  async function updateSetting(key, value) {
    try {
      const { error: updateError } = await supabase
        .from('site_settings')
        .update({ value })
        .eq('key', key)

      if (updateError) throw updateError
      
      settings.value[key] = value
      return true
    } catch (err) {
      console.error('Error updating setting:', err)
      return false
    }
  }

  // Update multiple settings
  async function updateSettings(updates) {
    loading.value = true
    try {
      for (const [key, value] of Object.entries(updates)) {
        await updateSetting(key, value)
      }
      return true
    } catch (err) {
      error.value = err.message
      console.error('Error updating settings:', err)
      return false
    } finally {
      loading.value = false
    }
  }

  // Upload logo
  async function uploadLogo(file, type = 'site_logo') {
    try {
      const fileName = `logo/${Date.now()}-${file.name}`
      const url = await uploadFile('site', fileName, file)
      
      if (url) {
        await updateSetting(type, url)
      }
      
      return url
    } catch (err) {
      console.error('Error uploading logo:', err)
      return null
    }
  }

  // Get all settings as array (for admin panel)
  async function getAllSettingsForAdmin() {
    try {
      const { data, error: fetchError } = await supabase
        .from('site_settings')
        .select('*')
        .order('key')

      if (fetchError) throw fetchError
      return data
    } catch (err) {
      console.error('Error fetching settings for admin:', err)
      return []
    }
  }

  return {
    // State
    settings,
    loading,
    error,
    // Getters
    siteName,
    siteLogo,
    siteLogoWhite,
    contactPhone,
    contactWhatsapp,
    contactEmail,
    address,
    fullAddress,
    businessHours,
    socialLinks,
    aboutText,
    footerText,
    googleMapsUrl,
    primaryColor,
    // Actions
    fetchSettings,
    getSetting,
    updateSetting,
    updateSettings,
    uploadLogo,
    getAllSettingsForAdmin
  }
})
