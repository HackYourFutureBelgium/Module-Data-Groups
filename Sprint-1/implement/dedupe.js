function dedupe(elements) {
  if (!Array.isArray(elements)) return [];

  return elements.filter((item, index) => elements.indexOf(item) === index);
}

module.exports = dedupe;
