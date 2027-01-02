<script setup lang="ts">
const site = useSite()
const asset = useAsset()
const N = site.content.projects.length,
  TAU = Math.PI * 2,
  r3 = (n: number) => +n.toFixed(3)
const dots = Array.from({ length: N * 10 }, (_, i) => ({
  x: r3(Math.sin((i / (N * 10)) * TAU) * 388),
  y: r3(-Math.cos((i / (N * 10)) * TAU) * 388),
  r: i % 10 ? 2 : 6,
}))
const spot = (i: number) => ({ left: r3(50 + Math.sin((i / N) * TAU) * 44) + '%', top: r3(50 - Math.cos((i / N) * TAU) * 44) + '%' })
</script>

<template>
  <main id="stage">
    <p class="m hint">{{ site.content.settings.clockHint }}</p>
    <div id="dial">
      <button id="media">
        <span id="par"
          ><img v-for="p in site.content.projects" :key="p.address" :src="asset(p.cover)" alt="" draggable="false" decoding="async"
        /></span>
      </button>
      <svg viewBox="-500 -500 1000 1000" aria-hidden="true">
        <circle v-for="(d, i) in dots" :key="i" :cx="d.x" :cy="d.y" :r="d.r" fill="var(--ink)" />
        <path id="trail" fill="none" stroke="var(--hot)" stroke-width="24" />
        <g id="hand" stroke="var(--ink)" fill="none" stroke-width="2.5">
          <path d="M0 64V-405" />
          <circle cy="-440" r="35" />
          <circle r="9" fill="var(--hot)" stroke="none" />
        </g>
      </svg>
      <div id="nums">
        <button v-for="(p, i) in site.content.projects" :key="p.address" :style="spot(i)" :aria-label="`${i + 1} ${p.name}`">
          {{ i + 1 }}
        </button>
      </div>
    </div>
    <div class="info">
      <div id="kind" class="roll m" />
      <h1 id="name" class="roll" />
      <div id="where" class="roll m" />
      <button id="open">{{ site.ui.viewProject }}</button>
    </div>
    <p v-if="!site.content.settings.approved" class="m concept">{{ site.ui.concept }}</p>
    <div id="say" class="sr" aria-live="polite" />
  </main>
</template>

<style scoped>
#stage {
  position: fixed;
  inset: 0;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  cursor: grab;
}
#stage.drag {
  cursor: grabbing;
}
.hint {
  position: absolute;
  left: var(--pad);
  top: 84px;
  max-width: 30ch;
}
#dial {
  --d: min(90svh, 58vw);
  position: absolute;
  width: var(--d);
  height: var(--d);
  right: 3vw;
  top: 50%;
  margin-top: calc(var(--d) / -2);
}
svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}
#media {
  position: absolute;
  inset: 15%;
  width: 70%;
  height: 70%;
  border-radius: 50%;
  overflow: hidden;
  clip-path: circle(50%);
  display: block;
}
#par {
  position: absolute;
  inset: 0;
  display: block;
  will-change: transform;
}
img {
  position: absolute;
  inset: -4%;
  width: 108%;
  height: 108%;
  object-fit: cover;
  will-change: transform, opacity;
}
#nums button {
  position: absolute;
  width: 48px;
  height: 48px;
  margin: -24px;
  border-radius: 50%;
  font: 400 clamp(14px, 1.15vw, 18px) var(--mono);
}
.concept {
  position: absolute;
  right: var(--pad);
  bottom: 1.6svh;
  font-size: 12px;
}
.info {
  position: absolute;
  left: var(--pad);
  bottom: 4.5svh;
  width: 37vw;
  pointer-events: none;
}
#name {
  align-items: end;
  overflow-wrap: anywhere;
  text-wrap: balance;
  font-size: clamp(46px, 6vw, 112px);
  line-height: 1.06;
  letter-spacing: -0.05em;
  margin: 2px 0 6px -0.04em;
}
#open {
  pointer-events: auto;
  margin-top: 22px;
  height: 46px;
  padding: 0 22px;
  border-radius: 23px;
  background: var(--ink);
  color: var(--bg);
  font-weight: 500;
}
@media (max-width: 833px), (max-aspect-ratio: 1/1) {
  #dial {
    --d: min(94vw, 52svh);
    right: auto;
    left: 50%;
    margin-left: calc(var(--d) / -2);
    top: 104px;
    margin-top: 0;
  }
  .hint {
    display: none;
  }
  .concept {
    left: var(--pad);
    right: var(--pad);
    bottom: 1.2svh;
    font-size: 11px;
  }
  .info {
    width: auto;
    right: var(--pad);
    bottom: 6.5svh;
  }
  #name {
    font-size: clamp(46px, 14vw, 110px);
  }
  #open {
    margin-top: 14px;
  }
}
</style>
