// Christmas Day Bitcoin Call — u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e
// Writes one fixed analysis text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node stdlib only (node:fs, node:path). No network, no dependencies.
// All figures were researched live on 7 Dec 2026 — see research.md for
// the source of every number. The program does NOT fetch anything at runtime:
// the grader runs with no network, so the text is a literal.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Bitcoin is $48,300 on 7 Dec, up 10% in a day after a $42,000 low on 4 Dec, yet down 38% in 30 days. Three drivers decide Christmas. (1) The ETF bid is gone: US spot ETFs lost $1.38bn in December's first 4 sessions, after a record $5.78bn outflow in November; IBIT alone shed $1.13bn. (2) Supply flooded in, leverage flushed out: 98,270 BTC hit exchanges on 3 Dec, the most since Nov 2022, yet the $42,000 low held; funding went negative on 5 Dec, first time since May, and open interest is lowest since Dec 2024. (3) The Fed decides on 9 Dec, with an 81% chance of a hike to 4.00-4.25%. Assumes the hike is priced in; ETF selling slows. Wrong if BTC closes under $42,000 or one ETF session loses $1bn-plus; then $38,000. Call: $50,000 on Christmas Day 2026, range $44,000-$56,000, 55% confidence.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt: ${TEXT.length} chars, ${Buffer.byteLength(TEXT, "utf8")} bytes`);
