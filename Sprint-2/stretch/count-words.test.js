const countWords = require("./count-words.js")

// basic func
test("counts word frequency", () => {
    expect(countWords("you and me and you")).toEqual({
        you: 2,
        and: 2,
        me: 1
    });
});

// edge cases: empty sting
test("returns empty object for empty string", () => {
    expect(countWords("     ")).toEqual({});
});

// case insensitivity
test("ignores case", () => {
    expect(countWords("Hello hello HELLO")).toEqual({
        hello: 3
    });
});

// punctuation removal
test("removes punctuation", () => {
    expect(countWords("hello, world!")).toEqual({
        hello: 1,
        world: 1
    });
});

// multiple spaces
test("handles multiple spaces", () => {
    expect(countWords("word1    word2")).toEqual({
        word1: 1,
        word2: 1
    });
});

// error handling
test("throws TypeError for non-string input", () => {
    expect(() => countWords(123)).toThrow(TypeError);
    expect(() => countWords(null)).toThrow(TypeError);
    expect(() => countWords(undefined)).toThrow(TypeError);
});

// complex example
test("handles complex sentence", () => {
    expect(countWords("The quick brown fox jumps over the lazy dog")).toEqual({
        the: 2,
        quick: 1,
        brown: 1,
        fox: 1,
        jumps: 1,
        over: 1,
        lazy: 1,
        dog: 1
    });
});