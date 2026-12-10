const { Before, After, Status, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const { HomePage } = require('../../tests/PageObjects/HomePage');
const { HealthFeedPage } = require('../../tests/PageObjects/HealthFeedPage');
const { HealthFeedActions } = require('../../tests/PageActions/HealthFeedActions');

setDefaultTimeout(45 * 1000);

Before(async function () {
  // Practo blocks Playwright's headless shell with a verify-url interstitial; headed Chromium runs reliably
  const headless = process.env.HEADLESS === 'true';
  this.browser = await chromium.launch({ headless });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();

  this.homePage = new HomePage(this.page);
  this.healthFeedPage = new HealthFeedPage(this.page);
  this.healthFeedActions = new HealthFeedActions(this.homePage, this.healthFeedPage);
});

After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    await this.attach(screenshot, 'image/png');
  }
  await this.browser?.close();
});
