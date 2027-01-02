import type { Clock } from './clock'
import type { Context } from './context'
import { $, TAU, clamp, ease, point } from './dom'

const DIAL = 214

/** What moves on the agency, method and contact pages while they are open. */
export function createScenes(ctx: Context, clock: Clock) {
  const { calm, state } = ctx
  let turned = 0

  function agency(page: HTMLElement, dt: number) {
    if (!calm) {
      const y = Math.min(page.scrollTop, innerHeight)
      $('.open img', page).style.transform = `translate(${clock.lean(dt).x}px,${y * 0.22}px) rotate(${y * 0.02}deg)`
    }
    // the statement lights up word by word
    const statement = $('#statement'),
      { top, height } = statement.getBoundingClientRect(),
      words = [...statement.children] as HTMLElement[]
    const lit = clamp(0, 1, (innerHeight * 0.85 - top) / (height + innerHeight * 0.3)) * words.length
    words.forEach((word, i) => {
      word.style.opacity = String(calm ? 1 : clamp(0.22, 1, lit - i))
    })
  }

  /** One turn of the hand for all the stages. */
  function method(dt: number) {
    const { top, height } = $('#stages').getBoundingClientRect()
    const progress = clamp(0, 1, (innerHeight * 0.5 - top) / height)
    turned += (progress - turned) * (calm ? 1 : ease(dt, 9))
    const angle = Math.min(turned * TAU, TAU * 0.9999)
    $('#dial-hand').setAttribute('transform', `rotate(${turned * 360})`)
    $('#dial-arc').setAttribute(
      'd',
      angle < 0.01 ? '' : `M${point(0, DIAL)}A${DIAL} ${DIAL} 0 ${angle > Math.PI ? 1 : 0} 1 ${point(angle, DIAL)}`,
    )
  }

  function localTime() {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: ctx.timeZone() }))
    const seconds = now.getSeconds() + (calm ? 0 : (Date.now() % 1000) / 1000)
    const minutes = now.getMinutes() + seconds / 60
    const hours = (now.getHours() % 12) + minutes / 60
    $('#hours').setAttribute('transform', `rotate(${hours * 30})`)
    $('#minutes').setAttribute('transform', `rotate(${minutes * 6})`)
    $('#seconds').setAttribute('transform', `rotate(${seconds * 6})`)
  }

  function tick(dt: number) {
    if (state.contact) localTime()
    if (state.section?.id === 'agency') agency(state.section, dt)
    if (state.section?.id === 'method') method(dt)
  }
  return { tick }
}
