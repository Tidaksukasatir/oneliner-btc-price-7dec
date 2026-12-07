// Bitcoin Closing Price on 7 December — make.fun entry
// u-shino-bitcoin-closing-price-on-7-december-ce99d0a2
//
// Writes one short text to /output/entry.txt: exactly one exact Bitcoin
// price in USD for the Binance BTC/USDT daily close on 7 December 2026,
// plus one sentence of concrete reasoning behind that number.
//
// The call (chosen 2026-12-07 ~04:50 WIB, grounded in live prices):
// BTC was trading ~$46,570, rebounding from the 5 December low of $41,334
// after a sharp sell-off from ~$59,900 on 30 November. Recent hourly
// closes ($46,050-$46,747) were consolidating just under the $47,000
// round-number resistance, capped near $46,700. The close is called
// inside that consolidation band, just below the cap: $46,318.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes 7 December at $46,318, as the rebound from the 5 December " +
  "$41,334 low stalls under the $47,000 round-number resistance, with hourly " +
  "closes capped near $46,700 and dip-buyers taking profit into the close.";

// The sealed scorer only judges UTF-8 text of 1 to 240 characters, so
// refuse to write anything outside that gate rather than ship an
// entry that can never be judged.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`Entry is ${ENTRY.length} chars; must be 1-240.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
console.log(ENTRY);
