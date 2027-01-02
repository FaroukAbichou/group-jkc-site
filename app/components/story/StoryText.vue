<script setup lang="ts">
defineProps<{ title: string; body: string; more?: string }>()
</script>
<template>
  <div class="g band">
    <h3 class="rv">{{ title }}</h3>
    <div class="c">
      <p class="big-text rv">{{ body }}</p>
      <p v-if="more" class="rv more">{{ more }}</p>
    </div>
  </div>
</template>
<style scoped>
.c {
  grid-column: 5 / 12;
}
.more {
  margin: 36px 0 0 auto;
  max-width: 46ch;
  font-size: 18px;
}
@media (max-width: 833px) {
  .c {
    grid-column: 1 / -1;
  }
  .more {
    margin-left: 0;
  }
}
</style>
