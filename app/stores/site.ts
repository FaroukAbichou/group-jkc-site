import { loadContent } from '~/content'
import { labels } from '~/content/labels'
import type { Locale } from '~/content/localize'

export const useSite = defineStore('site', () => {
  const locale = ref<Locale>('en')
  /** the project shown on the project page */
  const current = ref(0)
  /** whether the clock turns by itself */
  const rolling = ref(true)

  const content = computed(() => loadContent(locale.value))
  const ui = computed(() => labels[locale.value])
  const toggleLocale = () => {
    locale.value = locale.value === 'en' ? 'fr' : 'en'
  }

  return { locale, current, rolling, content, ui, toggleLocale }
})
