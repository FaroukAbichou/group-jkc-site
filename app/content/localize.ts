export type Locale = 'en' | 'fr'

const isText = (v: object): v is { en?: string; fr?: string } =>
  Object.keys(v).length > 0 && Object.keys(v).every((k) => k === 'en' || k === 'fr')

/** Turns every { en, fr } pair into one string. An empty translation falls back to English. */
export function localize(value: unknown, locale: Locale): unknown {
  if (Array.isArray(value)) return value.map((v) => localize(v, locale))
  if (!value || typeof value !== 'object') return value
  if (isText(value)) return value[locale]?.trim() || value.en || ''
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, locale)]))
}
