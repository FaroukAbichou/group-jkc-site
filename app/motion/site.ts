// The motion for the whole site. It animates elements that the page has already drawn, and never writes copy
// except for the three rolling lines beside the clock. One loop (GSAP's ticker) drives everything, Lenis included.
import type { SiteText } from '../content/site'

export interface Hooks {
  gsap: any
  Lenis?: any
  /** the words in the current language */
  text: () => SiteText
  /** draw project i on the project page */
  onProject: (i: number) => void
  /** the clock started or stopped rolling by itself */
  onRoll: (on: boolean) => void
}

export function startSite({ gsap, Lenis, text, onProject, onRoll }: Hooks) {
  const off = new AbortController(), on = { signal: off.signal }
  const $ = (s: string) => document.querySelector(s) as any
  const all = (s: string, el: any = document) => [...el.querySelectorAll(s)] as any[]
  const N = text().projects.length, TAU = Math.PI * 2, mod = (a: number) => ((a % N) + N) % N
  const clamp = gsap.utils.clamp
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const root = document.documentElement, stage = $('#stage'), arts = all('#par img')

  // MOTION SETTINGS
  const ROLL = N / 60          // projects per second: N / 60 is one full turn a minute, like a second hand
  const FOLLOW = 5.2           // how tightly the hand follows you
  const SWAP = calm ? 0 : 0.95 // seconds a project change takes

  let cur = 0.03, vel = 0, target = 0.03, trail = cur, z = 1, rate = 0, hold = 0, shown = -1
  let rolling = !calm, drag: any = null, busy: any = null, back: any, sec: any = null, lenis: any = null, runP = 0
  let px = 0, py = 0, mx = 0, my = 0, intro = true, leaving = false

  // ---------- the clock ----------
  const cols: any = {}
  const paint = () => { for (const k of ['bg', 'ink', 'hot']) root.style.setProperty('--' + k, cols[k]) }

  function rollText(el: any, words: string, dir: number, delay: number) {
    const old = [...el.children], s = document.createElement('span')
    s.textContent = words
    el.append(s)
    if (calm || shown < 0 || !dir) { old.forEach((o: any) => o.remove()); return }
    old.forEach((o: any) => { gsap.killTweensOf(o); gsap.to(o, { yPercent: -105 * dir, duration: 0.4, ease: 'power2.out', onComplete: () => o.remove() }) })
    gsap.fromTo(s, { yPercent: 105 * dir }, { yPercent: 0, duration: 0.9, delay, ease: 'expo.out' })
  }
  function lines(dir: number) {
    const p = text().projects[shown]!
    rollText($('#kind'), p.kind, dir, 0.06); rollText($('#name'), p.name, dir, 0.12); rollText($('#where'), p.where, dir, 0.18)
    $('#media').setAttribute('aria-label', text().ui.open + ' ' + p.name)
  }

  // runs once, the moment the hand crosses a project's number
  function show(i: number, dir: number) {
    const p = text().projects[i]!, first = shown < 0, a = arts[i], old = arts[shown], T = first ? 0 : SWAP
    shown = i
    gsap.killTweensOf(a)
    gsap.set(a, { zIndex: ++z, visibility: 'visible' })
    gsap.fromTo(a, { opacity: 0, scale: 1.14, rotation: dir * 7 }, { opacity: 1, scale: 1, rotation: 0, duration: T, ease: 'power3.out',
      onComplete: () => arts.forEach((o, k) => { if (k !== shown) o.style.visibility = 'hidden' }) })
    if (old) gsap.to(old, { scale: 1.07, rotation: -dir * 4, duration: T, ease: 'power3.out' })
    const to = { bg: p.bg, ink: p.ink, hot: p.hot }
    if (first) { Object.assign(cols, to); paint() }
    else gsap.to(cols, { ...to, duration: T * 0.8, ease: 'power2.out', overwrite: true, onUpdate: paint })
    lines(first ? 0 : dir)
  }

  const at = (a: number, r: number) => `${Math.sin(a) * r} ${-Math.cos(a) * r}`
  const arc = (from: number, to: number, r: number) => {
    const d = clamp(-TAU * 0.97, TAU * 0.97, to - from)
    return Math.abs(d) < 0.004 ? '' : `M${at(to - d, r)}A${r} ${r} 0 ${Math.abs(d) > Math.PI ? 1 : 0} ${d > 0 ? 1 : 0} ${at(to, r)}`
  }
  function draw() {
    const n = mod(Math.floor(cur))
    $('#par').style.transform = `translate(${px}px,${py}px)`
    $('#hand').setAttribute('transform', `rotate(${cur / N * 360})`)
    $('#trail').setAttribute('d', arc(trail / N * TAU, cur / N * TAU, 388))
    if (n !== shown) show(n, vel < 0 ? -1 : 1)
  }

  function tick(t: number, ms: number) {
    const dt = Math.min(ms, 50) / 1000
    cursor(dt); pages(t, dt)
    if (busy || drawer || (intro && !leaving)) return
    // the roll eases in and out instead of starting and stopping
    hold = Math.max(0, hold - dt)
    rate += ((rolling && !drag && !hold ? ROLL : 0) - rate) * (1 - Math.exp(-dt * 2))
    target += rate * dt
    if (calm) { cur = target; trail = Math.floor(cur) }
    else {
      // critically damped spring: speed is always continuous, so a change of direction never jerks
      const x = cur - target, q = (vel + FOLLOW * x) * dt, k = Math.exp(-FOLLOW * dt)
      cur = target + (x + q) * k; vel = (vel - FOLLOW * q) * k
      trail += (Math.floor(cur) - trail) * (1 - Math.exp(-dt * 6))
      drift(dt)
    }
    draw()
  }
  const drift = (dt: number) => { px += (mx * 14 - px) * (1 - Math.exp(-dt * 4)); py += (my * 14 - py) * (1 - Math.exp(-dt * 4)) }

  const say = () => { const i = mod(Math.floor(target)), p = text().projects[i]!; $('#say').textContent = `${p.name}, ${p.kind}, ${i + 1} / ${N}` }
  const go = (i: number) => { hold = 1; let d = mod(i - Math.floor(target)); if (d > N / 2) d -= N; target = Math.floor(target) + d + 0.03; say() }
  const step = (n: number) => { hold = 1; target = Math.floor(target) + n + 0.03; say() }

  stage.addEventListener('wheel', (e: WheelEvent) => {
    e.preventDefault()
    if (busy || performance.now() < quiet) return
    const d = (Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * (e.deltaMode ? 30 : 1)
    target += clamp(-0.4, 0.4, d * 0.0017); hold = 0.25
  }, { passive: false, ...on })
  stage.addEventListener('pointerdown', (e: PointerEvent) => { if (!e.button) drag = { x: e.clientX, y: e.clientY, t: target, m: 0, l: 0, v: 0 } }, on)
  addEventListener('pointermove', (e: PointerEvent) => {
    if (!drag) return
    const d = (drag.x - e.clientX) + (drag.y - e.clientY)
    drag.m = Math.max(drag.m, Math.hypot(drag.x - e.clientX, drag.y - e.clientY))
    if (drag.m < 6) return
    stage.classList.add('drag')
    drag.v = drag.v * 0.6 + (d - drag.l) * 0.4; drag.l = d; target = drag.t + d / 260
  }, on)
  let moved = false
  const drop = () => {
    if (!drag) return
    moved = drag.m >= 6
    if (moved) { target += clamp(-1.2, 1.2, drag.v * 0.022); hold = 0.4 }
    drag = null; stage.classList.remove('drag'); setTimeout(() => { moved = false })
  }
  addEventListener('pointerup', drop, on); addEventListener('pointercancel', drop, on)
  stage.addEventListener('click', (e: Event) => { if (moved) { e.stopPropagation(); e.preventDefault() } }, { capture: true, ...on })
  all('#nums button').forEach((b, i) => b.addEventListener('click', () => go(i), on))
  const setRoll = (v: boolean) => { rolling = v; onRoll(v); play(); if (!v) { target = cur + vel * 0.15; rate = 0 } }
  $('#pause').addEventListener('click', () => setRoll(!rolling), on)
  onRoll(rolling)

  // ---------- the ring that trails the mouse ----------
  const ring = $('#ring'), R = { x: 0, y: 0, s: 1, p: 0, o: 0 }, M = { x: 0, y: 0, on: 0, dn: 0 }
  addEventListener('pointermove', (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    if (!M.on && !R.o) { R.x = e.clientX; R.y = e.clientY }
    M.x = e.clientX; M.y = e.clientY; M.on = 1; mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1
  }, on)
  root.addEventListener('pointerleave', () => { M.on = 0; mx = my = 0 }, on)
  addEventListener('pointerdown', () => { M.dn = 1 }, on); addEventListener('pointerup', () => { M.dn = 0 }, on)
  function cursor(dt: number) {
    if (!M.on && R.o < 0.01) return
    const el = document.elementFromPoint(M.x, M.y)?.closest('button,a') as any, plus = el?.matches('#media,.big')
    const small = el && !plus && !el.closest('li'), k = (n: number) => calm ? 1 : 1 - Math.exp(-dt * n)
    R.x += (M.x - R.x) * k(7.5); R.y += (M.y - R.y) * k(7.5)
    R.s += ((small ? 0.42 : 1) * (M.dn ? 0.8 : 1) - R.s) * k(9); R.p += ((plus ? 1 : 0) - R.p) * k(9); R.o += (M.on - R.o) * k(9)
    ring.style.transform = `translate(${R.x}px,${R.y}px)`; ring.style.opacity = R.o
    ring.children[0].style.transform = `scale(${R.s})`
    ring.children[1].style.transform = `rotate(${(1 - R.p) * 90}deg) scale(${R.p})`
    ring.children[2].style.transform = `scale(${1 - R.p})`
  }

  // ---------- project page and list ----------
  // the picture itself grows from the clock to the full screen, and shrinks back into it
  function grow(el: any, e: number) {
    const r = $('#media').getBoundingClientRect(), W = innerWidth, H = innerHeight, l = (a: number, b: number) => a + (b - a) * e
    const x = l(r.left, 0), y = l(r.top, 0), w = l(r.width, W), h = l(r.height, H), im = $('#hero img')
    el.style.clipPath = e >= 1 ? 'none' : `inset(${y}px ${W - x - w}px ${H - y - h}px ${x}px round ${l(r.width / 2, 0)}px)`
    im.style.transform = e >= 1 ? 'none' : `translate(${x + w / 2 - W / 2}px,${y + h / 2 - H / 2}px) scale(${Math.max(w, h) * l(1.08, 1) / Math.max(W, H)})`
  }
  const iris = (el: any, e: number) => { el.style.clipPath = e >= 1 ? 'none' : `circle(${e * Math.hypot(innerWidth, innerHeight)}px at 100% 0)` }
  const L = { e: 0 }
  const smooth = (el: any) => { lenis?.destroy(); lenis = el && Lenis && !calm ? new Lenis({ wrapper: el, content: el.firstElementChild, lerp: 0.09, autoRaf: false }) : null }
  function openLayer(el: any, now = false) {
    busy = el; document.body.classList.add('deep'); back = document.activeElement; stage.inert = true
    el.scrollTop = 0; el.style.visibility = 'visible'; smooth(el)
    const f = el.id === 'page' ? grow : iris
    gsap.killTweensOf(L); L.e = 0; f(el, 0)
    gsap.to(L, { e: 1, duration: calm || now ? 0 : 1.15, ease: 'expo.inOut', onUpdate: () => f(el, L.e), onComplete: () => f(el, 1) })
    gsap.fromTo(el.querySelector('.x'), { opacity: 0 }, { opacity: 1, delay: calm ? 0 : 0.8, duration: calm ? 0 : 0.4 })
    el.querySelector('.x').focus({ preventScroll: true })
  }
  // the project page has its own address, so closing it goes through the address too
  function closeLayer() {
    if (drawer) leaveDrawer()
    else if (busy?.id === 'page') location.hash = 'work'
    else shut()
  }
  function shut() {
    const el = busy
    if (!el) return
    const f = el.id === 'page' ? grow : iris
    smooth(null); el.scrollTop = 0; gsap.killTweensOf(L)
    gsap.to(L, { e: 0, duration: calm ? 0 : 0.95, ease: 'expo.inOut', onUpdate: () => f(el, Math.min(L.e, 0.9999)), onComplete: () => { el.style.visibility = 'hidden' } })
    busy = null; stage.inert = false; document.body.classList.remove('deep'); hold = 1.1
    $('#listBtn').setAttribute('aria-expanded', 'false'); back?.focus({ preventScroll: true })
  }
  const openProject = () => { location.hash = text().projects[shown]!.id }
  const jump = (i: number) => { let d = mod(i - Math.floor(cur)); if (d > N / 2) d -= N; trail = Math.floor(cur) + d; cur = target = trail + 0.03; vel = rate = 0; draw() }
  function swapProject(i: number) {
    const pg = $('#page')
    gsap.to(pg, { opacity: 0, duration: calm ? 0 : 0.35, overwrite: true, onComplete: () => {
      jump(i); showProject(i); pg.scrollTop = 0; lenis?.scrollTo(0, { immediate: true })
      gsap.to(pg, { opacity: 1, duration: calm ? 0 : 0.5 })
      pg.querySelector('.x').focus({ preventScroll: true })
    } })
  }
  for (const s of ['#open', '#media']) $(s).addEventListener('click', openProject, on)
  $('#listBtn').addEventListener('click', () => { $('#listBtn').setAttribute('aria-expanded', 'true'); openLayer($('#list')) }, on)
  all('.x').forEach(b => b.addEventListener('click', closeLayer, on))
  all('#list li button').forEach((b, i) => b.addEventListener('click', () => { closeLayer(); go(i) }, on))
  $('#next').addEventListener('click', () => { location.hash = text().projects[mod(shown + 1)]!.id }, on)
  addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Escape') { if (sec && !drawer) location.hash = 'work'; else closeLayer(); return }
    if (intro && ['ArrowDown', 'ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key) && !drawer && !sec) { if (!(e.target as HTMLElement).closest?.('a,button')) { e.preventDefault(); leaveIntro() } return }
    const s = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as any)[e.key]
    if (s && !busy && !drawer) { e.preventDefault(); step(s) }
  }, on)

  // ---------- accordions, service pictures, copy buttons ----------
  all('.acc').forEach(ul => all('button', ul).forEach((b: any) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') === 'true'
    all('button', ul).forEach((x: any) => x.setAttribute('aria-expanded', 'false'))
    b.setAttribute('aria-expanded', String(!open))
  }, on)))
  const pics = all('#svcPic img'); let pz = 1, pi = 0
  gsap.set(pics[0], { zIndex: 1 })
  all('#svc .acc button').forEach((b, i) => ['pointerenter', 'focus'].forEach(ev => b.addEventListener(ev, () => {
    if (i === pi) return
    pi = i; gsap.killTweensOf(pics[i]); gsap.set(pics[i], { zIndex: ++pz })
    gsap.fromTo(pics[i], { opacity: 0, scale: 1.2, rotation: 8 }, { opacity: 1, scale: 1, rotation: 0, duration: calm ? 0 : 0.9, ease: 'power3.out' })
  }, on)))
  all('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const m = b.lastElementChild, ui = text().ui; let t = ui.copied
    try { await navigator.clipboard.writeText(b.dataset.copy) } catch { t = ui.select }
    b.classList.add('ok'); m.textContent = t; $('#cs').textContent = `${t} ${b.dataset.copy}`
    clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove('ok'); m.textContent = text().ui.copy }, 1700)
  }, on))

  // ---------- moving between pages: fade out, change, fade in ----------
  const secs = ['agency', 'method']
  const seen = [...secs, 'contact', 'page'].map(id => {
    const el = $('#' + id)
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); count(e.target); o.unobserve(e.target) } }), { root: el, rootMargin: '0px 0px -8% 0px' })
    return { el, o }
  })
  function count(el: any) {
    if (!el.dataset.count || calm) return
    const v = { n: 0 }, end = +el.dataset.count
    gsap.to(v, { n: end, duration: 1.6, ease: 'expo.out', onUpdate: () => { el.textContent = Math.round(v.n).toLocaleString(el.dataset.lang) } })
  }
  // case studies are drawn when they open, so look again for what should animate
  let moving: any[] = []
  function scan() {
    seen.forEach(({ el, o }) => all('.rv:not(.on), [data-count]:not(.on)', el).forEach(n => o.observe(n)))
    moving = all('#page [data-p], #page [data-pin]'); lenis?.resize()
  }
  const showProject = (i: number) => { onProject(i); requestAnimationFrame(scan) }
  scan()
  const top = $('#top').style, veil = $('#veil'), contact = $('#contact'), V = { duration: calm ? 0 : 0.45, ease: 'power2.inOut' }
  let covering = false, drawer = false
  const toStart = () => location.hash === '#start'
  const pageId = () => secs.includes(location.hash.slice(1)) ? location.hash.slice(1) : ''
  const projectAt = () => text().projects.findIndex(p => '#' + p.id === location.hash)
  // the browser tab and history name the page you are on
  function title() {
    const i = projectAt(), id = location.hash.slice(1), name = i >= 0 ? text().projects[i]!.name : id && id !== 'start' && id !== 'work' ? text().ui[id] : ''
    document.title = (name ? name + ', ' : '') + 'Group JKC, concept redesign'
  }
  function mark(id: string) { all('#top nav a').forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')) }

  function setDrawer(open: boolean) {
    if (open === drawer) return
    drawer = open
    if (open) { back = document.activeElement; contact.scrollTop = 0 }
    for (const el of [stage, sec, $('#top'), $('#intro')]) if (el) el.inert = open || (el === stage && !!sec)
    gsap.to(contact, { xPercent: open ? 0 : 101, x: 0, autoAlpha: 1, duration: calm ? 0 : 0.8, ease: 'power3.inOut', onComplete: () => { if (!open) contact.style.visibility = 'hidden' } })
    gsap.to('#shade', { autoAlpha: open ? 0.55 : 0, duration: calm ? 0 : 0.6, ease: 'power2.out' })
    if (open) contact.querySelector('.x').focus({ preventScroll: true }); else { back?.focus({ preventScroll: true }); hold = 0.6 }
  }
  const leaveDrawer = () => { location.hash = sec ? sec.id : intro ? 'start' : 'work' }
  $('#shade').addEventListener('click', leaveDrawer, on)

  // put the page named in the address on screen, with no animation of its own
  function place() {
    const id = pageId(), next = id ? $('#' + id) : null
    if (sec && sec !== next) sec.style.visibility = 'hidden'
    sec = next; busy = next; stage.inert = !!next
    if (next) { next.style.visibility = 'visible'; next.scrollTop = 0 }
    smooth(next)
    const c = next && getComputedStyle(next)
    for (const [a, b] of [['--hb', '--b'], ['--hi', '--i']] as const) c ? top.setProperty(a, c.getPropertyValue(b)) : top.removeProperty(a)
    if (intro && !next) top.setProperty('--hi', '#fff')
    document.body.classList.toggle('away', !!next)
    mark(id || 'work')
  }
  function route(first = false) {
    title()
    const pi = projectAt()
    if (location.hash === '#contact') { mark('contact'); setDrawer(true); return }
    if (drawer) { setDrawer(false); if ((sec?.id ?? '') === pageId() && toStart() === intro && pi < 0) { mark(pageId() || 'work'); return } }
    if (pi >= 0) {
      if (covering) return
      if (busy?.id === 'page') { if (pi !== shown) swapProject(pi); return }
      if (busy?.id === 'list') { gsap.killTweensOf(L); busy.style.visibility = 'hidden'; busy = null }
      const arrive = () => { hideIntro(); place(); jump(pi); showProject(pi); openLayer($('#page'), true) }
      if (first || calm) { arrive(); return }
      if (!sec && !intro) { if (pi !== shown) jump(pi); target = cur; vel = rate = 0; showProject(pi); openLayer($('#page')); return }
      covering = true
      gsap.to(veil, { autoAlpha: 1, ...V, overwrite: true, onComplete: () => { covering = false; if (projectAt() === pi) arrive(); else route(); gsap.to(veil, { autoAlpha: 0, ...V, delay: 0.05 }) } })
      return
    }
    if (busy?.id === 'page' && !pageId() && !toStart()) { shut(); return }
    if (!first && intro && !pageId() && !toStart()) { leaveIntro(); return }
    if (busy && busy !== sec) { gsap.killTweensOf(L); busy.style.visibility = 'hidden'; busy = sec; stage.inert = !!sec; document.body.classList.remove('deep') }
    if (covering || (!first && (sec?.id ?? '') === pageId() && toStart() === intro)) return
    if (first || calm) { if (pageId()) hideIntro(); else if (toStart() || first) showIntro(); else hideIntro(); place(); return }
    covering = true
    gsap.to(veil, { autoAlpha: 1, ...V, overwrite: true, onComplete: () => {
      covering = false; if (toStart()) showIntro(); else hideIntro(); place(); hold = 0.6
      sec?.focus({ preventScroll: true })
      const h = sec?.querySelector('h1')
      if (h) gsap.fromTo(h, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, delay: 0.15, ease: 'power3.out' })
      gsap.to(veil, { autoAlpha: 0, ...V, delay: 0.05 })
    } })
  }

  // ---------- loading and the start page ----------
  let quiet = 0
  const film = $('#film')
  // the film plays only while the start page is open, and the Pause button stops it too
  const play = () => { if (intro && !leaving && rolling && !calm) film.play().catch(() => {}); else film.pause() }
  film.addEventListener('playing', () => film.classList.add('on'), on)
  function showIntro() {
    intro = true; leaving = false; gsap.killTweensOf('#intro'); gsap.set('#intro', { autoAlpha: 1, display: 'grid' })
    document.body.classList.add('start'); play()
  }
  function hideIntro() { if (!intro) return; intro = false; leaving = false; $('#intro').style.display = 'none'; document.body.classList.remove('start'); if (!sec) top.removeProperty('--hi'); play() }
  function leaveIntro() {
    if (!intro || leaving) return
    // the address says where you are, so the agency name can lead back to the start page
    if (toStart() || !location.hash) history.replaceState(history.state, '', '#work')
    leaving = true; document.body.classList.remove('start'); quiet = performance.now() + 1100
    gsap.to('#intro', { autoAlpha: 0, duration: calm ? 0 : 0.8, ease: 'power2.inOut', onUpdate() { if (this.progress() > 0.5) top.removeProperty('--hi') }, onComplete: hideIntro })
  }
  const introEl = $('#intro')
  introEl.addEventListener('wheel', (e: WheelEvent) => { e.preventDefault(); if (e.deltaY > 4) leaveIntro() }, { passive: false, ...on })
  let y0 = 0
  introEl.addEventListener('pointerdown', (e: PointerEvent) => { y0 = e.clientY }, on)
  introEl.addEventListener('pointerup', (e: PointerEvent) => { if (y0 - e.clientY > 30) leaveIntro() }, on)
  $('#enter').addEventListener('click', leaveIntro, on)

  function load() {
    const imgs = [...arts, $('#intro img')], P = { v: 0 }
    let n = 0
    const show = () => { $('#count').textContent = String(Math.round(P.v * 100)); $('#bar').style.transform = `scaleX(${P.v})` }
    const open = () => {
      gsap.to('#load', { autoAlpha: 0, duration: calm ? 0 : 0.6, ease: 'power2.inOut' })
      if (intro && !calm) {
        gsap.fromTo('#intro h1 span', { yPercent: 105 }, { yPercent: 0, duration: 1.2, delay: 0.25, ease: 'expo.out' })
        gsap.fromTo('#intro .lead, #enter', { opacity: 0 }, { opacity: 1, duration: 0.8, delay: 0.7, stagger: 0.1 })
      }
    }
    const step = () => { n++; gsap.to(P, { v: n / imgs.length, duration: calm ? 0 : 0.7, ease: 'power2.out', overwrite: true, onUpdate: show, onComplete: () => { if (n === imgs.length) open() } }) }
    // a picture that fails still counts, so the site always opens
    imgs.forEach((im: HTMLImageElement) => im.decode().then(step, step))
  }
  addEventListener('hashchange', () => route(), on)

  function pages(t: number, dt: number) {
    lenis?.raf(t * 1000)
    const H = innerHeight
    if (busy?.id === 'page' && !calm) for (const el of moving) {
      const r = el.getBoundingClientRect()
      if (r.top > H || r.bottom < 0) continue
      // --p runs from 0 to 1 as a section crosses the screen, or while it is pinned; the CSS does the rest
      el.style.setProperty('--p', clamp(0, 1, el.dataset.pin === undefined ? (H - r.top) / (H + r.height) : -r.top / (r.height - H)).toFixed(4))
    }
    if (drawer) clockFace()
    if (!sec) return
    if (sec.id === 'agency') {
      if (!calm) { drift(dt); const y = Math.min(sec.scrollTop, H); $('#agency .open img').style.transform = `translate(${px}px,${y * 0.22}px) rotate(${y * 0.02}deg)` }
      const r = $('#say2').getBoundingClientRect(), w = $('#say2').children, k = clamp(0, 1, (H * 0.85 - r.top) / (r.height + H * 0.3)) * w.length
      for (let i = 0; i < w.length; i++) w[i].style.opacity = calm ? 1 : clamp(0.22, 1, k - i)
    }
    if (sec.id === 'method') {
      const r = $('#stages').getBoundingClientRect(), g = clamp(0, 1, (H * 0.5 - r.top) / r.height)
      runP += (g - runP) * (calm ? 1 : 1 - Math.exp(-dt * 9))
      $('#rh').setAttribute('transform', `rotate(${runP * 360})`)
      const a = Math.min(runP * TAU, TAU * 0.9999)
      $('#ra').setAttribute('d', a < 0.01 ? '' : `M${at(0, 214)}A214 214 0 ${a > Math.PI ? 1 : 0} 1 ${at(a, 214)}`)
    }
  }
  function clockFace() {
      const d = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Toronto' }))
      const s = d.getSeconds() + (calm ? 0 : Date.now() % 1000 / 1000), m = d.getMinutes() + s / 60, h = d.getHours() % 12 + m / 60
      $('#nh').setAttribute('transform', `rotate(${h * 30})`); $('#nm').setAttribute('transform', `rotate(${m * 6})`); $('#ns').setAttribute('transform', `rotate(${s * 6})`)
  }

  gsap.ticker.lagSmoothing(0)
  top.setProperty('--hi', '#fff')
  draw(); gsap.ticker.add(tick); route(true); load()

  return {
    /** call after the language changes */
    refresh() { lines(0); title(); scan() },
    stop() { off.abort(); gsap.ticker.remove(tick); lenis?.destroy(); seen.forEach(({ o }) => o.disconnect()); },
  }
}
