const createLookup = require("./lookup.js");

// happy path: valid input
test("creates a lookup object from valid pairs", () => {
  const pairs = [['US', 'USD'], ['CA', 'CAD']];
  const result = createLookup(pairs);

  expect(result).toEqual({
    US: 'USD',
    CA: 'CAD'
  });
});

// empty array
test("returns empty object for empty array", () => {
  expect(createLookup([])).toEqual({});
});

// single pair
test("handle single pair correctly", () => {
  const pairs = [['UK', 'GBP']];
  expect(createLookup(pairs)).toEqual({ UK: 'GBP' });
});

// duplicates keys (last value wins)
test("handle duplicates keys by keeping last value", () => {
  const pairs = [['US', 'USD'], ['US', 'EUR']];
  expect(createLookup(pairs)).toEqual({ US: 'EUR' });
});

// error handling: not an array
test("throws TypeError when input is not an array", () => {
  expect(() => createLookup(null)).toThrow(TypeError);
  expect(() => createLookup('invalid')).toThrow(TypeError);
  expect(() => createLookup({a: 1})).toThrow(TypeError);
});

// error handling: invalid pair (not array)
test("throws TypeError when pair is not an array", () => {
  const pairs = [['US', 'USD'], 'invalid'];
  expect(() => createLookup(pairs)).toThrow(TypeError);
});

// error handling: invalid pair (wrong length)
test("throws TypeError when pair has wrong length", () => {
  const pairs = [['US', 'USD'], ['CA']]; // missing value
  expect(() => createLookup(pairs)).toThrow(TypeError);
});

// error handling: non-string key
test("throws TypeError when key is not a string", () => {
  const pairs = [[42, 'USD']]; // number as key
  expect(() => createLookup(pairs)).toThrow(TypeError);
});

/**
Create a lookup object of key value pairs from an array of code pairs

Acceptance Criteria:

Given
 - An array of arrays representing country code and currency code pairs
   e.g. [['US', 'USD'], ['CA', 'CAD']]

When
 - createLookup function is called with the country-currency array as an argument

Then
 - It should return an object where:
 - The keys are the country codes
 - The values are the corresponding currency codes

Example
Given: [['US', 'USD'], ['CA', 'CAD']]

When
createLookup(countryCurrencyPairs) is called

Then
It should return:
 {
   'US': 'USD',
   'CA': 'CAD'
 }
*/
