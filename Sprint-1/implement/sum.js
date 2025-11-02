function sum(elements) {
  if (!Array.isArray(elements)) return 0;

  return elements
    .filter((x) => typeof x === "number" && !isNaN(x)) // only numbers
    .reduce((num1, num2) => num1 + num2, 0);
}

module.exports = sum;
