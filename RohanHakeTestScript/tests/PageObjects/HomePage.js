const { BasePage } = require('../BaseLibrary/BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.practoUrl = 'https://www.practo.com/';
    this.findDoctorsLink = page.getByRole('link', { name: 'Find Doctors' }).first();
  }
}

module.exports = { HomePage };
