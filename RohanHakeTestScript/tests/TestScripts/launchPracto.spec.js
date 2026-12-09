const { test, expect } = require('@playwright/test');
const { HomePage } = require('../PageObjects/HomePage');
const { attachPractoMock } = require('../Fixtures/practoMock');

test.beforeEach(async ({ page }) => {
  await attachPractoMock(page);
});

test('@smoke Verify Practo homepage loads in the browser', async ({
  page,
}) => {
  const homePage = new HomePage(page);
  const navigationResponse = await homePage.navigateTo(homePage.practoUrl);

  expect(navigationResponse).not.toBeNull();
  expect(navigationResponse.ok()).toBeTruthy();
  expect(homePage.getCurrentUrl()).toContain('practo.com');
  await expect(page).toHaveTitle(/.+/);
});
