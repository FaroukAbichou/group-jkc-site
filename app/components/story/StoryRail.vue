<script setup lang="ts">
defineProps<{ title: string; body: string; items: { art: string; label: string; picture?: string }[] }>()
const site = useSite(),
  rail = ref<HTMLElement>()
const move = (d: number) =>
  rail.value?.scrollBy({
    left: d * (rail.value.firstElementChild as HTMLElement).offsetWidth,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  })

const asset = useAsset()
</script>
<template>
  <div class="band">
    <div class="g top">
      <h3 class="rv">{{ title }}</h3>
      <p class="rv">{{ body }}</p>
      <div class="n">
        <button :aria-label="site.ui.previous" @click="move(-1)">←</button><button :aria-label="site.ui.next" @click="move(1)">→</button>
      </div>
    </div>
    <ul ref="rail" tabindex="0" :aria-label="title">
      <li v-for="(i, n) in items" :key="n" :class="i.art">
        <img v-if="i.picture" :src="asset(i.picture)" alt="" loading="lazy" /><svg
          v-else
          viewBox="0 0 400 300"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g v-if="i.art === 'fire'">
            <path
              v-for="k in 9"
              :key="k"
              :d="`M${k * 50 - 75} 300 Q${k * 50 - 70} ${150 - ((k * 37) % 90)} ${k * 50 - 42} ${70 + ((k * 53) % 110)} Q${k * 50 - 20} ${190 - ((k * 29) % 60)} ${k * 50 + 5} 300Z`"
              :fill="k % 3 ? '#d8251f' : '#f3f2ef'"
            />
          </g>
          <g v-else-if="i.art === 'tornado'" fill="none" stroke="#141414" stroke-width="9">
            <ellipse
              v-for="k in 11"
              :key="k"
              :cx="200 + Math.sin(k * 0.8) * (26 - k)"
              :cy="28 + k * 23"
              :rx="150 - k * 12.5"
              :ry="13 - k * 0.7"
              :stroke="k === 7 ? '#d8251f' : '#141414'"
            />
          </g>
          <g v-else-if="i.art === 'quake'" fill="none" stroke="#f3f2ef" stroke-width="7">
            <path
              v-for="k in 12"
              :key="k"
              :d="`M0 ${k * 25 - 12}H170L190 ${k * 25 - 42}L215 ${k * 25 + 16}L232 ${k * 25 - 2}H400`"
              :stroke="k === 6 ? '#d8251f' : '#f3f2ef'"
            />
          </g>
          <g v-else fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round">
            <path
              v-for="k in 6"
              :key="k"
              :d="`M${200 + 24 * Math.cos(k * 1.047)} ${150 + 24 * Math.sin(k * 1.047)}Q${200 + 110 * Math.cos(k * 1.047 + 0.35)} ${150 + 110 * Math.sin(k * 1.047 + 0.35)} ${200 + 170 * Math.cos(k * 1.047 + 1.25)} ${150 + 170 * Math.sin(k * 1.047 + 1.25)}`"
            />
            <circle cx="200" cy="150" r="14" fill="#141414" stroke="none" />
          </g>
        </svg>
        <p>{{ i.label }}</p>
      </li>
    </ul>
  </div>
</template>
<style scoped>
.top {
  align-items: end;
  margin-bottom: 36px;
}
.top p {
  grid-column: 5 / 10;
  font-size: 18px;
  max-width: 44ch;
}
.n {
  grid-column: 11 / -1;
  justify-self: end;
  display: flex;
  gap: 8px;
}
.n button {
  width: 48px;
  height: 48px;
  border: 1px solid currentColor;
  border-radius: 50%;
  font-size: 20px;
  transition:
    background 0.3s,
    color 0.3s;
}
.n button:hover {
  background: var(--i);
  color: var(--b);
}
ul {
  display: flex;
  gap: var(--gut);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: var(--pad);
  padding: 4px var(--pad);
  scrollbar-width: none;
}
ul::-webkit-scrollbar {
  display: none;
}
li {
  flex: 0 0 min(46vw, 760px);
  scroll-snap-align: start;
}
svg,
img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background: #141414;
}
.tornado svg {
  background: #c9c8c5;
}
.hurricane svg {
  background: #d8251f;
}
li p {
  margin-top: 12px;
  font-weight: 500;
  font-size: 21px;
  letter-spacing: -0.02em;
}
@media (max-width: 833px) {
  .top p {
    grid-column: 1 / -1;
  }
  .n {
    grid-column: 1 / -1;
    justify-self: start;
    margin-top: 20px;
  }
  li {
    flex-basis: 82vw;
  }
}
</style>
