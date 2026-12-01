// The Useless Invention Pitch Tank — CrumbCount 3000 entry (program/v1).
//
// Writes one pitch line to /output/entry.txt: a toaster that counts
// every crumb it makes, prints a weekly crumb report, and still burns
// the bread. The joke is the misplaced precision — analytics for a
// failure nobody asked to measure, pitched as a funding round.

import { mkdirSync, writeFileSync } from "node:fs";

const SETUP =
  "Meet the CrumbCount 3000: a toaster that counts every crumb it makes, prints you a weekly crumb report, and still burns the bread.";
const PUNCH =
  "Seeking two million dollars to make breakfast worse, at scale.";

// One line, two beats: the over-instrumented toaster, then the
// investor ask that admits the product's only achievement is scale.
const LINE = `${SETUP} ${PUNCH}`;

// The gate allows 1 to 200 characters on a single line; refuse to
// write an entry that would be invalid rather than shipping a line
// the scorer rejects. Newlines are rejected too: the entry must be
// exactly one line, and a stray line break would split the pitch.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(
    `entry is ${LINE.length} characters or not a single line, outside the 1-200 single-line gate`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
