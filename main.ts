// Bitcoin Closing Price on 7 December: One Number, One Reason
// Entry program for make.fun competition
// u-shino-bitcoin-closing-price-on-7-december-ce99d0a2
//
// Target: Binance BTC/USDT daily close on 7 Dec 2026.
//
// ---- Live price context at build time (6 Dec 2026 03:44 WIB / 5 Dec 20:44 UTC) ----
// CoinGecko simple price: BTC $43,230, -10.37% in 24h.
// Kraken XBT/USD 24h tape: open $45,432.70, high $46,172.30,
// low $40,702.60, last $43,148.30, 24h VWAP $43,512.02,
// 24h volume ~27,463 BTC. Binance's own ticker is geo-blocked
// from this machine, so CoinGecko + Kraken are the live sources.
// The tape tells one story: a -10% washout drove the price down
// to $40,702 on Friday and buyers stepped in there at once —
// the low held on the first test, and the price is already back
// above $43,000, grinding toward its 24h VWAP. A crash low that
// absorbs the panic and gets reclaimed the same day rarely gives
// way to a fresh leg down into the next daily close; the base
// case is a choppy grind that reclaims the volume-weighted
// average and stalls under the breakdown shelf, not a retest
// of $40,702. With roughly 20 hours left to the 7 Dec close,
// the price has time to finish that grind, but not the momentum
// to break $44,500: the washout burned the fast money, and the
// bounce is dip-buying, not a trend reversal.
//
// ---- Levels that frame the call ----
//   crashLow    $40,702  intraday low of the crash day (Kraken 24h low)
//   vwap24h     $43,512  24-hour volume-weighted average price
//   resistance  $44,500  breakdown shelf / top of the bounce zone
//   call        $43,600  close: just above VWAP, below the breakdown shelf
//
// The call sits just above the 24h VWAP and well under resistance:
// high enough to say dip buyers won the day and held the low,
// low enough to admit the bounce runs out of fuel before $44,500.
// It is a deliberate, checkable number: above the average price
// the day's volume actually traded at, below the shelf where the
// breakdown began — the exact band where a defended low meets a
// capped bounce.

import { mkdirSync, writeFileSync } from "node:fs";

// ---------------------------------------------------------------------------
// The call, as data. Exactly one price, exactly one reasoning sentence.
// ---------------------------------------------------------------------------

interface PriceCall {
  /** Single exact USD price for the 7 Dec 2026 daily close. */
  priceUsd: number;
  /** One sentence naming a concrete level / catalyst / flow / pattern. */
  reason: string;
}

const LEVELS = {
  crashLow: 40702,
  vwap24h: 43512,
  breakdownResistance: 44500,
} as const;

const CALL: PriceCall = {
  priceUsd: 43600,
  reason:
    `Buyers defend the $${LEVELS.crashLow.toLocaleString("en-US")} crash low after the -10% washout ` +
    `and push back above the $${LEVELS.vwap24h.toLocaleString("en-US")} 24-hour VWAP, but the bounce ` +
    `stalls short of the $${LEVELS.breakdownResistance.toLocaleString("en-US")} breakdown shelf.`,
};

function formatPrice(usd: number): string {
  if (!Number.isInteger(usd) || usd <= 0) {
    throw new Error(`call price must be a positive integer, got ${usd}`);
  }
  return `$${usd.toLocaleString("en-US")}`;
}

function countSentences(text: string): number {
  return text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
}

// ---------------------------------------------------------------------------
// Validation: the gate only accepts 1-240 UTF-8 chars, not only whitespace,
// with exactly one call price and one sentence of reasoning. Enforce every
// part of that here so a bad entry can never be written.
// ---------------------------------------------------------------------------

// Words that would turn a single call into a range or a hedge. The reason
// deliberately contains none of them; the "-" in "24-hour" is a hyphen in
// a compound adjective, not a price range, so it is not on this list.
const BANNED_RANGE_WORDS = ["between", "range", "either", "or around", "about", "around"];

function validateCall(call: PriceCall): void {
  // The call must sit inside the frame the levels draw: above the crash
  // low that held, above the 24h VWAP it claims buyers reclaimed, and
  // below the breakdown shelf that caps the bounce. A call outside that
  // frame would contradict its own reason.
  if (call.priceUsd <= LEVELS.crashLow) {
    throw new Error(
      `call ${call.priceUsd} is at/below the crash low ${LEVELS.crashLow} ` +
        `it claims held`,
    );
  }
  if (call.priceUsd <= LEVELS.vwap24h) {
    throw new Error(
      `call ${call.priceUsd} is at/below the 24h VWAP ${LEVELS.vwap24h} ` +
        `it claims buyers pushed back above`,
    );
  }
  if (call.priceUsd >= LEVELS.breakdownResistance) {
    throw new Error(
      `call ${call.priceUsd} is at/above the resistance ${LEVELS.breakdownResistance} ` +
        `it claims caps the bounce`,
    );
  }
  const sentences = countSentences(call.reason);
  if (sentences !== 1) {
    throw new Error(`reason must be exactly 1 sentence, got ${sentences}`);
  }
  for (const word of BANNED_RANGE_WORDS) {
    if (call.reason.toLowerCase().includes(word)) {
      throw new Error(`reason must not contain a range/hedge word: ${word}`);
    }
  }
}

function validateEntry(text: string, call: PriceCall): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`entry is ${chars} chars, must be 1-240`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // The entry must open with the single call price. The "$<number>" tokens
  // after it are the levels named in the reasoning sentence (crash low,
  // 24h VWAP, breakdown shelf), which the rules explicitly ask the reason
  // to name — they are levels, not additional price calls, and the call
  // price is first and unambiguous.
  const priceTokens = text.match(/\$\d[\d,]*/g) ?? [];
  if (priceTokens.length === 0 || priceTokens[0] !== formatPrice(call.priceUsd)) {
    throw new Error(`entry must open with the single call price ${formatPrice(call.priceUsd)}`);
  }
}

function buildEntry(call: PriceCall): string {
  return `${formatPrice(call.priceUsd)} \u2014 ${call.reason}`;
}

// ---------------------------------------------------------------------------
// Run: validate the call, build the entry, validate the text, write it.
// ---------------------------------------------------------------------------

validateCall(CALL);
const ENTRY = buildEntry(CALL);
validateEntry(ENTRY, CALL);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

console.log("Bitcoin Closing Price on 7 December — entry written to /output/entry.txt");
console.log(`  call price : ${formatPrice(CALL.priceUsd)} (Binance BTC/USDT daily close, 7 Dec 2026)`);
console.log(`  support    : ${formatPrice(LEVELS.crashLow)} crash-day low / ${formatPrice(LEVELS.vwap24h)} 24h VWAP`);
console.log(`  resistance : ${formatPrice(LEVELS.breakdownResistance)} breakdown shelf`);
console.log(`  length     : ${[...ENTRY].length} chars (limit 240), ${countSentences(CALL.reason)} sentence(s) of reasoning`);
console.log(`  entry      : ${ENTRY}`);
