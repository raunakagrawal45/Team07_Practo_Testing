const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { HomePage } = require('../../tests/PageObjects/HomePage');

When('I navigate to {string}', async function (targetUrl) {
  const homePage = new HomePage(this.page);
  this.navigationResponse = await homePage.navigateTo(targetUrl);
});

Then(
  'the browser should hit {string} with a successful response',
  async function (expectedHost) {
    expect(this.navigationResponse).not.toBeNull();
    expect(this.navigationResponse.ok()).toBeTruthy();
    expect(this.page.url()).toContain(expectedHost);
    await expect(this.page).toHaveTitle(/.+/);
  }
);
