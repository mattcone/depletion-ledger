# Crisis state — Dec 23 (morning pass ~06:14 MST; **staging `66a51f59` deployed (bundle `B-T37kf9.js`; tooltip lint + geometry gate + verify-live staging all PASS; string checks ✓; carries the external review's tightened Eisenkot wording — supersedes `f66dd6fd`/`ec5fb536`) — **PROD deployed `a0120e68` (bundle `B-T37kf9.js`; verify-live prod PASS + string checks ✓ — supersedes `b771e4f8`/`B56CeYO4.js`; staging `66a51f59` and prod now carry the same content — **superseded by `62b4114d`**, the WPSR + review-fix deploy)**; carries the **Dec 22 settles** — **February Brent $93.90 (+$3.29, +3.6%; the fifth straight gain, the highest settlement since Dec 2 ($95.33); ~24% above the pre-war $76; Yahoo's February contract bar BZG27 matches; Bloomberg)** and **February WTI $84.34 (+$2.67, +3.3% same-contract from CLG27's Dec 21 settle $81.67 — Bloomberg's figure; the FIRST February-contract point. The plotted line rises $2.40 across the Jan→Feb contract switch: January's final settlement was $81.94)** — plus the **Dec 23 AAA** (gasoline **$3.3592**, up 0.9¢ — the **second straight rise**, after Dec 22's +1.0¢ ended the decline streak; diesel **$5.0046**, down 1.4¢ — the **seventeenth straight decline**, $1.52 below the Sep 22 record) and a **LIVE Dec 23 crude PULLBACK, unsettled at pass time, NOT plotted** (WTI ~$81.93 (CL=F, February) / Brent ~$88.93 — but that Brent figure is BZ=F, the MARCH contract; February BZG27 was ~91.37, −2.7%; unsettled, so NOT plotted; settles land 12:30 MST — use BZG27 or the wires, not BZ=F; the pullback ran on Trump's "no immediate plan" for new action against Iran after the Mar-a-Lago meeting). DATA_AS_OF → **2026-12-22** (the apply's `SETTLEMENT_SERIES` guard bumped it — correct, since `wtiWeekly`/`brentYtd` moved; the meta reads "Day 297, data as of Dec 22"). News: **Trump–Eisenkot met at Mar-a-Lago Dec 22 — Trump said there was "no immediate plan" for new military action against Iran** ("we're not looking for anything immediate"; a de-escalation signal; the two announced a joint strategic working group on Iran; Netanyahu had pressed for an immediate strike, Eisenkot left unconvinced); **+3 UKMTO (#263–#265**, coverageEnd → Dec 23); **Nakilat LNG carrier *Al Shamal* struck by an unidentified object in the Arabian Gulf Dec 22** (UKMTO #265, all crew safe); **Lilac still afloat/burning off Djibouti, 7 missing** (AP; Kpler's Dec 23 briefing again says "sank" — the **lone outlier** vs UKMTO UPDATE 001 + the newest wires; **tanker-loss input stays 1**); **no new confirmed refinery strikes** (count 22, window → Dec 18; **Slavyansk ECO IS on the struck-refinery list — the stat counts 22 sites including "Slavyansk ECO (Nov 25–26)"; the earlier "curation gap" flag was an error, no change made**); **Kpler's Dec 23 edition RESTATES the strait-transit `--volume` measure in text (5,106 kbd, 7 days to Dec 21) — the no-substitution rule is satisfied → volume REFRESHED 5.66 → 5.106** (resolves the 41-day staleness the shadow model flagged; same measure as the Nov 13 print); **Run #81 FLAT** (flat across ten runs); **judgment 10/50/40 HOLD**; open: ~~the **prod green light**~~ — **DONE Dec 23 (user: "Deploy to prod"):** prod deployed **`62b4114d`** (bundle `Cqt-4nxN.js`) carrying the w/e Dec 18 WPSR + both review-fix rebuilds — verify-live prod PASS + 13/13 string checks ✓ — supersedes `a0120e68`), the **Dec 23 settles (12:30 MST)**, ~~WPSR w/e Dec 18~~ — **INGESTED later same day (~11:50 MST):** SPR **259.4M** (seventh straight draw, below the May 1982 level of 261.0M), commercial crude **423.3M** (+0.8M build), utilization **98.2%** (+ Dec 11 backfill 96.9%), distillate **115.0M**; draw rate re-baselined (~13 days to the 250M GEF floor at the reported 0.53M b/d pace); **staging `f4384e4f`** (bundle `7TnhnezJ.js`) deployed + verified — superseded by `2ed2ad5d` → `61f4a901` (the review-fix rebuilds) — **prod now carries it (`62b4114d`, deployed later same day)**; archived + manifest updated; **`report-check.mjs` needs a rewrite to the per-table-PDF route** (both routes broken post-modernization), the **Slavyansk Eco gap** — **RESOLVED (Eco already counted, 22 sites)**; ~~the `daily-update.mjs` auto-note fix~~ — **DONE Dec 23** (`aaaNoteFor()` computes the house-pattern AAA notes, verified).

Sources and decisions: [Dec 23 daily log](logs/2026-12-23.md) · [Dec 22 daily log](logs/2026-12-22.md) · [Dec 21 daily log](logs/2026-12-21.md) · [Dec 20 daily log](logs/2026-12-20.md) · [Dec 19 daily log](logs/2026-12-19.md) · [Dec 18 daily log](logs/2026-12-18.md) · [Dec 17 daily log](logs/2026-12-17.md) · [Dec 16 daily log](logs/2026-12-16.md) · [Dec 15 daily log](logs/2026-12-15.md) · [Dec 14 daily log](logs/2026-12-14.md) · [Dec 13 daily log](logs/2026-12-13.md) · [Dec 12 daily log](logs/2026-12-12.md) · [Dec 11 daily log](logs/2026-12-11.md) · [Dec 10 daily log](logs/2026-12-10.md) · [Dec 9 daily log](logs/2026-12-09.md) · [Dec 8 daily log](logs/2026-12-08.md) · [Dec 7 daily log](logs/2026-12-07.md) · [Dec 6 daily log](logs/2026-12-06.md) · [Dec 5 daily log](logs/2026-12-05.md) · [Dec 4 daily log](logs/2026-12-04.md) · [Dec 3 daily log](logs/2026-12-03.md) · [Dec 2 daily log](logs/2026-12-02.md) · [Dec 1 daily log](logs/2026-12-01.md) · [Nov 30 log](logs/2026-11-30.md) · [Nov 29 log](logs/2026-11-29.md) · [Nov 27 log](logs/2026-11-27.md) · [Nov 26 log](logs/2026-11-26.md) · [Nov 25 log](logs/2026-11-25.md) · [Nov 24 log](logs/2026-11-24.md) · [Nov 23 log](logs/2026-11-23.md) · [Nov 22 log](logs/2026-11-22.md) · [Nov 21 log](logs/2026-11-21.md) · [Nov 20 log](logs/2026-11-20.md) · [Nov 19 log](logs/2026-11-19.md) · [Nov 18 log](logs/2026-11-18.md) · [Nov 17 log](logs/2026-11-17.md) · [Nov 16 log](logs/2026-11-16.md) · [Nov 15 log](logs/2026-11-15.md) · [Nov 14 log](logs/2026-11-14.md) · [Nov 13 log](logs/2026-11-13.md) · [Nov 12 log](logs/2026-11-12.md) · [Nov 11 log](logs/2026-11-11.md) · [Nov 10 log](logs/2026-11-10.md) · [Nov 9 log](logs/2026-11-09.md) · [Nov 8 log](logs/2026-11-08.md) · [Nov 7 log](logs/2026-11-07.md) · [Nov 6 log](logs/2026-11-06.md) · [Nov 5 log](logs/2026-11-05.md) · [Nov 4 log](logs/2026-11-04.md) · [Nov 3 log](logs/2026-11-03.md) · [Nov 2 log](logs/2026-11-02.md) · [Nov 1 log](logs/2026-11-01.md) · [Oct 31 log](logs/2026-10-31.md) · [Oct 30 log](logs/2026-10-30.md) · [Oct 29 log](logs/2026-10-29.md) · [Oct 28 log](logs/2026-10-28.md) · [Oct 27 log](logs/2026-10-27.md) · [Oct 26 log](logs/2026-10-26.md) · [Oct 25 log](logs/2026-10-25.md) · [Oct 24 log](logs/2026-10-24.md) · [Oct 23 log](logs/2026-10-23.md) · [Oct 22 log](logs/2026-10-22.md) · [Oct 21 log](logs/2026-10-21.md) · [Oct 20 log](logs/2026-10-20.md) · [Oct 19 log](logs/2026-10-19.md) · [Oct 18 log](logs/2026-10-18.md) · [Oct 17 log](logs/2026-10-17.md) · [Oct 16 log](logs/2026-10-16.md) · [Oct 15 log](logs/2026-10-15.md) · [Oct 14 log](logs/2026-10-14.md) · [Oct 13 log](logs/2026-10-13.md) · [Oct 12 log](logs/2026-10-12.md) · [Oct 11 log](logs/2026-10-11.md) · [Oct 10 log](logs/2026-10-10.md) · [Oct 9 log](logs/2026-10-09.md) · [Oct 8 log](logs/2026-10-08.md) · [Oct 7 log](logs/2026-10-07.md) · [Oct 6 log](logs/2026-10-06.md) · [Oct 5 log](logs/2026-10-05.md) · [Oct 4 log](logs/2026-10-04.md) · [Oct 3 log](logs/2026-10-03.md) · [Oct 2 log](logs/2026-10-02.md) · [Oct 1 log](logs/2026-10-01.md) · [Sep 30 log](logs/2026-09-30.md) · [Sep 29 log](logs/2026-09-29.md) · [Sep 28 log](logs/2026-09-28.md) · [Sep 27 log](logs/2026-09-27.md) · [Sep 26 log](logs/2026-09-26.md) · [Sep 25 log](logs/2026-09-25.md) · [Sep 24 log](logs/2026-09-24.md) · [Sep 23 log](logs/2026-09-23.md) · [Sep 22 log](logs/2026-09-22.md) · [Sep 21 log](logs/2026-09-21.md) · [Sep 20 log](logs/2026-09-20.md) · [Sep 19 log](logs/2026-09-19.md) · [Sep 18 log](logs/2026-09-18.md) · [Sep 17 log](logs/2026-09-17.md) · [Sep 16 log](logs/2026-09-16.md) · [Sep 15 log](logs/2026-09-15.md) · [Sep 14 log](logs/2026-09-14.md) · [Sep 13 log](logs/2026-09-13.md) · [Sep 12 log](logs/2026-09-12.md) · [Sep 11 log](logs/2026-09-11.md) · [Sep 10 log](logs/2026-09-10.md) · [Sep 9 log](logs/2026-09-09.md) · [Sep 8 log](logs/2026-09-08.md) · [Sep 7 log](logs/2026-09-07.md) · [Sep 6 log](logs/2026-09-06.md) · [Sep 5 log](logs/2026-09-05.md) · [Sep 4 log](logs/2026-09-04.md) · [Sep 3 log](logs/2026-09-03.md) · [Sep 2 log](logs/2026-09-02.md) · [Sep 1 log](logs/2026-09-01.md)

## Current read

**Standoff holds (judgment 10/50/40 — HOLD). Run #81 is flat (flat across ten runs), the
Trump–Eisenkot meeting produced a de-escalation signal ("no immediate plan"), there is still no
confirmed attack on a US warship (the pre-committed regime-event bar), so no trigger fired.** Crude
rose hard on the Dec 22 settles (Brent +3.6% to $93.90, the highest since Dec 2; WTI +2.9% to $84.34,
the first February-contract point) on the attack wave + pre-meeting positioning — then **pulled back
live on Dec 23** (WTI ~$81.93 / Brent ~$88.93) after Trump said there was "no immediate plan" for
new action against Iran; the Dec 23 settles land 12:30 MST and are NOT plotted this pass.
The Dec 22 settles stand: **February Brent $93.90** (+$3.29, +3.6% — the fifth straight gain, the
highest settlement since Dec 2) and **February WTI $84.34** (+$2.40 — the series' first
February-contract point; the Jan→Feb roll disclosure is carried). **AAA Dec 23 applied:** gasoline
**$3.3592** (up 0.9¢ — the second straight rise) and diesel **$5.0046** (down 1.4¢ — the seventeenth
straight daily decline, ~35% above the pre-war $3.72, $1.52 below the Sep 22 record). The draw band
stays 0.45M b/d (Brent ≥ $90); re-baselined on the w/e Dec 18 WPSR (SPR 259.4M) → ~257.1M as of
Dec 23, the 250M GEF floor ~16 days out at band pace / ~13 days at the EIA-reported 0.52M b/d pace
(~Jan 5–8, 2027 — reference). The Lilac has **not** sunk (still afloat/burning off Djibouti — UKMTO
says four crew missing, Djibouti seven; Kpler's repeated "sank" is the lone outlier vs UKMTO/wires);
the tanker-loss input stays 1.
No new confirmed refinery strikes (count holds at 22, window → Dec 18); Slavyansk Eco's confirmed Nov
26 hit is **already on the struck-refinery list** (the count of 22 includes "Slavyansk ECO (Nov 25–26)") — the earlier "curation gap" flag was an error.

- **Judgment 10/50/40, HOLD** — Run #81 (HORIZON 15.0/50.0/35.0, STATE 0.0/100.0/0.0) is flat vs
  #80 with the filter flat across the last **ten** runs. No pre-committed trigger is met — there is
  **no confirmed attack on a US warship** (the regime-event bar); the Trump–Eisenkot "no immediate
  plan" is a de-escalation signal; the shipping-attack wave (Al Shamal, Ken G, Basra-area tankers)
  maps to no pre-committed clause. **The model's volume measure was refreshed this pass** — Kpler's
  Dec 23 edition restates the strait-transit `--volume` figure in text (5,106 kbd, 7 days to Dec 21),
  the same measure as the Nov 13 print (5,660 kbd), so the no-substitution rule is satisfied: volume
  5.66 → 5.106 (resolving the 41-day staleness); `--transits` refreshed 9 → 10. The refresh does not
  move the horizon (volume stays in the degraded 4–10M band). The site displays `branchWeights`
  (judgment history), not the daily filter horizon, so there is no displayed-model change.
- **Prices — Dec 22 settles plotted; Dec 23 live pullback NOT plotted:** February **Brent $93.90**
  (+$3.29, +3.6% from Dec 21's 90.61 — the fifth straight gain, the highest settlement since Dec 2
  ($95.33); Yahoo's February contract bar BZG27 matches; Bloomberg; ~24% above the pre-war $76) and
  February **WTI $84.34** (+$2.67, +3.3% same-contract from CLG27's Dec 21 settle $81.67 —
  Bloomberg's figure; the series' first February-contract point. The plotted line rises $2.40 across
  the Jan→Feb switch: January's final settlement was $81.94; Yahoo CLG27 matches). **Dec 23 live bars
  (unsettled, do NOT plot until the 12:30 MST settles):** WTI ~$81.93 / Brent ~$88.93 — a −5.3%
  catalyst flag on an unsettled bar; the pullback ran on Trump's "no immediate plan" after the
  Mar-a-Lago meeting. **The Brent roll watch:** February expires Dec 30 — the series rolls to March
  (BZH27 ~$91.71) at the Dec 29–30 settles.
- **10-yr — UNRESOLVED, not plotted:** the Dec 21 close 5.010 stands. The Yahoo Dec 22 bar is empty
  (C=0.000, meta `regularMarketPrice 5.011`); the wires conflict (CNBC "5.011%", Babypips "5.02%",
  Seeking Alpha "5.02%", MacroMicro "5.03%"); the FRED DGS10 CSV fetch returned empty (blocked). No
  corroborated close → no plot (corroboration rule). The Dec 22 10-yr close stays open for a later
  pass. Minor mover.
- **Trump–Eisenkot, Mar-a-Lago, Dec 22 (the pass's headline).** Israel's PM **Gadi Eisenkot** (in
  office since Dec 10) met Trump; afterward **Trump said there was "no immediate plan" for new
  military action against Iran**, though he said the US would have to act if Tehran did not "virtually
  surrender," and wrote that he was "very close to closing out Iran." The two announced a **joint
  strategic working group on Iran**. Netanyahu had pressed for an immediate strike; Eisenkot left
  unconvinced. A **de-escalation signal** — the Dec 23 crude pullback ran on it. The watch-list
  Eisenkot item is updated with the outcome.
- **UKMTO — three new entries (#263–#265), coverageEnd → Dec 23** (via `ukmto-fetch.mjs --apply`;
  the API needed `Referer`/`Origin: https://www.ukmto.org/…` headers; payload archived + provenance,
  258 entries, max #265):
  - **#263** (advisory, Dec 22, Gulf of Oman): bulk carrier + military forces, no casualties; matches
    CENTCOM's disabling of the cargo ship *Ken G*.
  - **#264** (attack, Dec 22, Northern Arabian Gulf): tanker struck starboard by an unknown projectile
    near the Basra Oil Terminal, Iraq; matches the *Trident 9* drone strike.
  - **#265** (attack, Dec 23 12:05Z, Southern Arabian Gulf): **LNG tanker *Al Shamal* struck by an
    unknown projectile, all crew safe** (matches the Nakilat report).
  - Weekly attack count re-derives automatically (no hardcoded totals). **IRGC mine claims still
    uncorroborated** (no vessel named; UKMTO reports no mine strike). **No confirmed sinkings; the
    tanker-loss input stays 1.**
- **Nakilat LNG carrier *Al Shamal*** (Qatar Gas Transport co-owned) **struck by an "unidentified
  object" in the Arabian Gulf on Dec 22**; Nakilat confirmed damage (= UKMTO #265). All crew safe.
- **Lilac / tanker-loss input:** **still afloat and burning** off Djibouti, **19 of 26 crew rescued,
  7 missing / 2 Indians feared missing** (AP, latest). **⚠ Kpler's Dec 23 briefing again states "the
  tanker LILAC sank off Djibouti"** — the **lone outlier** against the official monitor (UKMTO UPDATE
  001: "not sunk") + the newest wires (Dec 18–19: "still afloat and burning"); no wire post-Dec 19
  confirms a sinking. **No new sinking; input stays 1** (RITI precedent) until UKMTO confirms a
  sinking or a sinking-CTL declaration.
- **Russia refineries (strike check — no new confirmed strike).** **Slavyansk Eco** (Slavyansk-na-
  Kubani, Krasnodar Krai) was struck **Nov 26** (confirmed — ADU damaged) and **is on the
  site's struck-refinery list** (the count of 22 includes it) — the earlier "curation gap" flag was an error; Charter'97's
  Dec 18 "struck again" claim is unverified. **Ilsky** (Dec 18) is on the list; a Dec 19-night
  confirmation is ambiguous (same attack or second hit) — window unchanged. Russian crude processing
  at a **post-Soviet low** (~8.48 mb/d, lowest since 2003). `russiaStrikeWindow` stays **Oct 24 –
  Dec 18**; count holds at 22.
- **Iran–UAE escalation (carried front):** no formal UNSC referral filed yet this morning; the front
  (Iran's threat to refer the UAE over admitted Emirati strikes on Iranian soil, the Khor Fakkan
  attacks on UAE waters) stays on watch. No pre-committed trigger; surfaced to the user.
- **Kuwait / Dhi Qar (carried):** Kuwait remains an IRGC claim on an air base (Ali Al Salem — not the
  regime-event bar); the Dhi Qar strike (US-attributed, against Iranian operatives in Iraq) has no
  on-record Washington confirmation yet. No confirmed attack on a US warship.
- **Shipping (carried context):** JMIC — 100 US-facilitated transits Dec 17–19 (~33/day), 12 vessels
  struck in the strait since Dec 1, threat "severe". CENTCOM (Dec 20): 174 redirected, seven
  disabled, 122 humanitarian. Reuters (Dec 14): Hormuz flows 11.8M b/d Nov → 10.5M b/d Dec so far.
  The model's Kpler basis is now through **Dec 21** (volume 5.106, transits 10/day — refreshed this
  pass; the 41-day staleness is resolved).
- **Kpler Dec 23 briefing (the volume refresh):** Total Hormuz clearance (7-day avg to Dec 21)
  **9,816 kbd** (~57% of the 17,143 pre-war baseline; crude 8,132 + products 1,684); **strait
  transits alone 5,106 kbd** (THE model's `--volume` measure, restated in text — same definition as
  the Nov 13 print); tanker crossings **10/day** (vs 50 pre-war; refreshed 9 → 10); Fujairah + Oman
  loadings 4,583 kbd; Gulf-of-Oman-inclusive 14,399 kbd (~70%); Red Sea 4,504 kbd; regional total
  18,904 kbd (~81%). Brent reference $93.9 (+4.4% m/m). Archived with provenance.

## Markets, shipping, and stocks

- **Prices — Dec 22 settles plotted:** February **Brent 93.90** (+$3.29, +3.6% — fifth straight gain,
  highest since Dec 2) and February **WTI 84.34** (+$2.40 — the first February-contract point; roll
  disclosure carried). **Dec 23 live pullback (unsettled, NOT plotted):** WTI ~$81.93 / Brent ~$88.93
  (−5.3% catalyst flag; Trump's "no immediate plan"). Wire-sourced (Yahoo bars match, GlobalSecurity
  concurs).
- **10-yr:** Dec 21 close **5.010** stands; the Dec 22 close is **unresolved** (Yahoo bar empty, wires
  conflict 5.011–5.03%, FRED blocked) — not plotted; open for a later pass.
- **AAA Dec 23 (applied): gas 3.3592 (+0.9¢ — the second straight rise) / diesel 5.0046 (−1.4¢) —
  the seventeenth straight decline, ~35% above the pre-war $3.72, $1.52 below the Sep 22 record.**
  Crack Dec 23 (paired to the Dec 22 settle $84.34): diesel **125.9** / gasoline **56.7**; the Dec 22
  AAA re-paired same-day to the Dec 22 settle (126.4 / 56.4, was 128.8/58.8 on the Dec 21 basis);
  Dec 21 stays same-day (128.9 / 58.4). The crack paragraph is derived and re-rendered; the pairing
  comment is extended. When the Dec 23 settle lands, the Dec 23 AAA re-pairs same-day to it (later
  pass).
- **Gas (TTF/JKM):** no new GLH weekly post today; last (Mon Dec 21) **TTF 22.5** (Jan delivery,
  Dec 18) / **JKM 20.8** (high-USD 20s, Feb delivery after the Dec 16 rollover); EU storage 55.9%
  (−18.4% YoY). Both plotted on 2026-12-18. Next post ~Dec 28.
- **WPSR:** w/e Dec 18 — SPR **259.4M** (seventh straight draw), commercial crude **423.3M**
  (+0.8M build), distillate **115.0M**, utilization **98.2%** (2026 peak; w/e Dec 11 backfilled at
  96.9%). Ingested via the per-table-PDF route (the wstk API facet queries 500; the legacy CSVs are
  retired); archived + manifest updated. Draw band 0.45M b/d → ~257.1M as of Dec 23; 250M GEF floor
  ~16 days at band pace / ~13 at the EIA-reported 0.52M b/d pace — reference. Next report scheduled
  Dec 30 (w/e Dec 25).
- **Shipping:** JMIC — 100 US-facilitated transits Dec 17–19 (~33/day), 12 vessels struck in the
  strait since Dec 1, threat "severe". CENTCOM (Dec 20): 174 redirected, seven disabled, 122
  humanitarian. The model's Kpler basis is now through Dec 21 (volume 5.106, transits 10/day —
  refreshed this pass).
- **Russia:** no new confirmed refinery strike (count 22, window → Dec 18); **Slavyansk Eco's
  confirmed Nov 26 hit is already on the struck list (the count of 22 includes it; the earlier "curation gap" flag was an error)**; Nov crude
  output 8.48M b/d, lowest since 2003; ban cascade unchanged.
- **Judgment/model:** judgment **10/50/40, HOLD** (Run #81: HORIZON 15.0/50.0/35.0, STATE
  0.0/100.0/0.0 — flat across ten runs; tanker-loss input stays 1). **Volume refreshed 5.66 → 5.106
  (Kpler Dec 23 restates the strait-transit measure — no-substitution satisfied); transits 9 → 10.**
  Calibration 9 resolved / 2 open, Brier 0.2724 (open: Dec 31 ceasefire, Polymarket p=0.579).

## Next dates

- **The Dec 23 settles (12:30 MST today)** — plot the Dec 23 WTI/Brent settles (the live pullback —
  WTI ~81.93 / Brent ~88.93 — is NOT plotted); re-pair the Dec 23 crack same-day; update the stats
  Brent cell + aria/intro. The **10-yr Dec 22 close is unresolved** (wires conflict) — retry. The
  **Brent roll watch:** February expires **Dec 30** — the series rolls to March (BZH27 ~$91.71) at
  the Dec 29–30 settles.
- ~~**WPSR w/e Dec 18**~~ — **DONE Dec 23:** ingested (SPR 259.4M, seventh straight draw; draw rate
  re-baselined; staging carries it). **Next report scheduled Dec 30** (w/e Dec 25) — the
  `report-check.mjs` rewrite to the per-table-PDF route is still open.
- ~~**PROD green light**~~ — **DONE Dec 23 (user: "Deploy to prod"):** prod deployed **`a0120e68`** (bundle `B-T37kf9.js`; verify-live prod PASS + string checks ✓; carries the external review's tightened Eisenkot wording — supersedes `b771e4f8`/`B56CeYO4.js`). Staging `66a51f59` and prod now carry the same content.
- **Trump–Eisenkot "no immediate plan" durability:** the IRGC promises a "decisive and harsh
  response" for the Dhi Qar strike; attacks on shipping continue; any confirmed attack on a US
  warship would change the posture (the regime-event bar). **US–Saudi civil nuclear deal:** the
  Dec 14 due date passed without them; watch for a signing or a new date.
- **Russia–Ukraine truce** — the Dec 24–26 truce is CONFIRMED, but attacks run up to it; the Dec
  31–Jan 2 + Jan 6–8 holiday windows per Trump stand — the durability test for the de-escalation.
- **Kpler** — near-daily cadence; the Dec 23 edition refreshed volume (5.106) + transits (10/day).
  Reopen the volume basis only if a future edition restates the strait-transit figure on a different
  definition. The Reuters commentary (Hormuz flows 11.8M → 10.5M b/d), GazeWire, and JMIC/CENTCOM
  transit counts are context, not the model's basis.
- **TTF/JKM weekly** — the GLH weekly of record (pub. Dec 21, TTF 22.5 / JKM 20.8, basis Dec 14–18);
  next post ~Dec 28.
- Watch (see the site's "Any day" / dated groups for the full list): the **Iran–UAE UNSC referral**
  (does Iran formally refer the UAE? Emirati/Saudi response? — the escalation front; no pre-committed
  trigger, user decides); the **Al Shamal / Khor Fakkan follow-up** (projectile source, any UAE
  military response, whether attacks reach Fujairah/Ruwais infrastructure); the IRGC's mine claims
  (UKMTO confirmation or denial — still uncorroborated); **any attack on a US warship** (the
  regime-event bar); the **Kuwait follow-up** (Ali Al Salem — US confirmation/denial + damage +
  retaliation); the **Dhi Qar investigation** (does Washington confirm on the record?); the Lilac
  missing crew (7) and any sinking/CTL declaration (→ tanker-loss input 2); the Emirates 5 missing
  crew; the Ust-Luga governor confirmation (standing since Dec 12); the Dec 31 Ratcliffe "last drops
  of Iranian oil" forecast; Aramco's February 2027 OCP schedule; EIA v2 API recovery (OECD re-pull);
  the **BLS API 503** retry (the 2022–23 PPI history re-verification the Dec 22 review couldn't
  complete). The r/oil + r/energy RSS route is REMOVED by Reddit (Dec 2026) — dead, do not retry.
- **Model:** judgment 10/50/40 (HOLD — no pre-committed trigger met; a reweight is a user decision).
  **Run #81 (Dec 23, transits 10, tankers 1, Brent 93.90, volume 5.106): HORIZON 15.0/50.0/35.0,
  STATE 0.0/100.0/0.0 — FLAT vs Run #80, flat across ten runs.** **The volume measure was refreshed
  5.66 → 5.106** — Kpler's Dec 23 edition restates the strait-transit `--volume` figure in text (same
  definition as the Nov 13 print), so the no-substitution rule is satisfied; the 41-day staleness is
  resolved (volume + transits now to Dec 21). The refresh does not move the horizon (volume stays in
  the degraded 4–10M band). No displayed-model change (the site shows the judgment history, not the
  daily filter horizon).
- **Trigger candidate clock:** the Houthi East–West pipeline candidate and the Rezaei/Pourdastan
  blockade-breaking candidate both **EXPIRED UNPRICED** (recorded). The pre-committed bar for a new
  candidate remains a CONFIRMED attack on a US warship; the watchlist tracking item for the blockade
  front stays.
- **Open decisions:** ~~the prod green light~~ — **DONE Dec 23 (user: "Deploy to prod"):** prod deployed **`a0120e68`** (bundle `B-T37kf9.js`; verify-live prod PASS + string checks ✓; carries the external review's **tightened** Eisenkot wording — supersedes `b771e4f8`/`B56CeYO4.js`; staging `66a51f59` and prod now match);
  ~~the Slavyansk Eco curation gap~~ — **RESOLVED Dec 23 (the flag was an error):** Slavyansk ECO **is** on the struck-refinery list — the site counts **22 sites including "Slavyansk ECO (Nov 25–26)"** (source array + the Dec 22 backup + the live site all agree); "adding it" would have duplicated it, so no change was made (the "not on the list / 22→23" claim was a misreading); ~~the `daily-update.mjs` auto-note template fix~~ — **DONE Dec 23** (user: "Yes, fix the auto-note";
  `aaaNoteFor()` computes the house-pattern AAA notes for both fuels, verified against the hand-typed
  Dec 21–23 notes + edge cases; no more manual retype). ~~the model's volume basis~~ — RESOLVED
  (Kpler Dec 23 restates the strait-transit measure; volume 5.66 → 5.106, Run #81 flat). ~~the Oct
  PPI revision~~ — APPLIED Dec 22 follow-up (Oct 6.5% → 6.3%; "largest since December 2022").