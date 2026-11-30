<template>
  <section id="about" class="relative py-28 overflow-hidden">
    <!-- Background Accents -->
    <div class="pointer-events-none absolute top-1/2 left-0 w-[460px] h-[460px] bg-brand-electric/15 rounded-full blur-[140px]"></div>
    <div class="pointer-events-none absolute bottom-0 right-0 w-[460px] h-[460px] bg-brand-neon/10 rounded-full blur-[140px]"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

      <!-- Section Header -->
      <div data-reveal="up" class="relative text-center max-w-3xl mx-auto mb-20">
        <span class="absolute -top-12 left-1/2 -translate-x-1/2 text-6xl sm:text-9xl font-black text-white/[0.03] select-none pointer-events-none tracking-widest font-mono whitespace-nowrap uppercase">
          ABOUT US
        </span>
        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-card/90 border border-brand-neon/35 text-brand-neon text-xs font-mono tracking-wider uppercase mb-5 shadow-glow-sm backdrop-blur-md">
          <span class="w-2 h-2 rounded-full bg-brand-neon animate-pulse"></span>
          Who We Are &bull; Since 2023
        </div>
        <h2 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          A Tech Startup Building <span class="text-gradient-cyan glow-text-cyan">Future-Ready Software</span>
        </h2>
        <p class="mt-4 text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
          Founded in 2023, we combine startup agility with disciplined software engineering to turn bold ideas into scalable digital products.
        </p>
        <div class="w-24 h-1 bg-gradient-to-r from-brand-electric via-brand-neon to-brand-cyan mx-auto mt-6 rounded-full"></div>
      </div>

      <!-- Split Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">

        <!-- Left Side: Startup Story, Milestones & 4 Core Pillars -->
        <div data-reveal="left" data-delay="100" class="lg:col-span-6 space-y-7">
          <div class="space-y-4">
            <div class="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-brand-cyan">
              <span class="w-6 h-px bg-brand-neon"></span>
              Our Story Since 2023
            </div>
            <h3 class="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
              Startup Speed. <span class="text-brand-neon">Enterprise Precision.</span>
            </h3>
            <p class="text-gray-300 text-base leading-relaxed">
              <strong class="text-white">Lunexa Software (Pvt) Ltd</strong> is a dynamic startup software company established in <span class="text-brand-neon font-semibold">2023</span>. Driven by curiosity and modern engineering, we partner with ambitious businesses to craft innovative, reliable, and scalable mobile, web, gaming, and enterprise solutions.
            </p>
          </div>

          <!-- Startup Highlight Strip -->
          <div class="grid grid-cols-3 gap-3">
            <div class="glass-panel rounded-xl p-3.5 text-center border border-brand-neon/25">
              <div class="text-xl sm:text-2xl font-extrabold text-white font-mono">
                2023
              </div>
              <div class="text-[11px] uppercase tracking-wider text-brand-cyan font-medium mt-0.5">
                Founded Year
              </div>
            </div>
            <div class="glass-panel rounded-xl p-3.5 text-center border border-brand-border">
              <div class="text-xl sm:text-2xl font-extrabold text-white font-mono">
                Startup
              </div>
              <div class="text-[11px] uppercase tracking-wider text-brand-textMuted font-medium mt-0.5">
                Agile DNA
              </div>
            </div>
            <div class="glass-panel rounded-xl p-3.5 text-center border border-brand-border">
              <div class="text-xl sm:text-2xl font-extrabold text-white font-mono">
                360&deg;
              </div>
              <div class="text-[11px] uppercase tracking-wider text-brand-textMuted font-medium mt-0.5">
                Full-Stack Build
              </div>
            </div>
          </div>

          <!-- 4 Core Pillars -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <!-- Pillar 1: Innovation & Creativity -->
            <div class="glass-panel-glow p-5 rounded-2xl group transition-all duration-300">
              <div class="flex items-center justify-between mb-3.5">
                <div class="w-11 h-11 rounded-xl bg-brand-electric/20 border border-brand-neon/40 flex items-center justify-center text-brand-neon group-hover:scale-110 group-hover:bg-brand-electric group-hover:text-white transition-all shadow-glow-sm">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span class="text-[11px] font-mono text-brand-cyan/80 bg-brand-navy/80 px-2 py-0.5 rounded-md border border-brand-border">01</span>
              </div>
              <h4 class="text-white font-bold text-base mb-1.5">
                Innovation & Creativity
              </h4>
              <p class="text-gray-400 text-xs leading-relaxed">
                Fresh startup thinking and modern software paradigms built to give your business a competitive edge.
              </p>
            </div>

            <!-- Pillar 2: Quality & Reliability -->
            <div class="glass-panel-glow p-5 rounded-2xl group transition-all duration-300">
              <div class="flex items-center justify-between mb-3.5">
                <div class="w-11 h-11 rounded-xl bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-glow-sm">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span class="text-[11px] font-mono text-indigo-300/80 bg-brand-navy/80 px-2 py-0.5 rounded-md border border-brand-border">02</span>
              </div>
              <h4 class="text-white font-bold text-base mb-1.5">
                Quality & Reliability
              </h4>
              <p class="text-gray-400 text-xs leading-relaxed">
                Rigorous testing frameworks ensuring zero downtime and mission-critical dependability.
              </p>
            </div>

            <!-- Pillar 3: Modern Technology -->
            <div class="glass-panel-glow p-5 rounded-2xl group transition-all duration-300">
              <div class="flex items-center justify-between mb-3.5">
                <div class="w-11 h-11 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-600 group-hover:text-white transition-all shadow-glow-sm">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <span class="text-[11px] font-mono text-cyan-300/80 bg-brand-navy/80 px-2 py-0.5 rounded-md border border-brand-border">03</span>
              </div>
              <h4 class="text-white font-bold text-base mb-1.5">
                Modern Technology
              </h4>
              <p class="text-gray-400 text-xs leading-relaxed">
                Cloud-native architectures, microservices, and AI-accelerated stacks built for scale.
              </p>
            </div>

            <!-- Pillar 4: Customer-Focused -->
            <div class="glass-panel-glow p-5 rounded-2xl group transition-all duration-300">
              <div class="flex items-center justify-between mb-3.5">
                <div class="w-11 h-11 rounded-xl bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-400 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-glow-sm">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <span class="text-[11px] font-mono text-blue-300/80 bg-brand-navy/80 px-2 py-0.5 rounded-md border border-brand-border">04</span>
              </div>
              <h4 class="text-white font-bold text-base mb-1.5">
                Customer-Focused
              </h4>
              <p class="text-gray-400 text-xs leading-relaxed">
                Tailored software solutions designed around your business KPIs and long-term growth.
              </p>
            </div>

          </div>
        </div>

        <!-- Right Side: Futuristic Startup Dossier & Architecture Terminal -->
        <div data-reveal="right" data-delay="200" class="lg:col-span-6 relative">
          <!-- Subtle Back Glow -->
          <div class="pointer-events-none absolute -inset-4 bg-gradient-to-tr from-brand-electric/15 via-brand-neon/10 to-transparent rounded-3xl blur-2xl"></div>

          <div class="relative rounded-3xl p-[1px] bg-gradient-to-br from-brand-neon/40 via-brand-electric/25 to-white/5 shadow-2xl">
            <div class="rounded-[23px] bg-brand-darkest/95 backdrop-blur-xl p-6 sm:p-8 space-y-6">

              <!-- Terminal Header -->
              <div class="flex items-center justify-between pb-4 border-b border-brand-border/60">
                <div class="flex items-center gap-2">
                  <span class="w-3 h-3 rounded-full bg-red-500/80"></span>
                  <span class="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                  <span class="w-3 h-3 rounded-full bg-green-500/80"></span>
                  <span class="text-xs font-mono text-gray-400 ml-2">lunexa-startup.config.ts</span>
                </div>
                <div class="inline-flex items-center gap-1.5 text-[11px] font-mono text-brand-neon bg-brand-neon/10 px-2.5 py-0.5 rounded-full border border-brand-neon/30">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  EST. 2023 // ACTIVE
                </div>
              </div>

              <!-- Terminal Code Stream -->
              <div class="font-mono text-xs sm:text-sm space-y-2 text-gray-300 bg-brand-navy/60 p-4 sm:p-5 rounded-xl border border-brand-border/50 overflow-x-auto">
                <p class="text-gray-500">// Lunexa Software — Startup Engineering Profile</p>
                <p>
                  <span class="text-purple-400">const</span> <span class="text-blue-300">lunexa</span> = <span class="text-purple-400">new</span> <span class="text-yellow-300">SoftwareStartup</span>({
                </p>
                <p class="pl-4">
                  <span class="text-brand-cyan">since</span>: <span class="text-amber-300">2023</span>,
                </p>
                <p class="pl-4">
                  <span class="text-brand-cyan">stage</span>: <span class="text-green-300">'FAST_GROWING_TECH_STARTUP'</span>,
                </p>
                <p class="pl-4">
                  <span class="text-brand-cyan">standards</span>: <span class="text-green-300">'ISO_27001_COMPLIANT'</span>,
                </p>
                <p class="pl-4">
                  <span class="text-brand-cyan">security</span>: <span class="text-green-300">'AES_256_ZERO_TRUST'</span>,
                </p>
                <p class="pl-4">
                  <span class="text-brand-cyan">platforms</span>: [<span class="text-green-300">'Mobile'</span>, <span class="text-green-300">'Web'</span>, <span class="text-green-300">'Gaming'</span>, <span class="text-green-300">'POS'</span>]
                </p>
                <p>});</p>
                <p class="text-brand-neon pt-1 flex items-center gap-2">
                  <span>&gt;</span> Shipping next-gen products since 2023... <span class="animate-pulse">_</span>
                </p>
              </div>

              <!-- Live Telemetry Grid -->
              <div class="grid grid-cols-2 gap-4">
                <div class="p-3.5 rounded-xl bg-brand-navy/40 border border-brand-border hover:border-brand-neon/40 transition-colors">
                  <div class="text-[11px] text-brand-textMuted font-mono uppercase">Company Era</div>
                  <div class="text-sm font-bold text-white font-mono mt-1 flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-cyan-400"></span>
                    Startup Since 2023
                  </div>
                </div>
                <div class="p-3.5 rounded-xl bg-brand-navy/40 border border-brand-border hover:border-brand-neon/40 transition-colors">
                  <div class="text-[11px] text-brand-textMuted font-mono uppercase">Architecture</div>
                  <div class="text-sm font-bold text-white font-mono mt-1 flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-brand-neon"></span>
                    Microservices & Cloud
                  </div>
                </div>
              </div>

              <!-- Location & Headquarters Stamp -->
              <div class="p-4 rounded-xl bg-gradient-to-r from-brand-electric/15 via-brand-neon/5 to-transparent border border-brand-neon/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div class="text-[11px] font-mono uppercase text-brand-neon tracking-wider">Headquarters</div>
                  <div class="text-sm font-semibold text-white">Kottawagama, Galle, Sri Lanka</div>
                </div>
                <div class="sm:text-right">
                  <div class="text-[11px] font-mono uppercase text-gray-400 tracking-wider">Registration</div>
                  <div class="text-xs font-semibold text-brand-cyan">LUNEXA SOFTWARE (PVT) LTD</div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

    </div>
  </section>
</template>
