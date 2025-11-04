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

describe("parseQueryString function", () => {
  // Test empty query string
  test("returns empty object for empty query string", () => {
    expect(parseQueryString("")).toEqual({});
  });

  // Test single parameter
  test("parses single parameter correctly", () => {
    expect(parseQueryString("name=John")).toEqual({
      name: "John",
    });
  });

  // Test multiple parameters
  test("parses multiple parameters", () => {
    expect(parseQueryString("name=John&age=30")).toEqual({
      name: "John",
      age: "30",
    });
  });

  // Test parameter with special characters
  test("handles parameter with special characters", () => {
    expect(parseQueryString("search=hello%20world")).toEqual({
      search: "hello%20world",
    });
  });

  // Test parameter with = in the value
  test("parses querystring values containing =", () => {
    expect(parseQueryString("equation=x=y+1")).toEqual({
      equation: "x=y+1",
    });
  });

  // Test multiple parameters with same key
  test("keeps last value for duplicate keys", () => {
    expect(parseQueryString("color=red&color=blue")).toEqual({
      color: "blue",
    });
  });

  // Test parameters with empty values
  test("handles parameters with empty values", () => {
    expect(parseQueryString("name=&age=30")).toEqual({
      name: "",
      age: "30",
    });
  });

  // Test URL-encoded parameters
  test("handles URL-encoded parameters", () => {
    expect(parseQueryString("message=Hello%20World")).toEqual({
      message: "Hello%20World",
    });
  });
});

/*
the reasoning behind each test case for the parseQueryString() function:

Empty Query String Test
test('returns empty object for empty query string', () => {
  expect(parseQueryString("")).toEqual({});
});
This test checks that when an empty string is passed, the function returns an empty object. It ensures the function handles the edge case of no parameters correctly.

Single Parameter Test
test('parses single parameter correctly', () => {
  expect(parseQueryString("name=John")).toEqual({
    "name": "John"
  });
});
This test verifies that the function can parse a simple key-value pair, creating an object with the correct key and value.

Multiple Parameters Test
test('parses multiple parameters', () => {
  expect(parseQueryString("name=John&age=30")).toEqual({
    "name": "John",
    "age": "30"
  });
});
This test checks the function's ability to handle multiple parameters separated by &, ensuring each parameter is correctly added to the result object.

Special Characters Test
test('handles parameter with special characters', () => {
  expect(parseQueryString("search=hello%20world")).toEqual({
    "search": "hello%20world"
  });
});
This test ensures the function preserves URL-encoded characters without decoding them.

Parameter with = in Value Test
test('parses querystring values containing =', () => {
  expect(parseQueryString("equation=x=y+1")).toEqual({
    "equation": "x=y+1"
  });
});
This test is crucial as it checks how the function handles a value that contains an = sign, which could otherwise break parsing.

Duplicate Keys Test
test('keeps last value for duplicate keys', () => {
  expect(parseQueryString("color=red&color=blue")).toEqual({
    "color": "blue"
  });
});
This test verifies the function's behavior with duplicate keys, ensuring the last value overwrites previous values.

Empty Values Test
test('handles parameters with empty values', () => {
  expect(parseQueryString("name=&age=30")).toEqual({
    "name": "",
    "age": "30"
  });
});
This test checks that the function can handle parameters with empty values, distinguishing between an empty string and an undefined value.

URL-Encoded Parameters Test
test('handles URL-encoded parameters', () => {
  expect(parseQueryString("message=Hello%20World")).toEqual({
    "message": "Hello%20World"
  });
});
This test ensures the function preserves URL-encoded characters, which is important for handling spaces and special characters in query strings.
*/
