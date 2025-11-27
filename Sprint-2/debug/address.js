// Predict and explain first...
//Answer: The console.log will print "My house number is undefined"" because we are trying to access the house number with the index of an array,
// but our address in as object with key and value.  We can fix this by replacing console.log(`My house number is ${address[0]}`); with console.log(`My house number is ${address.housenumber}`);
// This code should log out the houseNumber from the address object
// but it isn't working...
// Fix anything that isn't working

const address = {
  houseNumber: 42,
  street: "Imaginary Road",
  city: "Manchester",
  country: "England",
  postcode: "XYZ 123",
};

console.log(`My house number is ${address["houseNumber"]}`);
