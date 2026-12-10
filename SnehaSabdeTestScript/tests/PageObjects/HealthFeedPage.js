const { expect } = require('@playwright/test');
const { BasePage } = require('../BaseLibrary/BasePage');
const { toSearchSlug } = require('../CommonMethods/dataReader');

class HealthFeedPage extends BasePage {
  constructor(page) {
    super(page);
    this.baseUrl = 'https://www.practo.com/healthfeed';

    // ID locator: primary desktop search bar
    this.searchInputById = page.locator('#searchBar');
    // Built-in placeholder locator
    this.searchInputByPlaceholder = page.getByPlaceholder('Search');
    // Class selectors for result cards and empty-state container
    this.articleCardsByClass = page.locator('.horizontal-post-card');
    this.emptyResultBoxByClass = page.locator('.no-search-result');
    // CSS tag + class selector for article titles
    this.articleTitleCss = page.locator('h2.horizontal-card-title');
    // XPath locator for article titles inside result cards
    this.articleTitleXpath = page.locator('xpath=//div[contains(@class,"horizontal-card-details")]//h2');
    // Built-in role locator for opened article heading
    this.articleHeadingByRole = page.getByRole('heading', { level: 1 });
    // Built-in text locator; Practo uses a curly apostrophe (\u2019) in "couldn’t"
    this.emptyStateByText = page.getByText(/couldn[\u2019']?t find anything for you/i);
  }

  async openHealthFeed() {
    await this.openUrl(this.baseUrl, 'load');
    await expect(this.searchInputById).toBeVisible();
    await expect(this.searchInputByPlaceholder).toBeVisible();
  }

  async searchTopic(keyword) {
    await this.searchInputById.click();
    await this.searchInputById.fill(keyword);

    if (keyword.length > 0) {
      // Confirm React has hydrated and bound the search input before submitting
      const clearIcon = this.page.locator('.close-icon-wrapper');
      const hydrated = await clearIcon.isVisible().catch(() => false);
      if (!hydrated) {
        await clearIcon.waitFor({ state: 'visible', timeout: 5000 }).catch(async () => {
          await this.searchInputById.fill('');
          await this.searchInputById.pressSequentially(keyword, { delay: 30 });
        });
      }
    }

    if (keyword.trim().length > 0) {
      const expectedSlug = toSearchSlug(keyword).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const targetUrlPattern = new RegExp(`/healthfeed/${expectedSlug}/search`, 'i');

      await this.searchInputById.press('Enter');
      try {
        await this.page.waitForURL(targetUrlPattern, { timeout: 10000, waitUntil: 'load' });
      } catch {
        // Fallback to clicking the search icon if Enter fired during hydration
        await this.page.locator('.search-button').click();
        await this.page.waitForURL(targetUrlPattern, { timeout: 25000, waitUntil: 'load' });
      }
      return;
    }

    if (keyword.length > 0) {
      // Whitespace-only submit triggers /healthfeed/---/search (DF_Articles_16)
      await this.searchInputById.press('Enter');
      await this.page
        .waitForURL(/\/healthfeed\/---\/search/, { timeout: 5000, waitUntil: 'load' })
        .catch(() => {});
      return;
    }

    await this.searchInputById.press('Enter');
    await this.page.waitForTimeout(500);
  }

  async getResultTitles() {
    await expect(this.articleTitleCss.first()).toBeVisible();
    const rawTitles = await this.articleTitleCss.allInnerTexts();
    return rawTitles.map((title) => title.trim()).filter(Boolean);
  }

  async getResultCount() {
    return await this.articleTitleXpath.count();
  }

  async openFirstSearchResult() {
    const firstTitle = this.articleTitleCss.first();
    await expect(firstTitle).toBeVisible();
    const expectedTitle = (await firstTitle.innerText()).trim();

    await firstTitle.click();
    await this.page.waitForURL(/\/healthfeed\/.+\/post/, { waitUntil: 'domcontentloaded' });
    await expect(this.articleHeadingByRole.first()).toBeVisible();

    const actualHeading = (await this.articleHeadingByRole.first().innerText()).trim();
    return { expectedTitle, actualHeading };
  }

  async isEmptyStateDisplayed() {
    await expect(this.emptyStateByText).toBeVisible();
    await expect(this.emptyResultBoxByClass).toBeVisible();
    return true;
  }
}

module.exports = { HealthFeedPage };
