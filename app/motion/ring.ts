import type { Context } from './context'
import { $, ease } from './dom'

/** The ring that trails the mouse. It tightens on buttons and shows a plus over things that open. */
export function createRing({ calm, listen, state }: Context) {
  const ring = $('#ring')
  const [circle, plus, dot] = [...ring.children] as HTMLElement[]
  const at = { x: 0, y: 0, size: 1, plus: 0, visible: 0 }
  const mouse = { x: 0, y: 0, inside: 0, down: false }

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return
      if (!mouse.inside && !at.visible) {
        at.x = e.clientX
        at.y = e.clientY
      }
      Object.assign(mouse, { x: e.clientX, y: e.clientY, inside: 1 })
      state.pointer.x = (e.clientX / innerWidth) * 2 - 1
      state.pointer.y = (e.clientY / innerHeight) * 2 - 1
    },
    listen,
  )
  document.documentElement.addEventListener(
    'pointerleave',
    () => {
      mouse.inside = 0
      state.pointer.x = state.pointer.y = 0
    },
    listen,
  )
  window.addEventListener(
    'pointerdown',
    () => {
      mouse.down = true
    },
    listen,
  )
  window.addEventListener(
    'pointerup',
    () => {
      mouse.down = false
    },
    listen,
  )

  function tick(dt: number) {
    if (!mouse.inside && at.visible < 0.01) return
    const target = document.elementFromPoint(mouse.x, mouse.y)?.closest('button,a')
    const opens = !!target?.matches('#media,.big')
    const small = !!target && !opens && !target.closest('li')
    const move = calm ? 1 : ease(dt, 7.5),
      change = calm ? 1 : ease(dt, 9)
    at.x += (mouse.x - at.x) * move
    at.y += (mouse.y - at.y) * move
    at.size += ((small ? 0.42 : 1) * (mouse.down ? 0.8 : 1) - at.size) * change
    at.plus += (Number(opens) - at.plus) * change
    at.visible += (mouse.inside - at.visible) * change

    ring.style.transform = `translate(${at.x}px,${at.y}px)`
    ring.style.opacity = String(at.visible)
    circle!.style.transform = `scale(${at.size})`
    plus!.style.transform = `rotate(${(1 - at.plus) * 90}deg) scale(${at.plus})`
    dot!.style.transform = `scale(${1 - at.plus})`
  }
  return { tick }
}
