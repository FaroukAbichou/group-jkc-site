import agency from '../../content/agency.json'
import method from '../../content/method.json'
import settings from '../../content/settings.json'
import { localize, type Locale } from './localize'
import type { Agency, Method, Project, Settings } from './schema'
import { themes } from './themes'

const files = import.meta.glob<{ order: number; visible: boolean }>('../../content/projects/*.json', { eager: true, import: 'default' })
const projects = Object.values(files)
  .filter((p) => p.visible)
  .sort((a, b) => a.order - b.order)

export type ProjectView = Project & { bg: string; ink: string; hot: string }
export interface Content {
  settings: Settings
  agency: Agency
  method: Method
  projects: ProjectView[]
}

/** Everything the site shows, in one language. The files were already checked against the schema at build time. */
export function loadContent(locale: Locale): Content {
  const raw = localize({ agency, method, settings, projects }, locale) as Omit<Content, 'projects'> & { projects: Project[] }
  return { ...raw, projects: raw.projects.map((p) => ({ ...p, ...themes[p.theme] })) }
}
