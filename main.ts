// The Houseplant's Complaint, One Line — make.fun entry (program/v1).
// u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
//
// Writes one text message from a thirsty houseplant to its owner —
// a week without water — to /output/entry.txt.
//
// The line: the plant keeps count (six sunrises, zero waterings) and
// turns the owner's own excuse against them — it keeps telling guests
// the plant is "low maintenance". A dry, counted accusation; the kicker
// is the owner's label, quoted back at them.
//
// Deterministic: fixed string, no network, no clock, no randomness.
// The gate is checked here too: one line, at most 20 words, 1-140 chars.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I counted: six sunrises, zero waterings, one owner who keeps telling guests I'm 'low maintenance.'";

const words = LINE.split(/\s+/).length;
if (LINE.includes("\n") || words > 20 || LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry fails the gate: ${words} words, ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back what was written and prove it byte-identical: a partial or
// mangled write must fail loudly here, not reach the grader.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt does not hold the entry line");
}
console.log(`${LINE.length} chars, ${words} words written to /output/entry.txt`);
