# External review (pass 2) — 2026-12-23 (fix-pass verification)

*Generated at the user's request via the Claude Code CLI (read-only; the reviewer modified nothing), ~11:15 MST Dec 23. Verifies the pass-1 fix pass against review-2026-12-23-wpsr.md and hunts for regressions.*

## (a) Summary

**Nine of the eleven prior findings are resolved. #1 and #10 are only partly fixed, and there are no blockers.**
- **#10:** the map fix changed only the aria-label, so it now contradicts the visible map.
- **#1:** the wrong "first straight daily drop" wording is gone, but its replacement is ungrammatical after a one-day run.
- **#4:** the relabel works, but the reason logged for it is wrong. The East Coast stock figure is in the archived PDF.
- **#11:** I read the archived `overview.pdf`, and the ingested WPSR figures match it. That closes the independent-check gap.

All the statistics you asked me to recompute are correct.

## (b) Findings

**1. MINOR (regression, fix before deploy): `index.astro:577` vs `:615`, `:617`, `:625`. The map's aria-label no longer matches the map.**
- **Evidence:** the aria-label says Hormuz "is labeled with" 9.8M through Dec 21, 43% below pre-war. The visible label still says "9.9M b/d · 42% below pre-war", and the caption says "through Dec 16… (AFP, Dec 19)". They agreed before the fix.
- **Fix:** update the visible label, caption and comment to 9.8M / 43% / Dec 21, and cite Kpler's Dec 23 briefing instead of AFP. The archived text supports this (9,816 of 17,143 kbd).

**2. MINOR (fix before the next unattended `apply`): `daily-update.mjs:502`, `:507`, `:516`. One-day runs produce bad grammar.**
- **Evidence:** running the real function gave:
  - "after one straight daily rises"
  - "the first rise after one straight daily drops"
  - "the first rise after one straight drops"
- **Likelihood:** this pattern has already occurred in the plotted history, twice for diesel and three times for gasoline. No current site note is affected.
- **Fix:** when `run.n === 1`, use "after a one-day rise" or "after a one-day drop". Add that case to the regression suite.

**3. MINOR: `logs/2026-12-23.md:303-305`, `:272`, WPSR `provenance.json:7`, and the WPSR addendum in `judgment-history.md`. The records wrongly say East Coast distillate stocks are unavailable.**
- **Evidence:** page 5 of `overview.pdf` (Table 2, Stocks) lists East Coast (PADD 1) distillate at **27.5M**, against 26.3M a week earlier and 28.5M a year earlier.
- **Fix:** correct the log and provenance, and append a correction to judgment-history. "US distillate" is still a valid label. You could also restore the clause: "East Coast stocks rose 1.2M to 27.5M."

**4. NIT: `index.astro:978` and `crisis.ts:963`. The SPR pace is slightly high.**
- **Evidence:** the site says about 530,000 b/d, calculated from the rounded 3.7M. EIA's Table 1 gives **523,000 b/d**, or about 3.66M for the week.
- **Related:** the −3.708M change is correct arithmetic, but it subtracts a rounded level from an exact one. Don't record it as an exact draw.
- **Fix:** use "about 520,000", and update the `crisis.ts:647` comment and the records' 0.53 pace.

**5. NIT: `research/SUMMARY.md:19`, `:121`, `:145`. The body is out of date.**
- **Evidence:** it still gives the w/e Dec 11 SPR as the latest, ~257.7M and ~17 days to the floor, and the Dec 18 report as due "TODAY". The header has the new data.
- **Fix:** update those lines. The header also names both `f4384e4f` and `2ed2ad5d` as staging, so mark the first superseded.

**6. NIT: WPSR `provenance.json:48`. The old 2025 average remains.**
- **Fix:** change "2025 avg 90.6%" to 90.7%.

**7. NIT: `crisis.ts:954`. "The monitor's revised advisory" is unclear.**
- **Fix:** "four crew missing, according to UKMTO (Djibouti said seven)". This also removes a straight apostrophe from an otherwise curly string.

**8. NIT: `daily-update.mjs:509`. A diesel price that ties the record reads "$0.00 below the … record".**
- **Fix:** add a "matching the record" case.

## (c) Checked and clean

**Recomputed statistics**

| Claim | Result |
|---|---|
| 2025 utilization average | 90.741%, n=51 → 90.7% |
| 2026 utilization average | 94.025%, n=51 → 94.0% |
| 2026 above 2025 | 49 of 51 weeks (exceptions: Jul 31 and Aug 7) |
| Commercial crude vs year ago | −0.358% → 0.4% below |
| SPR, Dec 11 to Dec 18 | −3.708M (see finding 4) |

- **WPSR source check:** SPR, commercial crude, distillate, utilization, crude runs and the year-ago figures all match. The `overview.pdf` and `table0.pdf` checksums match provenance.
- **`aaaNoteFor`:**
  - Record after a gap, tiny record, 0.0¢ move, flat, missed day, empty series and multi-day runs all behave as intended.
  - It reproduces 11 of the 12 latest AAA notes. The exception is gasoline on Dec 18: 0.6¢ computed, 0.7¢ typed. The exact move is 0.65¢, so this is a rounding tie.
- **Quoting:** `crisis.ts` imports cleanly in Node, and I saw no broken strings in the `index.astro` diff.
- **Other fixes:** #2, #3 and #5–#9 are present in the code or records. The Lilac figures match the site's Dec 16 note and the recorded UKMTO update.
- **Share card:** shows Day 297 and December 22, consistent with `DATA_AS_OF`.

**Not verified**
- Web search was denied, so I couldn't confirm the Dec 30 release date, the 94.8% point (2025-12-12), or the Lilac counts at source.
- The exact 424.822 and 263.108 values match the PDF only to one decimal.
- I didn't run a build or check staging. The build, lint and staging passes are the log's claims.

## Deploy verdict

**Yes, the current working tree is safe to deploy to production.** I found no wrong plotted data and nothing that should break the page. I'd still fix the map mismatch (#1) first, since it's a quick edit to public copy, then rebuild and recheck staging. Fix #2 before the next automated AAA update; the rest can follow.

I modified no files, so this review isn't saved in the repo and the handoff file still needs these findings.
