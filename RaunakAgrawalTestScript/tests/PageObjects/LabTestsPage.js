const { BasePage } = require('../BaseLibrary/BasePage');

const LAB_TESTS_URL = 'https://www.practo.com/tests';

class LabTestsPage extends BasePage {
  constructor(page) {
    super(page);
    this.url = LAB_TESTS_URL;
    this.locationInput = page.locator('#locationInput');
    this.cityDropdownIcon = page.locator('.c-search__dropdown-icon');
    this.citySearchInput = page.getByPlaceholder('Search for city');
    this.addToCartButtons = page.getByText('ADD TO CART', { exact: true });
    this.removeButtons = page.getByText('REMOVE', { exact: true });
    this.popularPackagesHeading = page.getByText('Popular Health Checkup Packages', {
      exact: false,
    });
    this.cartLink = page.locator('[class*="cart"]').filter({ hasText: /Cart/i }).first();
  }

  getCityOption(cityName) {
    return this.page.getByText(cityName, { exact: true });
  }
}

module.exports = { LabTestsPage };
