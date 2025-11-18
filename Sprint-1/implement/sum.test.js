/* Sum the numbers in an array

In this kata, you will need to implement a function that sums the numerical elements of an array

E.g. sum([10, 20, 30]), target output: 60
E.g. sum(['hey', 10, 'hi', 60, 10]), target output: 80 (ignore any non-numerical elements)
*/

const sum = require("./sum.js");

// Acceptance Criteria:

// Given an empty array
// When passed to the sum function
// Then it should return 0
test("given an empty array, returns 0", () => {
  const array = [];
  const currentOutput = sum(array);
  const targetOutput = 0;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array with just one number
// When passed to the sum function
// Then it should return that number

test("given an array with just one number, then it should return the same number", () => {
  const array = [10];
  const currentOutput = sum(array);
  const targetOutput = 10;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array containing negative numbers
// When passed to the sum function
// Then it should still return the correct total sum

test("given an array containing negative numbers, then it should return the correct total sum ", () => {
  const array = [-10, -5 - 8 - 1 - 5];
  const currentOutput = sum(array);
  const targetOutput = -29;

  expect(currentOutput).toEqual(targetOutput);
});
// Given an array with decimal/float numbers
// When passed to the sum function
// Then it should return the correct total sum

test("given an array with decimal/float numbers, then it should return the correct total sum", () => {
  const array = [10.7, 5.97, 6.8, 1.1];
  const currentOutput = sum(array);
  const targetOutput = 24.57;

  expect(currentOutput).toEqual(targetOutput);
});
// Given an array containing non-number values
// When passed to the sum function
// Then it should ignore the non-numerical values and return the sum of the numerical elements
test("given an array containing non-number values , then it should ignore the non-numerical values and return the sum of the numerical elements", () => {
  const array = ["heart", 10, "star", 30, 60, 25, "diamond"];
  const currentOutput = sum(array);
  const targetOutput = 125;

  expect(currentOutput).toEqual(targetOutput);
});
// Given an array with only non-number values
// When passed to the sum function
// Then it should return the least surprising value given how it behaves for all other inputs

test("given an array with only non-number values , then it should ignore the non-numerical values and return return the least surprising value given how it behaves for all other inputs", () => {
  const array = ["heart", "star", "diamond", undefined, NaN];
  const currentOutput = sum(array);
  const targetOutput = NaN;

  expect(currentOutput).toEqual(targetOutput);
});
