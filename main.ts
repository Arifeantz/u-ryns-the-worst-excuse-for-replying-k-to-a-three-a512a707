// The Worst Excuse for Replying k to a Three-Paragraph Message
// Writes one excuse — a single line of plain text — to /output/entry.txt.
//
// The excuse is the whole submission: it must read as the replier's own
// excuse for answering a three-paragraph message with a bare "k", and land
// as a joke through a specific, vivid mechanism, not a generic apology.

import { mkdirSync, writeFileSync } from "node:fs";

// One line, 158 chars, first person, as the replier.
// Beats: wrote a 412-word reply -> the phone's smart reply shrunk it to
// "k" at 4:57 PM -> filed a bug report -> Dave in support replied "k", the
// same crime mirrored back. The excuse fails upward: every attempt to fix
// the "k" produces another "k".
const EXCUSE =
  "I wrote a 412-word reply to your three paragraphs, then my phone's smart reply shrunk it to 'k' at 4:57 PM. I filed a bug report. Dave in support replied 'k'.";

if (EXCUSE.length < 1 || EXCUSE.length > 280 || EXCUSE.includes("\n")) {
  throw new Error("excuse must be one line of 1-280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE + "\n", "utf8");
