const { Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const { attachPractoMock } = require('../../tests/Fixtures/practoMock');

setDefaultTimeout(30 * 1000);

Before(async function () {
  const headless = process.env.HEADLESS !== 'false';
  this.browser = await chromium.launch({ headless });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
  await attachPractoMock(this.page);
});

After(async function () {
  await this.browser?.close();
});
