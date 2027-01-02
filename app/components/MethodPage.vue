<script setup lang="ts">
const site = useSite()
const method = computed(() => site.content.method)
const dots = Array.from({ length: 48 }, (_, i) => ({
  x: +(Math.sin((i / 48) * Math.PI * 2) * 214).toFixed(3),
  y: +(-Math.cos((i / 48) * Math.PI * 2) * 214).toFixed(3),
  r: i % 12 ? 1.5 : 4.5,
}))
</script>

<template>
  <section id="method" class="over sec" :aria-label="site.ui.method" tabindex="-1">
    <div>
      <div class="g open">
        <h1>{{ site.ui.method }}</h1>
        <p class="lead">{{ method.intro }}</p>
      </div>
      <div class="g run">
        <svg viewBox="-250 -250 500 500" aria-hidden="true">
          <circle v-for="(d, i) in dots" :key="i" :cx="d.x" :cy="d.y" :r="d.r" fill="currentColor" />
          <path id="dial-arc" fill="none" stroke="var(--red)" stroke-width="14" />
          <path id="dial-hand" d="M0 34V-206" stroke="currentColor" stroke-width="1.5" />
          <circle r="5" fill="var(--red)" />
        </svg>
        <div id="stages">
          <article v-for="(s, i) in method.stages" :key="i">
            <h2>{{ s.title }}</h2>
            <p class="lead">{{ s.text }}</p>
          </article>
        </div>
      </div>
      <div class="g band">
        <h2 class="rv">{{ method.principlesTitle }}</h2>
        <ul class="acc">
          <li v-for="(p, i) in method.principles" :key="i" class="rv">
            <button aria-expanded="false">
              <b>{{ p.title }}</b><i />
            </button>
            <div class="d">
              <div>
                <p>{{ p.text }}</p>
              </div>
            </div>
          </li>
        </ul>
      </div>
      <div class="next">
        <a class="big" href="#contact"
          ><small>{{ site.ui.startProject }}</small
          >{{ site.ui.contact }}</a
        ><PageFooter />
      </div>
    </div>
  </section>
</template>

<style scoped>
#method {
  --b: var(--paper);
  --i: var(--black);
}
.open {
  min-height: 100svh;
  align-content: end;
  align-items: end;
  padding-top: 104px;
  padding-bottom: 4.5svh;
}
.open h1 {
  grid-column: 1 / 9;
}
.open p {
  grid-column: 9 / -1;
  padding-bottom: 1.2vw;
}
.run svg {
  grid-column: 1 / 7;
  position: sticky;
  top: 11svh;
  width: 100%;
  height: 78svh;
  overflow: visible;
}
#stages {
  grid-column: 8 / -1;
}
article {
  min-height: 84svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 20px;
}
#stages h2 {
  margin: 0;
  font-weight: 500;
  font-size: clamp(44px, 6vw, 112px);
  line-height: 1;
  letter-spacing: -0.055em;
  margin-left: -0.04em;
}
.acc {
  grid-column: 6 / -1;
}
.next {
  background: var(--red);
  color: #fff;
}
@media (max-width: 833px) {
  .open h1,
  .open p,
  .run svg,
  #stages,
  .acc {
    grid-column: 1 / -1;
  }
  .open {
    row-gap: 26px;
  }
  .run svg {
    top: 96px;
    height: 32svh;
    padding-bottom: 12px;
    background: var(--b);
    z-index: 1;
  }
  article {
    min-height: 62svh;
    justify-content: flex-end;
  }
}
</style>
