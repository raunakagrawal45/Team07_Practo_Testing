/**
 * Cucumber.js configuration for BDD execution (features/ + step-definitions/).
 */
module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    require: [
      'support/hooks.js',
      'step-definitions/**/*.js',
    ],
    format: [
      'progress-bar',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
    ],
    publishQuiet: true,
  },
};
