# Practo Health Articles Automation (`TS_Articles_04`)

Automated end-to-end test suite for **TS_Articles_04 (Health Articles Search & Unmatched-Keyword Recovery)** built with **Playwright**, **Cucumber (BDD)**, **Playwright Test (TDD)**, and **Page Object Model (POM)**.

## Project Structure

```text
SnehaSabdeTestScript/
├── features/
│   ├── articleSearch.feature               # Cucumber BDD scenarios (Scenario, Outline, DataTable)
│   ├── launchPracto.feature                # Smoke launch feature
│   ├── step_definitions/
│   │   ├── articleSearchSteps.js           # BDD step definitions for TS_Articles_04
│   │   └── launchPractoSteps.js
│   └── support/
│       └── hooks.js                        # Browser setup, teardown, failure screenshots
├── tests/
│   ├── BaseLibrary/
│   │   └── BasePage.js                     # Base page class
│   ├── CommonMethods/
│   │   └── dataReader.js                   # JSON test data loader and topic helpers
│   ├── PageActions/
│   │   └── HealthFeedActions.js            # Reusable search & recovery workflows
│   ├── PageObjects/
│   │   ├── HomePage.js                     # Practo homepage POM
│   │   └── HealthFeedPage.js               # HealthFeed POM (ID, Class, CSS, XPath, Role, Placeholder, Text)
│   ├── TestScripts/
│   │   └── TS_Articles_04.spec.js          # Playwright TDD test suite (all TS_Articles_04 test cases)
│   └── testData/
│       └── articleSearchData.json          # Parameterized JSON datasets
├── cucumber.js                             # Cucumber configuration & HTML report output
├── playwright.config.js                    # Playwright Test configuration
└── package.json
```

## Quick Start in VS Code

1. Open the `SnehaSabdeTestScript` folder in VS Code (`File > Open Folder...`).
2. Open the integrated terminal (`Ctrl + \``) and install dependencies:
   ```bash
   npm install
   npx playwright install chromium
   ```
3. Run the **Playwright TDD** suite:
   ```bash
   npm run test:tdd
   ```
4. Run the **Cucumber BDD** suite:
   ```bash
   npm run test:bdd
   ```
5. Run **both TDD and BDD** suites sequentially:
   ```bash
   npm test
   ```
6. View the Playwright HTML report:
   ```bash
   npm run test:report
   ```
   Cucumber generates an HTML report at `reports/cucumber-report.html`.

## Push to GitHub

From the repository root (`Team07_Practo_Testing`):

```bash
git status
git add SnehaSabdeTestScript/
git commit -m "Add TS_Articles_04 POM, Playwright TDD and Cucumber BDD automation"
git push origin snehasabde
```
