const { expect } = require('@playwright/test');
const { LabTestsPage } = require('../PageObjects/LabTestsPage');
const { extractFirstNumber, buildCaseInsensitiveRegex } = require('../CommonMethods/CommonUtils');

class LabTestsActions {
  constructor(page) {
    this.labPage = new LabTestsPage(page);
  }

  async open() {
    await this.labPage.navigateTo(this.labPage.url);
    await this.labPage.waitForVisible(this.labPage.locationInput);
  }

  async openCitySelector() {
    if (await this.labPage.isElementVisible(this.labPage.citySearchInput)) {
      return;
    }

    const currentCity = await this.labPage.getInputValue(this.labPage.locationInput);
    const primaryTrigger = currentCity
      ? this.labPage.cityDropdownIcon
      : this.labPage.locationInput;

    try {
      await this.labPage.clickElement(primaryTrigger, { timeout: 5000 });
    } catch (error) {
      // Practo may auto-open the city selector modal during hydration, intercepting the trigger click.
      if (!(await this.labPage.isElementVisible(this.labPage.citySearchInput))) {
        const fallbackTrigger =
          primaryTrigger === this.labPage.cityDropdownIcon
            ? this.labPage.locationInput
            : this.labPage.cityDropdownIcon;
        await this.labPage.clickElement(fallbackTrigger, { timeout: 5000 }).catch((fallbackError) => {
          if (!error) throw fallbackError;
        });
        if (!(await this.labPage.isElementVisible(this.labPage.citySearchInput))) {
          throw error;
        }
      }
    }

    await this.labPage.waitForVisible(this.labPage.citySearchInput);
  }

  async selectCity(cityName) {
    await this.openCitySelector();
    await this.labPage.fillInput(this.labPage.citySearchInput, cityName);
    const cityOption = this.labPage.getCityOption(cityName).last();
    await this.labPage.waitForVisible(cityOption);
    await this.labPage.clickElement(cityOption);
    await expect(this.labPage.page).toHaveURL(
      buildCaseInsensitiveRegex(`city=${cityName.toLowerCase()}`)
    );
    await this.labPage.waitForVisible(this.labPage.addToCartButtons.first());
  }

  async typeUnsupportedCity(invalidCity) {
    await this.openCitySelector();
    await this.labPage.fillInput(this.labPage.citySearchInput, invalidCity);
  }

  async isCityOptionVisible(cityName) {
    return this.labPage.isElementVisible(this.labPage.getCityOption(cityName));
  }

  async getActiveCityName() {
    return this.labPage.getInputValue(this.labPage.locationInput);
  }

  async addFirstCatalogTestToCart() {
    const firstAddButton = this.labPage.addToCartButtons.first();
    await this.labPage.waitForVisible(firstAddButton);
    await this.labPage.clickElement(firstAddButton);

    try {
      await this.labPage.waitForVisible(this.labPage.removeButtons.first(), 5000);
    } catch {
      // Retry once if the first click happened before hydration attached the cart handler.
      if (await this.labPage.isElementVisible(firstAddButton)) {
        await this.labPage.clickElement(firstAddButton);
      }
      await this.labPage.waitForVisible(this.labPage.removeButtons.first());
    }
  }

  async getCartBadgeCount() {
    const cartText = await this.labPage.getInnerText(this.labPage.cartLink);
    return extractFirstNumber(cartText);
  }

  async reloadCatalog() {
    await this.labPage.reloadPage('load');
    await this.labPage.waitForVisible(this.labPage.locationInput);
    await this.labPage.waitForVisible(this.labPage.addToCartButtons.first());
    await expect(this.labPage.locationInput).not.toHaveValue('', { timeout: 15000 });
  }

  getFirstAddToCartButton() {
    return this.labPage.addToCartButtons.first();
  }
}

module.exports = { LabTestsActions };
