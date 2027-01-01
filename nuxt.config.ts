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
        { property: 'og:title', content: 'Group JKC, concept redesign' },
        { property: 'og:description', content: 'A concept redesign for the creative agency Group JKC. Not the official site.' },
        { property: 'og:image', content: 'https://faroukabichou.github.io/group-jkc-site/img/start.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'theme-color', content: '#141414' },
        // draft: keep search engines away until the site is approved, then remove this line
        { name: 'robots', content: 'noindex' },
      ],
      noscript: [{ innerHTML: '<style>#load{display:none}</style>' }],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: 'icon.svg' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500&family=Geist+Mono&display=swap' },
      ],
    },
  },
})
