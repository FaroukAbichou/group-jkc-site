import gsap from 'gsap'
import type { Context } from './context'
import { $, $$, clamp } from './dom'
import type { Scroll } from './scroll'

/**
 * Everything that appears or moves while scrolling. Components only need to mark their elements:
 *   class="rv"    fades in when it enters the screen
 *   data-count    counts up to its number
 *   data-p        gets --p, from 0 (entering at the bottom) to 1 (leaving at the top), for use in CSS
 *   data-pin      the same, but --p runs while the element is pinned
 */
export function createReveal({ calm, state }: Context, scroll: Scroll) {
  const watched = ['#agency', '#method', '#contact', '#page'].map((id) => {
    const root = $(id)
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return
          target.classList.add('on')
          countUp(target as HTMLElement)
          observer.unobserve(target)
        }),
      { root, rootMargin: '0px 0px -8% 0px' },
    )
    return { root, observer }
  })
  let moving: HTMLElement[] = []

  function countUp(el: HTMLElement) {
    if (!el.dataset.count || calm) return
    const value = { n: 0 }
    gsap.to(value, {
      n: Number(el.dataset.count),
      duration: 1.6,
      ease: 'expo.out',
      onUpdate: () => {
        el.textContent = Math.round(value.n).toLocaleString(el.dataset.lang)
      },
    })
  }

  /** Case studies are drawn when they open, so look again for what should animate. */
  function scan() {
    watched.forEach(({ root, observer }) => $$('.rv:not(.on), [data-count]:not(.on)', root).forEach((el) => observer.observe(el)))
    moving = $$('#page [data-p], #page [data-pin]')
    scroll.resize()
  }

  function tick() {
    if (calm || state.layer?.id !== 'page') return
    for (const el of moving) {
      const { top, bottom, height } = el.getBoundingClientRect()
      if (top > innerHeight || bottom < 0) continue
      const progress = 'pin' in el.dataset ? -top / (height - innerHeight) : (innerHeight - top) / (innerHeight + height)
      el.style.setProperty('--p', clamp(0, 1, progress).toFixed(4))
    }
  }

  scan()
  return { scan, tick, stop: () => watched.forEach(({ observer }) => observer.disconnect()) }
}
