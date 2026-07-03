function countVowels(str) {
  // Return 0 for invalid inputs
  if (typeof str !== "string") {
    return 0;
  }

  const vowels = "aeiou";
  let count = 0;

  for (const char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
}

module.exports = countVowels;
