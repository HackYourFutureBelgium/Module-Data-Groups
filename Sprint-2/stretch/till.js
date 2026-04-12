// totalTill takes an object representing coins in a till

// Given an object of coins
// When this till object is passed to totalTill
// Then it should return the total amount in pounds

/*
function totalTill(till) {
  let total = 0;

  for (const [coin, quantity] of Object.entries(till)) {
    total += coin * quantity;
  }

  return `£${total / 100}`;
}

const till = {
  "1p": 10,
  "5p": 6,
  "50p": 4,
  "20p": 10,
};
const totalAmount = totalTill(till);

// a) What is the target output when totalTill is called with the till object
// bug:
// "1p" * 10 // NaN (string × number = NaN)

// b) Why do we need to use Object.entries inside the for...of loop in this function?
// to get both key and value simultaneously through destructuring.
// Object.entries() turns an object into an array of [key, value] pairs:
Object.entries(till)
[["1p", 10], ["5p", 6], ["50p", 4], ["20p", 10]]
// allows to use destructuring in a loop:
for (const [coin, quantity] of Object.entries(till)) {
// coin = "1p", quantity = 10
}

// c) What does coin * quantity evaluate to inside the for...of loop?
// NaN because "1p" is a string, not a number.
// therefore, doesn't work

// d) Write a test for this function to check it works and then fix the implementation of totalTill
// fix: use parseInt(coin) to extract a number from a string.
*/

// totalTill takes an object representing coins in a till

function totalTill(till) {
  let totalInPence = 0;

  for (const [coin, quantity] of Object.entries(till)) {
    // extract number from string "50p" -> 50
    const coinValue = parseInt(coin);

    if (!isNaN(coinValue)) {
      totalInPence += coinValue * quantity;
    }
  }

  // convert pence to pounds and format to 2 decimal places
  return `£${(totalInPence / 100).toFixed(2)}`;
}

module.exports = totalTill;