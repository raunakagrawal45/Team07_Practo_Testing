# Practo Surgeries Automation — `TS_Surgery_04`

A beginner-friendly **Playwright + Cucumber + Page Object Model (POM)** automation framework covering **both BDD (Cucumber)** and **TDD (Playwright Test)** for Practo Surgeries (`https://www.practo.com/care`) — scenario **`TS_Surgery_04`**.

---

## Project Structure

```text
practo-surgery-automation/
├── data/
│   ├── treatments.csv               # CSV dataset for TC_Surgery_02 (Data-Driven)
│   └── treatments.json              # JSON dataset for TC_Surgery_04_04 & negative data
├── features/
│   └── TS_Surgery_04.feature        # Cucumber BDD (Scenario, Scenario Outline, DataTable)
├── pages/
│   └── SurgeriesPage.js             # Page Object Model (ID, CSS, XPath, Role, Text, Placeholder, Attribute)
├── step-definitions/
│   └── surgerySteps.js              # Cucumber step definitions mapped to SurgeriesPage
├── support/
│   └── hooks.js                     # Browser setup/teardown & failure screenshots
├── testcases/
│   └── TS_Surgery_04.spec.js        # Playwright TDD tests (Static, Positive, Negative, JSON & CSV Data-Driven)
├── utils/
│   └── dataReader.js                # JSON & CSV file readers
├── cucumber.js                      # Cucumber runner & HTML/JSON report config
├── playwright.config.js             # Playwright Test config & HTML report config
└── package.json                     # Ready-to-run npm scripts
```

---

## Test Coverage (`TS_Surgery_04`)

| Test Case ID | Type | Description |
|---|---|---|
| `TC_Surgery_04_01` | Positive / Static | Open **Piles** treatment modal & verify fields |
| `TC_Surgery_04_02` | Positive / Static | Open **Varicose Veins** treatment modal |
| `TC_Surgery_04_03` / `_05` | Positive / Static | Open **Hernia** treatment & consultation form |
| `TC_Surgery_04_04` | Positive / Data-Driven (JSON & Scenario Outline) | Navigate **Lasik, Cataract, Kidney Stone, Gallstone** |
| `TC_Surgery_02` | Positive / Data-Driven (CSV & DataTable) | Fill treatment form up to submission boundary (outbound OTP/lead calls safely intercepted) |
| `TC_Surgery_04_07` | Positive / State Isolation | Switch **Piles → Hernia** without stale content |
| `TC_Surgery_03` / `_08` | Positive / Support Link | Verify **Chat with Us** points to official `wa.me` WhatsApp URL |
| `TC_Surgery_04_09` | Negative | Verify mandatory validation errors on empty submit |
| `TC_Surgery_04_10` | Negative / Parameterized | Verify short phone (`12345`) shows `Invalid Phone Number` |

---

## Quick Start in VS Code

1. **Unzip** the folder and open `practo-surgery-automation` in **VS Code** (`File → Open Folder...`).
2. Open the **VS Code Terminal** (`Ctrl + ~`).
3. Install dependencies (already included if `node_modules` is present, otherwise run):
   ```bash
   npm install
   npx playwright install chromium
   ```
4. **Run Playwright TDD Tests**:
   ```bash
   npm run test:tdd
   ```
5. **Run Cucumber BDD Tests**:
   ```bash
   npm run test:bdd
   ```
6. **Run Both TDD + BDD**:
   ```bash
   npm run test:all
   ```
7. **View Reports**:
   - Playwright HTML Report: `npm run report:tdd`
   - Cucumber HTML Report: open `reports/cucumber-report.html` in your browser.

> **Note:** Tests run in **headed browser mode** (`headless: false`) by default because `practo.com/care` serves a bot challenge to headless Chromium.

---

## Upload to Your GitHub Branch

Run these commands inside the project folder in VS Code Terminal:

```bash
git init
git checkout -b feature/ts-surgery-04-automation
git add .
git commit -m "Add TS_Surgery_04 Playwright Cucumber POM (BDD & TDD) automation"
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin feature/ts-surgery-04-automation
```
