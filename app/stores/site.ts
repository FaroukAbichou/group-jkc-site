import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { site, type Locale } from '../content/site'

export const useSite = defineStore('site', () => {
  const locale = ref<Locale>('en')
  const current = ref(0)      // the project shown on the project page
  const rolling = ref(true)   // whether the clock turns by itself
  const t = computed(() => site[locale.value])
  const ui = computed(() => t.value.ui)
  const toggle = () => { locale.value = locale.value === 'en' ? 'fr' : 'en' }
  return { locale, current, rolling, t, ui, toggle }
})
