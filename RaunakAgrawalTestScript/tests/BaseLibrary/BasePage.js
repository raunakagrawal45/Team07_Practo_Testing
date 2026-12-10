class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigateTo(url, waitUntil = 'domcontentloaded') {
    return this.page.goto(url, { waitUntil });
  }

  async reloadPage(waitUntil = 'domcontentloaded') {
    await this.page.reload({ waitUntil });
  }

  async waitForVisible(locator, timeout) {
    await locator.waitFor({ state: 'visible', ...(timeout ? { timeout } : {}) });
  }

  async clickElement(locator, options = {}) {
    await locator.click(options);
  }

  async fillInput(locator, value) {
    await locator.fill(value);
  }

  async getInputValue(locator) {
    return (await locator.inputValue()).trim();
  }

  async getInnerText(locator) {
    return (await locator.innerText()).trim();
  }

  async isElementVisible(locator) {
    return locator.isVisible();
  }

  getCurrentUrl() {
    return this.page.url();
  }
}

module.exports = { BasePage };
