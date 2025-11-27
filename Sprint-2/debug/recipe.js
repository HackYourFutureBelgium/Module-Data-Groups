// Predict and explain first...
//The problem here is that the code is logging the entire recipe object instead of the individual ingredients.
//To fix this we have to used for..of loop to list each ingredient on a new line
// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};

console.log(`${recipe.title} serves ${recipe.serves}`);
console.log("ingredients:");
for (const ingredient of recipe.ingredients) {
  console.log(ingredient);
}
