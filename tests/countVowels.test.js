const countVowels = require("../countVowel.js");

describe("countVowels()", () => {
  test("counts vowels in a simple word", () => {
    expect(countVowels("hello")).toBe(2);
  });

  test("counts vowels in another word", () => {
    expect(countVowels("world")).toBe(1);
  });

  test("counts all vowels", () => {
    expect(countVowels("aeiou")).toBe(5);
  });

  test("counts uppercase vowels", () => {
    expect(countVowels("AEIOU")).toBe(5);
  });

  test("counts vowels in a sentence", () => {
    expect(countVowels("JavaScript is Awesome")).toBe(8);
  });

  test("returns 0 for an empty string", () => {
    expect(countVowels("")).toBe(0);
  });

  test("returns 0 for only spaces", () => {
    expect(countVowels("     ")).toBe(0);
  });

  test("counts vowels surrounded by spaces", () => {
    expect(countVowels(" a e i o u ")).toBe(5);
  });

  test("counts vowels with punctuation", () => {
    expect(countVowels("Hello!!!")).toBe(2);
  });

  test("counts repeated vowels", () => {
    expect(countVowels("aaaaaa")).toBe(6);
  });

  test("returns 0 for null", () => {
    expect(countVowels(null)).toBe(0);
  });

  test("returns 0 for undefined", () => {
    expect(countVowels(undefined)).toBe(0);
  });

  test("returns 0 for a number", () => {
    expect(countVowels(12345)).toBe(0);
  });

  test("returns 0 for an object", () => {
    expect(countVowels({})).toBe(0);
  });

  test("returns 0 for an array", () => {
    expect(countVowels(["a", "e"])).toBe(0);
  });

  test("returns 0 for a boolean", () => {
    expect(countVowels(true)).toBe(0);
  });
});
