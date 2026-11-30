<template>
  <section id="why-us" class="relative py-28 overflow-hidden">
    <!-- Ambient Radial Glows -->
    <div class="pointer-events-none absolute top-1/3 -left-24 w-[480px] h-[480px] bg-brand-electric/15 rounded-full blur-[140px]"></div>
    <div class="pointer-events-none absolute bottom-10 right-0 w-[480px] h-[480px] bg-brand-neon/10 rounded-full blur-[140px]"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <!-- Section Header -->
      <div data-reveal="up" class="relative text-center max-w-3xl mx-auto mb-20">
        <span class="absolute -top-12 left-1/2 -translate-x-1/2 text-6xl sm:text-9xl font-black text-white/[0.03] select-none pointer-events-none tracking-widest font-mono whitespace-nowrap uppercase">
          WHY CHOOSE
        </span>
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-card border border-brand-neon/30 text-brand-neon text-xs font-mono tracking-wider uppercase mb-4 shadow-glow-sm">
          <span class="w-2 h-2 rounded-full bg-brand-neon"></span>
          Engineering Advantage
        </div>
        <h2 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Why Choose <span class="text-gradient-cyan">Lunexa Software?</span>
        </h2>
        <p class="mt-4 text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
          We combine cutting-edge software architecture with meticulous engineering discipline to build digital platforms that scale effortlessly.
        </p>
        <div class="w-20 h-1 bg-gradient-to-r from-brand-electric to-brand-neon mx-auto mt-6 rounded-full"></div>
      </div>

      <!-- Main Interactive Matrix & Pillars -->
      <div data-reveal="up" data-delay="120" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        <!-- Left: 6 Core Pillars Grid -->
        <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <div
            v-for="(pillar, idx) in pillars"
            :key="pillar.title"
            class="p-6 rounded-2xl glass-panel-glow border border-brand-border hover:border-brand-neon transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div class="flex items-center justify-between mb-4">
                <div class="w-10 h-10 rounded-xl bg-brand-electric/20 border border-brand-neon/30 flex items-center justify-center text-brand-neon group-hover:scale-110 group-hover:bg-brand-electric group-hover:text-white transition-all shadow-glow-sm" v-html="pillar.iconSvg"></div>
                <span class="text-xs font-mono text-gray-500 group-hover:text-brand-cyan transition-colors">0{{ idx + 1 }}</span>
              </div>
              <h3 class="text-base font-bold text-white mb-2 group-hover:text-brand-cyan transition-colors">
                {{ pillar.title }}
              </h3>
              <p class="text-gray-400 text-xs leading-relaxed">
                {{ pillar.description }}
              </p>
            </div>
            
            <div class="mt-4 pt-3 border-t border-brand-border/40 flex items-center justify-between text-[11px] font-mono text-brand-textMuted">
              <span>{{ pillar.spec }}</span>
              <span class="text-brand-neon font-bold">VERIFIED</span>
            </div>
          </div>

        </div>

        <!-- Right: Real-Time Architecture Diagnostics Console -->
        <div class="lg:col-span-5 flex flex-col">
          <div class="h-full rounded-3xl p-6 sm:p-8 glass-panel border border-brand-neon/40 shadow-glow-sm flex flex-col justify-between bg-gradient-to-b from-brand-card/90 to-brand-darkest/95">
            
            <!-- Console Header -->
            <div>
              <div class="flex items-center justify-between pb-4 border-b border-brand-border">
                <div class="flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-brand-neon animate-ping"></span>
                  <span class="text-xs font-mono text-white font-bold tracking-wider uppercase">LUNEXA QA MATRIX</span>
                </div>
                <span class="text-[11px] font-mono text-green-400 bg-green-500/10 px-2 py-0.5 rounded-md border border-green-500/20">ALL SYSTEMS OPTIMAL</span>
              </div>

              <!-- Interactive Diagnostic Bars -->
              <div class="space-y-5 my-6">
                <div>
                  <div class="flex justify-between text-xs font-mono mb-1.5">
                    <span class="text-gray-300">Architecture Scalability</span>
                    <span class="text-brand-neon font-bold">100% Modularity</span>
                  </div>
                  <div class="w-full h-2 rounded-full bg-brand-navy border border-brand-border overflow-hidden">
                    <div class="h-full bg-gradient-to-r from-brand-electric to-brand-neon rounded-full" style="width: 100%"></div>
                  </div>
                </div>

                <div>
                  <div class="flex justify-between text-xs font-mono mb-1.5">
                    <span class="text-gray-300">Code Quality & Type Safety</span>
                    <span class="text-cyan-400 font-bold">Strict TypeScript / Lint</span>
                  </div>
                  <div class="w-full h-2 rounded-full bg-brand-navy border border-brand-border overflow-hidden">
                    <div class="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" style="width: 98%"></div>
                  </div>
                </div>

                <div>
                  <div class="flex justify-between text-xs font-mono mb-1.5">
                    <span class="text-gray-300">Security & ISO Compliance</span>
                    <span class="text-indigo-400 font-bold">Zero-Trust Protocol</span>
                  </div>
                  <div class="w-full h-2 rounded-full bg-brand-navy border border-brand-border overflow-hidden">
                    <div class="h-full bg-gradient-to-r from-indigo-500 to-brand-neon rounded-full" style="width: 99%"></div>
                  </div>
                </div>

                <div>
                  <div class="flex justify-between text-xs font-mono mb-1.5">
                    <span class="text-gray-300">Cross-Platform Responsiveness</span>
                    <span class="text-green-400 font-bold">Mobile, Tablet, Desktop</span>
                  </div>
                  <div class="w-full h-2 rounded-full bg-brand-navy border border-brand-border overflow-hidden">
                    <div class="h-full bg-gradient-to-r from-green-500 to-cyan-300 rounded-full" style="width: 100%"></div>
                  </div>
                </div>
              </div>

              <!-- Standards Checklist -->
              <div class="p-4 rounded-xl bg-brand-navy/60 border border-brand-border/60 space-y-2">
                <div class="flex items-center gap-2 text-xs text-gray-300">
                  <svg class="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                  <span>Clean Architecture with separation of concerns</span>
                </div>
                <div class="flex items-center gap-2 text-xs text-gray-300">
                  <svg class="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                  <span>Automated CI/CD deployment workflows</span>
                </div>
                <div class="flex items-center gap-2 text-xs text-gray-300">
                  <svg class="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                  <span>Bespoke codebase tailored exclusively to your vision</span>
                </div>
              </div>
            </div>

            <!-- Bottom CTA Link -->
            <div class="pt-6 mt-6 border-t border-brand-border">
              <a
                href="#contact"
                class="w-full py-3 px-4 rounded-xl bg-brand-electric/20 hover:bg-brand-electric/30 border border-brand-neon/40 text-brand-neon hover:text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300"
              >
                <span>Partner With Our Engineering Team</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </a>
            </div>

          </div>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
const pillars = [
  {
    title: 'Innovative Technology',
    description: 'Adopting next-generation tech stacks, micro-frontends, reactive pipelines and cloud-native standards.',
    spec: 'MODERN STACK',
    iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`
  },
  {
    title: 'Professional Development',
    description: 'Disciplined code reviews, strict static analysis, complete test suites, and transparent sprint cycles.',
    spec: 'CLEAN ARCHITECTURE',
    iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>`
  },
  {
    title: 'Custom-Built Solutions',
    description: 'Zero cookie-cutter templates. Every system is purpose-built to fit your business workflows exactly.',
    spec: '100% BESPOKE',
    iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"/></svg>`
  },
  {
    title: 'Modern & Scalable Architecture',
    description: 'Designed for high throughput, effortless vertical and horizontal scaling, and zero single point of failure.',
    spec: 'HIGH AVAILABILITY',
    iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>`
  },
  {
    title: 'Reliable Support',
    description: 'Ongoing technical stewardship, continuous security patches, health telemetry and proactive maintenance.',
    spec: 'PROACTIVE SLA',
    iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`
  },
  {
    title: 'User-Focused Experiences',
    description: 'Fluid interfaces, accessible typography, sub-second interaction speed, and human-centric UI/UX design.',
    spec: 'INTUITIVE UX',
    iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
  }
]
</script>
