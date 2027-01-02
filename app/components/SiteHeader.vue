<script setup lang="ts">
const site = useSite()
const links = ['work', 'agency', 'method', 'contact'] as const
</script>

<template>
  <header id="top">
    <a href="#start" class="brand">{{ site.content.settings.name }}</a>
    <nav aria-label="Main">
      <a v-for="l in links" :key="l" :href="'#' + l">{{ site.ui[l] }}</a>
    </nav>
    <span class="tools">
      <button id="pause" class="home">{{ site.rolling ? site.ui.pause : site.ui.play }}</button>
      <button id="listBtn" class="home" aria-expanded="false" aria-controls="list">{{ site.ui.list }}</button>
      <button
        :lang="site.locale === 'en' ? 'fr' : 'en'"
        :aria-label="site.locale === 'en' ? 'FR, Français' : 'EN, English'"
        @click="site.toggleLocale()"
      >
        {{ site.locale === 'en' ? 'FR' : 'EN' }}
      </button>
    </span>
  </header>
</template>

<style scoped>
#top {
  position: fixed;
  z-index: 12;
  inset: 0 0 auto;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 8px var(--pad);
  color: var(--hi, var(--ink));
  background: var(--hb, transparent);
  font-weight: 500;
}
a,
button {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}
.brand {
  font-size: 18px;
  letter-spacing: -0.02em;
}
nav {
  display: flex;
  gap: clamp(18px, 3vw, 48px);
}
nav a {
  position: relative;
}
nav a::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 9px;
  height: 1.5px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.6s var(--ease);
}
nav a:hover::after,
nav a[aria-current]::after {
  transform: scaleX(1);
  transform-origin: left;
}
.tools {
  display: flex;
  gap: 26px;
  justify-content: flex-end;
}
.home {
  transition: opacity 0.3s;
}
:global(body.away #top .home) {
  opacity: 0;
  visibility: hidden;
}
:global(body.start #top #listBtn) {
  opacity: 0;
  visibility: hidden;
}
:global(body.deep #top) {
  visibility: hidden;
}
@media (max-width: 833px), (max-aspect-ratio: 1/1) {
  #top {
    grid-template-columns: 1fr auto;
    padding-block: 4px;
  }
  nav {
    grid-row: 2;
    grid-column: 1 / -1;
    justify-content: space-between;
    gap: 8px;
  }
}
</style>
