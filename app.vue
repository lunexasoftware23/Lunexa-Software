<template>
  <div class="relative min-h-screen bg-brand-darkest cyber-grid text-slate-100 selection:bg-brand-neon selection:text-brand-darkest overflow-x-hidden">
    <!-- Tech Preloader with Lunexa Logo -->
    <TechPreloader />

    <!-- Sticky Glassmorphic Navbar -->
    <Navbar />

    <!-- Main Landing Experience -->
    <main>
      <!-- Hero Section with Cyber Canvas Particles -->
      <HeroSection />

      <!-- About Us Section -->
      <AboutSection />

      <!-- Specialized 6 Services Section -->
      <ServicesSection />

      <!-- Why Choose Lunexa & QA Matrix -->
      <WhyChooseUs />

      <!-- Our 6-Step Development Process -->
      <ProcessSection />

      <!-- Tech Languages & Tools Auto-Slider -->
      <TechStackSection />

      <!-- Project Showcase & Architecture Prototypes -->
      <PortfolioSection />

      <!-- Contact Section & Interactive Form -->
      <ContactSection />
    </main>

    <!-- Footer -->
    <FooterSection />

    <!-- Floating WhatsApp Action Button (Fixed Bottom-Right) -->
    <a
      href="https://wa.me/94767881537?text=Hello%20Lunexa%20Software%2C%20I%20would%20like%20to%20discuss%20a%20project."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Direct WhatsApp Contact"
      class="fixed bottom-6 right-6 z-40 group flex items-center"
    >
      <!-- Hover Glassmorphic Label -->
      <span class="pointer-events-none mr-3 hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-brand-darkest/90 border border-emerald-400/40 backdrop-blur-md text-xs font-semibold tracking-wide text-emerald-300 shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
        Chat on WhatsApp
      </span>

      <!-- Large Glowing Floating WhatsApp Orb -->
      <div class="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-600 border border-emerald-200/50 flex items-center justify-center text-white shadow-[0_8px_30px_rgba(16,185,129,0.45)] group-hover:shadow-[0_12px_40px_rgba(16,185,129,0.75)] group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300">
        <!-- Outer Radar Pulse Ring -->
        <span class="pointer-events-none absolute inset-0 rounded-full bg-emerald-400/35 animate-ping" style="animation-duration: 2.6s;"></span>

        <!-- Large Crisp WhatsApp Icon -->
        <svg class="relative z-10 w-8 h-8 sm:w-9 sm:h-9 fill-current drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)]" viewBox="0 0 32 32">
          <path d="M16.003 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.257.59 4.46 1.71 6.404L3.1 29.02l6.783-1.778a12.744 12.744 0 006.12 1.558h.005c7.057 0 12.797-5.743 12.799-12.8.001-3.42-1.33-6.635-3.748-9.054A12.72 12.72 0 0016.003 3.2zm7.454 18.21c-.317.893-1.843 1.706-2.573 1.815-.657.099-1.49.14-2.404-.151-.554-.176-1.266-.412-2.176-.805-3.828-1.653-6.327-5.508-6.518-5.762-.191-.255-1.558-2.071-1.558-3.949 0-1.879.986-2.802 1.336-3.184.35-.382.763-.478 1.018-.478.254 0 .509.003.732.013.234.011.549-.089.859.657.318.764 1.082 2.642 1.177 2.833.095.191.159.414.032.669-.127.255-.191.414-.382.637-.191.223-.402.498-.573.669-.191.191-.39.398-.167.78.222.382.989 1.632 2.123 2.643 1.459 1.3 2.688 1.703 3.07 1.894.382.191.605.159.828-.096.223-.255.955-1.114 1.21-1.496.255-.382.509-.318.859-.191.35.127 2.228 1.051 2.61 1.242.382.191.637.287.732.446.096.159.096.923-.221 1.816z"/>
        </svg>

        <!-- Online Status Dot -->
        <span class="absolute top-0.5 right-0.5 z-20 w-3.5 h-3.5 rounded-full bg-emerald-300 border-2 border-brand-darkest shadow-sm"></span>
      </div>
    </a>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount } from 'vue'

const { initLenis, destroyLenis } = useLenis()

onMounted(() => {
  initLenis()
})

onBeforeUnmount(() => {
  destroyLenis()
})
</script>
