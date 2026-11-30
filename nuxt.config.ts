// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  modules: [
    '@nuxtjs/tailwindcss'
  ],
  app: {
    head: {
      title: 'LUNEXA SOFTWARE (PVT) LTD | Next-Generation Software Engineering',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Lunexa Software (Pvt) Ltd is a technology-driven software development company building innovative, reliable and scalable digital solutions. Mobile, Web, Game, POS & Custom Software.'
        },
        { name: 'theme-color', content: '#060B18' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/lunexa.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap'
        }
      ],
      script: [
        {
          src: 'https://www.google.com/recaptcha/api.js?render=6Lc0FzouAAAAAMu9bfi-JTwupLcmWwl8AM5r-DxH',
          async: true,
          defer: true
        }
      ]
    }
  },
  css: ['~/assets/css/main.css']
})
