import { ref } from 'vue'

const toasts = ref([])
let toastId = 0

export function useToast() {
  function addToast({ message, type = 'info', duration = 4000 }) {
    const id = ++toastId
    
    const toast = {
      id,
      message,
      type,
      visible: true
    }
    
    toasts.value.push(toast)
    
    // Auto remove after duration
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id)
      }, duration)
    }
    
    return id
  }
  
  function removeToast(id) {
    const index = toasts.value.findIndex(t => t.id === id)
    if (index !== -1) {
      toasts.value[index].visible = false
      setTimeout(() => {
        toasts.value = toasts.value.filter(t => t.id !== id)
      }, 300)
    }
  }
  
  function success(message, duration = 4000) {
    return addToast({ message, type: 'success', duration })
  }
  
  function error(message, duration = 5000) {
    return addToast({ message, type: 'error', duration })
  }
  
  function warning(message, duration = 4000) {
    return addToast({ message, type: 'warning', duration })
  }
  
  function info(message, duration = 4000) {
    return addToast({ message, type: 'info', duration })
  }
  
  function clearAll() {
    toasts.value = []
  }
  
  return {
    toasts,
    addToast,
    removeToast,
    success,
    error,
    warning,
    info,
    clearAll
  }
}
