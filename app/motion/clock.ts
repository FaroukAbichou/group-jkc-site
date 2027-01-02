import gsap from 'gsap'
import type { Context } from './context'
import { $, $$, TAU, clamp, ease, point } from './dom'
import { MOTION } from './settings'

const RING = 388
/** Where the hand rests: just past a project's number. */
const REST = 0.03

export type Clock = ReturnType<typeof createClock>

/**
 * The project clock. Positions are counted in projects, without end: with 5 projects, 7.5 is halfway through the third one.
 * `target` is where the visitor wants the hand, `at` is where it is.
 */
export function createClock(ctx: Context) {
  const { calm, listen, state } = ctx
  const stage = $('#stage')
  const pictures = $$('#par img')
  const count = ctx.projects().length
  const wrap = (n: number) => ((n % count) + count) % count

  let at = REST,
    target = REST,
    speed = 0
  let arcStart = 0
  let rolling = !calm,
    rollSpeed = 0,
    hold = 0
  let shown = -1,
    top = 1
  const drift = { x: 0, y: 0 }

  // ---- drawing
  const colors = { bg: '', ink: '', hot: '' }
  const paint = () => Object.entries(colors).forEach(([name, value]) => document.documentElement.style.setProperty(`--${name}`, value))

  function rollLine(el: HTMLElement, words: string, direction: number, delay: number) {
    const old = [...el.children]
    const line = document.createElement('span')
    line.textContent = words
    el.append(line)
    if (calm || !direction) return old.forEach((o) => o.remove())
    old.forEach((o) => {
      gsap.killTweensOf(o)
      gsap.to(o, { yPercent: -105 * direction, duration: 0.4, ease: 'power2.out', onComplete: () => o.remove() })
    })
    gsap.fromTo(line, { yPercent: 105 * direction }, { yPercent: 0, duration: 0.9, delay, ease: 'expo.out' })
  }

  function writeLines(direction: number) {
    const project = ctx.projects()[shown]!
    rollLine($('#kind'), project.kind, direction, 0.06)
    rollLine($('#name'), project.name, direction, 0.12)
    rollLine($('#where'), project.where, direction, 0.18)
    $('#media').setAttribute('aria-label', `${ctx.ui().open} ${project.name}`)
  }

  /** Runs once, the moment the hand crosses a project's number. */
  function show(i: number, direction: number) {
    const first = shown < 0
    const duration = first || calm ? 0 : MOTION.swap
    const next = pictures[i]!,
      old = pictures[shown]
    const { bg, ink, hot } = ctx.projects()[i]!
    shown = i

    gsap.killTweensOf(next)
    gsap.set(next, { zIndex: ++top, visibility: 'visible' })
    gsap.fromTo(
      next,
      { opacity: 0, scale: 1.14, rotation: direction * 7 },
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration,
        ease: 'power3.out',
        onComplete: () =>
          pictures.forEach((p, k) => {
            if (k !== shown) p.style.visibility = 'hidden'
          }),
      },
    )
    if (old) gsap.to(old, { scale: 1.07, rotation: -direction * 4, duration, ease: 'power3.out' })

    if (first) {
      Object.assign(colors, { bg, ink, hot })
      paint()
    } else gsap.to(colors, { bg, ink, hot, duration: duration * 0.8, ease: 'power2.out', overwrite: true, onUpdate: paint })
    writeLines(first ? 0 : direction)
  }

  function arc(from: number, to: number) {
    const sweep = clamp(-TAU * 0.97, TAU * 0.97, to - from)
    if (Math.abs(sweep) < 0.004) return ''
    return `M${point(to - sweep, RING)}A${RING} ${RING} 0 ${Math.abs(sweep) > Math.PI ? 1 : 0} ${sweep > 0 ? 1 : 0} ${point(to, RING)}`
  }

  function draw() {
    $('#par').style.transform = `translate(${drift.x}px,${drift.y}px)`
    $('#hand').setAttribute('transform', `rotate(${(at / count) * 360})`)
    $('#trail').setAttribute('d', arc((arcStart / count) * TAU, (at / count) * TAU))
    const i = wrap(Math.floor(at))
    if (i !== shown) show(i, speed < 0 ? -1 : 1)
  }

  /** The picture leans slightly toward the pointer. */
  function lean(dt: number) {
    drift.x += (state.pointer.x * 14 - drift.x) * ease(dt, 4)
    drift.y += (state.pointer.y * 14 - drift.y) * ease(dt, 4)
    return drift
  }

  function tick(dt: number) {
    if (state.layer || state.contact || state.start === 'open') return
    hold = Math.max(0, hold - dt)
    const cruise = rolling && !drag && !hold ? count / MOTION.turn : 0
    rollSpeed += (cruise - rollSpeed) * ease(dt, 2)
    target += rollSpeed * dt

    if (calm) {
      at = target
      arcStart = Math.floor(at)
    } else {
      // a critically damped spring: the speed never jumps, so a change of direction never jerks
      const x = at - target,
        q = (speed + MOTION.follow * x) * dt,
        k = Math.exp(-MOTION.follow * dt)
      at = target + (x + q) * k
      speed = (speed - MOTION.follow * q) * k
      arcStart += (Math.floor(at) - arcStart) * ease(dt, 6)
      lean(dt)
    }
    draw()
  }

  // ---- moving
  function announce() {
    const i = wrap(Math.floor(target)),
      { name, kind } = ctx.projects()[i]!
    $('#say').textContent = `${name}, ${kind}, ${i + 1} / ${count}`
  }
  /** The short way round from `from` to project i. */
  const shortest = (from: number, i: number) => {
    const d = wrap(i - Math.floor(from))
    return Math.floor(from) + (d > count / 2 ? d - count : d)
  }
  const turnTo = (i: number) => {
    hold = 1
    target = shortest(target, i) + REST
    announce()
  }
  const step = (n: number) => {
    hold = 1
    target = Math.floor(target) + n + REST
    announce()
  }
  /** Puts the hand on project i at once. */
  function jump(i: number) {
    arcStart = shortest(at, i)
    at = target = arcStart + REST
    speed = rollSpeed = 0
    draw()
  }
  const settle = () => {
    target = at
    speed = rollSpeed = 0
  }
  const wait = (seconds: number) => {
    hold = seconds
  }

  function setRolling(on: boolean) {
    rolling = on
    if (!on) {
      target = at + speed * 0.15
      rollSpeed = 0
    }
    ctx.onRoll(on)
  }

  // ---- mouse, touch and wheel
  let drag: { x: number; y: number; target: number; far: number; last: number; speed: number } | null = null
  let dragged = false

  stage.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      if (state.layer || performance.now() < state.quietUntil) return
      const delta = (Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * (e.deltaMode ? 30 : 1)
      target += clamp(-0.4, 0.4, delta * 0.0017)
      hold = 0.25
    },
    { passive: false, ...listen },
  )

  stage.addEventListener(
    'pointerdown',
    (e) => {
      if (!e.button) drag = { x: e.clientX, y: e.clientY, target, far: 0, last: 0, speed: 0 }
    },
    listen,
  )
  window.addEventListener(
    'pointermove',
    (e) => {
      if (!drag) return
      const dx = drag.x - e.clientX,
        dy = drag.y - e.clientY
      drag.far = Math.max(drag.far, Math.hypot(dx, dy))
      if (drag.far < 6) return
      stage.classList.add('drag')
      drag.speed = drag.speed * 0.6 + (dx + dy - drag.last) * 0.4
      drag.last = dx + dy
      target = drag.target + drag.last / 260
    },
    listen,
  )
  const drop = () => {
    if (!drag) return
    dragged = drag.far >= 6
    if (dragged) {
      target += clamp(-1.2, 1.2, drag.speed * 0.022)
      hold = 0.4
    }
    drag = null
    stage.classList.remove('drag')
    setTimeout(() => {
      dragged = false
    })
  }
  window.addEventListener('pointerup', drop, listen)
  window.addEventListener('pointercancel', drop, listen)
  // letting go after a drag is not a click
  stage.addEventListener(
    'click',
    (e) => {
      if (dragged) {
        e.stopPropagation()
        e.preventDefault()
      }
    },
    { capture: true, ...listen },
  )
  $$('#nums button').forEach((b, i) => b.addEventListener('click', () => turnTo(i), listen))

  ctx.onRoll(rolling)
  draw()

  return {
    tick,
    lean,
    jump,
    turnTo,
    step,
    settle,
    wait,
    setRolling,
    refresh: () => writeLines(0),
    get shown() {
      return shown
    },
    get following() {
      return wrap(shown + 1)
    },
    get rolling() {
      return rolling
    },
  }
}
