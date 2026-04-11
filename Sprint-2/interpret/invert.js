// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  // 1. valiadate input 
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    throw new TypeError('Input must be a plain object');
  }

  // 2. initialize empty results object
  const invertedObj = {};

  // 3. iterate through key-value pairs
  for (const [key, value] of Object.entries(obj)) {
    // 4. swap: value becomes key, bey becomes value
    invertedObj[value] = key;
  }

  return invertedObj;
}

module.exports = invert;

// a) What is the current return value when invert is called with { a : 1 }
// invert({ a: 1 })
// Result: { key: 1 }
// invertedObj.key = value → creates a "key" property (string), not a key variable

// b) What is the current return value when invert is called with { a: 1, b: 2 }
// invert({ a: 1, b: 2 })
// Result: { key: 2 }
// First iteration: { key: 1 }
// Second iteration: { key: 2 } ← overwritten!

// c) What is the target return value when invert is called with {a : 1, b: 2}
// result:
// { "1": "a", "2": "b" }
// Values ​​become keys, keys become values

// c) What does Object.entries return? Why is it needed in this program?
// Object.entries({ a: 1, b: 2 })
// returns: [["a", 1], ["b", 2]]
// Why is this necessary?
// To access both the key and the value simultaneously
// Destructuring is used: const [key, value] = ["a", 1]

// d) Explain why the current return value is different from the target output
// 1. Dot notation instead of bracket notation:
// invertedObj.key = value; // ❌ Creates a "key" property (string)
// invertedObj[key] = value; // ✅ Uses the value of the key variable
// 2. Incorrect key-value order:
// invertedObj[key] = value; // ❌ Key remains the key
// invertedObj[value] = key; // ✅ Value becomes the key

// e) Fix the implementation of invert (and write tests to prove it's fixed!)
