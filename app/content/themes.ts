import type { Project } from './schema'

/** The color sets a project can use. bg: the screen, ink: text and hand, hot: the arc on the clock. */
export const themes: Record<Project['theme'], { bg: string; ink: string; hot: string }> = {
  paper: { bg: '#ecebe8', ink: '#141414', hot: '#d8251f' },
  black: { bg: '#141414', ink: '#f3f2ef', hot: '#d8251f' },
  stone: { bg: '#c9c8c5', ink: '#141414', hot: '#d8251f' },
  graphite: { bg: '#242425', ink: '#f3f2ef', hot: '#ee3b33' },
  red: { bg: '#d8251f', ink: '#ffffff', hot: '#141414' },
}
