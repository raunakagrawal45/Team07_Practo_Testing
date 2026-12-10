const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { LabTestsActions } = require('../../tests/PageActions/LabTestsActions');
const { normalizeText } = require('../../tests/CommonMethods/CommonUtils');

Given('I open the Practo Lab Tests page as a guest', async function () {
  this.labActions = new LabTestsActions(this.page);
  await this.labActions.open();
});

When('I select {string} from the lab city selector', async function (cityName) {
  await this.labActions.selectCity(cityName);
});

Then('{string} should be active and its lab catalog should load', async function (cityName) {
  const activeCity = await this.labActions.getActiveCityName();
  expect(normalizeText(activeCity)).toBe(normalizeText(cityName));
  await expect(this.labActions.getFirstAddToCartButton()).toBeVisible();
});

Given('I add the first available lab test to the guest cart', async function () {
  await this.labActions.addFirstCatalogTestToCart();
});

Then('the guest cart count should be {int}', async function (expectedCount) {
  await expect
    .poll(async () => this.labActions.getCartBadgeCount(), { timeout: 10000 })
    .toBe(expectedCount);
});

When('I refresh the Lab Tests page', async function () {
  await this.labActions.reloadCatalog();
});

When('I search for unsupported city {string} in the city selector', async function (invalidCity) {
  await this.labActions.typeUnsupportedCity(invalidCity);
});

Then(
  '{string} should not be selectable as a supported city',
  async function (invalidCity) {
    const optionVisible = await this.labActions.isCityOptionVisible(invalidCity);
    expect(optionVisible).toBe(false);
    expect(normalizeText(this.page.url())).not.toContain(normalizeText(invalidCity));
  }
);
