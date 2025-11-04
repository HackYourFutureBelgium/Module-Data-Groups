function tally(arr) {
  // Check if input is an array
  if (!Array.isArray(arr)) {
    return "Input must be an array";
    // throw new Error("Input must be an array");
  }

  // Use reduce to count frequencies
  return arr.reduce((freq, item) => {
    // Increment the count for each item, initializing to 1 if not existing
    freq[item] = (freq[item] || 0) + 1;
    return freq;
  }, {});
}

// Example usage and test cases
/* console.log(tally(["a"])); // { a: 1 }
console.log(tally(["a", "a", "a"])); // { a: 3 }
console.log(tally(["a", "a", "b", "c"])); // { a: 2, b: 1, c: 1 }
console.log(tally([])); // {}
 */
// console.log(tally("abcd"));
module.exports = tally;

/* 
The tally function uses the JavaScript reduce() method to count the frequencies of items in an array.

First, it checks if the input is an array using Array.isArray(arr). If not, it throws an error.

Then it uses reduce() to iterate through the array and build a frequency object:

The second argument {} is the initial value of the frequency object
For each item, it either:
a) Initializes the count to 1 if the item hasn't been seen before
b) Increments the existing count if the item is already in the object

The (freq[item] || 0) + 1 part is clever:

freq[item] checks if the item exists in the frequency object
|| 0 means if it doesn't exist, use 0
+ 1 then adds 1 to either the existing count or 0

So in the example tally(['a', 'a', 'b', 'c']):

First 'a': freq becomes { a: 1 }
Second 'a': freq becomes { a: 2 }
'b': freq becomes { a: 2, b: 1 }
'c': freq becomes { a: 2, b: 1, c: 1 }
 */
