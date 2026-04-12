/*
  Count the number of times a word appears in a given string.

  Write a function called countWords that
    - takes a string as an argument
    - returns an object where
          - the keys are the words from the string and
          - the values are the number of times the word appears in the string

  Example
  If we call countWords like this:

  countWords("you and me and you") then the target output is { you: 2, and: 2, me: 1 }

  To complete this exercise you should understand
    - Strings and string manipulation
    - Loops
    - Comparison inside if statements
    - Setting values on an object

## Advanced challenges

1. Remove all of the punctuation (e.g. ".", ",", "!", "?") to tidy up the results

2. Ignore the case of the words to find more unique words. e.g. (A === a, Hello === hello)

3. Order the results to find out which word is the most common in the input
*/

/**
 * counts the frequency of words in aa string.
 * 
 * @param {string} text - the input string
 * @returns {object} - object with words as keys and counts as values
 * 
 * @example
 * countWords("hello world hello")
 * // returns: { hello: 2, world: 1 }
 */
function countWords(text) {
  // 1. validate input type
  if (typeof text !== 'string') {
    throw new TypeError('Input must be a string');
  }

  // 2. handle empty string edge case
  if (text.length === 0) {
    return {};
  }

  // 3. convert to lowercase (ignore case)
  const lowerText = text.toLowerCase();

  // 4. remove punctuation (adv challenge)
  // replace all non-word char (except spaces) with empty str
  // /[^\w\s]/g - replaces everything that is NOT (^) a word char (\w) or whitespace (\s)
  const cleanText = lowerText.replace(/[^\w\s]/g, '');

  // 5. split into words
  // /\s+/ - splits by one or more (+) whitespace characters (\s)
  const words = cleanText.split(/\s+/); // split by one or more spaces

  // 6. initialize empty result objects
  const counts = {};

  // 7. count each word
  for (const word of words) {
    // skip empty strings (from extra spaces at start/end)
    if (word === '') {
      continue;
    }
    
    // increment counter using tally pattern
    // Tally pattern: if key doesn't exist (undefined), use 0, then add 1
    counts[word] = (counts[word] || 0) + 1;
  }

  // 8. return counts object
  return counts;
}

module.exports = countWords