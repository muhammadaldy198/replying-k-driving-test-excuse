// The Worst Excuse for Replying k to a Three-Paragraph Message
// One line, up to 280 characters, written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Your three paragraphs arrived during my driving test; by paragraph two I was crying, by paragraph three the examiner had grabbed the wheel, and k is all I could tap before he failed my parallel park in writing.";

// Gate guard: exactly one line, 1-280 characters, never blank.
if (excuse.includes("\n") || excuse.trim().length === 0 || excuse.length > 280) {
  throw new Error(`entry must be one line of 1-280 characters, got ${excuse.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
