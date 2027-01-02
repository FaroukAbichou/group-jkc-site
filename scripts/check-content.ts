/**
 * Checks everything in /content before the site is built. Run it with `npm run check`.
 * Problems stop the publish, so visitors keep seeing the last good version. Notes do not.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'
import type { z } from 'zod'
import { agency, method, project, settings } from '../app/content/schema'

const problems: string[] = [],
  notes: string[] = []
/** Words the site already uses as addresses. */
const RESERVED = ['start', 'work', 'agency', 'method', 'contact']

type Json = Record<string, unknown>
function read(file: string): Json | null {
  try {
    return JSON.parse(readFileSync(join('content', file), 'utf8'))
  } catch (e) {
    problems.push(`${file}: the file cannot be read. ${(e as Error).message}`)
    return null
  }
}
/** "sections.2.title.en" becomes "sections 3 > title > en", because people count from 1. */
const where = (path: PropertyKey[]) =>
  path
    .map((p) => (typeof p === 'number' ? p + 1 : String(p)))
    .join(' > ')
    .replace(/ > (\d+)/g, ' $1')

function check<S extends z.ZodType>(file: string, data: Json | null, schema: S): z.output<S> | null {
  if (!data) return null
  const result = schema.safeParse(data)
  if (result.success) return result.data
  result.error.issues.forEach((i) => problems.push(`${file}: ${where(i.path) || 'file'}. ${i.message}`))
  return null
}

/** Looks inside every value for missing pictures and missing translations. */
function walk(file: string, value: unknown, path: PropertyKey[] = []) {
  if (typeof value === 'string' && value.startsWith('/img/') && !existsSync(join('public', value)))
    problems.push(`${file}: ${where(path)}. The picture ${value} does not exist.`)
  if (!value || typeof value !== 'object') return
  const text = value as { en?: string; fr?: string }
  if (text.en && !text.fr) notes.push(`${file}: ${where(path)} has no French yet, so the English is shown.`)
  Object.entries(value).forEach(([k, v]) => walk(file, v, [...path, Array.isArray(value) ? Number(k) : k]))
}

/** Every key in the content must have a field in the editor. Otherwise saving there could lose it. */
type Field = { name: string; type?: string; component?: string; list?: unknown; fields?: Field[]; blockKey?: string; blocks?: Field[] }
const editor = parse(readFileSync('.pages.yml', 'utf8')) as { components: Record<string, Field>; content: (Field & { path: string })[] }
function compare(file: string, value: unknown, fields: Field[], path: PropertyKey[] = []) {
  for (const [key, child] of Object.entries(value as Json)) {
    const field = fields.find((f) => f.name === key)
    if (!field) {
      problems.push(`${file}: ${where([...path, key])}. This key has no field in .pages.yml.`)
      continue
    }
    const shape = field.component ? { ...editor.components[field.component], ...field } : field
    const items = Array.isArray(child) ? child : [child]
    items.forEach((item, i) => {
      if (!item || typeof item !== 'object') return
      const at = [...path, key, ...(Array.isArray(child) ? [i] : [])]
      if (shape.type !== 'block') return compare(file, item, shape.fields ?? [], at)
      const { [shape.blockKey ?? '_block']: kind, ...rest } = item as Json
      const block = shape.blocks?.find((b) => b.name === kind)
      if (block) compare(file, rest, block.fields ?? [], at)
      else problems.push(`${file}: ${where(at)}. The editor has no section called ${String(kind)}.`)
    })
  }
}
const form = (name: string) => editor.content.find((c) => c.name === name)!.fields!

for (const [name, schema] of Object.entries({ agency, method, settings })) {
  const file = `${name}.json`,
    data = read(file)
  check(file, data, schema)
  walk(file, data)
  if (data) compare(file, data, form(name))
}

const zone = read('settings.json')?.timeZone as string
try {
  new Intl.DateTimeFormat('en', { timeZone: zone })
} catch {
  problems.push(`settings.json: timeZone. "${zone}" is not a time zone. Use one like America/Toronto.`)
}

const addresses = new Map<string, string>()
let visible = 0
for (const name of readdirSync('content/projects').filter((f) => f.endsWith('.json'))) {
  const file = `projects/${name}`,
    data = read(file),
    result = check(file, data, project)
  walk(file, data)
  if (data) compare(file, data, form('projects'))
  if (!result) continue
  if (RESERVED.includes(result.address)) problems.push(`${file}: address. "${result.address}" is already used by the site. Choose another.`)
  if (addresses.has(result.address))
    problems.push(`${file}: address. "${result.address}" is also used in ${addresses.get(result.address)}.`)
  addresses.set(result.address, file)
  if (result.visible) visible++
}
if (visible < 3) problems.push(`projects: the clock needs at least 3 visible projects, and there are ${visible}.`)
if (visible > 12) problems.push(`projects: the clock has room for 12 visible projects, and there are ${visible}.`)

const inGitHub = !!process.env.GITHUB_ACTIONS
notes.forEach((n) => console.log(inGitHub ? `::notice::${n}` : `  note     ${n}`))
problems.forEach((p) => console.error(inGitHub ? `::error::${p}` : `  problem  ${p}`))
console.log(
  problems.length
    ? `\n${problems.length} problem(s). The site was not published.`
    : `Content is good: ${visible} projects on the clock, ${notes.length} note(s).`,
)
process.exit(problems.length ? 1 : 0)
