import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase } from '@/lib/supabase'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref(null)
  const profile = ref(null)
  const session = ref(null)
  const loading = ref(true)
  const error = ref(null)

  // Getters
  const isAuthenticated = computed(() => !!session.value)
  const isAdmin = computed(() => profile.value?.role === 'admin')
  const userName = computed(() => profile.value?.name || user.value?.email?.split('@')[0] || '')
  const userEmail = computed(() => user.value?.email || '')
  const userAvatar = computed(() => profile.value?.avatar_url || `https://ui-avatars.com/api/?name=${userName.value}&background=1A73E8&color=fff`)

  // Initialize auth state
  async function initialize() {
    loading.value = true
    try {
      // Get current session
      const { data: { session: currentSession } } = await supabase.auth.getSession()
      
      if (currentSession) {
        session.value = currentSession
        user.value = currentSession.user
        await fetchProfile()
      }

      // Listen for auth changes
      supabase.auth.onAuthStateChange(async (event, newSession) => {
        session.value = newSession
        user.value = newSession?.user || null
        
        if (newSession) {
          await fetchProfile()
        } else {
          profile.value = null
        }
      })
    } catch (err) {
      console.error('Auth initialization error:', err)
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  // Fetch user profile
  async function fetchProfile() {
    if (!user.value) return null

    try {
      const { data, error: fetchError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.value.id)
        .single()

      if (fetchError) throw fetchError
      profile.value = data
      return data
    } catch (err) {
      console.error('Error fetching profile:', err)
      return null
    }
  }

  // Login with email and password
  async function login(email, password) {
    loading.value = true
    error.value = null

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (authError) throw authError

      session.value = data.session
      user.value = data.user
      await fetchProfile()

      // Check if user is admin
      if (profile.value?.role !== 'admin') {
        await logout()
        throw new Error('Acesso não autorizado. Apenas administradores podem acessar.')
      }

      return { success: true }
    } catch (err) {
      error.value = err.message
      return { success: false, error: err.message }
    } finally {
      loading.value = false
    }
  }

  // Logout
  async function logout() {
    loading.value = true
    error.value = null

    try {
      const { error: signOutError } = await supabase.auth.signOut()
      if (signOutError) throw signOutError

      user.value = null
      profile.value = null
      session.value = null

      return { success: true }
    } catch (err) {
      error.value = err.message
      return { success: false, error: err.message }
    } finally {
      loading.value = false
    }
  }

  // Update profile
  async function updateProfile(updates) {
    if (!user.value) return { success: false, error: 'Não autenticado' }

    try {
      const { data, error: updateError } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.value.id)
        .select()
        .single()

      if (updateError) throw updateError
      profile.value = data
      return { success: true, data }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  // Check auth status
  async function checkAuth() {
    const { data: { session: currentSession } } = await supabase.auth.getSession()
    return !!currentSession
  }

  return {
    // State
    user,
    profile,
    session,
    loading,
    error,
    // Getters
    isAuthenticated,
    isAdmin,
    userName,
    userEmail,
    userAvatar,
    // Actions
    initialize,
    fetchProfile,
    login,
    logout,
    updateProfile,
    checkAuth
  }
})
