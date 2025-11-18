function sum(elements) {
  if (elements.length === 0) {
    return 0;
  } else {
    const filteredArray = elements.filter(
      (item) => typeof item === "number" && !isNaN(item)
    );
    if (filteredArray.length === 0) {
      return NaN;
    } else {
      return filteredArray.reduce((total, num) => total + num, 0);
    }
  }
}

module.exports = sum;
