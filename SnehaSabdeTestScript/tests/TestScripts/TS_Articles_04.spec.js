const { test, expect } = require('@playwright/test');
const { HomePage } = require('../PageObjects/HomePage');
const { HealthFeedPage } = require('../PageObjects/HealthFeedPage');
const { HealthFeedActions } = require('../PageActions/HealthFeedActions');
const { loadArticleSearchData } = require('../CommonMethods/dataReader');

const testData = loadArticleSearchData();

test.describe('TS_Articles_04 - Health Articles Search (TDD)', () => {
  let homePage;
  let healthFeedPage;
  let healthFeedActions;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    healthFeedPage = new HealthFeedPage(page);
    healthFeedActions = new HealthFeedActions(homePage, healthFeedPage);
  });

  test('TC_Articles_03 - Navigate from Practo home and search topic "hair"', async () => {
    await healthFeedActions.openHealthFeedFromHome();
    await healthFeedActions.searchAndVerifyResults(testData.homeSearchTopic);
  });

  for (const topic of testData.staticTopics) {
    test(`TC_Articles_04 - Static search for "${topic}" displays relevant articles`, async () => {
      await healthFeedPage.openHealthFeed();
      await healthFeedActions.searchAndVerifyResults(topic);
    });
  }

  for (const entry of testData.dataDrivenKeywords) {
    test(`TC_Articles_04_04 - Data-driven search for "${entry.keyword}"`, async () => {
      await healthFeedPage.openHealthFeed();
      await healthFeedActions.searchAndVerifyResults(entry.keyword);
    });
  }

  for (const variant of testData.caseVariants) {
    test(`TC_Articles_04_05 - Case-insensitive handling for "${variant.input}"`, async () => {
      await healthFeedPage.openHealthFeed();
      await healthFeedActions.searchAndVerifyResults(variant.input);
    });
  }

  test('TC_Articles_04_06 - Open first article from "nutrition" search results', async () => {
    await healthFeedPage.openHealthFeed();
    await healthFeedActions.searchAndVerifyResults('nutrition');

    const { expectedTitle, actualHeading } = await healthFeedPage.openFirstSearchResult();
    expect(actualHeading.toLowerCase()).toBe(expectedTitle.toLowerCase());
  });

  test('TC_Articles_04_07 - Replace search keyword "diabetes" with "exercise"', async () => {
    await healthFeedPage.openHealthFeed();
    await healthFeedActions.replaceSearchAndVerify(
      testData.replacementFlow.initialTopic,
      testData.replacementFlow.replacementTopic
    );
  });

  test('TC_Articles_04_08 - Recover with valid search after unmatched query', async () => {
    await healthFeedPage.openHealthFeed();
    await healthFeedActions.recoverFromUnmatchedSearch(
      testData.recoveryFlow.unmatchedKeyword,
      testData.recoveryFlow.recoveryTopic
    );
  });

  test('TC_Articles_04_09 - Negative: unmatched keyword shows empty state', async () => {
    await healthFeedPage.openHealthFeed();
    await healthFeedActions.searchAndVerifyNoMatch(testData.negativeInputs.unmatchedKeyword);
  });

  test('TC_Articles_04_10a - Negative: empty search stays on HealthFeed page', async () => {
    await healthFeedPage.openHealthFeed();
    await healthFeedPage.searchTopic(testData.negativeInputs.emptyKeyword);
    expect(healthFeedPage.getCurrentUrl()).toBe(healthFeedPage.baseUrl);
  });

  test('TC_Articles_04_10b - Negative: whitespace-only search returns no matching articles (DF_Articles_16)', async ({}, testInfo) => {
    // Known defect DF_Articles_16: Practo routes spaces ("   ") to /healthfeed/---/search instead of blocking/trimming
    testInfo.annotations.push({
      type: 'Known Defect',
      description: 'DF_Articles_16: whitespace submits to /healthfeed/---/search',
    });

    await healthFeedPage.openHealthFeed();
    await healthFeedPage.searchTopic(testData.negativeInputs.whitespaceKeyword);

    const resultCount = await healthFeedPage.getResultCount();
    expect(resultCount).toBe(0);
    expect(await healthFeedPage.isEmptyStateDisplayed()).toBeTruthy();
  });
});
