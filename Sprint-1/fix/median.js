// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  // 1 check if input is valid non-empty array
  if (!Array.isArray(list) || list.length === 0) {
    return null;
  }

  // 2 filter to keep only numeric values
  const numbersOnly = list.filter((item) => typeof item === "number");

  // 3 return null if no numbers remain after filtering
  if (numbersOnly.length === 0) {
    return null;
  }

  // 4 create a copy and sort it numerically
  const sorted = [...numbersOnly].sort((a, b) => a - b);

  const len = sorted.length;
  const mid = Math.floor(len / 2);

  // 5 calculate median based on parity
  if (len % 2 !== 0) {
    return sorted[mid];
  } else {
    return (sorted[mid - 1] + sorted[mid]) / 2;
  }
}

module.exports = calculateMedian;
