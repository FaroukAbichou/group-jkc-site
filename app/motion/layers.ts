import gsap from 'gsap'
import type { Clock } from './clock'
import type { Context } from './context'
import { $ } from './dom'
import type { Scroll } from './scroll'
import { MOTION } from './settings'

export type Layers = ReturnType<typeof createLayers>

/** The two layers that open over the clock: the project page and the list. */
export function createLayers(ctx: Context, clock: Clock, scroll: Scroll, showProject: (i: number) => void) {
  const { calm, state } = ctx
  const stage = $('#stage')
  const progress = { at: 0 }

  /** The picture itself grows from the clock to the full screen. */
  function grow(layer: HTMLElement, p: number) {
    const picture = $('#hero img')
    if (p >= 1) {
      layer.style.clipPath = picture.style.transform = 'none'
      return
    }
    const from = $('#media').getBoundingClientRect(),
      W = innerWidth,
      H = innerHeight
    const mix = (a: number, b: number) => a + (b - a) * p
    const x = mix(from.left, 0),
      y = mix(from.top, 0),
      w = mix(from.width, W),
      h = mix(from.height, H)
    layer.style.clipPath = `inset(${y}px ${W - x - w}px ${H - y - h}px ${x}px round ${mix(from.width / 2, 0)}px)`
    picture.style.transform = `translate(${x + w / 2 - W / 2}px,${y + h / 2 - H / 2}px) scale(${(Math.max(w, h) * mix(1.08, 1)) / Math.max(W, H)})`
  }
  function iris(layer: HTMLElement, p: number) {
    layer.style.clipPath = p >= 1 ? 'none' : `circle(${p * Math.hypot(innerWidth, innerHeight)}px at 100% 0)`
  }
  const shape = (layer: HTMLElement) => (layer.id === 'page' ? grow : iris)
  const closeButton = (layer: HTMLElement) => $('.x', layer)

  function open(layer: HTMLElement, instantly = false) {
    const draw = shape(layer)
    state.layer = layer
    state.focus = document.activeElement as HTMLElement
    stage.inert = true
    document.body.classList.add('deep')
    layer.scrollTop = 0
    layer.style.visibility = 'visible'
    scroll.use(layer)

    gsap.killTweensOf(progress)
    progress.at = 0
    draw(layer, 0)
    gsap.to(progress, {
      at: 1,
      duration: calm || instantly ? 0 : MOTION.open,
      ease: 'expo.inOut',
      onUpdate: () => draw(layer, progress.at),
      onComplete: () => draw(layer, 1),
    })
    gsap.fromTo(closeButton(layer), { opacity: 0 }, { opacity: 1, delay: calm ? 0 : 0.8, duration: calm ? 0 : 0.4 })
    closeButton(layer).focus({ preventScroll: true })
  }

  function release() {
    state.layer = null
    stage.inert = false
    document.body.classList.remove('deep')
    $('#listBtn').setAttribute('aria-expanded', 'false')
  }
  function close() {
    const layer = state.layer
    if (!layer) return
    const draw = shape(layer)
    scroll.use(null)
    layer.scrollTop = 0
    gsap.killTweensOf(progress)
    gsap.to(progress, {
      at: 0,
      duration: calm ? 0 : MOTION.close,
      ease: 'expo.inOut',
      onUpdate: () => draw(layer, Math.min(progress.at, 0.9999)),
      onComplete: () => {
        layer.style.visibility = 'hidden'
      },
    })
    release()
    clock.wait(1.1)
    state.focus?.focus({ preventScroll: true })
  }
  /** Removes the layer at once, when another page takes its place. */
  function drop() {
    if (!state.layer) return
    gsap.killTweensOf(progress)
    state.layer.style.visibility = 'hidden'
    release()
  }

  function swapProject(i: number) {
    const page = $('#page')
    gsap.to(page, {
      opacity: 0,
      duration: calm ? 0 : 0.35,
      overwrite: true,
      onComplete: () => {
        clock.jump(i)
        showProject(i)
        page.scrollTop = 0
        scroll.toTop()
        gsap.to(page, { opacity: 1, duration: calm ? 0 : 0.5 })
        closeButton(page).focus({ preventScroll: true })
      },
    })
  }

  return { open, close, drop, swapProject }
}
