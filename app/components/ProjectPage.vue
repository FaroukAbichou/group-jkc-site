<script setup lang="ts">
import { computed } from 'vue'
import { useSite } from '../stores/site'
const site = useSite()
const p = computed(() => site.t.projects[site.current]!)
const n = computed(() => site.t.projects[(site.current + 1) % site.t.projects.length]!)
</script>

<template>
  <section id="page" class="over" :aria-label="p.name" :style="{ '--b': p.bg, '--i': p.ink }"><div>
    <button class="x">{{ site.ui.close }}</button>
    <div id="hero"><img :src="`img/${p.id}.jpg`" alt=""></div>
    <div class="g copy"><h2>{{ p.name }}</h2><p>{{ p.text }}</p></div>
    <dl class="g facts">
      <div><dt class="m">{{ site.ui.client }}</dt><dd>{{ p.client }}</dd></div>
      <div><dt class="m">{{ site.ui.type }}</dt><dd>{{ p.kind }}</dd></div>
      <div><dt class="m">{{ site.ui.place }}</dt><dd>{{ p.where }}</dd></div>
      <div><dt class="m">{{ site.ui.did }}</dt><dd v-for="d in p.did" :key="d">{{ d }}</dd></div>
    </dl>
    <div id="second"><img :src="`img/${p.id}-2.jpg`" alt=""></div>
    <button id="next" class="big" :style="{ background: n.bg, color: n.ink }"><small>{{ site.ui.next }}</small>{{ n.name }}</button>
  </div></section>
</template>

<style scoped>
#page { z-index: 5; background: var(--b); color: var(--i) }
#page .x { background: var(--i); color: var(--b) }
#hero { height: 100svh; position: relative; overflow: hidden }
#hero img { --s: max(100vw, 100svh); position: absolute; left: calc(50% - var(--s) / 2); top: calc(50% - var(--s) / 2); width: var(--s); height: var(--s); max-width: none; object-fit: cover }
.copy { padding-block: clamp(48px, 6vw, 110px) clamp(56px, 7vw, 130px); align-items: start; row-gap: 28px }
h2 { grid-column: 1 / 6; font-size: clamp(46px, 6vw, 112px); line-height: 1; letter-spacing: -.055em; margin-left: -.04em }
.copy p { grid-column: 6 / 12; font-size: clamp(21px, 2.3vw, 40px); line-height: 1.24; letter-spacing: -.025em; font-weight: 500 }
.facts { padding-bottom: clamp(56px, 7vw, 130px); row-gap: 28px }
.facts div { grid-column: span 3; border-top: 1px solid color-mix(in srgb, var(--i) 28%, transparent); padding-top: 12px }
dt { margin-bottom: 14px } dd { line-height: 1.4; font-weight: 400 }
#second { aspect-ratio: 16 / 9; overflow: hidden }
#second img { display: block; width: 100%; height: 118%; margin-top: -4%; object-fit: cover; will-change: transform }
@media (max-width: 833px) {
  h2, .copy p { grid-column: 1 / -1 }
  #second { aspect-ratio: 4 / 5 }
}
</style>
