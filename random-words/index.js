const ONSETS = [
  "b", "bl", "br", "c", "ch", "cl", "cr", "d", "dr", "f", "fl", "fr",
  "g", "gl", "gr", "h", "j", "k", "kn", "l", "m", "n", "p", "pl", "pr",
  "qu", "r", "s", "sc", "sh", "sk", "sl", "sm", "sn", "sp", "st", "str",
  "sw", "t", "th", "tr", "v", "w", "wh", "wr", "z",
];

const VOWELS = [
  "a", "e", "i", "o", "u", "ai", "au", "ea", "ee", "ei", "ie", "oo", "ou",
];

const CODAS = [
  "", "b", "ck", "d", "f", "g", "k", "l", "ll", "m", "n", "nd", "ng",
  "nk", "nt", "p", "r", "rd", "rk", "rm", "rn", "rt", "s", "sh", "sk",
  "sp", "st", "t", "th", "x", "z",
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Generate a single random word.
 * @param {object} [opts]
 * @param {number} [opts.minSyllables=1] Minimum syllable count.
 * @param {number} [opts.maxSyllables=3] Maximum syllable count.
 * @returns {string}
 */
function generateWord({ minSyllables = 1, maxSyllables = 3 } = {}) {
  const count =
    minSyllables +
    Math.floor(Math.random() * (maxSyllables - minSyllables + 1));
  let word = "";
  for (let i = 0; i < count; i++) {
    word += pick(ONSETS) + pick(VOWELS) + pick(CODAS);
  }
  return word;
}

/**
 * Generate multiple random words.
 * @param {number} [n=10] Number of words.
 * @param {object} [opts] Options forwarded to generateWord.
 * @returns {string[]}
 */
function generateWords(n = 10, opts) {
  return Array.from({ length: n }, () => generateWord(opts));
}

// --- CLI entry point ---
if (require.main === module) {
  const count = parseInt(process.argv[2], 10) || 10;
  const min = parseInt(process.argv[3], 10) || 1;
  const max = parseInt(process.argv[4], 10) || 3;
  const words = generateWords(count, { minSyllables: min, maxSyllables: max });
  console.log(words.join("\n"));
}

module.exports = { generateWord, generateWords };
