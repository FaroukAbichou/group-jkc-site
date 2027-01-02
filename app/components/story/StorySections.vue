<script setup lang="ts">
// Picks the component for each section of a case study. To add a new kind: make the component, add its type in content/stories.ts, list it here.
import type { Component } from 'vue'
import type { Section } from '../../content/stories'
import StoryText from './StoryText.vue'
import StoryPicture from './StoryPicture.vue'
import StoryPair from './StoryPair.vue'
import StoryNumbers from './StoryNumbers.vue'
import StoryChapters from './StoryChapters.vue'
import StoryRail from './StoryRail.vue'
import StoryQuote from './StoryQuote.vue'
import StoryBrochure from './StoryBrochure.vue'
import StoryBrowser from './StoryBrowser.vue'
import StoryIcons from './StoryIcons.vue'
import StoryGrid from './StoryGrid.vue'
import StoryWords from './StoryWords.vue'
import StoryPosters from './StoryPosters.vue'
import StorySwatches from './StorySwatches.vue'
import StoryReveal from './StoryReveal.vue'

defineProps<{ sections: Section[]; id: string }>()
const kinds: Record<Section['type'], Component> = {
  text: StoryText, picture: StoryPicture, pair: StoryPair, numbers: StoryNumbers, chapters: StoryChapters, rail: StoryRail, quote: StoryQuote, brochure: StoryBrochure,
  browser: StoryBrowser, icons: StoryIcons, grid: StoryGrid, words: StoryWords, posters: StoryPosters, swatches: StorySwatches, reveal: StoryReveal,
}
const props = (s: Section) => { const { type: _t, tone: _n, ...rest } = s; return rest }
</script>

<template><div class="story"><section v-for="(s, i) in sections" :key="id + i" :class="['part', s.tone ?? 'own', s.type]"><component :is="kinds[s.type]" v-bind="props(s)" /></section></div></template>

<style>
.story .part { background: var(--b); color: var(--i); --line: color-mix(in srgb, var(--i) 28%, transparent) }
.story .dark { --b: #141414; --i: #f3f2ef } .story .light { --b: #ecebe8; --i: #141414 } .story .red { --b: #d8251f; --i: #fff }
.story h3 { margin: 0; grid-column: 1 / 5; font-weight: 500; font-size: clamp(24px, 2.1vw, 38px); line-height: 1.12; letter-spacing: -.03em; padding-right: 12px }
.story .big-text { font-weight: 500; font-size: clamp(30px, 4.1vw, 78px); line-height: 1.06; letter-spacing: -.045em }
@media (max-width: 833px) { .story h3 { grid-column: 1 / -1; margin-bottom: 20px } }
</style>
