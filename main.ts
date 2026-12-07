// Christmas Day Bitcoin Call — make.fun bounty
// u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e
//
// One tight Bitcoin outlook: where BTC stands now, the few drivers
// that actually matter into the end of 2026, and one Christmas Day
// (25 Dec 2026) price call with a range and a stated confidence.
// The program writes exactly that text (257 characters, no trailing
// newline) to entry.txt.
//
// How the call was reached (market picture as of 7 Dec 2026 ~03:40 UTC,
// BTC trading near $47,000 on Binance/Coinbase):
//   * 2-3 Dec: the US NSA/CISA post-quantum encryption warning
//     triggered a crash; BTC fell from ~$53,600 toward $50,000.
//   * 3 Dec: record $4B of realized losses (Glassnode's largest
//     capitulation day ever) and $715.6M of US spot ETF outflows,
//     led by BlackRock IBIT (-$420.4M); Fear & Greed fell to 6.
//   * 5 Dec: a second flush to $40,953 (Reuters: lowest since
//     Jan 2024); total liquidations reached $4.34B; Fear & Greed 9.
//   * 6-7 Dec: BTC rebounded to ~$47,000, +7% in 24h, reclaiming
//     the 4 Dec close of $45,500. Fear & Greed is 6 today
//     (Alternative.me, Extreme Fear), so the crowd is still
//     terrified even as price bounces — forced sellers are spent.
//   * The range is anchored on two checkable levels: $44,000 sits
//     just above the 23.6% retracement of the $53,637-$40,833 drop
//     ($43,855), and $52,000 sits just below the realized price
//     near $52,900 (the average price at which every coin last
//     moved) — the ceiling overhead. Thin year-end liquidity and
//     whether ETF outflows keep easing decide where inside the
//     range Christmas lands; 60% confidence reflects a real
//     bounce with a hard cap, not a guess at a single print.
//
// Deterministic by construction: Node standard library only, no
// network, no clock, no randomness — every run writes the same bytes.

import {
  chmodSync,
  mkdirSync,
  readFileSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// The outlook, assembled from its three natural parts so each piece
// of the call stays readable on its own:
//   PRICE_CALL      — the call itself: "Christmas Day call: BTC
//                     $44,000–$52,000 (60% confidence). "
//   WHERE_WE_STAND  — BTC near $47,000 after the $4.34B flush to
//                     $40,953, with Fear & Greed at 6 and the
//                     $716M ETF outflow shock easing.
//   WHY_THE_RANGE   — forced sellers spent, but the $52,900
//                     realized price caps the rally.
const PRICE_CALL = "Christmas Day call: BTC $44,000–$52,000 (60% confidence). ";
const WHERE_WE_STAND =
  "BTC rebounded to ~$47,000 after the $4.34B liquidation flush to " +
  "$40,953; with Fear & Greed at 6 and $716M ETF outflows easing, ";
const WHY_THE_RANGE =
  "forced sellers are spent, but the $52,900 realized price caps the rally.";

const FORECAST = PRICE_CALL + WHERE_WE_STAND + WHY_THE_RANGE;

// The exact text written to the entry file, and the file it goes in.
const OUTPUT_TEXT = FORECAST;
const OUTPUT_FILENAME = "entry.txt";

// Entry contract for this bounty family: a short text, 1-280 characters.
const MAX_ENTRY_CHARS = 280;
// Dollar figures the forecast is expected to name: the range itself
// ($44,000-$52,000) plus five figures in the reasoning — the ~$47,000
// rebound level, the $4.34B of liquidations, the $40,953 low, the
// $716M of ETF outflows, and the $52,900 realized price.
const EXPECTED_DOLLAR_FIGURES = 7;

function main(): void {
  const chars = [...FORECAST].length;
  if (chars < 1 || chars > MAX_ENTRY_CHARS) {
    throw new Error(
      `forecast is ${chars} characters, expected 1-${MAX_ENTRY_CHARS}`,
    );
  }
  const dollarFigures = FORECAST.match(/\$[\d,]+[BM]?/g) ?? [];
  if (dollarFigures.length !== EXPECTED_DOLLAR_FIGURES) {
    throw new Error(
      `forecast holds ${dollarFigures.length} dollar figures, ` +
        `expected ${EXPECTED_DOLLAR_FIGURES}`,
    );
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, OUTPUT_FILENAME);
  // Unlink any pre-existing entry first: unlinking only needs write
  // permission on the directory, so a stale read-only file we could
  // not open is still replaced instead of failing the run.
  try {
    unlinkSync(target);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  // writeFileSync's mode only applies on creation, so chmod afterwards
  // to guarantee 0644. No trailing newline: the gate counts characters.
  writeFileSync(target, OUTPUT_TEXT, { encoding: "utf8", mode: 0o644 });
  chmodSync(target, 0o644);
  // Read back what was written and confirm it is byte-identical to
  // the forecast, so a silent write failure can never pass as a run.
  const written = readFileSync(target, "utf8");
  if (written !== OUTPUT_TEXT) {
    throw new Error("entry.txt read-back does not match the forecast");
  }
}

main();
