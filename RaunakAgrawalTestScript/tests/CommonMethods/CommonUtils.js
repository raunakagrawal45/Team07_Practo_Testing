function extractFirstNumber(text) {
  const match = String(text || '').match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function normalizeText(text) {
  return String(text || '').trim().toLowerCase();
}

function buildCaseInsensitiveRegex(pattern) {
  return new RegExp(pattern, 'i');
}

module.exports = {
  extractFirstNumber,
  normalizeText,
  buildCaseInsensitiveRegex,
};
