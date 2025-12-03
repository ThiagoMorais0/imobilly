import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase, uploadFile, deleteFile, getStorageUrl } from '@/lib/supabase'
import { propertyTypes, propertyPurposes, propertyStatuses, amenitiesList } from '@/data/mockData'

export const usePropertiesStore = defineStore('properties', () => {
  // State
  const properties = ref([])
  const loading = ref(false)
  const error = ref(null)
  const filters = ref({
    search: '',
    type: '',
    purpose: '',
    minPrice: null,
    maxPrice: null,
    minArea: null,
    maxArea: null,
    bedrooms: null,
    bathrooms: null,
    parkingSpots: null,
    amenities: [],
    city: '',
    neighborhood: ''
  })
  const sortBy = ref('newest')
  const currentPage = ref(1)
  const itemsPerPage = ref(9)

  // Getters
  const types = computed(() => propertyTypes)
  const purposes = computed(() => propertyPurposes)
  const statuses = computed(() => propertyStatuses)
  const amenities = computed(() => amenitiesList)

  const filteredProperties = computed(() => {
    let result = [...properties.value]

    // Filter by status (only active for public)
    result = result.filter(p => p.status === 'ativo')

    // Search filter
    if (filters.value.search) {
      const searchLower = filters.value.search.toLowerCase()
      result = result.filter(p =>
        p.title.toLowerCase().includes(searchLower) ||
        p.address.neighborhood.toLowerCase().includes(searchLower) ||
        p.address.city.toLowerCase().includes(searchLower)
      )
    }

    // Type filter
    if (filters.value.type) {
      result = result.filter(p => p.type === filters.value.type)
    }

    // Purpose filter
    if (filters.value.purpose) {
      result = result.filter(p => p.purpose === filters.value.purpose)
    }

    // Price filter
    if (filters.value.minPrice) {
      result = result.filter(p => p.price >= filters.value.minPrice)
    }
    if (filters.value.maxPrice) {
      result = result.filter(p => p.price <= filters.value.maxPrice)
    }

    // Area filter
    if (filters.value.minArea) {
      result = result.filter(p => p.area >= filters.value.minArea)
    }
    if (filters.value.maxArea) {
      result = result.filter(p => p.area <= filters.value.maxArea)
    }

    // Bedrooms filter
    if (filters.value.bedrooms) {
      result = result.filter(p => p.bedrooms >= filters.value.bedrooms)
    }

    // Bathrooms filter
    if (filters.value.bathrooms) {
      result = result.filter(p => p.bathrooms >= filters.value.bathrooms)
    }

    // Parking spots filter
    if (filters.value.parkingSpots) {
      result = result.filter(p => p.parkingSpots >= filters.value.parkingSpots)
    }

    // Amenities filter
    if (filters.value.amenities.length > 0) {
      result = result.filter(p =>
        filters.value.amenities.every(a => p.amenities.includes(a))
      )
    }

    // City filter
    if (filters.value.city) {
      result = result.filter(p =>
        p.address.city.toLowerCase().includes(filters.value.city.toLowerCase())
      )
    }

    // Neighborhood filter
    if (filters.value.neighborhood) {
      result = result.filter(p =>
        p.address.neighborhood.toLowerCase().includes(filters.value.neighborhood.toLowerCase())
      )
    }

    // Sorting
    switch (sortBy.value) {
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        break
      case 'oldest':
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
        break
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'area-asc':
        result.sort((a, b) => a.area - b.area)
        break
      case 'area-desc':
        result.sort((a, b) => b.area - a.area)
        break
    }

    return result
  })

  const paginatedProperties = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage.value
    const end = start + itemsPerPage.value
    return filteredProperties.value.slice(start, end)
  })

  const totalPages = computed(() => {
    return Math.ceil(filteredProperties.value.length / itemsPerPage.value)
  })

  const featuredProperties = computed(() => {
    return properties.value.filter(p => p.featured && p.status === 'ativo').slice(0, 6)
  })

  const allProperties = computed(() => properties.value)

  // Actions
  function setFilters(newFilters) {
    filters.value = { ...filters.value, ...newFilters }
    currentPage.value = 1
  }

  function resetFilters() {
    filters.value = {
      search: '',
      type: '',
      purpose: '',
      minPrice: null,
      maxPrice: null,
      minArea: null,
      maxArea: null,
      bedrooms: null,
      bathrooms: null,
      parkingSpots: null,
      amenities: [],
      city: '',
      neighborhood: ''
    }
    currentPage.value = 1
  }

  function setSortBy(sort) {
    sortBy.value = sort
  }

  function setPage(page) {
    currentPage.value = page
  }

  function getPropertyById(id) {
    return properties.value.find(p => p.id === id)
  }

  function getPropertyBySlug(slug) {
    return properties.value.find(p => p.slug === slug)
  }

  function getRelatedProperties(property, limit = 4) {
    return properties.value
      .filter(p => 
        p.id !== property.id && 
        p.status === 'ativo' &&
        (p.type === property.type || p.purpose === property.purpose)
      )
      .slice(0, limit)
  }

  // Fetch all properties from Supabase
  async function fetchProperties() {
    loading.value = true
    error.value = null
    try {
      const { data, error: fetchError } = await supabase
        .from('properties')
        .select(`
          *,
          realtor:realtors(id, name, phone, whatsapp, avatar_url)
        `)
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError
      
      // Transform data to match expected format
      properties.value = data.map(p => ({
        ...p,
        id: p.id,
        condoFee: p.condo_fee,
        parkingSpots: p.parking_spots,
        address: {
          street: p.address_street,
          number: p.address_number,
          complement: p.address_complement,
          neighborhood: p.address_neighborhood,
          city: p.address_city,
          state: p.address_state,
          zipCode: p.address_zipcode,
          latitude: p.latitude,
          longitude: p.longitude
        },
        realtorId: p.realtor_id,
        createdAt: p.created_at,
        updatedAt: p.updated_at
      }))
    } catch (err) {
      error.value = err.message
      console.error('Error fetching properties:', err)
    } finally {
      loading.value = false
    }
  }

  // Gerar slug a partir do título
  function generateSlug(title) {
    const baseSlug = title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove acentos
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
    return `${baseSlug}-${Date.now()}`
  }

  // Add property to Supabase
  async function addProperty(property) {
    loading.value = true
    error.value = null
    
    try {
      const insertData = {
        title: property.title,
        slug: generateSlug(property.title),
        type: property.type,
        purpose: property.purpose,
        status: property.status || 'ativo',
        price: property.price,
        condo_fee: property.condoFee || null,
        iptu: property.iptu || null,
        area: property.area || 1,
        bedrooms: property.bedrooms || 0,
        suites: property.suites || 0,
        bathrooms: property.bathrooms || 0,
        parking_spots: property.parkingSpots || 0,
        description: property.description || '',
        address_street: property.address?.street || '',
        address_number: property.address?.number || '',
        address_complement: property.address?.complement || '',
        address_neighborhood: property.address?.neighborhood || '',
        address_city: property.address?.city,
        address_state: property.address?.state,
        address_zipcode: property.address?.zipCode || '',
        latitude: property.address?.latitude || null,
        longitude: property.address?.longitude || null,
        realtor_id: property.realtorId || null,
        amenities: property.amenities || [],
        images: property.images || [],
        featured: property.featured || false
      }

      console.log('Inserindo no Supabase:', insertData)

      const { data, error: insertError } = await supabase
        .from('properties')
        .insert(insertData)
        .select()
        .single()

      if (insertError) {
        console.error('Erro Supabase:', insertError)
        throw insertError
      }
      
      console.log('Imóvel inserido:', data)
      await fetchProperties()
      return data
    } catch (err) {
      error.value = err.message || 'Erro ao inserir imóvel'
      console.error('Error adding property:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  // Update property in Supabase
  async function updateProperty(id, updates) {
    loading.value = true
    try {
      const updateData = {}
      
      if (updates.title !== undefined) updateData.title = updates.title
      if (updates.type !== undefined) updateData.type = updates.type
      if (updates.purpose !== undefined) updateData.purpose = updates.purpose
      if (updates.status !== undefined) updateData.status = updates.status
      if (updates.price !== undefined) updateData.price = updates.price
      if (updates.condoFee !== undefined) updateData.condo_fee = updates.condoFee
      if (updates.iptu !== undefined) updateData.iptu = updates.iptu
      if (updates.area !== undefined) updateData.area = updates.area
      if (updates.bedrooms !== undefined) updateData.bedrooms = updates.bedrooms
      if (updates.suites !== undefined) updateData.suites = updates.suites
      if (updates.bathrooms !== undefined) updateData.bathrooms = updates.bathrooms
      if (updates.parkingSpots !== undefined) updateData.parking_spots = updates.parkingSpots
      if (updates.description !== undefined) updateData.description = updates.description
      if (updates.amenities !== undefined) updateData.amenities = updates.amenities
      if (updates.images !== undefined) updateData.images = updates.images
      if (updates.featured !== undefined) updateData.featured = updates.featured
      if (updates.realtorId !== undefined) updateData.realtor_id = updates.realtorId
      
      if (updates.address) {
        updateData.address_street = updates.address.street
        updateData.address_number = updates.address.number
        updateData.address_complement = updates.address.complement
        updateData.address_neighborhood = updates.address.neighborhood
        updateData.address_city = updates.address.city
        updateData.address_state = updates.address.state
        updateData.address_zipcode = updates.address.zipCode
        updateData.latitude = updates.address.latitude
        updateData.longitude = updates.address.longitude
      }

      const { data, error: updateError } = await supabase
        .from('properties')
        .update(updateData)
        .eq('id', id)
        .select()
        .single()

      if (updateError) throw updateError
      
      await fetchProperties()
      return data
    } catch (err) {
      error.value = err.message
      console.error('Error updating property:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  // Delete property from Supabase
  async function deleteProperty(id) {
    loading.value = true
    try {
      const { error: deleteError } = await supabase
        .from('properties')
        .delete()
        .eq('id', id)

      if (deleteError) throw deleteError
      
      await fetchProperties()
      return true
    } catch (err) {
      error.value = err.message
      console.error('Error deleting property:', err)
      return false
    } finally {
      loading.value = false
    }
  }

  // Toggle featured status
  async function toggleFeatured(id) {
    const property = properties.value.find(p => p.id === id)
    if (property) {
      return await updateProperty(id, { featured: !property.featured })
    }
    return null
  }

  // Update property status
  async function updateStatus(id, status) {
    return await updateProperty(id, { status })
  }

  // Upload property image
  async function uploadPropertyImage(propertyId, file) {
    try {
      const fileName = `${propertyId}-${Date.now()}.${file.name.split('.').pop()}`
      
      // Timeout de 30 segundos
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Upload timeout - verifique se o bucket "properties" existe no Supabase')), 30000)
      )
      
      const uploadPromise = uploadFile('properties', fileName, file)
      const url = await Promise.race([uploadPromise, timeoutPromise])
      
      return url
    } catch (err) {
      console.error('Error uploading image:', err)
      error.value = err.message
      return null
    }
  }

  // Increment views
  async function incrementViews(id) {
    try {
      const { error } = await supabase.rpc('increment_property_views', { property_id: id })
      if (error) console.error('Error incrementing views:', error)
    } catch (err) {
      console.error('Error incrementing views:', err)
    }
  }

  return {
    // State
    properties,
    loading,
    error,
    filters,
    sortBy,
    currentPage,
    itemsPerPage,
    // Getters
    types,
    purposes,
    statuses,
    amenities,
    filteredProperties,
    paginatedProperties,
    totalPages,
    featuredProperties,
    allProperties,
    // Actions
    setFilters,
    resetFilters,
    setSortBy,
    setPage,
    getPropertyById,
    getPropertyBySlug,
    getRelatedProperties,
    addProperty,
    updateProperty,
    deleteProperty,
    toggleFeatured,
    updateStatus,
    fetchProperties,
    uploadPropertyImage,
    incrementViews
  }
})
