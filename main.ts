// loading-tip-1212 — make.fun entry for "Funniest Loading Screen Tip for Real Life Wins"
// Writes the single entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// Deterministic: the same line, byte for byte, on every run.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tip: your laundry is not a background task — it will not finish while you watch the inbox refill. Fold one thing. Just one.";

// The brief caps the tip at 25 words: count them here before writing so a
// future edit that adds a word fails loudly instead of entering over-long.
const WORDS = LINE.split(/\s+/).filter(Boolean).length;
if (WORDS > 25) throw new Error(`tip is ${WORDS} words, over the 25-word limit`);

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const DEST = join(OUT_DIR, "entry.txt");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(DEST, LINE, "utf8");
chmodSync(DEST, 0o644);
console.log(`wrote ${DEST} (${LINE.length} characters)`);
