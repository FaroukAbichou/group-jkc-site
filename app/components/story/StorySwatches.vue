<script setup lang="ts">defineProps<{ title: string; body: string; items: { tone: string; label: string }[] }>()</script>
<template><div class="g band"><h3 class="rv">{{ title }}</h3><p class="rv">{{ body }}</p><ul><li v-for="i in items" :key="i.tone" class="rv"><i :class="i.tone" /><span>{{ i.label }}</span></li></ul></div></template>
<style scoped>
.g > p { grid-column: 5 / 11; font-size: 18px; max-width: 46ch } ul { grid-column: 1 / -1; margin-top: 70px; display: flex; gap: var(--gut) } li { flex: 1; transition: flex .8s var(--ease), opacity .9s var(--ease), transform 1.1s var(--ease) } li:hover { flex: 1.9 } li i { display: block; height: 52svh } span { display: block; margin-top: 14px; font-weight: 500; font-size: 21px; letter-spacing: -.02em }
.gold { background: linear-gradient(115deg, #7d5a1e, #f4d58a 38%, #b98a35 58%, #ffe9b0 74%, #8a6423) } .silver { background: linear-gradient(115deg, #6e7072, #f6f7f8 38%, #a5a8ab 58%, #fff 74%, #7a7d80) } .platinum { background: linear-gradient(115deg, #4c5054, #cdd2d6 40%, #80868b 60%, #e6eaed 76%, #5b6065) }
.gem { background: conic-gradient(from 20deg at 55% 42%, #7a0c09, #f0564d, #a5130e, #ffb3ad, #5c0806, #d8251f, #7a0c09) } .pearl { background: radial-gradient(circle at 36% 30%, #fff, #f5ebe3 32%, #d9c9c6 62%, #b9aeb8 88%) }
@media (max-width: 833px) { .g > p { grid-column: 1 / -1 } ul { display: block } li { margin-bottom: 20px } li i { height: 17svh } }
</style>
