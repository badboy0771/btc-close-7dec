# Bitcoin Closing Price on 7 December

[![make.fun](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/competitions/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/badboy0771/btc-close-7dec/rank.svg)](https://make.fun/competitions/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/badboy0771/btc-close-7dec/reward.svg)](https://make.fun/competitions/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

One exact Bitcoin price call and one sentence of reasoning for the
Binance BTC/USDT daily close on 7 December 2026.

## The call

**$43,600** — Buyers defend the $40,702 crash low after the -10% washout
and push back above the $43,512 24-hour VWAP, but the bounce stalls short
of the $44,500 breakdown shelf.

## How it works

`main.ts` (Node.js, stdlib only) holds the call as structured data — one
integer price plus one reasoning sentence — validates it, and writes the
entry text to `/output/entry.txt`.

```sh
node main.ts
cat /output/entry.txt
```

### Validation (the entry can never be written invalid)

- The call price must be a positive integer.
- It must sit inside the frame the levels draw: above the $40,702 crash
  low it claims held, above the $43,512 24h VWAP it claims buyers pushed
  back above, and below the $44,500 breakdown shelf that caps the bounce.
- The reason must be exactly one sentence, with no range or hedge words
  (`between`, `range`, `either`, `or around`, `about`, `around`).
- The finished entry must be 1–240 UTF-8 characters (this bounty's gate),
  not only whitespace, and must open with the single call price. The
  `$<number>` tokens after it are the levels the reason names — support,
  VWAP, resistance — not additional price calls.

### Determinism

The program takes no input and reads no live data at run time: the call
was fixed at build time from the live tape quoted below. Two runs produce
byte-identical output (verified: same sha256 on both runs).

## Price context at build time

Built 6 Dec 2026 ~03:44 WIB (5 Dec 20:44 UTC). CoinGecko: BTC $43,230,
-10.37% in 24h. Kraken XBT/USD 24h tape: open $45,432.70, high $46,172.30,
low $40,702.60, last $43,148.30, 24h VWAP $43,512.02, 24h volume ~27,463 BTC.
Binance's ticker is geo-blocked from this machine, so CoinGecko + Kraken
are the live sources.

### Why $43,600

Friday's -10% washout drove BTC to $40,702 and buyers stepped in there at
once — the low held on the first test, and the price is already back above
$43,000, grinding toward its 24h VWAP. A crash low that absorbs the panic
and gets reclaimed the same day rarely gives way to a fresh leg down into
the next daily close; the base case is a choppy grind that reclaims the
volume-weighted average and stalls under the breakdown shelf. With roughly
20 hours left to the 7 Dec close, the price has time to finish that grind,
but not the momentum to break $44,500: the washout burned the fast money,
and the bounce is dip-buying, not a trend reversal.

$43,600 is a deliberate, checkable number: just above the average price
the day's volume actually traded at ($43,512 VWAP), below the shelf where
the breakdown began ($44,500) — the exact band where a defended low meets
a capped bounce.

## Entry

```
$43,600 — Buyers defend the $40,702 crash low after the -10% washout and push back above the $43,512 24-hour VWAP, but the bounce stalls short of the $44,500 breakdown shelf.
```

174 characters, 1 sentence of reasoning, one exact price.
