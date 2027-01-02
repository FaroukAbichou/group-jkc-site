import { defineConfig, devices } from '@playwright/test'

const url = `http://localhost:4173${process.env.NUXT_APP_BASE_URL ?? '/'}`

export default defineConfig({
  testDir: 'tests',
  timeout: 60_000,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: url, locale: 'en-US', launchOptions: { executablePath: process.env.CHROME_PATH } },
  projects: [
    { name: 'computer', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'phone', use: { ...devices['Pixel 7'] } },
  ],
  webServer: { command: 'npx tsx scripts/serve.ts', url, reuseExistingServer: !process.env.CI },
})
