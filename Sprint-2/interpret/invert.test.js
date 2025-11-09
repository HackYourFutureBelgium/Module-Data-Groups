const invert = require("./invert.js");

test("When invert is passed this object, swap the keys and values in the object", () => {
  expect(invert({ x: 10, y: 20 })).toEqual({ 10: "x", 20: "y" });
});
//done
