<template>
  <transition
    leave-active-class="transition-all duration-700 ease-out"
    leave-from-class="opacity-100 scale-100"
    leave-to-class="opacity-0 scale-105 pointer-events-none"
  >
    <div
      v-if="isVisible"
      class="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-darkest cyber-grid overflow-hidden select-none"
      aria-label="Loading Lunexa Software"
    >
      <!-- Ambient Radial Glows -->
      <div class="pointer-events-none absolute w-[520px] h-[520px] bg-brand-electric/20 rounded-full blur-[140px]"></div>
      <div class="pointer-events-none absolute w-[320px] h-[320px] bg-brand-neon/15 rounded-full blur-[110px]"></div>

      <!-- Subtle HUD Corner Brackets -->
      <div class="pointer-events-none absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-brand-neon/40 rounded-tl-md"></div>
      <div class="pointer-events-none absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-brand-neon/40 rounded-tr-md"></div>
      <div class="pointer-events-none absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-brand-neon/40 rounded-bl-md"></div>
      <div class="pointer-events-none absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-brand-neon/40 rounded-br-md"></div>

      <!-- Center Logo & Orbital HUD -->
      <div class="relative flex flex-col items-center">
        <div class="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center">
          <!-- Outer Rotating Ring -->
          <div
            class="absolute inset-0 rounded-full border border-brand-neon/30 border-t-brand-neon shadow-glow-sm animate-spin"
            style="animation-duration: 2.6s;"
          ></div>

          <!-- Inner Counter-Rotating Dashed Ring -->
          <div
            class="absolute inset-3 rounded-full border border-dashed border-brand-electric/50 animate-spin"
            style="animation-duration: 4s; animation-direction: reverse;"
          ></div>

          <!-- Pulsing Core Halo -->
          <div class="absolute inset-6 rounded-full bg-brand-neon/10 blur-xl animate-pulse"></div>

          <!-- Lunexa Logo Container -->
          <div class="relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-brand-card/85 backdrop-blur-md border border-brand-neon/40 p-3.5 flex items-center justify-center shadow-glow-md">
            <img
              src="/lunexa.png"
              alt="Lunexa Software Logo"
              class="w-full h-full object-contain filter drop-shadow-[0_0_12px_rgba(0,212,255,0.8)]"
            />
          </div>
        </div>

        <!-- Brand Title -->
        <div class="mt-7 flex items-baseline gap-2">
          <span class="text-2xl sm:text-3xl font-extrabold tracking-[0.22em] text-white">LUNEXA</span>
          <span class="text-xs sm:text-sm font-mono tracking-[0.25em] text-brand-neon uppercase">Software</span>
        </div>

        <!-- Laser Progress Bar & Telemetry -->
        <div class="mt-6 w-64 sm:w-72 space-y-2.5">
          <div class="h-1.5 w-full rounded-full bg-brand-card border border-brand-border overflow-hidden">
            <div
              class="h-full rounded-full bg-gradient-to-r from-brand-electric via-brand-neon to-brand-cyan shadow-[0_0_12px_rgba(0,212,255,0.85)] transition-all duration-100 ease-out"
              :style="{ width: `${progress}%` }"
            ></div>
          </div>

          <div class="flex items-center justify-between text-[11px] font-mono tracking-widest uppercase">
            <span class="text-brand-textMuted flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full bg-brand-neon animate-ping"></span>
              {{ statusText }}
            </span>
            <span class="text-brand-neon font-semibold">{{ Math.round(progress) }}%</span>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const isVisible = ref(true)
const progress = ref(0)
let timerId = null

const statusText = computed(() => {
  if (progress.value < 35) return 'Initializing Core'
  if (progress.value < 70) return 'Loading Modules'
  if (progress.value < 95) return 'Syncing Interface'
  return 'System Ready'
})

onMounted(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) {
    progress.value = 100
    isVisible.value = false
    return
  }

  document.body.style.overflow = 'hidden'

  const start = performance.now()
  const duration = 1150

  const tick = (now) => {
    const elapsed = now - start
    const ratio = Math.min(1, elapsed / duration)
    // Smooth ease-out curve
    progress.value = (1 - Math.pow(1 - ratio, 3)) * 100

    if (ratio < 1) {
      timerId = requestAnimationFrame(tick)
    } else {
      progress.value = 100
      setTimeout(() => {
        isVisible.value = false
        document.body.style.overflow = ''
      }, 220)
    }
  }

  timerId = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  if (timerId) cancelAnimationFrame(timerId)
  document.body.style.overflow = ''
})
</script>
