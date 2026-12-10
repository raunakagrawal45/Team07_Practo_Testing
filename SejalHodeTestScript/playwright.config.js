// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Playwright configuration for TDD test execution (testcases/).
 * Configured for Practo Surgeries (/care) end-to-end automation.
 */
module.exports = defineConfig({
  testDir: './testcases',
  timeout: 45 * 1000,
  expect: {
    timeout: 10 * 1000,
  },
  fullyParallel: false,
  retries: 1,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/playwright-report', open: 'never' }],
  ],
  use: {
    baseURL: 'https://www.practo.com',
    headless: process.env.HEADLESS === 'true',
    viewport: { width: 1366, height: 768 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    actionTimeout: 15 * 1000,
    navigationTimeout: 30 * 1000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
