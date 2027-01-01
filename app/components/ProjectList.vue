<script setup lang='ts'>
import { useSite } from '../stores/site'
const site = useSite()
</script>

<template>
  <section id="list" class="over" :aria-label="site.ui.list"><div>
    <button class="x">{{ site.ui.close }}</button>
    <ul><li v-for="p in site.t.projects" :key="p.id"><button class="g"><b>{{ p.name }}</b><span class="m">{{ p.kind }}</span><span class="m">{{ p.where }}</span><img :src="`img/${p.id}.jpg`" alt="" loading="lazy"></button></li></ul>
  </div></section>
</template>

<style scoped>
#list { z-index: 5; background: var(--black); color: #f3f2ef }
ul { padding: 88px 0 40px }
li { border-top: 1px solid #f3f2ef33 } li:last-child { border-bottom: 1px solid #f3f2ef33 }
button.g { width: 100%; align-items: center; text-align: left; padding-block: 12px }
b { grid-column: 1 / 6; font-weight: 500; font-size: clamp(34px, 5.6vw, 104px); letter-spacing: -.05em; line-height: 1.08; transition: transform .6s var(--ease) }
span:nth-of-type(1) { grid-column: 6 / 9 } span:nth-of-type(2) { grid-column: 9 / 11 }
img { grid-column: 11 / -1; justify-self: end; width: 100%; max-width: 110px; aspect-ratio: 1; border-radius: 50%; object-fit: cover; transform: scale(.55); transition: transform .7s var(--ease) }
button:hover b { transform: translateX(14px) } button:hover img, button:focus-visible img { transform: none }
@media (max-width: 833px) {
  b { grid-column: 1 / 6 } img { transform: none; grid-column: 6 / -1; grid-row: 1 } span:nth-of-type(1) { grid-column: 1 / -1 } span:nth-of-type(2) { display: none }
}
</style>
