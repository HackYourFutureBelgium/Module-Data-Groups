function sum(list) {
    // 1. array valid
    if (!Array.isArray(list)) return 0;

    // 2. filter and add them up
    // acc = accumulator (sum so far), curr = current value
    return list
        .filter((item) => typeof item === "number")
        .reduce((acc, curr) => acc + curr, 0);
        // 0 is the starting point. 
        // If array empty after filter, returns 0.
}

module.exports = sum;
