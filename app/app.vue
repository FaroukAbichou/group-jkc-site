<script setup lang="ts">
import { startMotion } from '~/motion'

const LANGUAGE_KEY = 'language'
const site = useSite()
let motion: ReturnType<typeof startMotion> | undefined

/** The visitor's last choice, or the language of the browser. */
function preferredLanguage() {
  let saved: string | null = null
  try {
    saved = localStorage.getItem(LANGUAGE_KEY)
  } catch {
    /* some browsers block storage */
  }
  return (saved ?? navigator.language).startsWith('fr') ? 'fr' : 'en'
}

onMounted(() => {
  motion = startMotion({
    projects: () => site.content.projects,
    ui: () => site.ui,
    siteName: () => site.content.settings.name,
    timeZone: () => site.content.settings.timeZone,
    onProject: (i) => {
      site.current = i
    },
    onRoll: (rolling) => {
      site.rolling = rolling
    },
  })
  site.locale = preferredLanguage()
})
watch(
  () => site.locale,
  async (locale) => {
    document.documentElement.lang = locale
    try {
      localStorage.setItem(LANGUAGE_KEY, locale)
    } catch {
      /* some browsers block storage */
    }
    await nextTick()
    motion?.refresh()
  },
)
onBeforeUnmount(() => motion?.stop())
</script>

<template>
  <div>
    <SiteHeader />
    <ClockBrowser />
    <StartScreen />
    <AgencyPage />
    <MethodPage />
    <ContactPage />
    <ProjectPage />
    <ProjectList />
    <CursorRing />
  </div>
</template>
