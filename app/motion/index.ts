/**
 * The motion of the whole site. Vue draws the pages, this code animates them. One loop drives everything.
 *   settings  speeds and timings          clock    the project clock
 *   start     loading and start page      layers   project page and list, over the clock
 *   router    follows the address bar     reveal   what appears while scrolling
 *   scenes    agency, method, contact     ring     the ring that trails the mouse
 *   controls  accordions, copy buttons    scroll   smooth scrolling
 */
import gsap from 'gsap'
import { createClock } from './clock'
import type { Context, Hooks } from './context'
import { setUpControls } from './controls'
import { createLayers } from './layers'
import { createReveal } from './reveal'
import { createRing } from './ring'
import { createRouter } from './router'
import { createScenes } from './scenes'
import { createScroll } from './scroll'
import { createStart } from './start'

export function startMotion(hooks: Hooks) {
  const listeners = new AbortController()
  const ctx: Context = {
    ...hooks,
    calm: matchMedia('(prefers-reduced-motion: reduce)').matches,
    listen: { signal: listeners.signal },
    state: { layer: null, section: null, contact: false, start: 'open', quietUntil: 0, pointer: { x: 0, y: 0 }, focus: null },
  }

  const clock = createClock(ctx)
  const ring = createRing(ctx)
  const scroll = createScroll(ctx)
  const reveal = createReveal(ctx, scroll)
  const scenes = createScenes(ctx, clock)
  const start = createStart(ctx, clock)
  const showProject = (i: number) => {
    hooks.onProject(i)
    requestAnimationFrame(reveal.scan)
  }
  const layers = createLayers(ctx, clock, scroll, showProject)
  const router = createRouter(ctx, clock, layers, scroll, start, showProject)
  setUpControls(ctx)

  function tick(seconds: number, milliseconds: number) {
    const dt = Math.min(milliseconds, 50) / 1000
    scroll.tick(seconds)
    ring.tick(dt)
    clock.tick(dt)
    reveal.tick()
    scenes.tick(dt)
  }
  gsap.ticker.lagSmoothing(0)
  gsap.ticker.add(tick)
  router.route(true)
  start.load()

  return {
    /** Call after the language changes. */
    refresh() {
      clock.refresh()
      router.setTitle()
      reveal.scan()
    },
    stop() {
      listeners.abort()
      gsap.ticker.remove(tick)
      scroll.use(null)
      reveal.stop()
    },
  }
}
