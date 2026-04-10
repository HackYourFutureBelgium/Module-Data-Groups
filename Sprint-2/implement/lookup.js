/**
 * creates a lookup object from an array of key-value pairs
 * 
 * @param {Array<Array<string>>} pairs - array of [key, value] pairs
 * @returns {Object} - lookup object with keys mapped to values
 * @throws {Typeerror} - if input is not a valid array of pairs
 * 
 * @example 
 * createLookup([['US', 'USD'], ['CA', 'CAD']])
 * // Returns: { US: 'USD', CA: 'CAD' }
 */
function createLookup(pairs) {
  // implementation here
  // 1. validate input
  if (!Array.isArray(pairs)) {
    throw new TypeError('Input must be an array');
  }

  // 2. initialize empty result object
  const lookup = {};

  // 3. iterate through each pair
  for (const pair of pairs) {
    // 3a. validate each pair: must be an array with 2 elements
    if (!Array.isArray(pair) || pair.length !== 2) {
      throw new TypeError('Each pair must be an array of exactly 2 elements');
    }

    // 3b. extract key and value
    const [key, value] = pair; // destructing assignment

    // 3c. validate key must be a string
    if (typeof key !== 'string') {
      throw new TypeError('Keys must be stings');
    }

    // 3d. add to lookup object
    lookup[key] = value;
  }

  // 4. return the constructed lookup object
  return lookup;
}

module.exports = createLookup;
