<script setup lang="ts">
defineProps<{ title: string; body: string }>()
const cv = ref<HTMLCanvasElement>()
let ro: ResizeObserver | undefined,
  raf = 0
const P = { x: 0.62, y: 0.4, tx: 0.62, ty: 0.4 }
function draw() {
  const c = cv.value,
    x = c?.getContext('2d')
  if (!c || !x) return
  const W = c.clientWidth,
    H = c.clientHeight,
    q = Math.min(2, devicePixelRatio || 1)
  if (c.width !== Math.round(W * q) || c.height !== Math.round(H * q)) {
    c.width = Math.round(W * q)
    c.height = Math.round(H * q)
  }
  x.setTransform(q, 0, 0, q, 0, 0)
  x.clearRect(0, 0, W, H)
  const ink = getComputedStyle(c).color,
    cols = W < 700 ? 9 : 17,
    rows = W < 700 ? 12 : 9,
    R = Math.max(W, H) * 0.24
  const river = (u: number) => H * (0.86 - 0.66 * u + 0.07 * Math.sin(u * 7))
  // the river, widening toward the sea
  x.beginPath()
  for (let i = 0; i <= 60; i++) {
    const u = i / 60
    x.lineTo(u * W, river(u) - (8 + u * u * H * 0.13))
  }
  for (let i = 60; i >= 0; i--) {
    const u = i / 60
    x.lineTo(u * W, river(u) + (8 + u * u * H * 0.1))
  }
  x.closePath()
  x.globalAlpha = 0.13
  x.fillStyle = ink
  x.fill()
  x.globalAlpha = 1
  const pt = (i: number, j: number) => {
    const a = (i / (cols - 1)) * W,
      b = (j / (rows - 1)) * H,
      dx = a - P.x * W,
      dy = b - P.y * H,
      d = Math.hypot(dx, dy) || 1,
      k = Math.max(0, 1 - d / R) ** 2 * R * 0.42
    return [a + (dx / d) * k, b + (dy / d) * k] as const
  }
  x.strokeStyle = ink
  x.lineWidth = 1
  x.globalAlpha = 0.42
  for (let j = 0; j < rows; j++) {
    x.beginPath()
    for (let i = 0; i < cols; i++) x.lineTo(...pt(i, j))
    x.stroke()
  }
  for (let i = 0; i < cols; i++) {
    x.beginPath()
    for (let j = 0; j < rows; j++) x.lineTo(...pt(i, j))
    x.stroke()
  }
  x.globalAlpha = 1
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const [a, b] = pt(i, j),
        on = Math.abs(b - river(a / W)) < H * 0.075 + (a / W) ** 2 * H * 0.06
      x.beginPath()
      x.arc(a, b, on ? 6 : 2, 0, 7)
      x.fillStyle = on ? '#ee3b33' : ink
      x.fill()
    }
}
function run() {
  raf = 0
  P.x += (P.tx - P.x) * 0.09
  P.y += (P.ty - P.y) * 0.09
  draw()
  if (Math.hypot(P.tx - P.x, P.ty - P.y) > 0.001) raf = requestAnimationFrame(run)
}
function move(e: PointerEvent) {
  const r = cv.value!.getBoundingClientRect()
  P.tx = (e.clientX - r.left) / r.width
  P.ty = (e.clientY - r.top) / r.height
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (!raf) raf = requestAnimationFrame(run)
}
onMounted(() => {
  ro = new ResizeObserver(draw)
  ro.observe(cv.value!)
  draw()
})
onBeforeUnmount(() => {
  ro?.disconnect()
  cancelAnimationFrame(raf)
})
</script>
<template>
  <div class="w">
    <canvas ref="cv" aria-hidden="true" @pointermove="move" />
    <div class="g">
      <h3 class="rv">{{ title }}</h3>
      <p class="rv">{{ body }}</p>
    </div>
  </div>
</template>
<style scoped>
.w {
  position: relative;
  height: 100svh;
  overflow: hidden;
}
canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.g {
  position: absolute;
  left: 0;
  right: 0;
  top: clamp(64px, 7vw, 120px);
  pointer-events: none;
}
h3 {
  grid-column: 1 / 7;
  font-size: clamp(40px, 5.6vw, 100px) !important;
  line-height: 1 !important;
  letter-spacing: -0.055em !important;
}
p {
  grid-column: 1 / 5;
  margin-top: 24px;
  font-size: 18px;
  max-width: 34ch;
  background: var(--b);
  box-shadow: 0 0 0 8px var(--b);
}
@media (max-width: 833px) {
  h3,
  p {
    grid-column: 1 / -1;
  }
}
</style>
