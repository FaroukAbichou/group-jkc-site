/**
 * The shape of everything in /content. `npm run check` tests the files against it before each publish,
 * so a mistake stops the publish instead of reaching visitors. The editor forms in .pages.yml follow the same shape.
 */
import { z } from 'zod'

/** Text in both languages. French may be left empty: the site then shows the English. */
const text = z.object({ en: z.string().trim().min(1, 'The English text is empty'), fr: z.string().nullish() })
const optionalText = z.object({ en: z.string().nullish(), fr: z.string().nullish() }).nullish()
const picture = z.string().regex(/^(\/img\/|https:\/\/)/, 'Choose a picture from the library')
const optionalPicture = z.union([picture, z.literal('')]).nullish()
const link = z.union([z.url('This is not a full web address. It should start with https://'), z.literal('')]).nullish()

export const THEMES = ['paper', 'black', 'stone', 'graphite', 'red'] as const
const tone = z.enum(['own', 'light', 'dark', 'red']).default('own')
const titleAndText = z.object({ title: text, text })

/** One kind of case study section. To add a kind: describe it here, in .pages.yml, and in components/story/StorySections.vue. */
const kind = <K extends string, S extends z.ZodRawShape>(type: K, shape: S) => z.object({ type: z.literal(type), tone, ...shape })
/** An item with a drawing that a real picture can replace. */
const illustrated = <T extends [string, ...string[]]>(...art: T) => z.object({ label: text, art: z.enum(art), picture: optionalPicture })

export const section = z.discriminatedUnion('type', [
  kind('text', { title: text, body: text, more: optionalText }),
  kind('picture', { picture, alt: optionalText }),
  kind('pair', { title: text, body: text, left: picture, right: picture }),
  kind('video', { title: text, link: z.url('Paste the full address of the video'), picture }),
  kind('numbers', {
    items: z
      .array(z.object({ number: z.number(), suffix: z.string().nullish(), label: text }))
      .min(1)
      .max(4),
  }),
  kind('chapters', { title: text, picture, items: z.array(titleAndText).min(1) }),
  kind('quote', { words: text, who: z.string().min(1), role: text }),
  kind('rail', { title: text, body: text, items: z.array(illustrated('fire', 'tornado', 'quake', 'hurricane')).min(2) }),
  kind('brochure', { title: text, body: text, cover: text, picture, leftPage: text, rightPage: text }),
  kind('browser', {
    title: text,
    body: text,
    layout: z.enum(['site', 'shop']),
    url: z.string(),
    name: text,
    head: text,
    menu: z.array(text).min(1).max(5),
    picture,
    secondPicture: optionalPicture,
  }),
  kind('icons', {
    title: text,
    body: text,
    items: z
      .array(illustrated('navigation', 'ocean', 'coast', 'crowd'))
      .min(2)
      .max(8),
  }),
  kind('grid', { title: text, body: text }),
  kind('words', { items: z.array(text).min(3) }),
  kind('posters', {
    title: text,
    body: text,
    event: text,
    items: z
      .array(illustrated('talent', 'film', 'gallery'))
      .min(2)
      .max(6),
  }),
  kind('swatches', {
    title: text,
    body: text,
    items: z
      .array(illustrated('gold', 'silver', 'platinum', 'gem', 'pearl'))
      .min(2)
      .max(7),
  }),
  kind('reveal', { title: text, picture }),
])

export const project = z.object({
  address: z.string().regex(/^[a-z0-9-]+$/, 'Use only small letters, numbers and dashes'),
  order: z.number(),
  visible: z.boolean(),
  illustrations: z.boolean(),
  theme: z.enum(THEMES),
  name: text,
  client: text,
  kind: text,
  where: text,
  cover: picture,
  coverAlt: optionalText,
  summary: text,
  work: z.array(text).min(1),
  sections: z.array(section),
})

export const settings = z.object({
  approved: z.boolean(),
  name: z.string().min(1),
  siteUrl: z.url(),
  description: z.string().min(1),
  tagline: text,
  clockHint: text,
  startPicture: picture,
  startFilm: z.string().nullish(),
  email: z.union([z.email('This email address is not complete'), z.literal('')]).nullish(),
  phone: z.string().nullish(),
  contactPage: link,
  website: z.string().nullish(),
  offices: z.array(text).min(1),
  timeZone: z.string().min(1),
  social: z.array(z.object({ label: z.string().min(1), link: z.url() })).nullish(),
})

export const agency = z.object({
  intro: text,
  picture,
  statement: text,
  servicesTitle: text,
  services: z.array(titleAndText.extend({ picture })).min(1),
  aboutTitle: text,
  about: z.array(titleAndText),
  clientsTitle: text,
  clients: z.array(text),
  teamTitle: text,
  team: z.array(z.object({ name: z.string().min(1), role: text, photo: optionalPicture })),
})

export const method = z.object({
  intro: text,
  stages: z.array(titleAndText).min(2).max(8),
  principlesTitle: text,
  principles: z.array(titleAndText),
})

/** The same shape once one language is chosen: every { en, fr } becomes a plain string. */
export type Localized<T> = T extends { en?: unknown; fr?: unknown }
  ? string
  : T extends (infer I)[]
    ? Localized<I>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T

export type Section = Localized<z.infer<typeof section>>
export type Project = Localized<z.infer<typeof project>>
export type Settings = Localized<z.infer<typeof settings>>
export type Agency = Localized<z.infer<typeof agency>>
export type Method = Localized<z.infer<typeof method>>
