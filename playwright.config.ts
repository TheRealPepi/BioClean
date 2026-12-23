import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests',
  timeout: 20000,
  use: { baseURL: 'http://127.0.0.1:4173', channel: process.env.PW_CHANNEL || 'chrome' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1366, height: 810 } } },
    { name: 'mobile', use: { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true } },
  ],
  webServer: {
    command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173',
  },
})
