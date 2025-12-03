<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useBlogStore } from '@/stores/blog'
import { useFormat } from '@/composables/useFormat'
import { useToast } from '@/composables/useToast'
import Modal from '@/components/ui/Modal.vue'
import { Plus, Search, Edit, Trash2, Eye, EyeOff, ExternalLink } from 'lucide-vue-next'

const blogStore = useBlogStore()
const { formatDate } = useFormat()
const toast = useToast()

const search = ref('')
const deleteModal = ref(false)
const postToDelete = ref(null)

const filteredPosts = computed(() => {
  let result = [...blogStore.allPosts]
  if (search.value) {
    const searchLower = search.value.toLowerCase()
    result = result.filter(p => p.title.toLowerCase().includes(searchLower))
  }
  return result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
})

const openDeleteModal = (post) => {
  postToDelete.value = post
  deleteModal.value = true
}

const confirmDelete = () => {
  if (postToDelete.value) {
    blogStore.deletePost(postToDelete.value.id)
    toast.success('Post excluído!')
    deleteModal.value = false
  }
}

const togglePublished = (post) => {
  blogStore.togglePublished(post.id)
  toast.success(post.published ? 'Post despublicado' : 'Post publicado')
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-display font-bold text-gray-800">Blog</h1>
        <p class="text-gray-500">Gerencie os artigos do blog</p>
      </div>
      <RouterLink to="/admin/blog/novo" class="btn btn-primary gap-2">
        <Plus class="w-5 h-5" />
        Novo Post
      </RouterLink>
    </div>

    <div class="bg-white rounded-2xl p-4 shadow-soft">
      <div class="relative">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input v-model="search" type="text" placeholder="Buscar posts..." class="input pl-10" />
      </div>
    </div>

    <div class="bg-white rounded-2xl shadow-soft overflow-hidden">
      <table class="w-full">
        <thead class="bg-gray-50 border-b border-gray-100">
          <tr>
            <th class="text-left px-6 py-4 text-sm font-semibold text-gray-600">Post</th>
            <th class="text-left px-6 py-4 text-sm font-semibold text-gray-600">Categoria</th>
            <th class="text-left px-6 py-4 text-sm font-semibold text-gray-600">Data</th>
            <th class="text-center px-6 py-4 text-sm font-semibold text-gray-600">Views</th>
            <th class="text-center px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
            <th class="text-right px-6 py-4 text-sm font-semibold text-gray-600">Ações</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          <tr v-for="post in filteredPosts" :key="post.id" class="hover:bg-gray-50">
            <td class="px-6 py-4">
              <div class="flex items-center gap-3">
                <img :src="post.coverImage" class="w-16 h-12 rounded-lg object-cover" />
                <div>
                  <p class="font-medium text-gray-800 line-clamp-1">{{ post.title }}</p>
                  <p class="text-sm text-gray-500">{{ post.author }}</p>
                </div>
              </div>
            </td>
            <td class="px-6 py-4">
              <span class="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                {{ post.category }}
              </span>
            </td>
            <td class="px-6 py-4 text-gray-600">{{ formatDate(post.createdAt) }}</td>
            <td class="px-6 py-4 text-center text-gray-600">{{ post.views }}</td>
            <td class="px-6 py-4 text-center">
              <button @click="togglePublished(post)" :class="[
                'px-3 py-1 rounded-full text-xs font-medium',
                post.published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
              ]">
                {{ post.published ? 'Publicado' : 'Rascunho' }}
              </button>
            </td>
            <td class="px-6 py-4">
              <div class="flex items-center justify-end gap-2">
                <RouterLink :to="`/blog/${post.slug}`" target="_blank" class="p-2 rounded-lg text-gray-400 hover:bg-gray-100">
                  <ExternalLink class="w-5 h-5" />
                </RouterLink>
                <RouterLink :to="`/admin/blog/${post.id}/editar`" class="p-2 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-primary-500">
                  <Edit class="w-5 h-5" />
                </RouterLink>
                <button @click="openDeleteModal(post)" class="p-2 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500">
                  <Trash2 class="w-5 h-5" />
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div v-if="filteredPosts.length === 0" class="text-center py-12">
        <p class="text-gray-500">Nenhum post encontrado</p>
      </div>
    </div>

    <Modal v-model="deleteModal" title="Confirmar exclusão" size="sm">
      <p class="text-gray-600">Tem certeza que deseja excluir "<strong>{{ postToDelete?.title }}</strong>"?</p>
      <template #footer>
        <div class="flex gap-3">
          <button @click="deleteModal = false" class="flex-1 btn btn-ghost">Cancelar</button>
          <button @click="confirmDelete" class="flex-1 btn bg-red-500 hover:bg-red-600 text-white">Excluir</button>
        </div>
      </template>
    </Modal>
  </div>
</template>
