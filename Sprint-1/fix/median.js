// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  if (Array.isArray(list)) {
    const filteredArray = list.filter(
      (item) => typeof item === "number" && !isNaN(item)
    );
    if (filteredArray.length !== 0) {
      const middleIndex = Math.floor(filteredArray.length / 2);
      const sortedArray = filteredArray.slice().sort((a, b) => a - b);

      if (sortedArray.length % 2 === 0) {
        return (sortedArray[middleIndex] + sortedArray[middleIndex - 1]) / 2;
      } else {
        return sortedArray[middleIndex];
      }
    } else {
      return null;
    }
  } else {
    return null;
  }
}

module.exports = calculateMedian;
