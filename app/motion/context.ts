import type { ProjectView } from '~/content'
import type { Labels } from '~/content/labels'

/** What the page gives to the motion code. */
export interface Hooks {
  projects: () => ProjectView[]
  ui: () => Labels
  siteName: () => string
  timeZone: () => string
  /** show project i on the project page */
  onProject: (i: number) => void
  /** the clock started or stopped rolling by itself */
  onRoll: (rolling: boolean) => void
}

/** What the parts of the motion code share. */
export interface Context extends Hooks {
  /** the visitor asked for less motion */
  calm: boolean
  /** pass to addEventListener, so that everything is removed together */
  listen: { signal: AbortSignal }
  state: {
    /** the full-screen layer on top of the clock, if any: a page, a project or the list */
    layer: HTMLElement | null
    /** the open page: agency or method */
    section: HTMLElement | null
    contact: boolean
    start: 'open' | 'leaving' | 'gone'
    /** ignore the mouse wheel until this time, so one scroll does not do two things */
    quietUntil: number
    /** pointer position, -1 to 1 */
    pointer: { x: number; y: number }
    /** what had the focus before a layer opened */
    focus: HTMLElement | null
  }
}
