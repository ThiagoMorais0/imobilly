import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase, uploadFile } from '@/lib/supabase'

export const useBlogStore = defineStore('blog', () => {
  // State
  const posts = ref([])
  const loading = ref(false)
  const error = ref(null)
  const currentPage = ref(1)
  const itemsPerPage = ref(6)
  const categoryFilter = ref('')

  // Getters
  const categories = computed(() => {
    const cats = [...new Set(posts.value.map(p => p.category))]
    return cats.map(c => ({ id: c.toLowerCase(), label: c }))
  })

  const publishedPosts = computed(() => {
    return posts.value.filter(p => p.published)
  })

  const filteredPosts = computed(() => {
    let result = publishedPosts.value

    if (categoryFilter.value) {
      result = result.filter(p => p.category.toLowerCase() === categoryFilter.value.toLowerCase())
    }

    return result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  })

  const paginatedPosts = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage.value
    const end = start + itemsPerPage.value
    return filteredPosts.value.slice(start, end)
  })

  const totalPages = computed(() => {
    return Math.ceil(filteredPosts.value.length / itemsPerPage.value)
  })

  const recentPosts = computed(() => {
    return publishedPosts.value.slice(0, 3)
  })

  const allPosts = computed(() => posts.value)

  // Actions
  function setCategory(category) {
    categoryFilter.value = category
    currentPage.value = 1
  }

  function setPage(page) {
    currentPage.value = page
  }

  function getPostById(id) {
    return posts.value.find(p => p.id === id)
  }

  function getPostBySlug(slug) {
    return posts.value.find(p => p.slug === slug)
  }

  function getRelatedPosts(post, limit = 3) {
    return posts.value
      .filter(p => 
        p.id !== post.id && 
        p.published &&
        (p.category === post.category || p.tags.some(t => post.tags.includes(t)))
      )
      .slice(0, limit)
  }

  // Fetch all posts from Supabase
  async function fetchPosts() {
    loading.value = true
    error.value = null
    try {
      const { data, error: fetchError } = await supabase
        .from('blog_posts')
        .select('*')
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError
      
      posts.value = data.map(p => ({
        ...p,
        coverImage: p.cover_image,
        authorId: p.author_id,
        createdAt: p.created_at,
        updatedAt: p.updated_at,
        publishedAt: p.published_at
      }))
    } catch (err) {
      error.value = err.message
      console.error('Error fetching posts:', err)
    } finally {
      loading.value = false
    }
  }

  // Add post to Supabase
  async function addPost(post) {
    loading.value = true
    try {
      const { data, error: insertError } = await supabase
        .from('blog_posts')
        .insert({
          title: post.title,
          excerpt: post.excerpt,
          content: post.content,
          cover_image: post.coverImage || null,
          author: post.author || 'Imobilly',
          category: post.category,
          tags: post.tags || [],
          published: post.published || false,
          published_at: post.published ? new Date().toISOString() : null
        })
        .select()
        .single()

      if (insertError) throw insertError
      
      await fetchPosts()
      return data
    } catch (err) {
      error.value = err.message
      console.error('Error adding post:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  // Update post in Supabase
  async function updatePost(id, updates) {
    loading.value = true
    try {
      const updateData = {}
      
      if (updates.title !== undefined) updateData.title = updates.title
      if (updates.excerpt !== undefined) updateData.excerpt = updates.excerpt
      if (updates.content !== undefined) updateData.content = updates.content
      if (updates.coverImage !== undefined) updateData.cover_image = updates.coverImage
      if (updates.author !== undefined) updateData.author = updates.author
      if (updates.category !== undefined) updateData.category = updates.category
      if (updates.tags !== undefined) updateData.tags = updates.tags
      if (updates.published !== undefined) {
        updateData.published = updates.published
        if (updates.published) {
          updateData.published_at = new Date().toISOString()
        }
      }

      const { data, error: updateError } = await supabase
        .from('blog_posts')
        .update(updateData)
        .eq('id', id)
        .select()
        .single()

      if (updateError) throw updateError
      
      await fetchPosts()
      return data
    } catch (err) {
      error.value = err.message
      console.error('Error updating post:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  // Delete post from Supabase
  async function deletePost(id) {
    loading.value = true
    try {
      const { error: deleteError } = await supabase
        .from('blog_posts')
        .delete()
        .eq('id', id)

      if (deleteError) throw deleteError
      
      posts.value = posts.value.filter(p => p.id !== id)
      return true
    } catch (err) {
      error.value = err.message
      console.error('Error deleting post:', err)
      return false
    } finally {
      loading.value = false
    }
  }

  // Toggle published status
  async function togglePublished(id) {
    const post = posts.value.find(p => p.id === id)
    if (post) {
      return await updatePost(id, { published: !post.published })
    }
    return null
  }

  // Upload cover image
  async function uploadCoverImage(postId, file) {
    try {
      const fileName = `${postId}-${Date.now()}.${file.name.split('.').pop()}`
      
      // Timeout de 30 segundos
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Upload timeout - verifique se o bucket "blog" existe no Supabase')), 30000)
      )
      
      const uploadPromise = uploadFile('blog', fileName, file)
      const url = await Promise.race([uploadPromise, timeoutPromise])
      
      return url
    } catch (err) {
      console.error('Error uploading cover image:', err)
      error.value = err.message
      return null
    }
  }

  return {
    // State
    posts,
    loading,
    error,
    currentPage,
    itemsPerPage,
    categoryFilter,
    // Getters
    categories,
    publishedPosts,
    filteredPosts,
    paginatedPosts,
    totalPages,
    recentPosts,
    allPosts,
    // Actions
    setCategory,
    setPage,
    getPostById,
    getPostBySlug,
    getRelatedPosts,
    addPost,
    updatePost,
    deletePost,
    togglePublished,
    fetchPosts,
    uploadCoverImage
  }
})
