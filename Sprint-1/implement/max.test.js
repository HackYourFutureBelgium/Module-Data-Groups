/* Find the maximum element of an array of numbers

In this kata, you will need to implement a function that find the largest numerical element of an array.

E.g. max([30, 50, 10, 40]), target output: 50
E.g. max(['hey', 10, 'hi', 60, 10]), target output: 60 (sum ignores any non-numerical elements)

You should implement this function in max.js, and add tests for it in this file.

We have set things up already so that this file can see your function from the other file.
*/

const findMax = require("./max.js");

// Given an empty array
// When passed to the max function
// Then it should return -Infinity
// Delete this test.todo and replace it with a test.
test("given an empty array, returns -Infinity", () => {
  expect(findMax([])).toBe(-Infinity);
});
// Given an array with one number
// When passed to the max function
// Then it should return that number
test("array with one number returns that number", () => {
  expect(findMax([75])).toBe(75);
});
// Given an array with both positive and negative numbers
// When passed to the max function
// Then it should return the largest number overall
test("array with positive and negative numbers returns largest", () => {
  expect(findMax([-11, 4, 25, -2])).toBe(25);
});
// Given an array with just negative numbers
// When passed to the max function
// Then it should return the closest one to zero
test("array with only negative numbers returns closest to zero", () => {
  expect(findMax([-9, -4, -12])).toBe(-4);
});
// Given an array with decimal numbers
// When passed to the max function
// Then it should return the largest decimal number
test("array with decimals returns the largest decimal", () => {
  expect(findMax([2.1, 9.3, 4.8])).toBe(9.3);
});

// Given an array with non-number values
// When passed to the max function
// Then it should return the max and ignore non-numeric values
test("array with numbers and non-numbers ignores non-numeric values", () => {
  expect(findMax(["az", 11, "b", 62, 24])).toBe(62);
});
// Given an array with only non-number values
// When passed to the max function
// Then it should return the least surprising value given how it behaves for all other inputs
test("array with only non-numbers returns -Infinity", () => {
  expect(findMax(["apple", "banana"])).toBe(-Infinity);
});
