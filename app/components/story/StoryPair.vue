<script setup lang="ts">
defineProps<{ left: string; right: string; title: string; body: string }>()
const asset = useAsset()
</script>
<template>
  <div class="g band" data-p>
    <img class="a" :src="asset(left)" alt="" loading="lazy" />
    <div class="t">
      <h3 class="rv">{{ title }}</h3>
      <p class="rv">{{ body }}</p>
    </div>
    <img class="b" :src="asset(right)" alt="" loading="lazy" />
  </div>
</template>
<style scoped>
.g {
  align-items: end;
}
img {
  width: 100%;
  object-fit: cover;
  display: block;
}
.a {
  grid-column: 1 / 7;
  grid-row: 1 / 3;
  aspect-ratio: 4 / 5;
  transform: translateY(calc((0.5 - var(--p)) * 90px));
}
.t {
  grid-column: 8 / 12;
  align-self: start;
  padding-top: 2vw;
}
.t p {
  margin-top: 18px;
  font-size: 18px;
  max-width: 36ch;
}
.b {
  grid-column: 8 / -1;
  aspect-ratio: 1;
  transform: translateY(calc((0.5 - var(--p)) * -90px));
}
@media (max-width: 833px) {
  .a,
  .b,
  .t {
    grid-column: 1 / -1;
    grid-row: auto;
    transform: none;
  }
  .t {
    padding: 30px 0;
  }
  .b {
    width: 70%;
    justify-self: end;
  }
}
</style>
