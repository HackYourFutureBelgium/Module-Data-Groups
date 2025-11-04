// Predict and explain first...

// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};

//recipe.ingredients.join('\n') joins the array elements into a single string with each ingredient separated by a newline, ensuring each ingredient appears on its own line in the output.
console.log(`${recipe.title}\nserves ${recipe.serves}\ningredients:
${recipe.ingredients.join("\n")}`);
