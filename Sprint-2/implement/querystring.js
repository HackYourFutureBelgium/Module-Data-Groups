function parseQueryString(queryString) {
  const queryParams = {};
  if (!queryString || queryString.length === 0) {
    return queryParams;
  }

  const keyValuePairs = queryString.split("&");

  for (const pair of keyValuePairs) {
    // divide only by the first sign '='
    const firstEqualIndex = pair.indexOf("=");

    // If there is no '=',
    // consider it a key without a value (or skip it)
    if (firstEqualIndex === -1) {
      queryParams[pair] = "";
      continue;
    }

    const key = pair.slice(0, firstEqualIndex);
    const value = pair.slice(firstEqualIndex +1);

    // const [key, value] = pair.split("=");
    queryParams[key] = value;
  }

  return queryParams;
}

module.exports = parseQueryString;
