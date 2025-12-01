function parseQueryString(queryString) {
  const queryParams = {};

  // If the query string is empty, return an empty object
  if (queryString.length === 0) {
    return queryParams;
  }

  const keyValuePairs = queryString.split("&");

  for (const pair of keyValuePairs) {
    // Split by the first "=" into key and the rest into value
    const [key, ...valueParts] = pair.split("=");

    // Join any remaining parts of the value after the first "="
    const value = valueParts.join("=");

    // Assign key-value pair to the result object
    queryParams[key] = value;
  }

  return queryParams;
}

module.exports = parseQueryString;
