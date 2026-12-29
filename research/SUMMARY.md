# Crisis state — Dec 28 (Monday full daily pass ~06:33–07:20 MST); **staging `06f01ba7` deployed + verified** (bundle `D4BBz_kg.js`; carries the accuracy-review fixes + copyedit, superseding `740d7e40`/`CZ0xub3Y.js`, which superseded `b56d7a01`/`DaWaHSZD.js`; tooltip lint + geometry gate + verify-live PASS; string checks ✓ against the new version); **PROD DEPLOYED `26f2287f-63e8-436c-aad3-e098fb507f56`** (~07:04 MST, after the user's green light) — bundle `D4BBz_kg.js`, byte-identical to staging `06f01ba7`; verify-live prod + string checks PASS; supersedes prod `809fd514`/`DaWaHSZD.js`, the Dec 27 build. Markets reopened Dec 28 after the Dec 25–27 closure, but the first new settles land **12:30 MST+, after the pass** → **no new oil settles** (`DATA_AS_OF` stays **2026-12-24**: February Brent $90.80 / February WTI $80.93). **AAA Dec 28** — gasoline **$3.3348** (down 0.7¢) / diesel **$4.9074** (down 0.5¢ — the **twenty-second straight decline**, $1.62 below the Sep 22 record, ~32% above pre-war $3.72). **^TNX — no new session** (the Dec 28 bar is today's in-progress session; `apply` skipped it; the series stays through Dec 24, fourth straight close above 5%). **UKMTO +2 (#273, #274** — #273 a tanker 18NM NE of Khasab inbound Dec 27 2122 GMT, #274 a tanker in the strait outbound Dec 26 0600 GMT, a time-late report; both API dates are the genuine incident dates — no reconciliation needed, unlike #271/#272; both crews safe; no sinking → tanker-loss input stays 1; coverageEnd → Dec 28). **Separately: the tanker MT AL TARF (Nicaragua-flagged, 13 Indian crew) struck at anchorage off Shinas / N of Sohar on 24 Dec is inferred to be #268** — India's MEA dates the attack 24 Dec 2026; the IMO confirmed 2 crew dead (Indian) + 3 injured (a casualty confirmation for #268's earlier "multiple casualties"); the vessel was damaged but did not sink. **GlobalSecurity Day 304 (Dec 28) was NOT posted at pass time** (Day 303 still newest; editions ~0800 ET) — wires used for the gap. **News:** the **Russia–Ukraine Christmas truce CONFIRMED ended** (expired 23:01 Dec 25; Russia resumed strikes on Ukraine's energy infrastructure — 4 killed, Kyiv blackouts; Zelensky warns of "massive" strikes before the Dec 31–Jan 2 window); **no new confirmed Russian refinery strikes** (count 22, window → Dec 18; the Perm/Lukoil report stays unverified); **the Abu Issa strike is confirmed + Israel struck eastern Lebanon Dec 27** (no Hezbollah retaliation yet); **Qatar, UAE, Kuwait, Jordan, Bahrain + Iraq condemn the Iran-backed Houthi attack on Saudi Arabia** (Riyadh Dec 26); **Araghchi: no serious US-Iran ceasefire talks**. Judgment **10/50/40 HOLD** (Run #86 flat). Brent trading resumed Dec 28; the **Brent roll** (February expires Dec 30) lands at the Dec 29–30 settles. `DATA_AS_OF` stays **2026-12-24** (meta reads "Day 299, data as of Dec 24"); PASS_DATE → 2026-12-28. Open: the Brent roll; the next WPSR (Dec 30); the `report-check.mjs` rewrite; TTF/JKM weekly (~Dec 28); the watch-item 'two tankers hit mines' (the IRGC now says four+, unverified); the shipping-attack wave (#266–#274); the Russia–Ukraine truce windows.

Sources and decisions: [Dec 28 daily log](logs/2026-12-28.md) · [Dec 27 daily log](logs/2026-12-27.md) · [Dec 26 daily log](logs/2026-12-26.md) · [Dec 25 daily log](logs/2026-12-25.md) · [Dec 24 daily log](logs/2026-12-24.md) · [Dec 23 daily log](logs/2026-12-23.md) · [Dec 22 daily log](logs/2026-12-22.md) · [Dec 21 daily log](logs/2026-12-21.md) · [Dec 20 daily log](logs/2026-12-20.md) · [Dec 19 daily log](logs/2026-12-19.md) · [Dec 18 daily log](logs/2026-12-18.md) · [Dec 17 daily log](logs/2026-12-17.md) · [Dec 16 daily log](logs/2026-12-16.md) · [Dec 15 daily log](logs/2026-12-15.md) · [Dec 14 daily log](logs/2026-12-14.md) · [Dec 13 daily log](logs/2026-12-13.md) · [Dec 12 daily log](logs/2026-12-12.md) · [Dec 11 daily log](logs/2026-12-11.md) · [Dec 10 daily log](logs/2026-12-10.md) · [Dec 9 daily log](logs/2026-12-09.md) · [Dec 8 daily log](logs/2026-12-08.md) · [Dec 7 daily log](logs/2026-12-07.md) · [Dec 6 daily log](logs/2026-12-06.md) · [Dec 5 daily log](logs/2026-12-05.md) · [Dec 4 daily log](logs/2026-12-04.md) · [Dec 3 daily log](logs/2026-12-03.md) · [Dec 2 daily log](logs/2026-12-02.md) · [Dec 1 daily log](logs/2026-12-01.md) · [Nov 30 log](logs/2026-11-30.md) · [Nov 29 log](logs/2026-11-29.md) · [Nov 27 log](logs/2026-11-27.md) · [Nov 26 log](logs/2026-11-26.md) · [Nov 25 log](logs/2026-11-25.md) · [Nov 24 log](logs/2026-11-24.md) · [Nov 23 log](logs/2026-11-23.md) · [Nov 22 log](logs/2026-11-22.md) · [Nov 21 log](logs/2026-11-21.md) · [Nov 20 log](logs/2026-11-20.md) · [Nov 19 log](logs/2026-11-19.md) · [Nov 18 log](logs/2026-11-18.md) · [Nov 17 log](logs/2026-11-17.md) · [Nov 16 log](logs/2026-11-16.md) · [Nov 15 log](logs/2026-11-15.md) · [Nov 14 log](logs/2026-11-14.md) · [Nov 13 log](logs/2026-11-13.md) · [Nov 12 log](logs/2026-11-12.md) · [Nov 11 log](logs/2026-11-11.md) · [Nov 10 log](logs/2026-11-10.md) · [Nov 9 log](logs/2026-11-09.md) · [Nov 8 log](logs/2026-11-08.md) · [Nov 7 log](logs/2026-11-07.md) · [Nov 6 log](logs/2026-11-06.md) · [Nov 5 log](logs/2026-11-05.md) · [Nov 4 log](logs/2026-11-04.md) · [Nov 3 log](logs/2026-11-03.md) · [Nov 2 log](logs/2026-11-02.md) · [Nov 1 log](logs/2026-11-01.md) · [Oct 31 log](logs/2026-10-31.md) · [Oct 30 log](logs/2026-10-30.md) · [Oct 29 log](logs/2026-10-29.md) · [Oct 28 log](logs/2026-10-28.md) · [Oct 27 log](logs/2026-10-27.md) · [Oct 26 log](logs/2026-10-26.md) · [Oct 25 log](logs/2026-10-25.md) · [Oct 24 log](logs/2026-10-24.md) · [Oct 23 log](logs/2026-10-23.md) · [Oct 22 log](logs/2026-10-22.md) · [Oct 21 log](logs/2026-10-21.md) · [Oct 20 log](logs/2026-10-20.md) · [Oct 19 log](logs/2026-10-19.md) · [Oct 18 log](logs/2026-10-18.md) · [Oct 17 log](logs/2026-10-17.md) · [Oct 16 log](logs/2026-10-16.md) · [Oct 15 log](logs/2026-10-15.md) · [Oct 14 log](logs/2026-10-14.md) · [Oct 13 log](logs/2026-10-13.md) · [Oct 12 log](logs/2026-10-12.md) · [Oct 11 log](logs/2026-10-11.md) · [Oct 10 log](logs/2026-10-10.md) · [Oct 9 log](logs/2026-10-09.md) · [Oct 8 log](logs/2026-10-08.md) · [Oct 7 log](logs/2026-10-07.md) · [Oct 6 log](logs/2026-10-06.md) · [Oct 5 log](logs/2026-10-05.md) · [Oct 4 log](logs/2026-10-04.md) · [Oct 3 log](logs/2026-10-03.md) · [Oct 2 log](logs/2026-10-02.md) · [Oct 1 log](logs/2026-10-01.md) · [Sep 30 log](logs/2026-09-30.md) · [Sep 29 log](logs/2026-09-29.md) · [Sep 28 log](logs/2026-09-28.md) · [Sep 27 log](logs/2026-09-27.md) · [Sep 26 log](logs/2026-09-26.md) · [Sep 25 log](logs/2026-09-25.md) · [Sep 24 log](logs/2026-09-24.md) · [Sep 23 log](logs/2026-09-23.md) · [Sep 22 log](logs/2026-09-22.md) · [Sep 21 log](logs/2026-09-21.md) · [Sep 20 log](logs/2026-09-20.md) · [Sep 19 log](logs/2026-09-19.md) · [Sep 18 log](logs/2026-09-18.md) · [Sep 17 log](logs/2026-09-17.md) · [Sep 16 log](logs/2026-09-16.md) · [Sep 15 log](logs/2026-09-15.md) · [Sep 14 log](logs/2026-09-14.md) · [Sep 13 log](logs/2026-09-13.md) · [Sep 12 log](logs/2026-09-12.md) · [Sep 11 log](logs/2026-09-11.md) · [Sep 10 log](logs/2026-09-10.md) · [Sep 9 log](logs/2026-09-09.md) · [Sep 8 log](logs/2026-09-08.md) · [Sep 7 log](logs/2026-09-07.md) · [Sep 6 log](logs/2026-09-06.md) · [Sep 5 log](logs/2026-09-05.md) · [Sep 4 log](logs/2026-09-04.md) · [Sep 3 log](logs/2026-09-03.md) · [Sep 2 log](logs/2026-09-02.md) · [Sep 1 log](logs/2026-09-01.md)

## Current read

**Standoff holds (judgment 10/50/40 — HOLD). Run #86 is flat (15.8/49.6/34.5, the same as #85/#84/#83 — no new
Kpler edition, no new settle, and no confirmed loss), the Trump "no immediate plan" de-escalation signal stands,
and there is still no confirmed attack on a US warship (the pre-committed regime-event bar), so no trigger
fired.** Markets reopened Dec 28 after the Dec 25–27 closure, but the first new settles land 12:30 MST+ (after
the pass) — no new settles. **AAA Dec 28 applied:** gasoline **$3.3348** (down 0.7¢) and diesel **$4.9074**
(down 0.5¢ — the twenty-second straight daily decline, ~32% above the pre-war $3.72, $1.62 below the Sep 22
record). **^TNX — no new session** (the Dec 28 bar is today's in-progress session; the series stays through Dec
24, the fourth straight close above 5%). The draw band stays 0.45M b/d (Brent ≥ $90); SPR ~254.9M as of Dec 28,
the 250M GEF floor ~11 days out at band pace (~Jan 8 — reference). No new WPSR (next Dec 30). The Lilac has
**not** sunk (tanker-loss input stays 1).

- **Judgment 10/50/40, HOLD** — Run #86 (HORIZON 15.8/49.6/34.5, STATE 1.8/98.2/0.0) is flat vs #85 (same
  inputs). The bar (a confirmed attack on a US warship) is not met: the "American ship hit near Oman" claim is a
  sensationalized recap of the Dec 22 CENTCOM interdiction (a US aircraft disabled the commercial blockade-runner
  M/V Ken G — not an attack on a US warship); #273/#274 and the Al Tarf (#268) are commercial ships; the Abu Issa
  strike is Lebanon/Hezbollah; the IRGC mine claims are unverified. No displayed-model change.
- **Prices — no new settles** (markets reopened Dec 28, but the settles land 12:30 MST+, after the pass).
  `DATA_AS_OF` stays Dec 24 (Feb Brent $90.80 / WTI $80.93). **The Brent roll to March lands at the Dec 29–30
  settles** (February expires Dec 30); use BZG27/CLG27 or the wires through Dec 29, not BZ=F/CL=F.
- **10-yr — no new session** (the Dec 28 bar is today's in-progress session; `apply` skipped it). The series stays
  through Dec 24 (5.028, fourth straight close above 5%). The Dec 28 close lands after the session.
- **Crack:** the Dec 28 AAA pairs to the Dec 24 settle: diesel **125.2** / gasoline **59.1**.
- **UKMTO +2 (#273, #274), coverageEnd → Dec 28:** #273 — a tanker struck by an unknown projectile 18NM NE of
  Khasab, Oman (Dec 27 2122 GMT, transiting Hormuz inbound; the API date is kept — the text does not call it time-late and no
  conflicting incident time has been found (recheck against GlobalSecurity Day 304); crew safe, no environmental impact); #274 — a tanker struck in the Strait of Hormuz
  (Dec 26 0600 GMT, transiting outbound, an explicit "time-late report"; the API date is the genuine incident
  time, created 49h later — no reconciliation; crew safe, vessel continued). No sinking → **tanker-loss input
  stays 1**. **Separately: the tanker MT AL TARF (Nicaragua-flagged, 13 Indian crew) struck at anchorage off
  Shinas / N of Sohar on 24 Dec is inferred to be #268** (UKMTO never names vessels; India's MEA dates the attack
  24 Dec 2026; the IMO confirmed 2 crew dead (Indian) + 3 injured — a casualty confirmation for #268's earlier
  "multiple casualties"; the vessel was damaged but did not sink). The nearby #267 — also off Shinas on
  Dec 24 — is excluded: UKMTO's update confirms the tanker was not struck, the impact having been to an attached tug.
- **News:** **GlobalSecurity Day 304 (Dec 28) was NOT posted at pass time** (Day 303 still newest) — wires used
  for the gap. The **Russia–Ukraine Christmas truce is CONFIRMED ended** (the US-negotiated 48h ceasefire expired
  23:01 Dec 25; Russia resumed strikes on Ukraine's energy infrastructure — 4 killed, Kyiv blackouts; Zelensky
  warns of "massive" strikes before the Dec 31–Jan 2 window). **No new confirmed Russian refinery strikes**
  (count 22, window → Dec 18; the Perm/Lukoil report stays unverified; the Smolensk aircraft plant / Azot
  chemical plant / Karachev missile plant are military-industrial, not refineries). **The Abu Issa strike is
  confirmed + Israel struck eastern Lebanon Dec 27** (no Hezbollah retaliation yet). **Qatar, UAE, Kuwait, Jordan,
  Bahrain + Iraq condemn the Iran-backed Houthi attack on Saudi Arabia** (Riyadh Dec 26). **Araghchi: "no serious
  US-Iran ceasefire talks underway"**, nuclear policy unchanged.
- **Russia refineries:** no new confirmed strike (count 22, window → Dec 18). The Perm/Lukoil report (Dec 26–27)
  is unverified. Nov refining ~3.2M b/d (IEA); "about 10 of 35 major plants estimated stopped" in Dec 2026.
  Export bans: jet fuel to Mar 31 2027, gasoline/diesel through Jan 2027.
- **Shipping (Kpler Dec 24, data to Dec 22 — still the latest):** total Hormuz clearance 11,926 kbd (~70% of
  pre-war); strait transits 8,832 kbd; 12 transits/day; ME crude exports 16.5 mbd; regional 22,016 kbd (~94%).
  **JMIC now counts 251 maritime incidents**; separately, **16 vessels hit since Dec 1, per arabtimes** (a basis that is unclear, not directly comparable with the UKMTO rows). Windward: 11 inbound + 1 outbound in
  the 24h to Dec 27 18:00 GMT. Eight AIS crossings Dec 27, 2 so far Dec 28 (hormuz.now).

## Markets, shipping, and stocks

- **Prices — no new settles** (markets reopened Dec 28, but the settles land 12:30 MST+, after the pass).
  `DATA_AS_OF` stays Dec 24 (Feb Brent $90.80 / WTI $80.93). **The Brent roll lands at the Dec 29–30 settles.**
- **10-yr:** no new session (the Dec 28 bar is today's in-progress session). The series stays through Dec 24 —
  **5.028, fourth straight close above 5%**.
- **AAA Dec 28 (applied): gas 3.3348 (down 0.7¢) / diesel 4.9074 (down 0.5¢) — the twenty-second straight
  decline, ~32% above the pre-war $3.72, $1.62 below the Sep 22 record $6.5276.** `aaaNoteFor()` generated both
  notes. Crack: the Dec 28 AAA pairs to the Dec 24 settle: diesel **125.2** / gas **59.1**.
- **Gas (TTF/JKM):** no new GLH weekly post (not out at pass time); last (Mon Dec 21) **TTF 22.5** / **JKM
  20.8**; next post ~Dec 28. The oilpriceapi.com fallback is a different basis — not plotted.
- **WPSR:** w/e Dec 18 — SPR **259.4M** (seventh straight draw), commercial crude **423.3M**, distillate
  **115.0M**, utilization **98.2%**. No new edition (next Dec 30, w/e Dec 25). Draw band 0.45M b/d →
  ~**254.9M as of Dec 28**; the 250M GEF floor is ~**11 days** at band pace (~Jan 8) — reference.
- **Shipping:** Kpler's Dec 24 edition (data to Dec 22) is still the latest — total clearance 11,926 kbd
  (~70% of the pre-war 17,143), **strait transits 8,832 kbd** (degraded 4–10M band), **12 transits/day**,
  ME crude exports 16.5 mbd, regional 22,016 kbd (~94%). **JMIC 251 maritime incidents**; separately, **16 vessels hit since Dec 1, per arabtimes** (a different basis,
  not directly comparable). Windward 11 inbound + 1 outbound in the 24h to Dec 27 18:00 GMT. Eight AIS crossings Dec 27, 2 so far
  Dec 28 (hormuz.now). CENTCOM: 175 redirected, eight disabled.
- **Russia:** no new confirmed refinery strike (count 22, window → Dec 18). The Perm/Lukoil report (Dec 26–27)
  is unverified. Nov refining ~3.2M b/d (IEA); ~10 of 35 major plants estimated stopped. The Russia–Ukraine
  truce is confirmed ended (Russia resumed strikes on Ukraine's energy grid; 4 killed, Kyiv blackouts).
- **Judgment/model:** judgment **10/50/40, HOLD** (Run #86: HORIZON 15.8/49.6/34.5, STATE 1.8/98.2/0.0 — flat
  vs #85; tanker-loss input stays 1). Calibration 9 resolved / 2 open, Brier 0.2724 (open: the Dec 31 ceasefire,
  Polymarket p=0.579).

## Next dates

- ~~**PROD green light for `06f01ba7`**~~ — **done ~07:04 MST:** prod `26f2287f` (`D4BBz_kg.js`, byte-identical to
  staging) deployed + verified; supersedes `809fd514`/`DaWaHSZD.js` (the Dec 27 build).
- **Brent roll watch:** February expires **Dec 30** — the series rolls to March (BZH27) at the Dec 29–30
  settles; trading resumed Dec 28. Use BZG27/CLG27 or the wires through Dec 29 (BZ=F reads March, cause
  unresolved), not BZ=F/CL=F.
- **The Dec 28 settles + ^TNX close** land 12:30 MST+ / after the session — `DATA_AS_OF` bumps then; a later
  pass picks them up (the series stays through Dec 24 until then).
- **Next WPSR Dec 30** (w/e Dec 25) — the `report-check.mjs` rewrite to the per-table-PDF route is still open.
- **TTF/JKM weekly ~Dec 28** (GLH; last Dec 21, TTF 22.5 / JKM 20.8).
- **Watch item "two tankers hit mines"** — the IRGC claim is now four+ (Dec 26–27), unverified. Left per the
  no-news rule; flagged for the user (the standing M1 question).
- **Trump "no immediate plan" durability:** the IRGC promises a "decisive and harsh response"; attacks on
  shipping continue (#266–#274); Araghchi says no serious US negotiations; any confirmed attack on a US warship
  would change the posture (the regime-event bar).
- **Russia–Ukraine truce — CONFIRMED ended** (Russia resumed strikes on Ukraine's energy grid Dec 26–28; 4
  killed, Kyiv blackouts); the Dec 31–Jan 2 + Jan 6–8 windows per Trump stand; Zelensky warns of "massive"
  strikes.
- Watch (see the site's "Any day" / dated groups for the full list): the **shipping-attack wave** (#266–#274;
  #273 off Khasab Dec 27 + the **Al Tarf/#268 casualty confirmation** — watch for a confirmed sinking / a Saudi
  response); the **IRGC mine claims** (four+, unverified); **Kataib Hezbollah / Iraq-based groups** (Baghdad
  arrests; Iraq condemns the Houthi attack + declares solidarity with Saudi Arabia); the **Abu Issa strike /
  Hezbollah–Israel escalation** (Israel struck eastern Lebanon Dec 27 — watch for retaliation); **Riyadh deaths /
  Houthi escalation** (five Arab states + Iraq condemn); the **Iran–UAE UNSC referral** (Qatar's letters over the
  Al Shamal attack); the **UN Hormuz shipping mechanism**; **Dhi Qar**; the **Lilac** missing crew + any
  sinking/CTL declaration (→ tanker-loss input 2); the **Dec 31 Ratcliffe forecast**; Aramco's February 2027 OCP
  schedule; EIA v2 API recovery; the **BLS API 503** retry.
- **Model:** judgment 10/50/40 (HOLD — no pre-committed trigger met; a reweight is a user decision).
  **Run #86 (Dec 28, transits 12, tankers 1, Brent 90.80, volume 8.832): HORIZON 15.8/49.6/34.5, STATE
  1.8/98.2/0.0 — flat vs Run #85.** No displayed-model change.
- **Trigger candidate clock:** the pre-committed bar for a new candidate remains a CONFIRMED attack on a US
  warship. The "American ship hit" claim is the Dec 22 Ken G recap; the Abu Issa strike, the Iraq arrests and the
  IRGC mine claims do not meet it.
- **Resolved / done (history):** ~~the Dec 27 prod deploy~~ (done — prod `809fd514`); ~~the Dec 27
  Russia–Ukraine truce-verification lead~~ (confirmed ended Dec 28); ~~the Dec 24 ^TNX close~~ (backfilled Dec
  26); ~~the Dec 24 settles~~ (plotted Dec 25); ~~the GlobalSecurity outage~~ (recovered Dec 26); ~~the Yahoo
  429~~ (cleared Dec 26); ~~the Dec 23 settles~~ (plotted Dec 24); ~~WPSR w/e Dec 18~~ (ingested Dec 23); ~~the
  Oct PPI revision~~ (applied Dec 22).
