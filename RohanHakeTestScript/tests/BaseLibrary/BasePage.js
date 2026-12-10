class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigateTo(targetUrl) {
    return this.page.goto(targetUrl, { waitUntil: 'domcontentloaded' });
  }

  async waitForNetworkIdle() {
    await this.page.waitForLoadState('networkidle');
  }

  getCurrentUrl() {
    return this.page.url();
  }
}

module.exports = { BasePage };
