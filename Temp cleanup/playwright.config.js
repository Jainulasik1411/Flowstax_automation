const { defineConfig, devices } = require('@playwright/test');
const path = require('path');

module.exports = defineConfig({
  testDir: './',
  timeout: 600000, // 10 minutes for test to complete
  expect: {
    timeout: 10000
  },
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: 'html',
  use: {
    headless: false,
    slowMo: 500, // Slow down actions by 500ms for better visibility
    actionTimeout: 15000,
    navigationTimeout: 30000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    // Use a persistent browser profile to avoid creating temp-profile folders
    launchOptions: {
      slowMo: 500,
      // Specify a fixed user data directory instead of creating temp profiles
      args: [
        `--user-data-dir=${path.join(__dirname, 'playwright-browser-profile')}`,
        '--no-first-run',
        '--no-default-browser-check',
      ],
    },
  },
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 720 },
      },
    },
  ],
});
