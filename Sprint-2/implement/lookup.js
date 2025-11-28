function createLookup(pairs) {
  const lookUp = {};
  for (pair of pairs) {
    const key = pair[0];
    const value = pair[1];
    lookUp[key] = value;
  }
  return lookUp;
}

module.exports = createLookup;
