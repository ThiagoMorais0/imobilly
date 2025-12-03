import { useToast } from './useToast'

export function useShare() {
  const toast = useToast()

  function shareOnFacebook(url, title) {
    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(title)}`
    openShareWindow(shareUrl, 'Facebook')
  }

  function shareOnTwitter(url, title) {
    const shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`
    openShareWindow(shareUrl, 'Twitter')
  }

  function shareOnWhatsApp(url, title) {
    const text = `${title} - ${url}`
    const shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`
    openShareWindow(shareUrl, 'WhatsApp')
  }

  function shareOnLinkedIn(url, title) {
    const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    openShareWindow(shareUrl, 'LinkedIn')
  }

  function shareOnTelegram(url, title) {
    const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`
    openShareWindow(shareUrl, 'Telegram')
  }

  function shareByEmail(url, title, body = '') {
    const subject = encodeURIComponent(title)
    const emailBody = encodeURIComponent(body || `Confira este imóvel: ${url}`)
    window.location.href = `mailto:?subject=${subject}&body=${emailBody}`
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => {
          toast.success('Link copiado para a área de transferência!')
        })
        .catch(() => {
          fallbackCopy(text)
        })
    } else {
      fallbackCopy(text)
    }
  }

  function fallbackCopy(text) {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.style.position = 'fixed'
    textarea.style.left = '-9999px'
    document.body.appendChild(textarea)
    textarea.select()
    
    try {
      document.execCommand('copy')
      toast.success('Link copiado para a área de transferência!')
    } catch (err) {
      toast.error('Não foi possível copiar o link')
    }
    
    document.body.removeChild(textarea)
  }

  function openShareWindow(url, platform) {
    const width = 600
    const height = 400
    const left = (window.innerWidth - width) / 2
    const top = (window.innerHeight - height) / 2
    
    window.open(
      url,
      `Compartilhar no ${platform}`,
      `width=${width},height=${height},left=${left},top=${top},menubar=no,toolbar=no,resizable=yes,scrollbars=yes`
    )
  }

  async function nativeShare(data) {
    if (navigator.share) {
      try {
        await navigator.share(data)
        return true
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Share failed:', err)
        }
        return false
      }
    }
    return false
  }

  function canNativeShare() {
    return !!navigator.share
  }

  function openWhatsAppChat(phone, message = '') {
    const cleanPhone = phone.replace(/\D/g, '')
    const url = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  return {
    shareOnFacebook,
    shareOnTwitter,
    shareOnWhatsApp,
    shareOnLinkedIn,
    shareOnTelegram,
    shareByEmail,
    copyToClipboard,
    nativeShare,
    canNativeShare,
    openWhatsAppChat
  }
}
