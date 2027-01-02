<script setup lang="ts">
const props = defineProps<{ title: string; link: string; picture: string }>()
const site = useSite()
const asset = useAsset()
const playing = ref(false)

/** YouTube and Vimeo open in their own player. Anything else is treated as a video file. */
const player = computed(() => {
  const youtube = props.link.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1]
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1`
  const vimeo = props.link.match(/vimeo\.com\/(?:video\/)?(\d+)/)?.[1]
  return vimeo ? `https://player.vimeo.com/video/${vimeo}?autoplay=1&dnt=1` : null
})
</script>

<template>
  <div class="band">
    <div class="g">
      <h3 class="rv">{{ title }}</h3>
    </div>
    <div class="screen">
      <!-- nothing loads from the video service until the visitor presses play -->
      <button v-if="!playing" :aria-label="`${site.ui.playVideo}: ${title}`" @click="playing = true">
        <img :src="asset(picture)" alt="" loading="lazy" /><span>{{ site.ui.play }}</span>
      </button>
      <iframe v-else-if="player" :src="player" :title="title" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen />
      <video v-else :src="link" controls autoplay playsinline />
    </div>
  </div>
</template>

<style scoped>
.screen {
  margin: 44px var(--pad) 0;
  aspect-ratio: 16 / 9;
  background: #141414;
}
button,
img,
iframe,
video {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  object-fit: cover;
}
button {
  position: relative;
}
span {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  padding: 14px 26px;
  border-radius: 30px;
  background: #ecebe8;
  color: #141414;
  font-weight: 500;
}
</style>
