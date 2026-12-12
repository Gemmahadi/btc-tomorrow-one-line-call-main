// BTC Tomorrow: The Sharpest One-Line Call
// One sentence, written to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt).
//
// The setup this morning (13 Dec 2026, ~05:30 WIB): BTC spot near
// $48,050, up about 2.9% in 24 hours, with the day's high at
// $48,288. Shorts are the fuel: roughly $22M of Hyperliquid BTC
// shorts were liquidated in the last 24 hours against almost no
// long liquidations, and a fresh cluster of short liquidation
// levels sits just overhead near $48,300. Friday's spot ETF flow
// was an outflow, so the catalyst is not ETF demand; it is late
// bears being forced to buy back. The call: tomorrow closes above
// spot at $48,750, through that cluster, as the squeeze extends.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised pass: name the flows figure instead of a vague "spike",
// and put the exact close first so the level and direction land
// in one glance.
const beats = [
  "BTC/USD closes tomorrow at $48,750, above spot,",
  "as $22M in Hyperliquid short liquidations forces late bears to chase.",
];

const LINE = beats.join(" ");

// Guard the published gate exactly — UTF-8 text of 1 to 160
// characters, one line, not only white space.
if (LINE.trim().length === 0 || LINE.length > 160 || /[\r\n]/.test(LINE)) {
  throw new Error(`entry must be one line of 1-160 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
