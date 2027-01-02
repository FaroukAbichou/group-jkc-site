# Group JKC website

A portfolio site built around a clock: each project is an hour, and the hand turns to the next one.
Nuxt 4, Vue 3, TypeScript, Pinia, GSAP and Lenis. The CSS is written by hand, with no UI kit.

| You want to                                                 | Read                                 |
| ----------------------------------------------------------- | ------------------------------------ |
| Change text, pictures or projects                           | [docs/EDITING.md](docs/EDITING.md)   |
| Launch, connect the editor, move to another domain or owner | [docs/HANDOVER.md](docs/HANDOVER.md) |
| Work on the code                                            | this page                            |

## Start

Needs Node 22 or newer.

    npm install
    npm run dev          # http://localhost:3000

| Command             | What it does                                                                            |
| ------------------- | --------------------------------------------------------------------------------------- |
| `npm run check`     | Checks the content: missing text, pictures, wrong links, editor forms that do not match |
| `npm run typecheck` | Checks the code                                                                         |
| `npm run generate`  | Builds the static site into `.output/public` and shrinks large pictures                 |
| `npm run serve`     | Serves that build on http://localhost:4173                                              |
| `npm test`          | Tests the build in a browser, on a computer and a phone screen                          |
| `npm run verify`    | All of the above in order. Run it before pushing                                        |
| `npm run format`    | Formats the code                                                                        |

The first time, install the test browser with `npx playwright install chromium`.

## Folders

    content/            everything the site says, as JSON, in English and French
      projects/         one file per project, with its case study
      agency.json  method.json  settings.json
    public/img/         pictures and the start film
    .pages.yml          the forms of the online editor
    app/
      content/          the rules for the content (schema), languages, color themes, button labels
      components/       the pages
        story/          one component for each kind of case study section
      motion/           all animation. Start at index.ts, tune speeds in settings.ts
      stores/site.ts    language and what is on screen
      assets/base.css   colors, type and grid
    scripts/            content check, picture optimizer, local server
    tests/              browser tests

## How it fits together

- **Content** is read at build time. Every text is a pair, `{ "en": "…", "fr": "…" }`, and the site picks one. Empty French falls back to English.
- **Vue draws, `app/motion` animates.** Vue never animates and the motion code never writes copy, except for the three rolling lines beside the clock.
- **The address bar is the single source of truth** for where the visitor is: `#start`, `#work`, `#agency`, `#method`, `#contact`, or a project such as `#serafino`. Links only change the address, and `motion/router.ts` decides how to get there.
- **Scroll effects** need no JavaScript of their own. Mark an element with `class="rv"`, `data-count`, `data-p` or `data-pin`, as described in `motion/reveal.ts`.
- **Less motion:** everything works, without animation, for visitors who ask their device for less motion.

## Add a kind of case study section

1. Make `app/components/story/StoryName.vue`.
2. Describe its fields in `app/content/schema.ts`.
3. List it in `app/components/story/StorySections.vue`.
4. Add its form to `.pages.yml`. `npm run check` tells you if a field is missing.

## Publishing

Every push to `main` runs `.github/workflows/publish.yml`: content check, type check, build, browser tests, publish.
If any step fails nothing is published, and visitors keep the last good version.
