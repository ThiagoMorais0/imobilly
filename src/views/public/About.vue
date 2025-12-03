<script setup>
import PublicLayout from '@/components/layout/PublicLayout.vue'
import { 
  Target, 
  Eye, 
  Heart, 
  Award, 
  Users, 
  Building2, 
  TrendingUp,
  Shield,
  Clock,
  Star
} from 'lucide-vue-next'

const stats = [
  { value: '15+', label: 'Anos de experiência', icon: Clock },
  { value: '500+', label: 'Imóveis negociados', icon: Building2 },
  { value: '1.200+', label: 'Clientes satisfeitos', icon: Users },
  { value: '50+', label: 'Corretores parceiros', icon: Award }
]

const values = [
  {
    icon: Shield,
    title: 'Transparência',
    description: 'Atuamos com total clareza em todas as etapas da negociação.'
  },
  {
    icon: Star,
    title: 'Excelência',
    description: 'Buscamos sempre superar as expectativas de nossos clientes.'
  },
  {
    icon: Heart,
    title: 'Comprometimento',
    description: 'Cada cliente é único e merece atenção personalizada.'
  },
  {
    icon: TrendingUp,
    title: 'Inovação',
    description: 'Utilizamos tecnologia de ponta para facilitar sua busca.'
  }
]

const timeline = [
  { year: '2009', title: 'Fundação', description: 'Início das atividades em São Paulo' },
  { year: '2012', title: 'Expansão', description: 'Abertura de novas filiais na região' },
  { year: '2016', title: 'Digitalização', description: 'Lançamento da plataforma online' },
  { year: '2020', title: 'Reconhecimento', description: 'Prêmio de melhor imobiliária da região' },
  { year: '2024', title: 'Hoje', description: 'Referência em imóveis de alto padrão' }
]
</script>

<template>
  <PublicLayout>
    <!-- Hero Section -->
    <section class="relative py-20 bg-gradient-to-br from-primary-500 to-primary-600 overflow-hidden">
      <div class="absolute inset-0 bg-pattern-waves opacity-10"></div>
      <div class="container-custom relative z-10">
        <div class="max-w-3xl">
          <h1 class="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Sobre a Imobilly
          </h1>
          <p class="text-xl text-primary-100 leading-relaxed">
            Há mais de 15 anos conectando pessoas aos imóveis de seus sonhos. 
            Nossa missão é transformar a experiência de comprar, vender ou alugar 
            imóveis em algo simples, seguro e prazeroso.
          </p>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-16 bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div 
            v-for="stat in stats" 
            :key="stat.label"
            class="text-center p-6 rounded-2xl bg-gray-50 hover:bg-primary-50 transition-colors group"
          >
            <div class="w-16 h-16 bg-primary-100 group-hover:bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors">
              <component :is="stat.icon" class="w-8 h-8 text-primary-500 group-hover:text-white transition-colors" />
            </div>
            <p class="text-3xl font-bold text-gray-800 mb-2">{{ stat.value }}</p>
            <p class="text-gray-500">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="py-16 bg-gray-50">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
          <!-- Mission -->
          <div class="bg-white p-8 rounded-2xl shadow-soft">
            <div class="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
              <Target class="w-8 h-8 text-primary-500" />
            </div>
            <h2 class="text-2xl font-display font-bold text-gray-800 mb-4">Nossa Missão</h2>
            <p class="text-gray-600 leading-relaxed">
              Proporcionar a melhor experiência no mercado imobiliário, conectando 
              pessoas a imóveis que transformam vidas, com atendimento personalizado, 
              transparência e excelência em cada etapa do processo.
            </p>
          </div>

          <!-- Vision -->
          <div class="bg-white p-8 rounded-2xl shadow-soft">
            <div class="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
              <Eye class="w-8 h-8 text-primary-500" />
            </div>
            <h2 class="text-2xl font-display font-bold text-gray-800 mb-4">Nossa Visão</h2>
            <p class="text-gray-600 leading-relaxed">
              Ser reconhecida como a imobiliária mais inovadora e confiável do Brasil, 
              referência em qualidade de atendimento e satisfação do cliente, utilizando 
              tecnologia para simplificar e humanizar o mercado imobiliário.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="py-16 bg-white">
      <div class="container-custom">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-display font-bold text-gray-800 mb-4">Nossos Valores</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Os pilares que guiam cada ação da Imobilly
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div 
            v-for="value in values" 
            :key="value.title"
            class="text-center p-6 group"
          >
            <div class="w-20 h-20 bg-gradient-blue rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-blue group-hover:scale-110 transition-transform">
              <component :is="value.icon" class="w-10 h-10 text-white" />
            </div>
            <h3 class="text-xl font-semibold text-gray-800 mb-3">{{ value.title }}</h3>
            <p class="text-gray-500">{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Timeline -->
    <section class="py-16 bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-display font-bold text-gray-800 mb-4">Nossa História</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Uma trajetória de crescimento e conquistas
          </p>
        </div>

        <div class="max-w-3xl mx-auto">
          <div class="relative">
            <!-- Line -->
            <div class="absolute left-8 top-0 bottom-0 w-0.5 bg-primary-200"></div>

            <!-- Items -->
            <div class="space-y-8">
              <div 
                v-for="(item, index) in timeline" 
                :key="item.year"
                class="relative pl-20"
              >
                <!-- Dot -->
                <div class="absolute left-6 w-5 h-5 bg-primary-500 rounded-full border-4 border-white shadow"></div>
                
                <!-- Content -->
                <div class="bg-white p-6 rounded-xl shadow-soft">
                  <span class="text-primary-500 font-bold">{{ item.year }}</span>
                  <h3 class="text-lg font-semibold text-gray-800 mt-1">{{ item.title }}</h3>
                  <p class="text-gray-500 mt-2">{{ item.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-16 bg-gradient-blue">
      <div class="container-custom text-center">
        <h2 class="text-3xl font-display font-bold text-white mb-6">
          Pronto para encontrar seu imóvel?
        </h2>
        <p class="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
          Nossa equipe está pronta para ajudá-lo em cada etapa do processo.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <RouterLink to="/imoveis" class="btn bg-white text-primary-600 hover:bg-gray-100">
            Ver imóveis
          </RouterLink>
          <RouterLink to="/contato" class="btn border-2 border-white text-white hover:bg-white/10">
            Fale conosco
          </RouterLink>
        </div>
      </div>
    </section>
  </PublicLayout>
</template>
