<script setup lang="ts">
const site = useSite()
const offices = computed(() => site.content.settings.offices.join(' · '))
</script>

<template>
  <footer class="foot m">
    <span>{{ site.content.settings.name }}, {{ offices }}</span>
    <span v-if="!site.content.settings.approved">{{ site.ui.concept }}</span>
  </footer>
</template>

<style scoped>
.foot {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 40px;
  justify-content: space-between;
  padding: 18px var(--pad);
}
</style>
