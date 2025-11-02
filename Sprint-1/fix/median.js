// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  if (!Array.isArray(list)) {
    return null;
  }
  const sorted = list
    .slice()
    .filter((x) => typeof x === "number" && !isNaN(x))
    .sort((a, b) => a - b);
  if (sorted.length === 0) return null;

  const middleIndex = Math.floor(sorted.length / 2);
  const median = sorted[middleIndex];

  let result;
  if (sorted.length % 2 === 0) {
    result = (sorted[middleIndex] + sorted[middleIndex - 1]) / 2;
  } else {
    result = median;
  }

  return result;
}

module.exports = calculateMedian;
