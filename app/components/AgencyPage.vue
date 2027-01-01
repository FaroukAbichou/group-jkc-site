<script setup lang='ts'>
import { useSite } from '../stores/site'
const site = useSite()
const tones = ['#f3f2ef', '#3a3a3b', '#d8251f', '#8e8d8b', '#c9c8c5']
const initials = (n: string) => n.split(' ').map(w => w[0]).join('')
</script>

<template>
  <section id="agency" class="over sec" :aria-label="site.ui.agency" tabindex="-1"><div>
    <div class="g open">
      <div><h1>{{ site.ui.agency }}</h1><p class="lead">{{ site.ui.agencyIntro }}</p></div>
      <img :src="`img/studio.jpg`" alt="">
    </div>
    <div class="g band"><p id="say2"><template v-for="(w, i) in site.ui.statement!.split(' ')" :key="i"><span>{{ w + ' ' }}</span></template></p></div>
    <div id="svc" class="g band">
      <h2 class="rv">{{ site.ui.services }}</h2>
      <div id="svcPic" aria-hidden="true"><img v-for="(s, i) in site.t.services" :key="i" :src="`img/${s[1]}.jpg`" alt="" loading="lazy"></div>
      <ul class="acc"><li v-for="(s, i) in site.t.services" :key="i" class="rv"><button aria-expanded="false"><b>{{ s[0] }}</b><i /></button><div class="d"><div><p>{{ s[2] }}</p></div></div></li></ul>
    </div>
    <div class="g band"><h2 class="rv">{{ site.ui.about }}</h2><dl class="about"><div v-for="(a, i) in site.t.about" :key="i" class="rv"><dt>{{ a[0] }}</dt><dd>{{ a[1] }}</dd></div></dl></div>
    <div class="g band"><h2 class="rv">{{ site.ui.clients }}</h2><ul class="cl"><li v-for="(c, i) in site.t.clients" :key="i" class="rv">{{ c }}</li></ul></div>
    <div class="g band"><h2 class="rv">{{ site.ui.team }}</h2>
      <ul class="team"><li v-for="(p, i) in site.t.team" :key="i" class="rv"><span :style="{ background: tones[i % 5], color: [1, 2].includes(i % 5) ? '#fff' : '#141414' }" aria-hidden="true">{{ initials(p[0]) }}</span><b>{{ p[0] }}</b><p class="m">{{ p[1] }}</p></li></ul>
    </div>
    <div class="next"><a class="big" href="#method"><small>{{ site.ui.methodIntro }}</small>{{ site.ui.method }}</a><footer class="foot m"><span>{{ site.ui.offices }}</span><span>{{ site.ui.draft }}</span></footer></div>
  </div></section>
</template>

<style scoped>
#agency { --b: var(--black); --i: #f3f2ef }
.open { min-height: 100svh; align-items: end; padding-top: 72px; padding-bottom: 4.5svh; overflow: hidden }
.open > div { grid-column: 1 / 8; grid-row: 1; position: relative; z-index: 1 }
.open .lead { margin-top: 30px }
.open img { grid-column: 7 / -1; grid-row: 1; justify-self: end; align-self: center; width: min(78svh, 46vw); aspect-ratio: 1; border-radius: 50%; object-fit: cover; will-change: transform }
#say2 { grid-column: 1 / 12; font-weight: 500; font-size: clamp(32px, 4.9vw, 92px); line-height: 1.07; letter-spacing: -.045em }
#svc { align-items: start }
#svcPic { grid-column: 1 / 5; grid-row: 2; position: sticky; top: 100px; margin-top: 40px; width: 78%; aspect-ratio: 1; border-radius: 50%; overflow: hidden }
#svcPic img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover }
#svc .acc { grid-column: 6 / -1; grid-row: 1 / 3 }
.about { grid-column: 6 / -1; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 44px var(--gut) }
.about div { border-top: 1px solid var(--line); padding-top: 14px }
.about dt { font-weight: 500; font-size: 21px; letter-spacing: -.025em; margin-bottom: 10px }
.about dd { font-weight: 400; max-width: 38ch }
.cl { grid-column: 6 / -1; font-weight: 500; font-size: clamp(28px, 3.9vw, 72px); letter-spacing: -.045em; line-height: 1.14 }
.team { grid-column: 1 / -1; margin-top: clamp(24px, 4vw, 64px); display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 32px var(--gut) }
.team span { display: grid; place-items: center; width: 100%; aspect-ratio: 1; border-radius: 50%; margin-bottom: 18px; font-weight: 500; font-size: clamp(30px, 4.4vw, 80px); letter-spacing: -.05em }
.team b { font-weight: 500; font-size: 19px; letter-spacing: -.02em }
.next { background: var(--paper); color: var(--black) }
@media (max-width: 833px) {
  .open { align-content: end; padding-top: 104px }
  .open > div { grid-column: 1 / -1; grid-row: 2 }
  .open img { grid-column: 1 / -1; width: min(100%, 44svh); margin-bottom: 3svh }
  .about { grid-template-columns: minmax(0, 1fr); gap: 30px }
  #say2, #svc .acc, .cl, .about { grid-column: 1 / -1; grid-row: auto }
  #svcPic { display: none }
  .team { grid-template-columns: repeat(2, minmax(0, 1fr)) }
}
</style>
