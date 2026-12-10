const { expect } = require('@playwright/test');
const { BasePage } = require('../BaseLibrary/BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.homeUrl = 'https://www.practo.com/';
    // Role locator for the "See all articles" button in the homepage Health Articles section
    this.seeAllArticlesBtn = page.getByRole('button', { name: 'See all articles' });
    // CSS attribute selector retained as fallback reference for footer navigation
    this.footerHealthArticlesLink = page.locator('a.c-footer__item[href="/healthfeed"]');
  }

  async openHome() {
    await this.openUrl(this.homeUrl, 'load');
    await this.seeAllArticlesBtn.scrollIntoViewIfNeeded();
    await expect(this.seeAllArticlesBtn).toBeVisible();
  }

  async navigateToHealthArticles() {
    await this.seeAllArticlesBtn.click();
    await this.page.waitForURL(/\/healthfeed/, { waitUntil: 'load' });
  }
}

module.exports = { HomePage };
