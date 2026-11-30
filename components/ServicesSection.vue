<template>
  <section id="services" class="relative py-28 overflow-hidden">
    <!-- Ambient Glow Spots -->
    <div class="pointer-events-none absolute top-10 right-1/4 w-[500px] h-[500px] bg-brand-electric/15 rounded-full blur-[140px]"></div>
    <div class="pointer-events-none absolute bottom-10 left-1/4 w-[500px] h-[500px] bg-brand-neon/15 rounded-full blur-[140px]"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <!-- Section Header -->
      <div data-reveal="up" class="relative text-center max-w-3xl mx-auto mb-20">
        <span class="absolute -top-12 left-1/2 -translate-x-1/2 text-7xl sm:text-9xl font-black text-white/[0.03] select-none pointer-events-none tracking-widest font-mono whitespace-nowrap uppercase">
          SERVICE
        </span>
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-card border border-brand-neon/30 text-brand-neon text-xs font-mono tracking-wider uppercase mb-4 shadow-glow-sm">
          <span class="w-2 h-2 rounded-full bg-brand-neon animate-ping"></span>
          Our Specialized Capabilities
        </div>
        <h2 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Next-Gen <span class="text-gradient-cyan">Software Services</span>
        </h2>
        <p class="mt-4 text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
          Engineered for performance, designed for impact. We deliver future-ready solutions across mobile, web, gaming and enterprise ecosystems.
        </p>
        <div class="w-20 h-1 bg-gradient-to-r from-brand-electric to-brand-neon mx-auto mt-6 rounded-full"></div>
      </div>

      <!-- 6 Premium Service Cards Grid -->
      <div data-reveal="up" data-delay="120" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        <div
          v-for="(service, index) in services"
          :key="service.id"
          class="group relative rounded-3xl p-8 glass-panel border border-brand-border hover:border-brand-neon transition-all duration-500 hover:-translate-y-2 hover:shadow-card-glow flex flex-col justify-between overflow-hidden"
        >
          <!-- Corner Cyber Accent -->
          <div class="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-brand-neon/15 via-transparent to-transparent pointer-events-none"></div>
          <div class="absolute -bottom-10 -right-10 w-32 h-32 bg-brand-electric/10 rounded-full blur-2xl group-hover:bg-brand-neon/20 transition-all duration-500"></div>

          <div>
            <!-- Top Card Header: 3D-Style Icon & Service Index -->
            <div class="flex items-center justify-between mb-6">
              <div class="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-cardLight to-brand-navy p-3 border border-brand-neon/30 group-hover:border-brand-neon group-hover:shadow-glow-sm transition-all duration-300 flex items-center justify-center">
                <div class="text-brand-neon group-hover:scale-110 transition-transform duration-300" v-html="service.iconSvg"></div>
                <div class="absolute inset-0 rounded-2xl bg-brand-neon/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <span class="text-2xl font-black font-mono text-gray-700 group-hover:text-brand-cyan/60 transition-colors">
                0{{ index + 1 }}
              </span>
            </div>

            <!-- Service Title -->
            <h3 class="text-xl font-bold text-white mb-3 group-hover:text-brand-cyan transition-colors">
              {{ service.title }}
            </h3>

            <!-- Service Description -->
            <p class="text-gray-300 text-sm leading-relaxed mb-6 font-normal">
              {{ service.description }}
            </p>

            <!-- Tech Badges -->
            <div class="flex flex-wrap gap-2 mb-6">
              <span
                v-for="tag in service.tags"
                :key="tag"
                class="px-2.5 py-1 rounded-md bg-brand-navy/90 border border-brand-border/60 text-[11px] font-mono text-gray-300"
              >
                {{ tag }}
              </span>
            </div>
          </div>

          <!-- Bottom: Explore Service Link / Modal Trigger -->
          <div class="pt-4 border-t border-brand-border/40 flex items-center justify-between">
            <button
              @click="openModal(service)"
              class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-neon group-hover:text-white transition-colors"
            >
              <span>Explore Service</span>
              <svg class="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </button>
            <span class="w-2 h-2 rounded-full bg-brand-neon/40 group-hover:bg-brand-neon group-hover:shadow-glow-sm transition-all"></span>
          </div>
        </div>

      </div>

    </div>

    <!-- Interactive Service Detail Modal -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div v-if="activeService" class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
        <div class="relative w-full max-w-2xl rounded-3xl p-6 sm:p-8 glass-panel-glow border border-brand-neon bg-brand-darkest/95 shadow-2xl space-y-6">
          
          <!-- Close Button -->
          <button
            @click="activeService = null"
            class="absolute top-6 right-6 p-2 rounded-full bg-brand-card hover:bg-brand-cardLight border border-brand-border text-gray-300 hover:text-white"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>

          <!-- Modal Header -->
          <div class="flex items-center gap-4">
            <div class="w-14 h-14 rounded-2xl bg-brand-electric/20 border border-brand-neon flex items-center justify-center text-brand-neon shadow-glow-sm" v-html="activeService.iconSvg"></div>
            <div>
              <div class="text-xs font-mono text-brand-neon uppercase tracking-wider">Service Overview</div>
              <h3 class="text-2xl font-bold text-white">{{ activeService.title }}</h3>
            </div>
          </div>

          <!-- Description -->
          <p class="text-gray-300 text-sm sm:text-base leading-relaxed">
            {{ activeService.fullDetails }}
          </p>

          <!-- Capabilities Highlights -->
          <div>
            <h4 class="text-xs font-mono uppercase text-brand-cyan tracking-wider mb-3">Key Engineering Deliverables</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div
                v-for="item in activeService.deliverables"
                :key="item"
                class="flex items-center gap-2 p-2.5 rounded-xl bg-brand-navy/60 border border-brand-border/60 text-xs text-gray-200"
              >
                <svg class="w-4 h-4 text-brand-neon flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                <span>{{ item }}</span>
              </div>
            </div>
          </div>

          <!-- Modal Actions -->
          <div class="pt-4 border-t border-brand-border flex items-center justify-between">
            <button
              @click="activeService = null"
              class="px-5 py-2.5 rounded-full text-xs font-semibold text-gray-300 hover:text-white"
            >
              Close
            </button>
            <a
              href="#contact"
              @click="selectServiceForContact(activeService.title)"
              class="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-brand-electric to-brand-neon shadow-glow-sm hover:shadow-glow-md"
            >
              Request Consultation
            </a>
          </div>

        </div>
      </div>
    </transition>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const activeService = ref(null)

const openModal = (service) => {
  activeService.value = service
}

const selectServiceForContact = (serviceTitle) => {
  activeService.value = null
  const target = document.querySelector('#contact')
  if (target) {
    const navHeight = 80
    const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })
    // Emit event or dispatch to select field
    const selectElem = document.querySelector('#contact-service')
    if (selectElem) {
      selectElem.value = serviceTitle
      selectElem.dispatchEvent(new Event('change'))
    }
  }
}

const services = [
  {
    id: 'mobile-app',
    title: 'Mobile App Development',
    description: 'Build powerful, responsive and user-friendly mobile applications for Android and iOS platforms.',
    tags: ['Flutter', 'React Native', 'Android / iOS', 'Offline-First'],
    deliverables: [
      'Native & Cross-Platform Engine',
      'App Store & Play Store Deployment',
      'Biometric & Hardware Integration',
      'Ultra-Fast Offline Data Sync'
    ],
    fullDetails: 'We build high-performance mobile experiences utilizing state-of-the-art native and cross-platform frameworks. Every application is optimized for speed, intuitive touch navigation, secure offline caching, and seamless cloud synchronization.',
    iconSvg: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>`
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Create modern, responsive and high-performance websites and web applications tailored to business needs.',
    tags: ['Nuxt.js', 'Next.js', 'Tailwind CSS', 'Fast SSR'],
    deliverables: [
      'Server-Side Rendered (SSR) Architecture',
      'Enterprise Scalable Portals',
      'Lighthouse 95+ Performance Score',
      'SEO & Accessibility Optimized'
    ],
    fullDetails: 'From enterprise dashboards to high-converting marketing portals, we architect modern web applications with cutting-edge front-end stacks, sub-second load times, and fluid responsive design across all devices.',
    iconSvg: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>`
  },
  {
    id: 'game-dev',
    title: 'Game Development',
    description: 'Develop engaging, interactive and immersive gaming experiences using modern game development technologies.',
    tags: ['Unity 3D', 'Unreal Engine', 'WebGL', 'Physics Sim'],
    deliverables: [
      '2D & 3D Interactive Graphics',
      'Realistic Physics & Collision Models',
      'Cross-Platform Mobile & PC Engine',
      'Multiplayer & Cloud Leaderboards'
    ],
    fullDetails: 'Bring compelling visual worlds to life. We engineer interactive 2D and 3D games with fluid mechanics, realistic physics simulation, sound design integration, and seamless monetization loops.',
    iconSvg: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"/></svg>`
  },
  {
    id: 'pos-systems',
    title: 'POS Systems',
    description: 'Build intelligent Point of Sale systems that simplify sales, inventory, billing and business management.',
    tags: ['Cloud POS', 'Inventory Sync', 'Thermal Receipt', 'Multi-Store'],
    deliverables: [
      'Real-Time Multi-Branch Synchronization',
      'Automated Inventory & Low Stock Alerts',
      'Barcode, Printer & Cash Drawer APIs',
      'Executive Analytics & Tax Reports'
    ],
    fullDetails: 'Empower retail, restaurants, and wholesale businesses with intelligent POS software. Features touch-optimized cash register workflows, real-time stock deductions, multi-store sync, and offline resilience.',
    iconSvg: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>`
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    description: 'Develop customized software solutions designed around unique business requirements and workflows.',
    tags: ['Bespoke ERP', 'Workflow Automation', 'REST & GraphQL', 'Microservices'],
    deliverables: [
      'Tailored Enterprise Architecture',
      'Automated Business Process Engines',
      'Legacy System Modernization',
      'Comprehensive Role-Based Access (RBAC)'
    ],
    fullDetails: 'Every business has distinct operational requirements. We craft proprietary software architectures tailored exactly to your workflows, eliminating manual bottlenecks and connecting siloed systems.',
    iconSvg: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>`
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps Architecture',
    description: 'Deploy scalable, high-availability cloud architectures, CI/CD automation and secure enterprise infrastructures.',
    tags: ['Docker / K8s', 'AWS / GCP / Cloudflare', 'CI/CD Automation', 'Zero-Trust'],
    deliverables: [
      'Automated Blue-Green Deployments',
      'Zero-Downtime Auto-Scaling',
      'DDoS Mitigation & WAF Firewalls',
      '24/7 Monitoring & Telemetry'
    ],
    fullDetails: 'Ensure your digital assets remain fast, secure, and always accessible. We design hardened cloud architectures utilizing containerized microservices, automated pipelines, and continuous security monitoring.',
    iconSvg: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z"/></svg>`
  }
]
</script>
