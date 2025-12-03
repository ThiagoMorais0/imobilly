import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// Public Pages
const Home = () => import('@/views/public/Home.vue')
const Properties = () => import('@/views/public/Properties.vue')
const PropertyDetail = () => import('@/views/public/PropertyDetail.vue')
const About = () => import('@/views/public/About.vue')
const Realtors = () => import('@/views/public/Realtors.vue')
const Contact = () => import('@/views/public/Contact.vue')
const Blog = () => import('@/views/public/Blog.vue')
const BlogPost = () => import('@/views/public/BlogPost.vue')
const PostProperty = () => import('@/views/public/PostProperty.vue')
const Favorites = () => import('@/views/public/Favorites.vue')

// Admin Pages
const AdminLogin = () => import('@/views/admin/Login.vue')
const AdminLayout = () => import('@/views/admin/AdminLayout.vue')
const Dashboard = () => import('@/views/admin/Dashboard.vue')
const AdminProperties = () => import('@/views/admin/Properties.vue')
const PropertyForm = () => import('@/views/admin/PropertyForm.vue')
const AdminLeads = () => import('@/views/admin/Leads.vue')
const AdminBlog = () => import('@/views/admin/Blog.vue')
const BlogForm = () => import('@/views/admin/BlogForm.vue')
const AdminRealtors = () => import('@/views/admin/Realtors.vue')
const RealtorForm = () => import('@/views/admin/RealtorForm.vue')
const AdminBanners = () => import('@/views/admin/Banners.vue')
const AdminSettings = () => import('@/views/admin/Settings.vue')

const routes = [
  // Public Routes
  {
    path: '/',
    name: 'home',
    component: Home,
    meta: { title: 'Início - Imobilly' }
  },
  {
    path: '/imoveis',
    name: 'properties',
    component: Properties,
    meta: { title: 'Imóveis - Imobilly' }
  },
  {
    path: '/imoveis/:id',
    name: 'property-detail',
    component: PropertyDetail,
    meta: { title: 'Detalhes do Imóvel - Imobilly' }
  },
  {
    path: '/sobre',
    name: 'about',
    component: About,
    meta: { title: 'Sobre - Imobilly' }
  },
  {
    path: '/corretores',
    name: 'realtors',
    component: Realtors,
    meta: { title: 'Corretores - Imobilly' }
  },
  {
    path: '/contato',
    name: 'contact',
    component: Contact,
    meta: { title: 'Contato - Imobilly' }
  },
  {
    path: '/blog',
    name: 'blog',
    component: Blog,
    meta: { title: 'Blog - Imobilly' }
  },
  {
    path: '/blog/:slug',
    name: 'blog-post',
    component: BlogPost,
    meta: { title: 'Artigo - Imobilly' }
  },
  {
    path: '/anuncie',
    name: 'post-property',
    component: PostProperty,
    meta: { title: 'Anuncie seu Imóvel - Imobilly' }
  },
  {
    path: '/favoritos',
    name: 'favorites',
    component: Favorites,
    meta: { title: 'Meus Favoritos - Imobilly' }
  },

  // Admin Routes
  {
    path: '/admin/login',
    name: 'admin-login',
    component: AdminLogin,
    meta: { title: 'Login - Painel Administrativo' }
  },
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'admin-dashboard',
        component: Dashboard,
        meta: { title: 'Dashboard - Imobilly Admin' }
      },
      {
        path: 'imoveis',
        name: 'admin-properties',
        component: AdminProperties,
        meta: { title: 'Imóveis - Imobilly Admin' }
      },
      {
        path: 'imoveis/novo',
        name: 'admin-property-new',
        component: PropertyForm,
        meta: { title: 'Novo Imóvel - Imobilly Admin' }
      },
      {
        path: 'imoveis/:id/editar',
        name: 'admin-property-edit',
        component: PropertyForm,
        meta: { title: 'Editar Imóvel - Imobilly Admin' }
      },
      {
        path: 'leads',
        name: 'admin-leads',
        component: AdminLeads,
        meta: { title: 'Leads - Imobilly Admin' }
      },
      {
        path: 'blog',
        name: 'admin-blog',
        component: AdminBlog,
        meta: { title: 'Blog - Imobilly Admin' }
      },
      {
        path: 'blog/novo',
        name: 'admin-blog-new',
        component: BlogForm,
        meta: { title: 'Novo Post - Imobilly Admin' }
      },
      {
        path: 'blog/:id/editar',
        name: 'admin-blog-edit',
        component: BlogForm,
        meta: { title: 'Editar Post - Imobilly Admin' }
      },
      {
        path: 'corretores',
        name: 'admin-realtors',
        component: AdminRealtors,
        meta: { title: 'Corretores - Imobilly Admin' }
      },
      {
        path: 'corretores/novo',
        name: 'admin-realtor-new',
        component: RealtorForm,
        meta: { title: 'Novo Corretor - Imobilly Admin' }
      },
      {
        path: 'corretores/:id/editar',
        name: 'admin-realtor-edit',
        component: RealtorForm,
        meta: { title: 'Editar Corretor - Imobilly Admin' }
      },
      {
        path: 'banners',
        name: 'admin-banners',
        component: AdminBanners,
        meta: { title: 'Banners - Imobilly Admin' }
      },
      {
        path: 'configuracoes',
        name: 'admin-settings',
        component: AdminSettings,
        meta: { title: 'Configurações - Imobilly Admin' }
      }
    ]
  },

  // 404 Catch-all
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

// Navigation Guards
router.beforeEach(async (to, from, next) => {
  // Update page title
  document.title = to.meta.title || 'Imobilly - Portal Imobiliário'

  // Check authentication for admin routes
  if (to.meta.requiresAuth) {
    const authStore = useAuthStore()
    
    // Aguardar carregamento do auth se ainda estiver loading
    if (authStore.loading) {
      // Pequeno delay para aguardar inicialização
      await new Promise(resolve => setTimeout(resolve, 100))
    }
    
    if (!authStore.isAuthenticated) {
      next({ name: 'admin-login', query: { redirect: to.fullPath } })
      return
    }
  }

  next()
})

export default router
