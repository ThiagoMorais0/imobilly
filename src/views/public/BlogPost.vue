<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import ShareModal from '@/components/ui/ShareModal.vue'
import { useBlogStore } from '@/stores/blog'
import { useFormat } from '@/composables/useFormat'
import { 
  Calendar, 
  User, 
  Eye, 
  Tag,
  ArrowLeft,
  Share2,
  Facebook,
  Twitter,
  Linkedin
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const blogStore = useBlogStore()
const { formatDate } = useFormat()

const loading = ref(true)
const shareModal = ref(false)

const post = computed(() => blogStore.getPostBySlug(route.params.slug))
const relatedPosts = computed(() => post.value ? blogStore.getRelatedPosts(post.value) : [])

onMounted(async () => {
  await new Promise(resolve => setTimeout(resolve, 500))
  loading.value = false
  
  if (!post.value) {
    router.push('/blog')
  }
})
</script>

<template>
  <PublicLayout>
    <!-- Loading -->
    <div v-if="loading" class="min-h-screen flex items-center justify-center">
      <div class="w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin"></div>
    </div>

    <template v-else-if="post">
      <!-- Hero -->
      <section class="relative h-[50vh] min-h-[400px]">
        <img
          :src="post.coverImage"
          :alt="post.title"
          class="absolute inset-0 w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        
        <div class="container-custom relative z-10 h-full flex flex-col justify-end pb-12">
          <div class="max-w-3xl">
            <!-- Back -->
            <RouterLink to="/blog" class="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors">
              <ArrowLeft class="w-4 h-4" />
              Voltar ao Blog
            </RouterLink>

            <!-- Category -->
            <span class="inline-block px-4 py-1.5 bg-primary-500 text-white text-sm font-medium rounded-full mb-4">
              {{ post.category }}
            </span>

            <!-- Title -->
            <h1 class="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-6">
              {{ post.title }}
            </h1>

            <!-- Meta -->
            <div class="flex flex-wrap items-center gap-6 text-white/80">
              <div class="flex items-center gap-2">
                <User class="w-4 h-4" />
                <span>{{ post.author }}</span>
              </div>
              <div class="flex items-center gap-2">
                <Calendar class="w-4 h-4" />
                <span>{{ formatDate(post.createdAt) }}</span>
              </div>
              <div class="flex items-center gap-2">
                <Eye class="w-4 h-4" />
                <span>{{ post.views }} visualizações</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Content -->
      <section class="py-12">
        <div class="container-custom">
          <div class="grid grid-cols-1 lg:grid-cols-4 gap-12">
            <!-- Article -->
            <article class="lg:col-span-3">
              <div class="prose prose-lg max-w-none rich-text-content" v-html="post.content"></div>

              <!-- Tags -->
              <div class="flex flex-wrap items-center gap-3 mt-8 pt-8 border-t border-gray-200">
                <Tag class="w-5 h-5 text-gray-400" />
                <span 
                  v-for="tag in post.tags" 
                  :key="tag"
                  class="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
                >
                  {{ tag }}
                </span>
              </div>

              <!-- Share -->
              <div class="mt-8 p-6 bg-gray-50 rounded-2xl">
                <h3 class="font-semibold text-gray-800 mb-4">Compartilhe este artigo</h3>
                <div class="flex gap-3">
                  <button
                    @click="shareModal = true"
                    class="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                  >
                    <Share2 class="w-4 h-4" />
                    Compartilhar
                  </button>
                </div>
              </div>
            </article>

            <!-- Sidebar -->
            <aside class="lg:col-span-1">
              <div class="sticky top-28 space-y-6">
                <!-- About Author -->
                <div class="bg-white p-6 rounded-2xl shadow-soft">
                  <h3 class="font-semibold text-gray-800 mb-4">Autor</h3>
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                      <User class="w-6 h-6 text-primary-500" />
                    </div>
                    <div>
                      <p class="font-medium text-gray-800">{{ post.author }}</p>
                      <p class="text-sm text-gray-500">Imobilly</p>
                    </div>
                  </div>
                </div>

                <!-- Related Posts -->
                <div v-if="relatedPosts.length > 0" class="bg-white p-6 rounded-2xl shadow-soft">
                  <h3 class="font-semibold text-gray-800 mb-4">Artigos relacionados</h3>
                  <div class="space-y-4">
                    <RouterLink
                      v-for="related in relatedPosts"
                      :key="related.id"
                      :to="`/blog/${related.slug}`"
                      class="block group"
                    >
                      <h4 class="font-medium text-gray-700 group-hover:text-primary-500 transition-colors line-clamp-2">
                        {{ related.title }}
                      </h4>
                      <p class="text-sm text-gray-500 mt-1">{{ formatDate(related.createdAt) }}</p>
                    </RouterLink>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </template>

    <!-- Share Modal -->
    <ShareModal
      v-model="shareModal"
      :title="post?.title || ''"
      :url="post ? `/blog/${post.slug}` : ''"
    />
  </PublicLayout>
</template>
