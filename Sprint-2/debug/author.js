// Predict and explain first...
// Answer" In this code there is a problem on how the for..loop was used. For... loop can only be used  with an iterable objects such as string,arrays etc but in this code author is just an ordinary object
// and in console.log we aretrying to log value inside the loop, but there's no value being defined as part of for...of. The loop is designed to loop over iterable elements, not object properties.
// To fix this we can use for...in to access properties directly.
// This program attempts to log out all the property values in the object.
// But it isn't working. Explain why first and then fix the problem

const author = {
  firstName: "Zadie",
  lastName: "Smith",
  occupation: "writer",
  age: 40,
  alive: true,
};

for (const property in author) {
  console.log(author[property]);
}
