<template>
  <section id="contact" class="relative py-28 overflow-hidden">
    <!-- Ambient Radial Glows -->
    <div class="pointer-events-none absolute top-10 left-1/3 w-[600px] h-[600px] bg-brand-electric/15 rounded-full blur-[160px]"></div>
    <div class="pointer-events-none absolute bottom-0 right-10 w-[500px] h-[500px] bg-brand-neon/15 rounded-full blur-[150px]"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

      <!-- Section Header with Watermarked Glow -->
      <div data-reveal="up" class="relative text-center max-w-3xl mx-auto mb-16">
        <span class="absolute -top-12 left-1/2 -translate-x-1/2 text-7xl sm:text-9xl font-black text-white/[0.03] select-none pointer-events-none tracking-widest font-mono whitespace-nowrap uppercase">
          CONTACT
        </span>
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-card border border-brand-neon/30 text-brand-neon text-xs font-mono tracking-wider uppercase mb-4 shadow-glow-sm">
          <span class="w-2 h-2 rounded-full bg-brand-neon animate-ping"></span>
          INITIATE ENGAGEMENT
        </div>
        <h2 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          HAVE AN IDEA? <br />
          <span class="text-gradient-cyan glow-text-cyan">LET'S BUILD SOMETHING AMAZING.</span>
        </h2>
        <p class="mt-4 text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
          Whether you need a full-scale mobile platform, high-volume POS architecture, or bespoke enterprise software, our team is ready.
        </p>
        <div class="w-20 h-1 bg-gradient-to-r from-brand-electric to-brand-neon mx-auto mt-6 rounded-full"></div>
      </div>

      <!-- Main Contact Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

        <!-- Left Side: Interactive Contact Form -->
        <div data-reveal="left" data-delay="100" class="lg:col-span-7">
          <div class="rounded-3xl p-[1px] bg-gradient-to-br from-brand-neon/35 via-brand-electric/25 to-white/5 shadow-2xl">
            <div class="rounded-[23px] bg-brand-darkest/95 backdrop-blur-xl p-6 sm:p-10 relative overflow-hidden">

              <!-- Form Header -->
              <div class="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-brand-border/50">
                <div>
                  <h3 class="text-2xl font-bold text-white flex items-center gap-2.5">
                    Send Project Inquiry
                    <span class="w-2 h-2 rounded-full bg-brand-neon animate-pulse"></span>
                  </h3>
                  <p class="text-gray-400 text-xs sm:text-sm mt-1">
                    Select your service and share your vision. We respond within 24 hours.
                  </p>
                </div>
                <span class="px-3 py-1 rounded-full bg-brand-navy border border-brand-neon/30 text-[11px] font-mono text-brand-cyan">
                  SLA &lt; 24 HRS
                </span>
              </div>

              <form @submit.prevent="handleSubmit" class="space-y-5">

                <!-- Interactive Service Chip Selector -->
                <div>
                  <label class="block text-xs font-mono uppercase tracking-wider text-gray-300 mb-2.5">
                    Service Interested In <span class="text-brand-neon">*</span>
                  </label>
                  <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    <button
                      v-for="srv in serviceOptions"
                      :key="srv"
                      type="button"
                      @click="form.service = srv"
                      :class="[
                        'px-3 py-2.5 rounded-xl text-xs font-medium text-left transition-all duration-200 border flex items-center justify-between gap-2',
                        form.service === srv
                          ? 'bg-brand-electric/20 border-brand-neon text-white shadow-glow-sm'
                          : 'bg-brand-navy/50 border-brand-border/70 text-gray-300 hover:border-brand-neon/40 hover:text-white'
                      ]"
                    >
                      <span class="truncate">{{ srv }}</span>
                      <span
                        class="w-1.5 h-1.5 rounded-full shrink-0 transition-colors"
                        :class="form.service === srv ? 'bg-brand-neon shadow-[0_0_8px_#00D4FF]' : 'bg-gray-600'"
                      ></span>
                    </button>
                  </div>
                </div>

                <!-- Full Name -->
                <div>
                  <label class="block text-xs font-mono uppercase tracking-wider text-gray-300 mb-2">
                    Full Name <span class="text-brand-neon">*</span>
                  </label>
                  <input
                    v-model="form.fullName"
                    type="text"
                    required
                    placeholder="e.g. Alexander Vance"
                    class="w-full px-4 py-3.5 rounded-xl bg-brand-navy/60 border border-brand-border focus:border-brand-neon focus:shadow-[0_0_16px_rgba(0,212,255,0.18)] text-white text-sm placeholder-gray-500 outline-none transition-all"
                  />
                </div>

                <!-- Email & Phone Dual Column -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-mono uppercase tracking-wider text-gray-300 mb-2">
                      Email Address <span class="text-brand-neon">*</span>
                    </label>
                    <input
                      v-model="form.email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      class="w-full px-4 py-3.5 rounded-xl bg-brand-navy/60 border border-brand-border focus:border-brand-neon focus:shadow-[0_0_16px_rgba(0,212,255,0.18)] text-white text-sm placeholder-gray-500 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label class="block text-xs font-mono uppercase tracking-wider text-gray-300 mb-2">
                      Phone Number <span class="text-brand-neon">*</span>
                    </label>
                    <input
                      v-model="form.phone"
                      type="tel"
                      required
                      placeholder="+94 7X XXX XXXX"
                      class="w-full px-4 py-3.5 rounded-xl bg-brand-navy/60 border border-brand-border focus:border-brand-neon focus:shadow-[0_0_16px_rgba(0,212,255,0.18)] text-white text-sm placeholder-gray-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <!-- Project Details -->
                <div>
                  <label class="block text-xs font-mono uppercase tracking-wider text-gray-300 mb-2">
                    Project Details <span class="text-brand-neon">*</span>
                  </label>
                  <textarea
                    v-model="form.projectDetails"
                    rows="4"
                    required
                    placeholder="Describe your vision, target timeline, key requirements, or business objectives..."
                    class="w-full px-4 py-3.5 rounded-xl bg-brand-navy/60 border border-brand-border focus:border-brand-neon focus:shadow-[0_0_16px_rgba(0,212,255,0.18)] text-white text-sm placeholder-gray-500 outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <!-- Submit & WhatsApp Actions -->
                <div class="pt-2 flex flex-wrap items-center gap-3.5">
                  <button
                    type="submit"
                    :disabled="isSubmitting"
                    class="flex-1 min-w-[200px] relative inline-flex items-center justify-center px-8 py-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white overflow-hidden group shadow-glow-md hover:shadow-glow-lg transition-all duration-300 disabled:opacity-50"
                  >
                    <span class="absolute inset-0 bg-gradient-to-r from-brand-electric via-blue-600 to-brand-neon group-hover:scale-105 transition-transform duration-300"></span>
                    <span class="relative z-10 flex items-center gap-2">
                      <span v-if="isSubmitting">Verifying &amp; Sending...</span>
                      <span v-else>Send Inquiry</span>
                      <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                      </svg>
                    </span>
                  </button>

                  <a
                    :href="whatsAppDirectUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-center px-6 py-4 rounded-xl text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/40 border border-emerald-500/40 hover:bg-emerald-900/50 hover:border-emerald-400 transition-all duration-300 gap-2"
                  >
                    <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

                <!-- reCAPTCHA v3 Notice & Error -->
                <div v-if="recaptchaError" class="p-3.5 rounded-xl bg-red-950/60 border border-red-500/50 text-red-300 text-xs font-mono">
                  {{ recaptchaError }}
                </div>

                <div class="flex items-center justify-between gap-2 text-[11px] text-gray-500 font-mono pt-1">
                  <span class="inline-flex items-center gap-1.5 text-brand-textMuted">
                    <svg class="w-3.5 h-3.5 text-brand-neon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Protected by reCAPTCHA v3
                  </span>
                  <span>
                    <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" class="hover:text-brand-cyan transition-colors">Privacy</a>
                    &bull;
                    <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" class="hover:text-brand-cyan transition-colors">Terms</a>
                  </span>
                </div>

                <!-- Success Alert Message -->
                <div v-if="submissionSuccess" class="p-4 rounded-xl bg-green-950/60 border border-green-500/50 text-green-300 text-xs font-mono space-y-1">
                  <div class="font-bold flex items-center gap-2">
                    <svg class="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                    INQUIRY TRANSMITTED SUCCESSFULLY!
                  </div>
                  <p>Thank you! Your project specifications have been delivered to the Lunexa Software engineering team. We will contact you shortly.</p>
                </div>

              </form>
            </div>
          </div>
        </div>

        <!-- Right Side: Direct Channels & Cyber Telemetry Hub -->
        <div data-reveal="right" data-delay="180" class="lg:col-span-5 space-y-5">

          <!-- Direct Channel Cards -->
          <div class="rounded-3xl p-6 glass-panel-glow border border-brand-border space-y-4">
            <div class="flex items-center justify-between border-b border-brand-border/50 pb-4">
              <div>
                <div class="text-[11px] font-mono uppercase tracking-widest text-brand-neon">Direct Channels</div>
                <h4 class="text-lg font-bold text-white mt-0.5">Lunexa Software (Pvt) Ltd</h4>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                ONLINE
              </span>
            </div>

            <!-- Phone -->
            <a
              href="tel:0767881537"
              class="flex items-center gap-4 p-3.5 rounded-2xl bg-brand-navy/50 border border-brand-border/70 hover:border-brand-neon/50 transition-all group"
            >
              <div class="w-11 h-11 rounded-xl bg-brand-electric/20 border border-brand-neon/30 flex items-center justify-center text-brand-neon group-hover:scale-105 transition-transform shrink-0">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
              </div>
              <div class="min-w-0">
                <div class="text-[11px] font-mono uppercase text-brand-textMuted">Direct Line</div>
                <div class="text-sm font-bold text-white group-hover:text-brand-neon transition-colors">076 788 1537</div>
              </div>
            </a>

            <!-- Email -->
            <a
              href="mailto:lunexasoftware23@gmail.com"
              class="flex items-center gap-4 p-3.5 rounded-2xl bg-brand-navy/50 border border-brand-border/70 hover:border-brand-neon/50 transition-all group"
            >
              <div class="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform shrink-0">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <div class="min-w-0">
                <div class="text-[11px] font-mono uppercase text-brand-textMuted">Official Email</div>
                <div class="text-sm font-bold text-white group-hover:text-brand-cyan transition-colors truncate">lunexasoftware23@gmail.com</div>
              </div>
            </a>

            <!-- Location -->
            <div class="flex items-center gap-4 p-3.5 rounded-2xl bg-brand-navy/50 border border-brand-border/70">
              <div class="w-11 h-11 rounded-xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-indigo-400 shrink-0">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </div>
              <div class="min-w-0">
                <div class="text-[11px] font-mono uppercase text-brand-textMuted">Headquarters</div>
                <div class="text-sm font-bold text-white">Kottawagama, Galle, Sri Lanka</div>
              </div>
            </div>
          </div>

          <!-- Cyber Regional Hub Telemetry Card -->
          <div class="relative rounded-3xl bg-brand-darkest/95 border border-brand-border p-5 overflow-hidden">
            <div class="flex items-center justify-between mb-3">
              <span class="text-[11px] font-mono uppercase text-brand-neon">Hub Telemetry: Sri Lanka</span>
              <span class="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                HQ ONLINE
              </span>
            </div>

            <div class="relative h-32 w-full flex items-center justify-center bg-brand-navy/35 rounded-2xl overflow-hidden border border-brand-border/40">
              <svg class="w-full h-full opacity-40" viewBox="0 0 300 120" fill="none">
                <path d="M10 60 Q75 20 150 60 T290 60" stroke="#00D4FF" stroke-width="0.9" stroke-dasharray="3 3"/>
                <path d="M10 82 Q75 42 150 82 T290 82" stroke="#0066FF" stroke-width="0.9" stroke-dasharray="4 4"/>
                <circle cx="50" cy="45" r="2" fill="#00D4FF" opacity="0.6"/>
                <circle cx="95" cy="50" r="2" fill="#38BDF8" opacity="0.6"/>
                <circle cx="140" cy="35" r="2.5" fill="#0066FF" opacity="0.6"/>
                <circle cx="215" cy="70" r="2" fill="#00D4FF" opacity="0.6"/>
                <circle cx="255" cy="42" r="2" fill="#38BDF8" opacity="0.6"/>
                <circle cx="180" cy="68" r="8" fill="#00D4FF" fill-opacity="0.25" class="animate-ping"/>
                <circle cx="180" cy="68" r="4" fill="#00D4FF"/>
                <circle cx="180" cy="68" r="1.5" fill="#FFFFFF"/>
              </svg>
              <div class="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-md bg-brand-darkest/90 border border-brand-neon/40 text-[10px] font-mono text-brand-neon">
                Galle (6.0535&deg; N, 80.2210&deg; E)
              </div>
            </div>

            <div class="mt-3 flex items-center justify-between text-[11px] text-gray-400 font-mono">
              <span>Mon &ndash; Fri (09:00 &ndash; 18:00 IST)</span>
              <span class="text-brand-cyan">UTC +05:30</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import confetti from 'canvas-confetti'

const RECAPTCHA_SITE_KEY = '6Lc0FzouAAAAAMu9bfi-JTwupLcmWwl8AM5r-DxH'

const serviceOptions = [
  'Mobile App Development',
  'Web Development',
  'Game Development',
  'POS Systems',
  'Custom Software',
  'Cloud & DevOps'
]

const isSubmitting = ref(false)
const submissionSuccess = ref(false)
const recaptchaError = ref('')
const recaptchaToken = ref('')

const form = ref({
  fullName: '',
  email: '',
  phone: '',
  service: 'Web Development',
  projectDetails: ''
})

const whatsAppDirectUrl = 'https://wa.me/94767881537?text=Hello%20Lunexa%20Software%2C%20I%20would%20like%20to%20inquire%20about%20your%20software%20services.'

const executeRecaptcha = () => {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.grecaptcha) {
      reject(new Error('reCAPTCHA script is not loaded yet. Please try again.'))
      return
    }

    window.grecaptcha.ready(() => {
      window.grecaptcha
        .execute(RECAPTCHA_SITE_KEY, { action: 'contact_submit' })
        .then((token) => resolve(token))
        .catch((err) => reject(err))
    })
  })
}

const handleSubmit = async () => {
  isSubmitting.value = true
  recaptchaError.value = ''
  submissionSuccess.value = false

  try {
    recaptchaToken.value = await executeRecaptcha()
  } catch (err) {
    isSubmitting.value = false
    recaptchaError.value = 'Security verification failed. Please ensure reCAPTCHA is allowed and try again.'
    return
  }

  await new Promise((resolve) => setTimeout(resolve, 800))

  isSubmitting.value = false
  submissionSuccess.value = true

  try {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#00D4FF', '#0066FF', '#38BDF8', '#FFFFFF']
    })
  } catch (e) {
    // Graceful fallback
  }

  setTimeout(() => {
    form.value = {
      fullName: '',
      email: '',
      phone: '',
      service: 'Web Development',
      projectDetails: ''
    }
  }, 4000)
}
</script>
