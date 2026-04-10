function contains(obj, key) {
    // check if obj is actually an obj not null or array
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
        return false;
    }

    // use 'in' operator to check if key exists in object
    return key in obj;
}

module.exports = contains;
