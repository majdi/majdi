const { generateWord, generateWords } = require("./index");

let passed = 0;
let failed = 0;

function assert(condition, msg) {
  if (condition) {
    passed++;
  } else {
    failed++;
    console.error(`FAIL: ${msg}`);
  }
}

// generateWord returns a non-empty string
const w = generateWord();
assert(typeof w === "string" && w.length > 0, "generateWord returns a non-empty string");

// generateWord respects syllable options
for (let i = 0; i < 20; i++) {
  const word = generateWord({ minSyllables: 2, maxSyllables: 2 });
  // A 2-syllable word has at least 4 chars (2 onsets + 2 vowels)
  assert(word.length >= 4, `2-syllable word "${word}" should have length >= 4`);
}

// generateWords returns correct count
const words = generateWords(5);
assert(Array.isArray(words) && words.length === 5, "generateWords(5) returns 5 words");

// All words are unique (probabilistically -- 50 words from a huge space)
const many = generateWords(50);
const unique = new Set(many);
assert(unique.size > 1, "generated words should not all be identical");

// Default call
const defaults = generateWords();
assert(defaults.length === 10, "generateWords() defaults to 10 words");

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
