<template>
  <footer class="relative overflow-hidden pt-20 pb-10">
    <!-- Ambient Radial Glows -->
    <div class="pointer-events-none absolute -bottom-28 left-1/2 -translate-x-1/2 w-[720px] h-[340px] bg-brand-electric/15 rounded-full blur-[150px]"></div>
    <div class="pointer-events-none absolute bottom-10 right-10 w-[300px] h-[300px] bg-brand-neon/10 rounded-full blur-[120px]"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

      <!-- Mini Startup CTA Banner -->
      <div
        data-reveal="scale"
        class="mb-16 rounded-3xl p-[1px] bg-gradient-to-r from-brand-neon/35 via-brand-electric/30 to-brand-cyan/20 shadow-card-glow"
      >
        <div class="rounded-[23px] glass-panel px-6 py-8 sm:px-10 sm:py-9 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div class="text-center lg:text-left space-y-1.5">
            <div class="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-brand-neon">
              <span class="w-1.5 h-1.5 rounded-full bg-brand-neon animate-ping"></span>
              Building Since 2023
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Ready to Build Your Next <span class="text-gradient-cyan">Digital Product?</span>
            </h3>
            <p class="text-xs sm:text-sm text-gray-400">
              Partner with Lunexa Software for mobile, web, gaming, POS, and custom cloud engineering.
            </p>
          </div>

          <div class="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href="#contact"
              @click.prevent="scrollTo('#contact')"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-electric to-brand-neon text-white text-xs font-bold uppercase tracking-wider shadow-glow-sm hover:shadow-glow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>Start a Project</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <a
              href="https://wa.me/94767881537"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-card/90 border border-brand-border hover:border-emerald-400/60 text-xs font-semibold uppercase tracking-wider text-gray-200 hover:text-emerald-300 hover:-translate-y-0.5 transition-all duration-300"
            >
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      <!-- Main Footer Columns -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-brand-border/40">

        <!-- Column 1: Brand & Bio -->
        <div data-reveal="up" data-delay="80" class="lg:col-span-4 space-y-5">
          <a href="#hero" class="inline-flex items-center gap-3 group" @click.prevent="scrollTo('#hero')">
            <div class="relative w-12 h-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-brand-cardLight to-brand-navy p-2 border border-brand-neon/40 shadow-glow-sm group-hover:shadow-glow-md group-hover:scale-105 transition-all duration-300">
              <img src="/lunexa.png" alt="Lunexa Software" class="w-full h-full object-contain filter drop-shadow-[0_0_8px_rgba(0,212,255,0.7)]" />
            </div>
            <div class="flex flex-col">
              <span class="font-extrabold text-xl tracking-wider text-white">
                LUNEXA <span class="text-brand-neon font-light text-base">SOFTWARE</span>
              </span>
              <span class="text-[11px] tracking-widest uppercase text-brand-textMuted font-mono -mt-1">Startup Since 2023</span>
            </div>
          </a>

          <p class="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm">
            Lunexa Software (Pvt) Ltd is a startup software company building innovative, reliable, and scalable digital solutions since 2023.
          </p>

          <!-- Social Media Icons -->
          <div class="flex items-center gap-3 pt-1">
            <!-- TikTok -->
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              class="w-10 h-10 rounded-xl bg-brand-card/90 hover:bg-brand-electric/25 border border-brand-border hover:border-brand-neon flex items-center justify-center text-gray-300 hover:text-brand-neon hover:-translate-y-1 transition-all duration-300"
            >
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1.04-.1z"/>
              </svg>
            </a>

            <!-- YouTube -->
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              class="w-10 h-10 rounded-xl bg-brand-card/90 hover:bg-red-600/20 border border-brand-border hover:border-red-400 flex items-center justify-center text-gray-300 hover:text-red-400 hover:-translate-y-1 transition-all duration-300"
            >
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>

            <!-- LinkedIn -->
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              class="w-10 h-10 rounded-xl bg-brand-card/90 hover:bg-brand-electric/25 border border-brand-border hover:border-brand-neon flex items-center justify-center text-gray-300 hover:text-brand-neon hover:-translate-y-1 transition-all duration-300"
            >
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>

            <!-- GitHub -->
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              class="w-10 h-10 rounded-xl bg-brand-card/90 hover:bg-brand-electric/25 border border-brand-border hover:border-brand-neon flex items-center justify-center text-gray-300 hover:text-brand-neon hover:-translate-y-1 transition-all duration-300"
            >
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Column 2: Quick Navigation -->
        <div data-reveal="up" data-delay="160" class="lg:col-span-2 space-y-4">
          <h4 class="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-brand-neon"></span>
            Navigation
          </h4>
          <ul class="space-y-2.5 text-xs text-gray-400">
            <li v-for="item in navItems" :key="item.href">
              <a
                :href="item.href"
                @click.prevent="scrollTo(item.href)"
                class="group inline-flex items-center gap-2 hover:text-brand-neon transition-all duration-200"
              >
                <span class="w-1 h-1 rounded-full bg-brand-neon/0 group-hover:bg-brand-neon transition-colors"></span>
                <span class="group-hover:translate-x-1 transition-transform duration-200">{{ item.label }}</span>
              </a>
            </li>
          </ul>
        </div>

        <!-- Column 3: Specialized Services -->
        <div data-reveal="up" data-delay="240" class="lg:col-span-3 space-y-4">
          <h4 class="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-brand-neon"></span>
            Specialized Services
          </h4>
          <ul class="space-y-2.5 text-xs text-gray-400">
            <li v-for="service in serviceItems" :key="service">
              <a
                href="#services"
                @click.prevent="scrollTo('#services')"
                class="group inline-flex items-center gap-2 hover:text-brand-neon transition-all duration-200"
              >
                <span class="w-1 h-1 rounded-full bg-brand-neon/0 group-hover:bg-brand-neon transition-colors"></span>
                <span class="group-hover:translate-x-1 transition-transform duration-200">{{ service }}</span>
              </a>
            </li>
          </ul>
        </div>

        <!-- Column 4: Contact Information -->
        <div data-reveal="up" data-delay="320" class="lg:col-span-3 space-y-4">
          <h4 class="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-brand-neon"></span>
            Contact Details
          </h4>
          <div class="space-y-3 text-xs text-gray-400">
            <p class="leading-relaxed">
              <strong class="text-white block font-medium">Headquarters:</strong>
              Kottawagama, Galle, Sri Lanka
            </p>
            <p>
              <strong class="text-white block font-medium">Direct Line:</strong>
              <a href="tel:0767881537" class="text-brand-cyan hover:text-brand-neon transition-colors">076 788 1537</a>
            </p>
            <p>
              <strong class="text-white block font-medium">Email:</strong>
              <a href="mailto:lunexasoftware23@gmail.com" class="text-brand-cyan hover:text-brand-neon transition-colors break-all">lunexasoftware23@gmail.com</a>
            </p>
            <div class="pt-1">
              <a
                href="https://wa.me/94767881537"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 hover:border-emerald-400/60 text-[11px] font-mono text-emerald-400 transition-colors"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                WhatsApp Online: 076 788 1537
              </a>
            </div>
          </div>
        </div>

      </div>

      <!-- Subtle Oversized Watermark Wordmark -->
      <div class="pointer-events-none select-none text-center overflow-hidden pt-6 pb-2">
        <span class="text-5xl sm:text-7xl md:text-8xl font-black tracking-[0.28em] text-white/[0.025] font-mono uppercase">
          LUNEXA
        </span>
      </div>

      <!-- Bottom Bar: Copyright & Back to Top -->
      <div class="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
        <div>
          &copy; 2026 Lunexa Software (Pvt) Ltd. All Rights Reserved.
        </div>

        <div class="flex items-center gap-6">
          <span class="text-brand-textMuted text-[11px] hidden sm:inline">
            INNOVATION. TECHNOLOGY. INFINITE POSSIBILITIES.
          </span>
          <button
            @click="scrollTo('#hero')"
            class="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-card/70 border border-brand-border hover:border-brand-neon/50 text-brand-neon hover:text-white transition-all duration-300"
          >
            <span>Back to top</span>
            <svg class="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>

    </div>
  </footer>
</template>

<script setup>
const { scrollTo: lenisScrollTo } = useLenis()

const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Our Process', href: '#process' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' }
]

const serviceItems = [
  'Mobile App Development',
  'Web Development',
  'Game Development',
  'POS Systems',
  'Custom Software Development',
  'Cloud & DevOps Architecture'
]

const scrollTo = (hash) => {
  lenisScrollTo(hash, -80)
}
</script>
