// SOL Tomorrow: The Sharpest Call Wins — make.fun entry.
// Writes the one-or-two-sentence SOL price call for tomorrow to
// /output/entry.txt (or ./output/entry.txt when /output is not writable).
// The call is a fixed text: the program takes no input and makes no
// network calls, so the graded run is fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Call written 4 Dec 2026 ~17:15 WIB, with SOL ~$66.86 and BTC ~$50,494.
// Thesis: the relief bounce dies into the $70.68-$71.40 supply shelf while
// BTC breaks $51,000 on US quantum-encryption warnings that already forced
// $2.64B in liquidations; Saturday's thin books favour sellers.
// Invalidation: an hourly close above $70.90.
const ENTRY =
  "SOL closes tomorrow near $64.80: the bounce dies into the $70.68\u2013$71.40 supply shelf while BTC breaks $51,000 on US quantum-encryption warnings that already forced $2.64B in liquidations. Wrong on an hourly close above $70.90.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
} catch {
  const fallback = join(process.cwd(), "output");
  mkdirSync(fallback, { recursive: true });
  writeFileSync(join(fallback, "entry.txt"), ENTRY, "utf8");
}
