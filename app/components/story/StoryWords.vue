<script setup lang="ts">
defineProps<{ items: string[] }>()
</script>
<template>
  <div class="w" data-p>
    <ul>
      <li v-for="i in items" :key="i">{{ i }}</li>
    </ul>
  </div>
</template>
<style scoped>
.w {
  overflow: hidden;
  padding-block: clamp(40px, 5vw, 90px);
}
ul {
  display: flex;
  width: max-content;
  gap: 0.34em;
  padding-inline: var(--pad);
  font-weight: 500;
  font-size: clamp(90px, 19vw, 360px);
  line-height: 1.06;
  letter-spacing: -0.065em;
  transform: translateX(calc(var(--p) * (100vw - 100%)));
}
li:nth-child(even) {
  color: #141414;
}
@media (prefers-reduced-motion: reduce) {
  ul {
    width: auto;
    flex-wrap: wrap;
    font-size: 10vw;
    transform: none;
  }
}
</style>
