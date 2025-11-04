function createLookup(countryCurrencyPairs) {
  return countryCurrencyPairs.reduce((lookup, [countryCode, currencyCode]) => {
    lookup[countryCode] = currencyCode;
    return lookup;
  }, {});
}

/* 
The function uses reduce() to transform an array of country-currency pairs into an object. Let's break down how it works
Key steps:

reduce() iterates through the array of pairs
It starts with an empty object {} as the initial accumulator
For each pair, it destructures the array into countryCode and currencyCode
It sets the country code as the key and currency code as the value in the lookup object
It returns the updated lookup object after each iteration
Example walkthrough:

Input: [['US', 'USD'], ['CA', 'CAD']]
First iteration: {} becomes { 'US': 'USD' }
Second iteration: { 'US': 'USD' } becomes { 'US': 'USD', 'CA': 'CAD' }

 */

// Example usage
/* const countryCurrencyPairs = [
  ["US", "USD"],
  ["CA", "CAD"],
];
const currencyLookup = createLookup(countryCurrencyPairs);
console.log(currencyLookup); */
// Output: { 'US': 'USD', 'CA': 'CAD' }

module.exports = createLookup;
