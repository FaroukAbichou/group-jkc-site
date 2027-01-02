/** Finds one element that the page always has. */
export const $ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => root.querySelector(selector) as T
export const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(selector),
]

export const TAU = Math.PI * 2
export const clamp = (min: number, max: number, v: number) => Math.min(max, Math.max(min, v))
/** How far to move toward a target in `dt` seconds. The result is the same at any frame rate. */
export const ease = (dt: number, speed: number) => 1 - Math.exp(-dt * speed)
/** A point on a circle as SVG text. The angle starts at 12 o'clock and runs clockwise. */
export const point = (angle: number, r: number) => `${Math.sin(angle) * r} ${-Math.cos(angle) * r}`
