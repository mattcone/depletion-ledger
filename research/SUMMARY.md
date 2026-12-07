# Crisis state — Dec 6 (morning pass ~06:33–~07:1x MST + external-review fixes + AAA Dec 6 values — **prod `7565a67a`** (bundle `CmNgo3J-.js`), green-lit ~07:15 MST + ~07:4x MST)

Sources and decisions: [Dec 6 daily log](logs/2026-12-06.md) · [Dec 5 daily log](logs/2026-12-05.md) · [Dec 4 daily log](logs/2026-12-04.md) · [Dec 3 daily log](logs/2026-12-03.md) · [Dec 2 daily log](logs/2026-12-02.md) · [Dec 1 daily log](logs/2026-12-01.md) · [Nov 30 daily log](logs/2026-11-30.md) · [Nov 29 daily log](logs/2026-11-29.md) · [judgment history](judgment-history.md)

## Current read

**Judgment:** 10 / 50 / 40 — corridor holds / standoff / corridor lapses. **HOLD;
any reweight remains a user decision. **Dec 6 (morning):** **No new price bars** — weekend; the Dec 4 settlements remain latest and plotted (WTI **83.15** / Brent **91.63** / 10-yr **5.022** — a fourth straight close above 5%). **AAA Dec 6 (user's phone read — the site fetch is 403 for the 5th straight day, now blocking even the Wayback crawler; no public JSON API exists):** gas **$3.4796**, diesel **$5.4939** — diesel down from Dec 4's 5.5425 (Dec 5 unobserved — the streak counter reads 0 at the latest reading until the gap heals, and the panel says “down from the previous reading” rather than claim a streak); crack re-paired same-day to the Dec 4 WTI settle 83.15: diesel 147.6 / gasoline 63.0. **New that day:** the **Dec 4 US F-16 shootdown (off the Omani coast) is under investigation as a possible friendly-fire incident** — US officials told CBS, NBC and CNN (Dec 5); Iran's military command (Khatam al-Anbiya, via Fars/NBC) said another US jet shot it down; the pilot was rescued (an unmanned boat reached him first, a USAF search-and-rescue team completed it — i24, IBTimes) — an escalation WITHIN the standoff regime, no trigger clause for a single-aircraft loss; **UKMTO +1: #234 attack (Dec 6, 13NM east of Khor Fakkan)** — five tankers attacked off the UAE coast in three days (#230–#234, Dec 4–6), three of them at anchor, crew injured on two ("attacked", not "hit" — UKMTO doesn't state #233's cause; external review); the IRGC's "five tankers caught fire" claim is unverified (TBS: UKMTO reported three vessels struck, unclear if the same incidents; no ship named) (tanker-loss input HELD AT 1); **Ratcliffe (CIA director, Reagan National Defense Forum, Dec 5): "At the end of December, there will be no more. The last drops of Iranian oil that were outside the blockade will be gone, meaning they have no income from oil for the first time in 47 years" (verbatim per NBC)** — a dated year-end forecast, now in a "Dec 31" watch group; **Aramco cut its January 2027 OCPs to Asia for a third straight month** (Arab Light −$1/bbl to an $8 basket discount — Bloomberg/Reuters, Dec 5) — a price-level event, log/SUMMARY only; the sweep's IMO "150+" (Al Jazeera, Dec 4 — as of Dec 2) is superseded by the IMO's own 151 confirmed / 26 seafarer deaths "as at 3 December" (already on the site). **Mandatory attack diff: no new refinery/terminal strikes** (Wikipedia timeline clean; the ABC "1,000 drones at St. Petersburg" item is the Oct 18 terminal strike re-published; **Taneco already counted** — the 21st site in the Oct 24–Dec 3 window, Dec 3 fire; russiaSnapshot current). 61st model run: horizon **15.0/50.0/35.0** (STATE 0.1/99.9/0.0) — **FLAT, no input moved vs run 60** (Brent 91.63, still in the $90–100 band; transits 11 and volume 5.66M b/d to Nov 11 — 25 days stale; tankers 1 — the Dec 4–6 hits are not confirmed losses). **Draw band 0.45M b/d** — 250M floor ~Jan 11, 2027 (~36 days; SPR 270.458M w/e Nov 27 → ~266.4M as of Dec 6); 180M ≈ Jun 16, 2027; 70M ≈ Feb 15, 2028. Candidate shadow: 15.1/50.0/35.0, STATE 0.2/99.8/0.0 (identical to runs 53–60). Calibration: 9 resolved, 2 open, Brier 0.2724 — no new lines. **UKMTO reclassification review:** #233's body confirms the Dec 5 adjudication (reclassified as Attack, three crew evacuated); **#202's type-change flag formally CLOSED** (the body says "re-classified as an Attack"); the date-drift #189–#200 values retained per the Dec 4 permanent adjudication. **Eisenkot:** the mandate to form a government expires **at midnight tonight, Dec 6, unless President Herzog extends it, by up to 14 days** (Al Jazeera, Axios, Ynet — reports conflict on whether he'll ask) — watch whether a government forms or goes to a vote. **Staging `479259d5`** (bundle `DoVGFx6V.js` — the F-16 friendly-fire framing, the #234/Khor Fakkan tanker item, the Ratcliffe "Dec 31" group, the Aramco watch-item removal, the quote-escaping fix; geometry PASS on shipped bytes; verify-live PASS; spot-checks pass, stale strings absent). **External review (review-2026-12-06.md) — four fixes + cuts, all re-verified against primary sources:** the F-16 item (Iran's actual claim restored — "another US jet shot it down" per Khatam al-Anbiya via Fars/NBC; the rescue completed by a USAF SAR team after the unmanned boat reached the pilot first — i24/IBTimes; my "officials told CBS" attribution widened to CBS/NBC/CNN — the investigation is per NBC's two officials and CNN's three, CBS is the Dec 5 SAM-likely report); the tanker item ("attacked", not "hit" — #233's cause unstated in UKMTO; verified against the Dec 6 payload: all five locations UAE, three at anchor, injuries on #230 + #233); Eisenkot (midnight Dec 6, Herzog may extend up to 14 days — Al Jazeera + Ynet; per the review's note, refresh or drop on the Dec 7 pass); Ratcliffe — the review demoted the quote to a paraphrase on the ground it couldn't be confirmed, but **NBC confirms it verbatim** (one of the review's own cited outlets), so the quote is RESTORED with the full sentence. Watch list 2,811 → 2,569 chars (review) → 2,703 (after the attribution + quote restoration). **Re-staged `227ea156`** (same bundle `DoVGFx6V.js` — both edits are in the static HTML; geometry PASS on shipped bytes; verify-live PASS; live spot-checks pass, stale strings absent). **Prod `ef5b7bad`** deployed ~07:15 MST on the user's explicit green light — the same `DoVGFx6V.js` bytes as the verified staging (geometry gate ran on these bytes; verify-live prod PASS — all 21 charts OK/CAT, endpoint dots, no console errors; prod spot-checks pass on www.depletion.org, stale strings absent). **Next: WPSR w/e Dec 4 (Dec 9, 10:30 ET), FOMC Dec 8–9, CPI Dec 10, the Kpler strait-transit print (~Dec 13 — the clean reweight point), Aramco February 2027 OCP schedule, Eisenkot mandate expiry (did a government form?), AAA + r/oil RSS retries, corroboration of the IRGC mine/"five tankers on fire" claims, OPEC+ communique, EIA v2 API recovery (OECD re-pull).** **Dec 5 (morning):** **Dec 4 settlements plotted:** WTI **$83.15** (−$1.21, −1.43%; Newsquawk/Reuters/CNBC; the week was little changed on the site's own series — +7 cents vs the Nov 27 settle; Reuters rounds it to +0.2%); Brent **$91.63** (−$1.31, −1.41%, **−4% on the week**) — weak November US jobs (−6,000 vs ~+90k expected) and a build in US crude stocks (EIA) outweighed the Middle East escalation; “the market continues to take the tension in stride” (Again Capital, via Reuters). **10-year (Dec 4): 5.022 — a fourth straight close above 5%.** **AAA Dec 5: UNREACHABLE** (403 + CAPTCHA) — deferred; Dec 4 diesel **$5.5425** (the 38th straight daily decline) / gas $3.4956 remain the latest. **Crack (Dec 4, re-paired same-day):** diesel 149.6 / gasoline 63.7 (to the Dec 4 WTI settle 83.15). **New that day:** the **US F-16 downed off the Omani coast (Dec 4)** (Reuters, AP; pilot rescued by a US Navy drone boat in good condition; a US official told CBS a surface-to-air missile likely hit it, Trump cited a possible mechanical problem, Iran gave conflicting accounts, CENTCOM is investigating — NOT the first US fighter lost: the Sep 15 DoD IG report counted four F-15Es destroyed in March–April) — an escalation WITHIN the standoff regime, no trigger clause fired; **UKMTO +3, all dated Dec 5** (#231 attack, #232 attack, #233 — the API’s “suspicious activity” field overruled by the report body, which says reclassified, three crew evacuated to hospital — body wins, carried as attack) plus **#230 (Dec 4) reclassified to attack** (a projectile caused the fire, crew injuries) — four tankers attacked Dec 4–5 off Fujairah and Dibba (#230–#233), two at anchor, crew injured on two; the IRGC claimed Dec 4 that three more hit mines — unverified, no ship named (tanker-loss input HELD AT 1); **OPEC+ still split over 2027 quotas** — Iraq wants its quota raised to 5.9M b/d from 4.431M and rejects the capacity assessment behind the new baselines (Reuters, Dec 4); **Houthis: a ballistic missile hit a Farasan port pier Dec 5** (coalition, via Arab News — limited damage, no casualties); **Eisenkot** (ex-military chief) rejected Netanyahu’s unity offer and races to bring a government to a vote by a Sunday deadline (AFP, Guardian, France 24, Dec 4–5). 60th model run: horizon **15.0/50.0/35.0** (STATE 0.1/99.9/0.0) — FLAT (Brent 92.94 → 91.63, still in the $90–100 band; transits 11 and volume 5.66M b/d to Nov 11 — 24 days stale; tankers 1). **Draw band 0.45M b/d** — 250M floor ~Jan 11, 2027 (SPR 270.458M w/e Nov 27 → ~266.9M as of Dec 5). Calibration: 9 resolved, 2 open, Brier 0.2724 — no new lines. **Staging `c20c9b4d`** (bundle `CNT-eDCK.js` — the Dec 4 settlements + Brent stat card, UKMTO Dec 5 rows + #230 reclassification, watch list, crack re-pairing; geometry PASS on shipped bytes; verify-live PASS; spot-checks pass, stale strings absent) — the first staging `643ac104` carried a stale $92.94 Brent stat card, caught by the spot-check and fixed. **External review (review-2026-12-05.md) — seven verified fixes + cuts:** the F-16 “first confirmed US fighter lost” dropped (the Sep 15 DoD IG report counted four F-15Es destroyed in March–April) and each cause claim attributed; the tanker item now says four tankers attacked Dec 4–5 (#230–#233, two at anchor, crew injured on two) with the reclassification reason corrected (projectile, not injuries); the mine claim re-dated to the IRGC’s Dec 4 statement; Eisenkot re-rewritten (rejected the unity offer, mandate runs out Sunday); “EIA, Dec 3” → Dec 2 in both Dec 4 notes (the WPSR w/e Nov 27 was released Dec 2); WTI weekly “+0.2%” → “little changed” (site series +7 cents; Reuters rounds); the OPEC+ item now says “still split over 2027 quotas” (the Dec 3 meeting date is secondary-only; “disagreements widened” was unsourced); watch list cut 3,046 → 2,312 chars (8 items — one to two sentences each; the rule now is: drop an old item when adding a new one). **Re-deployed staging `948d5f8d`** (bundle `DUZD_kXP.js`; geometry PASS on shipped bytes; verify-live PASS; spot-checks pass, stale strings absent). **Prod `2b0e01ef`** (the same `DUZD_kXP.js` bytes as the verified staging; geometry gate ran on these bytes; verify-live prod PASS — all 21 charts OK/CAT, endpoint dots, no console errors; prod bundle byte-identical to staging; prod spot-checks pass on www.depletion.org, stale strings absent) — green-lit ~07:2x MST. **Next: the AAA Dec 5 retry, WPSR w/e Dec 4 (Dec 9), FOMC Dec 8–9, CPI Dec 10, the Kpler strait-transit print (the clean reweight point), corroboration of the Dec 4–5 mine claims, the OPEC+ communique, the UKMTO #202 type-change flag (pending review).** **Dec 3 (morning):** **No new price bars** — Dec 3 settles after this pass (WTI 14:30 ET / Brent 19:30 London; live WTI $84.87, Brent wire ~$94.71, −0.7%; the Yahoo BZ=F live bar $90.64 is the 6th documented feed artifact, ~$4 below the wire — not plotted); the Dec 2 settlements remain latest and plotted (WTI 86.99 / Brent 95.33 / 10-yr 5.076). **AAA Dec 3:** gasoline **$3.5028** (the second straight daily rise after the long decline); diesel **$5.5693 — the 37th straight daily decline**. **Crack (Dec 3):** diesel 146.9 / gasoline 60.1 (paired to the Dec 2 WTI settle $86.99 — re-pairs same-day once the Dec 3 settlement lands). **Dec 3 mine claim:** the IRGC said a tanker **exploded and caught fire** after hitting a mine while trying to slip out by the southern route Iran calls unauthorized, covertly under US air cover (Reuters, Dec 3 — the “four in 24 hours” wording in the pass-time version was CBS's Dec 2 live item overlapping the Dec 1–2 claims, corrected after review) — unverified, no ship named; CENTCOM has called earlier claims false; tanker-loss input HELD AT 1. **IMO (Dec 3): 151 confirmed incidents against commercial ships since February, 26 seafarer deaths** (the IMO's own page, “as at 3 December 2026” — the pass-time 147 was CENTCOM's redirected-vessels count, corrected after review; CBS had the IMO at 141 on Nov 26) — applied to the tanker watch item. **UKMTO:** +0; coverageEnd Dec 3; the 8 adjudicated flags unchanged (the API's placeholder dates are identical across the Nov 30 / Dec 1 / Dec 2 / Dec 3 fetches). **Russia: Taneco (Nizhnekamsk, Tatarstan — Tatneft, up to 16.2 Mt/yr, one of Russia's five largest refineries) — strike claimed overnight Dec 2–3** — the General Staff says it hit the AVT-9 crude unit and an RVS-2000 tank; the mayor reported industrial-zone damage, no casualties (Kyiv Independent, Dec 3); **no fire reported as of this pass → NOT counted in the struck-refinery tally** (the strike-plus-fire criterion) — added to the “Not counted” flag; the window stays Oct 24–Nov 29 (Russian MoD: 918 UAVs downed overnight). **Kpler's 9.02M b/d (the Clyde Russell column — the final week of November, down from 23.29M in mid-October) was considered and REJECTED as a reweight point:** it is a weekly average of a different scope than the model's 5.66M b/d seven-days-to-Nov-11 input (ex-Iranian-cargoes); the clean reweight point remains the next Kpler strait-transit/volume print (basis through Nov 11, now 22 days stale). 58th model run: horizon **15.0/50.0/35.0** (STATE 0.0/100.0/0.0) — FLAT (Brent 94.79 → 95.33, still in the $90–100 band; transits 11 to Nov 11, one tanker loss, volume 5.66M b/d to Nov 11); candidate shadow 15.1/50.0/35.0 (0.150772/0.499626/0.349602 — identical to runs 53/56/57); **draw band 0.45M b/d** — 250M floor ~Jan 11, 2027 (SPR 270.458M w/e Nov 27 → ~267.8M as of Dec 3). Calibration: 9 resolved, 2 open, Brier 0.2724 — no new lines. **Staging `1384d0aa`**, then **`eec89d78` after the external review's fixes** (bundle `D1IWKuRA.js` unchanged — the fixes are in the static HTML: the single-tanker Dec 3 claim (Reuters), IMO 151/26 sourced to the IMO's own page, Taneco re-attributed to the General Staff's claim, the tanker item's cuts; geometry PASS on the shipped bytes; verify-live staging PASS; live spot-checks pass, “147 attacks” absent — the full review response is in the daily log). **Prod `b2eaa780`** (same `D1IWKuRA.js` bytes as the verified staging build; geometry PASS on the shipped bytes; verify-live prod PASS; prod spot-checks pass, “147 attacks” absent) — green-lit ~07:22 MST. **Next: the Dec 3 settlements + 10-yr close (afternoon pass), WPSR w/e Dec 4 (Dec 9), FOMC Dec 8–9, CPI Dec 10, the Kpler strait-transit print (the clean reweight point), corroboration of the Dec 3 mine claims, a Taneco fire report (if one lands: array entry + window extension to Dec 3), EIA v2 API recovery (OECD re-pull).** **Dec 2 (afternoon):** **WPSR w/e Nov 27 (released 10:30 ET) ingested:** SPR **270.458M** (−3.007M — a **fourth straight weekly withdrawal above 2.5M**, ~430k b/d, 145.0M below the pre-war 415.4M — the "lowest since Jul 1982" record holds); commercial crude **422.194M** (+3.312M — fourth straight build, 2% below the five-year average); distillates **106.809M** (+1.193M, 6.5% below last year per EIA table1 — 106.809 vs 114.286, −6.500; East Coast 25.573M, 11.1% below); **refinery utilization 97.8%** (fourth straight week above 95%; +0.2pt w/w per EIA's own difference column, +3.7pt YoY; Jan–Nov avg 93.8% vs 90.5% 2025, 2026 above in 46 of 48 comparable weeks). **WTI (Dec 2, January): settled $86.99** (+$0.58, +0.7% — InvestingLive wire; Yahoo CL=F 87.04 matches). **10-year (Dec 2): 5.076 — second straight close above 5%** (+2.2bp). **Brent (Dec 2, February): settled $95.33** (+$0.54, +0.6% — Newsquawk crude wrap, corroborated by EFE at +0.57%; 95.33 − 0.54 = 94.79 = Dec 1 ✓; the Yahoo BZ=F close 92.55 is a roll artifact — its high 96.55 matches the wire's intraday $94.62–96.55). **External review (afternoon supplemental) — all fixes verified and accepted:** distillates 6.3%→6.5% (my "6.3%" divided by the wrong row of table1 — the pre-review 6.5% had been right); utilization "+0.3pt" → "up from 97.5%" (EIA's column says +0.2 — rounded levels differ by 0.3); tanker count "16 VLCCs" → **at least 18 crude tankers** (Reuters corrected "at least 18 crude oil tankers, not 18 VLCCs"; Al Jazeera independent — 18 < 19 in Oct, so "fastest pace of the war" dropped for "close to their wartime high"); WTI Dec 2 note — "IRGC claimed a sixth" → "Iran's navy claimed another" (my note re-introduced the morning's wire-fidelity fix), "transport minister" → "shipping minister" (Sonowal = Ports, Shipping and Waterways), MT Glasgow's name attributed to India, not UKMTO; cuts (Gulf 1,872→1,425 chars, tanker 1,699→1,337) read coherently; DORRA + tug stay log-only. **Vessel incidents (new since the morning):** **MT LEADER** (Liberian-flagged crude tanker, 10 Indian seafarers) struck by a drone Dec 1 while exiting the strait — all 10 safe, per India's transport minister Sonowal (Reuters, Dec 2; no UKMTO warning); **MT GLASGOW** (Liberian-flagged LNG tanker, 2 Indian seafarers) struck by an unidentified projectile Dec 2 near Khasab while leaving the strait — UKMTO **#229**, whole crew safe; **DORRA** (Saudi-flagged supertanker) struck on the port side (believed UAV) while transiting outbound, plus a separate tugboat hit — SeaTrade: "Four vessels hit in Hormuz as Houthis threaten Saudi ports." Crew-safe strikes — the tanker-loss input stays at 1; at least 16 Indian seafarers killed since February, the most of any nationality. **Gulf exports (Reuters, Dec 2 — preliminary Nov 1–25 tracking):** Vortexa puts Gulf loadings (crude, condensate, products ex-LPG, ex-Iran) at **18.4M b/d — more than 83% of the pre-war average**, ~1M b/d below October's 19.4M (crude + condensate 14.4M b/d, 88% of pre-war; fuels a third below); Kpler's Middle East crude + condensate figure was **16.12M b/d**, ~3% below October; at least 18 crude tankers were hit in November, against 19 in October (WINEP, via Reuters, Dec 2 — corrected count). **OECD on-land stocks stay through Jul 2026** — the EIA v2 international API is 503 (re-tested ~14:30 on the user's prompt: discovery routes 200, data endpoints 403 without a key but 503 with it, across petroleum/international/electricity — the access is correct, the query-execution layer is down) and the re-pull is pending. **Staging `abf4c77b`** (bundle `CcJxlCTh.js` — WPSR ingest: sprWeekly +270.458, commercialCrude2026 +422.194, usRefineryUtil2026 +97.8, 2025 references +92.3/94.1; stats strip (SPR 270.5M / −3.0M / 145.0M below pre-war; distillate 106.8M / +1.2M / East Coast 11.1% below); WTI Dec 2 bar 86.99; 10-yr Dec 2 bar 5.076; 7 WPSR copy blocks (commercial crude, SPR ×3 incl. aria + assumptions, refinery ×2 incl. aria "46 of 48"); tanker watch item (MT Leader / MT Glasgow + November Kpler/Vortexa figures); EIA watch item rolled to Dec 9; cascade EIA row to Nov 27; crack re-paired same-day (Dec 2 AAA → 86.99: diesel 148.0 / gasoline 59.8); geometry PASS local + staging verify-live; live bundle byte-identical; spot-checks pass, stale strings absent), then **staging `8391e477`** (bundle `DXwXv2VP.js` — the external review's verified fixes + the Brent Dec 2 settlement: 6.5% in three places, "up from 97.5%", 18 crude tankers + "close to their wartime high" lead, WTI note fixes (navy/"another", shipping minister, India-named Glasgow), cuts, Brent point 95.33 + stats strip; geometry PASS on shipped bytes; verify-live staging PASS; live bundle byte-identical, 155,391 bytes; spot-checks pass, stale strings absent). **Recheck (two reviewer fixes, both verified accepted):** the Brent paragraph + chart aria-label were stale (still describing Nov 30 / January Brent while the strip and chart showed Dec 2) — now lead with February Brent $95.33 on Dec 2, the January→February switch explained, January WTI $86.99 added, expired Oct 30 comparison dropped; the Houthi threat re-dated ("Reuters, Dec 2" → "Reuters, Nov 29; Seatrade, Dec 2" — no Reuters threat story is dated Dec 2). **Staging `e0da9590` then prod `d537a625`** (bundle `Jt-RoY8c.js`, 155,426 bytes; geometry PASS on shipped bytes; verify-live staging PASS after one transient propagation 404, verify-live prod PASS — all 21 charts OK/CAT, endpoint dots, no console errors; prod bundle byte-identical; spot-checks pass on www.depletion.org, stale strings absent). **Next: WPSR w/e Dec 4 (Dec 9), FOMC Dec 8–9, CPI Dec 10, the Kpler strait-transit print (the clean reweight point — basis through Nov 11), corroboration of the Dec 1–2 mine claims, EIA v2 API recovery (OECD re-pull).** **Dec 2:** **Brent (Dec 1, February contract — the series rolled): settled $94.79** (+$4.35, +4.81% vs the February contract's Nov 30 settlement of $90.44 — Newsquawk/CNBC wire; Yahoo BZ=F 94.79 matches). The plotted level sits $0.87 below Nov 30's $95.66 — that gap is the **contract roll, not a price move**; the February contract itself rose nearly 5% on the day, from a session trough of $90.45 to a high of $95.34 (Newsquawk). Up on the IRGC mine claims (three on Dec 1, later raised to five for the day; a sixth claimed early Dec 2 — unverified, no ship named; Reuters), the coalition's intercept reports, Houthi attacks on Saudi energy infrastructure, and a 40% drop in empty-tanker capacity (Bloomberg). **WTI (Dec 1, January contract): settled $86.41** (+$4.01, +4.87%; session $82.29–$87.09; Yahoo CL=F matches) — same drivers plus strong US demand data (JOLTS, factory orders). WTI keeps tracking January (final trading day Dec 21); after the Brent roll, **no same-month basis is quoted** — the last same-month (January) spread was Nov 30: $13.26. **10-year (Dec 1): 5.054 — back above 5% for the first time since Nov 19 (5.052), after six straight closes below 5%**, up about 13bp on JOLTS job openings + factory data (Babypips). **IRGC mine-claim escalation (Reuters wire, Dec 2):** the IRGC raised its Dec 1 count to **five** tankers (two more from Tuesday night, announced Wednesday); the Navy said another tanker caught fire early Wednesday after striking a mine in the eastern strait, having entered a “prohibited area” with its identification and navigation systems switched off — still no ships named, unverified; CENTCOM has called earlier claims false (tanker-loss input HELD AT 1). **UKMTO #229 (Dec 2):** an LNG tanker struck by an unknown projectile during an outbound transit — crew safe, damage unknown (the first verified maritime incident since #228, Nov 27). **WSJ investigation (Dec 2):** **180+ cargoes of petroleum products worth about $1B** (fuel, LPG, petrochemicals, asphalt — not crude) have passed the US naval blockade since it began; all three trackers (Kpler/Vortexa/Windward) agree the crude trade is effectively shut; at least three Iranian LPG cargoes totaling 770,000 barrels reached Houthi-controlled Ras Issa (Yemen) in September–November (Windward); STS transfers in the Gulf; destinations include UAE, China, Pakistan, India. **Russia (RAND, Dec 1; Bloomberg, Dec 2):** record gasoline shortfall — production 506k b/d vs seasonal demand of 895k b/d, a **389k b/d gap, 43% below demand and beyond what imports can make up for**; November gasoline output fell 24% month-over-month on a daily basis, to 2.5M tonnes (Bloomberg exclusive, two industry sources); the diesel surplus is only ~11%, versus the usual ~2x. No new named refinery strike (the Nov 30 “Omsk hit” claim circulating on video platforms is YouTube-only, no wire — the Nov 11 Omsk strike is already in the 20-site window). **Pakistan (AP, Nov 29):** the military announced troops are being sent to Saudi Arabia to reinforce its defenses against the Houthis — the first deployment under the new trilateral defense pact. **US DFC (Al-Monitor, Nov 29, DFC statement):** the **$40B war-risk insurance program has issued no policies** since the March launch; London underwriters are still selling war-risk cover (7–9% of hull value). The sweep's “$64m Hormuz insurance” headline is a Nov 18 AJ report (a senior Navy official's claim about a single transit's insurance cost) — stale, not new. **AAA Dec 2:** diesel $5.5961 — the **36th straight daily decline**; gas $3.4961. **Crack pairing (Dec 2):** diesel 148.6 / gasoline 60.4 (paired to the Dec 1 WTI settle $86.41; Dec 1 re-paired same-day to 149.4/60.1). SPR unchanged at 273.465M (w/e Nov 20) — the WPSR w/e Nov 27 lands today 10:30 a.m. ET (after this pass; picked up next pass). 57th model run: horizon **15.0/50.0/35.0** — FLAT (Brent 95.66 → 94.79, still in the $90–100 band; transits 11 to Nov 11, one tanker loss, volume 5.66M b/d to Nov 11 — 21 days stale); candidate shadow 15.1/50.0/35.0 (unrounded 0.150772/0.499626/0.349602 — identical to runs 53/56); **draw band 0.45M b/d** — 250M floor ~Jan 11, 2027 (SPR 273.5M w/e Nov 20 → ~268.1M as of Dec 2). Calibration: 9 resolved, 2 open, Brier 0.2724 — no new lines (judgment unchanged). **Staging `e2eeeca6`** (bundle `C2Tg4nxD.js` — re-staged ~07:05 with the external review's six verified source fixes + one wire-faithfulness fix in the tanker item; geometry PASS local + live, verify-live staging PASS, spot-checks pass: 94.79/86.41/5.054/3.4961/5.5961/“contract roll”/“thirty-six”/“389k”/“not yet being felt”/“Tankertrackers”/“ISM”/“RBC-Ukraine, Dec 1”/“Dec 1 afternoon” present; the review's cuts confirmed; #228 stays dated Nov 27 — adjudicated again, the API's Nov 30 field is a registration timestamp; regression tests pass; crack endpoint “$148.6 on Dec 2” / “$60.4 on Dec 2” in the built HTML). **Prod `7346fecb`** (user green-lit ~07:08; same bundle — the geometry gate ran on these bytes; verify-live prod PASS, spot-checks pass on www.depletion.org). **Dec 1:** **Brent contract roll: January Brent settled at $95.66 on Nov 30 (+$0.22, +0.2%) — its final settlement as front month (first expiry Nov 30); the series rolls to the February contract, which settled at $90.44 (−$0.40) the same day** (Reuters wire; Yahoo BZ=F Nov 30 bar 95.66 matches; the Dec 1 live bar ~$90.4 tracks February — the ~5.5% live-bar "drop" is the roll, not a price move). Brent lost more than 18% in November (CNBC), its first monthly decline since June (Reuters). **WTI: January settled at $82.40 (−$0.68, −0.8%) — lost nearly 21% in November, its largest monthly decline since March 2020 (CNBC); WTI keeps tracking January through December (last trading day Dec 21 per CME rules).** **10-year: Nov 30 close 4.923 — a sixth straight close below 5%.** **AAA Dec 1:** diesel $5.6155 — the **35th straight daily decline**; gas $3.4889. **IRGC (Reuters, Dec 1):** the Navy's political deputy said its operational plan to counter the US naval blockade is "ready and will be implemented shortly," with targets that could include US military or civilian interests; the IRGC claimed **three tankers** were hit by mines while trying to leave the strait — the third on fire after a mine north of Oman's Musandam on a route Iran calls unauthorized — no ship names, no UKMTO warning, no confirmed losses (the tanker-loss input stays at 1). **OPEC+ (Dec 1):** reports that Iraq is weighing suspending or exiting OPEC over the capacity review were denied by Iraq's Oil Ministry ("do not reflect the actual nature or outcome"); Saudi Energy Minister Abdulaziz bin Salman: OPEC is "not breaking up" (Arab News, AAS). **Israel/US (AP, Dec 1):** Netanyahu backed off a strike on Iran this week after failing to win US support; US officials pressed Israel to wait for a new government (Trump told Axios he wants to know “who the government is” before a strike); Netanyahu's office called the AP report fake news. **Russia (Zelensky, Nov 30):** Ukrainian strikes affected 20 of Russia's largest refineries in January–November, costing tens of billions of dollars in revenue; he puts domestic gasoline shortages above 11% and diesel above 18% (Anadolu, UNITED24 — unverified); no new named refinery strike — the 20-site tally (Oct 24–Nov 29) is unchanged. **TTF/JKM:** the PricePedia weekly published Nov 30 (basis Nov 27) matches the plotted points (TTF $26.7 / JKM $27.2) — no new point; the gas panels, headings and stats strip were updated to the Nov 27 assessments (storage ~67% per PricePedia). **UKMTO:** +1 (#228, attack) — the Dec 1 re-fetch (the review flagged the missing raw payload) showed #228 is a **time-late report dated Nov 27** (Warning 228-26 prints incident date 27 Nov, 2018 UTC — tanker, unknown projectile, 6NM N of Khasab, no casualties; the API's Nov 30 date is a registration timestamp) — row corrected to Nov 27 (it bins into the Nov 23–29 weekly bar, not Nov 30–Dec 6); payload archived (ukmto-all-20261201T1411Z.json); coverageEnd Dec 1. **Crack pairing (Dec 1):** diesel 153.5 / gasoline 64.1 (paired to the Nov 30 WTI settle $82.40, same day). SPR unchanged at 273.465M (w/e Nov 20); next WPSR (w/e Nov 27) is Dec 2, 10:30 a.m. ET. 56th model run: horizon **15.0/50.0/35.0** — FLAT (only input moved: Brent 95.44 → 95.66, still in the $90–100 band; transits 11 to Nov 11, one tanker loss, volume 5.66M b/d to Nov 11 — 20 days stale); candidate shadow 15.1/50.0/35.0 (unrounded horizon 0.150772/0.499626/0.349602 — identical to run 53); **draw band 0.45M b/d** — 250M floor ~Jan 11, 2027 (SPR 273.5M w/e Nov 20 → ~268.5M as of Dec 1). Calibration: 9 resolved, 2 open, Brier 0.2724 — no new lines. **External review (Dec 1):** four factual corrections (FOMC Dec 16–17 → Dec 8–9 per the Fed calendar; WTI last trading day Dec 28 → Dec 21; Brent "19.0% (Reuters)" → "more than 18%" (CNBC); WTI "20.9%" → "nearly 21%" (CNBC)) plus the AP Israel item rewritten to AP's framing with the missing Netanyahu-office denial — all re-verified this session — and watch-item/gas-paragraph cuts; the review's missing-payload note exposed the #228 date error above. **Staging `8984ec51`** (bundle `BJwPsHUm.js`, geometry PASS local + live, verify-live staging PASS, spot-checks pass), then **re-staged `2bdfe936`** (bundle `BtSZ4o9E.js`) with the review's fixes + the #228 correction (geometry PASS local + live, verify-live staging PASS; spot-checks: "more than 18%"/"nearly 21%"/"Dec 8–9"/"Dec 21" tooltip/"fake news"/"backed off" all present; "19.0%"/"20.9%"/"Dec 28"/"Dec 16–17" absent). **Prod `675fcb61`** deployed ~07:18 MST on explicit user go-ahead — the same `BtSZ4o9E.js` bundle (geometry PASS local + live, verify-live prod PASS, spot-checks pass). **Nov 30:** **OPEC+ outcome (Nov 29): the 2027 production decision is deferred to the Jun 6, 2027 ministerial, “or earlier, if market conditions may permit” — the statement (opec.org) cites only “current market conditions and uncertainty,” no wars (the war framing is AFP's); it lists no 2027 quotas (a break with practice) and endorses the maximum-sustainable-capacity assessment as the reference for baselines; delegates say current targets hold through Q1 (Reuters, Bloomberg); the Iraq–Kazakhstan capacity dispute remains unresolved (Reuters, AFP, CNBC).** **UKMTO delayed reports (posted Nov 30) confirm two more Nov 28 projectile incidents: a tanker and a tug each struck on the port side by an unidentified projectile, no casualties or environmental damage (UKMTO #226–#227)** — ingested, coverageEnd Nov 30. **CENTCOM struck an Iranian sea drone attempting to lay sea mines in the strait (Nov 29) and says the primary transit routes remain clear of mines.** **IRGC claims a third tanker hit a naval mine off Ghanam Island, early Nov 30 — abandoned with a severe fire; unnamed and unverified (Tasnim, via CNBC); no confirmed new tanker loss.** **JMIC (said Nov 30, via CNBC): 109 transits in the 72 hours to Nov 30, vs about 138/day in 2025 (CNBC's figure).** **Houthis say they sent a “peace” proposal to Oman to mediate with Saudi Arabia (Al Jazeera, Nov 30); the coalition downed three cruise missiles and one drone aimed at western Saudi Nov 29–30 (CJFC).** **Russia:** no new strike on a named refinery confirmed in the 24 hours to the morning of Nov 30 (bne); new shortage stat — Egyptian gasoline (Port Said) now reaching St. Petersburg filling stations (Fontanka, Nov 29; The Insider: ~400,000 t of Egyptian gasoline declared since early August). The last settlements stand — **Brent $95.44 / WTI $83.08 (Nov 27)**; the BZ=F Nov 30 live bar printed ~89.2 vs the ~$94.9–95.8 wire — the **5th documented feed artifact** (wire plots when a settlement lands). **AAA Nov 30:** diesel $5.6323 — the **34th straight daily decline**; gas $3.5065. 10-year: 4.936 (Nov 27) remains the last close (no completed session as of this pass). SPR unchanged at 273.465M (w/e Nov 20). **TTF/JKM (PricePedia, pub. Nov 30, basis Nov 27):** €83.2 / €84.6 → $26.7 / $27.2 (converted at the ECB Nov 27 reference rate 1.0957). 55th model run: horizon **15.0/50.0/35.0** — unchanged (every input identical); candidate shadow 15.1/50.0/35.0; **draw band 0.45M b/d** — 250M floor ~Jan 11, 2027 (SPR 273.5M w/e Nov 20 → ~269.0M as of Nov 30). **Prod `65116455`** (bundle `BbWjRITO.js`, geometry PASS local + live, verify-live PASS, spot-checks pass; staged as `992b35b0` first) — carries the pass plus the external review's four fixes (OPEC+ attribution corrected against the statement itself; crack audit comment 153.8 → 154.5; Houthi item with the coalition's UN-backed-plan remark; tanker item reworded “another tanker” + cuts; my log's Nov 29 tails 5.6390/3.5178 → 5.6571/3.5174). **Nov 29:** **OPEC+ met today (Nov 29) — the first joint quota decision after the UAE's exit — and an agreement in principle to keep Q1 2027 production quotas flat was reported before the meeting (Bloomberg, two delegates); the formal statement had not been out as of ~16:05 Vienna time.** **An EU Copernicus satellite image (Nov 28) showed an unidentified ship on fire off Oman — reportedly struck by a projectile, the crew abandoning it (Reuters, Nov 29); the IRGC separately claimed a tanker hit a sea mine — both unverified and unnamed, so no confirmed new tanker loss (CENTCOM has called prior mine claims false).** **Hatami: "the strait stays closed" (GlobalSecurity Day 275).** **Russia overnight Nov 28–29: the Nurlino oil pumping station near Ufa (Bashkortostan) was struck (Militarnyi — a pipeline facility, the not-counted flag), Tolyattikauchuk (Tolyatti) was hit again (fire), and a refinery in the Nizhnekamsk industrial district (plant not identified) caught fire per Ukrainian outlets (Militarnyi/UNITED24)** — the strike window now runs Oct 24–Nov 29 (20 sites). Markets were closed Nov 28 (Saturday); the last settlement stands — **Brent $95.44 / WTI $83.08 (Nov 27)**; the Yahoo BZ=F Nov 27 bar printed 90.84 vs the $95.44 wire — the **4th documented feed artifact** (wire plotted). **AAA Nov 29:** diesel $5.6571 — the **33rd straight daily decline** ($0.8705 below the Sep 22 record); gas $3.5174. 10-year: 4.936 (Nov 27), a **fifth straight close below 5%** (no new close — weekend). No new inflation data (next CPI Dec 10, PPI Dec 15); SPR unchanged at 273.465M (w/e Nov 20). UKMTO: the Nov 28 Yemen hijack's interim slot **28082035 re-slotted to #225** (same sitecoreId — the second re-slot after the Oct #179 case; counted once); coverageEnd Nov 29. 54th model run: horizon **15.0/50.0/35.0** — unchanged (every input identical to run 53); candidate shadow 15.1/50.0/35.0; **draw band 0.45M b/d** — 250M floor ~Jan 11, 2027 (SPR 273.5M w/e Nov 20 → ~269.4M as of Nov 29). **Prod `48ea327a`** deployed ~07:18 MST on explicit user go-ahead (bundle `sU8H7RrR.js`, geometry PASS local + live, verify-live PASS, spot-checks pass) — carries the pass plus the external review's five fixes (Nizhnekamsk fire moved to the not-counted flag — plant unconfirmed; Nurlino re-attributed to Ukraine's Defense Ministry; the off-Oman fire now carries Al Jazeera's dispute over projectile vs mine; Tolyattikauchuk "no casualties"; OPEC+ item reworded with the Bloomberg/Reuters agreement-in-principle). **Nov 28:** **Brent settled at $95.44 (Nov 27, Jan contract, −$1.13, −1.2%)** — traded near $97 intraday before settling lower, but posted its first weekly gain in November, up over 3% (Reuters; NDTV Profit). **WTI settled at $83.08 (Nov 27, Jan contract, −$0.60)** — the first settlement since Nov 25 (no Nov 26, US Thanksgiving). **A US military aircraft disabled the blockade-runner M/V Pacific Archer (Nov 26):** CENTCOM said it launched precision munitions that struck the stern of the Palau-flagged ship after it left Bandar Abbas and attempted to run the blockade despite multiple warnings; the civilian crew is safe (CENTCOM, AP, Japan Times). **Kuwait summoned Iran's ambassador on Nov 27 with a formal protest note** over the Nov 26 strike; Italy named the two dead — Antonio Saccoccio, 65, and Emanuele Lo Russo, 36, both of Rheinmetall Italia — and Araghchi offered Italy's cooperation by phone (Arab News, Al Jazeera, The National). **The IRGC claimed Nov 27 that it fired warning shots at a US F-16 near Hengam Island** (Iranian claim; no US response) and that a tanker struck a naval mine and exploded in the strait, plus two more mine hits (unverified; CENTCOM has called such claims false). **Kpler (via The National, Nov 27): total Hormuz clearance averaged 9.25M b/d over the seven days to Nov 24 — about 54% of the pre-war 17.14M b/d** (a different measure from the model's 5.66M b/d strait-transit figure — clearance includes Gulf of Oman STS; not the clean reweight point). **Russia overnight Nov 27–28: Novoshakhtinsk (Rostov) struck again — the second strike this week (governor Slyusar, 50+ drones downed; a likely storage-tank fire, per ASTRA)** — and the **Samara linear production and dispatch station near Prosvet, Transneft's Urals export-blend hub (also struck Nov 14), was hit with a large fire** (a pipeline facility — the not-counted flag, not the refinery tally). **Mecca Defense Pact trilateral (Pakistan, Saudi Arabia, Turkey) met in Islamabad Nov 27** — pledged support for Saudi Arabia against the Houthi attacks; no decision on deploying troops to Yemen (AP, Al Arabiya). The Saudi Energy Ministry says a **Jazan damage assessment is under way** (Nov 27). 53rd model run: horizon **15.0/50.0/35.0** — unchanged (Brent in the $90–100 band; no other input moved); candidate shadow 15.1/50.0/35.0; **draw band 0.45M b/d** — 250M floor ~Jan 11, 2027 (SPR 273.5M w/e Nov 20 → ~269.9M as of Nov 28). **AAA Nov 28:** diesel $5.6664 — the **32nd straight daily decline** ($0.8612 below the Sep 22 record); gas $3.5305. **10-year:** 4.936 (Nov 27), a **fifth straight close below 5%**. No new inflation data (next CPI Dec 10, PPI Dec 15). UKMTO: +2 (#224 advisory Nov 26; 28082035 hijack Nov 28 — a cargo ship seized ~64 nm southwest of Balhaf, Yemen; the interim slot's third reuse, expect re-slot to #225); coverageEnd Nov 28. **Staging `0c2c076e`** (bundle `B7eEgkka.js`, geometry PASS local + live, verify-live PASS, spot-checks pass incl. the review's fixes and this session's corrections); **prod `e1c70c68` deployed ~07:38 MST on explicit user go-ahead — the same `B7eEgkka.js` bundle, verify-live prod PASS**. **Nov 27:** **Brent settled at $96.57 (Nov 26, Jan contract, +$1.96, +2.1%) — the highest settlement since Nov 6, a third straight gain (ICE via Reuters)**, with both benchmarks headed for their first weekly gain in four weeks. **WTI did NOT settle on Nov 26 (US Thanksgiving — CME futures ended early)**; the last settlement is Nov 25's $83.68 and WTI stood at $85.08 on Nov 27 (CNBC). **A projectile struck Aramco's Jazan refinery — a confirmed hit, Nov 26: a Nepali worker killed, several injured, some operations temporarily shut (Saudi Energy Ministry, which did not name an attacker)**; the coalition blamed the Houthis and said it destroyed the launcher in Hodeidah plus 50 targets across Sanaa, Hodeidah and Saada. **Kuwait (Nov 26): two Italian technicians (Rheinmetall Italia) were killed when Iranian drones hit an air-defense surveillance station in Kuwait, Kuwait and Italy say (Kuwait's first statement cited falling debris — sources differ); a Kuwaiti army officer and a Pakistani were injured — the war's first European civilian deaths; Kuwait blames Iran, Iran denies it and offers a joint probe (Al Jazeera/CBS/CBC)**. **Russia:** Slavyansk ECO (Krasnodar Krai) struck overnight Nov 25–26 — “serious damage” to a crude unit, storage tanks punctured (operator); it was already shut after a September strike (Kyiv Post); monitors reported a Kuibyshev (Samara) re-strike (not yet wire-confirmed — the site entry stays “Nov 24–25”); the Nov 26 overnight blitz also reportedly hit Transneft–Ural's Subkhankulovo pipeline hub (Bashkortostan) — added to the not-counted flag. **Russia's jet-fuel export ban was extended by government decree through Mar 31, 2027 — effective Dec 1 (TASS/Xinhua/UNN, Nov 27; per Novak's Nov 25 proposal)**; the government will consider in December whether to extend the gasoline ban beyond Jan 31. **OPEC+ (Reuters, three sources, Nov 27; also cited by CNBC): an agreement in principle to keep production targets unchanged through at least Q1 2027 at the Nov 29 meeting, with Iraq and Kazakhstan disputing capacity estimates.** **Tankers:** the IRGC claimed Nov 26 that two tankers (one with over 2M barrels) struck mines north of Khasab — unverified (Reuters); Iran's navy claimed Nov 27 that special forces “recovered” the two tankers US forces had seized — unverified, Iranian media only; 26 tugboats added to Iran's non-compliance list Nov 24 (Bloomberg). **Vortexa (via Bloomberg, Nov 26):** the 7-day average of daily transits (crude + products + LNG) stayed above 26 through Nov 19, up from below 25 for most of October; VLCC/Suezmax crossings slightly down, smaller tankers up; traffic may be underestimated (dark ships). The IMO counts 141 attacks on commercial ships since February, at least 15 in November (CBS). 52nd model run: horizon **15.0/50.0/35.0** — unchanged (Brent in the $90–100 band; no other input moved); candidate shadow 15.1/50.0/35.0; **draw band 0.45M b/d** — 250M floor ~Jan 11, 2027 (SPR 273.5M w/e Nov 20 → ~270.3M as of Nov 27). **AAA Nov 27:** diesel $5.7048 — the **31st straight daily decline** ($0.8228 below the Sep 22 record); gas $3.5476. **10-year:** no close Nov 26 (US Treasury market closed); last close Nov 25's 4.848, a fourth straight close below 5%. No new inflation data (next CPI Dec 10, PPI Dec 15). UKMTO: +0; coverageEnd Nov 27. **Staging `bceb213b`** (bundle `C1Ff1jEj.js`, geometry PASS local + live, verify-live PASS, spot-checks pass; carries the review's six fixes — Kuwait cause of death, Jazan attribution, Ras Tanura smoke date, OPEC+ Reuters sourcing, rial wording, watch-list trims); **prod `3876b053` deployed ~07:18 MST on explicit user
go-ahead** (same build as staging `bceb213b`; verify-live prod PASS, spot-
checks pass). **Nov 26:** **Brent +3.5% at $94.61 (Nov 25 settlement, Jan contract, +$3.21)** — a two-session rally of ~6% off Nov 23's $89.37, on the Houthi claim of an attack on the Ras Tanura refinery (Saudi's largest, ~550 kb/d) and on Riyadh's financial district, plus the run-up to Sunday's OPEC+ meeting (CNBC, Bloomberg). **Satellite imagery confirmed a huge plume of black smoke over the Ras Tanura peninsula (CNN/NASA/Planet Labs, Nov 26)**; the coalition said it destroyed four drones over the facility and did not say the refinery was hit (The National) — the damage assessment is still out. **OPEC+ (Bloomberg, Nov 26):** delegates say the group is weighing holding current quotas at the Nov 29 meeting; Iraq pressing for a higher capacity estimate. 51st model run: horizon **15.0/50.0/35.0** — unchanged (Brent in the $90–100 band; the transits input is now the week ending Nov 21 — same value, 11, fresher data); candidate shadow unchanged at 15.1/50.0/35.0; **draw band stays 0.45M b/d** — 250M floor ~Jan 11, 2027 (SPR 273.5M w/e Nov 20 → ~270.8M as of Nov 26 at band pace). **Russia:** Novoshakhtinsk (Rostov) struck again overnight Nov 24–25 — a six-hour, 50+ drone/missile strike, operations suspended (governor Slyusar); **Rystad: refinery runs at a more-than-20-year low** (Bloomberg, Nov 25). **UKMTO:** +2 (both dated Nov 25: #222 suspicious activity — a projectile exploded near a tanker ~50 nm west of Dubai, no damage, posted Nov 25; #223 an outbound tanker struck 18 nm east of Khasab, crew safe, a time-late report posted Nov 26 — the raw UKMTO file); coverageEnd Nov 26. The **three Nov 22 eastbound tankers were named: Sinokor VLCCs** Bahrain Prosperity (Liberia), Cameroon Prosperity, Romania Prosperity (Maritime Executive); the **missing Jordanian sailor from the Nov 17 ADNOC-linked tanker was found dead off Ras Al Khaimah on Nov 25** — the only missing person now is the Tara Gas crew member. **IRGC claimed an LNG carrier and two oil tankers struck mines (Nov 25, no vessel named — unverified; CENTCOM denies).** **Kuwait (Nov 26):** four injured, including two Italians, by falling shrapnel from an intercepted Iranian drone. **Israel (Nov 26):** military spokesman — ready to strike "at any moment, including on our own, without the Americans"; Netanyahu convening the security cabinet (Kan). **Iran:** claimed to have shot down a US MQ-9 and "Lucas" drones over the strait (Nov 25, unconfirmed); rial at a record low above 2.9M per dollar. **Kpler (via CBS, Nov 26): 147 transits in the week to Nov 23, down from 217 the week to Nov 1; tanker crossings at 11 a day (week ending Nov 21) vs ~50 pre-war; many crossings "dark"** — the volume print through Nov 16 (the pre-committed reweight point) is still not out. **AAA Nov 26:** diesel $5.7246 — the **30th straight daily decline** ($0.8030 below the Sep 22 record); gas $3.5554. 10-year: 4.848 (Nov 25), a **fourth straight close below 5%**. No new inflation data (next CPI Dec 10, PPI Dec 15). **Prod `c9bf8fe8` deployed ~07:35 MST** (bundle `jEZSe0GK.js`, same build as verified staging `5b63fa76` — the Nov 26 pass plus the review's three error fixes, two wording fixes, the Bessent caveat and the watch-list trims; my two "unverified" items — the Kushner remark and the rial record — checked out against Dawn/Express Tribune/Al Jazeera and the Israel National News flash and stay). Review response logged (logs/2026-11-26.md). **Nov 25:** **Brent back above $90 —
Nov 24 settled $91.40 (Jan contract, +$2.03)**, a V-shaped session (intraday
~$88, its lowest since Aug 27) that recovered on reports of attacks on
shipping around the strait (CNBC, Nov 24) — after Nov 23's $89.37 was the
first sub-$90 settlement since Aug 28 (89.31). The 50th model run: horizon
**15.0/50.0/35.0** (Brent ≥ $90 reverts it to 15.0; the settlement was the
only input change — transits/volume still through Nov 11, 14 days stale); the
candidate shadow is unchanged at 15.1/50.0/35.0, and the next Kpler print
(week to Nov 16) remains the clean reweight point. **Brent ≥ $90 reverts the
draw band to 0.45M b/d** — the 250M floor returns to ~Jan 11, 2027 (from
~Feb 9 at 0.30M). **Russia overnight Nov 24–25: two more Samara-region
refineries hit — Syzran (Rosneft, ~8.5–8.9 Mt/yr) and Kuibyshev (the plant in the city of Samara, ~7
Mt/yr; distinct from the Novokuibyshevsk plant)** (unit damage per the SBU and General Staff via Interfax-Ukraine/UNN — not the Defense Ministry, corrected by the Nov 25 review; fires confirmed; no halt confirmation yet); the
strike window runs Oct 24 → Nov 25 (19 sites). The General Staff also
confirmed three MiG-31s and two Su-34s hit at Savasleyka airfield (Nizhny
Novgorod region). **Houthis:** a projectile struck the PIF Tower in Riyadh
Nov 24 — the second strike on the building in under a week, 11 injured (Saudi
Civil Defence); Nov 25 they claimed an attack on the Ras Tanura refinery
(~550 kb/d, Saudi's largest, "caused fires") — the coalition said it intercepted four drones over Ras Tanura and did not say the refinery was hit (The National); the
coalition struck the Hodeidah port after ordering its evacuation (Al
Jazeera). **Iran:** Tehran told Washington through Qatari mediators (Nov 25)
it would **reopen Hormuz within 48 hours** once its demands — lifting the
blockade, ending the war "on all fronts" — are met (Reuters); Ghalibaf ruled
out talks until Iran's seven conditions. NBC: US officials are debating
targeting senior Iranian leaders; Hatami's "unimaginable" retaliation quote is unverified (the Nov 25 review found only his Nov 18 "even more devastating" warning, AFP) and is cut from the site. The IRGC Navy claimed two oil
tankers struck naval mines (Nov 25) — **unverified, no vessel named**;
CENTCOM has previously called such claims false, ISW sees no re-mining. **Kpler
(via Iran International, Nov 24):** non-Iranian Gulf exports averaged just
under 14M b/d in Sep–Oct (pre-war level), preliminary November ~12M b/d;
Saudi + UAE above pre-war, Kuwait + Qatar below; OPEC+ ministers meet Nov 29 to set 2027 quotas (CNBC; the "expected to hold" framing is unconfirmed — previews call the outcome open). **Russia export bans**
(Novak, Nov 25, Bloomberg wire): the Energy Ministry has proposed extending
the jet-fuel export ban (expires Nov 30); the gasoline-ban extension beyond
Jan 31 will be considered in December — a proposal, not a decree. Kyiv Post
(Nov 25): 16 refineries struck since Nov 1, some halted and some at reduced rates (not 16 halted); 110+ refinery
attacks since Jan 1. **UKMTO:** +2 (#220, #221, both Nov 22 attacks);
coverageEnd Nov 25. **AAA Nov 25:** diesel $5.7645 — the **29th straight
daily decline** ($0.7631 below the Sep 22 record); gas $3.5866. 10-year:
4.904 (Nov 24), a third straight close below 5%. **WPSR w/e Nov 20 applied
~08:50 MST** (the EIA host unblocked after the morning 403s; official CSV,
API prelim NOT used): **SPR 273.465M (−2.896M, third straight weekly
withdrawal above 2.5M, reported pace 0.414M b/d — ~8% under the model's
$90–100 band pace of 0.45M)**; commercial crude 418.906M (third straight
build, shrinking); distillates 105.616M (−5.9% YoY, East Coast −13.2%);
**utilization 97.5%** (third straight week above 95%, +5.2 pt YoY). No new
inflation data: BLS latest is 2026 M10 (CPI released Nov 10, PPI Nov 13; both on
the site); next CPI Dec 10, PPI Dec 15. **Prod `4dc3dc03` deployed ~09:37
MST** (bundle `CzcJTPT8.js`, same bytes as verified staging `8cb13194`;
also carries two follow-up copy edits rewording the 1982 month-end claim). **Review of
the pass (review-2026-11-25.md) fixed five errors in the
tree** (the price paragraph still described Nov 23; refinery damage
misattributed to the Defense Ministry instead of the SBU/General Staff;
"16 refineries halted" was 16 struck; the Nov 25 mine claim sat in the Nov 24
Brent note; "Aug 28/29" → Aug 28) and four of its own Nov 24 findings were
withdrawn — the restorations stand. The review's open items were closed the
same morning: the missing UKMTO Nov 25 payload archived with provenance
(ukmto-all-20261125T1456Z.json); Syzran and Kuibyshev had **not restarted as
of mid-November** (NV, corroborated by Ukraine Today/IntelliNews), so both
entries carry that status and the strikes add little new offline capacity; the
draw-band reversion to 0.45M b/d confirmed against draw_rate.py's documented
step function. **Staging `1fa78fe0`, prod `c93e18b0` deployed ~08:05 MST on
the user's go-ahead** (bundle `JNK9NL3k.js`), both re-verified live. **Nov 24:** **Brent settled at $89.37 (Jan contract) — the first sub-$90 settlement since the Aug 28 close (89.31); Reuters: “lowest close since Aug 31” — and January WTI settled at $80.17 for the first time** (December's final settlement was Nov 20); both fell ~$3.2 on the restart of Libya's Sharara pipeline and recovering Middle East flows (Reuters). The 49th model run: horizon **15.1/50.0/35.0** (the settlement was the only input change — transits/volume still through Nov 11, 13 days stale); the candidate shadow reproduces 0.150772/0.499626/0.349602 exactly, and the next Kpler print (week to Nov 16) remains the clean reweight point. **Brent < $90 switches the draw band to 0.30M b/d** — at that rate the 250M floor lands ~Feb 9, 2027 (vs ~Jan 11 at 0.45M). Treasury's “Operation Economic Outcast” wave 2 (Nov 23): 22 entities + 8 people in Iran's shadow-banking network; Bessent: the economy is “underwater” and its leaders “panicking” (Gulf News; “drowning” corrected by the Nov 24 review). Baqaei: the strait could reopen “within two days” if the US lifts the blockade, ends the war and unfreezes assets (Al Jazeera, AFP). Iranian state TV (IRIB, Nov 23) denied a tanker convoy is readying to break the blockade (The National, Nov 24; Windward's 16-tankers-at-Kharg figure stays cut — the anchor date is unresolved); a Nov 23 Iranian letter to the UN accusing Bahrain and Kuwait of facilitating US aggression and demanding reparations — signatory Gholamhossein Darzi, whom AFP/Yahoo/JPost name as Iran's UN ambassador and chargé d'affaires, also carried by WANA and Mehr (the Nov 24 review's “ABNA-only / Iravani” doubt didn't survive re-check; restored to the site — review response). The US is investigating Iran's possible role in cyberattacks on up to 50 commercial ships, two bound for Texas; a Trump administration official said there's no evidence of Iranian involvement (WSJ, Nov 23). **Iraq ordered a federal takeover of oilfields in areas under Kurdish security control** and handed all regional border crossings to the federal authority (Reuters, Al Jazeera, Nov 24). The Houthis claim an 11th Wing Loong II shot down over the Lahj coast (Saba, Nov 24; unconfirmed); the UK sanctioned the Houthi group and four senior officials, including interior minister Abdulkarim al-Houthi (Al Jazeera, AFP, Nov 24). UKMTO +2 (both time-late Nov 22 reports): #218 a bulk carrier hit by a projectile at Dibba, fire, no casualties; #219 three eastbound strait vessels struck by projectiles, all crew safe. UKMTO's weekly overview counts **263 transits in the week to Nov 18, down from 308 the week before, ~65% below pre-war** (UKMTO via Iran International, Nov 21; also Marine Insight, National Security Journal — the Nov 24 review's “both weeks can't be 65%” doubt is resolved: each week is measured against pre-war levels separately; restored to the site — review response). The 10-year closed at 4.918% on Nov 23, a second straight close below 5%. AAA Nov 24: the **28th straight daily diesel decline** ($5.7982, $0.7294 below the Sep 22 record). WPSR + EIA petroleum w/e Nov 20 land tomorrow (10:30 ET). **Prod deployed** `0ad387ae` (staging `d086e199`), both re-verified live — gate PASS, served strings confirmed. **Nov 23:** No new model input —
the latest settlement is still Nov 20 (Brent $92.57 / WTI $83.98; the Nov
23 session was open at pass time), no new Kpler edition, no confirmed loss
— the 48th run leaves the rows at 15.0/50.0/35.0 horizon. The escalation
pile grew overnight: **Trump told Fox (Nov 22) he is “inclined to resume
strikes after the new year”** (the US delay was “for at least another
week,” Ynet); foreign ministry spokesman Baqaei said Iran will “use all available means to
counter U.S. aggression” over the blockade (CBS, Nov 23; the “within hours”
IRGC line and its attribution to Gharibabadi/AFP weren't found — the Nov 23
review); **Bahrain invoked Article 51**, saying the
Nov 21 strike hit “purely civilian” targets; the “final solution” enrichment quote (attributed to Gharibabadi/Reuters) is
unconfirmed — no Reuters report found (Nov 23 review); Araghchi told Iran Daily
the enriched-uranium stockpile won't leave the country; Araghchi: talks on reopening the strait continue but the US is
“determined to escalate.” **Russia overnight (Nov 22–23): two more
refineries hit — Novoshakhtinsk (Rostov) is shut down** (Gov. Slyusar, via TASS, Nov 23) **and Permnefteorgsintez (Perm) was hit, killing one** (Gov.
Makhonin, via Moscow Times); fuel shortages have spread to at least eight regions (Moscow Times,
Nov 18, via Kyiv Post — the named sales limits are Leningrad, Nizhny
Novgorod, Arkhangelsk, Novosibirsk, Penza, Karelia and Buryatia; the pass's
Lipetsk–Belgorod list is unsourced). Kaleykino is Transneft's pumping
station near Almetyevsk, **Tatarstan** (not Krasnodar Krai); Tatarstan
reported no casualties — the “Tatarstan depot, five injured (Gov. Musin)”
entry wasn't found and is dropped. The **tanker toll is climbing: JMIC counts seven tankers hit
in the strait since Nov 16 (three off Oman on Nov 20–21)** and **Windward says at least 31 laden,
sanctioned tankers passed through the strait** (Nov 13–20); Trump (Fox,
Nov 22): “they'll all be at the bottom of the sea like the rest of the
navy”; UKMTO: 114 vessels transited with US assistance over Nov 19–21 (via
EA WorldView, GlobalSecurity). **Houthis claimed a strike on Aramco’s Rabigh
refinery** (Nov 22, unconfirmed); Houthi media say a Saudi strike killed 10 at a Hodeidah telecoms building (toll since revised to 17 workers killed, 11 wounded — Houthi telecoms dept via Xinhua, Nov 24; the pass's “now 4 killed / 18 injured” was the initial figure — Nov 24 review)
(Nov 23; Riyadh no comment). The Nov 23 pass's “early Nov 23” missile-and-drone
intercept duplicated the Nov 22 event and is cut (Nov 23 review).
**UKMTO:** +1 advisory (#217, Nov 22 — tanker(s) and military forces,
Gulf of Oman near Chabahar; unconfirmed reports of a US attack on an
Iranian tanker); no new incidents; count stands at 31 in October, ~19 in
November through Nov 18. **Gas — two new editions (missed Nov 17–22):**
JOGMEC (updated Nov 16) put the week Nov 9–13 at TTF $29.5 (Nov 13) and
JKM in the low-$30s, EU storage 70.8%; the Nov 23 PricePedia weekly put
**Nov 20 at TTF €88.5 and JKM €88.2 — $28.5 / $28.4 at the 1.0990 ECB
rate** (down €2.5 / €8.6 week over week, weak demand and recovering
supply). Plotted. (The Nov 20 source is PricePedia's own bylined weekly,
not the JOGMEC-sourced "Global LNG Hub" series — relabeled after the Nov
23 review flagged the mismatch; the original "Global LNG Hub (PricePedia)"
label came from my conflation of the two.) **BZ=F live-feed artifact (third occurrence):
the live bar printed $88.00 (−4.9%) while the wire showed Brent
$91.1–92.3** — not plotted; WTI live $81.64 (tonight’s settlement is the
next printed bar). **AAA Nov 23: the 27th straight daily decline** (diesel
$5.8182, $0.7094 below the Sep 22 record). Polymarket (thin): “Hormuz
traffic normal” by Nov 30 0.25%, by Dec 31 2.95%, the far rungs all
slipped (Dec 31 ’27 38.5%).

## Markets, shipping, and stocks

- **Prices (Nov 25 settles, plotted at the Nov 26 pass):** Brent **$94.61**
  (January contract, +$3.21, +3.5% vs the Nov 24 $91.40) and WTI **$83.68**
  (January contract, +$1.63, +2.0%) — a two-session rally of ~6% off Nov 23's
  $89.37 (CNBC, Yahoo Finance). Drivers: the Houthi claim of an attack on the
  Ras Tanura refinery (Saudi's largest, ~550 kb/d) and on Riyadh's financial
  district (Nov 25), plus the run-up to Sunday's OPEC+ meeting (Bloomberg:
  delegates weighing holding current quotas); satellite imagery later
  confirmed a huge plume of black smoke over Ras Tanura (CNN/NASA/Planet
  Labs, Nov 26) while the coalition said it destroyed four drones over the
  facility and did not say the refinery was hit (The National). Brent is
  down 16.6% from the Oct 30 settlement of $113.43. **Yahoo vs wire: the
  BZ=F bar closed at 94.61 = the wire; the CL=F bar closed at 83.68 = the
  wire — no feed artifact.** Brent–WTI spread $10.93. 10-yr: **Nov 25 close
  4.848** (O 4.844 / H 4.856 / L 4.801) — **a fourth straight close below
  5%**, −5.6bp on the day. JPMorgan expects Brent in the high $70s in H1 2027
  on an estimated supply surplus (CNBC, Nov 23). (Superseded bullet: the
  Nov 24 pass had logged the Nov 23 settles — Brent $89.37 / WTI $80.17, the
  first sub-$90 Brent settlement since Aug 28 — plus the contract-switch
  details; those points remain in the plotted series.)
- **CPI (released Nov 10, BLS USDL-26-1685):** October consumer prices **+0.4% MoM
  (SA)** — above the +0.3% consensus — and core **+0.3%**, the third straight
  month at that pace. **No headline or core 12-month rate was published** (the
  2025 shutdown left no October 2025 index), so September's 3.7% remains the
  latest official headline rate; gasoline's 12-month change was +37.4%. Futures
  fell; traders began pricing a possible December Fed increase (CNBC).
  **October PPI (released Nov 13, verified from the BLS API):** headline
  **+6.5% YoY — the largest since November 2022** (CNBC: "highest in nearly four
  years") after **+0.3% MoM (SA)**; September was revised +1.3% → +1.4%. Core
  (ex food, energy, trade) **+0.5% MoM (second straight month), +4.9% YoY**
  (Babypips/finwire). BLS-reported 12-mo (WPUFD4, unadj): Oct 6.5, Sep 6.3
  (unchanged), Aug revised 5.6 → 5.5. With the CPI's October annual rate
  unpublished, 6.5% is the latest official annual print — and the strongest
  case yet for a December Fed hike (CNBC: "keeping pressure on the Fed").
  November CPI, Dec 10.
- **AAA Nov 26 (applied):** gasoline **$3.5554** (−0.3¢), diesel
  **$5.7246** (−0.4¢) — the **30th straight daily decline since Oct 28**, and
  **$0.8030 below** AAA's Sep 22 record of $6.5276 (−12.3% from the record).
  The Nov 26 AAA pairs against the Nov 25 settlement $83.68 (no same-day
  settlement at the morning pass): **≈ $156.8 diesel / $65.6 gasoline**
  (Nov 25, after the same-day re-pair: ≈158.4 / 67.0; Nov 24: ≈161.5 / 69.8).
- **Hormuz:** UKMTO's **Nov 13 weekly overview** is now the operative figure:
  **139 outbound / 169 inbound transits** for the week to Nov 11 (≈65% below
  pre-war levels), 8 incidents in the Strait / Arabian Gulf / Gulf of Oman (two
  of unknown outcome, none sunk), 163 conflict-related incidents since Feb 28
  (Al Jazeera, Gulf News). **New entry this pass: #212 (attack, dated Nov 18 —
  a time-late report of a tanker struck by an unknown projectile in its engine
  room ~6 NM north of Khasab; all crew safe, damage unknown, vessel not
  named)** — India's shipping minister named the ship MT Navig8 Messi, the
  same name security firm Vanguard attaches to the Nov 17 #211 attack
  (ADNOC did not name the ship; Riviera), so the naming is contradictory and
  unconfirmed; #211 (the likely ADNOC L&S ship; fire
  extinguished, one crew missing) and the Tara Gas (#208, still unaccounted
  for) stand; no confirmed loss; **135 entries, coverage to Nov 22** (no new entries at the Nov 22 pass — #214–#216 remain the newest)
  (Nov 20: #213, a "suspicious activity" in the Gulf of Aden — yellow pin,
  no description, not an attack; Nov 21: **three new attacks #214–#216** — #214 struck on the port bow 8nm N of Khasab on Nov 20, fire onboard; #215 hit on the stern 11nm N and #216 in the engine room 17nm E on Nov 21; all outbound, no casualties reported, no confirmed losses — corrected from the archived payload by the Nov 21 review). **UKMTO's
  running count (ABC/AP, Nov 21): 31 attacks in October, ~19 in November
  through Nov 18 — more than in any earlier month of the war**; the IMO counts 34 confirmed attacks in and around the strait across October–November and 138 attacks on vessels across the Middle East since the war began; Iran is targeting the Omani/U.S.-facilitated rerouting,
  including disruption of STS transfers. **Iran claims a mine hit one of the
  Nov 21 tankers (state media; unverified, not tied to a UKMTO report —
  UKMTO describes projectile strikes).** **CENTCOM
  extended the blockade to ship-to-ship transfers (Nov 18 advisory)** —
  vessels receiving Iranian cargo at sea may be stopped, boarded, diverted or
  captured even without entering an Iranian port (it targets the LPG/jet-fuel
  exports Iran has sustained since July). **The rule is being tested: on Nov 19 a tanker
  took on Iranian crude via STS in the Gulf — if it clears the blockade, the
  first seaborne Iranian crude export since mid-July (TankerTrackers to
  Reuters).** **Hormuz war-risk insurance is now
  $64M per transit** (acting Navy Secretary Cao, Senate hearing Nov 17; ~$54,000
  pre-war). Prior entries stand: #209 (Nov 13 time-late, attack,
  crew safe) and #210 (Nov 17, "attempted boarding", Gulf of Aden — skiff
  repelled; not a strait incident, not counted in the weekly attack bars). The week's tankers are now identified in trade press: **Al Dhannah**
  (IMO 9783734, ADNOC-linked) = #205 per Live-AIS; **ON Phoenix** (IMO 9893228,
  fire, crew uninjured), no UKMTO number confirmed (Maritime Executive); and
  **#208 = Tara Gas** (Panama-flagged LPG; crew abandoned, one missing — see
  Current read). **Kpler (Nov 17):
  5 tracked transits Saturday, zero Sunday, vs 31 the prior weekend** — a
  weekend pattern plus a tracking gap, not a state observation; Windward: 7 on
  Nov 16 (one in dark mode). The IRGC's Nov 15 supertanker
  claim (≥2M bbl, "sank") is unverified — see Current read. JMIC's Nov 12
  advisory counts 181
  incidents since Mar 1 and about 211 vessels waiting at anchorages east of
  Hormuz; IMO (Nov 17) puts the count at 136 incidents Mar 1–Nov 11, 35 in
  October (different body/window — not reconciled). **OFAC's wind-down
  general licenses (GG — wind-down with Karnakis and Karnakis; HH — wind-down, limited safety/environmental and cargo-offloading transactions for persons and vessels blocked Oct 21) LAPSED Nov 20 at 12:01 a.m. EST with no extension
  found as of Nov 21** — the diesel deal's separate License 135 runs through
  Apr 7, 2027.
  The Iranian mine-strike claims (≥6 vessels since Nov 13, plus the Nov 21
  mine claim) remain unverified, state media only — see Current read. Kpler's latest full-month
  figure put October crude flows at 11.1M b/d (~2% below September); Kpler (Nov
  11) puts total Gulf exports incl. bypass routes at 16.7M b/d since early October
  vs ~17M pre-war; Kpler data reported by Reuters (Nov 9) put October crude
  exports through Hormuz at 10.3M b/d excluding Iran vs 13.5M pre-war (URL not
  yet located at review — kept with attribution). Kpler's "State of the
  Strait" newsletter (week ending Nov 16, pub. Nov 18): Gulf of Oman–China
  VLCC ~WS 308 on Nov 13 (−64% from the Oct 8 record of WS 841); October
  observed inventories +52M bbl with oil on water +86M; **OFAC General License
  HH (Iran wind-down) expires Nov 20**; Reuters put North Asia spot LNG at
  $31.30/MMBtu in the week to Nov 13 (a spot level, not an assessment — not
  plotted).
- **Oil flows (OPEC monthly, Nov 11; IEA OMR, Nov 13):** OPEC+ October output
  **41.23M b/d**, about **97%** of the pre-crisis February level (42.72M), based
  on outside estimates; **Saudi Arabia told OPEC its output rose 26% to 10.563M
  b/d** (from 8.372M in September), but OPEC's outside estimates put it at
  **9.194M** (Bloomberg via Rigzone). The IEA's own OMR count is lower — OPEC+
  **37.72M b/d** of crude in October (35.71M in September) — and says **Gulf
  exports excluding Oman reached 18.4M b/d, 26% below pre-war** and +1.6 m-o-m.
  The OMR sees Q4 supply at **105M b/d, 1.7M above demand** — a return to surplus
  as Gulf exports recover (BNN, Reuters, Baird, Arab News). At the G7 (Nov 10)
  Rubio said strait oil/fuel flows had reached 80–85% of pre-conflict levels on
  some nights, the gap being Iranian oil (AP). Iraq's lane near Oman is not yet
  implemented; **on Nov 17 Iraq restarted the long-idle (~12 years) Kirkuk–Ceyhan
  pipeline to Turkey at 120 kb/d, with plans to reach 500 kb/d** (Reuters, oil
  minister) — a pre-war bypass route back online. On Nov 20, Japan agreed
  to buy up to 8M barrels of Saudi crude for its national reserve (market
  conditions permitting) and gave Saudi Arabia temporary use of 16M more
  barrels of storage in Japan, on top of the 8M it already uses (joint
  statement, via SPA / Japan Times / NHK).
- **Iran / US:** neither side is moving toward a deal, but the channels moved
  and the strikes continued. **Nov 21:** the IRGC claims a **58th US MQ-9
  Reaper shot down** over the strait with a new air-defence system (Middle
  East Eye — unverified); **CENTCOM warned that keeping the buildup past December could erode readiness** and US and Israeli officials are urging strikes before the new year (FT; a US military official disputed the account); CBS
  (Nov 20) reports the U.S. and Israel are **"considering a new assault on
  Iran"**; Mossad chief Gofman is in DC for target briefings on the 4–7-day
  plan (missile stocks, nuclear breakout facilities, C2 nodes). **Nov
  18–20:** the NYT (Nov 18) reports Netanyahu is pressing Trump to join a
  four- to seven-day air campaign; Western officials told Bloomberg (Nov 19)
  the risk of large-scale US strikes is rising; on Nov 20 an IRGC aerospace
  adviser said Iran faces no limits on missile numbers, positions or
  facilities (via Al Jazeera). **Nov 19 updates:** the **Shenzhen trilateral
  (first Trump–Xi–Putin meeting)** produced UN-reform and nuclear-risk
  language plus a pledge to increase production and supply of refined
  petroleum products and "maintaining stable energy flows" (declaration text
  via TRT World, Daily Sabah) — the declaration itself makes no mention of
  Iran; at the summit, Trump said, "We're not going to let Iran have a
  nuclear weapon" (ANI); Trump departed. **CENTCOM's Nov 18 advisory extended the
  blockade to ship-to-ship transfers** (vessels taking Iranian cargo at sea
  may be stopped/captured without entering an Iranian port — the LPG/jet-fuel
  channel Iran has kept open since July). **USS George Washington has left the
  region** (5th→7th Fleet transition; two US carriers remain in the CENTCOM
  area). CENTCOM (Nov 19): "No American forces were injured during any of
  Iran's attempted attacks this week." **Iran's navy claims three tankers hit
  by naval mines east of the strait on Wednesday (Nov 18)** (reported Nov 19,
  state media, unverified — echoing the Nov 14 tanker claim; ISW sees no
  re-mining). A separate Nov 19 claim — two supertankers (4M+ barrels) struck
  mines on an "unauthorized" route — is in the tanker item. **Acting SecNav
  Cao: war-risk insurance for one Hormuz transit now costs $64M** (was ~$54,000
  pre-war). **Riffa, Bahrain (verified timeline):** On Nov 13,
  CENTCOM said the IRGC launched two one-way attack drones toward Bahrain and
  both were shot down by US forces, with "no injuries or damage" (CENTCOM,
  via MEE/RFE/RL; AP) — the first confirmed launch at a Gulf host state since
  early September (ISW-CTP). On Nov 15, the IRGC claimed six drones targeted a
  US radar at the Riffa helicopter base; Bahrain said it intercepted the attack
  and issued its first nationwide alert since September. **On Nov 17 CENTCOM called a
  new IRGC radar claim false** — the drones "were intercepted without any damage
  to US equipment or injury to American personnel" (Gulf News, CBS News); the IRGC separately claimed a Nov 16 MQM-170 drone capture —
  no US confirmation. **On Nov 17 the US struck back: fighter jets hit an IRGC
  missile launch site on Qeshm Island “in self-defense” after the day's drone
  attack on Bahrain** — the log calls it the first *publicized* US strike on Iranian
  territory since July (unverified); ABC/WSJ report unannounced *limited*
  strikes on Qeshm in recent weeks (JPost, Fox, CBS). Iran's deputy Qeshm
  governor: no damage to civilian areas (IRNA). **Iran's overnight answer
  (Nov 17–18): drones targeted US Patriot systems and drone/missile launch
  platforms at Kuwait's Ali Al Salem Air Base — the first Iranian attack on
  Kuwait in over two months** (Kuwait says it engaged the "drone threats"; no
  damage or casualties reported; the foreign ministry condemned the "flagrant"
  sovereignty violation — BBC, AP); a fourth attack on Bahrain in six days;
  Iran's army chief warned of a "stronger, more crushing" response "without
  geographic limitations"; Qatar called the attacks on its neighbors a
  "dangerous escalation" (BBC, Nov 18). **CNN (Nov 16, citing seven US
  officials): US intelligence indicates Iran is developing plans to detonate a
  dirty bomb or a chemical weapon in Washington, DC**, targeting senior
  administration officials; officials dispute the capability (CNN, BBC, Al
  Jazeera, JPost) — unverified; Trump said Iran would "pay a major price."
  **Iran's FM Araghchi met Oman's Sultan Haitham in Muscat (Nov 17)** (Tehran
  Times, Xinhua). **Acting SecNav Cao (Senate
  testimony):** the war is putting "strain" on the Navy; weapons stockpiles are
  dwindling; resources shifted from Asia-Pacific. **A THIRD US carrier group (USS Theodore
  Roosevelt, CVW-11) is now in the region** — the largest naval escalation of
  the week. **The Trump–Xi–Putin trilateral is confirmed for Nov 19 in
  Shenzhen** (Kremlin and White House; APEC sidelines, nuclear-arms focus;
  officials say the Iran war will also be discussed). IEA: Iranian October
  production fell to **1.86M b/d** — below the country's own refinery needs.
  **Mossad director Gofman:** met Ratcliffe and held talks with Witkoff in
  Miami (no breakthrough); he was due to brief Israel's security cabinet on
  his return (Times of Israel). Axios's "expected to consider approving action" is
  unconfirmed (review Nov 16). Netanyahu pressing for a resumed war, Trump refusing ("I could end it
  immediately"; the Saudis want the status quo — Iran is "disintegrating" —
  Axios). Bessent: the campaign is "working," "We are squeezing the regime"
  (ABC); a ~$1B Iranian-crypto seizure is planned. Qalibaf: US officials asked
  Putin to facilitate direct talks (AP; White House did not address it).
  **Trump moved VP Vance to domestic issues** (AP, Nov 13). Rezaei's "no single
  atom leaves" (Nov 11) and Ghalibaf's "ball in the American court" stand. The
  Qatari two-week window (JPost/i24) and the Israel Hayom interim-deal report
  ($8B in Qatari-held funds) remain unconfirmed.
- **Saudi / Yemen:** **a Houthi missile damaged the PIF Tower in Riyadh
  before dawn Nov 19** — windows blown out on several floors of the
  80-storey headquarters of Saudi Arabia's sovereign-wealth fund (Reuters
  sources, AFP witnesses, NYT); the coalition says "material damage" from
  falling debris and did not say whether the missile was intercepted. **Nov
  21: the coalition intercepted three Houthi ballistic missiles aimed at Riyadh — the second attack on the capital in days — after striking Hodeidah and Sanaa on Nov 20; the Houthis have warned airlines to avoid Saudi
  airspace** (JPost/Reuters). It also reported intercepting four ballistic
  missiles and a cruise missile aimed at southern Saudi Arabia and destroying
  launch platforms in Saada and Dhamar, and on Nov 18 a cruise missile aimed
  at Riyadh plus two drones. Reuters:
  Saudi Arabia expects its campaign against the Houthis to last **up to six
  more months, possibly into 2027**; Houthi rockets have killed at least 20 in
  the Kingdom. **Yemen's parliament approved a 55-article law designating the
  Houthis a terrorist organization.** Windward: 12 sanctioned tankers delivered
  an estimated 3.26M barrels of fuel to Houthi-controlled Ras Issa. Prior:
  **government-aligned forces withdrew from Dhubab and the
  Bab el-Mandeb area (announced Nov 15) and the Houthis moved in** (Al Jazeera) — while the Saudi front
  continues: Nov 13 — claimed **two drones at Pumping Station
  No. 3 east of Riyadh** (East–West pipeline; a second strike in 24 hours) plus
  **one drone at King Khalid International Airport** (Houthi spokesman Sarea, Al
  Masirah); no Saudi confirmation. Nov 17 — claimed **drone strikes on East–West
  pipeline pumping stations 8 & 9** (Al Masirah; Reuters: "launched drones
towards" the line); unconfirmed, no Saudi-side damage report — the Yanbu route
  (the export path around Hormuz) still has no confirmed hit. Their **Lahij offensive advanced ~12 km**
  before Saudi forces retook the ground on Nov 13, with Saudi close air support in
  Lahij and southern Taiz (Critical Threats, Khaleej Times). The coalition says at
  least 26 killed in the Kingdom since Sep 23 (Saudi authorities, via Al
  Jazeera, Nov 15 — re-verified post-review); Nov 14–15 it intercepted two
  Houthi ballistic missiles aimed at Riyadh (Nov 15) and three drones over the
  eastern region (Reuters, Gulf News). JMIC assesses the southern Red Sea / Bab el-Mandeb threat as **substantial**
  (via Kpler's "State of the Strait" newsletter, Nov 18). The GCC's Kuwait
  unified command (assigned Nov 10) has no operational date.
- **Iraqi Kurdistan:** the suspected drone attack on the **Khor Mor gas field**
  (late Nov 8 / Nov 9) suspended production (~2,800 MW of generation offline);
  **no claim of responsibility as of Nov 11**.
- **Russia:** **Reuters exclusive (Nov 18): Ukrainian drone attacks have cut
  Russian refineries' combined crude processing by 45% since late October** —
  to ~400,000 metric tons/day (≈3M b/d) from >700,000 at the end of October;
  **15 of 35 major refineries are disrupted or halted** (up from 9 a week
  earlier); the affected plants' combined nominal capacity ≈500,000 t/day ≈
  **54% of total primary refining capacity** (est. 930,000 t/day); the
  November average is still >500,000 t/day (5–10% below Sep/Oct). Named
  plants: Ryazan, Yaroslavl, Kirishi, Volga region. Reuters also reported the
  week's strikes included the biggest overnight drone attack on Russia since
  the war began. **the overnight Nov 17–18 strikes are confirmed at Ilsky and
  Afipsky, both in Krasnodar Krai — both already in the site list** (Ilsky a
  repeat of the Sep 26 strike, three killed; Afipsky struck Nov 6): regional
  officials reported fires at two unnamed facilities after drone debris fell;
  local residents identified the refineries (ASTRA, Moscow Times, Nov 18). The
  site tally stands at **15 sites** (window Oct 24–Nov 18) — the first pass
  added them as new entries ("17 sites"), corrected to 15 at review. The
  reported Nov 17 drone attack on
  **Bashneft-Ufaneftekhim (Ufa)** (UA Unmanned Systems Forces; Bloomberg,
  Rigzone) remains unconfirmed — Bashkortostan authorities say all plants
  operating normally, no significant damage, no fire reported — the tally
  excludes it and Ufa remains a watch-list item. Salavat (Bashkortostan, ~10
  Mt/yr) was struck overnight Nov 16–17, a repeat of the Oct 8 strike; no
  critical damage reported (Moscow Times). **Zelensky (Nov 15
  address): "more than 55% of Russia's oil refining capacity" neutralized** — up from the Oct
  4 figure of 51% (Defense Ministry) and the Sep 9 Forbes ~54%; Ukraine's claim,
  not independently verifiable — it now sets the LOW end of the spread (45–80%
  remaining). A **second record drone wave: 1,441 UAVs downed Nov 16–17** (the
  prior record was 1,336 on Nov 15–16); the Russian MoD claimed **184 drones
  intercepted Nov 17–18** over Belgorod, Rostov, Krasnodar, Crimea and the Sea
  of Azov (UA.NEWS). The **Crimean Bridge's road span COLLAPSED** after strikes
  on two consecutive nights (Nov 16–17) — the road link is severed, the rail
  arch is damaged (Ukrainian General Staff, via BBC, Guardian); Peskov: it will
  be restored "even better than before." Prior entries stand: TAIF-NK at Nizhnekamsk (Nov 15, the plant's only
  ELOU-AVT-7 unit hit); Volgograd (Nov 13 General-Staff claim; four killed);
  Omsk (Nov 11, third strike). **Damage tally (Rand, via Moscow Times, Nov
  17): Norsi, Yanos and Novokuibyshevsk completely halted; Ryazan ~−90%, Omsk
  ~−50%, Volgograd ~−50%; Moscow has urged refineries to shift to lower-grade
  gasoline** (Reuters via Moscow Times). Standing: **Reuters reported Nov 12 that fuel
  shortages have returned in at least six regions** (via National Security
  Journal); long queues at Volgograd petrol stations (Archyde); **wholesale
  gasoline sales fell 31%** (Bohnert via Moscow Times, Nov 16); CERAC's October
  report says **diesel loading volumes at Russian ports tripled in October** while
  the producer ban (exceptions for global supply) runs through Jan 31, 2027.
  **Diesel:** the FT (Nov 11–12) reports Russian diesel exports roughly doubled in
  October — **135,000 → 271,000 b/d (Kpler)** — after an early-October US–Russia
  diesel deal and a pause in Ukrainian refinery strikes; **none of the four
  US-bound tankers has delivered**, the Agioi Fanendes is waiting off the East
  Coast for a buyer. The IEA plans a further 71M-barrel release of emergency
  stocks by end-February 2027, about 15M of it diesel (OMR, Nov 13, via Business
  Upturn).
- **Gas (TTF/JKM):** **two new editions landed this pass (missed Nov 17–22).**
  JOGMEC updated Nov 16 (week Nov 9–13, Dec delivery): TTF **$29.5** (Nov 13;
  up from $28.0 on Nov 6 — colder weather, reduced Norwegian supplies —
  unplanned maintenance at Troll and Asgard — and the first Dunkelflaute of
  the winter); JKM **low-$30s** (Nov 13; down from low-$31s on Nov 6 — the
  price touched the high-$27s on Nov 10 as US–Iran tensions receded, then
  rebounded on South/Southeast Asian spot buying); EU storage **70.8%** on
  Nov 13 (AGSI+, down 14.6% YoY, 20.3% below the 5-yr average). JOGMEC's
  JKM text is internally inconsistent on Nov 13 (lead: "fell to low-USD
  30s on 13 November"; later: "pushed JKM up to the high-USD 30s/MBtu" the
  same day) — the plotted 30.2 follows the lead sentence. PricePedia
  published its Nov 23 weekly (Nov 20 values, in €/MWh): TTF **€88.5**
  (−€2.5 w/w), JKM **€88.2** (−€8.6 w/w, steepest of the three), Henry Hub
  €10.6 (+€0.6) — “weak demand and recovering supply.” Converted at the **ECB
  reference rate 1.0990 (Nov 20)** (as printed by O&G ME): **TTF $28.5,
  JKM $28.4**. Both editions plotted as assessed points; headings updated
  (TTF +160%, JKM +165% vs pre-closure). The earlier CFD quotes (TTF
  $27.27 / JKM $27.52, Nov 21) and the Reuters/Kpler North Asia spot level
  ($31.30, week to Nov 13) remain un-plotted quotes, as before.
- **WPSR w/e Nov 20 (released Nov 25, 10:30 a.m. ET; ingested ~08:43 MST,
  applied ~08:50 MST — the morning 403s cleared):** SPR **273.465M
  (−2.896M w/w)** — third straight weekly withdrawal above 2.5M (after
  −2.649 and −3.174); reported pace **0.414M b/d**, ~8% under the model's
  $90–100 band pace of 0.45M b/d; now below the Aug 1982 month-end (273.593M)
  as well. Commercial crude ex-SPR **418.906M (+1.110M)** — third straight
  build, shrinking (+4.7, +3.4, +1.1). Gasoline **217.682M (+1.733M)**.
  Distillates **105.616M (+0.715M)**, −5.9% YoY (112.227M a year ago); East
  Coast PADD1 **24.218M (−0.202M)**, −13.2% YoY (27.901M). 4-wk average
  distillate supply 3.888M b/d → ≈27 days of use. **Refinery utilization
  97.5% w/e Nov 20 (+1.9 pt, third straight week above 95%, +5.2 pt YoY vs
  92.3%)** — from WPSR table2 (the WPULEUS3 API lags a week on release
  morning); third-highest of 2026, behind 98.0 (Aug 28) and 97.8 (Sep 4); crude runs rose
  428 kb/d to 17,346 kb/d. Net imports (incl. SPR) 2,981 kb/d (+1,893 w/w)
  — the w/e Nov 13 plunge to 1,088 was a one-off. Draw-rate re-baseline
  (0.45M band): 250M ~47 days (~Jan 11 2027), 180M ~203 days, 70M ~447
  days; at the reported 0.414M pace: 250M ~52 days (~Jan 16 2027). Site
  updated (stats strip, SPR + commercial + refinery copy, watch item,
  cascade → Dec 2): staging `8cb13194` (bundle `CzcJTPT8.js`), re-verified
  live; prod `4dc3dc03` deployed ~09:37 MST on the user's go-ahead
  (carries this pass + two follow-up copy edits rewording the 1982
  month-end claim — "after July 1982" / "since Jul 1982" — same
  substance). **Inflation:
  no new data — BLS latest is 2026 M10 (CPI released Nov 10, PPI Nov 13; both on
  the site); next CPI Thu Dec 10, next PPI Tue Dec 15 (BLS schedules).**
- **WPSR w/e Nov 13 (released Nov 18, 10:30 a.m. ET; ingested ~08:52 MST):**
  SPR **276.361M (−3.174M w/w)** — second straight weekly withdrawal above 2.5M
  and the largest since the week ending Aug 21 (−3.700M; Aug 28's −3.122M was smaller — corrected at review); below every month-end level
  since Sep 1982 (EIA monthly — the last month-end below it was Aug 1982 at 273.593M, so "since Aug 1982" was imprecise; Sep 1982 was 277.884M; Reuters' "since Oct 1982" described the 279.5M Nov 6 level). Commercial crude ex-SPR **417.797M (+3.380M)** — second
  straight weekly build. Gasoline **215.949M (+5.193M)**. Distillates
  **104.901M (+1.571M)**, −5.6% YoY (111.080M a year ago); East Coast PADD1
  **24.419M (+0.635M)**, −7.8% YoY, −26.7% 2-yr. Total incl. SPR
  **1,501.299M (+6.030M)**. Net imports (incl. SPR) 1,088 kb/d (−2,155 w/w).
  **Refinery utilization 95.7% w/e Nov 13 (95.2% w/e Nov 6)** — the seven-week
  sub-95% streak (Sep 18–Oct 30) ended the week ending Nov 6; the Nov 6 print
  was missed in the Nov 12 pass while the EIA API lagged (data-quality note in
  the log). Site updated (stats strip, SPR + commercial paragraphs, refinery
  section, WPSR watch item, cascade → Nov 25): staging `0d4a5e44`, prod
  pending.
- **WPSR w/e Nov 6 (released Nov 12; superseded by the above):** SPR 279.535M
  (−2.649M); commercial crude 414.417M (+4.657M); distillates 103.330M
  (+4.071M), 6.8% below last year; East Coast 23.784M (12.2% below).
- **STEO November edition (released Nov 10, ingested Nov 10):** October world
  balance is a **1.7 mb/d net build — the first build month since February**; the
  September draw was cut 2.94 → 0.97 mb/d; 2027 is a build every month; the
  cumulative draw is fully made back by **April 2027**. EIA Brent: 2026 $97 (was
  $96), 2027 $86 (was $84). Scheduled spread check (Nov 12 settlement $95.82 vs
  the workbook's H2 2026 Brent $102.59): **≈ −$6.8** — negative side, the
  market-above-EIA gauge NOT met, no reweight. (Next check at the Dec edition
  against the Nov 20 settlement.)
- **IEA OMR November edition (released Nov 13, ingested Nov 13):** October
  observed inventories **built +52 mb (+1.7 mb/d)** — the first increase since
  June; oil on water +86 mb (highest since January); on-land stocks remain at
  their lowest since at least 2016 (OECD total −47 mb). **Cumulative draw: 462 mb
  since the start of the war (Feb 28)** — the same end-February anchor the Oct
  edition used; the Nov-edition point (−462) is plotted in world-stocks.json.
  Refinery runs **81.3 mb/d** (seasonal low, −1.3 m-o-m); December forecast 84.7;
  2026 refining forecast **−2.2 mb/d**. 2026 demand −2.7 mb/d to 102.3; October
  supply 105.4. The 71M-barrel release is not printed on the public OMR page —
  confirm in the full report.

## Next dates

- **Tomorrow (Nov 25, 10:30 ET)** — the WPSR + EIA petroleum weekly (w/e
  Nov 20): inventories + the SPR weekly bar (last: 276.361M w/e Nov 13) —
  the first print since Brent crossed back under $90 (draw band now 0.30M
  b/d; 250M floor ~Feb 9, 2027 at that pace).
- **Fed H.15:** the page/XML lagged as of the morning pass (latest in the
  XML: Nov 19 = 5.04); official Nov 20–22 values pending — the five-day
  cross-check (Nov 13–19, H.15 vs Yahoo) is within 1–2bp, so the plotted
  Nov 20 bar (4.912, Yahoo session close) is well supported.
- **The next Kpler flow edition** (week to Nov 16) — the clean
  transits/volume reweight point; the preliminary days may settle 1.5–2×
  higher.
- **TTF/JKM:** both new editions ingested (JOGMEC Nov 16 update; Global
  LNG Hub Nov 23) — the next assessed print is the JOGMEC week of Nov
  16–20, expected ~Nov 30.
- Whether the Iranian-loaded STS ship transits and how CENTCOM responds;
  any OFAC extension or new license for the lapsed wind-down GLs;
  corroboration of the IRGC 58th-Reaper claim and the JMIC count of seven
  tankers hit since Nov 16 (the IRGC mine claims — two supertankers Nov 22 —
  remain state media only, unverified).
- OPEC+ ministerial, Nov 29 (2027 policy); STEO Dec edition, ~Dec 11 (next
  scheduled EIA–market spread check); **CPI, Dec 10**.
- **The standing reweight condition remains met** after the Nov 8 review. This
  pass added no confirmed loss (#212 is a damaged tanker with all crew safe —
  not lost; #211's missing crew member still unaccounted for; the Tara Gas
  remains unaccounted for; #213 is a Gulf of Aden "suspicious activity", not
  an attack; Iran's mine claims — three tankers Wednesday (Nov 18) and two
  supertankers (4M+ barrels) Nov 19 — are state media only, unverified); the STS blockade
  extension and the PIF Tower strike are regime-level escalations, not
  physical inputs; **the next Kpler print is the clean transits/volume
  reweight point** (the Nov 13 edition was adopted in-place on the existing
  basis — volume 5.66M through Nov 11, transits 11 — no basis switch);
  **open question: the model's volume basis — Kpler's strait-transit
  total-oil 7-day average (now 5.66M) vs other measures (the clearance-based
  8.3M, the Bloomberg ~10M provisional read, the Reuters-reported 10.3M
  October crude-only) — any basis change moves the STATE/HORIZON rows and
  needs an explicit decision.**
- Watch: **Iran's next move after the PIF Tower strike and the STS blockade
  extension** (judgment entry, user's call); **the tanker that took on Iranian crude
  by STS on Nov 19 (first export since mid-July if it clears)
  — does it transit, and how does CENTCOM respond to it**; **Iran's mine
  claims — three tankers Wednesday (Nov 18) and two supertankers (4M+ barrels)
  Nov 19 (state media) — any corroboration (names, AIS, wreckage)**; **the Tara Gas — confirmed lost/sunk or salvage, and
  the two missing crew members total** (one Tara Gas, one on the ADNOC L&S
  ship — #211 = ADNOC is likely but unconfirmed); **the dirty-bomb report — any
  corroboration or declassification**; **the Houthi East–West pipeline claim
  (stations 8 & 9) — any Saudi-side confirmation**; corroboration of the IRGC
  supertanker claim (hull name, AIS, photos); the MQM-170 drone-capture claim
  (no US confirmation) and what the two-carrier posture (after the George
  Washington's departure) brings; the Dominica Prosperity salvage and any
  independent confirmation of the 400,000 bbl release; the #199 tanker's
  identity; the Qatari two-week window; Khor Mor attribution; the Ceyhan
  ramp-up (120 → 500 kb/d) and the Iraq–Oman lane; the Fed's reaction to the
  6.5% PPI print (December-hike pricing); whether the 10-year holds below 5%
  (back under on Nov 20 at 4.912 after six straight closes above); the OMR
  paywalled PDF for the month-by-month
  inventory detail; the Volgograd halt (wire confirmation of the
  General-Staff claim still open); 10 UKMTO entries (#166, #172, #173, #189,
  #192, #193, #194, #196, #199, #200) carry API date drift against the
  adjudicated incident dates (registration-timestamp pattern; #166 stands on
  its explicit report date) — none applied; #202's API type was re-classed
  (flagged, not applied).
- **Prod:** `a982a4f1-fdec-43a0-ac81-23be10111809` (bundle
  `index.astro_astro_type_script_index_0_lang.CXAfn5bb.js`) — deployed
  ~07:30 MST Nov 22 on the user's explicit green light. Same bytes as
  staging `07f15650`. Carries the Nov 22 morning pass PLUS the external
  review's fixes (Houthi timeline: Nov 21 — three missiles **and two
  drones** (one toward the Riyadh region, one toward southern Saudi
  Arabia); late-Nov-21 Mecca-region alert; early-Nov-22 — one missile
  (western Saudi) **and one drone toward the Riyadh region** (Anadolu,
  Siasat — the review's “drone was Nov 21” correction reversed after
  re-verification); the uranium line attributed as Iran's position,
  not Gharibabadi's words; the radar-damage “unverified” caveat; the
  “three-day pause” framing cut from the site (it is GlobalSecurity's
  ops-report language, but its “since the Nov 18 attacks” premise
  conflicts with the site's own record: last Bahrain Nov 17, Kuwait Nov
  18); the diplomacy item trimmed 2,355 → 1,747 chars) PLUS the Nov 11
  crack-comment entry restoration (no rendered change). verify-live prod
  PASS (all charts, no console errors); spot-check: “two drones”,
  “southern Saudi Arabia”, “a drone heading toward the Riyadh region”,
  Mecca alert, “Patriot radars” present in the live HTML; JS bundle
  carries 5.8445 / 3.6448 / “twenty-sixth straight decline”. Supersedes
  `a3cc2a54` (below). **Staging and prod are in sync.**
- **Staging:** `07f15650-ef05-4914-b9c5-904cd4917448` (same bundle
  `CXAfn5bb.js`; Nov 22 ~07:29 MST; supersedes `ab54a79c`) — the Nov 22
  pass + the external review's fixes + the drone restoration (see prod
  `a982a4f1` above). Geometry gate PASS on the shipped bytes; verify-live
  staging PASS; live spot-check PASS.
- **Staging (superseded):** `ab54a79c-f3f8-400b-bc28-3deaf32f36c3` (bundle `index.astro_astro_type_script_index_0_lang.CXAfn5bb.js`;
  Nov 22 ~06:42 MST; supersedes `daca3220`) — the Nov 22 morning pass (pre-review): AAA Nov 22
  (gasoline $3.6448 / diesel $5.8445 — **26th straight decline**, $0.6831
  below the Sep 22 record), DATA_AS_OF → Nov 22, ukmtoCoverageEnd → Nov 22
  (no new entries), watchlist (the Nov 21 Bahrain strike — IRGC claims two
  Patriot radars hit, civilian facility fire, two injured; the CENTCOM
  F-16 denial; the Nov 20 Qatar talks — not formal, uranium stays; the
  early-Nov-22 Houthi interceptions + Mecca-region alert), the crack
  comment log +Nov 22 pairing (161.5/69.1). No new settlement (weekend),
  no new Kpler, no new assessed TTF/JKM. Geometry gate PASS on the shipped
  bytes; verify-live staging PASS (22 charts, end-dots, no console errors);
  spot-check: new strings present ($5.84, $3.64, “twenty-sixth straight
  decline”, “Patriot radars”, “Al Rifa”, “at all”, “Qatari delegation”,
  “not difficult”, “danger alert in the Mecca region”), stale strings
  absent (5.8649, “twenty-fifth straight decline”, 0.6627). Prod
  `a3cc2a54` untouched at the time (then moved on the user's green light —
  `a982a4f1`, above).
- **Staging (superseded):** `daca3220-a8dc-4d6e-98db-b12cd8845a93` (bundle `RIW4NMW5.js`;
  Nov 21 ~07:57 MST; supersedes `f5c28224`) — the Nov 21 pass WITH the
  external review's copy fixes (review-2026-11-21.md): the #214–#216 UKMTO
  details corrected from the archived payload (#214 port bow 8 NM N of
  Khasab, fire onboard, Nov 20; #215 stern 11 NM N, Nov 21; #216 engine room
  17 NM E, Nov 21; no casualties reported — the morning pass had the three
  entries shuffled and the casualty status overstated), Hodeidah/Sanaa
  coalition strikes dated Nov 20 (before the Nov 21 Riyadh intercepts), the
  Iran mine-claim "strayed" quote removed (CNBC: restricted area east of the
  strait), the 10-yr and Brent drivers re-sourced (Reuters safe-haven bid /
  EnergyNow: Brent −3.4%, WTI −5.2% on the week), the FT CENTCOM item
  softened ("could erode readiness", US and Israeli officials urging strikes
  before the new year, US-military-official dispute noted) with the
  Bloomberg/Belali/OFAC lines and the repeated "not rushing" cut from the
  diplomacy item, IMO's 138 scoped to "attacks on vessels across the Middle
  East", OFAC GG/HH described per OFAC's Oct 21 action (Karnakis and
  Karnakis; persons and vessels blocked Oct 21), and the watchlist trimmed
  (tankers 1,996 → 1,632, diplomacy 1,906 → 1,527, Houthi 1,247 → 1,204,
  rates 941 → 846 chars — counts verified against the tree). Same data as
  `f5c28224` (no new prices). Geometry gate PASS on the shipped bytes;
  verify-live staging PASS (all charts, no console errors); spot-check:
  14/14 corrected strings present, 7/7 stale strings absent on the built
  HTML. Log's UKMTO diff + OFAC description corrected per the review (marked
  "corrected per the Nov 21 review").
- **Staging (superseded):** `f5c28224-6c4b-4e32-a6cc-5ae172dd9e4c` (bundle `CPmHej2M.js`;
  Nov 21 morning ~07:05 MST; supersedes `fa649602`) — the Nov 20
  settlements plotted (Brent $92.57 Jan; WTI $83.98 — the December
  contract's **final settlement**, the series tracks the January contract
  from there; the BZ=F $88.75 live-bar divergence resolved as a feed
  artifact — the bar closed at the wire), 10-yr Nov 20 close **4.912**
  (the six-straight-above-5% streak ends — the panel renders "back below
  5%"), AAA Nov 21 (gasoline $3.6594 / diesel $5.8649 — **25th straight
  decline**, $0.6627 below the Sep 22 record), watchlist (three UKMTO
  attacks #214–#216 + the 31-in-October / ~19-in-November count, IMO
  34/138, the Nov 21 Iranian-navy mine claim, OFAC GG/HH wind-down lapse,
  the Nov 21 Houthi Riyadh intercepts + Hodeidah/Sanaa strikes, the IRGC
  58th-Reaper claim, the FT CENTCOM readiness warning + hardliners), the
  Brent chart/paragraph re-typed to the Nov 20 settlements + the front-month
  roll note, the crack comment log +Nov 20/21 pairings (163.7/71.0;
  162.3/69.7), UKMTO 135 entries (#143–#216, coverage to Nov 21; payload
  archived), DATA_AS_OF → Nov 21. Geometry gate PASS on the shipped bytes;
  verify-live staging PASS (all charts, no console errors); spot-check:
  current strings present ($92.57, 83.98, 4.912, "back below 5%", $3.66,
  $5.86, "down twenty-five days in a row", "nine more tanker attacks",
  #216, Hodeidah and Sanaa, "58th such claim", "wind-down general
  licenses", "data as of Nov 21", "31 attacks in October", "138 incidents in
  total"), stale strings absent (91.98 (up 3 cents), six straight
  sessions, front month until Nov 20, $3.69, six more tanker attacks, "holds
  above 5%"). Prod `9ae84709` (below) untouched at the time. (Prod then
  moved on the user's green light — `a3cc2a54`, below; note this build's
  watchlist copy was the pre-review text — the #214–#216 details and OFAC
  description it shipped were wrong, fixed in `daca3220`/`a3cc2a54`.)
- **Staging (superseded):** `fa649602-7386-4eba-8c33-f193e4ed3577` (Nov 20 follow-up
  redeploy ~07:10 MST; supersedes `debb2932`) — the morning pass (`debb2932`: AAA Nov 20
  applied (gasoline $3.6898 / diesel $5.8982 — 24th straight diesel decline),
  DATA_AS_OF → Nov 20, UKMTO coverage → Nov 20, watchlist updated) PLUS the
  external review fixes (blockade-test date → "reported Nov 19" + conditional
  "first export since mid-July **if** it clears"; the Saudi Gazette quote cut
  to the headline; the IRGC statement → Brig. Gen. Ali Belali, adviser to the
  IRGC Aerospace Force commander, "no limitations… in the number of missiles,
  launch positions or available facilities"; the unverified Araghchi line cut)
  PLUS UKMTO #213 (a Nov 20 "suspicious activity" in the Gulf of Aden —
  yellow pin, no description, not an attack; 132 entries, #143–#213; payload
  archived). No new settlement plotted (US session pre-open). Geometry gate
  PASS; verify-live staging PASS (all charts, no console errors).
  **Prod is now in sync** (`9ae84709`, below).
- **Prod:** `a3cc2a54-ed8a-4ffb-8d31-a2554b373a93` (bundle `RIW4NMW5.js`) —
  deployed ~08:00 MST Nov 21 on the user's explicit green light.
  Byte-identical to staging `daca3220` (same bundle). Carries the full Nov 21
  pass (Nov 20 settlements: Brent $92.57 Jan, WTI $83.98 Dec final; 10-yr
  4.912 — the six-above-5% streak ends, panel renders "back below 5%"; AAA
  Nov 21, 25th straight diesel decline; UKMTO #214–#216, 135 entries,
  coverage to Nov 21; the OFAC GG/HH wind-down lapse; the Houthi Riyadh
  intercepts + Hodeidah/Sanaa strikes; the IRGC 58th-Reaper claim (unverified);
  the FT CENTCOM readiness warning; DATA_AS_OF Nov 21) plus the external
  review's copy fixes (see staging `daca3220` above). Live verify-live PASS
  on the prod URL (all charts, no console errors); spot-check on the live
  HTML: 9/9 corrected strings present, 7/7 stale strings absent. Supersedes
  `9ae84709` (below).
- **Prod:** `9ae84709-3460-4627-8602-c876f15e5a87` (bundle `CtMNM3iV.js`) —
  deployed 07:05 MST Nov 20 on the user's explicit green light. Carries
  everything in staging `fa649602`: AAA Nov 20 (gasoline $3.6898 / diesel
  $5.8982 — 24th straight diesel decline), DATA_AS_OF → Nov 20, the external
  review's copy fixes (blockade-test date "reported Nov 19" + conditional
  "first export since mid-July if it clears"; Saudi Gazette quote cut to the
  headline; the IRGC statement → Belali, Aerospace Force adviser; the
  unverified Araghchi line cut; Japan–Saudi storage clarified), and UKMTO
  #213 (Gulf of Aden "suspicious activity", not an attack; 132 entries,
  coverage to Nov 20; payload archived). Same JS bundle as staging
  `fa649602`. Geometry gate PASS on the shipped bytes; live verify on the
  prod URL PASS (all charts, no console errors). Supersedes `aed95fa3`
  (below).
- **Prod:** `aed95fa3-42ae-46b6-b56d-f0be6f8903b0` (bundle `DPRixaif.js`) —
  deployed 21:29 MST Nov 19 on the user's explicit green light. Carries the
  Kpler Nov 13 map update **plus the external review's copy edits**
  (review-2026-11-19.md: Navig8 Messi attribution corrected to #211-per-
  Vanguard / minister's account matching #212; RAND outages → the full Moscow
  Times list (Norsi, Yanos, Novokuibyshevsk halted; Ryazan −90%; Omsk/Volgograd
  ~half; Kirishi ~one-third); Novak wording → the Moscow Times account; the
  Channel 12 line without the unfound "coming days" quote (the Mossad detail
  was the Washington Post's, cut for length); CENTCOM mines line paraphrased
  (the "free and clear" quote dated to Aug/Oct, not Nov 19); Shenzhen
  declaration re-typed; Houthi/Diplomacy/Tankers/Russia flags trimmed). Same
  JS bundle as staging `12834fc5` (the review's edits are HTML-inline, not
  bundle); the HTML carries the reviewed wording. Geometry gate PASS on the
  shipped bytes; live verify on the prod URL PASS; spot-check: current strings
  present (5.7M · 67%, 4.4M · 58%, "media briefing Nov 13", "5.66M b/d in the
  seven days to Nov 11", "11 tankers crossing a day"), stale strings absent
  (7.2M · 58%, 3.0M · 8%, "through Oct 28; recent figures", "coming days",
  7.195). A fresh rebuild of the post-review tree is byte-identical to the
  deployed dist (no build race on the review's 21:29:38 model.md touch).
  Supersedes `b466c1e1` (below). **Staging `12834fc5` is now behind prod**
  (pre-review HTML) — re-baseline at the next staging deploy.
- **Staging:** `12834fc5-0946-4bb1-a67a-7f866b1886de` (bundle `DPRixaif.js`;
  supersedes `c05fbcfe`) — the Kpler map update: the map labels moved to the
  Nov 13 media briefing's 7-day averages through Nov 11 (Hormuz 5.7M b/d ·
  67% below pre-war; Red Sea 4.4M b/d · 58% above pre-war), the caption
  re-typed with the preliminary-four-days caveat, and the Gulf-oil watch item
  now cites the primary edition (5.66M strait transits excl. Iranian-origin,
  8.3M clearance, 11 crossings/day) alongside the Bloomberg ~10M provisional
  read. The Nov 19 afternoon pass (`d9e95cd6` → `c05fbcfe`) is carried in
  the daily log, not listed here. Geometry gate + live verify PASS;
  spot-check 4/4 current strings present, 3/3 stale absent.
  **Prod moved past this build: `aed95fa3` (above) carries this map update
  plus the review's copy edits — this staging version is now behind prod.**
- **Staging:** `00dfb368-a079-493f-b352-8599e413f34b` (bundle `BVr62kKN.js`;
  supersedes `a6c9e663`) — the Nov 19 review re-verification restoration: the
  diplomacy item regained "maintaining stable energy flows" (declaration text
  per TRT World, Daily Sabah — the review's "not found in the coverage" was a
  false positive) and Trump's verbatim summit line, "We're not going to let
  Iran have a nuclear weapon" (ANI; the previously quoted wording "Iran will
  not get a nuclear weapon" was a paraphrase, not verbatim). The unverified
  "SBS" citation was dropped. The SPR paragraph was aligned to the Nov 18
  corrected wording as deployed on prod ("since the week ending Aug 21
  (3.7 million)" / "below every month-end level since September 1982 — the
  last month-end below it was August 1982 (273.6 million, EIA monthly
  data)"); the working tree had carried a weaker variant ("lower than at any
  month-end since August 1982, when it held 273.6 million") — ambiguous,
  since 276.361M is ABOVE the Aug 1982 month-end. SUMMARY contradictions
  fixed (Current-read annotation, Iran/US bullet's NYT/AJ/NPR attribution,
  Hormuz bullet's "ADNOC/Vanguard" → Vanguard only, per Riviera). Geometry
  gate + live verify PASS; spot-check: all restored strings present, all
  stale strings absent (incl. the weaker 1982 variant). **Prod unchanged at
  `f3f2bd28` — staging is ahead.**
- (Staging: `a6c9e663-ebbf-467e-a330-30c39f4dc2bd` (bundle `BVr62kKN.js`;
  supersedes `b7126bb1`) — first cut of the restoration above; carried the
  weaker 1982 variant. Superseded by `00dfb368`.)
- (Staging: `b7126bb1-230a-4a97-a87d-85d25425c2ea` (bundle `DkXmUbFU.js`;
  supersedes `6fbc1d2f`) — the Nov 19 morning pass: Nov 18 settlements
  plotted (Brent $91.95 / WTI $83.26 — the EIA-build driver, +3.4M vs an
  expected ~58k; WTI's lowest close since Aug 26), 10-yr 5.066 = **fifth**
  straight close above 5% (the Nov 18 log's "streak would END" LIVE-value
  error corrected in the series note and watch item), AAA Nov 19
  ($3.7212 / $5.9298 — 23rd straight diesel decline), UKMTO #212 applied via
  ukmto-fetch (131 entries, coverage to Nov 19; payload archived with
  provenance), watchlist + snapshots updated (PIF Tower strike, STS blockade
  extension, Shenzhen trilateral outcome, George Washington departure, the
  Navig8 Messi naming contradiction, Reuters' 45%-processing-cut Russia
  exclusive). Geometry gate + verify-live PASS on the live URL; spot-check:
  new strings present ($91.95, $83.26, 5.066/fifth straight, $5.93/$3.72,
  PIF Tower, ship-to-ship, first trilateral meeting, MT Navig8 Messi,
  "six more tanker attacks", "45% since late October"), stale strings absent
  ($93.14 settle copy, "four straight sessions", "five more tanker attacks").
  Carried the review's false-positive Shenzhen removal and the regressed SPR
  wording ("since Aug 28 (−3.122M)") on the live page — superseded by
  `a6c9e663` above.)
- (Staging: `6fbc1d2f-f438-4cc6-9bcb-36597d2ea3f6` (bundle `DxXRhJgv.js`;
  supersedes `0d4a5e44`) — the WPSR w/e Nov 13 pass **plus the review's four
  fixes + copy edit, plus a further tightening of the 1982 claim** (~14:28
  MST): "largest weekly withdrawal since the week ending Aug 21 (3.7M)" (not
  Aug 28 — 3.700M > 3.122M), "below every month-end level since September
  1982" with the Aug 1982 month-end (273.6M) named as the last below it (the
  276.361M level is above the Aug 1982 month-end, so "since Aug 1982" was
  imprecise; verified against the EIA monthly series — no month-end
  Sep 1982–Aug 2026 below 276,361k), refinery copy = "second straight week
  above 95% after seven weeks below it (Sep 18–Oct 30)" + "crude runs fell
  by 129,000 barrels a day" (total inputs ROSE 53k b/d, 17,178→17,231,
  WGIRIUS2), SPR deliveries paragraph = "From Sep 11 through Oct 30, weekly
  withdrawals had stayed under 1 million barrels" (max 0.785M). The review's
  open item (4-wk distillate supply 3.96M b/d) resolved: EIA's own
  days-of-supply series prints 26.5 days w/e Nov 13 (implies 3,959 kb/d;
  components give 4,010/3,992) — 3.96M stands. Geometry PASS; live verify
  PASS; spot-check all fixed strings present, stale absent. **Prod then
  matched (`f3f2bd28`); the Nov 18 settlements followed on staging as
  `b7126bb1` above.** Superseded by `b7126bb1`.)
- (Staging: `0d4a5e44-cda9-4489-b66f-0f9c7a6e4394` (bundle `DxXRhJgv.js`;
  supersedes `0da23143`) — the full WPSR w/e Nov 13 site pass (~11:03 MST):
  sprWeekly +276.361, commercialCrude2026 +417.797, stats strip (SPR 276.4M /
  distillate 104.9M), SPR + commercial-crude paragraphs and aria re-typed,
  refinery section re-typed (95.7% w/e Nov 13, 95.2% w/e Nov 6), WPSR watch
  item → the result, cascade → Nov 25. Superseded by `6fbc1d2f` above after
  the review fixes.)
- **Prod:** `b466c1e1-3a88-4597-98cd-414b8b109852` (bundle `BVr62kKN.js`) — deployed ~07:26 MST Nov 19 on the user's explicit green light; same bundle bytes as the verified staging `00dfb368`. Carries the full Nov 19 morning pass (Nov 18 settles Brent $91.95 / WTI $83.26, 10-yr 5.066 fifth straight above 5%, AAA Nov 19 23rd decline, UKMTO #212, PIF Tower, STS blockade extension, George Washington departure, Reuters 45% Russia processing cut) **plus the review re-verification restorations** ("maintaining stable energy flows" per TRT World/Daily Sabah; Trump's verbatim "We're not going to let Iran have a nuclear weapon" per ANI; SPR paragraph at the Nov 18 corrected wording). Live verify-live PASS on the prod URL; spot-check: 6/6 current strings present, 6/6 stale strings absent. Supersedes `f3f2bd28` (below). *(Staging and prod were in sync; prod moved
  to `aed95fa3` at 21:29.)*
- (Prod: `f3f2bd28-5519-43bc-9977-1da4a3c6e17a` (bundle `DxXRhJgv.js`) — deployed ~14:35 MST Nov 18 on the user's explicit green light; bytes identical to the verified staging bundle `6fbc1d2f`; live verify-live PASS; spot-check 11/11 present, 7/7 stale absent. Superseded by `b466c1e1` above.)
- (Prod: `0f9dcf9a-d5ad-448a-bd4e-b26ebb01d942` (bundle `F-uAUDyj.js`) — deployed 08:50 MST Nov 18 on the user's explicit green light; pre-WPSR state. Superseded by `f3f2bd28` above.)
- (Prod: `bebb8610-9b48-4a37-80f3-685e5c23cf54` (bundle `Cx7Zzkii`) —
  deployed 17:03 Nov 17 on the user's green light (verify-live PASS + content
  spot-check matched). Superseded by `0f9dcf9a` above.)
- **Staging:** `0da23143-4e64-4301-bab4-fcf8de1186fa` (bundle `F-uAUDyj.js`;
  supersedes `836bb4cb`) — the Nov 18 morning state plus the external
  review's six fixes (review-2026-11-18.md): Russia tally de-duplicated to
  **15 sites** (Ilsky/Afipsky already listed; the Nov 17–18 strikes folded
  into their entries), Ilsky/Afipsky attribution corrected (residents named
  the plants; Afipsky capacity dropped), EIA time 10:30 a.m. ET, "State of the
  Strait" re-attributed as a newsletter citing Kpler, #211 = ADNOC → "appears
  to be", Novak's lower-grade-gasoline directive + Rand halts moved to the
  refinery-outages flag; copy trimmed (Russia 2,316→940 / 4,192→3,657 chars,
  diplomacy 1,981→1,285, tankers 1,682→1,319, commercial-crude paragraph);
  the unsourced "Qeshm 48-hour window" removed. Geometry gate + live
  verify-live PASS; spot-check 6/6 new strings present, 4/4 stale strings
  absent. **WPSR w/e Nov 13 and the Nov 18 settlements still pending — EIA
  rows (stats SPR/distillate, cascade, WPSR watch item) unchanged.**
  Superseded by the pre-review morning state below; the same state shipped to
  prod as `0f9dcf9a` (08:50 MST).
- (Staging: `836bb4cb-a7db-4015-b1d0-a481c858b073` (bundle `DAYfhz-R.js`) —
  pre-review Nov 18 morning-pass state: UKMTO #211 (likely ADNOC L&S,
  coverage to Nov 18), russiaStruckRefineries +2 (17 sites — corrected to 15
  at review), russiaSnapshot (Ufa claim not counted, Crimean Bridge road-span
  collapse, 184 drones, Rand three-complete-halt tally), watchlist (Kuwait Ali
  Al Salem + Hatami + Qatar, dirty-bomb report, Muscat, JMIC "substantial",
  two missing crew, Iran's Nov 18 mine claims, 10-yr four straight closes),
  AAA Nov 18 applied (gasoline 3.7502 / diesel 5.9594), DATA_AS_OF → Nov 18,
  commercial-crude paragraph re-typed (Nov 6 week ROSE 4.7M to 414.4M — the
  copy still said "fifth straight decline" as of Oct 30). Geometry gate +
  verify-live PASS; content spot-check 14/14. Superseded by `0da23143`; the
  evening state follows below.
- (Staging: `49b24b0a-8981-4faa-8df7-b229c87fd9a2` (bundle `Cx7Zzkii`) — evening-pass state (Nov 17 settlements at the wire,
  10-yr 5.103, UKMTO #210, Tara Gas, Qeshm, Kirkuk–Ceyhan — see `d8d76800`
  below) plus the post-review fixes (review-2026-11-17.md, evening section):
  price-paragraph drivers corrected (Bahrain launches + Tara Gas second strike;
  Qeshm "later that day" — the strike reports postdate Brent's settlement;
  Kirkuk removed from the price copy); Brent note de-sourced ($3 range cut;
  "Tara Gas (UKMTO #208)" phrasing fixed); crew numbers per India's official
  count (21 of 24 Indian crew ashore, two in hospital, one missing); the
  "first publicized strike since July" claim marked unverified; diplomacy and
  tanker watch items shortened (1,520→1,056 and 1,560→1,255 chars). Plus the
  two UKMTO items: **#210 re-typed "attempted boarding"** (first-class type
  added — crisis.ts union + header note, ukmto-fetch.mjs KNOWN_TYPES + header,
  test template, UkmtoChart copy "hijackings, attempted boardings, …"; all
  regression tests pass; the live fetch now reports #210 clean, and the 8
  remaining flags are the pre-existing date-drift/#202 set) and the **evening
  payload archived** (research/data/ukmto/ukmto-all-20261117T1625S.json,
  67 entries #143–#210, with provenance; supersedes the morning 06:22 file).
  Geometry gate + verify-live PASS on the live staging URL (all 22 charts, 7
  endpoint dots, no console errors); content spot-check passed ($93.14 ×3,
  $86.01 ×2, "launched at Bahrain" ×1, "Later that day" ×1, 21-of-24 crew ×1,
  "attempted boardings" ×1, all old error strings ×0, Kirkuk ×1 = flows item
  only). **Prod is `bebb8610-9b48-4a37-80f3-685e5c23cf54`** (same bundle
  `Cx7Zzkii`; deployed 17:03 MST on the user's green light, verify-live PASS
  + content spot-check matched) — staging and prod were in sync until the
  Nov 18 morning staging deploy above (836bb4cb).
- (Staging history: `d8d76800` / `EcqLCQkL` was the pre-review evening build —
  Nov 17 settlements at the wire (Brent $93.14 / WTI $86.01, Newsquawk), 10-yr
  5.103 (fourth straight close above 5%), UKMTO #210 (then mapped to hijack),
  Tara Gas identification, Qeshm in the diplomacy item, Kirkuk–Ceyhan in the
  oil-flow item, crack pairing re-paired same-day (165.4 / 72.8). Superseded
  by `49b24b0a`.)
