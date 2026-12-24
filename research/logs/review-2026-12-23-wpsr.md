# External review — 2026-12-23 (WPSR ingestion pass)

*Generated at the user's request via the Claude Code CLI (read-only; no files modified by the reviewer), ~11:00 MST Dec 23. Covers the Dec 23 morning pass + the external-review response + the daily-update.mjs tooling fix + the WPSR w/e Dec 18 ingestion. The morning pass was separately reviewed in review-2026-12-23.md.*

I found no blockers. One code issue matters before the new note generator runs unattended, and a few smaller consistency gaps should be fixed before the WPSR data goes to prod.

## (a) Summary

All the new WPSR arithmetic checks out (259.4 vs 263.1 = −3.7M; 423.3 vs 422.481 = +0.8M; 98.2 vs 96.9 = +1.3 pt; 115.0 vs 113.3 = +1.7M), and so do the Brent, WTI and AAA moves, streak counts, gap-to-record figure and crack-spread pairings. The figures agree across the stats cells, series, prose, aria-labels, provenance key figures and the records. The archive checksums for WPSR, Kpler and UKMTO match their provenance files. The streak counter in `aaaNoteFor` has no off-by-one. But the diesel branch prints "the first straight daily drop" on any drop that follows a rise or a flat day, and that will publish without anyone retyping it. The other findings are consistency gaps: the 2025 comparison series weren't extended, one trigger still names the East Coast after its East Coast data was removed, a Lilac crew-count disagreement is unresolved, and a few record entries are stale.

## (b) Findings

**1. MAJOR — `site/scripts/daily-update.mjs:491-494` — the diesel decline note says "the first straight daily drop".**
- **Evidence:** if the series before the new point ended on a rise or a flat day, `trailingRun` returns `up` or `flat`, so `n = 0 + 1` and the note reads "…, the first straight daily drop; $X below the Sep 22 record". The gasoline branch avoids this by giving declines no streak wording. The old hand-typed diesel notes used "down $0.0052 after five straight rises" (crisis.ts:456). Diesel is on a 17-day losing streak, so the first drop after the next rise will hit this case automatically.
- **Fix:** when `n === 1`, emit `…from ${priorStr} after ${cardinal(run.n)} straight daily rises; $X below…` for an up run, or no streak clause for a flat one.

**2. MINOR — `daily-update.mjs:482` — a missed day or flat print skips record detection and drops the change.**
- **Evidence:** the `gap !== 1 || delta === 0` early return runs before the record check. A record diesel print after a missed AAA day would read "AAA release, Dec 24", not "AAA record".
- **Related:** `toFixed(1)` on a move under 0.05¢ prints "down 0.0¢".
- **Fix:** move the record check above the gap guard, and treat a move that rounds to 0.0¢ as flat.

**3. MINOR — `crisis.ts:928` and `crisis.ts:721` — the 2025 comparison series stop one or two weeks short.**
- **Evidence:** `usRefineryUtil2025` ends at 2025-12-05 and `commercialCrude2025` ends at 2025-12-12. Both 2026 lines now run to Dec 18.
- **Effect on copy:**
  - The refinery aria-label cites a year-ago reading of 94.6% (Dec 19, 2025) that isn't plotted.
  - The commercial-crude copy cites "0.4% below year-ago" against 424.8, which isn't plotted either.
  - The refinery averages (94.0% vs 90.6%) cover different spans: 51 weeks against 49.
- **Precedent:** earlier passes kept the 2025 series in step ("to match the 2026 line", crisis.ts:924).
- **Fix:** add `commercialCrude2025` 2025-12-19 = 424.8 and `usRefineryUtil2025` 2025-12-19 = 94.6, both from the archived overview.pdf year-ago column. Also add 2025-12-12 if a source has it, then recompute the 2025 average.

**4. MINOR — `crisis.ts:971` — the cascade row is labeled "US East Coast", but its trigger no longer mentions the East Coast.**
- **Evidence:** the East Coast 26.3M clause was removed because summary.txt has been retired.
- **Fix:** relabel the row "US distillate", or restore an East Coast figure from overview.pdf Table 2 (PADD 1) if it's there.

**5. MINOR (records disagree; not verified) — Lilac crew count.**
- **Evidence:** the site says "four crew missing" (crisis.ts:112, 113, 949). The log (line 42) and the SUMMARY header say "19 of 26 crew rescued, 7 missing" (AP).
- **Status:** I didn't check the sources, so this isn't a confirmed error.
- **Fix:** reconcile against the latest AP/UKMTO report, then update either the site or the records.

**6. MINOR — `crisis.ts:956` — the "Dec 23" watch group now describes a report already out.**
- **Evidence:** the group is meant for upcoming items, and the cascade date line lost its "next:" report date.
- **Fix:** move the item into the dated or "since" group, and add the next WPSR date (holiday week; confirm Dec 30 or 31).

**7. MINOR — `crisis.ts:646` — the w/e Dec 11 SPR level is still the rounded 263.1.**
- **Evidence:** the log uses 263.108M as the draw-rate baseline (log:21, 131). The provenance says unfiltered wstk queries work and reach w/e Dec 11, so the exact WCSSTUS1 value is probably available.
- **Fix:** replace it with 263.108 if the API confirms. The −3.7M change stays the same (−3.708).

**8. MINOR (records) — stale lines in the Dec 23 log and judgment history.**
- **Log line 76** still says "the Yahoo BZ=F bar matches" for Brent, but BZ=F tracks the March contract.
- **Log lines 150–151** give the stats-cell source as "(Yahoo BZ=F; GlobalSecurity)". The code says "(Bloomberg)".
- **Log line 71** gives WTI as "+$2.40, +2.9%".
- **judgment-history.md**, in the main Dec 23 entry, still says "Slavyansk Eco's confirmed Nov 26 hit is still NOT on the struck list… count 22→23". Only the addendum corrects it.
- **SUMMARY.md header** lists "open: the prod green light" after saying prod was deployed. It's unclear that the open item is now the WPSR data.
- **Fix:** strike through or annotate those lines in place, and change the SUMMARY item to "prod green light for the WPSR data (f4384e4f)".

**9. NIT — typography in new copy.**
- **Curly apostrophes:** three new strings use U+2019 instead of U+0027:
  - "it’s" in the index.astro Brent intro.
  - "series’" and "contract’s" in the Brent aria-label.
  - "Israel’s", "We’re" and "Iran’s" in the Eisenkot watch item.
- **Mixed baseline:** the neighbouring copy is mixed. The other watch items and the old Brent intro were already curly, and crisis.ts has 20 curly to 151 straight apostrophes.
- **New straight copy:** the new Brent and WTI notes and the `aaaNoteFor` output use straight apostrophes, as you specified.
- **Fix:** if straight is the house rule, normalize the new strings, and consider a lint. Also "it’s" reads informally; "it was" or a restructured sentence would fit better.
- **Em dashes** are U+2014 throughout. ✓

**10. NIT — wording and stale comments.**
- `crisis.ts:591`: "(261.0M) (EIA)" has double parentheses. Suggest "below the May 1982 level of 261.0M (EIA)".
- index.astro SPR prose: "below the May 1982 level, when it ended the month at 261.0 million" is awkward.
- The Brent Dec 22 note (crisis.ts:116) has "Dec 21's 90.61" without a $. It also includes a Dec 23 event ("Prices fell on Dec 23…") with no source.
- `index.astro:2089` endpoint comment still reads "2026 ends 422.5 (w/e Dec 11)".
- The refinery header comment at crisis.ts:861-863 still says "peak 98.0".
- The map aria-label at index.astro:577 still shows Kpler clearance "through Dec 16, 9.9M, 42% below". Dec 23's edition gives 9,816 kbd through Dec 21 (about 43% below).

**11. NIT (process) — the WPSR ingest isn't covered by a review handoff.**
- **Evidence:** `review-2026-12-23.md` covers the morning pass only and has no WPSR entries. The WPSR figures haven't had an independent check.
- **What this review covered:** I couldn't render the PDFs here (poppler isn't installed), so I didn't re-read 259.4, 423.3, 96.9, 98.2, 115.0, 118.7 or 94.6 from the source. Only the checksums are confirmed.
- **Fix:** have someone read the archived overview.pdf before the prod deploy.

## (c) Checked and clean

- **Arithmetic:**
  - SPR: −156.0M from 415.4M; 3.7M/7 ≈ 530k b/d.
  - Commercial crude: 423.3/424.8 = −0.35%.
  - Distillate: 115.0/118.7 = −3.1%.
  - Refinery: 98.2 is the 2026 maximum (the old peak was 98.0 on Aug 28); the new 51-week average is about 94.0; crude runs 17,483 − 313 ≈ 17.2M the week before.
  - Draw rate: 257.1M on Dec 23, about 13 days to 250M (~Jan 5).
- **Brent:** +3.29 (+3.63%); fifth straight gain (83.17 → 93.90); highest since Dec 2 (Dec 3–21 maximum 92.94); +24% over pre-war.
- **WTI:** +2.67 (+3.27%), with the $2.40 move across the contract roll disclosed.
- **AAA:** gasoline +0.86¢; diesel −1.40¢, 17th straight drop, $1.523 below the record.
- **Crack pairings:** 125.9 / 56.7 and 126.4 / 56.4.
- **Stale strings:** none left in site copy as current values ("263.1", "113.3", "fifth/sixth straight", "lowest since May 1982", "through Dec 4", "570,000"). The remaining 263.1 hits are the dated series point, provenance or SVG coordinates.
- **Watch item and cascade:** consistent with the stats cells and series.
- **`trailingRun` / `cardinal` / `ordinal`:** the counts are right for down runs (16 + 1 = 17), rises after drops ("after sixteen…") and consecutive rises. UTC date parsing avoids DST problems. `cardinal` covers 0–99.
- **No leftover references:** nothing still calls the removed `dieselNoteFor`.
- **Records:** SUMMARY, the log, the judgment-history WPSR addendum, the reports-manifest entry and the WPSR provenance key figures all agree with the code. The w/e Dec 11 → w/e Dec 18 change and `DATA_AS_OF` staying at 2026-12-22 are consistent across all of them.
- **UKMTO:** #263–265 are in crisis.ts, the identities file and the provenance. The identities diff is lastSeen bumps plus three new entries (268 − 250 = 18 lines).
- **Kpler:** 5,106 / 9,816 match the archived text.

I couldn't run Node or the shell pipelines (they needed approval), so I traced `aaaNoteFor` by hand rather than executing it. No files were modified.
