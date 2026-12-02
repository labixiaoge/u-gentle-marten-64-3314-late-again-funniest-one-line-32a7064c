// Late Again: Funniest One-Line Excuse
// program/v1 entry: writes a single excuse line to /output/entry.txt.
// Deterministic, no network, no input: the same line on every run.
// The file holds exactly the line — no trailing newline — so the
// gate sees 106 characters of UTF-8 text, inside the 1-159 limit.
//
// Why this line: it reads as a real excuse told to a boss with a
// straight face ("Sorry I'm late — I got stuck behind ..."), lands
// its laugh in the words themselves, and uses a premise the rest of
// the field is unlikely to use — a funeral procession for a traffic
// cone, held up by politeness — instead of the alarm, the traffic
// or the dog. The joke is the clash between the solemn occasion
// and the worthless object being mourned, plus the narrator being
// too polite to overtake a cone: deadpan, one image, no setup,
// nothing after it to explain it. It stays tight at 106 chars,
// well under the 160 cap, so nothing is bolted on to fill the line.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — I got stuck behind a funeral procession for a traffic cone, and it felt rude to overtake.";

// Enforce the bounty gate (1-159 characters, single line, not blank)
// so a bad line fails loudly here instead of at judging time.
const chars = [...LINE].length;
if (chars < 1 || chars > 159) {
  throw new Error(`entry must be 1-159 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
