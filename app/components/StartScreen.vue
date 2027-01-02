<script setup lang="ts">
const site = useSite()
const asset = useAsset()
const start = computed(() => site.content.settings)
</script>

<template>
  <div>
    <section id="intro" :aria-label="start.tagline">
      <img :src="asset(start.startPicture)" alt="" />
      <video
        v-if="start.startFilm"
        id="film"
        :src="asset(start.startFilm)"
        muted
        loop
        playsinline
        preload="auto"
        tabindex="-1"
        aria-hidden="true"
      />
      <div class="g">
        <h1>
          <span>{{ start.name }}</span>
        </h1>
        <p class="lead">{{ start.tagline }}</p>
        <p v-if="!start.approved" class="m note">{{ site.ui.concept }}</p>
        <button id="enter" class="m">{{ site.ui.enter }}</button>
      </div>
    </section>
    <div id="veil" aria-hidden="true" />
    <div id="load" aria-hidden="true">
      <div class="g m">
        <span>{{ start.name }}</span><span id="count">0</span>
      </div>
      <i id="bar" />
    </div>
  </div>
</template>

<style scoped>
#intro {
  position: fixed;
  inset: 0;
  z-index: 4;
  overflow: hidden;
  background: var(--black);
  color: #fff;
  touch-action: none;
  display: grid;
  align-items: end;
}
img,
video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
#intro::after {
  content: '';
  position: absolute;
  inset: 0;
  background: #141414;
  opacity: 0.4;
}
.g {
  position: relative;
  z-index: 1;
  align-items: end;
  padding-bottom: 4.5svh;
  width: 100%;
}
h1 {
  grid-column: 1 / 9;
  overflow: hidden;
  font-size: clamp(64px, 13vw, 250px);
  line-height: 1.02;
  letter-spacing: -0.06em;
  margin-left: -0.05em;
}
h1 span {
  display: block;
}
.lead {
  grid-column: 9 / -1;
  padding-bottom: 1.4vw;
}
#enter {
  grid-column: 9 / -1;
  grid-row: 2;
  justify-self: start;
  min-height: 44px;
}
.note {
  grid-column: 1 / 9;
  grid-row: 2;
  align-self: center;
}
video {
  opacity: 0;
  transition: opacity 1s;
}
video.on {
  opacity: 1;
}
#veil {
  position: fixed;
  inset: 0;
  z-index: 11;
  background: var(--black);
  opacity: 0;
  visibility: hidden;
}
#load {
  position: fixed;
  inset: 0;
  z-index: 30;
  background: var(--black);
  color: #f3f2ef;
  display: grid;
  align-items: end;
}
#load .g {
  grid-template-columns: 1fr auto;
  padding-bottom: 28px;
}
#bar {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 3px;
  background: var(--red);
  transform: scaleX(0);
  transform-origin: left;
}
@media (max-width: 833px) {
  h1,
  .lead,
  .note,
  #enter {
    grid-column: 1 / -1;
    grid-row: auto;
  }
  .lead {
    margin-top: 14px;
  }
}
</style>
