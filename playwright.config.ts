import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  
  retries: 2,
  
  reporter: [["html", {
    open: "always"
  }]],
  
  use: {
    headless: false,
    viewport: null,
    screenshot: 'on',
    video: 'on'
  },
  
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

});
