# Crisis state — Dec 25 (full daily pass ~05:43–05:59 MST + **accuracy-review + copy-edit pass ~07:00–07:16 MST** (Claude CLI: 5 accuracy findings — 0 high / 2 medium / 3 low — all fixed; a voice-only copyedit, diff-audited); **staging `6be1be5c` + PROD `d81546a4` deployed + verified** (bundle `TXxX8q_r.js` — the same bytes; supersedes prod `2ead7879`/`C4BxlJ7V.js`; tooltip lint + geometry gate + verify-live PASS; string checks ✓); carries the **Dec 24 settles** — **February Brent $90.80 (+$0.15, +0.2%; CNBC/ICE + Reuters; Reuters 'settled flat' confirms February)** and **February WTI $80.93 (−$0.36, −0.4%; DTN; like-contract)** — from the wires (Yahoo 429, no cross-check this pass); drivers: Trump's 'no immediate plan' stance stands + the continuing attacks on shipping off Oman and in the Strait of Hormuz (UKMTO #267–#269); plus the **Dec 25 AAA** — gasoline **$3.3492** (−0.5¢, second straight decline) / diesel **$4.9726** (−1.6¢, the **nineteenth straight decline**, $1.55 below the Sep 22 record); **UKMTO +1 (#269**, cargo vessel reported a maritime security incident 19NM NE Khasab on an outbound Hormuz transit, crew safe → tanker-loss input stays 1; coverageEnd → Dec 25); **Houthis claimed strikes on Saudi energy infrastructure (Riyadh/Yanbu/Eastern Province) — claim-level, unconfirmed by Saudi, not a US-warship attack**; **Russia–Ukraine Christmas truce largely holding**; **no new scheduled reports** (WPSR next Dec 30; Christmas — bonds + CME closed today); **no new confirmed refinery strikes** (count 22, window → Dec 18). The **Dec 24 ^TNX close (~5.03%, above 5%) was NOT plotted** (Christmas-Eve ambiguity + Yahoo 429; apply's 5.028 was a flat carryover — stripped; series stays through Dec 23, third straight above 5%). DATA_AS_OF → **2026-12-24** (meta reads "Day 299, data as of Dec 24"); PASS_DATE → 2026-12-25. **PROD deployed `d81546a4`** (bundle `TXxX8q_r.js`, the same bytes as staging `6be1be5c`; supersedes `2ead7879`/`C4BxlJ7V.js`) — **the full Dec 25 pass is LIVE**. Open: the **Dec 24 ^TNX close** (add when verifiable); the **Brent roll** (February expires Dec 30 — rolls at the Dec 29–30 settles; BZ=F reads March, cause unresolved — use BZG27/CLG27 or wires through Dec 29); the `report-check.mjs` rewrite; the next WPSR (Dec 30); the GlobalSecurity outage (stale May content); the Yahoo 429; the Houthi/Saudi claims; Lilac; the tanker-attack wave; the Trump "no immediate plan" durability; the Russia–Ukraine truce.

Sources and decisions: [Dec 25 daily log](logs/2026-12-25.md) · [Dec 24 daily log](logs/2026-12-24.md) · [Dec 23 daily log](logs/2026-12-23.md) · [Dec 22 daily log](logs/2026-12-22.md) · [Dec 21 daily log](logs/2026-12-21.md) · [Dec 20 daily log](logs/2026-12-20.md) · [Dec 19 daily log](logs/2026-12-19.md) · [Dec 18 daily log](logs/2026-12-18.md) · [Dec 17 daily log](logs/2026-12-17.md) · [Dec 16 daily log](logs/2026-12-16.md) · [Dec 15 daily log](logs/2026-12-15.md) · [Dec 14 daily log](logs/2026-12-14.md) · [Dec 13 daily log](logs/2026-12-13.md) · [Dec 12 daily log](logs/2026-12-12.md) · [Dec 11 daily log](logs/2026-12-11.md) · [Dec 10 daily log](logs/2026-12-10.md) · [Dec 9 daily log](logs/2026-12-09.md) · [Dec 8 daily log](logs/2026-12-08.md) · [Dec 7 daily log](logs/2026-12-07.md) · [Dec 6 daily log](logs/2026-12-06.md) · [Dec 5 daily log](logs/2026-12-05.md) · [Dec 4 daily log](logs/2026-12-04.md) · [Dec 3 daily log](logs/2026-12-03.md) · [Dec 2 daily log](logs/2026-12-02.md) · [Dec 1 daily log](logs/2026-12-01.md) · [Nov 30 log](logs/2026-11-30.md) · [Nov 29 log](logs/2026-11-29.md) · [Nov 27 log](logs/2026-11-27.md) · [Nov 26 log](logs/2026-11-26.md) · [Nov 25 log](logs/2026-11-25.md) · [Nov 24 log](logs/2026-11-24.md) · [Nov 23 log](logs/2026-11-23.md) · [Nov 22 log](logs/2026-11-22.md) · [Nov 21 log](logs/2026-11-21.md) · [Nov 20 log](logs/2026-11-20.md) · [Nov 19 log](logs/2026-11-19.md) · [Nov 18 log](logs/2026-11-18.md) · [Nov 17 log](logs/2026-11-17.md) · [Nov 16 log](logs/2026-11-16.md) · [Nov 15 log](logs/2026-11-15.md) · [Nov 14 log](logs/2026-11-14.md) · [Nov 13 log](logs/2026-11-13.md) · [Nov 12 log](logs/2026-11-12.md) · [Nov 11 log](logs/2026-11-11.md) · [Nov 10 log](logs/2026-11-10.md) · [Nov 9 log](logs/2026-11-09.md) · [Nov 8 log](logs/2026-11-08.md) · [Nov 7 log](logs/2026-11-07.md) · [Nov 6 log](logs/2026-11-06.md) · [Nov 5 log](logs/2026-11-05.md) · [Nov 4 log](logs/2026-11-04.md) · [Nov 3 log](logs/2026-11-03.md) · [Nov 2 log](logs/2026-11-02.md) · [Nov 1 log](logs/2026-11-01.md) · [Oct 31 log](logs/2026-10-31.md) · [Oct 30 log](logs/2026-10-30.md) · [Oct 29 log](logs/2026-10-29.md) · [Oct 28 log](logs/2026-10-28.md) · [Oct 27 log](logs/2026-10-27.md) · [Oct 26 log](logs/2026-10-26.md) · [Oct 25 log](logs/2026-10-25.md) · [Oct 24 log](logs/2026-10-24.md) · [Oct 23 log](logs/2026-10-23.md) · [Oct 22 log](logs/2026-10-22.md) · [Oct 21 log](logs/2026-10-21.md) · [Oct 20 log](logs/2026-10-20.md) · [Oct 19 log](logs/2026-10-19.md) · [Oct 18 log](logs/2026-10-18.md) · [Oct 17 log](logs/2026-10-17.md) · [Oct 16 log](logs/2026-10-16.md) · [Oct 15 log](logs/2026-10-15.md) · [Oct 14 log](logs/2026-10-14.md) · [Oct 13 log](logs/2026-10-13.md) · [Oct 12 log](logs/2026-10-12.md) · [Oct 11 log](logs/2026-10-11.md) · [Oct 10 log](logs/2026-10-10.md) · [Oct 9 log](logs/2026-10-09.md) · [Oct 8 log](logs/2026-10-08.md) · [Oct 7 log](logs/2026-10-07.md) · [Oct 6 log](logs/2026-10-06.md) · [Oct 5 log](logs/2026-10-05.md) · [Oct 4 log](logs/2026-10-04.md) · [Oct 3 log](logs/2026-10-03.md) · [Oct 2 log](logs/2026-10-02.md) · [Oct 1 log](logs/2026-10-01.md) · [Sep 30 log](logs/2026-09-30.md) · [Sep 29 log](logs/2026-09-29.md) · [Sep 28 log](logs/2026-09-28.md) · [Sep 27 log](logs/2026-09-27.md) · [Sep 26 log](logs/2026-09-26.md) · [Sep 25 log](logs/2026-09-25.md) · [Sep 24 log](logs/2026-09-24.md) · [Sep 23 log](logs/2026-09-23.md) · [Sep 22 log](logs/2026-09-22.md) · [Sep 21 log](logs/2026-09-21.md) · [Sep 20 log](logs/2026-09-20.md) · [Sep 19 log](logs/2026-09-19.md) · [Sep 18 log](logs/2026-09-18.md) · [Sep 17 log](logs/2026-09-17.md) · [Sep 16 log](logs/2026-09-16.md) · [Sep 15 log](logs/2026-09-15.md) · [Sep 14 log](logs/2026-09-14.md) · [Sep 13 log](logs/2026-09-13.md) · [Sep 12 log](logs/2026-09-12.md) · [Sep 11 log](logs/2026-09-11.md) · [Sep 10 log](logs/2026-09-10.md) · [Sep 9 log](logs/2026-09-09.md) · [Sep 8 log](logs/2026-09-08.md) · [Sep 7 log](logs/2026-09-07.md) · [Sep 6 log](logs/2026-09-06.md) · [Sep 5 log](logs/2026-09-05.md) · [Sep 4 log](logs/2026-09-04.md) · [Sep 3 log](logs/2026-09-03.md) · [Sep 2 log](logs/2026-09-02.md) · [Sep 1 log](logs/2026-09-01.md)

## Current read

**Standoff holds (judgment 10/50/40 — HOLD). Run #83 is essentially flat (15.8/49.6/34.5 vs #82's
15.9/49.6/34.5), the Trump "no immediate plan" de-escalation signal stands, there is still no
confirmed attack on a US warship (the pre-committed regime-event bar), so no trigger fired.** The
**Dec 24 settles** are plotted from the wires (Yahoo 429): **February Brent $90.80** (+$0.15, +0.2% —
little changed, steadying after the prior session's drop) and **February WTI $80.93** (−$0.36, −0.4%,
like-contract). **AAA Dec 25 applied** (Christmas Day — AAA did print): gasoline **$3.3492** (−0.5¢,
second straight decline) and diesel **$4.9726** (−1.6¢ — the nineteenth straight daily decline, ~34%
above the pre-war $3.72, $1.55 below the Sep 22 record). The draw band stays 0.45M b/d (Brent ≥ $90);
SPR ~256.2M as of Dec 25, the 250M GEF floor ~14 days out at band pace / ~12 at the EIA-reported
0.52M b/d pace (~Jan 6–8, 2027 — reference). No new WPSR (next Dec 30). The Lilac has **not** sunk
(tanker-loss input stays 1); Kpler's repeated "sank" is the lone outlier.

- **Judgment 10/50/40, HOLD** — Run #83 (HORIZON 15.8/49.6/34.5, STATE 1.8/98.2/0.0) is essentially
  flat vs #82; only the Brent input moved (90.65 → 90.80). The bar (a confirmed attack on a US
  warship) is not met. The Houthi claims on Saudi energy infrastructure are an escalation but not a
  US-warship attack (and the Houthi candidates already expired unpriced). No displayed-model change
  (the site shows `branchWeights`, not the horizon).
- **Prices — Dec 24 settles plotted (from the wires; Yahoo 429):** February **Brent $90.80** (+$0.15,
  +0.2%; CNBC/ICE, Reuters "settled flat," The Edge, The Company Chronicle — "settled flat" confirms
  the February contract) and February **WTI $80.93** (−$0.36, −0.4%; DTN, The Company Chronicle;
  like-contract). **The Brent roll to March lands at the Dec 29–30 settles** (February expires Dec
  30); through Dec 29 use BZG27/CLG27 or the wires, not BZ=F/CL=F (BZ=F reads March, cause
  unresolved).
- **10-yr — Dec 24 NOT plotted.** Bonds traded Christmas Eve (early close): CNBC 5.032% + MacroMicro
  5.03% (above 5%, would be a fourth straight), but apply's auto-point was 5.028 (a flat carryover of
  the Dec 23 close) and Yahoo was down to verify — stripped per the flat-bar rule. Series stays
  through Dec 23 (5.028, third straight above 5%). Bond market CLOSED today (Christmas). Add the Dec
  24 close when verifiable.
- **Crack:** the Dec 24 AAA re-paired to the Dec 24 settle — diesel **128.6** / gasoline **59.9** (was
  128.2/59.6 on the Dec 23 basis); the new Dec 25 AAA pairs to the Dec 24 settle (no same-day
  settlement — Christmas): diesel **127.9** / gasoline **59.7**.
- **UKMTO +1 (#269), coverageEnd → Dec 25:** a cargo vessel reported a maritime security incident 19NM NE of Khasab, Oman on an
  outbound Hormuz transit (UKMTO type "Attack"; the report says only "maritime security incident") — crew safe, no environmental impact, no sinking → **tanker-loss input stays
  1**. The Oman-coast/strait attacks (#267–#269) continue down the coast + into the strait; #266 (Dec 23) was south of Basra, Iraq.
- **News:** GlobalSecurity was UNAVAILABLE (stale May content from this box — CDN/outage); the wires
  covered it. **Houthis claimed Dec 24 strikes on Saudi energy infrastructure** (Riyadh power station
  + refinery, a Yanbu distillation tower with a fire, an Eastern Province gas facility); the
  Saudi-led coalition reported intercepting a missile; **Saudi Arabia had not confirmed** — a
  claim-level escalation, not a US-warship attack. **The Russia–Ukraine Christmas truce (48h) is
  largely holding.** Reuters: oil "settled flat" after Trump ruled out immediate military action.
- **Russia refineries:** no new confirmed strike (count 22, window → Dec 18); Slavyansk Eco already
  on the list. Russian crude throughput 8.48M b/d (Nov, post-Soviet low).
- **Shipping (Kpler Dec 24, data to Dec 22 — still the latest):** total Hormuz clearance 11,926 kbd
  (~70% of pre-war); strait transits 8,832 kbd; transits 12/day; ME crude exports 16.5 mbd; regional
  total 22,016 kbd (~94%). The map label stays 11.9M b/d · 30% below pre-war. CENTCOM: *Ken G*
  disabled Dec 22 (eighth ship, 175 redirected).

## Markets, shipping, and stocks

- **Prices — Dec 24 settles plotted (from the wires; Yahoo 429, no cross-check):** February **Brent
  $90.80** (+$0.15, +0.2% — little changed, steadying after the prior session's drop) and February
  **WTI $80.93** (−$0.36, −0.4%; like-contract). Drivers: Trump's "no immediate plan" stance stands +
  the continuing tanker-attack wave off Oman. **The Brent roll to March lands at the Dec 29–30
  settles**; through Dec 29 use BZG27/CLG27 or the wires, not BZ=F/CL=F.
- **10-yr:** Dec 24 NOT plotted (Christmas-Eve ambiguity + Yahoo 429 — CNBC 5.032% / MacroMicro 5.03%,
  above 5%, but apply's 5.028 was a flat carryover; stripped). Series through Dec 23 = **5.028**
  (third straight close above 5%). Bond market closed today (Christmas).
- **AAA Dec 25 (applied): gas 3.3492 (−0.5¢ — second straight decline) / diesel 4.9726 (−1.6¢) — the
  nineteenth straight decline, ~34% above the pre-war $3.72, $1.55 below the Sep 22 record $6.5276.**
  `aaaNoteFor()` generated both notes (no manual retype). Crack: the Dec 24 AAA re-paired to the Dec
  24 settle (diesel **128.6** / gas **59.9**); the Dec 25 AAA pairs to the Dec 24 settle (no same-day
  settlement — Christmas): diesel **127.9** / gas **59.7**.
- **Gas (TTF/JKM):** no new GLH weekly post; last (Mon Dec 21) **TTF 22.5** / **JKM 20.8**; next post
  ~Dec 28. The Dec 24 fallback Substack source is still not plotted.
- **WPSR:** w/e Dec 18 — SPR **259.4M** (seventh straight draw), commercial crude **423.3M**,
  distillate **115.0M**, utilization **98.2%**. No new edition (next Dec 30, w/e Dec 25). Draw band
  0.45M b/d → ~**256.2M as of Dec 25**; the 250M GEF floor is ~**14 days** at band pace (~Jan 8) /
  ~**12 days** at the EIA-reported 0.52M b/d pace (~Jan 6) — reference.
- **Shipping:** Kpler's Dec 24 edition (data to Dec 22) is still the latest — total clearance 11,926
  kbd (~70% of the pre-war 17,143), **strait transits 8,832 kbd** (degraded 4–10M band), **12
  transits/day**, ME crude exports 16.5 mbd, regional 22,016 kbd (~94%). The National (Dec 25) re-cites
  the 11.9M b/d figure. CENTCOM: *Ken G* disabled Dec 22 (eighth ship, 175 redirected).
- **Russia:** no new confirmed refinery strike (count 22, window → Dec 18); Nov crude throughput
  8.48M b/d (post-Soviet low); the Christmas truce is largely holding.
- **Judgment/model:** judgment **10/50/40, HOLD** (Run #83: HORIZON 15.8/49.6/34.5, STATE
  1.8/98.2/0.0 — flat vs #82; tanker-loss input stays 1). Calibration 9 resolved / 2 open, Brier
  0.2724 (open: the Dec 31 ceasefire, Polymarket p=0.579).

## Next dates

- ~~**The Dec 24 settles**~~ — **DONE Dec 25:** plotted from the wires (February Brent $90.80 +$0.15
  / WTI $80.93 −$0.36; crack re-paired; stats Brent cell + aria/intro updated). **Brent roll watch:**
  February expires **Dec 30** — the series rolls to March (BZH27) at the Dec 29–30 settles; **BZ=F
  reads March now** (cause unresolved), so use BZG27/CLG27 or the wires through Dec 29, not BZ=F/CL=F.
- ~~**PROD green light for `6be1be5c`**~~ — **DONE:** the user green-lit prod ("Deploy to prod");
  prod deployed **`d81546a4`** (bundle `TXxX8q_r.js`, the same bytes as staging `6be1be5c`) + verified
  (verify-live prod PASS; string checks: 5/5 accuracy fixes + 7/7 copyedit/Dec 25 copy live, 4/4 stale
  gone). **The full Dec 25 pass is LIVE in prod.** Supersedes `2ead7879` (the Dec 24 pass deploy).
- **The Dec 24 ^TNX close** (~5.03% per CNBC/MacroMicro, above 5%) — not plotted this pass
  (Christmas-Eve ambiguity + Yahoo 429); add it when Yahoo recovers / the close is verifiable.
- **Next WPSR Dec 30** (w/e Dec 25) — the `report-check.mjs` rewrite to the per-table-PDF route is
  still open.
- **Trump "no immediate plan" durability:** the IRGC promises a "decisive and harsh response" for the
  Dhi Qar strike; attacks on shipping continue (#266–#269); **the Houthis claimed strikes on Saudi
  energy infrastructure (Dec 24, unconfirmed by Saudi)**; any confirmed attack on a US warship would
  change the posture (the regime-event bar). **US–Saudi civil nuclear deal:** watch for a signing or
  a new date.
- **Russia–Ukraine truce** — the Dec 24–26 Christmas truce is largely HOLDING; the Dec 31–Jan 2 +
  Jan 6–8 holiday windows per Trump stand — the durability test for the de-escalation.
- **Kpler** — near-daily cadence; the **Dec 24 edition (data to Dec 22) is still the latest** (no new
  edition with data past Dec 22). Reopen the volume basis only if a future edition restates the
  strait-transit figure on a different definition.
- **TTF/JKM weekly** — the GLH weekly of record (pub. Dec 21, TTF 22.5 / JKM 20.8); next post ~Dec 28.
- Watch (see the site's "Any day" / dated groups for the full list): the **Iran–UAE UNSC referral**;
  the **tanker-attack wave** (#268 multiple casualties — watch for a confirmed sinking / UAE response
  / Fujairah–Ruwais infrastructure); the IRGC's mine claims (uncorroborated); **any attack on a US
  warship** (the regime-event bar); the **Kuwait follow-up** (Ali Al Salem); the **Dhi Qar
  investigation**; the **UN Hormuz shipping mechanism**; the Lilac missing crew + any sinking/CTL
  declaration (→ tanker-loss input 2); the Emirates 5 missing crew; the Ust-Luga governor confirmation;
  the Dec 31 Ratcliffe forecast; Aramco's February 2027 OCP schedule; EIA v2 API recovery; the **BLS
  API 503** retry. The r/oil + r/energy RSS route is REMOVED by Reddit (Dec 2026) — dead, do not
  retry.
- **Model:** judgment 10/50/40 (HOLD — no pre-committed trigger met; a reweight is a user decision).
  **Run #83 (Dec 25, transits 12, tankers 1, Brent 90.80, volume 8.832): HORIZON 15.8/49.6/34.5,
  STATE 1.8/98.2/0.0 — flat vs Run #82.** No displayed-model change (the site shows the judgment
  history, not the daily filter horizon).
- **Trigger candidate clock:** the Houthi East–West pipeline candidate and the Rezaei/Pourdastan
  blockade-breaking candidate both **EXPIRED UNPRICED** (recorded). The pre-committed bar for a new
  candidate remains a CONFIRMED attack on a US warship. The Dec 24 Houthi claims on Saudi infrastructure
  do not meet that bar (claim-level, not a US warship).
- **Resolved / done (history):** ~~the Dec 24 settles~~ (plotted Dec 25); ~~the Dec 23 settles~~
  (plotted Dec 24); ~~the 10-yr Dec 22 close~~ (resolved 5.011); ~~WPSR w/e Dec 18~~ (ingested Dec
  23); ~~the Slavyansk Eco curation gap~~ (the flag was an error — Eco is counted, 22 sites); ~~the
  `daily-update.mjs` auto-note fix~~ (DONE Dec 23 — `aaaNoteFor()`; validated in production Dec 24 +
  Dec 25); ~~the model's volume basis~~ (resolved — Kpler restates the strait-transit measure); ~~the
  Oct PPI revision~~ (APPLIED Dec 22 — Oct 6.5% → 6.3%).
