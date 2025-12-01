// In the prep, we implemented a function to parse query strings.
// Unfortunately, it contains several bugs!
// Below is one test case for an edge case the implementation doesn't handle well.
// Fix the implementation for this test, and try to think of as many other edge cases as possible - write tests and fix those too.

const parseQueryString = require("./querystring.js");

test("parses querystring values containing =", () => {
  expect(parseQueryString("equation=x=y+1")).toEqual({
    equation: "x=y+1",
  });
});

test("returns an empty object for an empty query string", () => {
  const input = "";
  const output = parseQueryString(input);
  const expectedOutput = {};
  expect(output).toEqual(expectedOutput);
});

test("parses querystring with one key-value pair", () => {
  const input = "name=John";
  const output = parseQueryString(input);
  const expectedOutput = { name: "John" };
  expect(output).toEqual(expectedOutput);
});

test("parses querystring with multiple key-value pairs", () => {
  const input = "name=John&age=30&city=New York";
  const output = parseQueryString(input);
  const expectedOutput = { name: "John", age: "30", city: "New York" };
  expect(output).toEqual(expectedOutput);
});

test("parses querystring with empty values", () => {
  const input = "key1=&key2=";
  const output = parseQueryString(input);
  const expectedOutput = { key1: "", key2: "" };
  expect(output).toEqual(expectedOutput);
});
