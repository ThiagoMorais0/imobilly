<script setup>
import { RouterLink } from 'vue-router'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  ArrowUp
} from 'lucide-vue-next'

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const currentYear = new Date().getFullYear()

const quickLinks = [
  { name: 'Comprar', path: '/imoveis?purpose=venda' },
  { name: 'Alugar', path: '/imoveis?purpose=aluguel' },
  { name: 'Lançamentos', path: '/imoveis?featured=true' },
  { name: 'Anuncie', path: '/anuncie' }
]

const institutionalLinks = [
  { name: 'Sobre Nós', path: '/sobre' },
  { name: 'Corretores', path: '/corretores' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contato', path: '/contato' }
]

const propertyTypes = [
  { name: 'Apartamentos', path: '/imoveis?type=apartamento' },
  { name: 'Casas', path: '/imoveis?type=casa' },
  { name: 'Coberturas', path: '/imoveis?type=cobertura' },
  { name: 'Comercial', path: '/imoveis?type=comercial' }
]
</script>

<template>
  <footer class="bg-gray-900 text-gray-300">
    <!-- Main Footer -->
    <div class="container-custom py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <!-- Brand Column -->
        <div class="lg:col-span-1">
          <RouterLink to="/" class="flex items-center gap-2 mb-6">
            <div class="w-10 h-10 bg-gradient-blue rounded-xl flex items-center justify-center">
              <span class="text-white font-bold text-xl">I</span>
            </div>
            <span class="font-display font-bold text-2xl text-white">
              Imo<span class="text-primary-400">billy</span>
            </span>
          </RouterLink>
          
          <p class="text-gray-400 mb-6 leading-relaxed">
            Sua parceira ideal na busca pelo imóvel dos sonhos. 
            Oferecemos as melhores opções com atendimento personalizado.
          </p>

          <!-- Social Links -->
          <div class="flex items-center gap-3">
            <a
              href="#"
              class="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-all duration-300"
            >
              <Facebook class="w-5 h-5" />
            </a>
            <a
              href="#"
              class="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-all duration-300"
            >
              <Instagram class="w-5 h-5" />
            </a>
            <a
              href="#"
              class="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-all duration-300"
            >
              <Linkedin class="w-5 h-5" />
            </a>
            <a
              href="#"
              class="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-all duration-300"
            >
              <Youtube class="w-5 h-5" />
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-white font-semibold text-lg mb-6">Navegação</h4>
          <ul class="space-y-3">
            <li v-for="link in quickLinks" :key="link.path">
              <RouterLink
                :to="link.path"
                class="text-gray-400 hover:text-primary-400 transition-colors"
              >
                {{ link.name }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Property Types -->
        <div>
          <h4 class="text-white font-semibold text-lg mb-6">Tipos de Imóveis</h4>
          <ul class="space-y-3">
            <li v-for="type in propertyTypes" :key="type.path">
              <RouterLink
                :to="type.path"
                class="text-gray-400 hover:text-primary-400 transition-colors"
              >
                {{ type.name }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h4 class="text-white font-semibold text-lg mb-6">Contato</h4>
          <ul class="space-y-4">
            <li class="flex items-start gap-3">
              <MapPin class="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
              <span class="text-gray-400">
                Av. Paulista, 1000 - Bela Vista<br />
                São Paulo - SP, 01310-100
              </span>
            </li>
            <li>
              <a href="tel:+5511999999999" class="flex items-center gap-3 text-gray-400 hover:text-primary-400 transition-colors">
                <Phone class="w-5 h-5 text-primary-400" />
                <span>(11) 99999-9999</span>
              </a>
            </li>
            <li>
              <a href="mailto:contato@imobilly.com" class="flex items-center gap-3 text-gray-400 hover:text-primary-400 transition-colors">
                <Mail class="w-5 h-5 text-primary-400" />
                <span>contato@imobilly.com</span>
              </a>
            </li>
            <li class="flex items-center gap-3">
              <Clock class="w-5 h-5 text-primary-400" />
              <span class="text-gray-400">Seg - Sex: 9h às 18h</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-gray-800">
      <div class="container-custom py-6">
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <p class="text-gray-500 text-sm text-center md:text-left">
            © {{ currentYear }} Imobilly. Todos os direitos reservados.
          </p>
          
          <div class="flex items-center gap-6 text-sm">
            <RouterLink to="/privacidade" class="text-gray-500 hover:text-primary-400 transition-colors">
              Política de Privacidade
            </RouterLink>
            <RouterLink to="/termos" class="text-gray-500 hover:text-primary-400 transition-colors">
              Termos de Uso
            </RouterLink>
          </div>

          <!-- Scroll to Top -->
          <button
            @click="scrollToTop"
            class="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-all duration-300"
          >
            <ArrowUp class="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>
