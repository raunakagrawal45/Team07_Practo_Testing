const { Before, After, setDefaultTimeout, Status } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const { SurgeriesPage } = require('../pages/SurgeriesPage');

// Allow generous timeout for live web page navigation
setDefaultTimeout(45 * 1000);

/**
 * Launches a fresh Playwright browser context before each Cucumber scenario
 * and initializes Page Object instances on the Cucumber World (`this`).
 */
Before(async function () {
  this.browser = await chromium.launch({
    headless: process.env.HEADLESS === 'true',
  });
  this.context = await this.browser.newContext({
    viewport: { width: 1366, height: 768 },
  });
  this.page = await this.context.newPage();
  this.surgeriesPage = new SurgeriesPage(this.page);

  // Block outbound lead/OTP requests by default so tests stay safe and non-intrusive
  await this.surgeriesPage.blockOutboundLeadSubmission();
});

/**
 * Captures a failure screenshot for the Cucumber HTML report and closes browser resources.
 */
After(async function (scenario) {
  if (scenario.result && scenario.result.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({ fullPage: false });
    this.attach(screenshot, 'image/png');
  }
  if (this.context) await this.context.close();
  if (this.browser) await this.browser.close();
});
