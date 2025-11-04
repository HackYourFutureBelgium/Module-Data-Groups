function parseQueryString(queryString) {
  const queryParams = {};
  if (queryString.length === 0) {
    return queryParams;
  }
  const keyValuePairs = queryString.split("&");

  for (const pair of keyValuePairs) {
    // Split only on the first = sign to handle values with multiple = signs
    const [key, ...valueParts] = pair.split("=");
    const value = valueParts.join("=");
    queryParams[key] = value;
  }

  return queryParams;
}

module.exports = parseQueryString;

/* function parseQueryString(queryString) {
  const queryParams = {};
  if (queryString.length === 0) {
    return queryParams;
  }
  const keyValuePairs = queryString.split("&");

  for (const pair of keyValuePairs) {
    const [key, value] = pair.split("=");
    queryParams[key] = value;
  }

  return queryParams;
} */

// This function is a basic method for transforming a URL query string into a key-value object in JavaScript, useful for easily extracting parameters from HTTP requests.

// module.exports = parseQueryString;

/*
test is failing because the current implementation of parseQueryString() is not handling multiple "=" signs in the value correctly. Let me update the implementation to fix this issue.

The key changes are:

Use destructuring with ...valueParts to capture the entire value
Use valueParts.join("=") to reconstruct the value, preserving any additional "=" signs
This modification ensures that for a query string like "equation=x=y+1", the entire value "x=y+1" is preserved, not just the first part.
*/

/*
The function is designed to convert a URL query string into a JavaScript object where each parameter becomes a key-value pair. Let's break down how it works step by step:

Function Initialization:

It starts by creating an empty object queryParams = {} to store the parsed parameters
If the input query string is empty, it immediately returns the empty object

Splitting the Query String:

queryString.split("&") breaks the query string into individual key-value pairs
For example, "name=John&age=30" would become an array ["name=John", "age=30"]

Iterating Through Pairs:

The for...of loop goes through each pair in the array
pair.split("=") further splits each pair into a key and value
The destructuring [key, value] assigns the first part as the key and the second as the value

Building the Result:

queryParams[key] = value adds each parameter to the result object

Returning the Result:

The function returns the queryParams object with all parsed parameters

The interesting part of the test case is that it checks how the function handles a value containing an "=" sign. In the test, "equation=x=y+1" should be parsed as a single key-value pair where the value itself contains an "=" character.
*/
