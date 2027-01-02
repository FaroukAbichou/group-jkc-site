import gsap from 'gsap'
import type { Clock } from './clock'
import type { Context } from './context'
import { $, $$ } from './dom'

export type Start = ReturnType<typeof createStart>

/** The loading screen and the start page with its film. */
export function createStart({ calm, listen, state }: Context, clock: Clock) {
  const screen = $('#intro')
  const film = document.querySelector<HTMLVideoElement>('#film')
  const header = $('#top')

  /** The film plays only while the start page is open, and the Pause button stops it too. */
  function playFilm() {
    if (state.start === 'open' && clock.rolling && !calm)
      film?.play().catch(() => {
        /* the still picture stays */
      })
    else film?.pause()
  }
  film?.addEventListener('playing', () => film.classList.add('on'), listen)

  function show() {
    state.start = 'open'
    gsap.killTweensOf(screen)
    gsap.set(screen, { autoAlpha: 1, display: 'grid' })
    document.body.classList.add('start')
    header.style.setProperty('--hi', '#fff')
    playFilm()
  }
  function hide() {
    if (state.start === 'gone') return
    state.start = 'gone'
    screen.style.display = 'none'
    document.body.classList.remove('start')
    if (!state.section) header.style.removeProperty('--hi')
    playFilm()
  }
  function leave() {
    if (state.start !== 'open') return
    // the address says where you are, so the agency name can lead back to the start page
    if (!location.hash || location.hash === '#start') history.replaceState(history.state, '', '#work')
    state.start = 'leaving'
    state.quietUntil = performance.now() + 1100
    document.body.classList.remove('start')
    gsap.to(screen, {
      autoAlpha: 0,
      duration: calm ? 0 : 0.8,
      ease: 'power2.inOut',
      onComplete: hide,
      onUpdate() {
        if (this.progress() > 0.5) header.style.removeProperty('--hi')
      },
    })
  }

  screen.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      if (e.deltaY > 4) leave()
    },
    { passive: false, ...listen },
  )
  let touchY = 0
  screen.addEventListener(
    'pointerdown',
    (e) => {
      touchY = e.clientY
    },
    listen,
  )
  screen.addEventListener(
    'pointerup',
    (e) => {
      if (touchY - e.clientY > 30) leave()
    },
    listen,
  )
  $('#enter').addEventListener('click', leave, listen)

  /** Counts to 100 while the pictures load. A picture that fails still counts, so the site always opens. */
  function load() {
    const pictures = $$<HTMLImageElement>('#par img, #intro img')
    const progress = { at: 0 }
    let done = 0
    const draw = () => {
      $('#count').textContent = String(Math.round(progress.at * 100))
      $('#bar').style.transform = `scaleX(${progress.at})`
    }
    const reveal = () => {
      gsap.to('#load', { autoAlpha: 0, duration: calm ? 0 : 0.6, ease: 'power2.inOut' })
      if (calm || state.start !== 'open') return
      gsap.fromTo('#intro h1 span', { yPercent: 105 }, { yPercent: 0, duration: 1.2, delay: 0.25, ease: 'expo.out' })
      gsap.fromTo('#intro .lead, #enter', { opacity: 0 }, { opacity: 1, duration: 0.8, delay: 0.7, stagger: 0.1 })
    }
    const advance = () => {
      done++
      gsap.to(progress, {
        at: done / pictures.length,
        duration: calm ? 0 : 0.7,
        ease: 'power2.out',
        overwrite: true,
        onUpdate: draw,
        onComplete: () => {
          if (done === pictures.length) reveal()
        },
      })
    }
    pictures.forEach((p) => p.decode().then(advance, advance))
  }

  return { show, hide, leave, load, playFilm }
}
