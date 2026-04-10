function tally(items) {
    if(!Array.isArray(items)) {
        throw new TypeError("Input must be an array");
    }

    const counts = {};
    for (const item of items) {
        // for no key, initialize 0 and add 1
        counts[item] = (counts[item] || 0) + 1;
    }
    return counts;
}

module.exports = tally;
