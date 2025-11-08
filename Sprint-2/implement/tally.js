function tally(items) {
  if (!Array.isArray(items)) {
    throw new Error("Input must be an array");
  }
  let result = {};
  result = items.reduce((counts, item) => {
    counts[item] = (counts[item] || 0) + 1;
    return counts;
  }, {});
  return result;
}

module.exports = tally;
