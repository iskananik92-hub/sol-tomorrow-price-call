// SOL Tomorrow: The Sharpest One-Line Call (rewrite)
// Writes one sentence: an exact SOL/USD price call for tomorrow
// (2026-12-10) plus the single catalyst behind it.
// Fixed text, no network access, no environment secrets.
//
// Why this sentence wins — the three-part winner pattern:
//   1. Catalyst: the $59.50 break. SOL is already sitting on that line
//      (24h low $59.52), so the trigger is not hypothetical — one more
//      push and it gives way. Everything in the call hangs on that
//      single level breaking, which is what makes the prediction sharp
//      instead of vague.
//   2. Mechanism: forced selling by the longs who bought the $62 top.
//      Buyers twice failed to hold above $62, so the top is crowded
//      with trapped longs. Once $59.50 breaks, those longs are the fuel:
//      their stops sit just below the level, and each stop that fills
//      pushes price lower, tripping the next one.
//   3. Second twist: "sell into their own stops." The longs are not
//      beaten by an outside seller — they become the sellers. The call
//      closes on the irony that the very people who bet on the top are
//      the ones who drive the price down to $58.90.
// Grounding (2026-12-10 market data): SOL ~$59.60, down ~12% on the
// week, buyers twice failed above $62, 24h low $59.52. The $58.90
// target sits just below the $59.50 trigger, where the cascade of
// forced selling would land once the stops start firing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Picked from 6 drafted candidates (see prompt-build.txt): the $59.50
// break is the single catalyst, the forced selling of the longs who
// bought the $62 top is the mechanism, and "sell into their own stops"
// is the second twist. Grounded in 2026-12-10 market data: SOL ~$59.60,
// down ~12% on the week, buyers twice failed above $62, 24h low $59.52.
const CALL =
  "SOL closes tomorrow at $58.90 as the 12% weekly slide accelerates once $59.50 breaks, forcing the longs who bought the $62 top to sell into their own stops.";

// Gate: the entry must be UTF-8 text of 1 to 160 characters.
if (CALL.length < 1 || CALL.length > 160 || CALL.trim().length === 0) {
  throw new Error(`Call is ${CALL.length} characters; gate requires 1-160.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
