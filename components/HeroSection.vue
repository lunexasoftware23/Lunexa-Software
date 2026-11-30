<template>
  <section id="hero" class="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden">
    <!-- Ambient Radial Glows -->
    <div class="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 w-[780px] h-[780px] bg-brand-electric/20 rounded-full blur-[150px]"></div>
    <div class="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-brand-neon/10 rounded-full blur-[130px]"></div>
    <div class="pointer-events-none absolute bottom-0 left-1/4 w-[360px] h-[360px] bg-blue-600/10 rounded-full blur-[110px]"></div>
    <div class="pointer-events-none absolute bottom-10 right-1/4 w-[320px] h-[320px] bg-indigo-500/10 rounded-full blur-[110px]"></div>

    <!-- Subtle Futuristic Orbital HUD Rings behind centered content -->
    <div class="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] sm:w-[760px] sm:h-[760px] rounded-full border border-brand-neon/[0.08] animate-spin" style="animation-duration: 60s;"></div>
    <div class="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] sm:w-[560px] sm:h-[560px] rounded-full border border-dashed border-brand-electric/[0.12] animate-spin" style="animation-duration: 38s; animation-direction: reverse;"></div>

    <!-- Interactive Cyber Particle Network Canvas -->
    <CyberParticles />

    <div class="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div class="flex flex-col items-center justify-center text-center space-y-7">

        <!-- Top Cyber Badges -->
        <div data-reveal="up" data-delay="100" class="flex flex-wrap items-center justify-center gap-3">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-electric/15 border border-brand-neon/40 shadow-glow-sm backdrop-blur-md">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-neon opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-brand-neon"></span>
            </span>
            <span class="text-xs font-semibold text-brand-neon tracking-wider uppercase">Enterprise Grade</span>
          </div>

          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 backdrop-blur-md">
            <svg class="w-3.5 h-3.5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span class="text-xs font-semibold text-indigo-300 tracking-wider uppercase">ISO Standards Compliant</span>
          </div>

          <div class="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-card/80 border border-brand-border text-gray-300 text-xs font-mono backdrop-blur-md">
            <span class="text-brand-neon">#</span> Next-Gen Tech Stack
          </div>
        </div>

        <!-- Brand Kicker -->
        <div class="flex items-center justify-center gap-3 text-brand-cyan text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase font-mono">
          <span class="inline-block w-8 sm:w-12 h-[1px] bg-gradient-to-l from-brand-neon to-transparent"></span>
          <span>WELCOME TO LUNEXA SOFTWARE (PVT) LTD</span>
          <span class="inline-block w-8 sm:w-12 h-[1px] bg-gradient-to-r from-brand-neon to-transparent"></span>
        </div>

        <!-- Main Heading -->
        <h1 data-reveal="up" data-delay="180" class="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] max-w-4xl">
          BUILDING THE FUTURE <br class="hidden sm:block" />
          <span class="text-gradient-cyan glow-text-cyan">THROUGH TECHNOLOGY.</span>
        </h1>

        <!-- Subheading -->
        <p data-reveal="up" data-delay="260" class="text-base sm:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed">
          We transform innovative ideas into powerful digital solutions. From mobile applications to enterprise software,
          <span class="text-white font-semibold">Lunexa Software</span> delivers technology that drives businesses forward.
        </p>

        <!-- Action Buttons -->
        <div data-reveal="up" data-delay="340" class="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="#services"
            @click.prevent="scrollTo('#services')"
            class="relative inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-bold uppercase tracking-wider text-white overflow-hidden group shadow-glow-md hover:shadow-glow-lg transition-all duration-300"
          >
            <span class="absolute inset-0 bg-gradient-to-r from-brand-electric via-blue-600 to-brand-neon group-hover:scale-105 transition-transform duration-300"></span>
            <span class="absolute inset-0 bg-black/10"></span>
            <span class="relative z-10 flex items-center gap-2.5">
              Explore Our Services
              <svg class="w-4 h-4 group-hover:translate-x-1.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
              </svg>
            </span>
          </a>

          <a
            href="#contact"
            @click.prevent="scrollTo('#contact')"
            class="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-wider text-gray-200 bg-brand-card/80 hover:bg-brand-cardLight border border-brand-border hover:border-brand-neon/60 backdrop-blur-md transition-all duration-300 hover:text-white hover:shadow-glow-sm"
          >
            <span class="flex items-center gap-2">
              Let's Talk
              <span class="w-2 h-2 rounded-full bg-brand-neon"></span>
            </span>
          </a>
        </div>

        <!-- Centered Glassmorphic Metric Highlights -->
        <div data-reveal="scale" data-delay="420" class="w-full max-w-3xl pt-4">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 rounded-2xl glass-panel px-6 py-5 sm:divide-x sm:divide-brand-border/60">
            <div class="flex flex-col items-center justify-center sm:px-4">
              <div class="text-2xl sm:text-3xl font-extrabold text-white font-mono flex items-baseline">
                99.9<span class="text-brand-neon text-xl ml-0.5">%</span>
              </div>
              <div class="text-[11px] sm:text-xs uppercase tracking-wider text-brand-textMuted font-medium mt-1">
                Reliability & Uptime
              </div>
            </div>

            <div class="flex flex-col items-center justify-center sm:px-4">
              <div class="text-2xl sm:text-3xl font-extrabold text-white font-mono flex items-baseline">
                100<span class="text-brand-electric text-xl ml-0.5">%</span>
              </div>
              <div class="text-[11px] sm:text-xs uppercase tracking-wider text-brand-textMuted font-medium mt-1">
                Bespoke Solutions
              </div>
            </div>

            <div class="flex flex-col items-center justify-center sm:px-4">
              <div class="text-2xl sm:text-3xl font-extrabold text-white font-mono flex items-baseline">
                24/7
              </div>
              <div class="text-[11px] sm:text-xs uppercase tracking-wider text-brand-textMuted font-medium mt-1">
                Dedicated Support
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- Subtle Bottom Scroll Indicator -->
    <a
      href="#about"
      @click.prevent="scrollTo('#about')"
      aria-label="Scroll to About section"
      class="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-brand-textMuted hover:text-brand-neon transition-colors duration-300 group"
    >
      <span class="text-[10px] font-mono uppercase tracking-[0.25em]">Explore</span>
      <svg class="w-4 h-4 animate-bounce text-brand-neon/80 group-hover:text-brand-neon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </a>
  </section>
</template>

<script setup>
const { scrollTo: lenisScrollTo } = useLenis()

const scrollTo = (hash) => {
  lenisScrollTo(hash, -80)
}
</script>
