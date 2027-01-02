<script setup lang="ts">
defineProps<{ picture: string; title: string }>()
const asset = useAsset()
</script>
<template>
  <div class="w" data-pin>
    <div class="s">
      <div class="c"><img :src="asset(picture)" alt="" loading="lazy" /></div>
      <h3>{{ title }}</h3>
    </div>
  </div>
</template>
<style scoped>
.w {
  --p: 0;
  height: 220svh;
}
.s {
  position: sticky;
  top: 0;
  height: 100svh;
  overflow: hidden;
  display: grid;
  place-items: center;
}
.c {
  position: absolute;
  inset: 0;
  clip-path: circle(calc(13vmin + var(--p) * 110vmax));
}
img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(calc(1.35 - var(--p) * 0.35));
}
h3 {
  position: relative;
  text-align: center;
  color: #fff;
  font-size: clamp(48px, 10vw, 190px) !important;
  line-height: 0.95 !important;
  letter-spacing: -0.06em !important;
  mix-blend-mode: difference;
}
@media (prefers-reduced-motion: reduce) {
  .w {
    height: 100svh;
  }
  .c {
    clip-path: none;
  }
  img {
    transform: none;
  }
}
</style>
