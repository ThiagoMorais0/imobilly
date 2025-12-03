<script setup>
import { ref } from 'vue'
import { MessageCircle, X } from 'lucide-vue-next'

const isOpen = ref(false)
const phoneNumber = '5511999999999'

const toggleChat = () => {
  isOpen.value = !isOpen.value
}

const openWhatsApp = () => {
  const message = encodeURIComponent('Olá! Gostaria de mais informações sobre os imóveis.')
  window.open(`https://api.whatsapp.com/send?phone=${phoneNumber}&text=${message}`, '_blank')
}
</script>

<template>
  <div class="fixed bottom-6 right-6 z-40">
    <!-- Chat Popup -->
    <Transition name="popup">
      <div
        v-if="isOpen"
        class="absolute bottom-16 right-0 w-72 bg-white rounded-2xl shadow-xl overflow-hidden mb-4"
      >
        <!-- Header -->
        <div class="bg-gradient-to-r from-green-500 to-green-600 p-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <MessageCircle class="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 class="text-white font-semibold">Imobilly</h4>
              <p class="text-green-100 text-sm">Online agora</p>
            </div>
          </div>
        </div>

        <!-- Body -->
        <div class="p-4">
          <div class="bg-gray-100 rounded-xl p-3 mb-4">
            <p class="text-gray-700 text-sm">
              Olá! 👋 Como posso ajudá-lo hoje? Estou aqui para tirar suas dúvidas sobre nossos imóveis.
            </p>
          </div>

          <button
            @click="openWhatsApp"
            class="w-full py-3 px-4 bg-green-500 hover:bg-green-600 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle class="w-5 h-5" />
            Iniciar conversa
          </button>
        </div>
      </div>
    </Transition>

    <!-- Float Button -->
    <button
      @click="toggleChat"
      :class="[
        'w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110',
        isOpen ? 'bg-gray-600' : 'bg-green-500 hover:bg-green-600 animate-bounce-soft'
      ]"
    >
      <Transition name="icon" mode="out-in">
        <X v-if="isOpen" class="w-6 h-6 text-white" />
        <MessageCircle v-else class="w-6 h-6 text-white" />
      </Transition>
    </button>

    <!-- Pulse Effect -->
    <div
      v-if="!isOpen"
      class="absolute inset-0 w-14 h-14 rounded-full bg-green-500 animate-ping opacity-25"
    ></div>
  </div>
</template>

<style scoped>
.popup-enter-active,
.popup-leave-active {
  transition: all 0.3s ease;
}

.popup-enter-from,
.popup-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

.icon-enter-active,
.icon-leave-active {
  transition: all 0.2s ease;
}

.icon-enter-from,
.icon-leave-to {
  opacity: 0;
  transform: rotate(90deg) scale(0.5);
}

@keyframes bounce-soft {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

.animate-bounce-soft {
  animation: bounce-soft 2s infinite;
}
</style>
