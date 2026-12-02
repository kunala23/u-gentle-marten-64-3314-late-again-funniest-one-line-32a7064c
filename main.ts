// Late Again: Funniest One-Line Excuse
// make.fun competition: u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
//
// The program writes a single line — under 160 characters — to
// /output/entry.txt: the funniest possible excuse for being late to work.
//
// The line was picked against the judge's published brief:
//  1. It reads as an excuse a person would actually give a boss
//     ("Sorry I'm late — ..."), funny in one line, nothing after it.
//  2. The laugh is in the words themselves: a machine accusing you of
//     stealing the groceries you just paid for.
//  3. Deadpan throughout — no wink, no punchline flag, no explanation.
//  4. A premise the rest of the field is unlikely to use: not the alarm,
//     not the traffic, not the dog — a self-checkout turning detective.
//  5. Tight: every word earns its place, nothing bolted on to fill it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse. One line, no trailing newline in the file.
const EXCUSE =
  "Sorry I'm late \u2014 the self-checkout accused me of stealing my own groceries and held me until a manager believed my receipt.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only white space. Validate before writing so a bad line fails here,
// loudly, instead of failing silently on the server.
const MAX_CHARS = 159;

if (EXCUSE.length < 1 || EXCUSE.length > MAX_CHARS) {
  throw new Error(
    `Excuse must be 1-${MAX_CHARS} characters, got ${EXCUSE.length}.`,
  );
}
if (EXCUSE.trim().length === 0) {
  throw new Error("Excuse must not be only white space.");
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("Excuse must be a single line.");
}
if (EXCUSE !== EXCUSE.trim()) {
  throw new Error("Excuse must not start or end with white space.");
}

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");

// Read back and confirm the file holds exactly the line we validated:
// a partial or re-encoded write must fail here, not on the server.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== EXCUSE) {
  throw new Error("Read-back mismatch: /output/entry.txt differs from the excuse.");
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(EXCUSE, "utf8")) {
  throw new Error("Read-back mismatch: byte length changed.");
}

console.log(`Wrote ${EXCUSE.length} characters to ${OUTPUT_PATH}`);
console.log(EXCUSE);
