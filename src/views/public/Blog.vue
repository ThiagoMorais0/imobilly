<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import PublicLayout from '@/components/layout/PublicLayout.vue'
import { useBlogStore } from '@/stores/blog'
import { useFormat } from '@/composables/useFormat'
import { 
  Calendar, 
  User, 
  Eye, 
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-vue-next'

const blogStore = useBlogStore()
const { formatDate } = useFormat()

const posts = computed(() => blogStore.paginatedPosts)
const categories = computed(() => blogStore.categories)
const currentCategory = computed(() => blogStore.categoryFilter)
const currentPage = computed(() => blogStore.currentPage)
const totalPages = computed(() => blogStore.totalPages)

const setCategory = (category) => {
  blogStore.setCategory(category)
}

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    blogStore.setPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<template>
  <PublicLayout>
    <!-- Hero Section -->
    <section class="relative py-20 bg-gradient-to-br from-primary-500 to-primary-600 overflow-hidden">
      <div class="absolute inset-0 bg-pattern-waves opacity-10"></div>
      <div class="container-custom relative z-10">
        <div class="max-w-3xl">
          <h1 class="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Blog Imobilly
          </h1>
          <p class="text-xl text-primary-100 leading-relaxed">
            Dicas, novidades e tudo sobre o mercado imobiliário para você 
            tomar as melhores decisões.
          </p>
        </div>
      </div>
    </section>

    <!-- Content -->
    <section class="py-16 bg-gray-50">
      <div class="container-custom">
        <!-- Categories -->
        <div class="flex flex-wrap gap-3 mb-12">
          <button
            @click="setCategory('')"
            :class="[
              'px-5 py-2.5 rounded-full font-medium transition-all',
              !currentCategory
                ? 'bg-primary-500 text-white shadow-blue'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            ]"
          >
            Todos
          </button>
          <button
            v-for="category in categories"
            :key="category.id"
            @click="setCategory(category.label)"
            :class="[
              'px-5 py-2.5 rounded-full font-medium transition-all',
              currentCategory === category.label
                ? 'bg-primary-500 text-white shadow-blue'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            ]"
          >
            {{ category.label }}
          </button>
        </div>

        <!-- Posts Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <RouterLink
            v-for="post in posts"
            :key="post.id"
            :to="`/blog/${post.slug}`"
            class="bg-white rounded-2xl shadow-soft overflow-hidden group hover:shadow-lg transition-all"
          >
            <!-- Image -->
            <div class="aspect-video overflow-hidden">
              <img
                :src="post.coverImage"
                :alt="post.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <!-- Content -->
            <div class="p-6">
              <div class="flex items-center gap-4 text-sm text-gray-500 mb-3">
                <span class="px-3 py-1 bg-primary-50 text-primary-600 rounded-full font-medium">
                  {{ post.category }}
                </span>
                <div class="flex items-center gap-1">
                  <Eye class="w-4 h-4" />
                  <span>{{ post.views }}</span>
                </div>
              </div>

              <h3 class="text-lg font-semibold text-gray-800 mb-3 group-hover:text-primary-500 transition-colors line-clamp-2">
                {{ post.title }}
              </h3>

              <p class="text-gray-500 text-sm mb-4 line-clamp-2">
                {{ post.excerpt }}
              </p>

              <div class="flex items-center justify-between pt-4 border-t border-gray-100">
                <div class="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar class="w-4 h-4" />
                  <span>{{ formatDate(post.createdAt) }}</span>
                </div>
                <span class="text-primary-500 font-medium text-sm group-hover:underline flex items-center gap-1">
                  Ler mais
                  <ArrowRight class="w-4 h-4" />
                </span>
              </div>
            </div>
          </RouterLink>
        </div>

        <!-- Empty State -->
        <div v-if="posts.length === 0" class="text-center py-16">
          <p class="text-gray-500 text-lg">Nenhum artigo encontrado nesta categoria.</p>
          <button @click="setCategory('')" class="mt-4 text-primary-500 font-medium hover:underline">
            Ver todos os artigos
          </button>
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="flex items-center justify-center gap-2 mt-12">
          <button
            @click="goToPage(currentPage - 1)"
            :disabled="currentPage === 1"
            class="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft class="w-5 h-5" />
          </button>

          <template v-for="page in totalPages" :key="page">
            <button
              @click="goToPage(page)"
              :class="[
                'w-10 h-10 rounded-lg font-medium transition-colors',
                page === currentPage
                  ? 'bg-primary-500 text-white'
                  : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
              ]"
            >
              {{ page }}
            </button>
          </template>

          <button
            @click="goToPage(currentPage + 1)"
            :disabled="currentPage === totalPages"
            class="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight class="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>

    <!-- Newsletter CTA -->
    <section class="py-16 bg-white">
      <div class="container-custom">
        <div class="bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          <div class="absolute inset-0 bg-pattern-waves opacity-10"></div>
          <div class="relative z-10 max-w-xl mx-auto">
            <h2 class="text-3xl font-display font-bold text-white mb-4">
              Receba novidades por e-mail
            </h2>
            <p class="text-primary-100 mb-8">
              Cadastre-se e receba dicas exclusivas sobre o mercado imobiliário.
            </p>
            <form class="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="seu@email.com"
                class="flex-1 px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button type="submit" class="btn bg-white text-primary-600 hover:bg-gray-100">
                Inscrever-se
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </PublicLayout>
</template>
