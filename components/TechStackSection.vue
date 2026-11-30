<template>
  <section id="tech-stack" class="relative py-28 overflow-hidden">
    <!-- Ambient Radial Glows -->
    <div class="pointer-events-none absolute top-1/3 left-1/4 w-[480px] h-[480px] bg-brand-electric/15 rounded-full blur-[140px]"></div>
    <div class="pointer-events-none absolute bottom-1/4 right-1/4 w-[440px] h-[440px] bg-brand-neon/10 rounded-full blur-[140px]"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

      <!-- Section Header -->
      <div data-reveal="up" class="relative text-center max-w-3xl mx-auto mb-14">
        <span class="absolute -top-12 left-1/2 -translate-x-1/2 text-6xl sm:text-9xl font-black text-white/[0.03] select-none pointer-events-none tracking-widest font-mono whitespace-nowrap uppercase">
          TECH STACK
        </span>
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-card border border-brand-neon/30 text-brand-neon text-xs font-mono tracking-wider uppercase mb-4 shadow-glow-sm">
          <span class="w-2 h-2 rounded-full bg-brand-neon animate-ping"></span>
          Languages & Tools
        </div>
        <h2 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Technologies That <span class="text-gradient-cyan glow-text-cyan">Power Our Builds</span>
        </h2>
        <p class="mt-4 text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
          From pixel-perfect UI/UX to distributed cloud infrastructure, we engineer with modern, battle-tested languages and tools.
        </p>
        <div class="w-20 h-1 bg-gradient-to-r from-brand-electric to-brand-neon mx-auto mt-6 rounded-full"></div>
      </div>

      <!-- Auto-Navigating Category Filter Tabs -->
      <div
        data-reveal="up"
        data-delay="100"
        class="flex flex-wrap items-center justify-center gap-2.5 mb-12"
        @mouseenter="isCategoryPaused = true"
        @mouseleave="isCategoryPaused = false"
      >
        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          @click="activeCategory = cat.id"
          :class="[
            'px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 border flex items-center gap-2',
            activeCategory === cat.id
              ? 'bg-gradient-to-r from-brand-electric to-brand-neon text-white border-brand-neon shadow-glow-sm scale-105'
              : 'bg-brand-card/70 text-gray-300 border-brand-border hover:border-brand-neon/50 hover:text-white'
          ]"
        >
          <span
            class="w-1.5 h-1.5 rounded-full transition-colors"
            :class="activeCategory === cat.id ? 'bg-white' : 'bg-brand-neon/60'"
          ></span>
          {{ cat.label }}
        </button>
      </div>

    </div>

    <!-- Full-Width Dual-Track Auto-Scrolling Logo Sliders -->
    <div data-reveal="up" data-delay="180" class="relative space-y-5">
      <!-- Edge Fade Masks -->
      <div class="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-36 bg-gradient-to-r from-brand-darkest to-transparent z-20"></div>
      <div class="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-36 bg-gradient-to-l from-brand-darkest to-transparent z-20"></div>

      <!-- Track 1: Scrolls Left -->
      <div class="overflow-hidden group">
        <div class="flex w-max gap-4 sm:gap-5 animate-marquee-left group-hover:[animation-play-state:paused]">
          <div
            v-for="(tech, idx) in trackOneItems"
            :key="`t1-${tech.name}-${idx}`"
            class="glass-panel-glow flex items-center gap-3.5 px-5 py-3.5 rounded-2xl min-w-[195px] sm:min-w-[220px] shrink-0"
          >
            <div class="w-10 h-10 rounded-xl bg-brand-navy/90 border border-brand-border/80 p-2 flex items-center justify-center shrink-0">
              <img
                :src="tech.logo"
                :alt="tech.name"
                loading="lazy"
                class="w-full h-full object-contain"
              />
            </div>
            <div class="min-w-0">
              <div class="text-sm font-bold text-white truncate">{{ tech.name }}</div>
              <div class="text-[10px] font-mono uppercase tracking-wider text-brand-cyan/90">{{ tech.categoryLabel }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Track 2: Scrolls Right -->
      <div class="overflow-hidden group">
        <div class="flex w-max gap-4 sm:gap-5 animate-marquee-right group-hover:[animation-play-state:paused]">
          <div
            v-for="(tech, idx) in trackTwoItems"
            :key="`t2-${tech.name}-${idx}`"
            class="glass-panel-glow flex items-center gap-3.5 px-5 py-3.5 rounded-2xl min-w-[195px] sm:min-w-[220px] shrink-0"
          >
            <div class="w-10 h-10 rounded-xl bg-brand-navy/90 border border-brand-border/80 p-2 flex items-center justify-center shrink-0">
              <img
                :src="tech.logo"
                :alt="tech.name"
                loading="lazy"
                class="w-full h-full object-contain"
              />
            </div>
            <div class="min-w-0">
              <div class="text-sm font-bold text-white truncate">{{ tech.name }}</div>
              <div class="text-[10px] font-mono uppercase tracking-wider text-brand-neon/90">{{ tech.categoryLabel }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const activeCategory = ref('all')
const isCategoryPaused = ref(false)
let autoCycleTimer = null

const categories = [
  { id: 'all', label: 'All Stack' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'devops', label: 'DevOps & Cloud' },
  { id: 'uiux', label: 'UI / UX' }
]

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

const technologies = [
  // Frontend
  { name: 'Vue.js', category: 'frontend', categoryLabel: 'Frontend', logo: `${DEVICON}/vuejs/vuejs-original.svg` },
  { name: 'Nuxt', category: 'frontend', categoryLabel: 'Frontend', logo: `${DEVICON}/nuxtjs/nuxtjs-original.svg` },
  { name: 'React', category: 'frontend', categoryLabel: 'Frontend', logo: `${DEVICON}/react/react-original.svg` },
  { name: 'Next.js', category: 'frontend', categoryLabel: 'Frontend', logo: `${DEVICON}/nextjs/nextjs-original.svg` },
  { name: 'TypeScript', category: 'frontend', categoryLabel: 'Frontend', logo: `${DEVICON}/typescript/typescript-original.svg` },
  { name: 'Tailwind CSS', category: 'frontend', categoryLabel: 'Frontend', logo: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
  { name: 'Flutter', category: 'frontend', categoryLabel: 'Frontend', logo: `${DEVICON}/flutter/flutter-original.svg` },

  // Backend
  { name: 'Node.js', category: 'backend', categoryLabel: 'Backend', logo: `${DEVICON}/nodejs/nodejs-original.svg` },
  { name: 'Python', category: 'backend', categoryLabel: 'Backend', logo: `${DEVICON}/python/python-original.svg` },
  { name: 'Go', category: 'backend', categoryLabel: 'Backend', logo: `${DEVICON}/go/go-original-wordmark.svg` },
  { name: 'Laravel', category: 'backend', categoryLabel: 'Backend', logo: `${DEVICON}/laravel/laravel-original.svg` },
  { name: 'Java', category: 'backend', categoryLabel: 'Backend', logo: `${DEVICON}/java/java-original.svg` },
  { name: '.NET Core', category: 'backend', categoryLabel: 'Backend', logo: `${DEVICON}/dotnetcore/dotnetcore-original.svg` },

  // Database
  { name: 'PostgreSQL', category: 'database', categoryLabel: 'Database', logo: `${DEVICON}/postgresql/postgresql-original.svg` },
  { name: 'MongoDB', category: 'database', categoryLabel: 'Database', logo: `${DEVICON}/mongodb/mongodb-original.svg` },
  { name: 'MySQL', category: 'database', categoryLabel: 'Database', logo: `${DEVICON}/mysql/mysql-original.svg` },
  { name: 'Redis', category: 'database', categoryLabel: 'Database', logo: `${DEVICON}/redis/redis-original.svg` },
  { name: 'Supabase', category: 'database', categoryLabel: 'Database', logo: `${DEVICON}/supabase/supabase-original.svg` },
  { name: 'Firebase', category: 'database', categoryLabel: 'Database', logo: `${DEVICON}/firebase/firebase-original.svg` },

  // DevOps & Cloud
  { name: 'Docker', category: 'devops', categoryLabel: 'DevOps', logo: `${DEVICON}/docker/docker-original.svg` },
  { name: 'Kubernetes', category: 'devops', categoryLabel: 'DevOps', logo: `${DEVICON}/kubernetes/kubernetes-original.svg` },
  { name: 'AWS', category: 'devops', categoryLabel: 'Cloud', logo: `${DEVICON}/amazonwebservices/amazonwebservices-original-wordmark.svg` },
  { name: 'Google Cloud', category: 'devops', categoryLabel: 'Cloud', logo: `${DEVICON}/googlecloud/googlecloud-original.svg` },
  { name: 'GitHub Actions', category: 'devops', categoryLabel: 'DevOps', logo: `${DEVICON}/githubactions/githubactions-original.svg` },
  { name: 'Nginx', category: 'devops', categoryLabel: 'DevOps', logo: `${DEVICON}/nginx/nginx-original.svg` },

  // UI / UX & Design
  { name: 'Figma', category: 'uiux', categoryLabel: 'UI / UX', logo: `${DEVICON}/figma/figma-original.svg` },
  { name: 'Illustrator', category: 'uiux', categoryLabel: 'UI / UX', logo: `${DEVICON}/illustrator/illustrator-plain.svg` },
  { name: 'Photoshop', category: 'uiux', categoryLabel: 'UI / UX', logo: `${DEVICON}/photoshop/photoshop-original.svg` },
  { name: 'Blender', category: 'uiux', categoryLabel: '3D / UI', logo: `${DEVICON}/blender/blender-original.svg` },
  { name: 'Unity', category: 'uiux', categoryLabel: 'Game Engine', logo: `${DEVICON}/unity/unity-original.svg` }
]

const filteredTech = computed(() => {
  if (activeCategory.value === 'all') return technologies
  return technologies.filter((t) => t.category === activeCategory.value)
})

const repeatForMarquee = (items) => {
  if (!items.length) return []
  const minItems = 12
  const repeats = Math.max(2, Math.ceil(minItems / items.length))
  return Array.from({ length: repeats }, () => items).flat()
}

const trackOneItems = computed(() => {
  const list = filteredTech.value
  const half = activeCategory.value === 'all' ? list.slice(0, Math.ceil(list.length / 2)) : list
  return repeatForMarquee(half)
})

const trackTwoItems = computed(() => {
  const list = filteredTech.value
  const half = activeCategory.value === 'all' ? list.slice(Math.ceil(list.length / 2)) : [...list].reverse()
  return repeatForMarquee(half)
})

onMounted(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  autoCycleTimer = setInterval(() => {
    if (!isCategoryPaused.value) {
      const idx = categories.findIndex((c) => c.id === activeCategory.value)
      activeCategory.value = categories[(idx + 1) % categories.length].id
    }
  }, 5500)
})

onBeforeUnmount(() => {
  if (autoCycleTimer) clearInterval(autoCycleTimer)
})
</script>

<style scoped>
@keyframes marqueeLeft {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-50%, 0, 0);
  }
}

@keyframes marqueeRight {
  0% {
    transform: translate3d(-50%, 0, 0);
  }
  100% {
    transform: translate3d(0, 0, 0);
  }
}

.animate-marquee-left {
  animation: marqueeLeft 38s linear infinite;
}

.animate-marquee-right {
  animation: marqueeRight 42s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .animate-marquee-left,
  .animate-marquee-right {
    animation: none;
  }
}
</style>
