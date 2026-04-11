const invert = require("./invert.js");

// happy path
test("inverts a single key-value pair", () => {
    expect(invert({ a: 1})).toEqual({ "1": "a" });
});

test("inverts with string values", () => {
    expect(invert({ x: "hello", y: "world" })).toEqual({
        hello: "x",
        world: "y"
    });
});

// edge cases
test("handles empty pbject", () => {
    expect(invert({})).toEqual({});
});

test("handles duplicate values (last key wins)", () => {
    expect(invert({ a:1, b: 1 })).toEqual({ "1": "b" });
});

// error handling
test("throws TypeError for invalid input", () => {
    expect(() => invert(null)).toThrow(TypeError);
    expect(() => invert([1, 2])).toThrow(TypeError);
    expect(() => invert("string")).toThrow(TypeError);
});