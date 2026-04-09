// Refactor the implementation of includes to use a for...of loop

function includes(list, target) {
  // don't need 'index' or 'list.length' anymore
  // just say: "for every item of the list..."
  for (const element of list) {
    if (element === target) {
      return true; // Found it! Stop and return
    }
  }

  return false; // Checked everything, found nothing
}

module.exports = includes;
