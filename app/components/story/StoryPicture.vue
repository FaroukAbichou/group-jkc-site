<script setup lang="ts">
defineProps<{ picture: string; alt?: string }>()
const asset = useAsset()
</script>
<template>
  <div class="w" data-p><img :src="asset(picture)" :alt="alt ?? ''" loading="lazy" /></div>
</template>
<style scoped>
.w {
  height: min(100svh, 62vw);
  overflow: hidden;
}
img {
  display: block;
  width: 100%;
  height: 116%;
  object-fit: cover;
  transform: translateY(calc(var(--p) * -13%));
}
@media (max-width: 833px) {
  .w {
    height: 76svh;
  }
}
</style>
