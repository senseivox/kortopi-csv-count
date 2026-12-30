// CSV Column Count: for each line, how many CSV fields it has by the
// brief's scanner. Reads the one file in /input, writes the matching
// .out file in /output. Node.js 22, built-in modules only.
//
// One forward pass over the raw bytes. Only three bytes mean anything:
// LF (10) ends a line, the double-quote (34) toggles the in-quotes flag
// wherever it stands, and a comma (44) while the flag is off starts a
// new field. A double-quote immediately followed by another double-quote
// while inside quotes consumes both as one literal quote and leaves the
// flag on; that pair is the scanner's only exception. The field count
// of a line is one more than its outside-quote commas, so an empty line
// has one field. The flag starts off again on every line, and a quote
// that is never closed keeps it on to the end of its line.
//
// Nothing is ever decoded as text. The files are valid UTF-8, and no
// multi-byte UTF-8 sequence contains a byte below 128, so the comma and
// double-quote bytes are exactly U+002C and U+0022; look-alike commas
// and quotation marks of other scripts, a byte-order mark, NUL, the
// vertical tab, U+0085, U+2028 and U+2029 are ordinary bytes inside
// their line. A backslash escapes nothing and a single quote quotes
// nothing, so neither is looked at.

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The grader mounts exactly one test file; sorting only keeps the
// choice deterministic if a stray file ever sits beside it.
const names = readdirSync(inputDir)
  .filter((name) => name.endsWith('.in'))
  .sort();
const name = names[0];
const data = readFileSync(inputDir + '/' + name);

const counts = [];
let fields = 1;
let inQuotes = false;
let lineOpen = false;

for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if (byte === 10) {
    counts.push(fields);
    fields = 1;
    inQuotes = false;
    lineOpen = false;
  } else if (byte === 34) {
    lineOpen = true;
    if (inQuotes && data[i + 1] === 34) {
      i++;
    } else {
      inQuotes = !inQuotes;
    }
  } else {
    lineOpen = true;
    if (byte === 44 && !inQuotes) fields++;
  }
}
if (lineOpen) counts.push(fields);

const answer = counts.length === 0 ? '' : counts.join('\n') + '\n';
writeFileSync(outputDir + '/' + name.slice(0, -3) + '.out', answer);
