class BasePage {
  constructor(page) {
    this.page = page;
  }

  async openUrl(url, waitUntil = 'load') {
    await this.page.goto(url, { waitUntil });
  }

  getCurrentUrl() {
    return this.page.url();
  }
}

module.exports = { BasePage };
