<script setup lang="ts">defineProps<{ img: string; note?: string }>()</script>
<template><div class="w" data-p><img :src="`img/${img}.jpg`" alt="" loading="lazy"></div></template>
<style scoped>.w { height: min(100svh, 62vw); overflow: hidden } img { display: block; width: 100%; height: 116%; object-fit: cover; transform: translateY(calc(var(--p) * -13%)) } @media (max-width: 833px) { .w { height: 76svh } }</style>
