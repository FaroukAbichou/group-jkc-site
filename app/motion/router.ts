import gsap from 'gsap'
import type { Clock } from './clock'
import type { Context } from './context'
import { $, $$ } from './dom'
import type { Layers } from './layers'
import type { Scroll } from './scroll'
import { MOTION } from './settings'
import type { Start } from './start'

const PAGES = ['agency', 'method']

/**
 * Follows the address bar: #start, #work, #agency, #method, #contact, or a project's own address.
 * Links only change the address. This code decides how to get there, so Back, Forward and shared links all work.
 */
export function createRouter(ctx: Context, clock: Clock, layers: Layers, scroll: Scroll, start: Start, showProject: (i: number) => void) {
  const { calm, listen, state } = ctx
  const header = $('#top'),
    veil = $('#veil'),
    contact = $('#contact'),
    stage = $('#stage')
  const fade = { duration: calm ? 0 : MOTION.fade, ease: 'power2.inOut' }
  let fading = false

  const address = () => location.hash.slice(1)
  const pageId = () => (PAGES.includes(address()) ? address() : '')
  const projectIndex = () => ctx.projects().findIndex((p) => p.address === address())
  const onStart = () => address() === 'start'
  /** the page behind everything is already the one in the address */
  const settled = () => (state.section?.id ?? '') === pageId() && onStart() === (state.start === 'open')

  function setTitle() {
    const ui = ctx.ui(),
      names: Record<string, string> = { agency: ui.agency, method: ui.method, contact: ui.contact }
    const name = ctx.projects()[projectIndex()]?.name ?? names[address()]
    document.title = name ? `${name} | ${ctx.siteName()}` : ctx.siteName()
  }
  function markMenu(id: string) {
    $$<HTMLAnchorElement>('nav a', header).forEach((a) =>
      a.hash === `#${id}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'),
    )
  }

  // ---- the contact panel
  function setContact(open: boolean) {
    if (open === state.contact) return
    state.contact = open
    if (open) {
      state.focus = document.activeElement as HTMLElement
      contact.scrollTop = 0
    }
    for (const el of [stage, state.section, header, $('#intro')]) if (el) el.inert = open || (el === stage && !!state.section)
    gsap.to(contact, {
      xPercent: open ? 0 : 101,
      x: 0,
      autoAlpha: 1,
      duration: calm ? 0 : MOTION.panel,
      ease: 'power3.inOut',
      onComplete: () => {
        if (!open) contact.style.visibility = 'hidden'
      },
    })
    gsap.to('#shade', { autoAlpha: open ? 0.55 : 0, duration: calm ? 0 : 0.6, ease: 'power2.out' })
    if (open) $('.x', contact).focus({ preventScroll: true })
    else {
      state.focus?.focus({ preventScroll: true })
      clock.wait(0.6)
    }
  }
  const leaveContact = () => {
    location.hash = state.section ? state.section.id : state.start === 'open' ? 'start' : 'work'
  }

  // ---- pages
  /** Puts the page named in the address on screen, with no animation of its own. */
  function place() {
    const next = pageId() ? $(`#${pageId()}`) : null
    if (state.section && state.section !== next) state.section.style.visibility = 'hidden'
    state.section = state.layer = next
    stage.inert = !!next
    if (next) {
      next.style.visibility = 'visible'
      next.scrollTop = 0
    }
    scroll.use(next)

    const style = next && getComputedStyle(next)
    for (const [name, source] of [
      ['--hb', '--b'],
      ['--hi', '--i'],
    ] as const) {
      if (style) header.style.setProperty(name, style.getPropertyValue(source))
      else header.style.removeProperty(name)
    }
    if (!next && state.start === 'open') header.style.setProperty('--hi', '#fff')
    document.body.classList.toggle('away', !!next)
    markMenu(pageId() || 'work')
  }
  function throughDark(change: () => void) {
    fading = true
    gsap.to(veil, {
      autoAlpha: 1,
      ...fade,
      overwrite: true,
      onComplete: () => {
        fading = false
        change()
        gsap.to(veil, { autoAlpha: 0, ...fade, delay: 0.05 })
      },
    })
  }

  function goToProject(i: number, first: boolean) {
    if (fading) return
    if (state.layer?.id === 'page') {
      if (i !== clock.shown) layers.swapProject(i)
      return
    }
    if (state.layer?.id === 'list') layers.drop()
    if (!first && !calm && !state.section && state.start !== 'open') {
      if (i !== clock.shown) clock.jump(i)
      clock.settle()
      showProject(i)
      layers.open($('#page'))
      return
    }
    const arrive = () => {
      start.hide()
      place()
      clock.jump(i)
      showProject(i)
      layers.open($('#page'), true)
    }
    if (first || calm) arrive()
    else throughDark(() => (projectIndex() === i ? arrive() : route()))
  }
  function goToPage(first: boolean) {
    if (state.layer && state.layer !== state.section) layers.drop()
    if (fading || (!first && settled())) return
    const change = () => {
      if (onStart() || (first && !pageId())) start.show()
      else start.hide()
      place()
    }
    if (first || calm) return change()
    throughDark(() => {
      change()
      clock.wait(0.6)
      state.section?.focus({ preventScroll: true })
      const title = state.section && $('h1', state.section)
      if (title) gsap.fromTo(title, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, delay: 0.15, ease: 'power3.out' })
    })
  }

  function route(first = false) {
    setTitle()
    const project = projectIndex()
    if (address() === 'contact') {
      if (first) {
        start.show()
        place()
      }
      markMenu('contact')
      setContact(true)
      return
    }
    if (state.contact) {
      setContact(false)
      if (project < 0 && settled()) return markMenu(pageId() || 'work')
    }
    if (project >= 0) return goToProject(project, first)
    const toClock = !pageId() && !onStart()
    if (toClock && state.layer?.id === 'page') return layers.close()
    if (toClock && !first && state.start === 'open' && !state.section) return start.leave()
    goToPage(first)
  }

  // ---- buttons and keys
  /** Pages and projects have an address, so closing them goes through the address too. */
  function goBack() {
    if (state.contact) leaveContact()
    else if (state.section || state.layer?.id === 'page') location.hash = 'work'
    else layers.close()
  }
  const openProject = (i: number) => {
    location.hash = ctx.projects()[i]!.address
  }

  $('#shade').addEventListener('click', leaveContact, listen)
  $$('.x').forEach((b) => b.addEventListener('click', goBack, listen))
  for (const id of ['#open', '#media']) $(id).addEventListener('click', () => openProject(clock.shown), listen)
  $('#next').addEventListener('click', () => openProject(clock.following), listen)
  $('#pause').addEventListener(
    'click',
    () => {
      clock.setRolling(!clock.rolling)
      start.playFilm()
    },
    listen,
  )
  $('#listBtn').addEventListener(
    'click',
    () => {
      layers.open($('#list'))
      $('#listBtn').setAttribute('aria-expanded', 'true')
    },
    listen,
  )
  $$('#list li button').forEach((b, i) =>
    b.addEventListener(
      'click',
      () => {
        layers.close()
        clock.turnTo(i)
      },
      listen,
    ),
  )

  window.addEventListener('hashchange', () => route(), listen)
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape') return goBack()
      if (state.contact || state.layer) return
      const onControl = (e.target as Element).closest?.('a,button')
      if (state.start === 'open') {
        if (!onControl && ['ArrowDown', 'ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) {
          e.preventDefault()
          start.leave()
        }
        return
      }
      const steps: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
      if (steps[e.key]) {
        e.preventDefault()
        clock.step(steps[e.key]!)
      }
    },
    listen,
  )

  return { route, setTitle }
}
