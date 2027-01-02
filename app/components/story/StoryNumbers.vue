<script setup lang="ts">
defineProps<{ items: { number: number; suffix?: string; label: string }[] }>()
const site = useSite()
const language = computed(() => (site.locale === 'fr' ? 'fr-CA' : 'en-CA'))
const show = (n: number) => n.toLocaleString(language.value)
</script>
<template>
  <ul class="g band">
    <li v-for="(i, k) in items" :key="k" :style="{ gridColumn: 'span ' + 12 / items.length }">
      <b
        ><span :data-count="i.number" :data-lang="language">{{ show(i.number) }}</span
        >{{ i.suffix }}</b
      >
      <p class="m">{{ i.label }}</p>
    </li>
  </ul>
</template>
<style scoped>
.band {
  row-gap: 44px;
}
li {
  border-top: 1px solid var(--line);
  padding-top: 14px;
}
b {
  display: block;
  white-space: nowrap;
  font-weight: 500;
  font-size: clamp(64px, 10.4vw, 200px);
  line-height: 1;
  letter-spacing: -0.065em;
  margin-left: -0.05em;
  font-variant-numeric: tabular-nums;
}
p {
  margin-top: 16px;
  max-width: 30ch;
}
@media (max-width: 833px) {
  li {
    grid-column: 1 / -1 !important;
  }
  b {
    font-size: 24vw;
  }
}
</style>
