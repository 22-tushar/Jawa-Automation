import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  timeout: 60000,

  expect: {
    timeout: 15000
  },

  fullyParallel: false,
  workers: 1,
  retries: 0,
  forbidOnly: !!process.env.CI,

  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],

  use: {
    baseURL: 'https://www.jawayezdimotorcycles.com',

    headless: true,
    actionTimeout: 15000,
    navigationTimeout: 45000,

    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'off'
  },

  projects: [
    {
      name: 'desktop',
      grep: /@desktop|@all/,

      use: {
        ...devices['Desktop Chrome'],
        viewport: {
          width: 1440,
          height: 900
        }
      }
    },

    {
      name: 'mobile',
      grep: /@mobile|@all/,

      use: {
        ...devices['Pixel 7']
      }
    }
  ]
});