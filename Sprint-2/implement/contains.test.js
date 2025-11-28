const contains = require("./contains.js");

/*
Implement a function called contains that checks an object contains a
particular property

E.g. contains({a: 1, b: 2}, 'a') // returns true
as the object contains a key of 'a'

E.g. contains({a: 1, b: 2}, 'c') // returns false
as the object doesn't contains a key of 'c'
*/

// Acceptance criteria:

// Given a contains function
// When passed an object and a property name
// Then it should return true if the object contains the property, false otherwise

// Given an empty object
// When passed to contains
// Then it should return false
test("contains on empty object returns false", () => {
  const input = {};
  const key = "newKey";
  const currentOutput = contains(input, key);
  const targetOutput = false;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an object with properties
// When passed to contains with an existing property name
// Then it should return true

test("contains on object with properties returns true", () => {
  const input = { x: 1, y: 2 };
  const key = "x";
  const currentOutput = contains(input, key);
  const targetOutput = true;

  expect(currentOutput).toEqual(targetOutput);
});
// Given an object with properties
// When passed to contains with a non-existent property name
// Then it should return false
test("contains on object with non -existent properties returns false", () => {
  const input = { x: 1, y: 2 };
  const key = "z";
  const currentOutput = contains(input, key);
  const targetOutput = false;

  expect(currentOutput).toEqual(targetOutput);
});
// Given invalid parameters like an array
// When passed to contains
// Then it should return false or throw an error
test("contains on object with invalid parameters returns false", () => {
  const input = [123, "yellowfruit", null, undefined];
  const key = "color";
  const currentOutput = contains(input, key);
  const targetOutput = false;

  expect(currentOutput).toEqual(targetOutput);
});
