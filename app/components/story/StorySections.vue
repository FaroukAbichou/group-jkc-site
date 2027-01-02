<script setup lang="ts">
/**
 * Draws a case study: one component for each kind of section.
 * To add a kind: make the component, list it here, and describe it in content/schema.ts and .pages.yml.
 */
import type { Component } from 'vue'
import type { Section } from '~/content/schema'
import {
  StoryBrochure,
  StoryBrowser,
  StoryChapters,
  StoryGrid,
  StoryIcons,
  StoryNumbers,
  StoryPair,
  StoryPicture,
  StoryPosters,
  StoryQuote,
  StoryRail,
  StoryReveal,
  StorySwatches,
  StoryText,
  StoryVideo,
  StoryWords,
} from '#components'

defineProps<{ sections: Section[]; id: string }>()

const kinds: Record<Section['type'], Component> = {
  text: StoryText,
  picture: StoryPicture,
  pair: StoryPair,
  video: StoryVideo,
  numbers: StoryNumbers,
  chapters: StoryChapters,
  quote: StoryQuote,
  rail: StoryRail,
  brochure: StoryBrochure,
  browser: StoryBrowser,
  icons: StoryIcons,
  grid: StoryGrid,
  words: StoryWords,
  posters: StoryPosters,
  swatches: StorySwatches,
  reveal: StoryReveal,
}
/** What the component needs: everything except the two keys used here. Empty fields count as missing. */
const fields = (section: Section) =>
  Object.fromEntries(Object.entries(section).filter(([key, value]) => key !== 'type' && key !== 'tone' && value !== null && value !== ''))
</script>

<template>
  <div class="story">
    <section v-for="(s, i) in sections" :key="id + i" :class="['part', s.tone ?? 'own']">
      <component :is="kinds[s.type]" v-bind="fields(s)" />
    </section>
  </div>
</template>

<style>
.story .part {
  background: var(--b);
  color: var(--i);
  --line: color-mix(in srgb, var(--i) 28%, transparent);
}
.story .dark {
  --b: #141414;
  --i: #f3f2ef;
}
.story .light {
  --b: #ecebe8;
  --i: #141414;
}
.story .red {
  --b: #d8251f;
  --i: #fff;
}
.story h3 {
  margin: 0;
  grid-column: 1 / 5;
  font-weight: 500;
  font-size: clamp(24px, 2.1vw, 38px);
  line-height: 1.12;
  letter-spacing: -0.03em;
  padding-right: 12px;
}
.story .big-text {
  font-weight: 500;
  font-size: clamp(30px, 4.1vw, 78px);
  line-height: 1.06;
  letter-spacing: -0.045em;
}
@media (max-width: 833px) {
  .story h3 {
    grid-column: 1 / -1;
    margin-bottom: 20px;
  }
}
</style>
