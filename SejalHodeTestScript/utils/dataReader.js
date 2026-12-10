const fs = require('fs');
const path = require('path');

/**
 * Reads and parses a JSON test data file relative to the project root.
 * @param {string} relativePath - Path relative to project root (e.g., 'data/treatments.json')
 * @returns {object} Parsed JSON object
 */
function readJsonData(relativePath) {
  const fullPath = path.resolve(process.cwd(), relativePath);
  const raw = fs.readFileSync(fullPath, 'utf-8');
  return JSON.parse(raw);
}

/**
 * Reads and parses a CSV file into an array of row objects using the header row as keys.
 * Implemented without external dependencies so the project runs cleanly anywhere.
 * @param {string} relativePath - Path relative to project root (e.g., 'data/treatments.csv')
 * @returns {Array<Record<string, string>>} Array of objects representing each CSV row
 */
function readCsvData(relativePath) {
  const fullPath = path.resolve(process.cwd(), relativePath);
  const lines = fs
    .readFileSync(fullPath, 'utf-8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length < 2) {
    return [];
  }

  const headers = lines[0].split(',').map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const values = line.split(',').map((v) => v.trim());
    const record = {};
    headers.forEach((header, index) => {
      record[header] = values[index] ?? '';
    });
    return record;
  });
}

module.exports = {
  readJsonData,
  readCsvData,
};
