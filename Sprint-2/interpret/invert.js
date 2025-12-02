// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }

  return invertedObj;
}

console.log(invert({ a: 1 }));
console.log(invert({ a: 1, b: 2 }));
console.log(invert({ x: 10, y: 20 }));
console.log(invert({ x: 11, y: 11 }));

// a) What is the current return value when invert is called with { a : 1 }
// The return value is{ key: 1 }

// b) What is the current return value when invert is called with { a: 1, b: 2 }
// The return value is { key: 2 }

// c) What is the target return value when invert is called with {a : 1, b: 2}
// The target return value is { "1": "a", "2": "b" }

// c) What does Object.entries return? Why is it needed in this program?
// It returns an array of key-value pairs (arrays), where each pair consists of a key and its corresponding value from the object.
// his is needed in the program because it allows you to iterate over each key-value pair in the object, so you can swap the keys and values.

// d) Explain why the current return value is different from the target output
// We are always assigning the value to the property "key", rather than  assigning the property name to the key from the original object.
//In the loop, we overwrite the key each time, which leads to only one property (the last one in the loop) being saved in the invertedObj.

// e) Fix the implementation of invert (and write tests to prove it's fixed!)

module.exports = invert;
