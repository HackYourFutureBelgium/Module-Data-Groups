const tally = require("./tally.js");

/**
 * tally array
 *
 * In this task, you'll need to implement a function called tally
 * that will take a list of items and count the frequency of each item
 * in an array
 *
 * For example:
 *
 * tally(['a']), target output: { a: 1 }
 * tally(['a', 'a', 'a']), target output: { a: 3 }
 * tally(['a', 'a', 'b', 'c']), target output: { a : 2, b: 1, c: 1 }
 */

// Acceptance criteria:

// Given a function called tally
// When passed an array of items
// Then it should return an object containing the count for each unique item

test("tally returns an object with counts for each unique item", () => {
  const input = ["a", "a", "b", "c"];
  const currentOutput = tally(input);
  const targetOutput = { a: 2, b: 1, c: 1 };
  expect(currentOutput).toEqual(targetOutput);
});

// Given an empty array
// When passed to tally
// Then it should return an empty object
test("tally on an empty array returns an empty object", () => {
  const input = [];
  const currentOutput = tally(input);
  const targetOutput = {};

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array with duplicate items
// When passed to tally
// Then it should return counts for each unique item
test("tally on an array with duplicate itemsreturns an  object  containing counts for each unique item", () => {
  const input = ["a", "a", "a"];
  const currentOutput = tally(input);
  const targetOutput = { a: 3 };

  expect(currentOutput).toEqual(targetOutput);
});

// Given an invalid input like a string
// When passed to tally
// Then it should throw an error
test("tally throws an error on invalid inputs (null, string, undefined)", () => {
  const invalidInputs = [null, "a,a,a", undefined];

  invalidInputs.forEach((input) => {
    expect(() => tally(input)).toThrow("Input must be an array");
  });
});
