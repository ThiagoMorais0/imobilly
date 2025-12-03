<script setup>
import { computed } from 'vue'
import Modal from './Modal.vue'
import { useShare } from '@/composables/useShare'
import { 
  Facebook, 
  Twitter,
  Linkedin,
  MessageCircle,
  Send,
  Mail,
  Link,
  X
} from 'lucide-vue-next'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: ''
  },
  url: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

const share = useShare()

const shareUrl = computed(() => {
  if (!props.url) return typeof window !== 'undefined' ? window.location.href : ''
  // If URL is relative, make it absolute
  if (props.url.startsWith('/')) {
    return typeof window !== 'undefined' ? `${window.location.origin}${props.url}` : props.url
  }
  return props.url
})

const shareOptions = [
  {
    name: 'WhatsApp',
    icon: MessageCircle,
    color: 'bg-green-500 hover:bg-green-600',
    action: () => share.shareOnWhatsApp(shareUrl.value, props.title)
  },
  {
    name: 'Facebook',
    icon: Facebook,
    color: 'bg-blue-600 hover:bg-blue-700',
    action: () => share.shareOnFacebook(shareUrl.value, props.title)
  },
  {
    name: 'Twitter',
    icon: Twitter,
    color: 'bg-sky-500 hover:bg-sky-600',
    action: () => share.shareOnTwitter(shareUrl.value, props.title)
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    color: 'bg-blue-700 hover:bg-blue-800',
    action: () => share.shareOnLinkedIn(shareUrl.value, props.title)
  },
  {
    name: 'Telegram',
    icon: Send,
    color: 'bg-sky-600 hover:bg-sky-700',
    action: () => share.shareOnTelegram(shareUrl.value, props.title)
  },
  {
    name: 'Email',
    icon: Mail,
    color: 'bg-gray-600 hover:bg-gray-700',
    action: () => share.shareByEmail(shareUrl.value, props.title)
  }
]

const copyLink = () => {
  share.copyToClipboard(shareUrl.value)
}

const close = () => {
  emit('update:modelValue', false)
}
</script>

<template>
  <Modal
    :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)"
    title="Compartilhar"
    size="sm"
  >
    <div class="space-y-6">
      <!-- Share buttons grid -->
      <div class="grid grid-cols-3 gap-4">
        <button
          v-for="option in shareOptions"
          :key="option.name"
          @click="option.action"
          :class="[
            option.color,
            'flex flex-col items-center justify-center gap-2 p-4 rounded-xl text-white transition-all duration-200 hover:-translate-y-1'
          ]"
        >
          <component :is="option.icon" class="w-6 h-6" />
          <span class="text-xs font-medium">{{ option.name }}</span>
        </button>
      </div>

      <!-- Copy link -->
      <div class="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
        <Link class="w-5 h-5 text-gray-400 flex-shrink-0" />
        <input
          type="text"
          :value="shareUrl"
          readonly
          class="flex-1 bg-transparent text-sm text-gray-600 outline-none truncate"
        />
        <button
          @click="copyLink"
          class="px-4 py-2 bg-primary-500 text-white text-sm font-medium rounded-lg hover:bg-primary-600 transition-colors flex-shrink-0"
        >
          Copiar
        </button>
      </div>
    </div>
  </Modal>
</template>
