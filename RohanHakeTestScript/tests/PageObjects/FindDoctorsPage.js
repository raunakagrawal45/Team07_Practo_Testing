const { BasePage } = require('../BaseLibrary/BasePage');

class FindDoctorsPage extends BasePage {
  constructor(page) {
    super(page);
    this.locationInput = page.locator('input[data-qa-id="omni-searchbox-locality"]');
    this.locationSuggestions = page.locator(
      '.c-omni__wrapper--locality .c-omni-suggestion-item'
    );
    this.locationSuggestionTitles = page.locator(
      '.c-omni__wrapper--locality [data-qa-id="omni-suggestion-main"]'
    );
    this.specializationInput = page.locator(
      'input[data-qa-id="omni-searchbox-keyword"]'
    );
    this.specializationSuggestions = page.locator(
      '.c-omni__wrapper--keyword .c-omni-suggestion-item'
    );
    this.specializationSuggestionTitles = page.locator(
      '.c-omni__wrapper--keyword [data-qa-id="omni-suggestion-main"]'
    );
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.noCityMatchBanner = page.locator('[class*="no-results"], [class*="empty"]');
    this.validationError = page.locator('[class*="error"], [role="alert"]');
  }

  getLocationOption(location) {
    return this.locationSuggestions.filter({
      has: this.page.locator('[data-qa-id="omni-suggestion-main"]', {
        hasText: new RegExp(`^${location}$`, 'i'),
      }),
    });
  }

  getSpecializationOption(specialization) {
    return this.specializationSuggestions.filter({
      has: this.page.locator('[data-qa-id="omni-suggestion-main"]', {
        hasText: new RegExp(`^${specialization}$`, 'i'),
      }),
    });
  }
}

module.exports = { FindDoctorsPage };
