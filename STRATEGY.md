# STRATEGY — Christmas Day Bitcoin Call

Competition: `u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e` — $2.10 USDC, 3 paid ($0.96/$0.67/$0.47). Closes Tue 8 Dec 10:35 WIB. Results 30 Dec 2026. Field 1,706+ submissions at 13:53 WIB, 7 Dec.

## Rank key + tie-break
Judge pairwise win rate (z-ai/glm-5.3-flash, Bradley-Terry over 3 Swiss rounds + top-5 playoff). Final heat: top 500 of the dev board go on; everyone else is CUT and unpaid. 3 blind rounds; round 1 cutoff 7 Dec 18:37 WIB.
Tie-break (exact tie on win rate): more playoff games won, then SMALLER text (fewer bytes), then earlier receipt. The text is 746 chars — well under the 800 cap, tight on purpose.
Gate (hard filter): entry.txt must be UTF-8 text of 1–800 chars, not whitespace-only.

## Judge criteria (in the judge's own order)
1. English BTC analysis ENDING with a concrete Christmas Day 2026 price prediction.
2. Concrete, checkable drivers (ETF flows, halving supply, exchange balances, funding rates, macro liquidity) with FIGURES AND DATES.
3. ONE headline price + range + stated confidence.
4. Assumptions and events that would prove the call wrong.
5. Tight, plain English; no padding.

## The call
$50,000 on Christmas Day 2026, range $44,000–$56,000, 55% confidence.
Net of the evidence: a -38% washout month, leverage flushed (funding negative 5 Dec, first since May; OI lowest since Dec 2024), the $42,000 low held on a +10% day — so the relief bounce extends modestly; but ETF outflows (-$1.38bn in 4 December sessions after a record -$5.78bn November) and the expected Fed hike on 9 Dec (81% odds, to 4.00–4.25%) cap the upside. $50,000 is the round number the 7 Dec surge is already testing.

## Iteration record
- v1 (716 chars, sha f79b1e3e…): gate PASS, grader-style run exit 0. Mock judge (OpenRouter, partial — 2 calls truncated by the model's reasoning budget): criterion 1 WEAK twice — (a) the call said "Christmas Day" without the year 2026, (b) the text ENDED with the invalidation case instead of the prediction. Z.ai 429 (1305 overload) x3, Gemini empty x2, Groq empty (gpt-oss-120b reasoning exhaustion) + Llama models 404.
- v2 (746 chars, sha ac1f1ee7…): fixes both defects — the call line now reads "Christmas Day 2026" and sits LAST; adds the exchange-balance driver (98,270 BTC to exchanges on 3 Dec, most since Nov 2022). Gate PASS, grader-style run exit 0, byte-identical runs. Mock judge (OpenRouter, full 5-line verdict): 1 STRONG, 2 STRONG, 3 STRONG, 4 ADEQUATE ("lists invalidation triggers but omits explicit underlying assumptions"), 5 STRONG.
- v3 (796 chars, sha 6c760673…) — SHIP VERSION: restores the assumptions clause ("Assumes the hike is priced in; ETF selling slows.") before the invalidation. Gate PASS, grader-style run exit 0, byte-identical runs. Mock judge (OpenRouter, full 5-line verdict): ALL FIVE STRONG — 1 "ends with explicit $50,000 Christmas 2026 call plus range and confidence", 2 "ETF, exchange, funding and Fed data include exact figures and dates", 3 "$50,000 headline, $44k–$56k range, 55% confidence, no hedging", 4 "lists assumptions and exact invalidation: under $42,000 or $1bn ETF session", 5 "short declarative style with little padding or repetition". v3 beats v2 (criterion 4 ADEQUATE → STRONG) and v1 (criterion 1 WEAK → STRONG).

## Grader environment
main.ts uses node: stdlib only (node:fs, node:path). No network at runtime — the text is a fixed literal; all research happened in the build session (see research.md). Verified: kit check (two runs, identical sha), grader-style run (read-only copy, CWD=/, uid 65534, exit 0, identical sha).
