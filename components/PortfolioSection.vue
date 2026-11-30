<template>
  <section id="portfolio" class="relative py-28 overflow-hidden">
    <!-- Ambient Radial Glows -->
    <div class="pointer-events-none absolute top-1/4 right-0 w-[500px] h-[500px] bg-brand-electric/15 rounded-full blur-[140px]"></div>
    <div class="pointer-events-none absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-brand-neon/10 rounded-full blur-[140px]"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

      <!-- Section Header -->
      <div data-reveal="up" class="relative text-center max-w-3xl mx-auto mb-14">
        <span class="absolute -top-12 left-1/2 -translate-x-1/2 text-7xl sm:text-9xl font-black text-white/[0.03] select-none pointer-events-none tracking-widest font-mono whitespace-nowrap uppercase">
          PROJECTS
        </span>
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-card border border-brand-neon/30 text-brand-neon text-xs font-mono tracking-wider uppercase mb-4 shadow-glow-sm">
          <span class="w-2 h-2 rounded-full bg-brand-neon animate-ping"></span>
          Engineering Showcase
        </div>
        <h2 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Featured <span class="text-gradient-cyan glow-text-cyan">Projects & Systems</span>
        </h2>
        <p class="mt-4 text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
          Real-world web platforms, mobile apps, enterprise business software, and custom multiplayer game systems engineered by Lunexa.
        </p>
        <div class="w-20 h-1 bg-gradient-to-r from-brand-electric to-brand-neon mx-auto mt-6 rounded-full"></div>
      </div>

      <!-- Category Filter Pills -->
      <div data-reveal="up" data-delay="100" class="flex flex-wrap items-center justify-center gap-2.5 mb-12">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          @click="selectCategory(cat)"
          :class="[
            'px-4 sm:px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 border',
            activeCategory === cat
              ? 'bg-gradient-to-r from-brand-electric to-brand-neon text-white shadow-glow-sm border-brand-neon'
              : 'bg-brand-card/70 text-gray-300 hover:text-white hover:bg-brand-cardLight border-brand-border'
          ]"
        >
          <span>{{ cat }}</span>
          <span
            class="px-1.5 py-0.5 rounded-full text-[10px] font-mono"
            :class="activeCategory === cat ? 'bg-white/20 text-white' : 'bg-brand-navy text-brand-cyan'"
          >
            {{ getCategoryCount(cat) }}
          </span>
        </button>
      </div>

      <!-- Featured Interactive Spotlight Showcase -->
      <div
        v-if="selectedProject"
        data-reveal="scale"
        data-delay="160"
        class="mb-12 rounded-3xl p-[1px] bg-gradient-to-br from-brand-neon/35 via-brand-electric/25 to-white/5 shadow-2xl"
      >
        <div class="rounded-[23px] bg-brand-darkest/95 backdrop-blur-xl overflow-hidden">
          <div class="grid grid-cols-1 lg:grid-cols-12">

            <!-- Left Visual / Blueprint Stage -->
            <div class="lg:col-span-6 relative min-h-[320px] sm:min-h-[420px] bg-brand-navy/60 border-b lg:border-b-0 lg:border-r border-brand-border/60 flex flex-col justify-between p-5 sm:p-7 overflow-hidden">
              <div class="absolute inset-0 cyber-grid-dense opacity-35 pointer-events-none"></div>

              <!-- Top Stage Bar -->
              <div class="relative z-10 flex items-center justify-between gap-2 mb-4">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-darkest/90 border border-brand-neon/35 text-[11px] font-mono text-brand-neon">
                  <span class="w-1.5 h-1.5 rounded-full bg-brand-neon"></span>
                  PROJECT {{ selectedProject.number }} // {{ selectedProject.category }}
                </div>
                <span class="text-[11px] font-mono text-brand-textMuted bg-brand-darkest/80 px-2.5 py-1 rounded-md border border-brand-border">
                  {{ selectedProject.date }}
                </span>
              </div>

              <!-- Image Preview (When Project Has Image) -->
              <div
                v-if="selectedProject.image"
                class="relative z-10 flex-grow flex items-center justify-center rounded-2xl bg-brand-darkest/90 border border-brand-border/80 overflow-hidden p-3 group"
              >
                <img
                  :src="selectedProject.image"
                  :alt="selectedProject.title"
                  class="w-full h-64 sm:h-80 object-contain rounded-xl transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <!-- Alternative Blueprint / System Architecture Display (When No Image) -->
              <div
                v-else
                class="relative z-10 flex-grow rounded-2xl bg-brand-darkest/95 border border-brand-neon/30 p-5 sm:p-6 flex flex-col justify-between space-y-5 overflow-hidden"
              >
                <div class="flex items-center justify-between border-b border-brand-border/50 pb-3">
                  <div class="flex items-center gap-2">
                    <span class="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                    <span class="ml-2 text-[11px] font-mono text-brand-cyan">architecture-blueprint.sys</span>
                  </div>
                  <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-electric/20 text-brand-neon border border-brand-neon/30">
                    SYSTEM SPECS
                  </span>
                </div>

                <!-- Key Architecture Highlights -->
                <div class="space-y-2.5">
                  <div class="text-[11px] font-mono uppercase tracking-wider text-brand-textMuted">
                    Core Capabilities &amp; Modules
                  </div>
                  <div
                    v-for="(feature, fIdx) in selectedProject.features.slice(0, 4)"
                    :key="fIdx"
                    class="flex items-start gap-2.5 p-2.5 rounded-xl bg-brand-navy/60 border border-brand-border/50 text-xs text-gray-200"
                  >
                    <span class="font-mono text-[10px] text-brand-neon bg-brand-neon/10 px-1.5 py-0.5 rounded mt-0.5 shrink-0">
                      0{{ fIdx + 1 }}
                    </span>
                    <span class="leading-relaxed">{{ feature }}</span>
                  </div>
                </div>

                <!-- Bottom Blueprint Telemetry -->
                <div class="flex items-center justify-between pt-2 border-t border-brand-border/40 text-[11px] font-mono text-gray-400">
                  <span>BUILD: PRODUCTION_READY</span>
                  <span class="text-brand-neon">{{ selectedProject.techStack.length }} TECHNOLOGIES</span>
                </div>
              </div>

              <!-- Spotlight Prev / Next Controls -->
              <div class="relative z-10 flex items-center justify-between mt-4 pt-2">
                <span class="text-xs font-mono text-brand-textMuted">
                  Showing {{ currentIndex + 1 }} of {{ filteredProjects.length }}
                </span>
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    @click="prevProject"
                    aria-label="Previous project"
                    class="w-9 h-9 rounded-xl bg-brand-card border border-brand-border hover:border-brand-neon text-gray-300 hover:text-brand-neon flex items-center justify-center transition-colors"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    @click="nextProject"
                    aria-label="Next project"
                    class="w-9 h-9 rounded-xl bg-brand-card border border-brand-border hover:border-brand-neon text-gray-300 hover:text-brand-neon flex items-center justify-center transition-colors"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <!-- Right Details & Case Study Panel -->
            <div class="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div class="space-y-5">
                <div>
                  <h3 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {{ selectedProject.title }}
                  </h3>
                  <p class="mt-1.5 text-sm font-medium text-brand-cyan">
                    {{ selectedProject.subtitle }}
                  </p>
                </div>

                <p class="text-gray-300 text-sm leading-relaxed">
                  {{ selectedProject.fullDescription }}
                </p>

                <!-- Key Features & Responsibilities -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div class="rounded-2xl bg-brand-navy/40 border border-brand-border/60 p-4 space-y-2.5">
                    <div class="text-[11px] font-mono uppercase tracking-wider text-brand-neon font-bold">
                      Key Features
                    </div>
                    <ul class="space-y-1.5 text-xs text-gray-300">
                      <li v-for="(feat, i) in selectedProject.features.slice(0, 4)" :key="i" class="flex items-start gap-2">
                        <span class="w-1.5 h-1.5 rounded-full bg-brand-neon mt-1.5 shrink-0"></span>
                        <span>{{ feat }}</span>
                      </li>
                    </ul>
                  </div>

                  <div class="rounded-2xl bg-brand-navy/40 border border-brand-border/60 p-4 space-y-2.5">
                    <div class="text-[11px] font-mono uppercase tracking-wider text-brand-cyan font-bold">
                      Responsibilities
                    </div>
                    <ul class="space-y-1.5 text-xs text-gray-300">
                      <li v-for="(resp, i) in selectedProject.responsibilities.slice(0, 4)" :key="i" class="flex items-start gap-2">
                        <span class="w-1.5 h-1.5 rounded-full bg-brand-electric mt-1.5 shrink-0"></span>
                        <span>{{ resp }}</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <!-- Technologies Used -->
                <div>
                  <div class="text-[10px] font-mono uppercase tracking-wider text-brand-textMuted mb-2">
                    Technologies Used
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    <span
                      v-for="tech in selectedProject.techStack"
                      :key="tech"
                      class="px-2.5 py-1 rounded-lg bg-brand-navy/90 border border-brand-border text-[11px] font-mono text-gray-200"
                    >
                      {{ tech }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Action Links -->
              <div class="flex flex-wrap items-center gap-3 pt-4 border-t border-brand-border/50">
                <a
                  v-if="selectedProject.liveDemo"
                  :href="selectedProject.liveDemo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-electric to-brand-neon text-white text-xs font-bold uppercase tracking-wider shadow-glow-sm hover:shadow-glow-md transition-all"
                >
                  <span>Live Demo</span>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>

                <a
                  v-if="selectedProject.videoDemo"
                  :href="selectedProject.videoDemo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600/20 border border-red-400/40 hover:border-red-400 text-xs font-semibold uppercase tracking-wider text-red-300 transition-all"
                >
                  <span>Watch Demo</span>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </a>

                <a
                  href="#contact"
                  @click.prevent="scrollTo('#contact')"
                  class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-navy/80 border border-brand-border hover:border-brand-neon/60 text-xs font-semibold uppercase tracking-wider text-brand-cyan hover:text-white transition-all ml-auto"
                >
                  Build Similar
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      <!-- Interactive Project Selector Strip (All Filtered Projects) -->
      <div data-reveal="up" data-delay="220" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <button
          v-for="project in filteredProjects"
          :key="project.id"
          type="button"
          @click="selectedId = project.id"
          :class="[
            'text-left rounded-2xl p-3.5 transition-all duration-300 border flex flex-col justify-between group',
            selectedId === project.id
              ? 'glass-panel-glow border-brand-neon bg-brand-electric/10 -translate-y-1'
              : 'glass-panel border-brand-border/70 hover:border-brand-neon/50 hover:-translate-y-0.5'
          ]"
        >
          <div>
            <!-- Thumbnail or Blueprint Badge -->
            <div class="relative h-24 rounded-xl overflow-hidden bg-brand-darkest/90 border border-brand-border/60 mb-3 flex items-center justify-center">
              <img
                v-if="project.image"
                :src="project.image"
                :alt="project.title"
                loading="lazy"
                class="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
              />
              <div v-else class="w-full h-full cyber-grid-dense flex flex-col items-center justify-center p-2 text-center">
                <span class="text-[10px] font-mono text-brand-neon uppercase tracking-widest">
                  {{ project.codeTag }}
                </span>
                <span class="text-[10px] font-mono text-gray-400 mt-0.5">
                  {{ project.techStack.slice(0, 2).join(' • ') }}
                </span>
              </div>

              <span class="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-brand-darkest/90 border border-brand-border text-[10px] font-mono text-brand-neon">
                {{ project.number }}
              </span>
            </div>

            <h4 class="text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-brand-cyan transition-colors">
              {{ project.title }}
            </h4>
          </div>

          <div class="flex items-center justify-between gap-2 mt-3 pt-2 border-t border-brand-border/40 text-[10px] font-mono text-brand-textMuted">
            <span class="truncate">{{ project.category }}</span>
            <span class="text-brand-cyan shrink-0">{{ project.date }}</span>
          </div>
        </button>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const { scrollTo: lenisScrollTo } = useLenis()

const scrollTo = (hash) => {
  lenisScrollTo(hash, -80)
}

const activeCategory = ref('All')
const categories = ['All', 'Web Development', 'Mobile Applications', 'Game Development', 'Business Software']

const projects = [
  {
    id: 1,
    number: '01',
    title: 'Salon Management System',
    category: 'Web Development',
    date: 'Aug – Sep 2026',
    subtitle: 'Comprehensive web-based platform for salon operations, appointments, and client workflows.',
    description: 'A web-based salon management system designed to streamline customer appointments, service scheduling, staff assignments, and billing records.',
    fullDescription: 'The Salon Management System is a specialized web application tailored for modern salons. It replaces manual booking books with a structured, automated scheduling pipeline that manages stylist availability, client histories, service cataloging, and financial billing reports.',
    image: '/projects/salon.png',
    codeTag: 'LARAVEL // MYSQL',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Laravel', 'MySQL'],
    responsibilities: [
      'Engineered backend controllers, models, and migrations using Laravel.',
      'Designed responsive client scheduling interfaces with HTML, CSS, and modern JavaScript.',
      'Structured MySQL database schemas for customer appointments and service tracking.',
      'Implemented input validation, CSRF protection, and role-based staff authentication.'
    ],
    features: [
      'Online appointment scheduling and booking management.',
      'Staff and service provider assignment tracking.',
      'Client history and transaction records.',
      'Automated receipt and billing summary generation.'
    ]
  },
  {
    id: 2,
    number: '02',
    title: 'Mobile Phone Shop Web System',
    category: 'Web Development',
    date: 'June 2026',
    subtitle: 'Web-based inventory, sales, and point-of-sale management system for telecommunication retailers.',
    description: 'A web-based mobile phone shop management system built to handle device inventory, IMEI tracking, sales invoicing, and customer warranties.',
    fullDescription: 'Developed as a dedicated web management system for electronics and smartphone retailers, this system manages real-time stock levels, model specifications, accessories, warranty tracking, and daily cash reconciliation.',
    image: '/projects/phone.png',
    codeTag: 'POS // LARAVEL',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Laravel', 'MySQL'],
    responsibilities: [
      'Developed inventory management features with dynamic search and filtering.',
      'Constructed modular Laravel endpoints for billing, invoice generation, and customer logging.',
      'Created intuitive cashier and administrative dashboard interfaces.',
      'Secured transactional database queries to ensure inventory consistency.'
    ],
    features: [
      'Stock tracking by device model and serial specifications.',
      'Instant invoice and warranty documentation generation.',
      'Customer record database with purchase history.',
      'Comprehensive administrative sales reports.'
    ]
  },
  {
    id: 3,
    number: '03',
    title: 'Yazura Solution Web Platform',
    category: 'Web Development',
    date: '2024',
    subtitle: 'Modern high-performance corporate web platform engineered for Yazura Solution with sleek interactive UI.',
    description: 'Modern corporate web presence for Yazura Solution built with HTML, CSS, and JavaScript, featuring responsive layouts, fluid micro-interactions, and Vercel cloud deployment.',
    fullDescription: 'The Yazura Solution web platform is a modern, high-speed corporate website built to present technology services, client solutions, and digital consultancy capabilities. Engineered with vanilla web standards for maximum loading speed and zero framework overhead, it includes responsive grid structures, dynamic interactive navigation, and automated continuous deployment hosted on Vercel.',
    image: '/projects/yazura.webp',
    codeTag: 'WEB // VERCEL',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'Vercel'],
    liveDemo: 'https://yazura-solution.vercel.app/',
    responsibilities: [
      'Architected responsive client interface with semantic HTML5 and modern CSS3 layouts.',
      'Implemented fluid interactive animations and dynamic client-side interactions with JavaScript.',
      'Optimized asset compression, typography loading, and Core Web Vitals for instant rendering.',
      'Deployed and configured automated continuous delivery pipeline on Vercel.'
    ],
    features: [
      'Fully responsive corporate layout across mobile, tablet, and desktop.',
      'Interactive service showcase with smooth CSS transitions and hover states.',
      'Ultra-fast loading times with minimal runtime footprint.',
      'Live production deployment on Vercel infrastructure.'
    ]
  },
  {
    id: 4,
    number: '04',
    title: 'HandyTalk Mobile App',
    category: 'Mobile Applications',
    date: 'Aug 2023 – Jan 2024',
    subtitle: 'Assistive cross-platform mobile application designed to bridge communication for deaf and mute individuals.',
    description: 'Flutter application designed to support communication for deaf and mute individuals through intuitive symbol-to-speech, text conversion, and visual gestures.',
    fullDescription: 'HandyTalk is an impactful mobile assistive technology application built with Flutter. It focuses on accessible UI/UX paradigms, empowering individuals who are deaf or speech-impaired to communicate effortlessly with family, peers, and service providers in daily life.',
    image: '/projects/handytalk.svg',
    codeTag: 'FLUTTER // DART',
    techStack: ['Flutter', 'Dart', 'Mobile UI/UX', 'Accessibility APIs'],
    responsibilities: [
      'Architected cross-platform mobile screens and navigation using Flutter and Dart.',
      'Designed high-contrast, tactile, accessible user interfaces following WCAG guidelines.',
      'Implemented visual card selection, phrase builder, and quick-response templates.',
      'Optimized touch latency and offline device performance for real-world interactions.'
    ],
    features: [
      'Tactile category and icon-driven phrase construction.',
      'Quick response emergency and daily communication cards.',
      'Customizable personalized phrases and voice/text assistance.',
      'Lightweight and offline-first mobile architecture.'
    ]
  },
  {
    id: 5,
    number: '05',
    title: 'Legacy Cargo Delivery Job Script',
    category: 'Game Development',
    date: '2024',
    subtitle: 'Premium FiveM-style MTA roleplay cargo delivery system featuring high-fidelity CEF glassmorphism UI and persistent SQLite progression.',
    description: 'Advanced multiplayer cargo delivery job resource for MTA:SA featuring premium CEF glassmorphism UI, 6-tier progression system, 5 San Andreas delivery routes, real-time DX HUD, and persistent SQLite leaderboard.',
    fullDescription: 'The Legacy Roleplay Cargo Delivery Job Script is an enterprise-grade multiplayer gaming script designed for MTA:SA roleplay ecosystems. Incorporating modern web technologies (CEF) directly into the GTA engine, it features animated glassmorphism menus, dynamic pay multipliers based on player level, real-time waypoint detection, and an embedded SQLite database that persists deliveries, earnings, and XP.',
    image: null,
    codeTag: 'LUA // CEF // SQLITE',
    techStack: ['Lua', 'CSS', 'CEF Browser', 'SQLite', 'DirectX DX', 'Google Fonts'],
    responsibilities: [
      'Engineered full Lua client and server resource architecture complying with MTA standards.',
      'Designed premium CEF user interfaces with glassmorphism and animated glowing borders.',
      'Built 6-tier progression architecture (Trainee to Legend) with 1.0x to 3.0x pay scaling.',
      'Integrated SQLite database handlers with server-side validation to prevent exploits.'
    ],
    features: [
      'F5 Job Selection CEF Menu with animated entrance, XP progress bar, and route cards.',
      'F6 Top 10 Leaderboard with Gold/Silver/Bronze medals and persistent SQLite stats.',
      '6 Progression Ranks (Trainee to Legend) with unique visual tiers.',
      '5 San Andreas Delivery Routes with dynamic pricing and proximity triggers.'
    ]
  },
  {
    id: 6,
    number: '06',
    title: 'Farm Management System',
    category: 'Business Software',
    date: '2023',
    subtitle: 'Enterprise application for livestock tracking, crop cycles, and agricultural asset management.',
    description: 'Farm management application engineered to monitor agricultural inventory, livestock records, crop life cycles, and operational expenditures.',
    fullDescription: 'The Farm Management System is an enterprise software solution built to bring structure and data-driven insights to farm operations. Built with a robust Spring Boot backend and structured MySQL database, it provides farmers with actionable visibility over resources.',
    image: '/projects/farm.webp',
    codeTag: 'SPRING BOOT // MYSQL',
    techStack: ['Spring Boot', 'MySQL', 'HTML', 'CSS', 'Java'],
    responsibilities: [
      'Constructed backend REST services and business logic utilizing Spring Boot and Java.',
      'Designed relational database schema in MySQL for crops, livestock, feed, and harvest records.',
      'Integrated frontend data views for daily operations and inventory tracking.',
      'Configured unit tests and structured transactional integrity for agricultural assets.'
    ],
    features: [
      'Crop life-cycle monitoring from sowing to harvest.',
      'Livestock healthcare, feeding, and identification logs.',
      'Operational expense and yield revenue tracking.',
      'Centralized asset and equipment inventory ledger.'
    ]
  },
  {
    id: 7,
    number: '07',
    title: 'Library Management System (Book Warm)',
    category: 'Business Software',
    date: '2023 – 2024',
    subtitle: 'Comprehensive desktop library operations software engineered with Java, JavaFX, and Hibernate ORM.',
    description: 'Comprehensive library management system designed to simplify book cataloging, member registration, borrowing/returning workflows, overdue fine calculations, and JasperSoft reporting.',
    fullDescription: 'Book Warm is an enterprise-grade desktop Library Management System engineered using Java and JavaFX, integrated with Hibernate ORM and MySQL. It streamlines day-to-day library operations with multi-tier authentication, lending status tracking, automated overdue fine calculation, and JasperSoft statistical PDF reports.',
    image: null,
    codeTag: 'JAVA // JAVAFX // HIBERNATE',
    techStack: ['Java', 'JavaFX', 'Hibernate ORM', 'MySQL', 'CSS', 'JasperReports', 'Maven'],
    github: 'https://github.com/Vihanga-Gaganatharu/Library-System-Book-Warm.git',
    responsibilities: [
      'Architected domain entities, Hibernate mapping configurations, and MySQL schemas.',
      'Built intuitive desktop graphical interfaces using JavaFX and custom CSS stylesheets.',
      'Implemented role-based access control (RBAC) separating Admin, Staff, and Member actions.',
      'Integrated JasperSoft engine to generate formatted PDF reports for inventory and loans.'
    ],
    features: [
      'Role-based authentication for Admins, Staff, and Members.',
      'Comprehensive Book CRUD with dynamic search by title, author, ISBN, and category.',
      'Automated borrowing/returning lifecycle with overdue fine calculators.',
      'JasperSoft report generation for library analytics and audit trails.'
    ]
  },
  {
    id: 8,
    number: '08',
    title: 'Poll Management System',
    category: 'Web Development',
    date: '2023 – 2024',
    subtitle: 'Modern real-time web application for creating, voting, and bookmarking interactive online polls.',
    description: 'React-based web application allowing users to create custom polls, vote with instant real-time results, bookmark favorite polls, and manage user accounts securely.',
    fullDescription: 'The Poll Management System is an interactive, full-stack web application designed for online community voting and surveys. Built with React and Tailwind CSS on the frontend and Node.js with MySQL on the backend, it provides real-time poll visualization, one-vote-per-user validation, bookmarking, and secure authentication.',
    image: null,
    codeTag: 'REACT // NODE.JS // MYSQL',
    techStack: ['React', 'Tailwind CSS', 'Node.js', 'MySQL', 'REST API', 'JavaScript'],
    github: 'https://github.com/Vihanga-Gaganatharu/Poll-Management-System-React.git',
    responsibilities: [
      'Developed reusable, responsive React components styled with Tailwind CSS.',
      'Built backend RESTful API endpoints with Node.js for poll creation, voting, and auth.',
      'Designed normalized MySQL relational schemas for users, polls, options, and votes.',
      'Implemented live poll result calculations with interactive visual percentage bars.'
    ],
    features: [
      'Custom Poll Creation with dynamic multiple-choice option fields.',
      'Real-time interactive voting with instant percentage and tally updates.',
      'Personalized poll bookmarking for fast access and monitoring.',
      'Secure user authentication and session management.'
    ]
  },
  {
    id: 9,
    number: '09',
    title: 'Legacy Roleplay Server',
    category: 'Game Development',
    date: '2018 – Present',
    subtitle: 'Immersive FiveM-style multiplayer roleplay server engineered on the MTA platform with custom Lua systems.',
    description: 'FiveM-style roleplay server developed using the MTA platform, associated with Legacy Dev Team, featuring custom Lua scripting, 3D modeling, and map editing.',
    fullDescription: 'Legacy Roleplay represents a flagship multiplayer gaming environment operating on the MTA platform. Engineered with a philosophy inspired by top FiveM roleplay ecosystems, it delivers customized civil jobs, criminal underground syndicates, law enforcement systems, economy balancing, bespoke 3D buildings, custom vehicles, and real-time synchronized UI.',
    image: '/projects/legacy.webp',
    codeTag: 'MTA // LUA // 3D',
    techStack: ['Lua', 'MTA Platform', '3D Modeling', 'Map Editing', 'Custom Shaders', 'Game UI/HUD', 'Networking'],
    videoDemo: 'https://youtu.be/vPrQj1j8BbE',
    responsibilities: [
      'Directed server architecture and lead development for Legacy Dev Team.',
      'Scripted core roleplay mechanics, character management, and vehicle physics in Lua.',
      'Modeled and textured custom 3D architectural assets, interiors, and city elements.',
      'Tuned multiplayer network sync, resource streaming, and client CPU optimization.'
    ],
    features: [
      'Custom FiveM-style in-game smartphone, HUD, and inventory UI.',
      'Realistic economic balance, banking, housing, and vehicle dealerships.',
      'Emergency services (Police, EMS, Fire) dispatch and MDT integration.',
      'Bespoke custom-modeled 3D interiors and realistic city expansion maps.'
    ]
  },
  {
    id: 10,
    number: '10',
    title: 'Forest Villa Family Restaurant & Bar Web Platform',
    category: 'Web Development',
    date: '2026',
    subtitle: 'Modern and responsive restaurant web platform featuring an interactive digital menu, food showcases, and seamless WhatsApp-powered ordering experience.',
    description: 'A modern restaurant website developed for Forest Villa Family Restaurant & Bar, located in Galle, Sri Lanka, with an interactive food menu and direct WhatsApp ordering.',
    fullDescription: 'The Forest Villa Family Restaurant & Bar Web Platform is a modern digital restaurant experience developed to simplify food discovery and online ordering. Built using Next.js, Tailwind CSS, and JavaScript, customers can explore food categories, browse menu items, view photography, and send orders directly to the restaurant through WhatsApp.',
    image: null,
    codeTag: 'NEXT.JS // WHATSAPP ORDER',
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'JavaScript', 'Responsive Web Design', 'Vercel'],
    liveDemo: 'https://forestvilla.vercel.app/',
    responsibilities: [
      'Developed a modern and fully responsive restaurant website using Next.js and Tailwind CSS.',
      'Designed an interactive digital menu with organized food categories, details, and pricing.',
      'Integrated WhatsApp ordering functionality for direct customer-to-restaurant orders.',
      'Configured and deployed the production website using Vercel.'
    ],
    features: [
      'Interactive digital food and beverage menu with popular dish showcases.',
      'Dynamic cart and seamless WhatsApp-powered food ordering.',
      'Restaurant image gallery, dining atmosphere showcase, and location details.',
      'Mobile-friendly navigation and Vercel cloud deployment.'
    ]
  }
]

const selectedId = ref(1)

const filteredProjects = computed(() => {
  if (activeCategory.value === 'All') return projects
  return projects.filter((p) => p.category === activeCategory.value)
})

const currentIndex = computed(() => {
  const idx = filteredProjects.value.findIndex((p) => p.id === selectedId.value)
  return idx >= 0 ? idx : 0
})

const selectedProject = computed(() => {
  return filteredProjects.value[currentIndex.value] || filteredProjects.value[0]
})

const getCategoryCount = (cat) => {
  if (cat === 'All') return projects.length
  return projects.filter((p) => p.category === cat).length
}

const selectCategory = (cat) => {
  activeCategory.value = cat
  if (filteredProjects.value.length) {
    selectedId.value = filteredProjects.value[0].id
  }
}

const nextProject = () => {
  const list = filteredProjects.value
  if (!list.length) return
  selectedId.value = list[(currentIndex.value + 1) % list.length].id
}

const prevProject = () => {
  const list = filteredProjects.value
  if (!list.length) return
  selectedId.value = list[(currentIndex.value - 1 + list.length) % list.length].id
}
</script>
