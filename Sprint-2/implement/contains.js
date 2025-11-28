function contains(object, key) {
  if (typeof object === "object" && object !== null && !Array.isArray(object)) {
    return key in object;
  } else {
    return false;
  }
}
module.exports = contains;
