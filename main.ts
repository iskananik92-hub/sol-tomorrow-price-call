// SOL Tomorrow: The Sharpest One-Line Call
// Writes one sentence: an exact SOL/USD price call for tomorrow
// (2026-12-10) plus the single catalyst behind it.
// Fixed text, no network access, no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "SOL tags $64.50 tomorrow as perp shorts who faded today's bounce cover into the $63.85 seven-day midpoint, forcing market makers to buy spot to hedge.";

// Gate: the entry must be UTF-8 text of 1 to 160 characters.
if (CALL.length < 1 || CALL.length > 160 || CALL.trim().length === 0) {
  throw new Error(`Call is ${CALL.length} characters; gate requires 1-160.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
