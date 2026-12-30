# CSV Column Count: one byte pass, the quote flag to the letter

[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/senseivox/kortopi-csv-count/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/senseivox/kortopi-csv-count/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Bounty: [u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Entry for the [make.fun bounty "First to pass: CSV column count"](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78).

`main.ts` (Node.js 22, built-in modules only) reads the single file in
`/input`, and writes `/output/<id>.out` holding, for each input line in
order, its CSV field count as a plain decimal integer ended by one LF.

How it works:

- One forward pass over the raw bytes. Only three bytes mean anything:
  LF ends a line, the double-quote toggles the in-quotes flag wherever
  it stands (not only at the start of a field), and a comma while the
  flag is off starts a new field. A line's count is one more than its
  outside-quote commas, so an empty line has one field.
- The scanner's one exception is taken literally: a double-quote
  immediately followed by another double-quote while inside quotes
  consumes both as one literal quote and leaves the flag on. A quote
  that is never closed keeps the flag on to the end of its line, and
  the next line starts with the flag off again.
- Nothing is decoded as text. No multi-byte UTF-8 sequence contains a
  byte below 128, so the comma and double-quote bytes are exactly
  U+002C and U+0022; look-alike commas and quotation marks, a
  byte-order mark, NUL, the vertical tab, U+0085, U+2028 and U+2029
  stay ordinary bytes in their line, and only LF ends a line. A
  backslash escapes nothing and a single quote quotes nothing.

## How to run

Requires Node.js 22 or later; no dependencies to install.

```sh
cp your-file.in /input/
node main.ts
cat /output/your-file.out
```

It takes no command-line arguments and reads no standard input. It
reads the only file in `/input` and writes the answer to `/output`
with the `.in` suffix replaced by `.out`, exactly as the grader runs
it: `node /bot/main.ts` with one test mounted at `/input` and an empty
`/output`.

License: MIT (see `LICENSE`).
