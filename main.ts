// BTC Tomorrow: The Sharpest One-Line Call
// One sentence, written to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt).
// Spot sits near $48,050 after a +2.9% day; the call is a close
// above spot tomorrow, driven by short liquidations on Hyperliquid.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "BTC/USD closes tomorrow above spot at $48,750 as a spike in " +
  "Hyperliquid short liquidations forces late bears to chase.";

// Guard the published gate exactly — UTF-8 text of 1 to 160
// characters, one line, not only white space.
if (LINE.trim().length === 0 || LINE.length > 160 || /[\r\n]/.test(LINE)) {
  throw new Error(`entry must be one line of 1-160 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
