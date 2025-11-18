function findMax(elements) {
  if (elements.length === 0) {
    return -Infinity;
  } else {
    const filteredArray = elements.filter(
      (item) => typeof item === "number" && !isNaN(item)
    );
    if (filteredArray.length === 0) {
      return NaN;
    } else {
      return Math.max(...filteredArray);
    }
  }
}

module.exports = findMax;
