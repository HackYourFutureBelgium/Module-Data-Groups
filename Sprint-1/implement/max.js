function findMax(list) {
    // 1. array check
    if (!Array.isArray(list)) return null;

    // 2. cleaning
    const numbersOnly = list.filter(item => typeof item  === `number`);

    // 3. the -Infinity rule (for empty or non-numeric arrays)
    if (numbersOnly.length === 0) return -Infinity;

    // 4. math magic
    return Math.max(...numbersOnly);
    
}

module.exports = findMax;
