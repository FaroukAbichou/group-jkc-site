<script setup lang="ts">
const site = useSite()
const asset = useAsset()
const project = computed(() => site.content.projects[site.current]!)
const next = computed(() => site.content.projects[(site.current + 1) % site.content.projects.length]!)
</script>

<template>
  <section id="page" class="over" :aria-label="project.name" :style="{ '--b': project.bg, '--i': project.ink }">
    <div>
      <button class="x">{{ site.ui.close }}</button>
      <div id="hero"><img :src="asset(project.cover)" :alt="project.coverAlt ?? ''" /></div>
      <div class="g copy">
        <h2>{{ project.name }}</h2>
        <p>{{ project.summary }}</p>
      </div>
      <dl class="g facts">
        <div>
          <dt class="m">{{ site.ui.client }}</dt>
          <dd>{{ project.client }}</dd>
        </div>
        <div>
          <dt class="m">{{ site.ui.type }}</dt>
          <dd>{{ project.kind }}</dd>
        </div>
        <div>
          <dt class="m">{{ site.ui.place }}</dt>
          <dd>{{ project.where }}</dd>
        </div>
        <div>
          <dt class="m">{{ site.ui.workDone }}</dt>
          <dd v-for="w in project.work" :key="w">{{ w }}</dd>
        </div>
      </dl>
      <StorySections :id="project.address" :sections="project.sections" />
      <p v-if="project.illustrations" class="m stand">{{ site.ui.illustrations }}</p>
      <button id="next" class="big" :style="{ background: next.bg, color: next.ink }">
        <small>{{ site.ui.nextProject }}</small>{{ next.name }}
      </button>
    </div>
  </section>
</template>

<style scoped>
#page {
  z-index: 5;
  background: var(--b);
  color: var(--i);
}
#page .x {
  background: var(--i);
  color: var(--b);
}
#hero {
  height: 100svh;
  position: relative;
  overflow: hidden;
}
#hero img {
  --s: max(100vw, 100svh);
  position: absolute;
  left: calc(50% - var(--s) / 2);
  top: calc(50% - var(--s) / 2);
  width: var(--s);
  height: var(--s);
  max-width: none;
  object-fit: cover;
}
.copy {
  padding-block: clamp(48px, 6vw, 110px) clamp(56px, 7vw, 130px);
  align-items: start;
  row-gap: 28px;
}
.copy h2 {
  overflow-wrap: anywhere;
  grid-column: 1 / 6;
  font-size: clamp(46px, 6vw, 112px);
  line-height: 1;
  letter-spacing: -0.055em;
  margin-left: -0.04em;
}
.copy p {
  grid-column: 6 / 12;
  font-size: clamp(21px, 2.3vw, 40px);
  line-height: 1.24;
  letter-spacing: -0.025em;
  font-weight: 500;
}
.facts {
  padding-bottom: clamp(56px, 7vw, 130px);
  row-gap: 28px;
}
.facts div {
  grid-column: span 3;
  border-top: 1px solid color-mix(in srgb, var(--i) 28%, transparent);
  padding-top: 12px;
}
.facts dt {
  margin-bottom: 14px;
}
.facts dd {
  line-height: 1.4;
  font-weight: 400;
}
.stand {
  padding: 22px var(--pad);
  background: var(--black);
  color: #f3f2ef;
}
@media (max-width: 833px) {
  .copy h2,
  .copy p {
    grid-column: 1 / -1;
  }
}
</style>
