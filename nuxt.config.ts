import settings from './content/settings.json'

const preview = new URL(settings.startPicture.replace(/^\//, ''), settings.siteUrl).href

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@pinia/nuxt'],
  components: [{ path: '~/components', pathPrefix: false }],
  css: ['@fontsource-variable/geist', '@fontsource-variable/geist-mono', '~/assets/base.css'],
  app: {
    head: {
      title: settings.name,
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width,initial-scale=1' },
        { name: 'description', content: settings.description },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: settings.siteUrl },
        { property: 'og:title', content: settings.name },
        { property: 'og:description', content: settings.description },
        { property: 'og:image', content: preview },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'theme-color', content: '#141414' },
        // search engines stay away until the site is approved in the settings
        ...(settings.approved ? [] : [{ name: 'robots', content: 'noindex' }]),
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: 'icon.svg' },
        { rel: 'apple-touch-icon', href: 'icon-180.png' },
      ],
      // without JavaScript the loading screen would never leave
      noscript: [{ innerHTML: '<style>#load{display:none}</style>' }],
    },
  },
})
