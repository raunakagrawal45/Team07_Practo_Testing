const fs = require('fs');
const path = require('path');

const DATA_FILE_PATH = path.resolve(__dirname, '../testData/articleSearchData.json');

function loadArticleSearchData() {
  const rawJson = fs.readFileSync(DATA_FILE_PATH, 'utf-8');
  return JSON.parse(rawJson);
}

function toSearchSlug(keyword) {
  return keyword.trim().toLowerCase().replace(/\s+/g, '-');
}

function titlesContainTopic(titles, keyword) {
  const normalizedTokens = keyword
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter((token) => token.length > 2);

  if (!normalizedTokens.length) return titles.length > 0;

  return titles.some((title) => {
    const lowerTitle = title.toLowerCase();
    return normalizedTokens.some((token) => lowerTitle.includes(token));
  });
}

module.exports = {
  loadArticleSearchData,
  toSearchSlug,
  titlesContainTopic,
};
