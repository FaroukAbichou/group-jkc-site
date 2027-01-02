import Lenis from 'lenis'
import type { Context } from './context'
import { MOTION } from './settings'

export type Scroll = ReturnType<typeof createScroll>

/** Smooth scrolling for whichever layer is open. */
export function createScroll({ calm }: Context) {
  let lenis: Lenis | null = null
  function use(layer: HTMLElement | null) {
    lenis?.destroy()
    lenis =
      layer && !calm
        ? new Lenis({ wrapper: layer, content: layer.firstElementChild as HTMLElement, lerp: MOTION.scroll, autoRaf: false })
        : null
  }
  return {
    use,
    tick: (seconds: number) => lenis?.raf(seconds * 1000),
    resize: () => lenis?.resize(),
    toTop: () => lenis?.scrollTo(0, { immediate: true }),
  }
}
