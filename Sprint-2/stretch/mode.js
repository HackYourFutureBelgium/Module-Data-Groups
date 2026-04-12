// You are given an implementation of calculateMode

// calculateMode's implementation can be broken down into two stages:

// Stage 1. One part of the code tracks the frequency of each value
// Stage 2. The other part finds the value with the highest frequency

// refactor calculateMode by splitting up the code
// into smaller functions using the stages above

/*
// given an implementation of calculateMode
// refactor by splitting into smaller functions

// 1. track frequency of each value
function calculateMode(list) {
  // track frequency of each value
  let freqs = new Map();

  for (let num of list) {
    if (typeof num !== "number") {
      continue;
    }

    freqs.set(num, (freqs.get(num) || 0) + 1);
  }

  // Find the value with the highest frequency
  let maxFreq = 0;
  let mode;
  for (let [num, freq] of freqs) {
    if (freq > maxFreq) {
      mode = num;
      maxFreq = freq;
    }
  }

  return maxFreq === 0 ? NaN : mode;
}

module.exports = calculateMode;
*/

function getFrequencies(list) {
  const freqs = new Map();

  for (const num of list) {
    if (typeof num !== 'number') {
      continue;
    }

    freqs.set(num, (freqs.get(num) || 0) + 1);
  }

  return freqs;
}

// stage 2: find the value with the highest frequency
function findMode(freqs) {
  let maxFreq = 0;
  let mode = NaN;

  for (const [num, freq] of freqs) {
    if(freq > maxFreq) {
      mode = num;
      maxFreq = freq;
    }
  }
  
  return mode;
}

// main function (refactored)
function calculateMode(list) {
  if (!Array.isArray(list) || list.length === 0) {
    return NaN;
  }

  const frequencies = getFrequencies(list);
  return findMode(frequencies);
}

module.exports = calculateMode;