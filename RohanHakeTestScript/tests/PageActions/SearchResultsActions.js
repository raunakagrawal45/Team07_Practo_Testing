const { expect } = require('@playwright/test');
const { SearchResultsPage } = require('../PageObjects/SearchResultsPage');

class SearchResultsActions {
  constructor(page) {
    this.resultsPage = new SearchResultsPage(page);
  }

  async verifyResultsHeader(location, specialization) {
    const headerText = await this.resultsPage.resultsHeader.textContent();
    expect(headerText).toContain(location);
    expect(headerText).toContain(specialization);
  }

  async verifyExactHeader(expectedHeader) {
    const headerText = await this.resultsPage.resultsHeader.textContent();
    expect(headerText?.trim()).toContain(expectedHeader);
  }

  async verifyAtLeastOneDoctorCard() {
    const cardCount = await this.resultsPage.doctorCards.count();
    expect(cardCount).toBeGreaterThan(0);
  }

  async verifyDoctorCardDetails() {
    const primaryCard = this.resultsPage.doctorCards.first();
    await expect(
      primaryCard.locator(this.resultsPage.doctorNameSelector)
    ).toBeVisible();
    await expect(
      primaryCard.locator(this.resultsPage.doctorSpecializationSelector)
    ).toBeVisible();
    await expect(
      primaryCard.locator(this.resultsPage.doctorExperienceSelector)
    ).toBeVisible();
    await expect(
      primaryCard.locator(this.resultsPage.doctorLocationSelector)
    ).toBeVisible();
    await expect(
      primaryCard.locator(this.resultsPage.doctorFeeSelector)
    ).toBeVisible();
  }

  async verifyDoctorCardMatches(specialization, location) {
    const matchingCard = this.resultsPage.doctorCards
      .filter({ hasText: specialization })
      .filter({ hasText: location })
      .first();
    await expect(matchingCard).toBeVisible();
  }
}

module.exports = { SearchResultsActions };
