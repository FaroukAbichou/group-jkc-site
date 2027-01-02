<script setup lang="ts">
const site = useSite()
const contact = computed(() => site.content.settings)
const dots = Array.from({ length: 60 }, (_, i) => ({
  x: +(Math.sin((i / 60) * Math.PI * 2) * 232).toFixed(3),
  y: +(-Math.cos((i / 60) * Math.PI * 2) * 232).toFixed(3),
  r: i % 5 ? 1.5 : 4.5,
}))
</script>

<template>
  <div>
    <div id="shade" aria-hidden="true" />
    <section id="contact" class="over sec" role="dialog" :aria-label="site.ui.contact">
      <div>
        <button class="x">{{ site.ui.close }}</button>
        <div class="g open">
          <div class="info">
            <h1>{{ site.ui.contact }}</h1>
            <ul>
              <li v-if="contact.email">
                <button :data-copy="contact.email">
                  <span class="m">{{ site.ui.email }}</span><b>{{ contact.email }}</b
                  ><em class="m">{{ site.ui.copy }}</em>
                </button>
              </li>
              <li v-if="contact.phone">
                <button :data-copy="contact.phone">
                  <span class="m">{{ site.ui.phone }}</span><b>{{ contact.phone }}</b
                  ><em class="m">{{ site.ui.copy }}</em>
                </button>
              </li>
              <li v-if="contact.contactPage">
                <a :href="contact.contactPage"
                  ><span class="m">{{ site.ui.startProject }}</span
                  ><b>{{ site.ui.contactPage }}</b
                  ><em class="m">{{ site.ui.open }}</em></a
                >
              </li>
              <li v-if="contact.website">
                <button :data-copy="contact.website">
                  <span class="m">{{ site.ui.website }}</span><b>{{ contact.website }}</b
                  ><em class="m">{{ site.ui.copy }}</em>
                </button>
              </li>
              <li v-for="s in contact.social ?? []" :key="s.link">
                <a :href="s.link"
                  ><span class="m">{{ s.label }}</span
                  ><b>{{ s.link.replace(/^https?:\/\/(www\.)?/, '') }}</b
                  ><em class="m">{{ site.ui.open }}</em></a
                >
              </li>
            </ul>
            <p class="m cities">
              <span v-for="o in contact.offices" :key="o">{{ o }}</span>
            </p>
            <div id="copy-status" class="sr" aria-live="polite" />
          </div>
          <figure>
            <svg viewBox="-250 -250 500 500" aria-hidden="true">
              <circle v-for="(d, i) in dots" :key="i" :cx="d.x" :cy="d.y" :r="d.r" fill="currentColor" />
              <g stroke="currentColor" stroke-linecap="round">
                <path id="hours" d="M0 20V-112" stroke-width="10" />
                <path id="minutes" d="M0 26V-178" stroke-width="5" />
                <path id="seconds" d="M0 44V-206" stroke="var(--black)" stroke-width="2" />
              </g>
              <circle r="8" fill="var(--black)" />
            </svg>
            <figcaption class="m">{{ site.ui.localTime }}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
#shade {
  position: fixed;
  inset: 0;
  z-index: 13;
  background: #000;
  opacity: 0;
  visibility: hidden;
}
#contact {
  --b: var(--red);
  --i: #fff;
  --line: #ffffff66;
  z-index: 14;
  left: auto;
  width: min(760px, 62vw);
  transform: translateX(101%);
}
.open {
  min-height: 100svh;
  align-content: space-between;
  row-gap: 24px;
  padding-top: 76px;
  padding-bottom: 4svh;
}
.info,
figure {
  grid-column: 1 / -1;
}
h1 {
  font-size: clamp(58px, 8vw, 150px) !important;
}
ul {
  margin-top: 3.5svh;
  border-bottom: 1px solid var(--line);
}
li {
  border-top: 1px solid var(--line);
}
li > * {
  width: 100%;
  min-height: 60px;
  display: grid;
  grid-template-columns: 9em minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  text-align: left;
  transition:
    background 0.3s,
    color 0.3s;
}
b {
  font-weight: 500;
  font-size: 18px;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}
em {
  font-style: normal;
}
li a:hover b,
li button:hover b {
  text-decoration: underline;
  text-underline-offset: 5px;
}
li .ok {
  background: #fff;
  color: var(--black);
  padding-inline: 14px;
}
.cities {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 28px;
  margin-top: 18px;
}
figure {
  margin: 0;
  order: -1;
  display: flex;
  align-items: center;
  gap: 20px;
}
svg {
  display: block;
  width: auto;
  height: 27svh;
  aspect-ratio: 1;
}
#contact .x {
  background: #fff;
}
@media (max-width: 833px) {
  #contact {
    width: 100vw;
  }
  li > * {
    grid-template-columns: 7.5em minmax(0, 1fr) auto;
  }
  li .m {
    font-size: 12px;
  }
  b {
    font-size: 17px;
  }
}
</style>
