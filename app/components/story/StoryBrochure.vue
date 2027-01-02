<script setup lang="ts">
defineProps<{ title: string; body: string; cover: string; picture: string; leftPage: string; rightPage: string }>()
const asset = useAsset()
</script>
<template>
  <div class="band">
    <div class="g">
      <h3 class="rv">{{ title }}</h3>
      <p class="rv">{{ body }}</p>
    </div>
    <div class="desk" data-p aria-hidden="true">
      <div class="book">
        <div class="pg base">
          <strong>{{ rightPage }}</strong><i v-for="k in 7" :key="k" :style="{ width: 92 - ((k * 23) % 40) + '%' }" />
        </div>
        <div class="flap">
          <div class="pg front">
            <span>{{ cover }}</span><u />
          </div>
          <div class="pg back">
            <img :src="asset(picture)" alt="" loading="lazy" /><strong>{{ leftPage }}</strong>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.g > p {
  grid-column: 5 / 11;
  font-size: 18px;
  max-width: 46ch;
}
.desk {
  --o: clamp(0, (var(--p) - 0.22) * 3.4, 1);
  display: grid;
  place-items: center;
  perspective: 2200px;
  margin-top: 60px;
  overflow: hidden;
  padding: 30px 0 50px;
}
.book {
  position: relative;
  width: min(30vw, 420px);
  aspect-ratio: 3 / 4;
  transform-style: preserve-3d;
  transform: translateX(calc(var(--o) * 50%)) rotateX(12deg);
}
.pg {
  position: absolute;
  inset: 0;
  background: #f3f2ef;
  color: #141414;
  padding: 9%;
  overflow: hidden;
}
.base strong {
  display: block;
  margin-bottom: 14%;
}
.base i {
  display: block;
  height: 2px;
  background: #14141455;
  margin-bottom: 6.5%;
}
.flap {
  position: absolute;
  inset: 0;
  transform-origin: left;
  transform-style: preserve-3d;
  transform: rotateY(calc(var(--o) * -172deg));
}
.flap .pg {
  backface-visibility: hidden;
}
.front {
  background: #d8251f;
  color: #fff;
}
.front span,
strong {
  font-weight: 500;
  font-size: clamp(20px, 2.5vw, 38px);
  line-height: 1.02;
  letter-spacing: -0.04em;
  display: block;
}
.front u {
  position: absolute;
  width: 90%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #141414;
  right: -25%;
  bottom: -12%;
}
.back {
  transform: rotateY(180deg);
  padding: 0;
}
.back img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.back strong {
  position: absolute;
  left: 9%;
  bottom: 7%;
  right: 9%;
  color: #fff;
  text-shadow: 0 0 24px #0008;
}
@media (max-width: 833px) {
  .g > p {
    grid-column: 1 / -1;
  }
  .book {
    width: 42vw;
  }
}
@media (prefers-reduced-motion: reduce) {
  .desk {
    --o: 1;
  }
}
</style>
