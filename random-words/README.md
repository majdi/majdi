# random-words

A zero-dependency Node.js program that generates random pronounceable words by combining phoneme-based onsets, vowels, and codas.

## Usage

### CLI

```bash
# Generate 10 random words (default)
node index.js

# Generate 5 words
node index.js 5

# Generate 8 words with 2-4 syllables each
node index.js 8 2 4
```

### As a module

```js
const { generateWord, generateWords } = require("./index");

generateWord();
// => "throokblend"

generateWord({ minSyllables: 2, maxSyllables: 4 });
// => "snoopkrelmshaist"

generateWords(5);
// => ["brank", "gleest", "whoom", "plaith", "dreck"]
```

## API

### `generateWord(opts?)`

Returns a single random word.

| Option         | Type   | Default | Description            |
|----------------|--------|---------|------------------------|
| `minSyllables` | number | 1       | Minimum syllable count |
| `maxSyllables` | number | 3       | Maximum syllable count |

### `generateWords(n?, opts?)`

Returns an array of `n` random words (default 10).

## Tests

```bash
npm test
```
