import gsap from 'gsap'
import type { Context } from './context'
import { $, $$ } from './dom'

/** Small controls: accordions, the pictures beside the services, and copy buttons. */
export function setUpControls(ctx: Context) {
  const { calm, listen } = ctx

  for (const accordion of $$('.acc')) {
    const buttons = $$('button', accordion)
    buttons.forEach((b) =>
      b.addEventListener(
        'click',
        () => {
          const wasOpen = b.getAttribute('aria-expanded') === 'true'
          buttons.forEach((other) => other.setAttribute('aria-expanded', String(other === b && !wasOpen)))
        },
        listen,
      ),
    )
  }

  const pictures = $$('#service-pictures img')
  let shown = 0,
    top = 1
  if (pictures[0]) gsap.set(pictures[0], { zIndex: 1 })
  $$('#services .acc button').forEach((b, i) =>
    ['pointerenter', 'focus'].forEach((event) =>
      b.addEventListener(
        event,
        () => {
          const picture = pictures[i]
          if (i === shown || !picture) return
          shown = i
          gsap.killTweensOf(picture)
          gsap.set(picture, { zIndex: ++top })
          gsap.fromTo(
            picture,
            { opacity: 0, scale: 1.2, rotation: 8 },
            { opacity: 1, scale: 1, rotation: 0, duration: calm ? 0 : 0.9, ease: 'power3.out' },
          )
        },
        listen,
      ),
    ),
  )

  for (const b of $$('[data-copy]')) {
    let timer: ReturnType<typeof setTimeout>
    b.addEventListener(
      'click',
      async () => {
        const label = b.lastElementChild!,
          value = b.dataset.copy!
        const message = await navigator.clipboard.writeText(value).then(
          () => ctx.ui().copied,
          () => ctx.ui().selectToCopy,
        )
        b.classList.add('ok')
        label.textContent = message
        $('#copy-status').textContent = `${message} ${value}`
        clearTimeout(timer)
        timer = setTimeout(() => {
          b.classList.remove('ok')
          label.textContent = ctx.ui().copy
        }, 1700)
      },
      listen,
    )
  }
}
