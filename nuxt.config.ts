export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@pinia/nuxt'],
  css: ['~/assets/base.css'],
  app: {
    head: {
      title: 'Group JKC, concept redesign',
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width,initial-scale=1' },
        { name: 'description', content: 'A concept redesign for the creative agency Group JKC. Not the official site.' },
        // draft: keep search engines away until the site is approved, then remove this line
        { name: 'robots', content: 'noindex' },
      ],
      noscript: [{ innerHTML: '<style>#load{display:none}</style>' }],
      link: [
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500&family=Geist+Mono&display=swap' },
      ],
    },
  },
})
