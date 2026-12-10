const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { loadArticleSearchData } = require('../../tests/CommonMethods/dataReader');

Given('the user is on the Practo HealthFeed page', async function () {
  await this.healthFeedPage.openHealthFeed();
});

Given('the user opens Health Articles from the Practo homepage', async function () {
  await this.healthFeedActions.openHealthFeedFromHome();
});

When('the user searches for article topic {string}', async function (keyword) {
  this.lastSearchedKeyword = keyword;
  this.lastResultTitles = await this.healthFeedActions.searchAndVerifyResults(keyword);
});

Then('relevant health articles for {string} should be displayed', async function (keyword) {
  expect(this.lastResultTitles.length).toBeGreaterThan(0);
  expect(this.lastSearchedKeyword).toBe(keyword);
});

When(
  'the user searches and verifies each topic from the DataTable:',
  async function (dataTable) {
    this.dataTableResults = [];
    const rows = dataTable.hashes();
    for (const row of rows) {
      const titles = await this.healthFeedActions.searchAndVerifyResults(row.keyword);
      this.dataTableResults.push({ keyword: row.keyword, count: titles.length });
    }
  }
);

Then('all DataTable topic searches should return relevant articles', async function () {
  expect(this.dataTableResults.length).toBeGreaterThan(0);
  for (const entry of this.dataTableResults) {
    expect(entry.count).toBeGreaterThan(0);
  }
});

When('the user executes the data-driven article search from JSON', async function () {
  const { dataDrivenKeywords } = loadArticleSearchData();
  this.jsonSearchResults = [];
  for (const entry of dataDrivenKeywords) {
    const titles = await this.healthFeedActions.searchAndVerifyResults(entry.keyword);
    this.jsonSearchResults.push({ keyword: entry.keyword, count: titles.length });
  }
});

Then('every JSON keyword should return relevant articles', async function () {
  expect(this.jsonSearchResults.length).toBeGreaterThan(0);
  for (const entry of this.jsonSearchResults) {
    expect(entry.count).toBeGreaterThan(0);
  }
});

When('the user opens the first article from the search results', async function () {
  this.openedArticle = await this.healthFeedPage.openFirstSearchResult();
});

Then('the opened article heading should match the selected card title', async function () {
  expect(this.openedArticle.actualHeading.toLowerCase()).toBe(
    this.openedArticle.expectedTitle.toLowerCase()
  );
});

When(
  'the user replaces search topic {string} with {string}',
  async function (initialTopic, replacementTopic) {
    this.replacementTitles = await this.healthFeedActions.replaceSearchAndVerify(
      initialTopic,
      replacementTopic
    );
  }
);

Then(
  'the results should reflect {string} without stale {string} results',
  async function (replacementTopic, _initialTopic) {
    expect(this.healthFeedPage.getCurrentUrl().toLowerCase()).toContain(
      `/healthfeed/${replacementTopic}/search`
    );
    expect(this.replacementTitles.length).toBeGreaterThan(0);
  }
);

When('the user searches for unmatched keyword {string}', async function (unmatchedKeyword) {
  await this.healthFeedActions.searchAndVerifyNoMatch(unmatchedKeyword);
});

Then('the no-match empty state should be displayed', async function () {
  const visible = await this.healthFeedPage.isEmptyStateDisplayed();
  expect(visible).toBeTruthy();
});

When('the user submits an empty search keyword', async function () {
  await this.healthFeedPage.searchTopic('');
});

Then('the user should remain on the HealthFeed page', async function () {
  expect(this.healthFeedPage.getCurrentUrl()).toBe(this.healthFeedPage.baseUrl);
});

When('the user submits a whitespace-only search keyword {string}', async function (spaces) {
  await this.healthFeedPage.searchTopic(spaces);
});

Then('no matching articles should be displayed', async function () {
  // Known defect DF_Articles_16: whitespace navigates to /healthfeed/---/search with an empty state
  const resultCount = await this.healthFeedPage.getResultCount();
  expect(resultCount).toBe(0);
});
