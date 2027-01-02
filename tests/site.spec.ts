/** What must work before anything goes live. The tests read /content, so they keep working when the text changes. */
import { readFileSync, readdirSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'

interface Project {
  address: string
  order: number
  visible: boolean
  name: { en: string; fr?: string }
  sections: unknown[]
}
const projects = readdirSync('content/projects')
  .map((f) => JSON.parse(readFileSync(`content/projects/${f}`, 'utf8')) as Project)
  .filter((p) => p.visible)
  .sort((a, b) => a.order - b.order)
const [first, second] = projects as [Project, Project]

const errors: string[] = []
test.beforeEach(({ page }) => {
  errors.length = 0
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
})
test.afterEach(() => expect(errors, 'the browser reported errors').toEqual([]))

async function open(page: Page, address = '') {
  await page.goto(address)
  await expect(page.locator('#load')).toBeHidden({ timeout: 20_000 })
}
const menu = (page: Page, address: string) => page.locator(`#top a[href="#${address}"]`).last().click()

test('the start page leads to the clock, and the clock turns', async ({ page }) => {
  await open(page)
  await expect(page.locator('#intro h1')).toBeVisible()
  await page.locator('#enter').click()
  await expect(page.locator('#intro')).toBeHidden()
  await expect(page.locator('#name')).toHaveText(first.name.en)
  const hand = page.locator('#hand'),
    before = await hand.getAttribute('transform')
  await expect.poll(() => hand.getAttribute('transform')).not.toBe(before)
  await page.locator('#nums button').nth(1).click()
  await expect(page.locator('#name')).toHaveText(second.name.en)
})

test('a project opens, leads to the next one, and Back works', async ({ page }) => {
  await open(page, '#work')
  await page.locator('#enter').click()
  await expect(page.locator('#intro')).toBeHidden()
  await page.locator('#open').click()
  await expect(page).toHaveURL(new RegExp(`#${first.address}$`))
  await expect(page.locator('#page h2').first()).toHaveText(first.name.en)
  await page.waitForTimeout(1300)
  await page.locator('#next').click()
  await expect(page.locator('#page h2').first()).toHaveText(second.name.en)
  await page.goBack()
  await expect(page.locator('#page h2').first()).toHaveText(first.name.en)
  await page.locator('#page .x').click()
  await expect(page.locator('#page')).toBeHidden()
})

for (const project of projects) {
  test(`${project.address}: the link works and the whole case study is drawn`, async ({ page }) => {
    await open(page, `#${project.address}`)
    await expect(page.locator('#page h2').first()).toHaveText(project.name.en)
    const sections = page.locator('.story .part')
    await expect(sections).toHaveCount(project.sections.length)
    for (const section of await sections.all()) {
      await section.scrollIntoViewIfNeeded()
      await page.waitForTimeout(150)
    }
    const broken = await page
      .locator('#page img')
      .evaluateAll((all) => (all as HTMLImageElement[]).filter((i) => i.complete && !i.naturalWidth).map((i) => i.src))
    expect(broken, 'pictures that do not load').toEqual([])
    expect(await page.locator('#page').evaluate((el) => el.scrollWidth - el.clientWidth), 'sideways overflow').toBeLessThanOrEqual(0)
  })
}

test('agency, method and contact open and close', async ({ page }) => {
  await open(page)
  await menu(page, 'agency')
  await expect(page.locator('#agency h1')).toBeVisible()
  await page.locator('#services .acc button').first().click()
  await expect(page.locator('#services .acc p').first()).toBeVisible()
  await menu(page, 'method')
  await expect(page.locator('#method h1')).toBeVisible()
  await expect(page.locator('#agency')).toBeHidden()
  await menu(page, 'contact')
  await expect(page.locator('#contact h1')).toBeInViewport()
  await page.keyboard.press('Escape')
  await expect(page.locator('#contact')).toBeHidden()
  await expect(page.locator('#method h1')).toBeVisible()
})

test('the site switches to French', async ({ page }) => {
  await open(page, '#agency')
  await page.getByRole('button', { name: 'Français' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await expect(page.locator('#agency h1')).toHaveText('Agence')
})

test('everything is reachable without motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page, `#${second.address}`)
  await expect(page.locator('#page h2').first()).toHaveText(second.name.en)
  await page.keyboard.press('Escape')
  await expect(page.locator('#page')).toBeHidden()
  await expect(page.locator('#name')).toHaveText(second.name.en)
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('#name')).not.toHaveText(second.name.en)
})
