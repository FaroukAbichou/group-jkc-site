<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue'
import gsap from 'gsap'
import Lenis from 'lenis'
import { useSite } from './stores/site'
import { startSite } from './motion/site'
import SiteHeader from './components/SiteHeader.vue'
import StartScreen from './components/StartScreen.vue'
import ClockBrowser from './components/ClockBrowser.vue'
import AgencyPage from './components/AgencyPage.vue'
import MethodPage from './components/MethodPage.vue'
import ContactPage from './components/ContactPage.vue'
import ProjectPage from './components/ProjectPage.vue'
import ProjectList from './components/ProjectList.vue'
import CursorRing from './components/CursorRing.vue'

const site = useSite()
let motion: ReturnType<typeof startSite> | undefined

onMounted(() => {
  motion = startSite({
    gsap, Lenis,
    text: () => site.t,
    onProject: (i) => { site.current = i },
    onRoll: (on) => { site.rolling = on },
  })
  try { if ((localStorage.getItem('lang') ?? navigator.language).startsWith('fr')) site.locale = 'fr' } catch { /* storage can be blocked */ }
})
watch(() => site.locale, async (lang) => {
  document.documentElement.lang = lang
  try { localStorage.setItem('lang', lang) } catch { /* storage can be blocked */ }
  await nextTick()
  motion?.refresh()
})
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
