<script setup lang="ts">
defineProps<{ title: string; body: string; items: { art: string; label: string; picture?: string }[] }>()
const asset = useAsset()
</script>
<template>
  <div class="g band">
    <h3 class="rv">{{ title }}</h3>
    <p class="rv">{{ body }}</p>
    <ul>
      <li v-for="(i, n) in items" :key="n" class="rv">
        <img v-if="i.picture" :src="asset(i.picture)" alt="" loading="lazy" /><svg
          v-else
          viewBox="-60 -60 120 120"
          fill="none"
          stroke="currentColor"
          stroke-width="9"
          aria-hidden="true"
        >
          <template v-if="i.art === 'navigation'">
            <circle r="46" />
            <path class="turn" d="M0-30L11 0L0 30L-11 0Z" fill="#d8251f" stroke="none" />
          </template>
          <template v-else-if="i.art === 'ocean'">
            <circle r="46" />
            <g class="sway" stroke="#d8251f">
              <path d="M-34-10q8.500-9 17 0t17 0t17 0t17 0" />
              <path d="M-34 12q8.500-9 17 0t17 0t17 0t17 0" />
            </g>
          </template>
          <template v-else-if="i.art === 'coast'">
            <path class="rise" d="M-46 0A46 46 0 0 0 46 0Q23-16 0 0T-46 0Z" fill="#d8251f" stroke="none" />
            <circle r="46" />
          </template>
          <template v-else>
            <circle class="c1" cx="-20" cy="-20" r="26" />
            <circle class="c2" cx="20" cy="-20" r="26" />
            <circle class="c3" cx="-20" cy="20" r="26" />
            <circle class="c4" cx="20" cy="20" r="26" stroke="#d8251f" />
          </template></svg
        ><span>{{ i.label }}</span>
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
  grid-column: 1 / -1;
  margin-top: 70px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 40px var(--gut);
}
li {
  border-top: 1px solid var(--line);
  padding-top: 34px;
}
svg,
img {
  display: block;
  width: 72%;
  aspect-ratio: 1;
  object-fit: contain;
  margin-bottom: 34px;
}
span {
  font-weight: 500;
  font-size: 21px;
  letter-spacing: -0.02em;
}
svg * {
  transition: transform 0.9s var(--ease);
}
li:hover .turn {
  transform: rotate(225deg);
}
li:hover .sway {
  transform: translateX(-6px);
}
li:hover .rise {
  transform: translateY(-9px);
}
li:hover .c1 {
  transform: translate(8px, 8px);
}
li:hover .c2 {
  transform: translate(-8px, 8px);
}
li:hover .c3 {
  transform: translate(8px, -8px);
}
li:hover .c4 {
  transform: translate(-8px, -8px);
}
@media (max-width: 833px) {
  .g > p {
    grid-column: 1 / -1;
  }
  ul {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
