<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'
import { Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const toast = useToast()

const form = ref({
  email: '',
  password: ''
})

const showPassword = ref(false)
const loading = ref(false)

const handleSubmit = async () => {
  if (!form.value.email || !form.value.password) {
    toast.error('Preencha todos os campos')
    return
  }

  loading.value = true

  const result = await authStore.login(form.value.email, form.value.password)

  loading.value = false

  if (result.success) {
    toast.success('Login realizado com sucesso!')
    const redirect = route.query.redirect || '/admin'
    router.push(redirect)
  } else {
    toast.error(result.error || 'Erro ao fazer login')
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center p-4">
    <!-- Background Pattern -->
    <div class="absolute inset-0 bg-pattern-dots opacity-50"></div>
    
    <!-- Decorative Elements -->
    <div class="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-br from-primary-500/10 to-transparent"></div>
    <div class="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-primary-500/10 to-transparent"></div>

    <div class="w-full max-w-md relative z-10">
      <!-- Logo -->
      <div class="text-center mb-8">
        <RouterLink to="/" class="inline-flex items-center gap-2">
          <div class="w-12 h-12 bg-gradient-blue rounded-xl flex items-center justify-center shadow-blue">
            <span class="text-white font-bold text-2xl">I</span>
          </div>
          <span class="font-display font-bold text-3xl text-gray-800">
            Imo<span class="text-primary-500">billy</span>
          </span>
        </RouterLink>
        <p class="text-gray-500 mt-2">Painel Administrativo</p>
      </div>

      <!-- Login Card -->
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <h1 class="text-2xl font-display font-bold text-gray-800 text-center mb-8">
          Acesse sua conta
        </h1>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- Email -->
          <div>
            <label class="label">E-mail</label>
            <div class="relative">
              <Mail class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                v-model="form.email"
                type="email"
                class="input pl-12"
                placeholder="seu@email.com"
                required
              />
            </div>
          </div>

          <!-- Password -->
          <div>
            <label class="label">Senha</label>
            <div class="relative">
              <Lock class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                class="input pl-12 pr-12"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <EyeOff v-if="showPassword" class="w-5 h-5" />
                <Eye v-else class="w-5 h-5" />
              </button>
            </div>
          </div>

          <!-- Remember & Forgot -->
          <div class="flex items-center justify-between text-sm">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" class="rounded border-gray-300 text-primary-500 focus:ring-primary-500" />
              <span class="text-gray-600">Lembrar de mim</span>
            </label>
            <a href="#" class="text-primary-500 hover:underline">Esqueceu a senha?</a>
          </div>

          <!-- Submit -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full btn btn-primary gap-2"
          >
            <span v-if="loading" class="flex items-center gap-2">
              <div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Entrando...
            </span>
            <template v-else>
              <LogIn class="w-5 h-5" />
              Entrar
            </template>
          </button>
        </form>

        <!-- Demo Credentials -->
        <div class="mt-6 p-4 bg-primary-50 rounded-xl">
          <p class="text-sm text-primary-700 font-medium mb-2">Credenciais de demonstração:</p>
          <p class="text-sm text-primary-600">E-mail: admin@imobilly.com</p>
          <p class="text-sm text-primary-600">Senha: admin123</p>
        </div>
      </div>

      <!-- Back to site -->
      <p class="text-center mt-6 text-gray-500">
        <RouterLink to="/" class="text-primary-500 hover:underline">
          ← Voltar ao site
        </RouterLink>
      </p>
    </div>
  </div>
</template>
