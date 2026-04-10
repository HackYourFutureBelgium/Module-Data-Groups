const contains = require("./contains.js");

test ("returns false for empty object", () => {
    expect(contains({}, 'a')).toBe(false);
});

test("returns true when property exists", () => {
    expect(contains({a: 1,  b: 2}, 'a')).toBe(true);
    expect(contains({name: 'John'}, 'name')).toBe(true);
});

test("returns false when property doesn't exist", () => {
    expect(contains({a: 1, b: 2}, 'c')).toBe(false);
    expect(contains({x: 10}, 'y')).toBe(false);
});

test("returns false for invalid input (array)", () => {
    expect(contains([1, 2, 3], '0')).toBe(false);
});

test("returns false for null or undefined", () => {
    expect(contains(null, 'a')).toBe(false);
    expect(contains(undefined, 'a')).toBe(false);
});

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

// Given an object with properties
// When passed to contains with an existing property name
// Then it should return true

// Given an object with properties
// When passed to contains with a non-existent property name
// Then it should return false

// Given invalid parameters like an array
// When passed to contains
// Then it should return false or throw an error
