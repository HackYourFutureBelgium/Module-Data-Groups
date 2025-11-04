function contains(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

// Example usage:
/* console.log(contains({}, "a")); // true
console.log(contains({ a: 1, b: 2 }, "c")); // false */

// hasOwnProperty is a method on Object.prototype that returns true if the object contains the specified property as an own (direct) property, even if its value is null or undefined.
// The call method sets the this context to obj, so the hasOwnProperty method checks the properties of obj.

module.exports = contains;
