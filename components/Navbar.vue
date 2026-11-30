<template>
  <header class="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 transition-all duration-500" :class="isScrolled ? 'pt-3' : 'pt-5'">
    <div
      :class="[
        'mx-auto transition-all duration-500 relative overflow-hidden',
        isScrolled
          ? 'max-w-5xl rounded-2xl bg-brand-darkest/80 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.8),0_0_25px_rgba(0,212,255,0.12)] px-5 py-2.5'
          : 'max-w-7xl rounded-2xl bg-transparent border border-transparent px-2 py-2'
      ]"
    >
      <!-- Subtle top specular highlight when scrolled -->
      <div
        v-if="isScrolled"
        class="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-neon/50 to-transparent"
      ></div>

      <div class="flex items-center justify-between gap-4">
        <!-- Minimal Brand Logo -->
        <a href="#hero" class="flex items-center gap-3 group shrink-0" @click.prevent="scrollTo('#hero')">
          <div class="relative w-9 h-9 flex items-center justify-center rounded-xl bg-brand-card/90 p-1.5 border border-brand-neon/35 group-hover:border-brand-neon/70 shadow-glow-sm transition-all duration-300">
            <img
              src="/lunexa.png"
              alt="Lunexa Software"
              class="w-full h-full object-contain filter drop-shadow-[0_0_8px_rgba(0,212,255,0.65)]"
            />
          </div>
          <div class="flex items-baseline gap-1.5">
            <span class="font-extrabold text-base sm:text-lg tracking-wider text-white">LUNEXA</span>
            <span class="text-[11px] font-mono tracking-widest text-brand-neon/90 uppercase">Software</span>
          </div>
        </a>

        <!-- Clean Primary Desktop Links -->
        <nav class="hidden md:flex items-center gap-1">
          <button
            v-for="item in navLinks"
            :key="item.href"
            @click="scrollTo(item.href)"
            class="relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 group"
            :class="activeSection === item.sectionId ? 'text-white' : 'text-slate-400 hover:text-white'"
          >
            <span class="relative z-10 flex items-center gap-1.5">
              <span
                class="w-1.5 h-1.5 rounded-full bg-brand-neon transition-all duration-300"
                :class="activeSection === item.sectionId ? 'opacity-100 scale-100 shadow-[0_0_8px_#00D4FF]' : 'opacity-0 scale-0'"
              ></span>
              {{ item.label }}
            </span>

            <!-- Laser underline indicator -->
            <span
              class="absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full bg-gradient-to-r from-brand-electric via-brand-neon to-brand-cyan transition-all duration-300 origin-center"
              :class="activeSection === item.sectionId ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0 group-hover:opacity-40 group-hover:scale-x-75'"
            ></span>
          </button>
        </nav>

        <!-- Primary CTA -->
        <div class="hidden md:flex items-center shrink-0">
          <a
            href="#contact"
            @click.prevent="scrollTo('#contact')"
            class="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase text-white bg-gradient-to-r from-brand-electric to-brand-neon hover:brightness-110 shadow-glow-sm hover:shadow-glow-md transition-all duration-300"
          >
            <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            Let's Talk
          </a>
        </div>

        <!-- Mobile Menu Toggle -->
        <button
          type="button"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="md:hidden p-2 rounded-xl bg-brand-card/80 border border-brand-border text-slate-300 hover:text-brand-neon focus:outline-none transition-colors"
          aria-label="Toggle navigation menu"
        >
          <svg v-if="!isMobileMenuOpen" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7h16M4 12h16M10 17h10" />
          </svg>
          <svg v-else class="w-5 h-5 text-brand-neon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Subtle Scroll Progress Hairline -->
      <div
        v-if="isScrolled"
        class="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-brand-electric via-brand-neon to-brand-cyan transition-all duration-150"
        :style="{ width: `${scrollProgress}%` }"
      ></div>
    </div>

    <!-- Clean Mobile Drawer -->
    <transition
      enter-active-class="transition duration-250 ease-out"
      enter-from-class="opacity-0 -translate-y-3 scale-[0.98]"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 -translate-y-3 scale-[0.98]"
    >
      <div
        v-if="isMobileMenuOpen"
        class="md:hidden mt-2 mx-auto max-w-5xl rounded-2xl bg-brand-darkest/95 backdrop-blur-xl border border-white/10 p-4 space-y-1.5 shadow-2xl"
      >
        <button
          v-for="item in navLinks"
          :key="item.href"
          @click="scrollTo(item.href); isMobileMenuOpen = false"
          :class="[
            'w-full flex items-center justify-between py-2.5 px-3.5 rounded-xl text-sm font-medium transition-colors',
            activeSection === item.sectionId
              ? 'bg-brand-electric/15 text-brand-neon border border-brand-neon/30'
              : 'text-slate-300 hover:text-white hover:bg-white/5'
          ]"
        >
          <span>{{ item.label }}</span>
          <span
            v-if="activeSection === item.sectionId"
            class="w-1.5 h-1.5 rounded-full bg-brand-neon shadow-[0_0_8px_#00D4FF]"
          ></span>
        </button>

        <div class="pt-2.5 mt-2 border-t border-white/10">
          <a
            href="#contact"
            @click.prevent="scrollTo('#contact'); isMobileMenuOpen = false"
            class="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-electric to-brand-neon text-white font-semibold text-xs uppercase tracking-wider shadow-glow-sm"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const activeSection = ref('hero')
const scrollProgress = ref(0)

const navLinks = [
  { label: 'Home', href: '#hero', sectionId: 'hero' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Services', href: '#services', sectionId: 'services' },
  { label: 'Process', href: '#process', sectionId: 'process' },
  { label: 'Portfolio', href: '#portfolio', sectionId: 'portfolio' }
]

const handleScroll = () => {
  const scrollY = window.scrollY
  isScrolled.value = scrollY > 36

  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0

  const sections = ['hero', 'about', 'services', 'why-us', 'process', 'portfolio', 'contact']
  const scrollPosition = scrollY + 200

  for (const sectionId of sections) {
    const el = document.getElementById(sectionId)
    if (el) {
      const top = el.offsetTop
      const height = el.offsetHeight
      if (scrollPosition >= top && scrollPosition < top + height) {
        activeSection.value = sectionId === 'why-us' ? 'services' : sectionId
      }
    }
  }
}

const { scrollTo: lenisScrollTo } = useLenis()

const scrollTo = (hash) => {
  lenisScrollTo(hash, -84)
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
