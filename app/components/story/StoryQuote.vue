<script setup lang="ts">
defineProps<{ words: string; who: string; role: string }>()
</script>
<template>
  <figure class="g band">
    <blockquote class="rv">{{ words }}</blockquote>
    <figcaption class="rv">
      <b>{{ who }}</b><span class="m">{{ role }}</span>
    </figcaption>
  </figure>
</template>
<style scoped>
figure {
  margin: 0;
  min-height: 86svh;
  align-content: space-between;
  row-gap: 60px;
}
blockquote {
  margin: 0;
  grid-column: 1 / 12;
  font-weight: 500;
  font-size: clamp(40px, 7.4vw, 140px);
  line-height: 1;
  letter-spacing: -0.055em;
}
figcaption {
  grid-column: 7 / -1;
}
b {
  display: block;
  font-weight: 500;
  font-size: 24px;
  letter-spacing: -0.025em;
  margin-bottom: 4px;
}
@media (max-width: 833px) {
  blockquote,
  figcaption {
    grid-column: 1 / -1;
  }
}
</style>
