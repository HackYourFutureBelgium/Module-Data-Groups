const invert = require("./invert");

describe("invert function", () => {
  // Test case 1: Invert a single key-value pair
  test("should invert a single key-value pair", () => {
    const input = { a: 1 };
    const expected = { 1: "a" };
    expect(invert(input)).toEqual(expected);
  });

  // Test case 2: Invert multiple key-value pairs
  test("should invert multiple key-value pairs", () => {
    const input = { a: 1, b: 2 };
    const expected = { 1: "a", 2: "b" };
    expect(invert(input)).toEqual(expected);
  });

  // Test case 3: Invert object with different types of values
  test("should invert an object with mixed types", () => {
    const input = { x: 10, y: 20 };
    const expected = { 10: "x", 20: "y" };
    expect(invert(input)).toEqual(expected);
  });

  // Test case 4: Invert an empty object
  test("should return an empty object when input is empty", () => {
    const input = {};
    const expected = {};
    expect(invert(input)).toEqual(expected); // An empty object should return an empty object
  });

  // Test case 5: Invert object with the same values
  test("should invert and handle duplicate values", () => {
    const input = { a: 1, b: 1 };
    const expected = { 1: "b" };
    expect(invert(input)).toEqual(expected);
  });
});
