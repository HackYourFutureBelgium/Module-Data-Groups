const fs = require("fs");

// read file from current direct using UTF-8 encoding
const input = fs.readFileSync("./input.txt", "utf8");

const changes = input
    .split("\n")                            // split string into array by new lines
    .filter((line) => line.trim() !== "")   // remove empty string or space only lines
    .map(Number);                           // convert string to values into numbers

// calculate total frequency
const result = changes.reduce((total, change) => total + change, 0);

console.log("Resulting frequency:", result);

