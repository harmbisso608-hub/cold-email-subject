// A cold-email subject formula with one filled example.
// Writes a single line to /output/entry.txt; gate allows 1 to 280 chars.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The structure does three jobs: the name proves it is personal, the
// trigger proves homework was done, and the 7-minute fix keeps the ask
// small enough to say yes to. The example mirrors the slots exactly so
// a sales rep can copy the pattern without thinking. Revised on a
// second pass: "7-min" stays hyphenated so it reads as one promise.
const line =
  "Formula: [Name], saw [trigger] at [Company]; 7-min fix for [pain]? Example: Maya, saw checkout drop at LoopCart; 7-min fix for abandoned carts?";

const limit = 280;
if (line.length < 1 || line.length > limit) {
  throw new Error(`subject formula is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("the formula must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not the formula we sent");
}
console.log(`cold-email subject verified: ${line.length}/${limit} chars`);
