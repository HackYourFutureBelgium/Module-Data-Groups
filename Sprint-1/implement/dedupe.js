function dedupe(list) {
    // 1. array valid
    if(!Array.isArray(list)) return [];

    // 2. Set to remove duplicates
    // spread Set back into a new array [...]
    return [...new Set(list)];
}
module.exports = dedupe;

