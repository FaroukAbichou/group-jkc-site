# Group JKC site

Nuxt 4, Vue 3, TypeScript, Pinia, GSAP and Lenis. No UI kit and no Tailwind: the CSS is written by hand.

## Run it
Needs Node 22 or newer.

    npm install
    npm run dev        # http://localhost:3000
    npm run generate   # static site in .output/public, ready for any web host

## GitHub Pages
Every push to `main` builds the site and puts it online, through `.github/workflows/pages.yml`.

## Where things are
| To change | Open |
|---|---|
| Any text, project, team member or color per project, in English and French | `app/content/site.ts` |
| The case studies: text, order and kinds of sections | `app/content/stories.ts` |
| How a kind of section looks | `app/components/story/` |
| Speed of the clock, how tightly it follows, length of a project change | the settings at the top of `app/motion/site.ts` |
| Colors, type and grid | `app/assets/base.css` |
| Loading screen and start page | `app/components/StartScreen.vue` |
| Layout of a page | `app/components/` |
| Pictures | `public/img/` |

## Add a project
1. Add it to `projects` in **both** languages in `app/content/site.ts`, and give its `id` colors in `look`.
2. Add `public/img/<id>.jpg` (square, 1000 px) and `public/img/<id>-2.jpg` (wide, 1500 x 900).
3. Write its story in `app/content/stories.ts`, in both languages.

The clock adds the extra hour by itself.

## Before launch
- Replace the stand-in pictures with real project photos.
- Add the email address in `ContactPage.vue` (a comment marks the spot).
- Confirm the four Method stages: they are a draft, not taken from Group JKC.
- Remove the `noindex` line in `nuxt.config.ts` and the "Concept redesign" line (`draft` in the content file).
