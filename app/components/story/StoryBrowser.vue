<script setup lang="ts">
defineProps<{
  layout: 'site' | 'shop'
  url: string
  title: string
  body: string
  name: string
  menu: string[]
  picture: string
  secondPicture?: string
  head: string
}>()
const asset = useAsset()
// the part of the picture that each product in the shop preview shows
const spots = ['52% 42%', '52% 20%', '24% 66%', '74% 66%', '50% 58%', '66% 74%']
</script>
<template>
  <div class="band">
    <div class="g">
      <h3 class="rv">{{ title }}</h3>
      <p class="rv">{{ body }}</p>
    </div>
    <div class="stage" data-p aria-hidden="true">
      <div class="win">
        <div class="bar">
          <i /><i /><i /><span class="m">{{ url }}</span>
        </div>
        <div class="view">
          <div class="roll-page">
            <div class="nav">
              <b>{{ name }}</b><span v-for="x in menu" :key="x">{{ x }}</span>
            </div>
            <template v-if="layout === 'site'"
              ><div class="lead-pic">
                <img :src="asset(picture)" alt="" loading="lazy" /><strong>{{ head }}</strong>
              </div>
              <div class="tiles">
                <div v-for="(x, k) in menu" :key="x" :class="{ hot: !k }">
                  <em>{{ x }}</em><i /><i /><i />
                </div></div
            ></template>
            <template v-else
              ><strong class="sh">{{ head }}</strong>
              <div class="shop">
                <div v-for="(s, k) in spots" :key="k">
                  <img
                    :src="asset(k > 2 ? secondPicture || picture : picture)"
                    :style="{ objectPosition: s, transformOrigin: s }"
                    alt=""
                    loading="lazy"
                  />
                </div></div
            ></template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.g > p {
  grid-column: 5 / 11;
  font-size: 18px;
  max-width: 46ch;
}
.stage {
  padding: 56px var(--pad) 0;
}
.win {
  max-width: 1240px;
  margin: auto;
  border-radius: 10px;
  overflow: hidden;
  background: #f3f2ef;
  color: #141414;
  border: 1px solid #14141433;
}
.bar {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 42px;
  padding: 0 16px;
  background: #c9c8c5;
}
.bar i {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #14141444;
}
.bar span {
  margin: auto;
  transform: translateX(-27px);
}
.view {
  aspect-ratio: 16 / 9;
  overflow: hidden;
}
.roll-page {
  transform: translateY(calc(clamp(0, (var(--p) - 0.3) * 2, 1) * -30%));
}
.nav {
  display: flex;
  align-items: center;
  gap: 3%;
  padding: 2.2% 3%;
  font-size: clamp(9px, 1.05vw, 15px);
}
.nav b {
  font-weight: 500;
  font-size: 1.35em;
  margin-right: auto;
}
.lead-pic {
  position: relative;
}
.lead-pic img {
  display: block;
  width: 100%;
  aspect-ratio: 2.1;
  object-fit: cover;
}
.lead-pic strong {
  position: absolute;
  left: 3%;
  bottom: 6%;
  color: #fff;
  font-weight: 500;
  font-size: clamp(20px, 5vw, 76px);
  letter-spacing: -0.05em;
  line-height: 1;
  text-shadow: 0 0 40px #0007;
}
.tiles {
  display: flex;
  gap: 1.4%;
  padding: 3%;
}
.tiles div {
  flex: 1;
  background: #dddcd9;
  padding: 2.4% 2.4% 5%;
}
.tiles .hot {
  background: #d8251f;
  color: #fff;
}
.tiles em {
  display: block;
  font-style: normal;
  font-weight: 500;
  font-size: clamp(8px, 1.5vw, 22px);
  letter-spacing: -0.02em;
  margin-bottom: 26%;
}
.tiles i {
  display: block;
  height: 2px;
  background: currentColor;
  opacity: 0.35;
  margin-top: 7%;
}
.tiles i:last-child {
  width: 60%;
}
.sh {
  display: block;
  padding: 3% 3% 4%;
  font-weight: 500;
  font-size: clamp(26px, 6.4vw, 96px);
  letter-spacing: -0.055em;
  line-height: 1;
}
.shop {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4%;
  padding: 0 3% 6%;
}
.shop div {
  aspect-ratio: 1;
  overflow: hidden;
}
.shop img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(2.1);
}
@media (max-width: 833px) {
  .g > p {
    grid-column: 1 / -1;
  }
  .view {
    aspect-ratio: 4 / 5;
  }
  .lead-pic img {
    aspect-ratio: 1.2;
  }
  .tiles {
    flex-wrap: wrap;
  }
  .tiles div {
    flex: 1 1 45%;
  }
  .nav span:nth-of-type(n + 3) {
    display: none;
  }
  .shop {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
