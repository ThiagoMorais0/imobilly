// Formatting utilities
export function useFormat() {
  // Format currency (BRL)
  function formatCurrency(value, showSymbol = true) {
    if (value === null || value === undefined) return '-'
    
    const formatted = new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)

    return showSymbol ? formatted : formatted.replace('R$', '').trim()
  }

  // Format price for display (with K, M suffix)
  function formatPriceShort(value) {
    if (value === null || value === undefined) return '-'
    
    if (value >= 1000000) {
      return `R$ ${(value / 1000000).toFixed(1)}M`
    } else if (value >= 1000) {
      return `R$ ${(value / 1000).toFixed(0)}K`
    }
    return formatCurrency(value)
  }

  // Format area (m²)
  function formatArea(value) {
    if (value === null || value === undefined) return '-'
    return `${value}m²`
  }

  // Format phone number
  function formatPhone(phone) {
    if (!phone) return '-'
    
    // Remove non-numeric characters
    const cleaned = phone.replace(/\D/g, '')
    
    // Format based on length
    if (cleaned.length === 11) {
      return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`
    } else if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)}-${cleaned.slice(6)}`
    }
    
    return phone
  }

  // Format CEP
  function formatCEP(cep) {
    if (!cep) return '-'
    
    const cleaned = cep.replace(/\D/g, '')
    
    if (cleaned.length === 8) {
      return `${cleaned.slice(0, 5)}-${cleaned.slice(5)}`
    }
    
    return cep
  }

  // Format date
  function formatDate(dateString, options = {}) {
    if (!dateString) return '-'
    
    const date = new Date(dateString)
    
    const defaultOptions = {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      ...options
    }
    
    return new Intl.DateTimeFormat('pt-BR', defaultOptions).format(date)
  }

  // Format date with time
  function formatDateTime(dateString) {
    if (!dateString) return '-'
    
    const date = new Date(dateString)
    
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  // Format relative time
  function formatRelativeTime(dateString) {
    if (!dateString) return '-'
    
    const date = new Date(dateString)
    const now = new Date()
    const diffInSeconds = Math.floor((now - date) / 1000)
    
    if (diffInSeconds < 60) return 'Agora mesmo'
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} min atrás`
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} horas atrás`
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} dias atrás`
    
    return formatDate(dateString)
  }

  // Format number with thousands separator
  function formatNumber(value) {
    if (value === null || value === undefined) return '-'
    return new Intl.NumberFormat('pt-BR').format(value)
  }

  // Format address
  function formatAddress(address) {
    if (!address) return '-'
    
    const parts = []
    
    if (address.street) parts.push(address.street)
    if (address.number) parts.push(address.number)
    if (address.complement) parts.push(address.complement)
    
    const line1 = parts.join(', ')
    
    const line2Parts = []
    if (address.neighborhood) line2Parts.push(address.neighborhood)
    if (address.city) line2Parts.push(address.city)
    if (address.state) line2Parts.push(address.state)
    
    const line2 = line2Parts.join(' - ')
    
    return { line1, line2, full: `${line1}, ${line2}` }
  }

  // Format property purpose label
  function formatPurpose(purpose) {
    const labels = {
      venda: 'Venda',
      aluguel: 'Aluguel'
    }
    return labels[purpose] || purpose
  }

  // Format property type label
  function formatType(type) {
    const labels = {
      apartamento: 'Apartamento',
      casa: 'Casa',
      cobertura: 'Cobertura',
      terreno: 'Terreno',
      comercial: 'Comercial',
      rural: 'Rural'
    }
    return labels[type] || type
  }

  // Format property status label
  function formatStatus(status) {
    const labels = {
      ativo: 'Ativo',
      vendido: 'Vendido',
      alugado: 'Alugado',
      inativo: 'Inativo'
    }
    return labels[status] || status
  }

  return {
    formatCurrency,
    formatPriceShort,
    formatArea,
    formatPhone,
    formatCEP,
    formatDate,
    formatDateTime,
    formatRelativeTime,
    formatNumber,
    formatAddress,
    formatPurpose,
    formatType,
    formatStatus
  }
}
