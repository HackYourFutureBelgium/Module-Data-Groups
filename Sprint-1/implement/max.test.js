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
  const array = [];
  const currentOutput = findMax(array);
  const targetOutput = -Infinity;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array with one number
// When passed to the max function
// Then it should return that number

test("given an array with one number,it should return the same number", () => {
  const array = [5];
  const currentOutput = findMax(array);
  const targetOutput = 5;

  expect(currentOutput).toEqual(targetOutput);
});
// Given an array with both positive and negative numbers
// When passed to the max function
// Then it should return the largest number overall

test("given an array with both and positive and negative numbers,it should return the largest number", () => {
  const array = [5, 7, 8, -1, 5, -3, -5, 2];
  const currentOutput = findMax(array);
  const targetOutput = 8;

  expect(currentOutput).toEqual(targetOutput);
});
// Given an array with just negative numbers
// When passed to the max function
// Then it should return the closest one to zero

test("given an array with negative number,it should return the closest one to zero", () => {
  const array = [-1, -2, -8, -4, -1];
  const currentOutput = findMax(array);
  const targetOutput = -1;

  expect(currentOutput).toEqual(targetOutput);
});
// Given an array with decimal numbers
// When passed to the max function
// Then it should return the largest decimal number

test("given an array with decimal numbers,it should return largest decimal number", () => {
  const array = [5.8, 9.7, 6.7, 4.2];
  const currentOutput = findMax(array);
  const targetOutput = 9.7;

  expect(currentOutput).toEqual(targetOutput);
});
// Given an array with non-number values
// When passed to the max function
// Then it should return the max and ignore non-numeric values

test("given an array with non-number values,it should return the max and ignore non-numeric values", () => {
  const array = ["apple", "grapes", "orange", "5", null, undefined, 20, 6];
  const currentOutput = findMax(array);
  const targetOutput = 20;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array with only non-number values
// When passed to the max function
// Then it should return the least surprising value given how it behaves for all other inputs
test("given an array with only non-number,it should return the least surprising value given how it behaves for all other inputs", () => {
  const array = ["apple", "grapes", "orange", "5", null, undefined, NaN];
  const currentOutput = findMax(array);
  const targetOutput = NaN;

  expect(currentOutput).toEqual(targetOutput);
});
