<script setup lang="ts">
defineProps<{ title: string; body: string; event: string; items: { art: string; label: string; picture?: string }[] }>()
const asset = useAsset()
</script>
<template>
  <div class="band">
    <div class="g">
      <h3 class="rv">{{ title }}</h3>
      <p class="rv">{{ body }}</p>
    </div>
    <ul class="g" data-p>
      <li v-for="(i, n) in items" :key="n" :class="i.art">
        <img v-if="i.picture" class="photo" :src="asset(i.picture)" :alt="i.label" loading="lazy" />
        <div v-else class="in">
          <strong>{{ i.label }}</strong>
          <svg viewBox="0 0 300 300" aria-hidden="true">
            <g v-if="i.art === 'talent'" fill="none" stroke-width="27">
              <path d="M28 300V150a122 122 0 0 1 244 0V300" stroke="#f3f2ef" />
              <path d="M66 300V150a84 84 0 0 1 168 0V300" stroke="#141414" />
              <path d="M104 300V150a46 46 0 0 1 92 0V300" stroke="#f3f2ef" />
            </g>
            <g v-else-if="i.art === 'film'">
              <circle cx="150" cy="150" r="128" fill="#f3f2ef" />
              <circle
                v-for="k in 5"
                :key="k"
                :cx="150 + 74 * Math.cos(k * 1.2566 - 1.57)"
                :cy="150 + 74 * Math.sin(k * 1.2566 - 1.57)"
                r="30"
                :fill="k === 1 ? '#d8251f' : '#141414'"
              />
              <circle cx="150" cy="150" r="12" fill="#141414" />
            </g>
            <g v-else>
              <rect x="26" y="40" width="150" height="196" fill="#141414" />
              <circle cx="101" cy="138" r="52" fill="#f3f2ef" />
              <rect x="196" y="40" width="78" height="92" fill="#d8251f" />
              <path d="M196 236L235 152L274 236Z" fill="#141414" />
            </g></svg
          ><span class="m">{{ event }}</span>
        </div>
      </li>
    </ul>
  </div>
</template>
<style scoped>
.g > p {
  grid-column: 5 / 11;
  font-size: 18px;
  max-width: 46ch;
}
ul {
  margin-top: 70px;
}
li {
  grid-column: span 4;
  transform: translateY(calc((0.5 - var(--p)) * var(--m)));
}
.talent {
  --m: 60px;
}
.film {
  --m: 190px;
}
.gallery {
  --m: 110px;
}
.in {
  aspect-ratio: 5 / 7;
  padding: 7%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: #d8251f;
  color: #fff;
  transition: transform 0.8s var(--ease);
}
li:hover .in {
  transform: rotate(-1.6deg) scale(1.015);
}
.film .in {
  background: #141414;
}
.gallery .in {
  background: #f3f2ef;
  color: #141414;
}
.photo {
  display: block;
  width: 100%;
  aspect-ratio: 5 / 7;
  object-fit: cover;
}
strong {
  font-weight: 500;
  font-size: clamp(30px, 4.6vw, 84px);
  line-height: 0.95;
  letter-spacing: -0.055em;
}
svg {
  width: 100%;
}
@media (max-width: 833px) {
  .g > p,
  li {
    grid-column: 1 / -1;
  }
  li {
    transform: none;
    margin-bottom: 16px;
  }
  strong {
    font-size: 13vw;
  }
}
</style>
