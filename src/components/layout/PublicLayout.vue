<script setup>
import Navbar from './Navbar.vue'
import Footer from './Footer.vue'
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp.vue'
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <Navbar />
    
    <main class="flex-1 pt-16 lg:pt-28">
      <slot />
    </main>
    
    <Footer />
    <FloatingWhatsApp />
  </div>
</template>
