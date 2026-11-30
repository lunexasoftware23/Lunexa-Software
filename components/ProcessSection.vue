<template>
  <section id="process" class="relative py-28 overflow-hidden">
    <!-- Ambient Radial Glows -->
    <div class="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] bg-brand-electric/10 rounded-full blur-[150px]"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

      <!-- Section Header -->
      <div data-reveal="up" class="relative text-center max-w-3xl mx-auto mb-16">
        <span class="absolute -top-12 left-1/2 -translate-x-1/2 text-7xl sm:text-9xl font-black text-white/[0.03] select-none pointer-events-none tracking-widest font-mono whitespace-nowrap uppercase">
          PROCESS
        </span>
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-card border border-brand-neon/30 text-brand-neon text-xs font-mono tracking-wider uppercase mb-4 shadow-glow-sm">
          <span class="w-2 h-2 rounded-full bg-brand-neon animate-ping"></span>
          Engineering Lifecycle
        </div>
        <h2 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Our Development <span class="text-gradient-cyan glow-text-cyan">Process</span>
        </h2>
        <p class="mt-4 text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
          A disciplined, step-by-step agile pipeline engineered to transform complex concepts into production-grade software.
        </p>
        <div class="w-20 h-1 bg-gradient-to-r from-brand-electric to-brand-neon mx-auto mt-6 rounded-full"></div>
      </div>

      <!-- Step-by-Step Vertical Cyber Timeline -->
      <div
        class="relative max-w-5xl mx-auto"
        @mouseenter="isPaused = true"
        @mouseleave="isPaused = false"
      >
        <!-- Central Glowing Spine (Desktop) / Left Spine (Mobile) -->
        <div class="absolute top-4 bottom-4 left-5 md:left-1/2 md:-translate-x-1/2 w-[2px] bg-brand-border/50">
          <div
            class="w-full bg-gradient-to-b from-brand-electric via-brand-neon to-brand-cyan shadow-[0_0_14px_rgba(0,212,255,0.7)] transition-all duration-700 ease-out"
            :style="{ height: `${((activeStep + 1) / steps.length) * 100}%` }"
          ></div>
        </div>

        <div class="space-y-10 sm:space-y-12">
          <div
            v-for="(step, idx) in steps"
            :key="step.number"
            :data-reveal="idx % 2 === 0 ? 'left' : 'right'"
            :data-delay="idx * 90"
            class="relative flex items-start md:items-center"
            @mouseenter="activeStep = idx"
          >
            <!-- Timeline Orbital Node -->
            <button
              type="button"
              @click="selectStep(idx)"
              :aria-label="`Select step ${step.number}: ${step.title}`"
              :class="[
                'absolute left-5 md:left-1/2 -translate-x-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-extrabold transition-all duration-500 border-2',
                activeStep === idx
                  ? 'bg-brand-darkest border-brand-neon text-brand-neon scale-115 shadow-[0_0_24px_rgba(0,212,255,0.7)]'
                  : idx < activeStep
                    ? 'bg-brand-navy border-brand-neon/60 text-brand-cyan'
                    : 'bg-brand-darkest border-brand-border text-gray-400 hover:border-brand-neon/60'
              ]"
            >
              <span
                v-if="activeStep === idx"
                class="pointer-events-none absolute inset-0 rounded-full border border-brand-neon animate-ping opacity-60"
              ></span>
              {{ step.number }}
            </button>

            <!-- Step Content Block (Alternating Left / Right on Desktop) -->
            <div
              :class="[
                'w-full pl-16 md:pl-0 md:w-[calc(50%-2.75rem)]',
                idx % 2 === 0 ? 'md:mr-auto md:pr-2' : 'md:ml-auto md:pl-2'
              ]"
            >
              <div
                @click="selectStep(idx)"
                :class="[
                  'cursor-pointer rounded-2xl p-6 transition-all duration-500 border relative overflow-hidden group',
                  activeStep === idx
                    ? 'glass-panel-glow border-brand-neon/60 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.85),0_0_28px_rgba(0,212,255,0.22)] -translate-y-0.5'
                    : 'glass-panel border-brand-border/70 hover:border-brand-neon/40 opacity-85 hover:opacity-100'
                ]"
              >
                <!-- Active Top Laser Bar -->
                <div
                  :class="[
                    'absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-electric via-brand-neon to-brand-cyan transition-opacity duration-500',
                    activeStep === idx ? 'opacity-100' : 'opacity-0'
                  ]"
                ></div>

                <div class="flex items-center justify-between gap-3 mb-3">
                  <div class="inline-flex items-center gap-2">
                    <span class="text-[11px] font-mono uppercase tracking-widest text-brand-neon font-bold">
                      Phase {{ step.number }} / 06
                    </span>
                    <span
                      v-if="activeStep === idx"
                      class="px-2 py-0.5 rounded-full bg-brand-neon/15 border border-brand-neon/40 text-[10px] font-mono text-brand-neon uppercase"
                    >
                      Active
                    </span>
                  </div>
                  <div
                    :class="[
                      'w-9 h-9 rounded-xl flex items-center justify-center border transition-all duration-300',
                      activeStep === idx
                        ? 'bg-brand-electric/20 border-brand-neon/50 text-brand-neon scale-105'
                        : 'bg-brand-cardLight/80 border-brand-border text-brand-cyan group-hover:border-brand-neon/40'
                    ]"
                    v-html="step.iconSvg"
                  ></div>
                </div>

                <h3 class="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-brand-cyan transition-colors">
                  {{ step.title }}
                </h3>

                <p class="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4">
                  {{ step.description }}
                </p>

                <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-brand-border/40">
                  <span class="text-[10px] font-mono uppercase tracking-wider text-brand-textMuted">
                    Deliverable
                  </span>
                  <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-navy/85 border border-brand-border text-xs font-medium text-gray-200">
                    <span class="w-1.5 h-1.5 rounded-full bg-brand-neon"></span>
                    {{ step.output }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const activeStep = ref(0)
const isPaused = ref(false)
let cycleTimer = null

const steps = [
  {
    number: '01',
    shortTitle: 'Discover',
    title: 'Discover & Understand',
    description: 'We analyze your core business objectives, technical constraints, target users, and functional requirements to establish a clear project vision.',
    output: 'System Scope & Architecture Blueprint',
    iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>`
  },
  {
    number: '02',
    shortTitle: 'Plan',
    title: 'Plan & Strategize',
    description: 'We construct detailed roadmaps, define technological stacks, establish data schemas, and formulate sprint milestones with precision estimation.',
    output: 'Sprint Roadmap & Data Schema Specs',
    iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>`
  },
  {
    number: '03',
    shortTitle: 'Design',
    title: 'Design & Prototype',
    description: 'Our designers craft intuitive, accessible user experiences, high-fidelity wireframes, interactive design prototypes, and design systems.',
    output: 'Figma Clickable Prototype & UI Kit',
    iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>`
  },
  {
    number: '04',
    shortTitle: 'Develop',
    title: 'Develop & Implement',
    description: 'Our engineering specialists write clean, modular, and maintainable code backed by continuous integration and automated quality pipelines.',
    output: 'Production-Grade Source Codebase',
    iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>`
  },
  {
    number: '05',
    shortTitle: 'Test',
    title: 'Test & Optimize',
    description: 'Comprehensive QA testing covering unit tests, integration benchmarks, security penetration auditing, and performance tuning.',
    output: 'Security Audit & QA Verification',
    iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
  },
  {
    number: '06',
    shortTitle: 'Launch',
    title: 'Launch & Support',
    description: 'Seamless cloud deployment, store distribution, live telemetry monitoring, and ongoing technical maintenance and upgrades.',
    output: 'Live Deployment & 24/7 SLA Support',
    iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>`
  }
]

const selectStep = (index) => {
  activeStep.value = index
}

onMounted(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  cycleTimer = setInterval(() => {
    if (!isPaused.value) {
      activeStep.value = (activeStep.value + 1) % steps.length
    }
  }, 3000)
})

onBeforeUnmount(() => {
  if (cycleTimer) clearInterval(cycleTimer)
})
</script>
