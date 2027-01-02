<script setup lang="ts">
defineProps<{ title: string; picture: string; items: { title: string; text: string }[] }>()
const asset = useAsset()
</script>
<template>
  <div class="g band">
    <div class="s">
      <h3>{{ title }}</h3>
      <img :src="asset(picture)" alt="" loading="lazy" />
    </div>
    <ol>
      <li v-for="(i, k) in items" :key="k" class="rv">
        <h4>{{ i.title }}</h4>
        <p>{{ i.text }}</p>
      </li>
    </ol>
  </div>
</template>
<style scoped>
.s {
  grid-column: 1 / 6;
  position: sticky;
  top: 8svh;
  align-self: start;
}
.s img {
  display: block;
  width: 100%;
  height: 66svh;
  object-fit: cover;
  margin-top: 26px;
}
ol {
  grid-column: 7 / -1;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  border-top: 1px solid var(--line);
  padding: 16px 0 clamp(70px, 17svh, 190px);
}
li:last-child {
  padding-bottom: 0;
}
h4 {
  margin: 0 0 16px;
  font-weight: 500;
  font-size: clamp(28px, 3.3vw, 60px);
  line-height: 1.05;
  letter-spacing: -0.045em;
}
p {
  font-size: 18px;
  max-width: 42ch;
}
@media (max-width: 833px) {
  .s,
  ol {
    grid-column: 1 / -1;
  }
  .s {
    position: static;
    margin-bottom: 36px;
  }
  .s img {
    height: 46svh;
  }
  li {
    padding-bottom: 44px;
  }
}
</style>
