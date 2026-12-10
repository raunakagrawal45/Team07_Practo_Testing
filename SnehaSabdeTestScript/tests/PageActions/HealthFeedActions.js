const { expect } = require('@playwright/test');
const { toSearchSlug, titlesContainTopic } = require('../CommonMethods/dataReader');

class HealthFeedActions {
  constructor(homePage, healthFeedPage) {
    this.homePage = homePage;
    this.healthFeedPage = healthFeedPage;
  }

  async openHealthFeedFromHome() {
    await this.homePage.openHome();
    await this.homePage.navigateToHealthArticles();
    await expect(this.healthFeedPage.searchInputById).toBeVisible();
  }

  async searchAndVerifyResults(keyword) {
    await this.healthFeedPage.searchTopic(keyword);

    const expectedSlug = toSearchSlug(keyword);
    expect(this.healthFeedPage.getCurrentUrl().toLowerCase()).toContain(
      `/healthfeed/${expectedSlug}/search`
    );

    const titles = await this.healthFeedPage.getResultTitles();
    const xpathCount = await this.healthFeedPage.getResultCount();

    expect(titles.length).toBeGreaterThan(0);
    expect(xpathCount).toBe(titles.length);
    expect(titlesContainTopic(titles, keyword)).toBeTruthy();

    return titles;
  }

  async searchAndVerifyNoMatch(unmatchedKeyword) {
    await this.healthFeedPage.searchTopic(unmatchedKeyword);
    const hasEmptyState = await this.healthFeedPage.isEmptyStateDisplayed();
    const resultCount = await this.healthFeedPage.getResultCount();

    expect(hasEmptyState).toBeTruthy();
    expect(resultCount).toBe(0);
  }

  async replaceSearchAndVerify(initialKeyword, replacementKeyword) {
    const initialTitles = await this.searchAndVerifyResults(initialKeyword);
    const updatedTitles = await this.searchAndVerifyResults(replacementKeyword);

    expect(updatedTitles).not.toEqual(initialTitles);
    return updatedTitles;
  }

  async recoverFromUnmatchedSearch(unmatchedKeyword, validKeyword) {
    await this.searchAndVerifyNoMatch(unmatchedKeyword);
    return await this.searchAndVerifyResults(validKeyword);
  }
}

module.exports = { HealthFeedActions };
