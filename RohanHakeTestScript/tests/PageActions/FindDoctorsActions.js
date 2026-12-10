const { HomePage } = require('../PageObjects/HomePage');
const { FindDoctorsPage } = require('../PageObjects/FindDoctorsPage');
const { clickAndCaptureDialog } = require('../CommonMethods/BrowserActions');

class FindDoctorsActions {
  constructor(page) {
    this.page = page;
    this.homePage = new HomePage(page);
    this.findDoctorsPage = new FindDoctorsPage(page);
  }

  async openFindDoctors() {
    if (this.homePage.getCurrentUrl().endsWith('/doctors')) return;

    if (!this.homePage.getCurrentUrl().includes('practo.com')) {
      await this.homePage.navigateTo(this.homePage.practoUrl);
    }
    await this.homePage.findDoctorsLink.click();
    await this.findDoctorsPage.locationInput.waitFor({ state: 'visible' });
  }

  async clearAndEnterLocation(location) {
    const { locationInput, locationSuggestionTitles } = this.findDoctorsPage;
    await locationInput.click();
    await locationInput.fill('');
    await locationInput.pressSequentially(location, { delay: 40 });
    await locationSuggestionTitles.first().waitFor({ timeout: 4000 }).catch(() => {});
  }

  async selectLocationFromSuggestions(location) {
    const matchingLocation = this.findDoctorsPage
      .getLocationOption(location)
      .first();
    await matchingLocation.click();
  }

  async selectLocation(location) {
    await this.clearAndEnterLocation(location);
    await this.selectLocationFromSuggestions(location);
  }

  async enterSpecialization(specialization) {
    const { specializationInput, specializationSuggestionTitles } =
      this.findDoctorsPage;
    await specializationInput.click();
    await specializationInput.fill('');
    await specializationInput.pressSequentially(specialization, { delay: 40 });
    await specializationSuggestionTitles.first().waitFor({ timeout: 4000 }).catch(() => {});
  }

  async selectSpecializationFromSuggestions(specialization) {
    await this.findDoctorsPage
      .getSpecializationOption(specialization)
      .first()
      .click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async searchSpecialization(specialization) {
    await this.enterSpecialization(specialization);
    await this.selectSpecializationFromSuggestions(specialization);
  }

  async clearSpecialization() {
    await this.findDoctorsPage.specializationInput.fill('');
  }

  async clickSearchCapturingDialog() {
    return clickAndCaptureDialog(this.page, this.findDoctorsPage.searchButton);
  }

  async getLocationSuggestions() {
    return this.findDoctorsPage.locationSuggestionTitles.allTextContents();
  }

  async isNoCityMatchVisible(cityQuery) {
    const suggestions = await this.getLocationSuggestions();
    const hasExactMatch = suggestions.some(
      (city) => city.trim().toLowerCase() === cityQuery.trim().toLowerCase()
    );
    if (!hasExactMatch) return true;

    return this.findDoctorsPage.noCityMatchBanner.first().isVisible();
  }

  async isValidationErrorVisible() {
    return this.findDoctorsPage.validationError.first().isVisible();
  }
}

module.exports = { FindDoctorsActions };
