const invert = require("./invert.js");

test("inverts a single key-value pair", () => {
  expect(invert({ x: 10 })).toEqual({ 10: "x" });
});

test("inverts multiple key-value pairs", () => {
  expect(invert({ a: 1, b: 2 })).toEqual({ 1: "a", 2: "b" });
});

test("handles empty object", () => {
  expect(invert({})).toEqual({});
});

test("handles string values", () => {
  expect(invert({ a: "apple", b: "banana" })).toEqual({
    apple: "a",
    banana: "b",
  });
});
