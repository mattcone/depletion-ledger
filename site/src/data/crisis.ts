// Dashboard data — single source of truth. Update here after each research pass.
// All figures sourced from the research project (`../research`) — each array's
// comment carries its source and as-of date.
//
// Data policy: verified observations only, no interpolation. Every chart point is a
// real observation with a source; `approx: true` marks a source's rounded estimate
// (e.g. "Brent near $80 on Jun 22") and renders as a hollow marker.

export const DATA_AS_OF = "2026-12-30";
// Date of the most recent daily pass — the "Last updated" line. Bumped to the
// pass date on every pass (Dec 10, 2026); DATA_AS_OF keeps tracking the newest
// settlement date, which lags until the day's settlement lands.
export const PASS_DATE = "2026-12-31";
// War began Feb 28, 2026 (report: "Pre-war (Feb 28)"; ACLED damage inventory "since Feb 28"; IEA supply loss "since Feb").
// Day count = days elapsed since Feb 28 → Sep 9, 2026 = Day 193.
export const CRISIS_DAY_1 = "2026-02-28";
export const MODEL_DAY_1 = "2026-06-30"; // depletion model established

export interface SeriesPoint {
  date: string; // ISO date of observation
  value: number;
  approx?: boolean; // source gave a rounded estimate
  note?: string; // DATA-ONLY provenance — never rendered on the site (tooltip-hygiene rule, Dec 14; see references/charts.md). Keep the full per-day record here; it just doesn't go on a chart.
  tip?: string; // short tooltip-only label (price + source). Tooltips render tip or the chart's source-type fallback — never note. Never put ephemeral streak state here (it goes stale).
  fred?: boolean; // true = value from the FRED weekly spot series; unset/false = futures close or settlement (tooltip source labels derive from this)
}

// ---------- Brent, $/bbl — 2026 YTD (observed points) ----------
export const brentYtd: SeriesPoint[] = [
  { date: "2026-01-15", value: 70, approx: true, note: "pre-crisis (est.)" },
  { date: "2026-02-27", value: 76, approx: true, note: "pre-closure level" },
  { date: "2026-03-08", value: 100, approx: true, note: "first >$100 in four years (closure Mar 4)" },
  { date: "2026-03-18", value: 126, note: "intraday peak — March +65%, largest monthly rise on record" },
  { date: "2026-04-20", value: 95.48, note: "settle · ceasefire hopes mid-April" },
  { date: "2026-06-22", value: 80, approx: true, note: "diplomatic signals, partial reopening" },
  { date: "2026-06-30", value: 74, note: "Day 1 of the model" },
  { date: "2026-07-31", value: 83.76, note: "July monthly avg (EIA, Sep 9)" },
  { date: "2026-08-31", value: 88.1, note: "August monthly avg (EIA monthly / straits.live, Aug 29 update; Yahoo's August closes average 88.08). Re-dated from Aug 29 (a Saturday) to match the July monthly-average convention (Jul 31)." },
  { date: "2026-09-02", value: 95.57, note: "Nov/May spread $14.19 — contango widening" },
  { date: "2026-09-04", value: 95.7, note: "settle +$3.66 · tanker war begins" },
  { date: "2026-09-08", value: 97.13, note: "Settlement; Business Recorder reports $97.92 instead. The difference is unresolved." },
  { date: "2026-09-09", value: 100.71, note: "settle +$3.58 · intraday high $101.25" },
  { date: "2026-09-10", value: 108.03, note: "close +$6.82 in a day (Yahoo front-month; Convex cross-check)" },
  { date: "2026-09-11", value: 104.61, note: "settle −2.8% (CNBC)" },
  { date: "2026-09-14", value: 105.68, note: "closing price (Yahoo, corrected Sep 15)" },
  { date: "2026-09-15", value: 108.75, tip: "Closing price (Yahoo, nearest-month futures contract; corrected from $108.50)", note: "closing price (Yahoo front-month; corrected from $108.50). Before the shutdown, the East–West pipeline carried about 4M barrels a day to Yanbu, according to Reuters. Stored oil at the port was estimated to cover 5–7 days of exports." },
  { date: "2026-09-16", value: 105.83, tip: "settlement · down 2.7% (CNBC)", note: "Settlement down 2.7% (CNBC). Prices fell as the US energy secretary called the pipeline outage 'brief and temporary,' 'measured in days.' Officials and analysts point to weeks; no official damage assessment or repair schedule has been published." },
  { date: "2026-09-17", value: 104.82, tip: "settlement · down 1.0% (Yahoo, nearest-month contract)", note: "settlement (Yahoo front-month; −1.0% vs Sep 16). A second straight down session in the settlement series as Saudi bypass hopes — the 20M-barrel ship-to-ship sale and pipeline repair targets — eased disruption fears (Reuters/CNBC; CNBC framed it as the 'third day')." },
  { date: "2026-09-18", value: 103.87, tip: "settlement · down 0.9% (Yahoo, nearest-month contract; also reported by CNBC)", note: "settlement (Yahoo front-month; −0.9% vs Sep 17; CNBC concurs). A third straight down session; the week finished roughly flat. JPMorgan: Middle East flows averaged ~17M b/d over 10 days, and satellite imagery shows ~2.8M b/d moving through Hormuz over six days. Rapidan: the pipeline outage will constrain Saudi exports through at least the end of September." },
  { date: "2026-09-21", value: 100.34, tip: "settlement · down 3.4% (Reuters)", note: "settlement (Reuters, November contract; −3.4% vs Sep 18). A fourth straight down session and the lowest since Sep 9. Both presidents arrived in New York for the UN General Assembly; no meeting between them has been confirmed. Saudi Arabia is again shipping oil through the strait (WSJ: ~2.4M b/d over the past two weeks, per Kpler)." },
  { date: "2026-09-22", value: 99.25, tip: "settlement · down 1.1% (Yahoo, nearest-month contract; news: below $100)", note: "Session close (Yahoo, November front-month; −1.1% vs Sep 21) — the first close below $100 since Sep 8 (Reuters) and a fifth straight down session. Drivers: the first acknowledged US–Iran contact since June (Witkoff and Kushner met Araghchi on the UN margins, Sep 22) and the East–West pipeline restart. News: Brent fell below $100 on Tuesday (OilPrice/Reuters; TradingEconomics: 'fell to $99')." },
  { date: "2026-09-23", value: 103.08, tip: "settlement · up 3.9% (Reuters)", note: "Session close (Yahoo, November front-month; +3.9% vs Sep 22) — five straight down sessions reversed and the first close back above $100 (Reuters). Drivers: Iran's security-council secretary gave Washington four to five days to accept Tehran's seven conditions, a written road map (up to 60-day regionwide ceasefire, phased strait reopening) produced no announced breakthrough from the second New York round, and a Supreme Leader adviser said the war could extend to the Indian Ocean." },
  { date: "2026-09-24", value: 106.60, tip: "settlement · up 3.4% (Yahoo, nearest-month contract) · intraday high $108.23", note: "Session close (Yahoo, November front-month; +3.4% vs Sep 23; intraday high $108.23). The strait's risk premium came back: the Houthis fired the first missiles at Saudi territory since the pause began (six ballistic missiles at Taif and Yanbu, all intercepted), France said it would send troops and air-defence systems to protect the Red Sea port of Yanbu, and Iran's security-council secretary restated the four-to-five-day deadline in harder terms — 'talk is enough, negotiations are enough, now we must act.' Prices retreated in the afternoon from the intraday high on Iran's seven-day road map to reopen the strait (Araghchi; NYT)." },
  { date: "2026-09-25", value: 104.32, tip: "settlement · down 2.1% (Reuters)", note: "Settlement (Reuters; −$2.28 vs Sep 24) — a third straight close above $100 and a small weekly gain. Friday's decline: hopes that the US and Iran could negotiate a phased path toward ending the war and reopening the strait outweighed worry over the Houthis' escalating attacks on Saudi oil facilities (Reuters). The Wall Street Journal reported the rejection of Iran's seven-day proposal after Friday's settlement. Watch how prices respond when futures trading resumes." },
  { date: "2026-09-28", value: 105.28, tip: "settlement · up 0.9% (Reuters)", note: "Settlement (Reuters, November contract; +$0.96 vs Sep 25, +0.9%) — a fourth straight close above $100. Brent jumped toward $108 in Asian trading on Monday after the rejection of Iran's seven-day proposal, then eased. Foreign Minister Araghchi met Qatari mediators on Sep 28 in separate sessions and said Iran expects an official US response to the amended proposal on Sep 29; the Houthis vowed 'severe consequences' for Saudi Arabia after strikes on a Taiz market (Sep 27–28)." },
  { date: "2026-09-29", value: 102.59, tip: "settlement · down 2.6% (CNBC)", note: "Settlement (CNBC; −2.6% vs Sep 28) — a fifth straight close above $100. The decline tracked the recovery in Saudi Red Sea exports: satellite imagery showed tankers loading some 12.5 million barrels at the Yanbu and Muajjiz terminals on Sunday (Kpler, via AP), and Kpler's strait flow ran at a seven-day average of 13.2 million barrels a day through Sep 23, about three-quarters of pre-war (CNBC, Sep 25)." },
  { date: "2026-09-30", value: 103.50, tip: "settlement · up 0.9% (Fox News)", note: "Settlement (Fox News; +0.9% vs Sep 29) — the November Brent contract's sixth straight close above $100 and its final trading day. WTI's November contract settled at $90.42, up 1.2% (Fox News). On Oct 1, Brent's December contract traded near $96–97, then rose above $100 after reports of China's fuel export suspension (CNBC). Its gain of over 2% was against December's own prior settlement; the change of contract accounts for part of the apparent drop from November's $103.50." },
  { date: "2026-10-01", value: 102.31, tip: "settlement · up 4.4% on the December contract", note: "Settlement (December contract; the BZ=F daily bar matches the settlement feed) — +$4.28 vs the December contract's own Sep 30 settlement of $98.03, a seventh session close above $100. The Nov contract had settled at $103.50 on Sep 30, its final day, so part of the step down from the Sep 30 point is the contract switch, not a price move." },
  { date: "2026-10-02", value: 102.25, tip: "settlement · down $0.06 (Reuters)", note: "Settlement (Reuters, December contract; −$0.06 vs Oct 1) — an eighth session close above $100. Brent fell briefly below $100 intraday (low $98.43) when the G7 announced its reserve release, then recovered (BBC). Drivers: the G7 agreed to release up to 100M barrels over four months, and Reuters reported that Saudi Arabia is planning an assault on the Houthis (Oct 2)." },
  { date: "2026-10-05", value: 100.32, tip: "settlement", note: "Settlement · Yahoo BZ=F closing price: $100.32 (matches)." },
  { date: "2026-10-06", value: 100.58, tip: "settlement · up 0.3% (Rigzone)", note: "Settlement (Rigzone, December contract; +$0.26 vs Oct 5) — a tenth session close above $100. The session fell as low as the high-$97s in the morning after the WSJ reported Kpler's seven-day strait average at 10.3M barrels a day (76% of pre-war), then recovered into the close." },
  { date: "2026-10-07", value: 100.20, tip: "settlement · down 0.4% (Reuters)", note: "Settlement (Reuters, December contract; −$0.38 vs Oct 6) — an eleventh session close above $100. Prices fell as the IEA agreed to accelerate its reserve release, with about 100M barrels of the March program still to come, prioritizing diesel (Reuters, Oct 7)." },
  { date: "2026-10-08", value: 104.28, tip: "settlement · up 4.1% (Reuters)", note: "Settlement (Reuters, December contract; +$4.08 vs Oct 7) — a twelfth session close above $100. Up on the Oct 7 tanker strike off Qatar — the first in six months outside the strait, with casualties — the IRGC declaration that routes off southern Oman will be blocked, and Hurricane Isaias shutting in more than 510,000 barrels a day in the Gulf of Mexico; Trump's post that the US would not strike before the midterms briefly capped the rally (Reuters, Oct 8)." },
  { date: "2026-10-09", value: 104.72, tip: "settlement · up 0.4% (Reuters)", note: "Settlement (Reuters, December contract; +$0.44 vs Oct 8) — a thirteenth session close above $100. The session dipped to about $102.6 in the morning on Trump's no-strikes-before-midterms remark, then recovered into the close; his announcement of a deal for Russian diesel — with an OFAC temporary license issued the same hour — landed near the close, and China approved about 3.7M metric tons of October refined-fuel exports after its Golden Week pause (Reuters, four traders, Oct 9)." },
  { date: "2026-10-12", value: 106.65, tip: "settlement · up 1.8% (Newsquawk)", note: "Settlement (Newsquawk wire, December contract; +$1.93 vs Oct 9 — Yahoo BZ=F bar matches) — a fourteenth session close above $100. The first priced session after the weekend: a fifth Houthi strike on King Khalid airport (Riyadh) and the Dammam airport strike, and four more UKMTO-logged attacks on ships around the strait (Oct 11–12); separately, the IRGC claimed a strike on the ADNOC-owned VLCC Al Maqam (a claim, unconfirmed)." },
  { date: "2026-10-13", value: 105.69, tip: "settlement · down 0.9% (Reuters)", note: "Settlement (Reuters wire, December contract; −$0.96 vs Oct 12 — the Yahoo BZ=F bar of 106.22 ran off the wire again; the wire value is plotted) — a fifteenth session close above $100, easing after a three-session rally. The Houthi missile that hit Aramco's headquarters complex in Dhahran and two further UKMTO-logged projectile strikes in the strait (a container ship, a tanker) came in after the London close." },
  { date: "2026-10-14", value: 106.06, tip: "settlement · up 0.4% (Rigzone)", note: "Settlement (Rigzone wire, December contract; +$0.37 vs Oct 13 — the Yahoo BZ=F bar of 106.06 matches) — a sixteenth session close above $100. The first full settlement after the Dhahran strike and the above-forecast Sep CPI: the GFS Pride sank and the Cape Dao was later reported sunk near the strait, a third ship (the GFS Giselle) was hit, and two senior Iranian officials told Reuters Iran is using new attack tactics to keep prices high ahead of the US midterms (Reuters, Oct 14)." },
  { date: "2026-10-15", value: 105.92, tip: "settlement · down $0.14 (CNBC)", note: "Settlement (CNBC/Newsquawk wire, December contract; −$0.14 vs Oct 14 — the Yahoo BZ=F bar of 105.54 ran off the wire; the wire value is plotted) — a seventeenth session close above $100. A divergence day: WTI jumped 3% on the week's 8M-barrel US crude draw and the renewed strait attacks while Brent barely moved, and the IEA agreed to accelerate the remaining ~100M barrels of its March program, including over 20M of diesel (Reuters, Oct 15)." },
  { date: "2026-10-16", value: 109.86, tip: "settlement · up $3.94 (Rigzone/Reuters)", note: "Settlement (Rigzone/Reuters wire, December contract; +$3.94 vs Oct 15, +3.7%) — the highest settlement since May 19 and an eighteenth session close above $100; intraday it touched $110, the first time since May 20. Up on the week's surge in strait attacks — two ships sank this week and the MT ST 3 crude tanker was struck off Oman on Oct 16 — plus Ukraine's resumption of Russian refinery strikes; Bloomberg says prospects for imminent supply relief have faded. Data quality: the Yahoo BZ=F bar of 109.69 ran $0.17 off the wire; the wire value is plotted (Rigzone, Reuters, Oct 16)." },
  { date: "2026-10-19", value: 109.55, tip: "settlement", note: "December contract settlement, down $0.31 (0.3%) from Oct 16 (CNBC). Yahoo BZ=F close: $109.26." },
  { date: "2026-10-20", value: 108.79, tip: "settlement · down $0.76 (eOption/AFP)", note: "Settlement (eOption closing wrap, December contract; −$0.76 vs Oct 19 — AFP and Reuters-derived reporting agree; the Yahoo BZ=F bar closed at 109.12, the settlement is plotted per the Oct 13/16 precedent). A twentieth session close above $100. AFP reports an intraday high of $111.99; EnergyNow’s earlier indicated price was $111.57. Prices later eased amid reports of a new US–Iran proposal (The New Arab, Oct 20; no official agreement announced)." },
  { date: "2026-10-21", value: 108.82, tip: "settlement · up $0.03 (Newsquawk/CNBC)", note: "Settlement (Newsquawk/CNBC wire, December contract; +$0.03 vs Oct 20 — the Yahoo BZ=F bar matches). A twenty-first session close above $100; eOption independently reports the same settlement and daily change." },
  { date: "2026-10-22", value: 113.17, tip: "settlement · up $4.35 (CNBC/Newsquawk/AP)", note: "Settlement (CNBC/Newsquawk/AP wire, December contract; +$4.35 vs Oct 21, +4.0% — the highest level since May 4 (AP's market wrap names the date directly); the Yahoo BZ=F bar closed at 112.87, the wire value is plotted). A twenty-second session close above $100. Up on the Houthi attacks that killed four in Saudi Arabia (Dammam airport, the Shaybah field), the NYT report that US and Israeli militaries have drawn up plans for renewed strikes after the midterms, the IRGC threat to \"extend confrontation to US bases\" (Al Jazeera), and Aramco telling staff to leave its Dhahran headquarters (Reuters)." },
  { date: "2026-10-23", value: 116.72, tip: "settlement · up $3.55 (Reuters/CNBC)", note: "Settlement (Reuters wire, December contract; +$3.55 vs Oct 22, +3.1% — the highest settlement since April 29; the Yahoo BZ=F bar closed at 111.66, off the wire again, the wire value is plotted). A twenty-third session close above $100. Up on the Houthi attacks on Saudi targets (four drones downed over Riyadh and Medina on Oct 22), the UAE closing beaches to a tanker oil spill, and Iran's seven-conditions statement on reopening the strait (Rezaei, ISNA via Anadolu). DOE authorization of an emergency 400K-barrel SPR swap to Phillips 66's Lake Charles refinery put some pressure on prices (Newsquawk)." },
  { date: "2026-10-26", value: 115.81, tip: "settlement · down $0.91 (CNBC)", note: "Settlement (CNBC wire, December contract; −$0.91 vs Oct 23 — briefly topped $117 intraday, the Yahoo BZ=F bar closed at 110.27, far off the wire again, the wire value is plotted). A twenty-fourth session close above $100. Eased on the confirmed Tehran meeting — Saudi Defense Minister Khalid bin Salman met President Pezeshkian and Security Council secretary Rezaei (CNBC) — while the Houthis claimed Monday's missile at Riyadh's airport and drones at oil pumping stations (the Saudis have not confirmed those strikes, CNBC)." },
  { date: "2026-10-27", value: 113.88, tip: "settlement · down $1.93 (CNBC)", note: "Settlement (CNBC wire, December contract; −$1.93 vs Oct 26, −1.7%; the Yahoo BZ=F bar closed at 113.88, matching the wire). A twenty-fifth session close above $100. Second straight down session on the renewed diplomatic push: Iran's Supreme Leader Khamenei met top security official Rezaei to discuss the conditions for ending the war, calling the current state of 'neither war nor peace' something that needs to end (CNBC) — the day after the Saudi-Iran Tehran talks. The Ras Tanura refinery claim stayed unverified in the coverage (CNBC, Oct 27)." },
  { date: "2026-10-28", value: 115.32, tip: "settlement · up $1.44 (CNBC)", note: "Settlement (CNBC wire, December contract; +$1.44 vs Oct 27, +1.3% — the Yahoo BZ=F bar ran far off the wire again, the wire value is plotted). A twenty-sixth session close above $100. Up on the US Navy advisory for vessels that do not need to transit the area to remain well clear of Hormuz (USNAVCENT, Oct 28) and Israel's inconclusive election (Reuters/CNBC, Oct 28)." },
  { date: "2026-10-29", value: 114.88, tip: "settlement · down $0.44 (DTNPF/CNBC)", note: "Settlement (DTNPF/CNBC wire, December contract; −$0.44 vs Oct 28, −0.4% — the Yahoo BZ=F bar closed at 114.88, matching the wire). A twenty-seventh session close above $100. Down as prospects of renewed US–Iran peace negotiations eased supply-disruption fears (CNBC), as Iran reported two further tanker incidents in the strait and the UK maritime authority logged one of them as an attack." },
  { date: "2026-10-30", value: 117.64, tip: "settlement · up $2.76 (CNBC)", note: "Settlement (CNBC wire, December contract; +$2.76 vs Oct 29, +2.4% — the Yahoo BZ=F bar closed at 117.64, matching the wire). A twenty-eighth session close above $100. This was the December contract's FINAL settlement (its last trading day was Oct 30); the front month rolls to January, which settled at $113.43 (MarketScreener/CNBC, Oct 30) — the next point switches contracts, so the change will combine the switch with January's own move. Up on the renewed strait escalation: the UK maritime authority issued two more attack reports (one in the strait, one south of Lavan Island) and Oman evacuated the crew of the burning Panamanian-flagged tanker RITI, as the Houthis claimed strikes on Saudi refineries, airports and a military base (GlobalSecurity, Oct 31)." },
  { date: "2026-11-02", value: 104.77, tip: "settlement · down $8.66 (The Private Banker wire, January contract)", note: "January settlement (The Private Banker wire): down $8.66 (7.6%) from its Oct 30 settlement of $113.43. Yahoo BZ=F closed at $104.44, so the wire value is plotted. This is the first session after December Brent's final settlement ($117.64); the chart's step down includes both the contract change and January's fall. Brent closed above $100 for a twenty-ninth straight session. Reports of the intraday low conflict and remain unverified (Guardian: $105.55; MarineLink: $104.49). Prices fell as a draft proposal to end the war circulated in Doha (Al Jazeera, Guardian, Nov 2)." },
  { date: "2026-11-03", value: 103.6, tip: "settlement", note: "January settlement, down $1.17 (1.1%) from Nov 2 — lowest settlement since Oct 7; the market weighed talks to end the wars in Ukraine and Iran against supply-disruption worries (Reuters/Nation Thailand, Nov 3; Yahoo BZ=F close 103.60 cross-checks). January contract (rolled from December on Nov 1). Brent closed above $100 for a thirtieth straight session." },
  { date: "2026-11-04", value: 94.62, tip: "settlement · down 8.7% (EnergyNow wire, January contract)", note: "January settlement (EnergyNow wire; −$8.98, −8.7% vs Nov 3 — the Yahoo BZ=F bar closed at 94.62, matching the wire). First settlement below $100 since Sep 22, ending a run of thirty consecutive closes above it. The drop followed the US midterms (Democrats took both chambers), which the market read as a move toward ending the war (EnergyNow/Yahoo, Nov 4)." },
  { date: "2026-11-05", value: 98.29, tip: "settlement · up $3.67 (Reuters wire, January contract)", note: "January settlement (Reuters wire; +$3.67, +3.9% vs Nov 4; Yahoo BZ=F closed at 99.11). Shipping risks remained high: Reuters reported UKMTO had received incidents involving at least five vessels since Sunday and that 35 vessels were hit in October, a monthly record. Iranian claims of fires aboard tankers and a tugboat remain unverified. Citi warned that the White House could act through executive powers after the midterms; Eurasia Group lowered its November strike and deal estimates and raised its prolonged-standoff estimate (Reuters and The National, Nov 5)." },
  { date: "2026-11-06", value: 98.32, tip: "settlement · up $0.03 (Reuters wire, January contract)", note: "January settlement (Reuters wire; +$0.03 vs Nov 5 — the Yahoo BZ=F bar closed at 98.32, matching the wire). The January contract fell 13.3% from its Oct 30 settlement of $113.43. Per LSEG data cited by Reuters (Nov 6), the Brent benchmark was on track for a 17% weekly decline — its steepest weekly percentage fall since the start of the pandemic and its biggest in absolute terms; a different contract series than the January same-contract comparison. News that day included a US strike on an air-defense system near Qeshm Island, an unconfirmed IRGC claim of a US MQ-9 shootdown, and a suspected missile attack on an unladen, inbound products tanker that killed one crew member (Reuters). An Iranian lawmaker said ships linked to China, India, Iraq and Qatar were exempt from Iran's transit restrictions; the scope and US response remain unclear (Al Jazeera, Nov 6)." },
  { date: "2026-11-09", value: 92.57, tip: "settlement · down $5.75 (Reuters wire, January contract)", note: "January settlement (Reuters wire; −$5.75, −5.9% vs Nov 6 — the Yahoo BZ=F bar closed at 92.57, matching the wire). The drop came amid diplomatic headlines: Trump said the war with Iran was “militarily effectively over” (Nov 9, AP). Separately, Israel Hayom reported an unconfirmed proposal to reopen Hormuz and release $8B in Iranian funds held in Qatar, citing two diplomatic sources. The January contract was down 18.4% from its Oct 30 settlement of $113.43." },
  { date: "2026-11-10", value: 91.49, tip: "settlement · down $1.08 (Reuters wire, January contract)", note: "January settlement (Reuters wire; −$1.08, −1.2% vs Nov 9 — the Yahoo BZ=F bar closed at 91.76, about $0.3 off the wire, so the wire value is plotted). Brent briefly traded below $90 during the session, the first time since August (CNBC). Prices fell after Trump said on Nov 9 that further strikes on Iran would not be necessary. Israel Hayom had also reported an unconfirmed proposal to reopen the strait and unlock $8B in Iranian funds (Nov 9). OPEC+ had agreed on Nov 1 to keep its December output targets unchanged (Reuters). The January contract is down 19.3% from its Oct 30 settlement of $113.43." },
  { date: "2026-11-11", value: 92.76, tip: "settlement · up $1.27 (Reuters wire, January contract)", note: "January settlement (Reuters wire; +$1.27, +1.4% vs Nov 10 — the Yahoo BZ=F bar closed at 92.76, matching the wire). Prices rose after Mohsen Rezaei, Iran's national security chief, said no enriched nuclear material would leave the country (Reuters). The January contract is down 18.2% from its Oct 30 settlement of $113.43." },
  { date: "2026-11-12", value: 95.82, tip: "settlement · up $3.06 (Reuters wire, January contract)", note: "January settlement (Reuters wire; +$3.06, +3.3% vs Nov 11 — the Yahoo BZ=F bar closed at 95.82, matching the wire). Prices rose after Yemen's Houthis claimed attacks on Saudi oil sites, including a pumping station on the East–West pipeline and a facility at Yanbu, and after reports of tankers hit in the strait (Reuters). Trump posted mid-session: “We don't need a deal with Iran. Those days have long since passed.” and “We've got their Strait!” (CNBC). The January contract is down 15.5% from its Oct 30 settlement of $113.43." },
  { date: "2026-11-13", value: 95.84, tip: "settlement · up $0.02 (Rigzone, January contract)", note: "January settlement (Rigzone; +$0.02 vs Nov 12 — the Yahoo BZ=F bar closed at 95.84, matching the wire). Brent posted a second straight weekly decline, down 2.5% from its Nov 6 settlement. Prices briefly hit intraday highs after Axios reported that the Mossad director was in Washington for talks on the war (Rigzone). The January contract is down 15.5% from its Oct 30 settlement of $113.43." },
  { date: "2026-11-16", value: 92.44, tip: "settlement · down $3.40 (Rigzone, Newsquawk, January contract)", note: "January settlement (Rigzone, Newsquawk crude wrap; −$3.40, −3.6% vs Nov 13 — the Yahoo BZ=F bar closed at 91.83, about $0.6 below the wire: the bar includes trades after the 19:30 UTC settlement window (last trade 21:49 UTC), so the wire settlement is plotted). Oil fell as recovering Middle East exports reinforced the IEA's forecast of a fourth-quarter supply surplus of about 1.7M b/d (Reuters). Two tankers were attacked near the strait during the day (UKMTO #207, #208). The January contract is down 18.5% from its Oct 30 settlement of $113.43." },
  { date: "2026-11-17", value: 93.14, tip: "settlement · up $0.70 (Newsquawk, January contract)", note: "January settlement (Newsquawk crude wrap; +$0.70, +0.8% vs Nov 16 — the Yahoo BZ=F bar closed at 93.07, about $0.07 below the wire: the bar includes trades after the 19:30 UTC settlement window (last trade 21:59 UTC), so the wire settlement is plotted). Prices rose after Iranian drones were launched at Bahrain and a second strike near the strait forced the crew of the LPG carrier Tara Gas (UKMTO #208) to abandon ship (Reuters). The US struck an IRGC missile site on Qeshm Island later that day (JPost, CNN). The January contract is down 17.9% from its Oct 30 settlement of $113.43." },
  { date: "2026-11-18", value: 91.95, tip: "settlement · down $1.19 (Reuters wire, January contract)", note: "January settlement (Reuters wire wrap; −$1.19, −1.28% vs Nov 17 — the Yahoo BZ=F bar closed at 91.95, matching the wire). Prices fell after the EIA reported a 3.4M-barrel US crude build against an expected rise of about 58,000 barrels, with gasoline stocks up 5.2M barrels, reinforcing the supply-surplus outlook (Reuters wrap). WTI's $83.26 settlement was its lowest close since Aug 26. The January contract is down 18.9% from its Oct 30 settlement of $113.43." },
  { date: "2026-11-19", value: 91.98, tip: "settlement · up $0.03 (Reuters wire, January contract)", note: "January settlement (Reuters wire wrap; +$0.03, +0.03% vs Nov 18 — the Yahoo BZ=F bar closed at 90.16, about $1.8 below the wire: the bar's session high (90.70) sat under the reported settlement, an artifact bar, so the wire settlement is plotted). Crude held roughly flat as ongoing disruption in the Strait of Hormuz offset concern about a global supply surplus (Reuters wrap). WTI's $83.21 settlement was its lowest since Aug 26. The January contract is down 18.9% from its Oct 30 settlement of $113.43." },
  { date: "2026-11-20", value: 92.57, tip: "settlement · up $0.59 (EnergyNow wire, January contract)", note: "January settlement (EnergyNow wire wrap; +$0.59, +0.6% vs Nov 19). The Yahoo BZ=F bar closed at 92.57, matching the wire — the $88.75 live bar flagged on Nov 20 was a live-feed artifact. The wire wrap flagged a third straight weekly decline (−3.4% on the week). The January contract is down 18.4% from its Oct 30 settlement of $113.43." },
  { date: "2026-11-23", value: 89.37, tip: "settlement · down $3.20 (Reuters wire, January contract)", note: "January settlement (Reuters wire wrap; −$3.20, −3.5% vs Nov 20 — the Yahoo BZ=F bar closed at 89.37, matching the wire). Lowest close since Aug 31 (Reuters); the chart's previous sub-$90 point is the Aug monthly average (Aug 31, $88.10). Down on the restart of Libya's Sharara pipeline and recovering Middle East flows (Reuters); JPMorgan expects Brent in the high $70s in H1 2027 on an estimated supply surplus (CNBC, Nov 23). The January contract is down 21.2% from its Oct 30 settlement of $113.43." },
  { date: "2026-11-24", value: 91.4, tip: "settlement · up $2.03 (CNBC wire, January contract)", note: "January settlement (CNBC wire wrap; +$2.03, +2.3% vs Nov 23 — the Yahoo BZ=F bar closed at 91.40, matching the wire). A V-shaped session: Brent fell to about $88 intraday, its lowest since Aug 27, before recovering on reports of attacks on shipping around the Strait of Hormuz (CNBC, Nov 24). The Nov 23 settlement of $89.37 had been the first below $90 since Aug 28 ($89.31). UKMTO reported three vessels struck by unknown projectiles in the strait (ABC/Gulf News, Nov 24). The January contract is down 19.4% from its Oct 30 settlement of $113.43." },
  { date: "2026-11-25", value: 94.61, tip: "settlement · up $3.21 (3.5%) (CNBC wire, January contract)", note: "January settlement (CNBC/Yahoo wire wrap; +$3.21, +3.5% vs Nov 24 — the Yahoo BZ=F bar closed at 94.61, matching the wire). A two-session rally of nearly 6%: the Houthis claimed an attack on the Ras Tanura refinery, Saudi Arabia's largest (~550 kb/d), and on Riyadh's financial district (CNBC, Nov 25); satellite imagery taken Wednesday showed a huge plume of black smoke rising from the Ras Tanura peninsula (CNN/NASA/Planet Labs, Nov 26). The coalition said it destroyed four drones over Ras Tanura and did not say the refinery was hit (The National). Up ahead of Sunday's OPEC+ meeting, with delegates weighing holding current quotas (Bloomberg, Nov 26). The January contract is down 16.6% from its Oct 30 settlement of $113.43." },
  { date: "2026-11-26", value: 96.57, tip: "settlement · up $1.96 (2.1%) (Reuters, January contract)", note: "ICE January settlement (Reuters wire; +$1.96, +2.1% vs Nov 25 — the highest settlement since Nov 6, a third straight gain). Up after a projectile hit Aramco's Jazan refinery, killing a Nepali worker and temporarily halting some operations (Saudi Energy Ministry, Nov 26; the coalition blames the Houthis), and after two Italian technicians were killed in a drone attack in Kuwait that Kuwait and Italy blame on Iran (Al Jazeera/CBS; Iran denies). The Yahoo BZ=F bar printed 91.66 — a known feed artifact (4th occurrence); the wire settlement is used. Ahead of Sunday's OPEC+ meeting. The January contract is down 14.9% from its Oct 30 settlement of $113.43." },
  { date: "2026-11-27", value: 95.44, tip: "settlement · down $1.13 (1.2%) (Reuters wire, January contract)", note: "January settlement (Reuters wire; −$1.13, −1.2% vs Nov 26 — the Yahoo BZ=F bar closed at 95.44, matching the wire). Brent traded near $97 intraday before settling lower (NDTV Profit, Nov 27) — still its first weekly gain in November (up over 3%). A US military aircraft disabled the Palau-flagged M/V Pacific Archer in the Gulf of Oman on Nov 26, after it left Bandar Abbas and ignored warnings to stop; the crew was unharmed (CENTCOM, Nov 27), and the IRGC claimed warning shots at a US F-16 near Hengam Island in the strait (Nov 27, Iranian claim; no US response). The January contract is down 15.9% from its Oct 30 settlement of $113.43." },
  { date: "2026-11-30", value: 95.66, tip: "settlement · up $0.22 (0.2%) (Reuters wire, January contract — final front-month)", note: "January settlement (Reuters wire; +$0.22, +0.2% vs Nov 27 — the Yahoo BZ=F bar closed at 95.66, matching the wire). The January contract's final front-month settlement (first expiry Nov 30); the series rolls to the February contract from here. February settled at $90.44 on Nov 30 (−$0.40), so the gap between the two is the contract roll, not a price move — the Dec 1 live BZ=F bar (~$90.4) is the February contract. Brent lost more than 18% in November (CNBC), its first monthly decline since June (Reuters). The January contract is down 15.7% from its Oct 30 settlement of $113.43." },
  { date: "2026-12-01", value: 94.79, tip: "settlement · February contract +$4.35 (4.8%) (Newsquawk/CNBC wire)", note: "February settlement (Newsquawk/CNBC wire wrap; +$4.35, +4.81% vs the February contract's Nov 30 settlement of $90.44 — the Yahoo BZ=F bar closed at 94.79, matching the wire). First settlement of the February contract: the series rolled on Dec 1, so the plotted level sits $0.87 below Nov 30's $95.66 — that gap is the contract roll, not a price move (the February contract itself rose nearly 5% on the day, from a session trough of $90.45 to a high of $95.34, Newsquawk). Up on the IRGC's claim that three tankers struck sea mines near the Strait of Hormuz on Dec 1 — later raised to five for the day, and Iran's navy reported another early Dec 2 (unverified, no ship named; Reuters, Dec 2) — the Saudi-led coalition's report of intercepting missiles and drones over Saudi territory (Dec 1), continued Houthi attacks on Saudi energy infrastructure, and reports that empty-tanker capacity heading to the Gulf is down about 40% since late August (Tankertrackers.com, via Bloomberg, Nov 17; cited by analysts Dec 1)." },
  { date: "2026-12-02", value: 95.33, tip: "settlement · February contract +$0.54 (0.6%) (Newsquawk wire; EFE)", note: "February settlement (Newsquawk crude wrap: +$0.54 at $95.33; corroborated by EFE, Dec 2 — February delivery +0.57% at $95.33; the Yahoo BZ=F bar closed at 92.55, a roll artifact — its high of 96.55 matches the wire's intraday range of $94.62–96.55). Up on the second day of the Hormuz mine claims (five IRGC claims Dec 1, an unverified Iranian-navy claim early Dec 2), India's shipping ministry report of a drone strike on the crude tanker MT Leader (Dec 1) and a projectile strike on the LNG tanker MT Glasgow (Dec 2, UKMTO #229; both crews safe), and the Houthis' standing threat against Saudi Red Sea ports (Reuters, Nov 29; Seatrade, Dec 2)." },
  { date: "2026-12-03", value: 92.94, tip: "settlement · February contract −$2.39 (−2.5%) (Newsquawk wire; CNBC, EFE)", note: "February settlement (Newsquawk crude wrap: −$2.39 at $92.94; the Yahoo BZ=F bar matches). Its biggest one-day drop since Nov 23. Record US crude output and a build in US stocks outweighed the tanker attacks around the strait (CNBC, Dec 3): the EIA put output at a record 14.09M b/d in the week to Nov 27, the sixth straight record week, with commercial crude stocks up 3.3M barrels (EIA, Dec 2). The drop came despite the IRGC's Dec 3 claim that another tanker hit a mine and the NYT's report that US strikes along the strait have come almost every other day for 10 days (NYT, Dec 2)." },
  { date: "2026-12-04", value: 91.63, tip: "settlement · February contract −$1.31 (−1.4%) (Newsquawk wire; Reuters, CNBC)", note: "February settlement (Newsquawk crude wrap: −$1.31 at $91.63; Reuters and CNBC corroborate — the Yahoo BZ=F bar matches). For the week: Brent −4% (Reuters). Down on the weak November jobs report (−6,000 vs +90,000 expected) and higher US stocks (EIA, Dec 2), which outweighed the continuing Iranian attacks on tankers in the strait and Houthi attacks on Saudi energy infrastructure (Reuters). Vortexa preliminary data: Gulf crude, condensate and product loadings in November were above 80% of prewar levels, down slightly from October (via Reuters, Dec 4)." },
  { date: "2026-12-07", value: 89.89, tip: "settlement · February contract −$1.74 (−1.9%) (Reuters wire; Newsquawk)", note: "February settlement (Reuters: −$1.74 at $89.89; the Yahoo BZ=F bar matches) (also DTN) — the third straight daily decline and the first settlement below $90 since Nov 23 ($89.37, January contract). The IEA's forecast of a return to a global oil surplus this quarter outweighed the continuing tanker attacks in the strait — including two more on Dec 7 (UKMTO #236–#237), one of which put the Qatari Q-Max LNG carrier Umm Slal on fire. Brent is about 18% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-08", value: 90.75, tip: "settlement · February contract +$0.86 (+1.0%) (Reuters; Yahoo BZ=F match)", note: "February settlement at $90.75 (+$0.86 from Dec 7; Reuters syndication: 'Brent settled at $90.75'; the Yahoo BZ=F bar matches). Back above $90 after three straight declines; Dec 7's $89.89 was the first settlement below $90 since Nov 23. (Commodity Board has Brent at $90.79; Cornerstone and the Yahoo bar have $90.75.) Brent is about 19% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-09", value: 89.70, tip: "settlement · February contract −$1.05 (−1.2%) (Reuters; Yahoo BZ=F match)", note: "February settlement at $89.70 (−$1.05 from Dec 8; Reuters: 'Oil settles $1 lower on hefty US crude stock build'; the Yahoo BZ=F bar matches). Back below $90 — the second settlement under $90 since Nov 23 ($89.37) — on the week's larger-than-expected builds in US crude and fuel stocks (Reuters) and the Fed's second rate hike of 2026, to 4.00–4.25% (Dec 9). Brent is about 18% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-10", value: 90.18, tip: "settlement · February contract +$0.48 (+0.5%) (Reuters; Yahoo BZ=F match)", note: "February settlement at $90.18 (+$0.48 from Dec 9; the Yahoo BZ=F bar matches) — back above $90 after closing below it on Dec 7 ($89.89) and Dec 9 ($89.70), the first closes under $90 since Nov 23 ($89.37) (CNBC). Brent is about 19% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-11", value: 84.77, tip: "settlement · February contract −$5.41 (−6.0%) (Economic Times, Sharjah24; Yahoo BZ=F match)", note: "February settlement at $84.77 (−$5.41, −6.0%, from Dec 10; the Yahoo BZ=F bar matches, session low $83.74) — the biggest one-day drop since Nov 4 (−8.7%) and the lowest settlement since Aug 7 ($83.55, per the BZ=F bar history; wires say “since August”). Oil fell after the Knesset confirmed Gadi Eisenkot as prime minister and the US House passed the Massie war-powers resolution, both on Dec 10 (MarketWatch, Stars and Stripes). Brent is about 12% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-14", value: 84.78, tip: "settlement · February contract +$0.01 (flat) (Reuters; Yahoo BZ=F match)", note: "February settlement at $84.78 (+$0.01, flat from Dec 11; the Yahoo BZ=F bar matches) — near four-month lows after last week's ~7% slide, steadying as Iran's navy claimed four more tankers caught fire after hitting mines in the Strait of Hormuz and OPEC's December report showed Saudi output down nearly 12% in November, to 9.30M b/d from 10.56M, amid a second month of tanker attacks (Reuters: “Oil edges higher from 4-month lows on worries about Middle East supply”; Reuters via Profit, WSJ). Brent is about 12% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-15", value: 83.17, tip: "settlement · February contract −$1.61 (−1.9%) (Reuters; Yahoo BZ=F match)", note: "February settlement at $83.17 (−$1.61, −1.9%, from Dec 14; the Yahoo BZ=F bar matches) — the lowest settlement since early August, as demand and surplus worries outweighed the shipping threats: a drone struck the tanker Pure Point while it was loading fuel near Iraq's Basra oil port (Reuters; the Iraqi Oil Ministry confirmed it, minor damage, no crew injuries), the Houthis claimed six strikes on Saudi targets including an oil refinery and a power station in Riyadh (claims, unverified). OPEC's December report had shown Saudi output down nearly 12% in November (Reuters: “Oil prices fall to four-month low as demand worries outweigh shipping threats”). Brent's lowest settlement since Aug 6 ($82.49, per the BZ=F bar history). Brent is about 9% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-16", value: 86.18, tip: "settlement · February contract +$3.01 (+3.6%) (Reuters; Yahoo BZ=F match)", note: "February settlement at $86.18 (+$3.01, +3.6%, from Dec 15; the Yahoo BZ=F bar matches; Reuters: “Oil settles 3% higher on surprise US crude draw, Middle East tanker attacks”) — a rebound from the four-month lows, as a surprise 2.1M-barrel draw in US commercial crude (EIA, week ended Dec 11) and a widening of tanker attacks outweighed demand and surplus worries: a Saudi-linked tanker, the Lilac, was struck by a projectile and set on fire in the Gulf of Aden off Djibouti, with four crew missing (Djibouti said seven) (AP, Lloyd's List, UKMTO #250) — UKMTO initially reported the tanker sank and then revised: the vessel remains afloat but burning; drones damaged the tanker Ocean Loyalty and injured a crew member (Marisks), and projectile debris fell on ships at the Fujairah anchorage, UAE (UKMTO #249); drones hit two tankers near Iraq's Basra port, setting one ablaze and prompting crew evacuations, and a third was targeted farther offshore (Reuters; UKMTO #251/#253 time-late). Post-settlement: two more tankers were struck in the strait Dec 17 (UKMTO #252/#254) and Brent reached $88.03 early Thursday (3News). Brent is about 13% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-17", value: 89.66, tip: "settlement · February contract +$3.48 (+4.0%) (Reuters; Yahoo BZ=F match)", note: "February settlement at $89.66 (+$3.48, +4.04%, from Dec 16; the Yahoo BZ=F bar matches; Reuters: “Oil prices settle up 4% as Middle East tanker attacks fan supply concerns”) — a second straight gain, up about 7.8% over two sessions from Dec 15's $83.17, as maritime security sources told Reuters that Iran hit at least eight oil tankers in the 24 hours to Dec 17 — the most in a single day since the war began, six of them carrying crude (Reuters, via ynetnews and NewsNation) — and the IRGC navy claimed, without evidence or ship names, that two more tankers exploded after striking mines during ship-to-ship transfers east of the strait (Reuters, Mehr). CENTCOM said it has diverted more than 300 ships and disabled at least 15 in the two phases of the blockade (The Maritime Executive, Dec 17). The Lilac, struck off Djibouti on Dec 16, remains afloat but burning per UKMTO's revised advisory, with four crew missing (AP). Brent is about 18% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-18", value: 90.02, tip: "settlement · February contract +$0.36 (+0.4%) (CNBC, WSJ; Reuters $90.01)", note: "February settlement at $90.02 (+$0.36, +0.4%, from Dec 17; CNBC, WSJ; Reuters printed $90.01). Yahoo’s BZ=F rolled to the March contract on Dec 18, so its bar (close $88.16) no longer tracks this series; Yahoo’s February contract bar (BZG27) traded $88.47–$90.66, which brackets the settlement. Brent gained over 6% for the week, from $84.77 on Dec 11 (Reuters), after maritime security sources told Reuters Iran hit at least eight tankers in the 24 hours to Dec 17. The Lilac remains afloat but burning (AP, UKMTO). Brent is about 18% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-21", value: 90.61, tip: "settlement · February contract +$0.59 (+0.7%) (CNBC/ICE, Dow Jones)", note: "February settlement at $90.61 (+$0.59, +0.7%, from Dec 18; CNBC market data (ICE) and Dow Jones Newswires; The Circuitry has +0.66%, GazeWire and The Edge concur) — the fourth straight gain and the highest settlement since Dec 8 ($90.75); the session ran $89.38–$90.99 (CNBC). Yahoo's February bar (BZG27) printed no Dec 21 close at this pass, so the wire settlement is plotted. The rise came as tanker attacks continued, including one 8 nm north of Sohar, Oman (UKMTO #258), and a projectile hit Saudi Arabia's Jazan port, killing one worker. Brent is about 19% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-22", value: 93.9, tip: "settlement · February contract +$3.29 (+3.6%) (Bloomberg; Yahoo BZG27 match)", note: "February settlement at $93.90 (+$3.29, +3.6%, from Dec 21's $90.61; Bloomberg; Yahoo's February contract bar, BZG27, matches) — the fifth straight gain and the highest settlement since Dec 2 ($95.33). Oil rose as attacks on tankers near the Strait of Hormuz ramped up in thin pre-holiday trading (Bloomberg). Brent is about 24% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-23", value: 90.65, tip: "settlement · February contract −$3.25 (−3.5%) (CNBC/ICE, Reuters; Yahoo BZG27 match)", note: "February settlement at $90.65 (−$3.25, −3.5%, from Dec 22's $93.90; CNBC market data (ICE) and Reuters; Yahoo's February contract bar, BZG27, matches) — the first drop after five straight gains. Prices fell as Trump said the US had “no immediate plan” for new military action against Iran and an increase in US commercial crude stocks (the week-ended Dec 18 WPSR, released that morning) outweighed the continuing tanker attacks off Iraq. Brent is about 19% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-24", value: 90.8, tip: "settlement · February contract +$0.15 (+0.2%) (CNBC/ICE, Reuters)", note: "February settlement at $90.80 (+$0.15, +0.2%, from Dec 23's $90.65; CNBC market data (ICE), Reuters, The Edge and The Company Chronicle concur) — little changed, steadying after the prior session's 3.5% drop; Reuters described the session as oil settling flat after Trump ruled out immediate military action against Iran. Attacks on shipping continued off Oman and in the Strait of Hormuz (UKMTO #267–#269, including one reported on a cargo vessel completing an outbound transit 19NM northeast of Khasab). Yahoo was rate-limited at this pass, so the February contract bar (BZG27) was not cross-checked; the wire settlement is plotted. Brent is about 19% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-28", value: 90.15, tip: "settlement · February contract −$0.65 (−0.7%) (PiQ Markets, Financial Express, Gotrade citing CNBC; GlobalSecurity Day 305)", note: "February settled at $90.15 (−$0.65, −0.7%, from Dec 24's $90.80). PiQ Markets, the Financial Express, Gotrade citing CNBC, and GlobalSecurity Day 305 concur; Yahoo's BZG27 bar and the BZ=F continuous also closed at 90.15. Tanker attacks continued off Oman and in the Strait of Hormuz. Before settlement, UKMTO logged #275 (a tanker struck on the bridge 9NM east of Kumzar while completing an outbound transit; one crew member injured); it later logged #276 and #278 (both dated Dec 28). Trump said the US has \"total control\" of the strait, is \"not fighting right now\" with Iran, and expects to decide on further action in January. The BZ=F continuous rolled to the March contract (BZH27) at the Dec 29 bar. This plotted point is the February settlement; February expired Dec 30. Brent is about 19% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-29", value: 89.37, tip: "settlement · February contract −$0.78 (−0.9%) (Reuters; The Edge; GlobalSecurity Day 306)", note: "February settled at $89.37 (−$0.78, −0.9%, from Dec 28's $90.15). Reuters, The Edge, political.org and GlobalSecurity Day 306 concur; Yahoo's BZG27 bar closed at 89.37. Claimed Houthi attacks on Saudi Arabia and the US strike on Cuba did not lift prices (political.org). The February contract expired Dec 30, its final front-month settlement date. The series tracks March from Dec 31. At the Dec 29 close, the February–March spread was about $2.19 (March BZH27 settled 87.18), so the contract switch will create a gap at the first March point. Brent is about 18% above its pre-war $76 (Feb 27)." },
  { date: "2026-12-30", value: 87.03, tip: "settlement · February contract −$2.34 (−2.6%) (Reuters; CNBC; bbntimes; GlobalSecurity Day 307)", note: "February settled at $87.03 (−$2.34, −2.6%, from Dec 29's $89.37); Reuters, CNBC, bbntimes and GlobalSecurity Day 307 concur. This was the February contract's final front-month settlement; it expired Dec 30. The EIA's Weekly Petroleum Status Report showed commercial crude stocks rising 5 million barrels to 428.3 million in the week to Dec 25, against an expected draw. Refinery runs fell 225,000 b/d and crude exports 85,000 b/d. Prices fell despite claimed Houthi attacks on Saudi Arabia. The series tracks March from Dec 31. At the Dec 29 close, the February–March spread was about $2.19, so the contract switch will create a gap at the first March point. Brent is about 15% above its pre-war $76 (Feb 27)." },
];
export const brentMonthlyAvgs = [
  { month: "Mar", value: 103.0, src: "EIA" },
  { month: "Apr", value: 117.29, src: "EIA, Sep 9" },
  { month: "Jul", value: 83.76, src: "EIA, Sep 9" },
];

// ---------- WTI spot, $/bbl — FRED DCOILWTICO, sampled on the product dates below ----------
// Mondays (EIA gasoline) + Wednesdays (AAA diesel). Six product dates have no same-day FRED
// value (Jan 19, Feb 16, May 25 — Mondays; Sep 6 — a Sunday; Sep 12–13 — weekend AAA dailies);
// for those, the crack math uses the nearest trading day's WTI (Jan 20, Feb 17, May 26, Sep 8,
// Sep 11, Sep 14 — included below, also drawn on the WTI line). Disclosed in the crack caption.
// No interpolation, ever.
// Basis check: Sep 9 FRED 97.26 vs news settlement 96.38 (~$0.9 spot-vs-settle, acceptable).
// FRED's Brent (DCOILBRENTEU, = EIA dnav RBRTE) does NOT reconcile with tracked settlements
// (Sep 9: 109.51 vs 100.71, a ~$9 gap — same FRED issue as PPIACO) — WTI is the crude basis.
// Sep 10 point: NYMEX front-month session close (Yahoo CL=F, 102.93) — FRED posts the next
// morning; the spot-vs-futures gap is ≈$1.2 (Sep 9: FRED 97.26 vs Yahoo 96.05). Disclosed here
// rather than silently mixed into the FRED series.
// SeriesPoint (not a bare {date, value}): the tail is mixed-source — FRED weekly closes
// plus the Sep 10 front-month close and the Sep 11 and Sep 14 closes, flagged in the notes.
export const wtiWeekly: SeriesPoint[] = [
  { fred: true, date: "2026-01-05", value: 58.1 },
  { fred: true, date: "2026-01-12", value: 59.39 },
  { fred: true, date: "2026-01-15", value: 59.13 },
  { fred: true, date: "2026-01-20", value: 60.3 },
  { fred: true, date: "2026-01-26", value: 60.46 },
  { fred: true, date: "2026-02-02", value: 61.6 },
  { fred: true, date: "2026-02-09", value: 64.53 },
  { fred: true, date: "2026-02-17", value: 62.53 },
  { fred: true, date: "2026-02-23", value: 66.36 },
  { fred: true, date: "2026-02-27", value: 66.96 },
  { fred: true, date: "2026-03-02", value: 71.13 },
  { fred: true, date: "2026-03-09", value: 94.65 },
  { fred: true, date: "2026-03-16", value: 93.39 },
  { fred: true, date: "2026-03-23", value: 89.33 },
  { fred: true, date: "2026-03-30", value: 104.69 },
  { fred: true, date: "2026-04-06", value: 114.01 },
  { fred: true, date: "2026-04-13", value: 100.72 },
  { fred: true, date: "2026-04-20", value: 91.06 },
  { fred: true, date: "2026-04-27", value: 99.89 },
  { fred: true, date: "2026-05-04", value: 109.76 },
  { fred: true, date: "2026-05-11", value: 101.56 },
  { fred: true, date: "2026-05-15", value: 108.99 },
  { fred: true, date: "2026-05-18", value: 112.25 },
  { fred: true, date: "2026-05-26", value: 97.63 },
  { fred: true, date: "2026-06-01", value: 95.96 },
  { fred: true, date: "2026-06-08", value: 95.0 },
  { fred: true, date: "2026-06-15", value: 84.65 },
  { fred: true, date: "2026-06-22", value: 78.94 },
  { fred: true, date: "2026-06-29", value: 71.87 },
  { fred: true, date: "2026-07-06", value: 69.6 },
  { fred: true, date: "2026-07-13", value: 79.2 },
  { fred: true, date: "2026-07-20", value: 84.38 },
  { fred: true, date: "2026-07-27", value: 84.25 },
  { fred: true, date: "2026-08-03", value: 81.96 },
  { fred: true, date: "2026-08-10", value: 83.76 },
  { fred: true, date: "2026-08-17", value: 86.04 },
  { fred: true, date: "2026-08-21", value: 87.21 },
  { fred: true, date: "2026-08-24", value: 86.34 },
  { fred: true, date: "2026-08-31", value: 87.03 },
  { fred: true, date: "2026-09-03", value: 92.55 },
  { fred: true, date: "2026-09-04", value: 92.69 },
  { fred: true, date: "2026-09-08", value: 94.21 },
  { fred: true, date: "2026-09-09", value: 97.26 },
  { fred: false, date: "2026-09-10", value: 102.93 },
  { fred: false, date: "2026-09-11", value: 100.05, note: "settle −2.4% (CNBC)" },
  { fred: false, date: "2026-09-14", value: 101.39, note: "front-month futures close (Yahoo, corrected Sep 15; FRED not yet available)" },
  { fred: false, date: "2026-09-15", value: 105.83, note: "front-month futures close (Yahoo; corrected from $105.48)" },
  { fred: false, date: "2026-09-16", value: 102.43, note: "front-month futures close (NYMEX 2pm ET; CNBC) · −3.2%" },
  { fred: false, date: "2026-09-17", value: 101.91, note: "front-month futures close (Yahoo) · −0.5%" },
  { fred: false, date: "2026-09-18", value: 100.3, note: "front-month futures close (Yahoo; CNBC concurs) · −1.6%" },
  { fred: false, date: "2026-09-21", value: 95.78, note: "settlement (Reuters, October contract) · −4.5%" },
  { fred: false, date: "2026-09-22", value: 94.59, note: "settlement (Jiji, October contract — its final trading day, Sep 22) · −1.2% vs Sep 21 for the same contract. The series switches to November starting Sep 23. November closed at $90.52 on Sep 22, about $4 below October, so the next change will reflect both the switch in contracts and any movement in November's price." },
  { fred: false, date: "2026-09-23", value: 92.16, note: "settlement (MarketScreener, November contract) · +1.8% on the same contract (November closed $90.52 on Sep 22). The step down from the Sep 22 point is the October→November contract switch, not a price move." },
  { fred: false, date: "2026-09-24", value: 94.61, note: "settlement (Yahoo, November contract) · +2.7% on the same contract" },
  { fred: false, date: "2026-09-25", value: 92.41, note: "settlement (November contract) · down 2.3% on the same contract · the price gap between Brent and WTI was at its widest since May, according to the settlement report" },
  { fred: false, date: "2026-09-28", value: 92.60, note: "settlement (Reuters, November contract) · up 0.2% on the same contract" },
  { fred: false, date: "2026-09-29", value: 89.38, note: "settlement (CNBC, November contract) · down 3.5% on the same contract — the drop tracked the Saudi Red Sea export recovery (Kpler)" },
  { fred: false, date: "2026-09-30", value: 90.42, note: "settlement (Fox News, November contract) · up 1.2% on the same contract" },
  { fred: false, date: "2026-10-01", value: 92.87, note: "settlement (November contract; the CL=F daily bar matches the settlement feed) · up 2.7% on the same contract — tracked China's fuel export suspension and the US carrier build-up (Reuters/WSJ, Oct 1)" },
  { fred: false, date: "2026-10-02", value: 91.11, note: "settlement (Reuters, November contract) · down 1.9% on the same contract — the G7 reserve-release announcement knocked prices lower intraday (CNBC, Oct 2)" },
  { fred: false, date: "2026-10-05", value: 89.43, note: "Settlement · Yahoo CL=F closing price: $89.43 (matches)." },
  { fred: false, date: "2026-10-06", value: 89.44, note: "Settlement (Rigzone, November contract; flat vs Oct 5) — the session dipped to the low-$87s in the morning (WSJ/Kpler strait-flow report) and recovered into the close." },
  { fred: false, date: "2026-10-07", value: 88.28, note: "Settlement (Reuters, November contract; −1.30% vs Oct 6) — down on the IEA's agreement to accelerate its reserve release (Reuters, Oct 7). Prices reversed higher Thursday on a tanker attack off Qatar and the first Gulf hurricane of the season." },
  { fred: false, date: "2026-10-08", value: 91.49, note: "Settlement (Yahoo front-month bar, cross-checked to the wire; +3.64% vs Oct 7) — up on the Qatar tanker strike, the IRGC route declaration, and the Isaias shut-ins; Trump's no-strikes-before-midterms post briefly dampened the rally (Reuters, Oct 8)." },
  { fred: false, date: "2026-10-09", value: 91.85, note: "Settlement (Reuters, November contract; +$0.36 vs Oct 8) — the session traded as low as about $90.4 after Trump's no-strikes remark, then recovered; the Russian diesel-deal announcement landed near the close (Reuters, Oct 9)." },
  { fred: false, date: "2026-10-12", value: 93.74, note: "Settlement (Newsquawk wire, November contract; +$1.89 vs Oct 9 — Yahoo CL=F bar matches) — up on the Saudi airport strikes and the strait tanker attacks; early Tuesday trading eased as the Russian diesel-supply story gained (Reuters, Oct 12)." },
  { fred: false, date: "2026-10-13", value: 94.14, note: "Settlement (Reuters wire, November contract; +$0.40 vs Oct 12 — the Yahoo CL=F bar of 94.59 is a post-settlement last trade; the wire value is plotted) — erased the session's early losses; the dollar and the 10-year yield slipped from their highs (Reuters, Oct 13)." },
  { fred: false, date: "2026-10-14", value: 95.09, note: "Settlement (Rigzone wire, November contract; +$0.95 vs Oct 13 — the Yahoo CL=F bar of 95.17 is a post-settlement last trade; the wire value is plotted) — WTI outpaced Brent; analysts cited fund buying and stronger demand for US barrels as freight conditions shifted (Bloomberg via Rigzone, Oct 14)." },
  { fred: false, date: "2026-10-15", value: 97.97, note: "Settlement (CNBC/Newsquawk wire, November contract; +$2.88 vs Oct 14, +3.0%) — up on the week's 8M-barrel US crude draw, the renewed strait attacks, and reports of US planning for new strikes on Iran including the MOAB (CNBC, Oct 15). Data quality: the Yahoo CL=F bar of 96.11 is an artifact (its session high of 96.39 is below the wire settlement); the wire value is plotted." },
  { fred: false, date: "2026-10-16", value: 101.41, note: "Settlement (Rigzone/Reuters wire, November contract; +$3.44 vs Oct 15, +3.5%) — the highest settlement since Sep 17, on the strait-attack surge (two ships sank this week; the MT ST 3 crude tanker struck off Oman) and the week's 8.6M-barrel US crude draw. Data quality: the Yahoo CL=F bar of 99.04 ran $2.37 below the wire settlement; the wire value is plotted (Rigzone, Reuters, Oct 16)." },
  { fred: false, date: "2026-10-19", value: 103.66, note: "November contract settlement, up $2.25 (2.2%) from Oct 16 (CNBC). December settled at $98.54. The lower Yahoo CL=F reading requires a contract-roll check before it can be classified as a feed error." },
  { fred: false, date: "2026-10-20", value: 97.82, note: "December front-month settlement (Reuters, Oct 20 — the AP NYMEX table and DOB/LSEG agree; supersedes the unverified $98.10 Yahoo CL=F close that was plotted Oct 21) — the front month ROLLED today: the November contract's final settlement was $101.79 (MarketScreener, Oct 20). The step down from Oct 19's $103.66 is the contract switch plus the November contract's own decline, not a single-contract move. December's prior settlement was $98.54, so the December contract itself fell $0.72." },
  { fred: false, date: "2026-10-21", value: 97.15, note: "Settlement (Newsquawk/CNBC wire, December contract; −$0.67 vs the Oct 20 settlement — the Yahoo CL=F bar matches; eOption independently reports the same settlement and daily change)." },
  { fred: false, date: "2026-10-22", value: 99.47, note: "Settlement (CNBC/Newsquawk/Investrade/Rigzone wire, December contract; +$2.32 vs Oct 21, +2.4% — the Yahoo CL=F bar closed at 99.10, the wire value is plotted). Touched $100 intraday (session high 100.17, Newsquawk) on the same drivers as Brent: the Houthi attacks on Saudi infrastructure and the NYT report of planned post-midterm strikes (Reuters, CNBC, Oct 22)." },
  { fred: false, date: "2026-10-23", value: 103.27, note: "Settlement (Reuters wire, December contract; +$3.80 vs Oct 22, +3.8% — back above $100 after three closes below; the Yahoo CL=F bar closed at 103.44, the wire value is plotted). Up on the same drivers as Brent: the Houthi attacks on Saudi targets, the UAE oil spill, and the unverified seven-tanker claim (Reuters, Oct 23)." },
  { fred: false, date: "2026-10-26", value: 101.76, note: "Settlement (CNBC wire, December contract; −$1.51 vs Oct 23 — slipped below $101 early, then recovered into the close; the Yahoo CL=F bar closed at 101.25, the wire value is plotted). Down from the six-month highs (Bloomberg/Rigzone) on the Tehran meeting and renewed US–Iran diplomatic effort; prices have gained about 12% this month (CNBC)." },
  { fred: false, date: "2026-10-27", value: 99.9, note: "Settlement (CNBC wire, December contract; −$1.86 vs Oct 26, −1.8%; the Yahoo CL=F bar closed at 99.90, matching the wire). Back below $100 after two closes above it; December WTI last settled below $100 on Oct 22 ($99.47). Second straight down session on the renewed US–Iran diplomatic push (CNBC, Oct 27)." },
  { fred: false, date: "2026-10-28", value: 102.78, note: "Settlement (CNBC wire, December contract; +$2.88 vs Oct 27, +2.9% — the Yahoo CL=F bar closed at 101.95, below the wire settlement, the wire value is plotted). Back above $100 after one close below it (CNBC, Oct 28)." },
  { fred: false, date: "2026-10-29", value: 102.00, note: "Settlement (DTNPF wire, December contract; −$0.78 vs Oct 28, −0.76%; the Yahoo CL=F bar closed at 102.00, matching the wire). Intraday low $99.79." },
  { fred: false, date: "2026-10-30", value: 104.12, note: "Settlement (CNBC wire, December contract; +$2.12 vs Oct 29, +2.1% — the Yahoo CL=F bar closed at 104.12, matching the wire). December WTI remains active; its last trading day is Nov 20 under the CME contract rule. Up on the same drivers as Brent (GlobalSecurity, Oct 31)." },
  { fred: false, date: "2026-11-02", value: 96.46, note: "December settlement (The Private Banker wire): down $7.66 (7.4%) from Oct 30. Yahoo CL=F closed at $96.41, so the wire value is plotted. WTI fell below $100 as a draft peace proposal circulated in Doha and Iran's president said the Supreme Leader had expanded the government's authority to negotiate (Al Jazeera, Nov 2). December remains the front month; its last trading day is Nov 20 under CME rules." },
  { date: "2026-11-03", value: 96.09, note: "December settlement, down $0.37 (0.4%) from Nov 2 (Reuters, Nov 3; Yahoo CL=F close 96.09 cross-checks). December remains the front month; its last trading day is Nov 20 under CME rules." },
  { fred: false, date: "2026-11-04", value: 88.12, note: "December settlement (EnergyNow wire; Macrotrends agrees: $88.12 as of Nov 4; −$7.97, −8.3% vs Nov 3 — the Yahoo CL=F bar closed at 88.12, matching the wire). December remains the front month; its last trading day is Nov 20 under CME rules." },
  { fred: false, date: "2026-11-05", value: 90.52, note: "December settlement (Reuters wire; +$2.40, +2.7% vs Nov 4 — the Yahoo CL=F bar closed at 91.13, so the wire value is plotted). Reuters linked the rebound to shipping risks and post-midterm escalation concerns (Nov 5). December remains the front month; its last trading day is Nov 20 under CME rules." },
  { fred: false, date: "2026-11-06", value: 90.83, note: "December settlement (Reuters wire; +$0.31, +0.3% vs Nov 5 — the Yahoo CL=F bar closed at 90.83, matching the wire). Down 12.76% from the December contract's Oct 30 settlement of $104.12 (EnergyNow). December remains the front month; its last trading day is Nov 20 under CME rules." },
  { fred: false, date: "2026-11-09", value: 86.85, note: "December settlement (Reuters wire; −$3.98, −4.4% vs Nov 6 — the Yahoo CL=F bar closed at 86.85, matching the wire). Down 16.6% from the December contract's Oct 30 settlement of $104.12. December remains the front month; its last trading day is Nov 20 under CME rules." },
  { fred: false, date: "2026-11-10", value: 86.04, note: "December settlement (Reuters wire; −$0.81, −0.9% vs Nov 9). The Yahoo CL=F bar closed at 86.24, about $0.2 off the wire, so the wire value is plotted. Down 17.4% from the December contract's Oct 30 settlement of $104.12; $5.45 below the January Brent settlement." },
  { fred: false, date: "2026-11-11", value: 86.53, note: "December settlement (Reuters wire; +$0.49, +0.6% vs Nov 10). The Yahoo CL=F bar closed at 86.53, matching the wire. Down 16.9% from the December contract's Oct 30 settlement of $104.12; $6.23 below the January Brent settlement. December remains the front month; its last trading day is Nov 20 under CME rules — the series will roll to the January contract after that date." },
  { fred: false, date: "2026-11-12", value: 88.74, note: "December settlement (Reuters wire; +$2.21, +2.6% vs Nov 11). The Yahoo CL=F bar closed at 88.74, matching the wire. Down 14.8% from the December contract's Oct 30 settlement of $104.12; $7.08 below the January Brent settlement. December remains the front month; its last trading day is Nov 20 under CME rules — the series will roll to the January contract after that date." },
  { fred: false, date: "2026-11-13", value: 88.56, note: "December settlement (Rigzone; −$0.18, −0.2% vs Nov 12). The Yahoo CL=F bar closed at 88.56, matching the wire. Down 14.9% from the December contract's Oct 30 settlement of $104.12; $7.28 below the January Brent settlement. December remains the front month; its last trading day is Nov 20 under CME rules — the series will roll to the January contract after that date." },
  { fred: false, date: "2026-11-16", value: 85.72, note: "December settlement (Rigzone, Newsquawk crude wrap; −$2.84, −3.2% vs Nov 13 — the Yahoo CL=F bar closed at 85.17, about $0.55 below the wire: the bar includes trades after the 14:30 ET settlement (last trade 21:49 UTC), so the wire settlement is plotted). The fall tracked the IEA's Q4 surplus outlook and recovering Middle East exports (Reuters). Down 17.7% from the December contract's Oct 30 settlement of $104.12; $6.72 below the January Brent settlement. December remains the front month; its last trading day is Nov 20 under CME rules — the series will roll to the January contract after that date." },
  { date: "2026-11-17", value: 86.01, note: "December settlement (Newsquawk crude wrap; +$0.29, +0.3% vs Nov 16 — the Yahoo CL=F bar closed at 85.61, about $0.40 below the wire: the bar includes trades after the 14:30 ET settlement (last trade 21:59 UTC), so the wire settlement is plotted). $7.13 below the January Brent settlement. December remains the front month; its last trading day is Nov 20 under CME rules — the series will roll to the January contract after that date." },
  { date: "2026-11-18", value: 83.26, note: "December settlement (Reuters wire wrap; −$2.75, −3.2% vs Nov 17 — the Yahoo CL=F bar closed at 83.26, matching the wire). Its lowest close since Aug 26 (Reuters). $8.69 below the January Brent settlement. December remains the front month; its last trading day is Nov 20 under CME rules — the series will roll to the January contract after that date." },
  { date: "2026-11-19", value: 83.21, note: "December settlement (Reuters wire wrap; −$0.05, −0.06% vs Nov 18 — the Yahoo CL=F bar closed at 83.13, about $0.08 below the wire). Its lowest settlement since Aug 26 (Reuters). $8.77 below the January Brent settlement. December remains the front month; its last trading day is Nov 20 under CME rules — the series will roll to the January contract after that date." },
  { date: "2026-11-20", value: 83.98, note: "December settlement (EnergyNow wire; +$0.77, +0.9% vs Nov 19 — the Yahoo CL=F bar closed at 83.98, matching the wire). The December contract's LAST settlement (last trading day Nov 20); the series rolls to the January contract from this point. $8.59 below the January Brent settlement." },
  { date: "2026-11-23", value: 80.17, note: "January settlement (Reuters wire wrap; −$3.24, −3.9% vs the January contract's Nov 20 settlement — $3.81 below the December contract's final settlement of 83.98, which this series plotted for Nov 20; the Yahoo CL=F bar closed at 80.17, matching the wire). FIRST settlement of the January contract (December's last trading day was Nov 20). Its lowest settlement since Aug 10 (Reuters). Down on the restart of Libya's Sharara pipeline and recovering Middle East flows (Reuters)." },
  { date: "2026-11-24", value: 82.05, note: "January settlement (Forbes Middle East/CNBC wire; +$1.88, +2.4% vs Nov 23 — the Yahoo CL=F bar closed at 82.05, matching the wire). Recovered off a session trough that was its lowest since late August, on reports of attacks on shipping around the Strait of Hormuz (CNBC, Nov 24). $9.35 below the January Brent settlement." },
  { date: "2026-11-25", value: 83.68, note: "January settlement (CNBC/Yahoo wire wrap; +$1.63, +2.0% vs Nov 24 — the Yahoo CL=F bar closed at 83.68, matching the wire). Up on the Houthi claim of an attack on Saudi Arabia's Ras Tanura refinery and Riyadh's financial district (CNBC, Nov 25) — satellite imagery later showed a large smoke plume over the facility (CNN, Nov 26) — and ahead of Sunday's OPEC+ meeting. $10.93 below the January Brent settlement." },
  // Nov 26 (Thanksgiving): NO WTI settlement — CME/US futures ended early and did not settle
  // (CNBC, Nov 27).
  { date: "2026-11-27", value: 83.08, note: "January settlement (The National; −$0.60, −0.7% vs Nov 25 — the Yahoo CL=F bar closed at 83.08, matching the wire). First settlement since Nov 25 (no settlement Nov 26, Thanksgiving). Down 0.4% on the week and on track to slide more than 20% in November (The National). $12.36 below the January Brent settlement." },
  { date: "2026-11-30", value: 82.4, note: "January settlement (Reuters wire; −$0.68, −0.8% vs Nov 27 — the Yahoo CL=F bar closed at 82.40, matching the wire). Down nearly 21% in November, its largest monthly decline since March 2020 (CNBC, Reuters). $13.26 below the January Brent settlement of $95.66. WTI keeps tracking the January contract (its final trading day is Dec 21 under CME rules); the Brent series has rolled to February." },
  { date: "2026-12-01", value: 86.41, note: "January settlement (Newsquawk/CNBC wire wrap; +$4.01, +4.87% vs Nov 30 — the Yahoo CL=F bar closed at 86.41, matching the wire). Up nearly 5% — from a session trough of $82.29 to a high of $87.09 (Newsquawk) — on the IRGC's claim that three tankers struck sea mines near the Strait of Hormuz on Dec 1 (later raised to five for the day, and Iran's navy reported another early Dec 2; unverified, no ship named; Reuters, Dec 2), the Saudi-led coalition's report of intercepting missiles and drones (Dec 1), continued Houthi attacks on Saudi energy infrastructure, and strong US data (JOLTS job openings and the ISM manufacturing survey — the same data that pushed the 10-yr back above 5%). WTI keeps tracking the January contract (final trading day Dec 21); the Brent series is on the February contract, so no same-month basis is quoted." },
  { date: "2026-12-02", value: 86.99, note: "January settlement (InvestingLive wire; +$0.58, +0.7% vs Dec 1 — the Yahoo CL=F bar closed at 87.04, matching the wire). Up on the second day of the Hormuz mine claims: UKMTO reported an LNG tanker, named by India as the Liberia-flagged MT GLASGOW, struck by an unknown projectile while leaving the strait on Dec 2 (UKMTO #229 — two Indian seafarers aboard, the whole crew safe, confirmed by India's shipping minister), India's government said a drone struck the Liberia-flagged crude tanker MT LEADER exiting the strait on Dec 1 (10 Indian seafarers, safe; no UKMTO warning for it), and Iran's navy claimed another tanker hit a mine early Dec 2 (unverified; it's unclear whether it overlaps with the IRGC's five Dec 1 claims). WTI keeps tracking the January contract (final trading day Dec 21); the Brent series is on the February contract, so no same-month basis is quoted." },
  { date: "2026-12-03", value: 84.36, note: "January settlement (Newsquawk wire; −$2.63, −3.0% from Dec 2; the Yahoo CL=F bar matches). Down about 3% on record US crude output (14.09M b/d in the week to Nov 27) and a 3.3M-barrel crude build (EIA, Dec 2), which outweighed the tanker risks (CNBC, Reuters, EFE). WTI tracks the January contract (last trading day Dec 21); the Brent series is on February, so no same-month spread is quoted." },
  { date: "2026-12-04", value: 83.15, note: "January settlement (Newsquawk crude wrap; −$1.21, −1.43% vs Dec 3 — the Yahoo CL=F bar closed at 83.15, matching the wire). Down on a disappointing US employment report (November employment fell by 6,000, against an expected +90,000 — Reuters) and higher US crude and fuel inventories (EIA, Dec 2), which outweighed continued Iranian attacks on tankers around the strait; 'the market continues to take tension in the Middle East in stride' (Again Capital's Kilduff, via Reuters). For the week, WTI was little changed: up 7 cents from the Nov 27 settlement of $83.08 (Reuters rounds it to +0.2%). WTI keeps tracking the January contract (last trading day Dec 21); the Brent series is on February, so no same-month spread is quoted." },
  { date: "2026-12-07", value: 81.59, note: "January settlement (Reuters: −$1.56 at $81.59, 'below $82'; the Yahoo CL=F bar matches) — the third straight daily decline on the IEA's surplus forecast (see the Brent note). WTI keeps tracking the January contract (last trading day Dec 21); the Brent series is on February, so no same-month spread is quoted." },
  { date: "2026-12-08", value: 82.29, note: "January settlement at $82.29 (+$0.70 from Dec 7; Reuters syndication: 'WTI at $82.29'; the Yahoo CL=F bar matches) — back above $82 after three straight declines (Dec 3, Dec 4 and Dec 7). WTI keeps tracking the January contract (last trading day Dec 21); the Brent series is on February, so no same-month spread is quoted." },
  { date: "2026-12-09", value: 82.01, note: "January settlement at $82.01 (−$0.28, −0.3%, from Dec 8; Reuters: 'US West Texas Intermediate crude futures settled at $82.01 a barrel'; the Yahoo CL=F bar matches) — its lowest settlement since Nov 23 ($80.17), on the week's larger-than-expected US stock builds and the Fed's second hike of 2026. WTI keeps tracking the January contract (last trading day Dec 21); the Brent series is on February, so no same-month spread is quoted." },
  { date: "2026-12-10", value: 81.91, note: "January settlement at $81.91 (−$0.10, −0.1%, from Dec 9; the Yahoo CL=F bar matches) — its lowest settlement since Nov 23 ($80.17), just below Dec 9’s $82.01 (CNBC). WTI keeps tracking the January contract (last trading day Dec 21); the Brent series is on February, so no same-month spread is quoted." },
  { date: "2026-12-11", value: 77.20, note: "January settlement at $77.20 (−$4.71, −5.75%, from Dec 10; EnergyNow, The Star; the Yahoo CL=F bar matches) — its lowest settlement since Aug 5 ($75.22, per the CL=F bar history), on the same news that drove Brent. WTI lost more than 7% for the week (EnergyNow). WTI keeps tracking the January contract (last trading day Dec 21); the Brent series is on February, so no same-month spread is quoted." },
  { date: "2026-12-14", value: 77.52, note: "January settlement at $77.52 (+$0.32, +0.4%, from Dec 11; the Yahoo CL=F bar matches) — near four-month lows after last week's ~7% slide, on the same news that steadied Brent (Reuters). WTI keeps tracking the January contract (last trading day Dec 21); the Brent series is on February, so no same-month spread is quoted." },
  { date: "2026-12-15", value: 76.08, note: "January settlement at $76.08 (−$1.44, −1.9%, from Dec 14; the Yahoo CL=F bar matches) — the lowest since early August, on the same demand-and-surplus worries that weighed on Brent (Reuters: “Oil prices fall to four-month low as demand worries outweigh shipping threats”). WTI keeps tracking the January contract (last trading day Dec 21); the Brent series is on February, so no same-month spread is quoted." },
  { date: "2026-12-16", value: 78.34, note: "January settlement at $78.34 (+$2.26, +3.0%, from Dec 15; the Yahoo CL=F bar matches; Reuters: WTI settled about 3% higher) — rebounding from four-month lows on the same surprise US crude draw and spreading tanker attacks that lifted Brent (the Lilac ablaze off Djibouti; strikes near Fujairah and Basra). WTI keeps tracking the January contract (last trading day Dec 21); the Brent series is on February, so no same-month spread is quoted." },
  { date: "2026-12-17", value: 81.51, note: "January settlement at $81.51 (+$3.17, +4.05%, from Dec 16; the Yahoo CL=F bar matches; Reuters: “US West Texas Intermediate futures settled up $3.17, or 4.05%”) — a second straight gain, as the record tanker-attack day lifted both benchmarks: maritime security sources told Reuters Iran hit at least eight oil tankers in the 24 hours to Dec 17, the most in a single day since the war began. WTI keeps tracking the January contract (last trading day Dec 21); the Brent series is on February, so no same-month spread is quoted." },
  { date: "2026-12-18", value: 81.25, note: "January settlement at $81.25 (−$0.26, −0.3%, from Dec 17; CNBC, EnergyNow). Yahoo’s CL=F rolled to the February contract on Dec 18, so its bar (close $81.01) no longer tracks this series; Yahoo’s January contract bar (CLF27) traded $80.36–$82.15, which brackets the settlement. WTI gained about 5% for the week, from $77.20 on Dec 11. WTI keeps tracking the January contract (last trading day Dec 21); the Brent series is on February, so no same-month spread is quoted." },
  { fred: false, date: "2026-12-21", value: 81.94, note: "January settlement at $81.94 (+$0.69, +0.8%, from Dec 18; Rigzone/Reuters wire: 'the less active January contract settled at $81.94'; CNBC market data, Dow Jones Newswires, GazeWire and CTOL concur) — the January contract's FINAL settlement (its last trading day was Dec 21); the series switches to the February contract from Dec 22, which settled at $81.67. Yahoo's January bar (CLF27) closed at $82.02, about $0.08 off the wire, so the wire settlement is plotted." },
  { fred: false, date: "2026-12-22", value: 84.34, note: "February settlement at $84.34 (+$2.67, +3.3%, from the February contract's Dec 21 settlement of $81.67; Bloomberg; the Yahoo CLG27 bar matches) — the series' first February-contract point. The plotted line rises $2.40 from the January contract's final settlement of $81.94 (Dec 21). Oil rose as attacks on tankers near the Strait of Hormuz ramped up (Bloomberg)." },
  { date: "2026-12-23", value: 81.29, note: "February settlement at $81.29 (−$3.05, −3.6%, from Dec 22's $84.34; CNBC market data, Newsquawk; Yahoo's CLG27 bar matches) — more than erasing the prior session's $2.67 gain. Prices fell as Trump's “no immediate plan” remarks on military action against Iran and an increase in US commercial crude stocks (the week-ended Dec 18 WPSR, released that morning) outweighed the continuing tanker attacks off Iraq. WTI tracks the February contract." },
  { date: "2026-12-24", value: 80.93, note: "February settlement at $80.93 (−$0.36, −0.4%, from Dec 23's $81.29; DTN Progress Report and The Company Chronicle, citing the NYMEX February delivery; Reuters described the session as oil settling flat) — little changed. Yahoo was rate-limited at this pass, so the CLG27 bar was not cross-checked; the wire settlement is plotted. WTI tracks the February contract." },
  { date: "2026-12-28", value: 79.89, note: "February settled at $79.89 (−$1.04, −1.3%, from Dec 24's $80.93). Rigzone/Reuters, Bastille Post, Yonhap Infomax, EnergyNow and The Edge concur; Yahoo's CLG27 bar and the CL=F continuous also closed at 79.89. CMB News was the outlier at 80.12 and is not plotted. Tanker attacks continued off Oman and in the Strait of Hormuz; UKMTO logged #275 before settlement, then #276 and #278 (both dated Dec 28). WTI tracks the February contract (CLG27)." },
  { date: "2026-12-29", value: 78.93, note: "February settled at $78.93 (−$0.96, −1.2%, from Dec 28's $79.89). Reuters and CMB News/EUROPE SAYS ('just under 79') concur; Yahoo's CLG27 bar closed at 78.93. WTI keeps tracking the February contract (CLG27) through Brent's Dec 30 expiry because February WTI's last trading day falls in January 2027. The CME rule that set January WTI's last trading day at Dec 21 puts February's at about Jan 20." },
  { date: "2026-12-30", value: 76.36, note: "February settled at $76.36 (−$2.57, −3.3%, from Dec 29's $78.93); EUROPE SAYS, tldrdailynews, CEOWORLD and stockanalysis.com concur, citing Reuters. The EIA's surprise 5-million-barrel commercial crude build (week to Dec 25, against an expected draw) drove the Dec 30 settle lower. WTI keeps tracking the February contract (CLG27), which expires about Jan 20, 2027; unlike Brent, it does not switch contracts at the Dec 30 expiry." },
];

// ---------- US retail gasoline, $/gal — EIA weekly (verified); AAA daily Sep 10–14
// (per-point notes below). A Sep 7 point (4.157, no logged source) was removed on the
// Sep 14 accuracy pass — the published AAA record runs from the Sep 10 release ----------
export const gasolineYtd: SeriesPoint[] = [
  { date: "2026-01-05", value: 2.796 },
  { date: "2026-01-12", value: 2.779 },
  { date: "2026-01-19", value: 2.806 },
  { date: "2026-01-26", value: 2.853 },
  { date: "2026-02-02", value: 2.867 },
  { date: "2026-02-09", value: 2.902 },
  { date: "2026-02-16", value: 2.924 },
  { date: "2026-02-23", value: 2.937 },
  { date: "2026-03-02", value: 3.015 },
  { date: "2026-03-09", value: 3.502 },
  { date: "2026-03-16", value: 3.72 },
  { date: "2026-03-23", value: 3.961 },
  { date: "2026-03-30", value: 3.99 },
  { date: "2026-04-06", value: 4.12 },
  { date: "2026-04-13", value: 4.123 },
  { date: "2026-04-20", value: 4.044 },
  { date: "2026-04-27", value: 4.123 },
  { date: "2026-05-04", value: 4.452 },
  { date: "2026-05-11", value: 4.5 },
  { date: "2026-05-18", value: 4.49 },
  { date: "2026-05-25", value: 4.475 },
  { date: "2026-06-01", value: 4.305 },
  { date: "2026-06-08", value: 4.146 },
  { date: "2026-06-15", value: 4.052 },
  { date: "2026-06-22", value: 3.914 },
  { date: "2026-06-29", value: 3.831 },
  { date: "2026-07-06", value: 3.777 },
  { date: "2026-07-13", value: 3.855 },
  { date: "2026-07-20", value: 4.001 },
  { date: "2026-07-27", value: 4.096 },
  { date: "2026-08-03", value: 4.079 },
  { date: "2026-08-10", value: 4.006 },
  { date: "2026-08-17", value: 4.049 },
  { date: "2026-08-24", value: 4.085 },
  { date: "2026-08-31", value: 4.071 },
  { date: "2026-09-10", value: 4.2770, note: "AAA release Sep 10 (logged)" },
  { date: "2026-09-11", value: 4.2950, note: "AAA release Sep 11 (logged)" },
  { date: "2026-09-12", value: 4.3104, note: "AAA release Sep 12 (logged)" },
  { date: "2026-09-13", value: 4.3130, note: "AAA release Sep 13 (logged)" },
  { date: "2026-09-14", value: 4.3163, note: "AAA release Sep 14 (logged)" },
  { date: "2026-09-15", value: 4.3289, note: "AAA release, Sep 15" },
  { date: "2026-09-16", value: 4.3672, note: "AAA release, Sep 16" },
  { date: "2026-09-17", value: 4.4386, note: "AAA release, Sep 17" },
  { date: "2026-09-18", value: 4.4687, note: "AAA release, Sep 18" },
  { date: "2026-09-19", value: 4.4759, note: "AAA release, Sep 19" },
  { date: "2026-09-20", value: 4.4761, note: "AAA release, Sep 20" },
  { date: "2026-09-21", value: 4.4786, note: "AAA release, Sep 21" },
  { date: "2026-09-22", value: 4.4750, note: "AAA release, Sep 22" },
  { date: "2026-09-23", value: 4.4744, note: "AAA release, Sep 23" },
  { date: "2026-09-24", value: 4.4825, note: "AAA release, Sep 24" },
  { date: "2026-09-25", value: 4.4918, note: "AAA release, Sep 25" },
  { date: "2026-09-26", value: 4.4874, note: "AAA release, Sep 26" },
  { date: "2026-09-27", value: 4.4798, note: "AAA release, Sep 27" },
  { date: "2026-09-28", value: 4.4768, note: "AAA release, Sep 28" },
  { date: "2026-09-29", value: 4.4558, note: "AAA release, Sep 29" },
  { date: "2026-09-30", value: 4.4343, note: "AAA release, Sep 30" },
  { date: "2026-10-01", value: 4.4137, note: "AAA release, Oct 1" },
  { date: "2026-10-02", value: 4.3961, note: "AAA release, Oct 2" },
  { date: "2026-10-03", value: 4.3807, note: "AAA release, Oct 3" },
  { date: "2026-10-04", value: 4.3697, note: "AAA release, Oct 4" },
  { date: "2026-10-05", value: 4.3653, note: "AAA release, Oct 5" },
  { date: "2026-10-06", value: 4.3685, note: "AAA release, Oct 6" },
  { date: "2026-10-07", value: 4.3667, note: "AAA release, Oct 7" },
  { date: "2026-10-08", value: 4.3612, note: "AAA release, Oct 8" },
  { date: "2026-10-09", value: 4.3718, note: "AAA release, Oct 9" },
  { date: "2026-10-10", value: 4.3669, note: "AAA release, Oct 10" },
  { date: "2026-10-11", value: 4.3585, note: "AAA release, Oct 11" },
  { date: "2026-10-12", value: 4.3556, note: "AAA release, Oct 12" },
  { date: "2026-10-13", value: 4.3413, note: "AAA — down $0.0143" },
  { date: "2026-10-14", value: 4.3333, note: "AAA — down $0.0080" },
  { date: "2026-10-15", value: 4.3344, note: "AAA release, Oct 15" },
  { date: "2026-10-16", value: 4.3271, note: "AAA release, Oct 16" },
  { date: "2026-10-17", value: 4.3085, note: "AAA release, Oct 17" },
  { date: "2026-10-18", value: 4.2988, note: "AAA release, Oct 18" },
  { date: "2026-10-19", value: 4.2953, note: "AAA release, Oct 19" },
  { date: "2026-10-20", value: 4.2786, note: "AAA release, Oct 20" },
  { date: "2026-10-21", value: 4.2644, note: "AAA release, Oct 21" },
  { date: "2026-10-22", value: 4.2701, note: "AAA release, Oct 22" },
  { date: "2026-10-23", value: 4.2926, note: "AAA release, Oct 23" },
  { date: "2026-10-24", value: 4.2957, note: "AAA release, Oct 24" },
  { date: "2026-10-25", value: 4.2892, note: "AAA release, Oct 25" },
  { date: "2026-10-26", value: 4.2858, note: "AAA release, Oct 26" },
  { date: "2026-10-27", value: 4.2661, note: "AAA release, Oct 27" },
  { date: "2026-10-28", value: 4.2471, note: "AAA release, Oct 28" },
  { date: "2026-10-29", value: 4.2258, note: "AAA release, Oct 29" },
  { date: "2026-10-30", value: 4.2046, note: "AAA release, Oct 30" },
  { date: "2026-10-31", value: 4.1837, note: "AAA release, Oct 31" },
  { date: "2026-11-01", value: 4.1732, note: "AAA release, Nov 1" },
  { date: "2026-11-02", value: 4.1694, note: "AAA release, Nov 2" },
  { date: "2026-11-03", value: 4.1493, note: "AAA release, Nov 3" },
  { date: "2026-11-04", value: 4.1239, note: "AAA release, Nov 4" },
  { date: "2026-11-05", value: 4.1003, note: "AAA release, Nov 5" },
  { date: "2026-11-06", value: 4.0688, note: "AAA release, Nov 6" },
  { date: "2026-11-07", value: 4.0371, note: "AAA release, Nov 7" },
  { date: "2026-11-08", value: 4.0203, note: "AAA release, Nov 8" },
  { date: "2026-11-09", value: 4.0093, note: "AAA release, Nov 9" },
  { date: "2026-11-10", value: 3.9788, note: "AAA release, Nov 10" },
  { date: "2026-11-11", value: 3.9429, note: "AAA release, Nov 11" },
  { date: "2026-11-12", value: 3.9081, note: "AAA release, Nov 12" },
  { date: "2026-11-13", value: 3.8724, note: "AAA release, Nov 13" },
  { date: "2026-11-14", value: 3.8406, note: "AAA release, Nov 14" },
  { date: "2026-11-15", value: 3.8242, note: "AAA release, Nov 15" },
  { date: "2026-11-16", value: 3.8118, note: "AAA release, Nov 16" },
  { date: "2026-11-17", value: 3.7818, note: "AAA release, Nov 17" },
  { date: "2026-11-18", value: 3.7502, note: "AAA release, Nov 18" },
  { date: "2026-11-19", value: 3.7212, note: "AAA release, Nov 19" },
  { date: "2026-11-20", value: 3.6898, note: "AAA release, Nov 20" },
  { date: "2026-11-21", value: 3.6594, note: "AAA release, Nov 21" },
  { date: "2026-11-22", value: 3.6448, note: "AAA release, Nov 22" },
  { date: "2026-11-23", value: 3.6366, note: "AAA release, Nov 23" },
  { date: "2026-11-24", value: 3.6149, note: "AAA release, Nov 24" },
  { date: "2026-11-25", value: 3.5866, note: "AAA release, Nov 25" },
  { date: "2026-11-26", value: 3.5554, note: "AAA release, Nov 26" },
  { date: "2026-11-27", value: 3.5476, note: "AAA release, Nov 27" },
  { date: "2026-11-28", value: 3.5305, note: "AAA release, Nov 28" },
  { date: "2026-11-29", value: 3.5174, note: "AAA release, Nov 29" },
  { date: "2026-11-30", value: 3.5065, note: "AAA release, Nov 30" },
  { date: "2026-12-01", value: 3.4889, note: "AAA release, Dec 1" },
  { date: "2026-12-02", value: 3.4961, note: "AAA release, Dec 2" },
  { date: "2026-12-03", value: 3.5028, note: "AAA release, Dec 3" },
  { date: "2026-12-04", value: 3.4956, note: "AAA release, Dec 4" },
  { date: "2026-12-06", value: 3.4796, note: "AAA release, Dec 6 (Dec 5 unobserved — site 403)" },
  { date: "2026-12-07", value: 3.4789, note: "AAA release, Dec 7 (Dec 5 unobserved — site 403)" },
  { date: "2026-12-08", value: 3.46, note: "user phone read of the AAA page, Dec 8 (the site fetch failed; Dec 5 remains unobserved)" },
  { date: "2026-12-09", value: 3.4609, note: "user phone read of the AAA page, Dec 9 (the site fetch failed again; Dec 5 remains unobserved) — matches the AAA site's posted national average of $3.4609 for Dec 9; essentially flat vs Dec 8's 3.46" },
  { date: "2026-12-10", value: 3.4631, note: "user phone read of the AAA page, Dec 10 (the site fetch failed again; Dec 5 remains unobserved) — up 0.2¢ from Dec 9's 3.4609" },
  { date: "2026-12-11", value: 3.4514, note: "user phone read of the AAA page, Dec 11 (the site fetch failed again; Dec 5 remains unobserved) — down 1.2¢ from Dec 10’s 3.4631" },
  { date: "2026-12-12", value: 3.4339, note: "AAA, Dec 12 — down 1.8¢ from Dec 11's 3.4514" },
  { date: "2026-12-13", value: 3.4228, note: "AAA, Dec 13 — down 1.1¢ from Dec 12's 3.4339" },
  { date: "2026-12-14", value: 3.4171, note: "AAA, Dec 14 — down 0.6¢ from Dec 13's 3.4228" },
  { date: "2026-12-15", value: 3.3967, note: "AAA, Dec 15 — down 2.0¢ from Dec 14's 3.4171" },
  { date: "2026-12-16", value: 3.3793, note: "AAA, Dec 16 — down 1.7¢ from Dec 15's 3.3967" },
  { date: "2026-12-17", value: 3.3662, note: "AAA, Dec 17 — down 1.3¢ from Dec 16's 3.3793" },
  { date: "2026-12-18", value: 3.3597, note: "AAA, Dec 18 — down 0.7¢ from Dec 17's 3.3662" },
  { date: "2026-12-19", value: 3.3491, note: "AAA, Dec 19 — down 1.1¢ from Dec 18's 3.3597" },
  { date: "2026-12-20", value: 3.3424, note: "AAA, Dec 20 — down 0.7¢ from Dec 19's 3.3491" },
  { date: "2026-12-21", value: 3.3403, note: "AAA, Dec 21 — down 0.2¢ from Dec 20's 3.3424" },
  { date: "2026-12-22", value: 3.3506, note: "AAA, Dec 22 — up 1.0¢ from Dec 21's 3.3403, the first rise after eleven straight drops" },
  { date: "2026-12-23", value: 3.3592, note: "AAA, Dec 23 — up 0.9¢ from Dec 22's 3.3506, the second straight rise" },
  { date: "2026-12-24", value: 3.3541, note: "AAA, Dec 24 — down 0.5¢ from Dec 23's 3.3592" },
  { date: "2026-12-25", value: 3.3492, note: "AAA, Dec 25 — down 0.5¢ from Dec 24's 3.3541" },
  { date: "2026-12-26", value: 3.3508, note: "AAA, Dec 26 — up 0.2¢ from Dec 25's 3.3492, the first rise after two straight drops" },
  { date: "2026-12-27", value: 3.3413, note: "AAA, Dec 27 — down 1.0¢ from Dec 26's 3.3508" },
  { date: "2026-12-28", value: 3.3348, note: "AAA, Dec 28 — down 0.7¢ from Dec 27's 3.3413" },
  { date: "2026-12-29", value: 3.329, note: "AAA, Dec 29 — down 0.6¢ from Dec 28's 3.3348" },
  { date: "2026-12-30", value: 3.337, note: "AAA, Dec 30 — up 0.8¢ from Dec 29's 3.3290, the first rise after three straight drops" },
  { date: "2026-12-31", value: 3.338, note: "AAA, Dec 31 — up 0.1¢ from Dec 30's 3.3370" },
];
export const gasolinePreCrisis = 2.81; // Jan 2026 monthly avg (BTS/EIA)

// ---------- US retail diesel, $/gal — AAA national (sourced points) ----------
export const dieselYtd: SeriesPoint[] = [
  { date: "2026-01-15", value: 3.52, approx: true, tip: "Jan monthly (C.H. Robinson)", note: "Jan monthly (C.H. Robinson)" },
  { date: "2026-02-09", value: 3.688, tip: "AAA", note: "AAA" },
  { date: "2026-02-27", value: 3.72, tip: "Feb monthly", note: "Feb monthly" },
  { date: "2026-03-30", value: 5.62, tip: "TIME (Mar 31)", note: "TIME Mar 31: +49% since war began" },
  { date: "2026-05-15", value: 5.6, approx: true, tip: "May peak", note: "May peak" },
  { date: "2026-06-22", value: 5.13, tip: "FleetOwner", note: "FleetOwner" },
  { date: "2026-08-21", value: 5.37, approx: true, tip: "Aug avg (The Hill)", note: "Aug avg (The Hill)" },
  { date: "2026-09-03", value: 5.78, tip: "AAA", note: "AAA" },
  { date: "2026-09-04", value: 5.85, tip: "AAA", note: "all-time record — breaks Jun 2022 record" },
  { date: "2026-09-06", value: 5.9, tip: "AAA", note: "AAA record" },
  { date: "2026-09-09", value: 5.94, tip: "AAA", note: "AAA record" },
  { date: "2026-09-10", value: 5.9773, tip: "AAA", note: "AAA record" },
  { date: "2026-09-11", value: 6.0556, tip: "AAA", note: "AAA record" },
  { date: "2026-09-12", value: 6.1602, tip: "AAA", note: "AAA record" },
  { date: "2026-09-13", value: 6.2040, tip: "AAA", note: "AAA record" },
  { date: "2026-09-14", value: 6.2301, tip: "AAA", note: "AAA record" },
  { date: "2026-09-15", value: 6.2694, tip: "AAA", note: "AAA record" },
  { date: "2026-09-16", value: 6.3103, tip: "AAA", note: "AAA record" },
  { date: "2026-09-17", value: 6.3956, tip: "AAA", note: "AAA record" },
  { date: "2026-09-18", value: 6.4476, tip: "AAA", note: "AAA record" },
  { date: "2026-09-19", value: 6.4866, tip: "AAA", note: "AAA record" },
  { date: "2026-09-20", value: 6.505, tip: "AAA", note: "AAA record — first above $6.50" },
  { date: "2026-09-21", value: 6.5107, tip: "AAA", note: "AAA record" },
  { date: "2026-09-22", value: 6.5276, tip: "AAA", note: "AAA record" },
  { date: "2026-09-23", value: 6.5217, tip: "AAA", note: "AAA — first decline since the Sep 4 record streak began" },
  { date: "2026-09-24", value: 6.5141, tip: "AAA", note: "AAA — second straight decline off the Sep 22 record" },
  { date: "2026-09-25", value: 6.5019, tip: "AAA", note: "AAA — third straight decline off the Sep 22 record" },
  { date: "2026-09-26", value: 6.4839, tip: "AAA", note: "AAA — fourth straight decline off the Sep 22 record" },
  { date: "2026-09-27", value: 6.4709, tip: "AAA", note: "AAA — fifth straight decline off the Sep 22 record" },
  { date: "2026-09-28", value: 6.4531, tip: "AAA", note: "AAA — sixth straight decline off the Sep 22 record" },
  { date: "2026-09-29", value: 6.4391, tip: "AAA", note: "AAA — seventh straight decline off the Sep 22 record" },
  { date: "2026-09-30", value: 6.4139, tip: "AAA", note: "AAA — eighth straight decline off the Sep 22 record" },
  { date: "2026-10-01", value: 6.3895, tip: "AAA", note: "AAA — ninth straight decline off the Sep 22 record" },
  { date: "2026-10-02", value: 6.3726, tip: "AAA", note: "AAA — tenth straight decline off the Sep 22 record" },
  { date: "2026-10-03", value: 6.3554, tip: "AAA", note: "AAA — eleventh straight decline off the Sep 22 record" },
  { date: "2026-10-04", value: 6.3434, tip: "AAA", note: "AAA — twelfth straight decline off the Sep 22 record" },
  { date: "2026-10-05", value: 6.3207, tip: "AAA", note: "AAA release, Oct 5" },
  { date: "2026-10-06", value: 6.3151, tip: "AAA", note: "AAA — fourteenth straight decline off the Sep 22 record" },
  { date: "2026-10-07", value: 6.3015, tip: "AAA", note: "AAA — fifteenth straight decline off the Sep 22 record" },
  { date: "2026-10-08", value: 6.2847, tip: "AAA", note: "AAA — sixteenth straight decline off the Sep 22 record" },
  { date: "2026-10-09", value: 6.2785, tip: "AAA", note: "AAA — seventeenth straight decline off the Sep 22 record" },
  { date: "2026-10-10", value: 6.2824, tip: "AAA", note: "AAA — up $0.0039, the first rise in 18 days and the end of the seventeen-day decline off the Sep 22 record" },
  { date: "2026-10-11", value: 6.2771, tip: "AAA", note: "AAA — the Oct 10 uptick didn't hold (−$0.0053); still $0.25 below the Sep 22 record" },
  { date: "2026-10-12", value: 6.2665, tip: "AAA", note: "AAA — second straight decline" },
  { date: "2026-10-13", value: 6.2787, tip: "AAA", note: "AAA — up $0.0122, ending the two-day decline; still $0.25 below the Sep 22 record" },
  { date: "2026-10-14", value: 6.2997, tip: "AAA", note: "AAA — second straight rise, +$0.0210; still $0.23 below the Sep 22 record" },
  { date: "2026-10-15", value: 6.3173, tip: "AAA", note: "AAA — third straight rise, +$0.0176; still $0.21 below the Sep 22 record" },
  { date: "2026-10-16", value: 6.3261, tip: "AAA", note: "AAA — fourth straight rise, +$0.0088; still $0.20 below the Sep 22 record" },
  { date: "2026-10-17", value: 6.3276, tip: "AAA", note: "AAA — fifth straight rise, +$0.0015; still $0.20 below the Sep 22 record" },
  { date: "2026-10-18", value: 6.3224, tip: "AAA", note: "AAA — down $0.0052 after five straight rises; $0.2052 below the Sep 22 record" },
  { date: "2026-10-19", value: 6.3187, tip: "AAA", note: "AAA — second straight decline, down $0.0037" },
  { date: "2026-10-20", value: 6.3199, tip: "AAA", note: "AAA — up $0.0012, ending the two-day decline; still $0.21 below the Sep 22 record" },
  { date: "2026-10-21", value: 6.3174, tip: "AAA", note: "AAA — down $0.0025 after a one-day rise; still $0.21 below the Sep 22 record" },
  { date: "2026-10-22", value: 6.3090, tip: "AAA", note: "AAA — down $0.0084, second consecutive daily decline; $0.22 below the Sep 22 record" },
  { date: "2026-10-23", value: 6.3172, tip: "AAA", note: "AAA — up $0.0082, first rise after two straight declines; $0.21 below the Sep 22 record" },
  { date: "2026-10-24", value: 6.3374, note: "AAA release, Oct 24" },
  { date: "2026-10-25", value: 6.3474, note: "AAA release, Oct 25" },
  { date: "2026-10-26", value: 6.3492, note: "AAA release, Oct 26" },
  { date: "2026-10-27", value: 6.3521, note: "AAA release, Oct 27" },
  { date: "2026-10-28", value: 6.3499, note: "AAA — first decline after five straight rises off the Oct 22 low ($6.3090)" },
  { date: "2026-10-29", value: 6.3347, note: "AAA — second straight decline" },
  { date: "2026-10-30", value: 6.3204, note: "AAA — third straight decline" },
  { date: "2026-10-31", value: 6.3101, note: "AAA — fourth straight decline" },
  { date: "2026-11-01", value: 6.3039, note: "AAA — fifth straight decline" },
  { date: "2026-11-02", value: 6.2921, note: "AAA — sixth straight decline" },
  { date: "2026-11-03", value: 6.2875, note: "AAA — seventh straight decline" },
  { date: "2026-11-04", value: 6.2748, note: "AAA — eighth straight decline" },
  { date: "2026-11-05", value: 6.2564, note: "AAA — ninth straight decline; $0.21 below the Sep 22 record" },
  { date: "2026-11-06", value: 6.2305, note: "AAA — tenth straight decline; $0.24 below the Sep 22 record" },
  { date: "2026-11-07", value: 6.2075, tip: "AAA", note: "AAA — eleventh straight decline; $0.32 below the Sep 22 record" },
  { date: "2026-11-08", value: 6.1929, note: "AAA — twelfth straight decline" },
  { date: "2026-11-09", value: 6.1723, note: "AAA — thirteenth straight daily decline since Oct 28; $0.36 below the Sep 22 record" },
  { date: "2026-11-10", value: 6.1572, tip: "AAA", note: "AAA — fourteenth straight daily decline since Oct 28; $0.37 below the Sep 22 record" },
  { date: "2026-11-11", value: 6.1306, tip: "AAA", note: "AAA — fifteenth straight daily decline since Oct 28; $0.40 below the Sep 22 record" },
  { date: "2026-11-12", value: 6.0977, tip: "AAA", note: "AAA — sixteenth straight daily decline since Oct 28; $0.43 below the Sep 22 record" },
  { date: "2026-11-13", value: 6.0640, tip: "AAA", note: "AAA — seventeenth straight daily decline since Oct 28; $0.46 below the Sep 22 record" },
  { date: "2026-11-14", value: 6.0366, tip: "AAA", note: "AAA — eighteenth straight daily decline since Oct 28; $0.49 below the Sep 22 record" },
  { date: "2026-11-15", value: 6.0198, tip: "AAA", note: "AAA — nineteenth straight daily decline since Oct 28; $0.51 below the Sep 22 record" },
  { date: "2026-11-16", value: 5.9989, note: "AAA — twentieth straight decline" },
  { date: "2026-11-17", value: 5.9848, note: "AAA — twenty-first straight decline" },
  { date: "2026-11-18", value: 5.9594, note: "AAA — twenty-second straight decline" },
  { date: "2026-11-19", value: 5.9298, note: "AAA — twenty-third straight decline" },
  { date: "2026-11-20", value: 5.8982, note: "AAA — twenty-fourth straight decline" },
  { date: "2026-11-21", value: 5.8649, note: "AAA — twenty-fifth straight decline; $0.6627 below the Sep 22 record" },
  { date: "2026-11-22", value: 5.8445, note: "AAA — twenty-sixth straight decline; $0.6831 below the Sep 22 record" },
  { date: "2026-11-23", value: 5.8182, note: "AAA — twenty-seventh straight decline" },
  { date: "2026-11-24", value: 5.7982, note: "AAA — twenty-eighth straight decline; $0.7294 below the Sep 22 record" },
  { date: "2026-11-25", value: 5.7645, note: "AAA — twenty-ninth straight decline" },
  { date: "2026-11-26", value: 5.7246, note: "AAA — thirtieth straight decline" },
  { date: "2026-11-27", value: 5.7048, note: "AAA — thirty-first straight decline" },
  { date: "2026-11-28", value: 5.6664, note: "AAA — thirty-second straight decline" },
  { date: "2026-11-29", value: 5.6571, note: "AAA — thirty-third straight decline" },
  { date: "2026-11-30", value: 5.6323, note: "AAA — thirty-fourth straight decline" },
  { date: "2026-12-01", value: 5.6155, note: "AAA — thirty-fifth straight decline" },
  { date: "2026-12-02", value: 5.5961, note: "AAA — thirty-sixth straight decline" },
  { date: "2026-12-03", value: 5.5693, note: "AAA — thirty-seventh straight decline" },
  { date: "2026-12-04", value: 5.5425, note: "AAA — thirty-eighth straight decline" },
  { date: "2026-12-06", value: 5.4939, note: "AAA — down from Dec 4's 5.5425 (Dec 5 unobserved — site 403)" },
  { date: "2026-12-07", value: 5.4609, note: "AAA — down from Dec 6's 5.4939 (Dec 5 unobserved — site 403)" },
  { date: "2026-12-08", value: 5.44, note: "user phone read of the AAA page, Dec 8 (the site fetch failed) — down from Dec 7's 5.4609 (Dec 5 unobserved)" },
  { date: "2026-12-09", value: 5.41, note: "user phone read of the AAA page, Dec 9 (the site fetch failed again) — down from Dec 8's 5.44 (Dec 5 unobserved)" },
  { date: "2026-12-10", value: 5.3750, note: "user phone read of the AAA page, Dec 10 (the site fetch failed again) — down from Dec 9's 5.41 (Dec 5 unobserved)" },
  { date: "2026-12-11", value: 5.3377, note: "user phone read of the AAA page, Dec 11 (the site fetch failed again) — down 3.7¢ from Dec 10’s 5.3750, the fifth straight daily drop" },
  { date: "2026-12-12", value: 5.3025, note: "AAA, Dec 12 — down 3.5¢ from Dec 11's 5.3377, the sixth straight daily drop" },
  { date: "2026-12-13", value: 5.2756, note: "AAA, Dec 13 — down 2.7¢ from Dec 12's 5.3025, the seventh straight daily drop" },
  { date: "2026-12-14", value: 5.2403, note: "AAA, Dec 14 — down 3.5¢ from Dec 13's 5.2756, the eighth straight daily drop" },
  { date: "2026-12-15", value: 5.2166, note: "AAA, Dec 15 — down 2.4¢ from Dec 14's 5.2403, the ninth straight daily drop" },
  { date: "2026-12-16", value: 5.1868, note: "AAA, Dec 16 — down 3.0¢ from Dec 15's 5.2166, the tenth straight daily drop; $1.34 below the Sep 22 record" },
  { date: "2026-12-17", value: 5.1468, note: "AAA, Dec 17 — down 4.0¢ from Dec 16's 5.1868, the eleventh straight daily drop; $1.38 below the Sep 22 record" },
  { date: "2026-12-18", value: 5.1087, note: "AAA, Dec 18 — down 3.8¢ from Dec 17's 5.1468, the twelfth straight daily drop; $1.42 below the Sep 22 record" },
  { date: "2026-12-19", value: 5.0785, note: "AAA, Dec 19 — down 3.0¢ from Dec 18's 5.1087, the thirteenth straight daily drop; $1.45 below the Sep 22 record" },
  { date: "2026-12-20", value: 5.0557, note: "AAA, Dec 20 — down 2.3¢ from Dec 19's 5.0785, the fourteenth straight daily drop; $1.47 below the Sep 22 record" },
  { date: "2026-12-21", value: 5.0203, note: "AAA, Dec 21 — down 3.5¢ from Dec 20's 5.0557, the fifteenth straight daily drop; $1.51 below the Sep 22 record" },
  { date: "2026-12-22", value: 5.0186, note: "AAA, Dec 22 — down 0.2¢ from Dec 21's 5.0203, the sixteenth straight daily drop; $1.51 below the Sep 22 record" },
  { date: "2026-12-23", value: 5.0046, note: "AAA, Dec 23 — down 1.4¢ from Dec 22's 5.0186, the seventeenth straight daily drop; $1.52 below the Sep 22 record" },
  { date: "2026-12-24", value: 4.9881, note: "AAA, Dec 24 — down 1.6¢ from Dec 23's 5.0046, the eighteenth straight daily drop; $1.54 below the Sep 22 record" },
  { date: "2026-12-25", value: 4.9726, note: "AAA, Dec 25 — down 1.6¢ from Dec 24's 4.9881, the nineteenth straight daily drop; $1.55 below the Sep 22 record" },
  { date: "2026-12-26", value: 4.9497, note: "AAA, Dec 26 — down 2.3¢ from Dec 25's 4.9726, the twentieth straight daily drop; $1.58 below the Sep 22 record" },
  { date: "2026-12-27", value: 4.9121, note: "AAA, Dec 27 — down 3.8¢ from Dec 26's 4.9497, the twenty-first straight daily drop; $1.62 below the Sep 22 record" },
  { date: "2026-12-28", value: 4.9074, note: "AAA, Dec 28 — down 0.5¢ from Dec 27's 4.9121, the twenty-second straight daily drop; $1.62 below the Sep 22 record" },
  { date: "2026-12-29", value: 4.9125, note: "AAA, Dec 29 — up 0.5¢ from Dec 28's 4.9074, the first rise after twenty-two straight daily drops; $1.62 below the Sep 22 record" },
  { date: "2026-12-30", value: 4.9038, note: "AAA, Dec 30 — down 0.9¢ from Dec 29's 4.9125 after a one-day rise; $1.62 below the Sep 22 record" },
  { date: "2026-12-31", value: 4.877, note: "AAA, Dec 31 — down 2.7¢ from Dec 30's 4.9038; $1.65 below the Sep 22 record" },
];
export const dieselOldRecord = 5.85; // June 2022 AAA record (broken Sep 4)
export const dieselPreWar = 3.72; // Feb 27, just before the war — the "up NN%" baseline

// ---------- Headline stats (derived — single source for the table and the panel copy) ----------
// The value, date, streak, and "up NN%" below are computed from the series above, so the
// stats table can no longer drift from the chart copy (the hand-typed versions went stale
// on the Oct 5 pass: the table said +56% while the derived panel copy said +55%).
const shortStatDate = (iso: string) =>
  new Date(iso + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
const WORDS = ["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty"];
const TENS = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
export const wordNum = (n: number) =>
  n < 20 ? WORDS[n] : n < 100 ? `${TENS[Math.floor(n / 10)]}${n % 10 ? `-${WORDS[n % 10]}` : ""}` : String(n);
export const lastGasoline = gasolineYtd[gasolineYtd.length - 1];
export const lastDiesel = dieselYtd[dieselYtd.length - 1];
const dieselRecord = dieselYtd.reduce((a, b) => (b.value > a.value ? b : a));
export const gasUpPct = Math.round((lastGasoline.value / gasolinePreCrisis - 1) * 100);
export const dieselUpPct = Math.round((lastDiesel.value / dieselPreWar - 1) * 100);
// Decline streak ending at the latest reading: strictly lower than the previous
// reading AND exactly one calendar day later (a missed AAA day breaks the streak).
export const dieselStreak = (() => {
  let n = 0;
  for (let i = dieselYtd.length - 1; i > 0; i--) {
    const gap = (Date.parse(dieselYtd[i].date) - Date.parse(dieselYtd[i - 1].date)) / 86400000;
    if (dieselYtd[i].value < dieselYtd[i - 1].value && gap === 1) n++;
    else break;
  }
  return n;
})();
// The decline streak ending the day BEFORE the latest reading (calendar days, the same
// basis as the record-streak wording) — for the "first rise after N declines" sub-line.
// `fromRecord` is true when the streak runs back to the record day.
export const dieselPriorStreak = (() => {
  let s = dieselYtd.length - 2;
  // Same gap===1 basis as dieselStreak: stop at a calendar gap (e.g. the unobserved
  // Dec 5, site 403) so the count is the consecutive-day decline streak, not the
  // full calendar span of a longer run that a missed day sits inside.
  while (s > 0 && dieselYtd[s].value < dieselYtd[s - 1].value
         && (Date.parse(dieselYtd[s].date) - Date.parse(dieselYtd[s - 1].date)) / 86400000 === 1) s--;
  return {
    days: Math.round((Date.parse(dieselYtd[dieselYtd.length - 2].date) - Date.parse(dieselYtd[s].date)) / 86400000),
    fromRecord: s === dieselYtd.indexOf(dieselRecord),
  };
})();
// The rise streak ending the day BEFORE the latest reading (consecutive strictly
// higher readings, one calendar day apart) — for the "down after N straight rises"
// sub-line when the latest reading ends a rise streak with a one-day dip.
export const dieselPriorRise = (() => {
  let n = 0;
  for (let i = dieselYtd.length - 2; i > 0; i--) {
    const gap = (Date.parse(dieselYtd[i].date) - Date.parse(dieselYtd[i - 1].date)) / 86400000;
    if (dieselYtd[i].value > dieselYtd[i - 1].value && gap === 1) n++;
    else break;
  }
  return n;
})();
// The rise streak ending AT the latest reading (same basis as dieselPriorRise) —
// for the "Nth straight rise from the low" sub-line once the rise runs past day one
// (the "first rise after N declines" wording is only true on day one).
export const dieselRiseStreak = (() => {
  let n = 0;
  for (let i = dieselYtd.length - 1; i > 0; i--) {
    const gap = (Date.parse(dieselYtd[i].date) - Date.parse(dieselYtd[i - 1].date)) / 86400000;
    if (dieselYtd[i].value > dieselYtd[i - 1].value && gap === 1) n++;
    else break;
  }
  return n;
})();
export const stats = [
  { label: "Brent", value: "$87.03", sub: "Dec 30 settlement · −$2.34 (−2.6%) · February contract's final front-month settle; series tracks March from Dec 31 (Reuters; CNBC)" },
  { label: "US diesel (AAA)", value: `$${lastDiesel.value.toFixed(2)}`, sub: `${shortStatDate(lastDiesel.date)} · ${dieselStreak > 0 ? (dieselStreak === dieselYtd.length - 1 - dieselYtd.indexOf(dieselRecord) ? `${wordNum(dieselStreak)} straight drops from the ${shortStatDate(dieselRecord.date)} record $${dieselRecord.value.toFixed(4)}` : (dieselStreak === 1 ? (dieselPriorRise > 0 ? (dieselPriorRise === 1 ? "down after yesterday’s rise" : `down after ${wordNum(dieselPriorRise)} straight rises`) : "down again") : `down ${wordNum(dieselStreak)} days in a row`)) + " · " : dieselRiseStreak === 1 && dieselPriorStreak.days > 0 ? `first rise after ${wordNum(dieselPriorStreak.days)} straight declines${dieselPriorStreak.fromRecord ? ` off the ${shortStatDate(dieselRecord.date)} record` : ""} · ` : dieselRiseStreak >= 2 ? `${wordNum(dieselRiseStreak)} straight rises from the ${shortStatDate(dieselYtd[dieselYtd.length - 1 - dieselRiseStreak].date)} low $${dieselYtd[dieselYtd.length - 1 - dieselRiseStreak].value.toFixed(4)} · ` : ""}+${dieselUpPct}% vs pre-war $3.72` },
  { label: "US gasoline (AAA)", value: `$${lastGasoline.value.toFixed(2)}`, sub: `${shortStatDate(lastGasoline.date)} · +${gasUpPct}% vs Jan $2.81 (AAA)` },
  { label: "US emergency oil reserve (SPR)", value: "255.7M", sub: "Dec 25 · down 3.7M on the week, an eighth straight weekly withdrawal · down 159.7M from 415.4M before the war · below the May 1982 level of 261.0M (EIA)" },
  { label: "US distillate stocks", value: "119.4M", sub: "Diesel and heating oil · Dec 25 · up 4.4M in a week, an eighth straight weekly increase · 3% below year-ago stocks of 123.7M" },
];

// ---------- SPR, million bbl — EIA weekly ending stocks (verified) ----------
export const sprWeekly: { date: string; level: number }[] = [
  { date: "2026-01-02", level: 413.464 },
  { date: "2026-01-09", level: 413.678 },
  { date: "2026-01-16", level: 414.484 },
  { date: "2026-01-23", level: 414.999 },
  { date: "2026-01-30", level: 415.213 },
  { date: "2026-02-06", level: 415.212 },
  { date: "2026-02-13", level: 415.441 },
  { date: "2026-02-20", level: 415.441 },
  { date: "2026-02-27", level: 415.441 },
  { date: "2026-03-06", level: 415.442 },
  { date: "2026-03-13", level: 415.442 },
  { date: "2026-03-20", level: 415.442 },
  { date: "2026-03-27", level: 415.064 },
  { date: "2026-04-03", level: 413.325 },
  { date: "2026-04-10", level: 409.181 },
  { date: "2026-04-17", level: 405.045 },
  { date: "2026-04-24", level: 397.924 },
  { date: "2026-05-01", level: 392.7 },
  { date: "2026-05-08", level: 384.095 },
  { date: "2026-05-15", level: 374.175 },
  { date: "2026-05-22", level: 365.112 },
  { date: "2026-05-29", level: 357.119 },
  { date: "2026-06-05", level: 349.192 },
  { date: "2026-06-12", level: 340.251 },
  { date: "2026-06-19", level: 331.191 },
  { date: "2026-06-26", level: 325.655 },
  { date: "2026-07-03", level: 319.489 },
  { date: "2026-07-10", level: 316.504 },
  { date: "2026-07-17", level: 311.447 },
  { date: "2026-07-24", level: 307.65 },
  { date: "2026-07-31", level: 304.809 },
  { date: "2026-08-07", level: 298.694 },
  { date: "2026-08-14", level: 293.426 },
  { date: "2026-08-21", level: 289.726 },
  { date: "2026-08-28", level: 286.604 },
  { date: "2026-09-04", level: 285.360 },
  { date: "2026-09-11", level: 284.957 },
  { date: "2026-09-18", level: 284.552 },
  { date: "2026-09-25", level: 283.767 },
  { date: "2026-10-02", level: 282.983 },
  { date: "2026-10-09", level: 282.983 },
  { date: "2026-10-16", level: 282.683 },
  { date: "2026-10-23", level: 282.583 },
  { date: "2026-10-30", level: 282.184 }, // WPSR w/e 2026-10-30 (released Nov 4, 2026)
  { date: "2026-11-06", level: 279.535 }, // WPSR w/e 2026-11-06 (released after the Nov 12 morning check; per Reuters, the lowest since Oct 1982)
  { date: "2026-11-13", level: 276.361 }, // WPSR w/e 2026-11-13 (released Nov 18, 10:30 a.m. ET) — down 3.174M, the largest weekly withdrawal since the week ending Aug 21 (3.700M; Aug 28 was 3.122M, smaller)
  { date: "2026-11-20", level: 273.465 }, // WPSR w/e 2026-11-20 (released Nov 25, 10:30 a.m. ET) — down 2.896M, third straight weekly withdrawal above 2.5M; reported pace 0.414M b/d, below the $90–100 band pace of 0.45M b/d
  { date: "2026-11-27", level: 270.458 },
  { date: "2026-12-04", level: 267.072 }, // WPSR w/e 2026-12-04 (released Dec 9, 10:30 a.m. ET; EIA API + summary.txt — the wpsr CSV 403s) — down 3.386M, fifth straight weekly withdrawal; reported pace 0.484M b/d, back above the $90–100 band pace of 0.45M b/d; lowest level since 1982 (summary.txt); below every month-end level after Jul 1982 (Aug 1982 ended at 273.6M, EIA monthly)
  { date: "2026-12-11", level: 263.108 }, // WPSR w/e 2026-12-11 (released Dec 16, 10:30 a.m. ET; exact WCSSTUS1 263108 kbbl confirmed Dec 23 via an unfiltered wstk API query — facet queries still 500, but unfiltered + date-range works) — down 3.964M on the week (EIA rounds to 4.0M), sixth straight weekly withdrawal; reported pace ~0.57M b/d; below every month-end level after May 1982 (Jun 1982 ended at 264.1M, May 1982 at 261.0M, EIA monthly MCSSTUS1)
  { date: "2026-12-18", level: 259.4 }, // WPSR w/e 2026-12-18 (released Dec 23, 10:30 a.m. ET; EIA overview.pdf Table 1 — the wstk API 500s on facet queries and the legacy CSVs are retired, so overview.pdf is the source) — down 3.7M on the week, seventh straight weekly withdrawal; EIA-reported pace 0.523M b/d (Table 1 SPR Stock Change −523; 3.7M/7 from the rounded levels gives ~0.53); lowest of the drawdown and below the May 1982 level (261.0M, EIA monthly MCSSTUS1); exact WCSSTUS1 value pending API recovery. overview.pdf rounds to 0.1M
  { date: "2026-12-25", level: 255.7 }, // WPSR w/e 2026-12-25 (released Dec 30, 10:30 a.m. ET; EIA overview.pdf Table 1 — table1.csv AND the wstk API both 403 now, so overview.pdf is the manual fallback) — down 3.7M on the week, an eighth straight weekly withdrawal; EIA-reported pace 0.529M b/d (Table 1 SPR Stock Change −529); lowest of the drawdown and below the May 1982 level (261.0M, EIA monthly MCSSTUS1). overview.pdf rounds to 0.1M
];
// US commercial crude inventories, EXCLUDING the SPR (EIA WPSR, week ending Friday),
// million barrels. Source: EIA API series WCESTUS1 ("U.S. Ending Stocks excluding SPR of
// Crude Oil (Thousand Barrels)") — the API labels units "MBBL" but the values are THOUSANDS
// of barrels (verified: w/e Sep 11 = 423,429 → 423.429M, matches WPSR Table 1). Related:
// WCRSTUS1 = total INCLUDING SPR; WCSSTUS1 = the SPR itself.
export const commercialCrude2026: { date: string; value: number }[] = [
  { date: "2026-01-02", value: 419.056 }, { date: "2026-01-09", value: 422.447 },
  { date: "2026-01-16", value: 426.049 }, { date: "2026-01-23", value: 423.754 },
  { date: "2026-01-30", value: 420.299 }, { date: "2026-02-06", value: 428.829 },
  { date: "2026-02-13", value: 419.815 }, { date: "2026-02-20", value: 435.804 },
  { date: "2026-02-27", value: 439.279 }, { date: "2026-03-06", value: 443.103 },
  { date: "2026-03-13", value: 449.259 }, { date: "2026-03-20", value: 456.185 },
  { date: "2026-03-27", value: 461.636 }, { date: "2026-04-03", value: 464.717 },
  { date: "2026-04-10", value: 463.804 }, { date: "2026-04-17", value: 465.729 },
  { date: "2026-04-24", value: 459.495 }, { date: "2026-05-01", value: 457.182 },
  { date: "2026-05-08", value: 452.876 }, { date: "2026-05-15", value: 445.013 },
  { date: "2026-05-22", value: 441.686 }, { date: "2026-05-29", value: 433.712 },
  { date: "2026-06-05", value: 426.485 }, { date: "2026-06-12", value: 418.222 },
  { date: "2026-06-19", value: 412.134 }, { date: "2026-06-26", value: 408.359 },
  { date: "2026-07-03", value: 411.357 }, { date: "2026-07-10", value: 409.665 },
  { date: "2026-07-17", value: 411.675 }, { date: "2026-07-24", value: 404.508 },
  { date: "2026-07-31", value: 406.987 }, { date: "2026-08-07", value: 424.410 },
  { date: "2026-08-14", value: 428.815 }, { date: "2026-08-21", value: 428.910 },
  { date: "2026-08-28", value: 424.460 }, { date: "2026-09-04", value: 424.069 },
  { date: "2026-09-11", value: 423.429 }, { date: "2026-09-18", value: 426.398 },
  { date: "2026-09-25", value: 427.320 },
  { date: "2026-10-02", value: 424.134 },
  { date: "2026-10-09", value: 415.577 },
  { date: "2026-10-16", value: 412.517 },
  { date: "2026-10-23", value: 410.625 },
  { date: "2026-10-30", value: 409.76 },
  { date: "2026-11-06", value: 414.417 },
  { date: "2026-11-13", value: 417.797 },
  { date: "2026-11-20", value: 418.906 }, // WPSR w/e 2026-11-20 — third straight weekly build (+1.110M; builds shrinking: +4.7, +3.4, +1.1)
  { date: "2026-11-27", value: 422.194 },
  { date: "2026-12-04", value: 424.555 }, // WPSR w/e 2026-12-04 (released Dec 9, 10:30 a.m. ET; EIA API) — up 2.361M, fifth straight weekly build; 1.0% below its 5-yr weekly average (EIA) — the API's first value after release morning (it lagged at the w/e Nov 27 pull)
  { date: "2026-12-11", value: 422.481 }, // WPSR w/e 2026-12-11 (released Dec 16, 10:30 a.m. ET; EIA psw00.xlsx WCESTUS1 = 422,481 kbbl — overview.pdf rounds to 422.5; the wstk API still lagged) — down 2.074M, ending a five-week build streak; 1% below its 5-yr weekly average (EIA summary)
  { date: "2026-12-18", value: 423.3 }, // WPSR w/e 2026-12-18 (released Dec 23, 10:30 a.m. ET; EIA overview.pdf Table 1 / table0.pdf — both round to 423.3; the wstk API 500s) — up 0.8M, a one-week build after the w/e Dec 11 draw; 0.4% below year-ago (424.8, w/e 2025-12-19). Exact WCESTUS1 value pending API recovery; overview.pdf rounds to 0.1M
  { date: "2026-12-25", value: 428.3 }, // WPSR w/e 2026-12-25 (released Dec 30, 10:30 a.m. ET; EIA overview.pdf Table 1 / table0.pdf — both round to 428.3; the wstk API 403s) — up 5.0M, a second straight weekly build; 1.3% above year-ago (422.9, w/e 2025-12-26). overview.pdf rounds to 0.1M
];
// Same weeks in 2025 (each 2026 week matched to its nearest 2025 week-ending date).
export const commercialCrude2025: { date: string; value: number }[] = [
  { date: "2025-01-03", value: 414.642 }, { date: "2025-01-10", value: 412.680 },
  { date: "2025-01-17", value: 411.663 }, { date: "2025-01-24", value: 415.126 },
  { date: "2025-01-31", value: 423.790 }, { date: "2025-02-07", value: 427.860 },
  { date: "2025-02-14", value: 432.493 }, { date: "2025-02-21", value: 430.161 },
  { date: "2025-02-28", value: 433.775 }, { date: "2025-03-07", value: 435.223 },
  { date: "2025-03-14", value: 436.968 }, { date: "2025-03-21", value: 433.627 },
  { date: "2025-03-28", value: 439.792 }, { date: "2025-04-04", value: 442.345 },
  { date: "2025-04-11", value: 442.860 }, { date: "2025-04-18", value: 443.104 },
  { date: "2025-04-25", value: 440.408 }, { date: "2025-05-02", value: 438.376 },
  { date: "2025-05-09", value: 441.830 }, { date: "2025-05-16", value: 443.158 },
  { date: "2025-05-23", value: 440.363 }, { date: "2025-05-30", value: 436.059 },
  { date: "2025-06-06", value: 432.415 }, { date: "2025-06-13", value: 420.942 },
  { date: "2025-06-20", value: 415.106 }, { date: "2025-06-27", value: 418.951 },
  { date: "2025-07-04", value: 426.021 }, { date: "2025-07-11", value: 422.162 },
  { date: "2025-07-18", value: 418.993 }, { date: "2025-07-25", value: 426.691 },
  { date: "2025-08-01", value: 423.662 }, { date: "2025-08-08", value: 426.698 },
  { date: "2025-08-15", value: 420.684 }, { date: "2025-08-22", value: 418.292 },
  { date: "2025-08-29", value: 420.707 }, { date: "2025-09-05", value: 424.646 },
  { date: "2025-09-12", value: 415.361 }, { date: "2025-09-19", value: 414.754 },
  { date: "2025-09-26", value: 416.546 }, { date: "2025-10-03", value: 420.261 },
  { date: "2025-10-10", value: 423.785 },
  { date: "2025-10-17", value: 422.824 }, // WPSR table1 w/e 2025-10-17: total crude 831.388 − SPR 408.564
  { date: "2025-10-24", value: 416.0 }, // WPSR archive table1.pdf w/e 2025-10-24: total crude 825.1 − SPR 409.1
  { date: "2025-10-31", value: 421.168 }, // WPSR w/e 2026-10-30, 10/31/25 column
  // Nov-Dec 2025 added Dec 16, 2026 from the EIA API (WCESTUS1). These weeks
  // were always available; the series had simply not been extended past Oct 31.
  { date: "2025-11-07", value: 427.581 }, // matches w/e 2026-11-06
  { date: "2025-11-14", value: 424.155 }, // matches w/e 2026-11-13
  { date: "2025-11-21", value: 426.929 }, // matches w/e 2026-11-20
  { date: "2025-11-28", value: 427.503 }, // matches w/e 2026-11-27
  { date: "2025-12-05", value: 425.691 }, // matches w/e 2026-12-04
  { date: "2025-12-12", value: 424.417 }, // matches w/e 2026-12-11
  { date: "2025-12-19", value: 424.822 }, // WCESTUS1 w/e 2025-12-19 (exact, unfiltered wstk API, Dec 23) — matches the 2026 line through Dec 18; overview.pdf year-ago column rounds to 424.8
];
export const sprFloors = [
  { level: 300, name: "Cavern damage risk: about 300M barrels (first report below: week ending Aug 7)" },
  { level: 250, name: "GEF operating minimum: 250M barrels" },
  { level: 180, name: "Operating limit: 180M barrels" },
  { level: 70, name: "DOE stated safe minimum: 70M barrels" },
];
// ---------- Branch weights: the three tracks ----------
// Oct 21, 2026: the per-track `path` sentences (Brent ranges and storage
// directions) were removed from the public page with the scenario withdrawal —
// the odds now describe the shipping corridor only. The full issued scenario
// definitions, including those price/storage implications, remain archived in
// the research logs (Sep 19 / Oct 15 vintages) and on the model page.
export const branchTracks = [
  {
    name: "Corridor holds",
    bar: "bg-calm",
    border: "border-l-calm",
    weight: "10%",
    what: "Tankers can pass through Hormuz under an Iran–Oman agreement or with US escorts. Traffic gradually returns to normal over one to two quarters.",
  },
  {
    name: "Standoff",
    bar: "bg-crude",
    border: "border-l-crude",
    weight: "50%",
    what: "Fighting continues at the current level. Tanker attacks and shipping restrictions continue, some Iranian facilities remain out of service, and the repaired Saudi bypass operates at a reduced rate. The strait stays partly open.",
  },
  {
    name: "Corridor lapses",
    bar: "bg-alarm",
    border: "border-l-alarm",
    weight: "40%",
    what: "The shipping route closes for a prolonged period or the fighting gets worse. More tankers are lost, shipping restrictions remain, and the bypass, Abqaiq, and Jazan stay out of service for months.",
  },
];

// ---------- Branch weights history ----------
export const branchWeights = [
  { date: "Jun 30", holds: 65, standoff: 35, lapse: 0, note: "Our first estimate: about a 65% chance that the conflict would ease." },
  { date: "Sep 2", holds: 35, standoff: 60, lapse: 5, note: "Vessel tracking showed 7% of normal crossings through Hormuz and did not support reports that 8.6M barrels a day were passing through." },
  { date: "Sep 7", holds: 15, standoff: 55, lapse: 30, note: "An area was closed to shipping, and a base in a third country was hit for the first time." },
  { date: "Sep 9", holds: 10, standoff: 50, lapse: 40, note: "Tanker losses reached 10 per week, Brent passed $100, and Jazan was affected." },
  { date: "Sep 11", holds: 10, standoff: 40, lapse: 50, note: "The Saudi bypass pipeline was suspended, and the Houthis held the entire Red Sea coast. An official pipeline restart would return the odds to 10/50/40." },
  { date: "Sep 16", holds: 10, standoff: 35, lapse: 55, note: "Oil loadings at Yanbu, the pipeline's export port, stopped while the pipeline remained shut. Oil could no longer leave through the Saudi bypass. In Libya, guards shut the Hamada–Zawiya pipeline, halting two oil fields." },
  { date: "Sep 22", holds: 10, standoff: 40, lapse: 50, note: "Reuters reported that the bypass pipeline had restarted at a reduced rate, with the first cargo at Yanbu scheduled to load on Sep 22. We moved the odds back toward standoff on that report." },
  { date: "Sep 29", holds: 10, standoff: 50, lapse: 40, note: "The repaired Saudi bypass pipeline is carrying about 3.5M barrels a day, close to the 4M it carried before the drone strikes, and tanker loadings at Yanbu have resumed (Wall Street Journal, Sep 28). We moved the odds toward standoff based on that report, making an exception to our rule requiring official confirmation or an assessment that repairs would take only days." },
];

// ---------- Research log (local-only files) ----------
// ---------- The flip: surplus → reserve drawdown (reported months only) ----------
// World oil balance, mb/d — production minus consumption. Source: EIA STEO Table 3a
// (STEO_m.xlsx, Dec 8 2026 release, modeling completed Dec 3; "Total crude oil and other liquids inventory net
// withdrawals, world total"; positive there = drawdown). Jan–Nov 2026 are ACTUALS in
// that release; Dec 2026 onward is EIA forecast and deliberately NOT shown (the
// forecasted 2027 return to surplus is not credible while the strait is contested).
// Positive here = surplus (build); negative = net withdrawal (running on reserves).
// Raw STEO values (drawdown +), Dec 8 edition: Jan −3.91, Feb −4.53, Mar +5.44, Apr
// +3.90, May +4.45, Jun +2.39, Jul −0.18, Aug +1.77, Sep +0.85, Oct −2.80, Nov −0.71.
// Mid-month x positions. The Dec 8 edition re-revised every 2026 month (Oct's build
// deepened from 1.69 to 2.80; Jul flipped from a ~flat draw to a 0.18 build; the
// Aug/Sep draws were cut to 1.77/0.85). Oct and Nov are back-to-back build months —
// the first run of two since Jan–Feb.
// Context: the physical loss peaked at 11.2M b/d of Gulf shut-in in May (EIA); demand
// destruction (−1.6 in the Aug 12 OMR; −2.5 in the Sep 11 edition) and non-Gulf supply
// absorbed most of it, so the world balance never went deeper than ~5.4 (Dec 8
// edition). IEA counts ≈1.3B bbl lost in total since Feb (Aug edition figure; the Sep
// edition's total is not in the public copy).
export const worldBalance = [
  { date: "2026-01-15", value: 3.9 },
  { date: "2026-02-15", value: 4.5 },
  { date: "2026-03-15", value: -5.4 },
  { date: "2026-04-15", value: -3.9 },
  { date: "2026-05-15", value: -4.4 },
  { date: "2026-06-15", value: -2.4 },
  { date: "2026-07-15", value: 0.2 },
  { date: "2026-08-15", value: -1.8 },
  { date: "2026-09-15", value: -0.8 },
  { date: "2026-10-15", value: 2.8 },
  { date: "2026-11-15", value: 0.7 },
];

// ---------- Demand destruction: world petroleum consumption (mb/d, monthly) ----------
// EIA STEO Dec 8, 2026 workbook (modeling completed Dec 3), Table 3e "World Petroleum and Other Liquid Fuels
// Consumption" (row patc_world). Jan–Nov 2026 are ACTUALS in that release — same
// convention as the world-balance chart; Dec 2026 onward is EIA forecast and
// deliberately not shown. World/regional consumption is EIA-estimated (apparent
// consumption, incl. refinery fuel & bunkering) — sourced estimates, not interpolation.
// Story: the destruction is BROAD, not Chinese. China is only −1.0 of the −4.3 Jul gap
// (Dec 8 edition) because it is holding consumption up by halting imports and drawing commercial
// stockpiles (Q2 imports −32% QoQ, EIA TIE; Jan–Jul −13.2% YoY, China customs; official
// 1.2–1.4B bbl reserve untouched — research/2026-08-30.md). China's buffer is the next
// breaking point (Q1–Q2 2027), not a source of the destruction. The Middle East itself
// is down −1.1 (Asia & Oceania as a whole, −2.4, is the largest regional decline;
// Dec 8 edition). Both 2026 and 2025 are re-revised each edition — the Nov 10 values
// are superseded by the Dec 8 series below.
export const worldConsumption2026: { date: string; value: number }[] = [
  { date: "2026-01-15", value: 102.28 },
  { date: "2026-02-15", value: 104.38 },
  { date: "2026-03-15", value: 102.03 },
  { date: "2026-04-15", value: 99.58 },
  { date: "2026-05-15", value: 99.07 },
  { date: "2026-06-15", value: 101.81 },
  { date: "2026-07-15", value: 101.72 },
  { date: "2026-08-15", value: 102.93 },
  { date: "2026-09-15", value: 104.44 },
  { date: "2026-10-15", value: 102.88 },
  { date: "2026-11-15", value: 103.76 },
];
export const worldConsumption2025: { date: string; value: number }[] = [
  { date: "2025-01-15", value: 102.2 },
  { date: "2025-02-15", value: 104.43 },
  { date: "2025-03-15", value: 103.12 },
  { date: "2025-04-15", value: 104.48 },
  { date: "2025-05-15", value: 104.2 },
  { date: "2025-06-15", value: 106.23 },
  { date: "2025-07-15", value: 106.05 },
  { date: "2025-08-15", value: 104.9 },
  { date: "2025-09-15", value: 106.29 },
  { date: "2025-10-15", value: 104.82 },
  { date: "2025-11-15", value: 104.53 },
];
// Same table (Dec 8 edition), July column: where the −4.3 mb/d sits (Jul 2026 vs Jul 2025, mb/d).
export const demandDecline = [
  { region: "World", from: 106.05, to: 101.72 },
  { region: "Middle East", from: 9.93, to: 8.82 },
  { region: "Asia & Oceania", from: 38.63, to: 36.19 },
  { region: "China", sub: "part of Asia & Oceania; using stockpiles to support consumption", from: 17.04, to: 16.0 },
  { region: "Europe", from: 14.77, to: 14.5 },
  { region: "United States", from: 21.19, to: 20.61 },
];

// ---------- Refining: US refinery utilization (weekly, % of operable capacity) ----------
// EIA Weekly Petroleum Status Report, series WPULEUS3 — "U.S. Percent Utilization of
// Refinery Operable Capacity". api.eia.gov/v2/petroleum/pnp/wiup, fetched 2026-09-10,
// extended 2026-11-18 (w/e Nov 6 and Nov 13; the Nov 6 value was missed in the Nov 12
// pass while the API lagged — the site series had ended Oct 30).
// Sourced values, never interpolated. EIA's definition: "Percent Utilization is
// calculated as gross inputs divided by the latest reported monthly operable capacity."
// 2026 Jan–Nov: avg 93.6%; above 95% every week from Jun 5 through Sep 11, then seven
// straight sub-95% weeks (Sep 18–Oct 30: 94.0, 92.5, 92.7, 93.5, 93.4, 92.8, 94.5), back
// above at 95.2 (Nov 6), 95.7 (Nov 13) and 97.5 (Nov 20); Jan–Nov peak 98.0 (wk of Aug 28).
// 2026 Dec: 97.7 (Dec 4), 96.9 (Dec 11, backfilled from the w/e Dec 18 report's "last week"
// column) and 98.2 (Dec 18) — the year's peak; seventh straight week above 95%.
// 2025 Jan–Nov: avg 90.4%, deeper winter maintenance dip (83.5, Jan 24).
// (For provenance, the mb/d view from STEO 4a CORIPUS, Jan–Aug: 2026 16.33 15.91 16.40
// 16.14 16.79 17.20 17.16 17.31 · 2025 15.74 15.36 15.83 16.09 16.72 17.10 17.00 16.94.)
export interface UtilPt { date: string; value: number }
export const usRefineryUtil2026: UtilPt[] = [
  { date: "2026-01-02", value: 94.7 }, { date: "2026-01-09", value: 95.3 },
  { date: "2026-01-16", value: 93.3 }, { date: "2026-01-23", value: 90.9 },
  { date: "2026-01-30", value: 90.5 }, { date: "2026-02-06", value: 89.4 },
  { date: "2026-02-13", value: 91.0 }, { date: "2026-02-20", value: 88.6 },
  { date: "2026-02-27", value: 89.2 }, { date: "2026-03-06", value: 90.8 },
  { date: "2026-03-13", value: 91.4 }, { date: "2026-03-20", value: 92.9 },
  { date: "2026-03-27", value: 92.1 }, { date: "2026-04-03", value: 92.0 },
  { date: "2026-04-10", value: 89.6 }, { date: "2026-04-17", value: 89.1 },
  { date: "2026-04-24", value: 89.6 }, { date: "2026-05-01", value: 90.1 },
  { date: "2026-05-08", value: 91.7 }, { date: "2026-05-15", value: 91.6 },
  { date: "2026-05-22", value: 94.5 }, { date: "2026-05-29", value: 94.7 },
  { date: "2026-06-05", value: 95.3 }, { date: "2026-06-12", value: 96.7 },
  { date: "2026-06-19", value: 96.1 }, { date: "2026-06-26", value: 96.6 },
  { date: "2026-07-03", value: 95.8 }, { date: "2026-07-10", value: 96.2 },
  { date: "2026-07-17", value: 96.1 }, { date: "2026-07-24", value: 97.2 },
  { date: "2026-07-31", value: 96.5 }, { date: "2026-08-07", value: 96.2 },
  { date: "2026-08-14", value: 97.2 }, { date: "2026-08-21", value: 97.4 },
  { date: "2026-08-28", value: 98.0 }, { date: "2026-09-04", value: 97.8 },
  { date: "2026-09-11", value: 96.8 }, { date: "2026-09-18", value: 94.0 },
  { date: "2026-09-25", value: 92.5 }, { date: "2026-10-02", value: 92.7 },
  { date: "2026-10-09", value: 93.5 }, { date: "2026-10-16", value: 93.4 },
  { date: "2026-10-23", value: 92.8 },
  { date: "2026-10-30", value: 94.5 }, // WPSR table2 w/e 2026-10-30 (API lags a week)
  { date: "2026-11-06", value: 95.2 },  // WPULEUS3 w/e 2026-11-06 (added Nov 18 — missed in the Nov 12 pass while the API lagged)
  { date: "2026-11-13", value: 95.7 },  // WPULEUS3 w/e 2026-11-13 — second straight week above 95%
  { date: "2026-11-20", value: 97.5 },  // WPSR table2 w/e 2026-11-20 (API WPULEUS3 lags a week on release morning) — third straight week above 95%, +1.9 pt w/w, +5.2 pt YoY (92.3)
  { date: "2026-11-27", value: 97.8 },  // WPSR table2 w/e 2026-11-27 (released Dec 2, 10:30 a.m. ET) — fourth straight week above 95%, +0.2 pt w/w per EIA (97.5 → 97.8 rounded), +3.7 pt YoY (94.1); crude runs 17.4M b/d, +58k b/d w/w
  { date: "2026-12-04", value: 97.7 },  // WPSR table2 w/e 2026-12-04 (released Dec 9, 10:30 a.m. ET; EIA summary.txt — the wpsr CSV 403s) — fifth straight week above 95%, −0.1 pt w/w (97.83 → 97.68 rounded), +3.2 pt YoY (94.5); crude runs 17.4M b/d (flat w/w)
  { date: "2026-12-11", value: 96.9 },  // WPSR overview.pdf table2 w/e 2026-12-11 ("last week" column; the w/e Dec 11 report 403'd) — sixth straight week above 95%, −0.8 pt w/w (97.7 → 96.9); backfilled
  { date: "2026-12-18", value: 98.2 },  // WPSR overview.pdf table2 w/e 2026-12-18 (released Dec 23, 10:30 a.m. ET) — seventh straight week above 95%, +1.3 pt w/w, +3.6 pt YoY (94.6); crude runs 17.5M b/d (17,483), +313k b/d w/w
  { date: "2026-12-25", value: 97.3 },  // WPSR overview.pdf table2 w/e 2026-12-25 (released Dec 30, 10:30 a.m. ET) — eighth straight week above 95%, −0.9 pt w/w (98.2 → 97.3), +2.6 pt YoY (94.7); crude runs 17.3M b/d (17,258), −225k b/d w/w
];
export const usRefineryUtil2025: UtilPt[] = [
  { date: "2025-01-03", value: 93.3 }, { date: "2025-01-10", value: 91.7 },
  { date: "2025-01-17", value: 85.9 }, { date: "2025-01-24", value: 83.5 },
  { date: "2025-01-31", value: 84.5 }, { date: "2025-02-07", value: 85.0 },
  { date: "2025-02-14", value: 84.9 }, { date: "2025-02-21", value: 86.5 },
  { date: "2025-02-28", value: 85.9 }, { date: "2025-03-07", value: 86.5 },
  { date: "2025-03-14", value: 86.9 }, { date: "2025-03-21", value: 87.0 },
  { date: "2025-03-28", value: 86.0 }, { date: "2025-04-04", value: 86.7 },
  { date: "2025-04-11", value: 86.3 }, { date: "2025-04-18", value: 88.1 },
  { date: "2025-04-25", value: 88.6 }, { date: "2025-05-02", value: 89.0 },
  { date: "2025-05-09", value: 90.2 }, { date: "2025-05-16", value: 90.7 },
  { date: "2025-05-23", value: 90.2 }, { date: "2025-05-30", value: 93.4 },
  { date: "2025-06-06", value: 94.3 }, { date: "2025-06-13", value: 93.2 },
  { date: "2025-06-20", value: 94.7 }, { date: "2025-06-27", value: 94.9 },
  { date: "2025-07-04", value: 94.7 }, { date: "2025-07-11", value: 93.9 },
  { date: "2025-07-18", value: 95.5 }, { date: "2025-07-25", value: 95.4 },
  { date: "2025-08-01", value: 96.9 }, { date: "2025-08-08", value: 96.4 },
  { date: "2025-08-15", value: 96.6 }, { date: "2025-08-22", value: 94.6 },
  { date: "2025-08-29", value: 94.3 }, { date: "2025-09-05", value: 94.9 },
  { date: "2025-09-12", value: 93.3 }, { date: "2025-09-19", value: 93.0 },
  { date: "2025-09-26", value: 91.4 }, { date: "2025-10-03", value: 92.4 },
  { date: "2025-10-10", value: 85.7 }, { date: "2025-10-17", value: 88.6 },
  { date: "2025-10-24", value: 86.6 },
  { date: "2025-10-31", value: 86.0 }, // WPSR w/e 2026-10-30, 10/31/25 column
  { date: "2025-11-07", value: 89.4 }, // WPULEUS3 w/e 2025-11-07 (added Nov 18, to match the 2026 line through Nov)
  { date: "2025-11-14", value: 90.0 }, // WPULEUS3 w/e 2025-11-14
  { date: "2025-11-21", value: 92.3 }, // WPSR w/e 2026-11-20 year-ago column (11/21/25), recorded Nov 20 pass
  { date: "2025-11-28", value: 94.1 }, // WPSR table2 w/e 2026-11-27 year-ago column (11/28/25), released Dec 2
  { date: "2025-12-05", value: 94.5 }, // WPULEUS2 API w/e 2025-12-05 (year-ago of the Dec 4, 2026 week)
  { date: "2025-12-12", value: 94.8 }, // WPULEUS3 w/e 2025-12-12 (EIA API /v2/petroleum/pnp/wiup — the wstk endpoint does not carry utilization; added Dec 23 to close the gap)
  { date: "2025-12-19", value: 94.6 }, // WPULEUS3 w/e 2025-12-19 (API; matches the w/e Dec 18, 2026 report's year-ago column) — matches the 2026 line through Dec 18
];

// Global refining anchors — IEA Oil Market Report (runs: Sep 11 edition; 2026 forecast:
// Oct 14 edition, "Global runs will drop by 2.3 mb/d, to 81.7 mb/d, this year" — the Sep 11
// edition had −2.6; Q3 cut: Aug 12). The Sep monthly runs figure is not on the public
// overview page, so the Aug runs anchor stands until an edition publishes it.
export const globalRefining = [
  { name: "Global refining, November", value: "83 mb/d", delta: "up 1.4 mb/d from October as seasonal maintenance ended (OMR, Dec 11)" },
  { name: "Global refining, Q4 2026", value: "82.9 mb/d", delta: "IEA forecast — 1.6 mb/d below a year earlier, as Ukrainian strikes cut Russian refining to a multi-decade low (OMR, Dec 11)" },
  { name: "World supply, November", value: "103.1 mb/d", delta: "down 2.3 mb/d from October — Gulf exports fell to 17.8 mb/d (28% below pre-war) and Russian crude fell 760 kb/d (OMR, Dec 11)" },
];

// ---------- Upcoming watch list ----------
export type WatchItem = { item: string; why: string };
// Grouped by timing: "Any day" = unscheduled triggers, the rest scheduled events.
// Details (PortWatch counts, prediction-market ranges, yield levels) live in the logs.
export const watchGroups: { when: string; items: WatchItem[] }[] = [
  {
    when: "Any day",
    items: [
      { item: "Attacks have spread across the Gulf and beyond. Since Dec 20, UK Maritime Trade Operations (UKMTO) has reported strikes on tankers off Iraq and Oman and at Saudi Arabia’s Jazan oil terminal. It has also reported strikes on a bulk carrier and a tanker in the Strait of Hormuz, and on an LNG tanker and a cargo ship off Khor Fakkan, UAE, on Dec 22. Iran’s Revolutionary Guards say two tankers hit mines, but they named no ship and UKMTO has reported no mine strike. The tanker Lilac has been on fire off Djibouti since Dec 16, with four crew missing, according to UKMTO (Djibouti said seven).", why: "Watch whether the attacks keep spreading, whether the missing crew are found, and whether the mine claims are confirmed." },
      { item: "The Houthis keep attacking Saudi Arabia, and on Dec 19 declared all Saudi Red Sea ports targets. The Saudi-led coalition said a Houthi drone hit the Khazeen gas company in Jeddah on Dec 20. The coalition also blamed the Houthis for a projectile that hit a pier at Jazan port, killing a Filipino worker. Saudi Arabia has not confirmed the group’s other claims.", why: "Watch whether the attacks disrupt flows, and whether Saudi Arabia responds." },
      { item: "Trump and Israel's prime minister, Gadi Eisenkot, met at Mar-a-Lago on Dec 22, their first meeting since Eisenkot took office Dec 10. Afterward Trump said there was “no immediate plan” for new military action against Iran: “We're not looking for anything immediate.” He said a decision could follow if Iran did not “virtually surrender” (IBTimes, Bloomberg). Eisenkot said they agreed to set up a joint strategic working group on Iran and to work together against its unconventional weapons, including chemical arms (Times of Israel, Axios). Hours before the meeting, Trump wrote that he was “very close to closing out Iran” (HNGN).", why: "Watch whether the pause holds. Iran's Revolutionary Guards have promised a “decisive and harsh response” to the Dec 21 US strike in Iraq, and attacks on shipping continue." },
      { item: "Iran has threatened to strike US warships enforcing the naval blockade of its ports. On Dec 14, Supreme National Security Council secretary Mohsen Rezaei said Iran would strike US warships that come too close to Iranian vessels; on Dec 16 an army general said Iran may strike them “in the near future.” No attack on a US warship has been reported.", why: "Watch whether Iran acts on the threat. An attack on a US warship would be a major escalation." },
    ],
  },
  {
    when: "Dec 30",
    items: [
      { item: "The EIA's Dec 30 report (week ending Dec 25) put the Strategic Petroleum Reserve (SPR) at 255.7M barrels, down 3.7M in an eighth straight weekly withdrawal. That's the lowest level since the withdrawals began, and it's below the May 1982 level. Commercial crude rose 5.0M to 428.3M, and distillate (diesel and heating oil) rose 4.4M to 119.4M.", why: "Watch whether the SPR keeps falling by about 530,000 barrels a day." },
    ],
  },
  {
    when: "Dec 31",
    items: [
      { item: "CIA Director John Ratcliffe said Dec 5 that by the end of December, “the last drops of Iranian oil that were outside the blockade will be gone,” leaving Iran with no oil income for the first time in 47 years (NBC).", why: "Watch whether Iran’s exports actually stop by year-end." },
    ],
  },
];

// ---------- Breaking-points cascade (§11, compressed twice) ----------
export const cascade = [
  { date: "Each weekly EIA report (latest: Dec 30, 10:30 a.m. ET)", region: "US distillate", trigger: "US stocks of distillate (diesel and heating oil) rose 4.4M barrels to 119.4M in the week ending Dec 25. They've risen for eight straight weeks but are 3% below year-ago stocks of 123.7M. East Coast (PADD 1) distillate stocks rose 1.8M to 29.3M, still below the year-ago 31.1M. At the four-week average supply rate of 3.6M b/d, national stocks equal about 33 days of use. That's a comparison, not a countdown to empty tanks." },
  { date: "Jan 31, 2027", region: "Russia", trigger: "Russia extended the producer diesel export ban through Jan 31, with exceptions for global supplies (TASS, Oct 31). US authorization doesn't remove Russian restrictions. The IEA's October report says limited refinery capacity makes the easing unlikely to materially increase global diesel supplies." },
  { date: "Q2 2027", region: "Europe's oil hubs", trigger: "Diesel and heating oil stocks at the Amsterdam-Rotterdam-Antwerp hub are about 13.4M barrels, up from the May low (Insights Global, Nov 16). Reuters expects the global diesel market to slip into a deficit in Q2 2027 as refinery maintenance cuts output (Nov 27)." },
  { date: "Mar 31, 2027", region: "Air travel", trigger: "Russia's jet-fuel export ban, in force since Jun 1, has been extended by government decree from Dec 1 through Mar 31, 2027 (TASS, Nov 27). The government will also consider in December whether to extend the gasoline export ban beyond Jan 31." },
];

// ---------- Russia front (verified anchors only — report §7B + research logs) ----------
// Refining capacity, % of pre-strike baseline. Strikes began Aug 2025 (2025–26 Russian
// fuel crisis). No interpolation between anchors — the line connects verified points.
export const russiaCapacityAnchors = [
  { date: "2024-09-01", pct: 100, label: "before the strikes" },
  { date: "2025-08-01", pct: 100, label: "strikes begin (Aug 2025)" },
  { date: "2026-04-15", pct: 75, label: "~25% of capacity lost (mid-April)" },
  { date: "2026-08-29", pct: 70, label: ">30% of actual capacity offline (Moscow Times, Aug 29)" },
  { date: "2026-10-04", pct: 49, label: "51% of capacity disabled (Ukraine's Defense Ministry, Oct 4 — Khmara; up from >45% Sep 21; not independently verifiable)" },
  { date: "2026-11-15", pct: 45, label: "More than 55% of refining capacity 'neutralized' (Zelensky, Nov 15 address — Kyiv Independent; Ukraine's claim, not independently verifiable)" },
  { date: "2026-12-08", pct: 50, label: "Nearly half of 930,000 tonnes a day of refining capacity idle since November (Reuters, Dec 8), leaving ~50% of baseline" },
];
// Spread of estimates (capacity OUT), current as of Dec 8: Zelensky >55% neutralized
// (Nov 15 address) · Bloomberg ~40% offline (Nov 13 analysis) · Russian Forbes 54%
// (Sep 9) · Reuters "nearly half of 930,000 t/d idle since November" (Dec 8) → ~50%
// out · IEA ">20%" → capacity REMAINING: 45%–80% (endpoints unchanged by the Dec 8
// pass — the Reuters estimate lands inside the spread; Zelensky sets the low end,
// the IEA the high end)
export const russiaCurrentSpread = { date: "2026-12-08", low: 45, high: 80 };

// Snapshot card rows (name / value / delta / flag)
// Organized by mechanism, not by plant: the headline number, the recent-strike
// window, the big plants still dark, the domestic shortage, the jet-fuel front, the
// export routes. One plant per row is the anti-pattern — plants go dark in batches
// (six in the Sep 20–26 window), and a row-per-plant table grows without bound while
// saying the same thing. Keep it at six rows; when a new fact lands, fold it into a
// mechanism row.
//
// Updating the struck row: append an entry to russiaStruckRefineries and extend
// russiaStrikeWindow.end when a new day lands. The row's label, count, and plant list
// are DERIVED from that list — never retype them into the row. The window label
// degrades gracefully: a missed update stops being complete, never false. If the
// strikes pause for a week and restart, start a fresh window (new start, cleared
// list). The row says "struck", not "halted", on purpose: entries require a
// reported attack or strike and a reported fire; attribution and confirmation vary
// by source. A HALT requires plant-specific confirmation (Reuters, a governor, an
// industry source). Bloomberg reported the Ufa strike; OSINT reported a fire at
// Novoil. Russian officials had not confirmed damage there as of Nov 2.
// Window reset Oct 24: strikes paused ~8 days (last confirmed Oct 16), so per the
// rule above a fresh window starts with a cleared list. The prior window (Sep 20–
// Oct 16) held 12 entries: Moscow refinery (Sep 20), Kuibyshev near Samara (Sep
// 21–22), Ufa (Sep 21–22), Perm ~257 kb/d (Sep 25), Novoshakhtinsk ~110–140 kb/d
// (Sep 25), Ilsky ~125 kb/d — three killed (Sep 26), Lukoil-Volgograd (Oct 2),
// Gazprom Neftekhim Salavat (Oct 8), Omsk ~440 kb/d — second hit (Oct 8), Lukoil
// Ukhta (Oct 9), Ryazan — repeat strike (Oct 15), Surgut-district condensate plant
// (Oct 16). See the Oct 24 log.
const russiaStrikeWindow = { start: "Oct 24", end: "Dec 18" };
// Labels shortened Dec 4 at the user's request; sourcing for each entry is in the
// daily logs and the git history (commit a723831 has the long labels).
const russiaStruckRefineries = [
  { plant: "Tolyattikauchuk, Tolyatti (petrochemicals)", date: "Oct 24; Nov 29" },
  { plant: "Omsky Kauchuk, Omsk (petrochemicals)", date: "Oct 24" },
  { plant: "Novokuibyshevsk", date: "Oct 30" },
  { plant: "Ufa (Bashneft)", date: "Oct 31" },
  { plant: "Kstovo", date: "Nov 1" },
  { plant: "Yaroslavl (Slavneft-YANOS)", date: "Nov 3" },
  { plant: "Ryazan (Rosneft)", date: "Nov 5; Dec 17" },
  { plant: "Afipsky", date: "Nov 6; Nov 17–18" },
  { plant: "Saratov", date: "Nov 7" },
  { plant: "Kirishi (KINEF)", date: "Nov 9" },
  { plant: "Omsk (Gazprom Neft)", date: "Nov 11" },
  { plant: "Volgograd (Lukoil), four killed", date: "Nov 13" },
  { plant: "Nizhnekamsk (TAIF-NK)", date: "Nov 14–15" },
  { plant: "Ilsky", date: "Nov 15–16; Nov 17–18; Dec 18" },
  { plant: "Salavat (Gazprom Neftekhim)", date: "Nov 16–17" },
  { plant: "Novoshakhtinsk, operations suspended", date: "Nov 22–23; Nov 27–28" },
  { plant: "Perm (Lukoil), one killed", date: "Nov 22–23; Dec 14" },
  { plant: "Syzran (Rosneft)", date: "Nov 24–25" },
  { plant: "Kuibyshev, Samara (Rosneft)", date: "Nov 24–25" },
  { plant: "Slavyansk ECO", date: "Nov 25–26" },
  { plant: "Nizhnekamsk (TANECO)", date: "Dec 3" },
  { plant: "Ust-Luga (Novatek)", date: "Dec 11" },
];
// Oct 14 (NOT counted above — the array's criterion is a reported strike/fire): Novak
// said Ukrainian drones attacked refineries in the Saratov and Ryazan REGIONS (he named
// regions, not individual plants); Ukraine denied it; damage unconfirmed (Interfax, TASS,
// Bloomberg, Oct 14). Resolved Oct 15: the Ryazan refinery fire was CONFIRMED (Ryazan
// governor Malkov; Russian Defense Ministry; AP) — a repeat strike on a plant already
// offline since Sep 6, struck the first night Ukraine resumed attacks after its
// three-day pause (Zelensky, FT, Oct 15) → counted above. The Saratov claim remains
// unconfirmed as of the Oct 16 pass. (An Oct 14 evening addition was removed the same
// evening after the accuracy review flagged the count inflation.)
// Oct 16 (counted): a drone strike hit an "industrial facility in the Surgut district"
// of Khanty-Mansi, Russia's largest oil-producing region — fire confirmed by governor
// Kukharuk; Ukrainian tracking (Sternenko) identifies the Surgut Condensate Stabilization
// Plant, which processes condensate into motor and aviation fuel. The identification is
// unverified (Kyiv Independent) and no Ukrainian claim of responsibility has come
// (Bloomberg, Moscow Times, Kyiv Independent, Oct 16). Counted on the strike-plus-fire
// criterion; any halt is unverified.
// Dec 17 (counted): Ryazan REPEAT strike — Ukrainian forces hit the Ryazan refinery
// overnight Dec 16–17, damaging the AVT-1 and AVT-4 primary crude-processing units;
// fire on the plant's grounds; the General Staff says restoration could take weeks
// (h.ua, Censor.NET, LIGA.net, UA.NEWS, Ukrinform). Russian officials claimed mass
// drone interceptions (408 across regions per the Defense Ministry; 117 in Ryazan per
// Governor Malkov) but did not confirm refinery damage. Repeat strike on a plant
// already counted (Nov 5; offline since Sep 6) — no new site, so the count holds;
// the window end extends to Dec 17. (The Dec 16 Perm-region strike is confirmed
// as a gunpowder plant — a munitions facility, Iskander propellant, per Kyiv
// Independent / Ukrinform / NV — not a refinery, so it is not counted; it is a
// separate event from the Dec 14 refinery strike below, not a misdated Nov 22–23
// strike.)
// Dec 18 (counted — repeat strike, no new site): Ukraine's General Staff confirmed
// (Dec 17 statement, via Kyiv Independent) that Ukrainian forces struck
// Lukoil-Permnefteorgsintez in Perm Krai on Dec 14 — a technical facility and the
// building housing the refinery's primary atmospheric distillation unit were
// damaged; the plant (~13M t/yr, >60 products) sits more than 1,500 km from the
// front line. Astra's OSINT had identified an electrical substation "and possibly
// a nearby oil facility" in the area — consistent with this strike; the Dec 16
// pass had not counted the Perm-region claim pending a refinery confirmation.
// Repeat strike on the plant already counted Nov 22–23 — the count holds at 22;
// Dec 14 falls inside the Oct 24–Dec 17 window.
// Dec 19 (counted — repeat strike, no new site): drones hit southern Russia
// overnight Dec 18–19. Reuters (citing local authorities) reported three injured
// and a fire at an enterprise; Krasnodar Krai authorities reported the fire and
// high-voltage power-line damage in the Seversky district, and ASTRA identified
// the burning facility as the Ilsky refinery — NASA FIRMS detected two fire
// hotspots at the facility and its vicinity, OSINT footage (Exilenova+) shows at
// least one storage tank burning, and railway damage delayed trains on the
// Severskaya–Ilskaya section (glavnoe.in.ua, UNITED24media, Kyiv Post,
// Censor.NET; ~9:30 p.m. local per monitoring channels). Ukraine's General Staff
// had not confirmed the strike and Russian officials did not name the refinery
// as of the pass; the three injured are across the southern-Russia attack wave,
// not confirmed Ilsky-specific. Repeat strike on the plant already counted
// Nov 15–18 — the count holds at 22; the window end extends to Dec 18.
export const russiaSnapshot = [
  { name: "Capacity out of service", value: "~50%", delta: "The IEA estimates more than half of Russia's crude distillation capacity (the first stage of refining) was offline at the end of November, with refineries hit on average every 1.7 days that month (OMR, Dec 11). Reuters' industry sources put about 930,000 tonnes a day idle since November (Dec 8). Zelensky's higher figure — more than 55% of capacity 'neutralized' (Nov 15) — is unverified.", flag: "Kpler puts November crude processing at about 3.2M b/d, down 1M b/d from October — the lowest since the late 1990s (The Print, Dec 9). The IEA's December report says Russian crude output fell 760 kb/d (−9%) in November as the strikes pushed refining to post-Soviet-era lows (Reuters, Dec 11); Bloomberg puts November output at 8.48M b/d, the lowest since 2003 (Dec 21). About 10 of Russia's 35 major refineries have stopped, and processing averaged about 3.3M b/d in the first half of December, industry sources told Reuters (via Moscow Times, Dec 18); CREA estimated 20–35% of capacity idle (Nov 10)." },
  { name: `Refineries and industrial sites struck, ${russiaStrikeWindow.start}–${russiaStrikeWindow.end}`, value: `${russiaStruckRefineries.length} ${russiaStruckRefineries.length === 1 ? "site" : "sites"}`, delta: russiaStruckRefineries.map((h) => `${h.plant} (${h.date})`).join(" · "), flag: "Counted only with a reported strike and fire; many identifications come from Ukrainian outlets. Pipeline stations, terminals and depots aren't counted." },
  { name: "Gasoline shortfall", value: "389k b/d", delta: "Output of 506k b/d against demand of 895k b/d, a record gap (RAND, Dec 1). November output fell 24% from October (Reuters, Dec 2).", flag: "Shortages or sales limits are reported in at least 20 regions (RBC-Ukraine, Dec 1), and Russia is importing gasoline, about 10% of its market by Novak's October estimate. It's mostly Indian-made fuel shipped through Morocco, Turkey, and Egypt (S&P Global, via Kommersant). Novak has told ministries to plan converting some export terminals to handle imports (Kommersant, Dec 9). Rosneft has capped gasoline sales at 30 liters in some Russian cities (National Security Journal)." },
];

export const russiaBanCascade = [
  { date: "Jan 31, 2027", what: "diesel, marine-fuel and gasoil exports by producers, with exceptions tied to the US diesel deal (TASS, Moscow Times)" },
  { date: "Jan 31, 2027", what: "gasoline exports and diesel exports by non-producers; an extension is due for review in December (Novak, Nov 25)" },
  { date: "Mar 31, 2027", what: "jet fuel exports (government decree, Nov 27)" },
  { date: "Apr 30, 2027", what: "liquefied petroleum gas (LPG) exports by non-producers (government, Dec 15; Interfax via OilPrice)" },
];

// ---------- Second-order effects (recession / rates / food — report macro channel + §11B) ----------
// 12-mo US recession odds, Jun–Dec 2026. Polymarket is "by end-2027" (longer window, ~15 months).
// Ordered by pct desc (chart plots in array order, first = top).
// Goldman: 25% (Mar 12) → 30% (Mar 25) → 25% (May 11) → 15% (Jun 26) → 20% (Dec 14 note, Hatzius —
// Fed tightening + AI-monetization doubts; 2027 GDP cut to 2.0% from 2.3%; scenario split
// baseline 45% / recession 20% / aggressive hikes 35%). The Sep 14 "raised this week" quote
// restated the 15% — superseded by the Dec 14 raise. See logs/2026-09-14.md + logs/2026-12-19.md.
// NY Fed yield-curve model (newyorkfed.org prob_rec.pdf): printed 25 in early Sep; 12.76%
// for the Sep 2027 horizon, checked Oct 16 → dot at 13; Dec 2026 update: 15.7% for the
// 12-month horizon — NY Fed allmonth.xls, Rec_prob for Nov 2027 (data through Nov 2026)
// = 0.1569 → 16 (external review confirmed against the primary file; whatisarecession.com
// + fa-mag converge; the prob_rec.pdf route is blocked from this machine — logged in
// 2026-12-19.md).
// Blue Chip (the compilation of Wall Street forecasts, cited by JPMorgan): 26% as of
// mid-Dec 2026 (CNBC, Dec 17). JPMorgan's own estimate (35, a Jun–Oct snapshot) was not
// re-published with a number this week — its equity-strategy team "raised its recession
// probability" per a syndicated report, but no figure is located; the report's market-pricing
// read (equities 45–46% vs junk bonds 15%) is log-only (see 2026-12-19.md).
export const recessionOdds = [
  // `tip` (not `note`): these are short tooltip labels — the chart renders the tip,
  // and the tooltip-hygiene rule (Dec 14) keeps the long-form `note` field out of
  // page code entirely. Don't rename back.
  { name: "Moody's", pct: 50, tip: "highest estimate" },
  { name: "JPMorgan", pct: 35, tip: "" },
  { name: "Polymarket (by end-2027)", pct: 32, tip: "covers a longer period · Dec 19" },
  { name: "Blue Chip (economists)", pct: 26, tip: "survey consensus · Dec" },
  { name: "TD Securities", pct: 25, tip: "Sep 7" },
  { name: "WSJ poll (71 economists)", pct: 24, tip: "Oct 11 · Jul 25% · Apr 33%" },
  { name: "Goldman Sachs", pct: 20, tip: "Dec 14 · raised from 15%" },
  { name: "NY Fed model", pct: 16, tip: "yield-curve model · data through Nov" },
];

export const ratesStats = [
  { label: "Fed's target rate, Dec 9", value: "4.00–4.25%", sub: "Raised a quarter point by a 12-to-0 vote, the second hike of 2026 (Sep 16 was the first; the Oct 28 vote was 10-to-2 to hold) · statement: 'Inflation remains elevated. … The Committee will deliver price stability.' · Fed officials’ median projection: 4.6% by end-2027 (Sep: 4.1%), or two more quarter-point hikes" },
  { label: "November consumer prices (BLS, Dec 10)", value: "3.7% YoY", sub: "−0.1% for the month (seasonally adjusted), the first monthly decline since June, as gasoline fell 8.6% · core +0.2% for the month, +2.9% from a year earlier · energy +13.9% from a year earlier · the October annual rate is still unpublished (October 2025 data missing)" },
];

export const foodStats = [
  { label: "Gulf–India tanker shipping costs", value: "+411%", sub: "$4.34/bbl in Aug vs pre-war (Frontline)" },
  { label: "TTF gas (Europe)", value: "≈$22.5/MMBtu", sub: "Jan delivery Dec 18 (Global LNG Hub, pub. Dec 21) · Dec 11: $23.7" },
  { label: "JKM gas (Asia)", value: "≈$20.8/MMBtu", sub: "Feb delivery Dec 18 (Global LNG Hub, pub. Dec 21) · Dec 11: $23.8 (Jan)" },
];

// The lag chain: energy shock → food shock, 12–18 months. Dates are the midpoint of
// each documented window (Q4 2026 / Dec–Feb / Mar–Apr / Jul–Oct / 2027–28).
// Each stage is the documented WINDOW (start–end), not a point — drawn as a gantt bar.
// The war itself is the vertical reference line at Feb 28, 2026.
export const foodLagBars = [
  { name: "shipping raises food costs", start: "2026-09-01", end: "2026-12-31", window: "Q4 2026" },
  { name: "fertilizer prices peak", start: "2026-12-01", end: "2027-02-28", window: "Dec 26 – Feb 27" },
  { name: "2027 plantings", start: "2027-03-01", end: "2027-04-30", window: "Mar – Apr 27" },
  { name: "effects on harvests", start: "2027-07-01", end: "2027-10-31", window: "Jul – Oct 27" },
  { name: "food prices rise", start: "2027-11-01", end: "2028-06-30", window: "2027 – 28" },
];

// ---- Natural gas: TTF (Europe) + JKM (Asia), $/MMBtu, 2026 YTD ----
// Two sources, both verified, never interpolated:
//  * Jan 21 – Apr 24: EIA weekly averages of front-month futures (Bloomberg L.P.), from EIA's
//    Natural Gas Weekly Update + the Apr 28, 2026 Today in Energy chart (id=67604). Filled markers.
//  * May – Sep: assessed prices on the stated dates from Global LNG Hub weekly updates
//    (ICIS/Platts assessments of specific contracts, e.g. TTF October delivery; ranges reported
//    as midpoints). Hollow markers. CFD spot checks (disclosed in notes): Sep 14 TTF,
//    Sep 18 TTF (€→$ converted), Sep 18 JKM. JOGMEC's weekly assessments remain the primary.
// Pre-closure baseline = week of Feb 27 (EIA weekly averages): TTF 10.99, JKM 10.66.
// The Apr 28 EIA TIE article states: TTF +35% and JKM +51% vs pre-closure as of Apr 24 —
// which the series reproduces (14.80/10.99 = +34.6%, 16.02/10.66 = +50.3%).
export type GasPt = { date: string; value: number; assessed?: boolean; tip?: string; note?: string };

export const gasTtf: GasPt[] = [
  { date: "2026-01-21", value: 12.40, note: "EIA weekly avg" },
  { date: "2026-02-13", value: 11.39 },
  { date: "2026-02-20", value: 11.03 },
  { date: "2026-02-27", value: 10.99, note: "pre-closure week" },
  { date: "2026-03-06", value: 17.24 },
  { date: "2026-03-13", value: 17.32 },
  { date: "2026-03-20", value: 18.89, note: "three-year high" },
  { date: "2026-03-27", value: 18.57 },
  { date: "2026-04-03", value: 17.20 },
  { date: "2026-04-10", value: 16.35 },
  { date: "2026-04-17", value: 14.74 },
  { date: "2026-04-24", value: 14.80 },
  { date: "2026-05-01", value: 15.7, assessed: true },
  { date: "2026-05-08", value: 15.2, assessed: true },
  { date: "2026-05-15", value: 17.1, assessed: true },
  { date: "2026-05-19", value: 17.7, assessed: true, note: "Asgard field outage" },
  { date: "2026-05-22", value: 16.5, assessed: true },
  { date: "2026-05-29", value: 15.7, assessed: true },
  { date: "2026-06-05", value: 16.5, assessed: true },
  { date: "2026-06-08", value: 16.9, assessed: true, note: "Iran–Israel escalation" },
  { date: "2026-06-12", value: 15.9, assessed: true },
  { date: "2026-06-19", value: 14.1, assessed: true, note: "US–Iran ceasefire" },
  { date: "2026-07-03", value: 15.1, assessed: true },
  { date: "2026-07-10", value: 16.3, assessed: true },
  { date: "2026-07-17", value: 19.2, assessed: true },
  { date: "2026-07-31", value: 19.9, assessed: true },
  { date: "2026-08-07", value: 18.8, assessed: true },
  // Aug 19 "≈€50/MWh" point (16.8) removed Sep 14: refuted by the same source (Global LNG
  // Hub: $20.8 Aug 14 → $22.6 Aug 21) and by Euronews (€65 on Aug 20). Replaced with the
  // source's own USD/MBtu values (JOGMEC), no conversion.
  { date: "2026-08-14", value: 20.8, assessed: true, note: "Global LNG Hub (JOGMEC)" },
  { date: "2026-08-28", value: 22.9, assessed: true, note: "Global LNG Hub (JOGMEC)" },
  { date: "2026-09-04", value: 24.5, assessed: true, note: "Global LNG Hub (JOGMEC)" },
  { date: "2026-09-11", value: 27.0, assessed: true, note: "Global LNG Hub (JOGMEC) — highest since Dec 2022" },
  { date: "2026-09-14", value: 27.8, assessed: true, tip: "€81.98 CFD × 1.1557 (converted)", note: "€81.98/MWh (TradingEconomics CFD) × EUR/USD 1.1557 — converted" },
  { date: "2026-09-18", value: 26.7, assessed: true, tip: "JOGMEC (pub. Sep 24), Oct delivery", note: "Global LNG Hub (JOGMEC, published Sep 24) — USD 26.7/MBtu, Oct delivery; matches the Sep 18 CFD close (€79.52 × 1.1460)" },
  { date: "2026-09-22", value: 24.2, assessed: true, tip: "€72.10 close quote × 1.1467 (converted)", note: "€72.10/MWh (Geagency close quote, Sep 22) × EUR/USD 1.1467 — converted; a market quote, ~9% below the Sep 18 quote" },
  { date: "2026-09-25", value: 24.1, assessed: true, tip: "JOGMEC (pub. Sep 28), Oct delivery", note: "Global LNG Hub (JOGMEC, published Sep 28) — USD 24.1/MBtu, Oct delivery; down from 26.7 on Sep 18 as forecasts turned warmer and traders hoped US–Iran talks would ease tensions" },
  { date: "2026-10-02", value: 24.6, assessed: true, tip: "JOGMEC (pub. Oct 5), Nov delivery", note: "Global LNG Hub (JOGMEC, published Oct 5) — USD 24.6/MBtu, Nov delivery; up from 24.1 on Sep 25 as the front month rolled to November and traders refocused on winter supply risks and storage well below the prior year's level" },
  { date: "2026-10-09", value: 26.7, assessed: true, tip: "JOGMEC (pub. Oct 13), Nov delivery", note: "Global LNG Hub (JOGMEC, published Oct 13) — USD 26.7/MBtu on Oct 9, Nov delivery; up from the 24.6 assessment of Oct 2 on tanker attacks in the strait, colder European weather, and constraints at Norway's Dvalin and Heidrun fields. Swapped in for the Oct 9 CFD market quote (25.7)." },
  { date: "2026-10-16", value: 28.9, assessed: true, tip: "JOGMEC (pub. Oct 19), Nov delivery", note: "Global LNG Hub (JOGMEC, published Oct 19) — USD 28.9/MBtu on Oct 16, Nov delivery; up from 26.7 on Oct 9 on tight spot LNG supply, reduced Norwegian gas supply, colder European weather, and Strait of Hormuz supply concerns." },
  { date: "2026-10-23", value: 30.8, assessed: true, tip: "JOGMEC (report dated Oct 26), Nov delivery", note: "Global LNG Hub (JOGMEC, report dated Oct 26) — USD 30.8/MBtu on Oct 23, Nov delivery; up from 28.9 on Oct 16 on supply disruptions at Norway's Troll and Asgard gas fields, colder European weather, and renewed Middle East tensions. EU underground storage was 74.6% on Oct 23, below the same period last year; the first net withdrawal of the winter season was recorded on Oct 20." },
  { date: "2026-10-30", value: 34.0, assessed: true, tip: "JOGMEC (pub. Nov 2), Dec delivery", note: "Global LNG Hub (JOGMEC, published Nov 2) — USD 34.0/MBtu on Oct 30, Dec delivery; up from 30.8 on Oct 23 on Middle East supply concerns, colder European weather, the extension of Norway's Oseberg field outage, and the Freeport LNG shutdown." },
  { date: "2026-11-06", value: 28.0, assessed: true, tip: "JOGMEC (pub. Nov 9), Dec delivery", note: "Global LNG Hub (JOGMEC, published Nov 9) — USD 28.0/MBtu on Nov 6, Dec delivery; down from 34.0 on Oct 30, around 18%, as expectations of easing Middle East tensions weighed on the market — a cautious US stance on resuming strikes (Nov 2) and the US midterm results (Nov 4) raised hopes of an early end to the war, and a sharp increase in European regasification also weighed. EU underground storage was 73.0% on Nov 6, down 12.6% from the same period last year and 18.6% below the five-year average (AGSI+)." },
  { date: "2026-11-13", value: 29.5, assessed: true, tip: "JOGMEC (updated Nov 16), Dec delivery", note: "JOGMEC (updated Nov 16) — USD 29.5/MBtu on Nov 13, Dec delivery; up from 28.0 on Nov 6 on colder European weather, reduced Norwegian supplies (unplanned maintenance at Troll and Asgard) and the first Dunkelflaute of the winter. EU underground storage was 70.8% on Nov 13, down 14.6% from the same period last year and 20.3% below the five-year average (AGSI+)." },
  { date: "2026-11-20", value: 28.5, assessed: true, tip: "PricePedia weekly (pub. Nov 23) · €88.5/MWh × 1.0990 ECB (converted)", note: "€88.5/MWh on Nov 20 (PricePedia weekly energy trends, published Nov 23) × EUR/USD 1.0990 (ECB reference rate, Nov 20) — converted = $28.5/MBtu; down €2.5 week over week as easing Hormuz concerns, ample US LNG availability and weak Asian demand outweighed storage below 70%" },
  { date: "2026-11-27", value: 26.7, assessed: true, tip: "PricePedia weekly (pub. Nov 30) · €83.2/MWh × 1.0957 ECB (converted)", note: "€83.2/MWh on Nov 27 (PricePedia weekly energy trends, published Nov 30) × EUR/USD 1.0957 (ECB reference rate, Nov 27) — converted = $26.7/MBtu; down €5.3 week over week as the Norwegian supply outlook improved, weather forecasts turned milder and Qatari LNG exports recovered to their highest since the conflict began, though European storage had fallen to ~67%" },
  { date: "2026-12-04", value: 26.7, assessed: true, tip: "Global LNG Hub (pub. Dec 7), Jan delivery", note: "USD 26.7/MBtu on Dec 4 (Global LNG Hub, published Dec 7, Jan delivery — the post's lead figure for TTF; the daily narrative closes Dec 4 at 25.4, a different delivery basis, and the plotted value follows the lead). Flat week over week from 26.7 on Nov 27: up to 27.4 on Nov 30 on the January rollover and colder forecasts, 27.9 on Dec 2 on weak German wind output and an unplanned outage at Norway's Asgard field, 25.9 on Dec 3 on increased LNG regasification, and lower on Dec 4 as the market judged the tanker attacks to have a limited impact on LNG transport. EU underground storage was 61.9% on Dec 4, down 16.1% from the same period last year (AGSI+). Sourcing note: GLH's 'previous weekend' reference of $28.5 for Nov 27 (Dec delivery) differs from the Nov 27 point plotted above ($26.7, PricePedia)." },
  { date: "2026-12-11", value: 23.7, assessed: true, tip: "Global LNG Hub (pub. Dec 14), Jan delivery", note: "USD 23.7/MBtu on Dec 11 (Global LNG Hub, published Dec 14, January delivery — the post's lead figure for TTF), down from USD 25.4/MBtu on Dec 4 the previous weekend. GLH's daily narrative: TTF fell to 23.7 on Dec 7 on high LNG import volumes into Europe, declined to 24.2 on Dec 9 on increased regasification and renewable generation, rebounded to 24.9 on Dec 10 on higher storage withdrawals and colder late-December forecasts, and fell to 23.7 on Dec 11 as stable LNG transits through the Strait of Hormuz eased supply concerns and weaker near-term supply-demand fundamentals weighed. EU underground storage was 58.0% on Dec 11, down from 61.9% the previous weekend (AGSI+); an IEA gas analyst said even average withdrawals from there would leave storage 20% full at winter's end, the lowest since 2018 (reported by IndexBox). Basing note: the Dec 4 point plotted above (26.7) follows the Dec 7 post's lead figure; that post's own daily narrative — and this Dec 14 weekly — put Dec 4 at 25.4, so the source's week-over-week reference for 23.7 is 25.4, not the plotted 26.7. The IndexBox/ENGINE post's front-month TTF print for the same week was 23.10, down $1.99 — a different basis, not plotted." },
  { date: "2026-12-18", value: 22.5, assessed: true, tip: "Global LNG Hub (pub. Dec 21), Jan delivery", note: "USD 22.5/MBtu on Dec 18 (Global LNG Hub, published Dec 21, January delivery), down from 23.7 on Dec 11. Mild weather, more renewable power and weak Asian LNG demand pulled prices down to 21.3 on Dec 16; an attack on a Qatari LNG carrier in Hormuz (Dec 15), Gulf vessel attacks (Dec 17) and unplanned maintenance at Norway's Dvalin field (Dec 18) pushed them back up. EU storage was 55.9% full on Dec 18, down from 58.0% a week earlier (AGSI+)." },
];

export const gasJkm: GasPt[] = [
  { date: "2026-01-21", value: 10.73, note: "EIA weekly avg" },
  { date: "2026-02-13", value: 11.07 },
  { date: "2026-02-20", value: 10.50 },
  { date: "2026-02-27", value: 10.66, note: "pre-closure week" },
  { date: "2026-03-06", value: 15.14 },
  { date: "2026-03-13", value: 16.15 },
  { date: "2026-03-20", value: 20.67, note: "March peak" },
  { date: "2026-03-27", value: 20.58 },
  { date: "2026-04-03", value: 20.18 },
  { date: "2026-04-10", value: 19.74 },
  { date: "2026-04-17", value: 17.88 },
  { date: "2026-04-24", value: 16.02 },
  { date: "2026-04-30", value: 18.2, assessed: true, note: "assessed: low-USD 18s" },
  { date: "2026-05-08", value: 16.8, assessed: true, note: "assessed: high-USD 16s" },
  { date: "2026-05-15", value: 18.5, assessed: true, note: "assessed: mid-USD 18s" },
  { date: "2026-05-20", value: 19.8, assessed: true, note: "assessed: high-USD 19s" },
  { date: "2026-05-22", value: 18.8, assessed: true, note: "assessed: high-USD 18s" },
  { date: "2026-05-29", value: 18.5, assessed: true, note: "assessed: mid-USD 18s" },
  { date: "2026-06-05", value: 18.8, assessed: true, note: "assessed: high-USD 18s" },
  { date: "2026-06-08", value: 19.5, assessed: true, note: "assessed: mid-USD 19s" },
  { date: "2026-06-12", value: 17.8, assessed: true, note: "assessed: high-USD 17s" },
  { date: "2026-06-19", value: 15.8, assessed: true, note: "assessed: high-USD 15s" },
  { date: "2026-06-26", value: 15.2, assessed: true, note: "assessed: low-USD 15s" },
  { date: "2026-07-03", value: 16.5, assessed: true, note: "assessed: mid-USD 16s" },
  { date: "2026-07-10", value: 17.8, assessed: true, note: "assessed: high-USD 17s" },
  { date: "2026-07-17", value: 20.8, assessed: true, note: "assessed: high-USD 20s" },
  { date: "2026-07-31", value: 21.2, assessed: true, note: "assessed: low-USD 21s" },
  { date: "2026-08-07", value: 21.2, assessed: true, note: "assessed: low-USD 21s" },
  { date: "2026-08-14", value: 21.8, assessed: true, note: "assessed: high-USD 21s" },
  { date: "2026-08-19", value: 23.17, assessed: true, note: "assessed price, Aug 19" },
  { date: "2026-08-21", value: 23.8, assessed: true, note: "assessed: high-USD 23s" },
  { date: "2026-08-28", value: 24.5, assessed: true, note: "assessed: mid-USD 24s" },
  { date: "2026-09-04", value: 25.5, assessed: true, note: "assessed: mid-USD 25s" },
  { date: "2026-09-11", value: 28.5, assessed: true, tip: "assessed: mid-USD 28s (record Sep 10)", note: "assessed: mid-USD 28s (record: high-USD 28s on Sep 10, per JOGMEC)" },
  { date: "2026-09-18", value: 27.2, assessed: true, tip: "JOGMEC (pub. Sep 24), Nov delivery", note: "assessed: low-USD 27s (JOGMEC, published Sep 24, Nov delivery; swapped in for the CFD quote 27.51)" },
  { date: "2026-09-25", value: 25.2, assessed: true, tip: "JOGMEC: low-$25s · Nov delivery · pub. Sep 28", note: "assessed: low-USD 25s (JOGMEC, published Sep 28, Nov delivery; down from low-USD 27s on Sep 18)" },
  { date: "2026-10-02", value: 24.8, assessed: true, tip: "JOGMEC: high-$24s · Nov delivery · pub. Oct 5", note: "assessed: high-USD 24s (JOGMEC, published Oct 5, Nov delivery; down from low-USD 25s on Sep 25 as East Asian buying stayed subdued and winter outlooks turned mild)" },
  { date: "2026-10-09", value: 26.2, assessed: true, tip: "JOGMEC: low-$26s · Nov delivery · pub. Oct 13", note: "assessed: low-USD 26s (JOGMEC, published Oct 13, Nov delivery; up from high-USD 24s on Oct 2 as renewed attacks in the strait and Middle East tensions lifted LNG supply concerns)" },
  { date: "2026-10-16", value: 29.8, assessed: true, tip: "JOGMEC: high-$29s · Dec delivery · pub. Oct 19", note: "assessed: high-USD 29s (JOGMEC, published Oct 19, Dec delivery; up from low-USD 26s on Oct 9 as the delivery month rolled to December and spot procurement by South Korea and Thailand picked up on Middle East supply risks)" },
  { date: "2026-10-23", value: 31.8, assessed: true, tip: "JOGMEC: high-$31s · Dec delivery · report dated Oct 26", note: "assessed: high-USD 31s (JOGMEC, report dated Oct 26, Dec delivery; up from high-USD 29s on Oct 16 on stronger prompt demand from China, South Korea and India and winter-supply concerns amid continued Middle East uncertainty; Japan's power-generation LNG inventories fell 0.10M tonnes to 2.54M on Oct 18)" },
  { date: "2026-10-30", value: 34.0, assessed: true, tip: "JOGMEC: low-$34s · Dec delivery · pub. Nov 2", note: "assessed: low-USD 34s (JOGMEC, published Nov 2, Dec delivery; up from high-USD 31s on Oct 23 on winter demand expectations and renewed Middle East supply concerns)" },
  { date: "2026-11-06", value: 32.2, assessed: true, tip: "JOGMEC: low-$32s · Dec delivery · pub. Nov 9", note: "assessed: low-USD 32s (JOGMEC, published Nov 9, Dec delivery; down from low-USD 34s on Oct 30 as expectations of an early diplomatic resolution weighed — the post notes JKM touched the mid-29s on Nov 5 before rebounding to the high-31s by the end of the week as participants turned cautious on a supply recovery; Asian end-user buying remained weak, and Japan's power-generation LNG inventories stood at 1.92M tonnes as of Nov 1, down 0.23M tonnes from the previous week (METI, Nov 4))" },
  { date: "2026-11-13", value: 30.2, assessed: true, tip: "JOGMEC: low-$30s · Dec delivery · updated Nov 16", note: "assessed: low-USD 30s (JOGMEC, updated Nov 16, Dec delivery; down from low-USD 31s on Nov 6 — JKM dropped to the high-USD 27s on Nov 10 as US–Iran tensions receded, then rebounded as lower prices stimulated buying in South and Southeast Asia amid a tight global balance; Japan's power-generation LNG inventories stood at 1.92M tonnes as of Nov 8, unchanged from the previous week (METI, Nov 11)). Sourcing note: JOGMEC's text is internally inconsistent on Nov 13 — the lead sentence says JKM 'fell to low-USD 30s/MBtu on 13 November', while a later sentence says 'renewed geopolitical concerns … pushed JKM up to the high-USD 30s/MBtu' on the same day. The plotted value follows the lead sentence; flag if JOGMEC revises." },
  { date: "2026-11-20", value: 28.4, assessed: true, tip: "PricePedia weekly (pub. Nov 23) · €88.2/MWh × 1.0990 ECB (converted)", note: "€88.2/MWh on Nov 20 (PricePedia weekly energy trends, published Nov 23) × EUR/USD 1.0990 (ECB reference rate, Nov 20) — converted = $28.4/MBtu; down €8.6 week over week, the steepest weekly decline of the three benchmarks (TTF −€2.5, Henry Hub +€0.6)" },
  { date: "2026-11-27", value: 27.2, assessed: true, tip: "PricePedia weekly (pub. Nov 30) · €84.6/MWh × 1.0957 ECB (converted)", note: "€84.6/MWh on Nov 27 (PricePedia weekly energy trends, published Nov 30) × EUR/USD 1.0957 (ECB reference rate, Nov 27) — converted = $27.2/MBtu; down €3.6 week over week on subdued Asian demand favouring US LNG flows to Europe" },
  { date: "2026-12-04", value: 24.2, assessed: true, tip: "Global LNG Hub (pub. Dec 7), Jan delivery", note: "assessed: low-USD 24s (Global LNG Hub, published Dec 7, Jan delivery; plotted midpoint 24.2) — down from 27.2 on Nov 27. The week: up to the mid-26s on Nov 30 on LNG transportation concerns after the Hormuz mine incidents, down to the high-25s on Dec 2 on mild weather, ample inventories and expectations of more Qatari supply, a rebound to the low-26s on Dec 3 on the LNG-tanker-attack reports, and lower again on Dec 4 as the market judged the incident would have little impact on the recovering Qatari and UAE LNG exports and demand stayed sluggish. Japan's power-generation LNG inventories stood at 2.09M tonnes as of Nov 29, up 0.27M tonnes from the previous week (METI, Dec 2). Sourcing note: GLH's 'previous weekend' reference of mid-USD 26s for Nov 27 differs from the Nov 27 point plotted above ($27.2, PricePedia €84.6/MWh); plotted per GLH (the source of record for this series)." },
  { date: "2026-12-11", value: 23.8, assessed: true, tip: "Global LNG Hub (pub. Dec 14), Jan delivery", note: "assessed: high-USD 23s (Global LNG Hub, published Dec 14, Jan delivery; plotted 23.8) — down from low-USD 24s on Dec 4. The week: JKM rose to low-USD 25s on Dec 7 on Strait of Hormuz shipping-risk concerns (reports of explosions and fires involving oil tankers in the Gulf of Oman) and limited January-delivery spot cargoes, fell to mid-USD 24s on Dec 8 on weak Asian spot demand and warmer weather forecasts, rebounded slightly on Dec 9 on higher January cash differentials, declined on Dec 10 as Middle East LNG shipments recovered and Northeast Asian demand stayed weak, and fell further to high-USD 23s on Dec 11. Japan's power-generation LNG inventories stood at 2.19M tonnes as of Dec 6, up 0.10M tonnes from the previous week (METI, Dec 9). Sourcing note: the Global LNG Hub 'LNG Bunker Prices' post of Dec 16 (IndexBox, reporting ENGINE's prices) gives a January JKM delivered price of $26.47 — a different basis whose week-earlier reference ($26.81) does not match this series' Dec 4 print ($24.20); the assessed print above is plotted and the $26.47 figure is logged as a lead, not plotted." },
  { date: "2026-12-18", value: 20.8, assessed: true, tip: "Global LNG Hub (pub. Dec 21), Feb delivery", note: "assessed: high-USD 20s, plotted 20.8 (Global LNG Hub, published Dec 21; February delivery after the Dec 16 rollover), down from high-USD 23s on Dec 11 (January delivery). Weak spot demand, ample inventories and mild-winter forecasts pushed JKM to the low-USD 20s on Dec 17; fewer Hormuz transits lifted it on Dec 18. Japan's LNG stocks for power generation were 2.48M tonnes on Dec 13, up 0.26M tonnes in a week (METI)." },
];

export const gasPreClosure = { ttf: 10.99, jkm: 10.66 };

// ---- US 10-year Treasury yield ----
// Weekly Friday closes, FRED DGS10 (fetched 2026-09-10), plus Sep 9 (Wednesday, FRED) and
// Sep 10 (Yahoo ^TNX daily — reconciles: Sep 9 Yahoo 4.837 ≈ FRED 4.83). Sep 11 and Sep 14
// are session closes (Yahoo) — FRED hasn't posted them at update time.
// Jun 19 missing from the source (holiday) — the gap is real, not interpolated.
// Cross-verified: Sep 1 = 4.79 here vs "~4.78% on Tuesday" (Euronews Sep 1); Sep 9 4.83 =
// "highest level since 2023" (CNBC Sep 9); 4.8% = "the high reached in January 2025" (CNBC Sep 7).
export interface Y10Pt {
  date: string;
  value: number;
  note?: string;
  fred?: boolean; // true = FRED DGS10 close; unset = Yahoo ^TNX session close
  usDaily?: boolean; // true = US Treasury daily par yield (Oct 22+); overrides fred
}
export const treasury10y: Y10Pt[] = [
  { fred: true, date: "2026-01-02", value: 4.19 },
  { fred: true, date: "2026-01-09", value: 4.18 },
  { fred: true, date: "2026-01-16", value: 4.24 },
  { fred: true, date: "2026-01-23", value: 4.24 },
  { fred: true, date: "2026-01-30", value: 4.26 },
  { fred: true, date: "2026-02-06", value: 4.22 },
  { fred: true, date: "2026-02-13", value: 4.04 },
  { fred: true, date: "2026-02-20", value: 4.08 },
  { fred: true, date: "2026-02-27", value: 3.97 },
  { fred: true, date: "2026-03-06", value: 4.15 },
  { fred: true, date: "2026-03-13", value: 4.28 },
  { fred: true, date: "2026-03-20", value: 4.39 },
  { fred: true, date: "2026-03-27", value: 4.44 },
  { fred: true, date: "2026-04-03", value: 4.35 },
  { fred: true, date: "2026-04-10", value: 4.31 },
  { fred: true, date: "2026-04-17", value: 4.26 },
  { fred: true, date: "2026-04-24", value: 4.31 },
  { fred: true, date: "2026-05-01", value: 4.39 },
  { fred: true, date: "2026-05-08", value: 4.38 },
  { fred: true, date: "2026-05-15", value: 4.59 },
  { fred: true, date: "2026-05-22", value: 4.56 },
  { fred: true, date: "2026-05-29", value: 4.45 },
  { fred: true, date: "2026-06-05", value: 4.55 },
  { fred: true, date: "2026-06-12", value: 4.48 },
  { fred: true, date: "2026-06-26", value: 4.38 },
  { fred: true, date: "2026-07-10", value: 4.56 },
  { fred: true, date: "2026-07-17", value: 4.55 },
  { fred: true, date: "2026-07-24", value: 4.69 },
  { fred: true, date: "2026-07-31", value: 4.75 },
  { fred: true, date: "2026-08-07", value: 4.65 },
  { fred: true, date: "2026-08-14", value: 4.68 },
  { fred: true, date: "2026-08-21", value: 4.74 },
  { fred: true, date: "2026-08-28", value: 4.73 },
  { fred: true, date: "2026-09-04", value: 4.78 },
  { fred: true, date: "2026-09-09", value: 4.83 },
  { fred: true, date: "2026-09-10", value: 4.95, note: "FRED (was Yahoo 4.94; FRED posted Sep 11)" },
  { date: "2026-09-11", value: 4.975, note: "session close (Yahoo) · intraday 4.992, highest since Oct 2023" },
  { date: "2026-09-14", value: 4.961, note: "session close (Yahoo)" },
  { date: "2026-09-15", value: 4.996, note: "session close (Yahoo) · pre-Fed (decision Sep 16, 14:00 ET)" },
  { date: "2026-09-16", value: 5.006, note: "session close (Yahoo) · first close above 5% of the war · post-hike" },
  { date: "2026-09-17", value: 4.947, note: "session close (Yahoo) · back below 5%" },
  { date: "2026-09-18", value: 4.998, note: "session close (Yahoo) · just below 5%" },
  { date: "2026-09-21", value: 4.96, note: "session close (Yahoo) · below 5%" },
  { date: "2026-09-22", value: 4.968, note: "session close (Yahoo) · below 5%" },
  { date: "2026-09-23", value: 5.11, note: "session close (Yahoo) · +14bp, back above 5% — flash PMI (mfg 57.0, fastest since 2022) stoked Fed-hike bets (CNN)" },
  { date: "2026-09-24", value: 5.162, note: "session close (Yahoo) · +5bp — second straight close above 5%, with oil prices rising and markets expecting another Fed rate increase" },
  { date: "2026-09-25", value: 5.18, note: "session close (Yahoo) · +2bp — third straight close above 5%, the highest close of the war" },
  { date: "2026-09-28", value: 5.24, note: "session close (Yahoo) · +6bp — fourth straight close above 5%, the highest close of the war" },
  { date: "2026-09-29", value: 5.255, note: "session close (Yahoo) · fifth straight close above 5%, the highest close of the war" },
  { date: "2026-09-30", value: 5.293, note: "session close (Yahoo) · sixth straight close above 5%, the highest close of the war" },
  { date: "2026-10-01", value: 5.237, note: "session close (Yahoo) · seventh straight close above 5%, down from the war's high close (5.293, Sep 30)" },
  { date: "2026-10-02", value: 5.277, note: "session close (Yahoo) · eighth straight close above 5%, still below the war's high close (5.293, Sep 30) — the G7 reserve release and a weak September jobs report (29k jobs, unemployment up) cut Fed-hike odds (Kitco, Oct 2)" },
  { date: "2026-10-05", value: 5.311, note: "session close (Yahoo) · ninth straight close above 5%" },
  { date: "2026-10-06", value: 5.269, note: "session close (Yahoo) · tenth straight close above 5%, down from the war's high close (5.311, Oct 5)" },
  { date: "2026-10-07", value: 5.277, note: "session close (Yahoo) · eleventh straight close above 5%" },
  { date: "2026-10-08", value: 5.231, note: "session close (Strategitz; Rio Times; Yahoo ^TNX bar) · twelfth straight close above 5%" },
  { date: "2026-10-09", value: 5.244, note: "session close (Yahoo ^TNX bar) · thirteenth straight close above 5%" },
  // Oct 12 (Columbus Day) — US Treasury cash market CLOSED (SIFMA holiday schedule);
  // the Yahoo ^TNX bar is a flat carryover (O=H=L=C=5.240), not a session. No point.
  // (The daily-update apply step re-added it on Oct 13 — removed again; the script
  //  can’t know about bond holidays, so re-check after every apply.)
  { date: "2026-10-13", value: 5.217, note: "session close (Yahoo ^TNX) · fourteenth straight close above 5% — the first cash close since Oct 9 (the market was closed Oct 12 for Columbus Day; the bar is a real session, not a flat carryover)" },
  { date: "2026-10-14", value: 5.19, note: "session close (Yahoo ^TNX) · fifteenth straight close above 5% — the above-forecast Sep CPI (3.7% YoY) kept yields near their highs; intraday high 5.33 (Yahoo bar), and Fed's Daly said further hikes were likely needed but saw no urgency for an October move (Reuters, Oct 14)" },
  { date: "2026-10-15", value: 5.089, note: "session close (Yahoo ^TNX) · sixteenth straight close above 5% — yields eased from their highs even with the hot Sep PPI (6.3% YoY, released this morning) and a 3% WTI rally; intraday low 5.04 (Yahoo bar), and the Fed's October-hike odds slipped to ~20% (OilPrice, Oct 15)" },
  { date: "2026-10-16", value: 5.098, note: "session close (Yahoo ^TNX) · seventeenth straight close above 5% — a normal Friday session; yields steady even with Brent at its highest settlement since May 19 and the strait attacks escalating (Yahoo, Oct 16)" },
  { date: "2026-10-19", value: 5.136, note: "session close (Yahoo, same-day) · eighteenth straight close above 5%" },
  { date: "2026-10-20", value: 5.117, note: "session close (Yahoo, same-day) · nineteenth straight close above 5%" },
  { date: "2026-10-21", value: 5.146, note: "session close (Yahoo, same-day) · twentieth straight close above 5%" },
  { date: "2026-10-22", value: 4.96, usDaily: true, note: "US Treasury daily par yield (official curve — per Treasury methodology, an interpolated estimate from indicative bid-side quotations, not actual transactions; Yahoo last trade 4.953, a CNBC-attributed wrap quoted 4.972) · first close below 5% after twenty straight above (Sep 23–Oct 21, official series) — safe-haven bond demand on the AI/tech stock selloff (Nasdaq's worst day since June) even as oil spiked (AP, Oct 22)" },
  { date: "2026-10-23", value: 4.99, note: "session close (Yahoo ^TNX 4.988; the official Treasury daily par CSV was unavailable at publication time) · second straight close below 5%" },
  { date: "2026-10-26", value: 4.986, note: "session close (Yahoo ^TNX) · third straight close below 5%" },
  { date: "2026-10-27", value: 4.993, note: "session close (Yahoo ^TNX) · fourth straight close below 5%" },
  { date: "2026-10-28", value: 5.045, note: "session close (Yahoo ^TNX) · back above 5% after four straight closes below it (Oct 22–27); first close above 5% since Oct 21 (5.146)" },
  { date: "2026-10-29", value: 4.989, note: "session close (Yahoo) · back below 5%" },
  { date: "2026-10-30", value: 4.929, note: "session close (Yahoo ^TNX) · second straight close below 5%; back below 4.95 after the Oct 28 bounce to 5.045" },
  { date: "2026-11-02", value: 4.894, note: "session close (Yahoo ^TNX) · third straight close below 5%" },
  { date: "2026-11-03", value: 4.952, note: "session close (Yahoo ^TNX) · fourth straight close below 5%" },
  { date: "2026-11-04", value: 4.894, note: "session close (Yahoo ^TNX) · fifth straight close below 5% — yields eased with the post-midterm oil rout (the Fed's H.15 constant-maturity value for Nov 4 is not yet posted as of the Nov 5 morning pass)" },
  { date: "2026-11-05", value: 4.837, note: "session close (Yahoo ^TNX) · sixth straight close below 5% — yields eased further as oil rebounded (the Fed's H.15 constant-maturity value for Nov 5 is not yet posted as of the evening pass)" },
  { date: "2026-11-06", value: 4.859, note: "session close (Yahoo ^TNX) · seventh straight close below 5% — yields edged up 2bp as the oil rout continued (the Fed's H.15 constant-maturity value for Nov 6 is not yet posted as of the Nov 7 morning pass)" },
  { date: "2026-11-09", value: 4.864, note: "session close (Yahoo ^TNX) · eighth straight close below 5% — yields little changed as oil sold off" },
  { date: "2026-11-10", value: 4.983, note: "session close (Yahoo ^TNX) · ninth straight close below 5% — up ~12bp on the day, after the above-expected October CPI release (the Fed's H.15 constant-maturity value for Nov 10 is not yet posted at the evening pass)" },
  { date: "2026-11-12", value: 5.103, note: "session close (Yahoo ^TNX) · back above 5% — first close above 5% since Oct 28 (5.045), ending the nine straight closes below it (Oct 29–Nov 10); up ~12bp. The Yahoo Nov 11 bar (4.998) is a carry, not a session — the US Treasury was closed for Veterans Day, so it is not plotted" },
  { date: "2026-11-13", value: 5.154, note: "session close (Yahoo ^TNX) · second straight close above 5% — up ~5bp on the day" },
  { date: "2026-11-16", value: 5.121, note: "session close (Yahoo ^TNX; O 5.139 / H 5.149 / L 5.109 / C 5.121, last trade 21:47 UTC) · third straight close above 5% — down ~3bp on the day as oil sold off" },
  { date: "2026-11-17", value: 5.103, note: "session close (Yahoo ^TNX; O 5.125 / H 5.152 / L 5.089 / C 5.103, last trade 19:59 UTC) · fourth straight close above 5% — down ~2bp on the day" },
  { date: "2026-11-18", value: 5.066, note: "session close (Yahoo ^TNX; O 5.113 / H 5.121 / L 5.052 / C 5.066) · fifth straight close above 5% — down ~4bp on the day as oil sold off on the inventory build" },
  { date: "2026-11-19", value: 5.052, note: "session close (Yahoo ^TNX; O 5.101 / H 5.107 / L 5.042 / C 5.052) · sixth straight close above 5% — down ~1.4bp on the day as crude held flat" },
  { date: "2026-11-20", value: 4.912, note: "session close (Yahoo ^TNX; O 4.98 / H 4.996 / L 4.906 / C 4.912, last trade 19:59 UTC) · back below 5%, down ~14bp on the day — ends the six straight closes above 5% (Nov 12–19); the fall tracked safe-haven demand in the AI-led global equity selloff (Reuters). Seeking Alpha's 10-year note closed at 4.92%" },
  { date: "2026-11-23", value: 4.918, note: "session close (Yahoo ^TNX; O 4.934 / H 4.982 / L 4.908 / C 4.918) · second straight close below 5% — up ~0.6bp on the day (the Fed's H.15 constant-maturity value for Nov 23 is not yet posted at this pass)" },
  { date: "2026-11-24", value: 4.904, note: "session close (Yahoo ^TNX; O 4.890 / H 4.920 / L 4.878 / C 4.904) · third straight close below 5% — down ~1.4bp on the day (the Fed's H.15 constant-maturity value for Nov 24 is not yet posted at this pass)" },
  { date: "2026-11-25", value: 4.848, note: "session close (Yahoo ^TNX; O 4.844 / H 4.856 / L 4.801 / C 4.848) · fourth straight close below 5% — down ~5.6bp on the day (the Fed's H.15 constant-maturity value for Nov 25 is not yet posted at this pass)" },
  { date: "2026-11-27", value: 4.936, note: "session close (Yahoo ^TNX; O 4.954 / H 4.956 / L 4.928 / C 4.936, last trade 20:59 UTC) · fifth straight close below 5% — up ~8.8bp on the day (the Fed's H.15 constant-maturity value for Nov 27 is not yet posted at this pass)" },
  // Nov 26 (Thanksgiving): US Treasury market closed — no close.
  { date: "2026-11-30", value: 4.923, note: "session close (Yahoo ^TNX; O 4.934 / H 4.984 / L 4.923 / C 4.923, last trade 21:00 UTC) · sixth straight close below 5% — down ~1.3bp on the day (the Fed's H.15 constant-maturity value for Nov 30 is not yet posted at this pass)" },
  { date: "2026-12-01", value: 5.054, note: "session close (Yahoo ^TNX; O 5.004 / H 5.060 / L 4.988 / C 5.054, last trade 19:59 UTC) · back above 5% — first close above 5% since Nov 19 (5.052), up ~13bp on the day on strong job-openings and manufacturing data (JOLTS and ISM, Dec 1; Babypips) — the same data that helped lift crude. (The Fed's H.15 constant-maturity value for Dec 1 is not yet posted at this pass)" },
  { date: "2026-12-02", value: 5.076, note: "session close (Yahoo ^TNX; O 5.048 / H 5.089 / L 5.044 / C 5.076, last trade 19:53 UTC) · second straight close above 5% — up ~2.2bp on the day as crude held its gains on the Hormuz mine claims (The Fed's H.15 constant-maturity value for Dec 2 is not yet posted at this pass)" },
  { date: "2026-12-03", value: 5.076, note: "session close (Yahoo ^TNX; O 5.024 / H 5.097 / L 5.020 / C 5.076) · third straight close above 5% — flat on the day (Dec 2 close 5.076) while crude fell on record US production (The Fed's H.15 constant-maturity value for Dec 3 is not yet posted at this pass)" },
  { date: "2026-12-04", value: 5.022, note: "session close (Yahoo ^TNX; O 5.078 / H 5.078 / L 4.996 / C 5.022) · fourth straight close above 5% — down ~5bp on the day (Dec 3 close 5.076) after the weak November employment report (−6,000 vs +90,000 expected), which 'cast doubt on whether the Fed would continue to raise rates next year' (Reuters; CNBC reported the 10-yr dipping 6bp to 5.016 intraday). (The Fed's H.15 constant-maturity value for Dec 4 is not yet posted at this pass)" },
  { date: "2026-12-07", value: 5.004, note: "session close (Yahoo ^TNX; O 5.004 / H 5.028 / L 4.996 / C 5.004) · fifth straight close above 5% — down ~1.8bp on the day (Dec 4 close 5.022) as crude fell to its lowest since Nov 13 on the IEA's surplus forecast (Reuters). (The Fed's H.15 constant-maturity value for Dec 7 is not yet posted at this pass)" },
  { date: "2026-12-08", value: 5.004, note: "session close (Yahoo ^TNX; C 5.004) · sixth straight close above 5% — flat on the day (Dec 7 close 5.004) ahead of the FOMC decision due Dec 9 at 2 p.m. ET, with Brent back above $90. (The Fed's H.15 constant-maturity value for Dec 8 is not yet posted)" },
  { date: "2026-12-09", value: 4.937, note: "session close (Yahoo ^TNX; C 4.937) · back below 5% — the first close under 5% since Nov 30, ending six straight closes above it; down 6.7bp on the day as the Fed raised rates 25bp to 4.00–4.25% (its second hike of 2026) and US oil stocks built more than expected (Reuters). (The Fed's H.15 constant-maturity value for Dec 9 is not yet posted)" },
  { date: "2026-12-10", value: 4.929, note: "session close (Yahoo ^TNX; C 4.929) · second straight close below 5% — down 0.8bp on the day (Dec 9 close 4.937). (The Fed’s H.15 constant-maturity value for Dec 10 is not yet posted)" },
  { date: "2026-12-11", value: 4.883, note: "session close (Yahoo ^TNX; O 4.905 / H 4.909 / L 4.853 / C 4.883) · third straight close below 5%, down about 5 basis points on the day. (The Fed’s H.15 constant-maturity value for Dec 11 is not yet posted)" },
  { date: "2026-12-14", value: 4.859, note: "session close (Yahoo ^TNX; O 4.881 / H 4.903 / L 4.843 / C 4.859) · fourth straight close below 5%, down about 2.4 basis points on the day (Dec 11 close 4.883) — the lowest close since Nov 25 (4.848%). (The Fed’s H.15 constant-maturity value for Dec 14 is not yet posted)" },
  { date: "2026-12-15", value: 4.839, note: "session close (Yahoo ^TNX; O 4.869 / H 4.879 / L 4.823 / C 4.839) · fifth straight close below 5%, down about 2.0 basis points on the day (Dec 14 close 4.859) — the lowest close since Nov 5 (4.837%). Backfilled: the Dec 15 bar was empty at the Dec 16 pass and has since been filled as a real session. (The Fed’s H.15 constant-maturity value for Dec 15 is not yet posted)" },
  { date: "2026-12-16", value: 4.895, note: "session close (Yahoo ^TNX; O 4.871 / H 4.911 / L 4.847 / C 4.895) · sixth straight close below 5% — up about 5.6 basis points on the day (Dec 15 close 4.839), the streak's first rise, as oil rebounded on the surprise crude draw and spreading tanker attacks. (The Fed’s H.15 constant-maturity value for Dec 16 is not yet posted)" },
  { date: "2026-12-17", value: 4.971, note: "session close (Yahoo ^TNX; O 4.951 / H 4.983 / L 4.939 / C 4.971) · seventh straight close below 5% — up about 7.6 basis points on the day (Dec 16 close 4.895), the streak's second straight rise and its highest close, as Brent settled 4% higher on the spreading tanker attacks. (The Fed’s H.15 constant-maturity value for Dec 17 is not yet posted)" },
  { date: "2026-12-18", value: 4.979, note: "session close (Yahoo ^TNX; O 4.979 / H 4.993 / L 4.975 / C 4.979) · eighth straight close below 5% — up about 0.8 basis points on the day (Dec 17 close 4.971), the streak's third straight rise and its highest close, as Brent settled 0.4% higher at $90.02 after the record tanker-attack day. (The Fed’s H.15 constant-maturity value for Dec 18 is not yet posted)" },
  { date: "2026-12-21", value: 5.010, note: "session close (Yahoo ^TNX; O 5.007 / H 5.032 / L 5.001 / C 5.010) · first close above 5% since Dec 8 (5.004), ending the eight-session streak below it — up about 3.1bp on the day (Dec 18 close 4.979); the session traded above 5% throughout (low 5.001). (The Fed’s H.15 constant-maturity value for Dec 21 is not yet posted)" },
  { date: "2026-12-22", value: 5.011, note: "session close (Yahoo ^TNX; O 5.022 / H 5.028 / L 5.003 / C 5.011) · second straight close above 5% — little changed on the day (Dec 21 close 5.010), the session ranging 5.003–5.028 and staying above 5% throughout. (The Fed’s H.15 constant-maturity value for Dec 22 is not yet posted)" },
  { date: "2026-12-23", value: 5.028, note: "session close (Yahoo ^TNX; O 5.022 / H 5.042 / L 5.011 / C 5.028) · third straight close above 5% — up about 1.7bp on the day (Dec 22 close 5.011), the highest close of the streak. (The Fed’s H.15 constant-maturity value for Dec 23 is not yet posted)" },
  { date: "2026-12-24", value: 5.028, note: "session close (Yahoo ^TNX; O 5.028 / H 5.036 / L 5.018 / C 5.028) · fourth straight close above 5% — unchanged on the day (Dec 23 close 5.028), the session ranging 5.018–5.036 and staying above 5% throughout. (The Fed’s H.15 constant-maturity value for Dec 24 is not yet posted)" },
  { date: "2026-12-28", value: 5.036, note: "session close (Yahoo ^TNX; O 5.024 / H 5.050 / L 5.009 / C 5.036) · fifth straight close above 5% — up about 0.8bp on the day (Dec 24 close 5.028), the highest close of the streak. The session ranged 5.009–5.050, staying above 5% throughout. (The Fed’s H.15 constant-maturity value for Dec 28 is not yet posted)" },
  { date: "2026-12-29", value: 5.064, note: "session close (Yahoo ^TNX; O 5.064 / H 5.076 / L 5.054 / C 5.064) · sixth straight close above 5% — up about 2.8bp on the day (Dec 28 close 5.036), the highest close of the streak. The session ranged 5.054–5.076, staying above 5% throughout. (The Fed’s H.15 constant-maturity value for Dec 29 is not yet posted)" },
  { date: "2026-12-30", value: 5.056, note: "session close (Yahoo ^TNX; O 5.085 / H 5.093 / L 5.048 / C 5.056) · seventh straight close above 5% — down about 0.8bp from Dec 29's 5.064. The session ranged 5.048–5.093, staying above 5% throughout. (The Fed’s H.15 constant-maturity value for Dec 30 is not yet posted)" },
];
export const treasuryPreWar = 3.97; // week of Feb 27, before the closure
export const treasuryTestLevel = 4.8; // "the high reached in January 2025" — the level strategists watch (CNBC, Sep 7)

// ---- US CPI, % year-over-year, monthly ----
// Jan–Jul: official BLS annual changes, all reported. Pulled from the BLS API (series
// CUUR0000SA0 — "All items, U.S. city average, all urban consumers, not seasonally
// adjusted" — 12-mo pct change), which reproduces every news-reported value (May 4.2,
// Jun 3.5, Jul 3.4, etc.). Jan–Feb were previously computed from the FRED index
// (2.39/2.43); the official series gives 2.39/2.41, so the computed flag is gone and
// all points are filled. Aug 2026 print due Sep 11 — re-pull CUUR0000SA0 and append.
export interface CpiPt {
  date: string;
  value: number;
  computed?: boolean;
}
export const cpiYtd: CpiPt[] = [
  { date: "2026-01-31", value: 2.39 },
  { date: "2026-02-28", value: 2.41 },
  { date: "2026-03-31", value: 3.3 },
  { date: "2026-04-30", value: 3.8 },
  { date: "2026-05-31", value: 4.2 },
  { date: "2026-06-30", value: 3.5 },
  { date: "2026-07-31", value: 3.4 },
  { date: "2026-08-31", value: 3.4 },
  // Sep 2026: BLS release Oct 14 — 3.7% YoY (+0.6% MoM), ahead of the ~3.6% consensus;
  // core 2.6% YoY (+0.3% MoM seasonally adjusted, was 2.4% YoY). Gasoline +34% YoY (BLS). BLS index 336.94.
  { date: "2026-09-30", value: 3.7 },
  // Nov 2026: BLS release Dec 10 (USDL-26-1764) — 3.7% YoY; −0.1% MoM SA, the first monthly
  // decline since June, on gasoline −8.6% for the month (the largest single contributor);
  // core +0.2% MoM, 2.9% YoY; energy +13.9% YoY. The Oct 2026 annual rate remains
  // UNPUBLISHABLE: October 2025 data was unavailable during the government shutdown.
  { date: "2026-11-30", value: 3.7 },
];
export const fedCpiTarget = 2.0;

// ---- US PPI (final demand), % year-over-year, monthly ----
// BLS PPI release Table A: "Change in final demand from 12 months ago (unadj.)" —
// all official reported values, no computation. Jul 4.9 and Aug 5.6 per the Oct 15 release
// (revised from 4.8 / 5.4 as first reported); Sep 6.3 released Oct 15 — the largest 12-mo
// increase since Dec 2022 (6.4); the +1.3% month is the largest since Mar 2022 (1.7%); goods
// +2.6% (largest since the series began, Dec 2009), energy +10.8%, gasoline +20.3% (BLS).
// RESOLVED Sep 10 via the BLS API: these are exactly the official 12-mo pct changes of
// series WPUFD4 ("Final demand, not seasonally adjusted"); the Sep 10 release values matched
// the wire to the decimal. FRED's PPIACO is simply a different series, which is why it never
// reconciled. BLS-reported values were authoritative all along. See research/2026-09-10.md.
export const ppiYtd: CpiPt[] = [
  { date: "2026-01-31", value: 3.1 },
  { date: "2026-02-28", value: 3.4 },
  { date: "2026-03-31", value: 4.3 },
  { date: "2026-04-30", value: 5.7 },
  { date: "2026-05-31", value: 5.9 },
  { date: "2026-06-30", value: 5.6 },
  { date: "2026-07-31", value: 4.9 },
  // Aug 2026: revised 5.6 → 5.5 in the Nov 13 release (12-mo recomputed on the
  // revised index; verified from index values 157.673 vs 149.466 = 5.49).
  { date: "2026-08-31", value: 5.5 },
  // Sep 2026: BLS release Oct 15 — 6.3% YoY (unadj. 12-mo), largest since Dec 2022;
  // +1.3% MoM SA, largest since Mar 2022. BLS index 159.613 (revised to 159.535 in
  // the Nov release; 12-mo unchanged at 6.3).
  { date: "2026-09-30", value: 6.3 },
  // Oct 2026: BLS release Nov 13 — 6.5% YoY preliminary (index 160.248, WPUFD4); REVISED
  // to 6.3% (index 159.923) in the Dec release (bls-2026-11, retrieved Dec 15) — applied
  // per the Dec 22 user decision. +0.3% MoM SA. Core (ex food, energy, trade) +4.9% YoY.
  // At 6.3% Oct ties Sep — both the largest annual gains since Dec 2022 (6.4).
  { date: "2026-10-31", value: 6.3 },
  // Nov 2026: 5.7% YoY (WPUFD4 final demand), −0.1% MoM SA (WPSFD4 159.931 → 159.731;
  // the −0.5% figure is the unadjusted index change, 159.923 → 159.184); BLS index 159.184.
  // (The Oct 6.5 → 6.3 revision flagged at the Dec 19 review was applied Dec 22 — see the Oct point.)
  { date: "2026-11-30", value: 5.7 },
];

// ---------- Streaks (derived, Oct 5) ----------
// The "NNth straight …" sub-lines, headings, and aria fragments used to be typed by
// hand each pass. Count backwards from the last point; a streak is consecutive
// points (no gaps allowed — the arrays are strictly increasing dates) on one side
// of a threshold. wordNum/wordNumOrdinal above give the phrasing.
// Ordinal word. n >= 1 required (callers branch on zero before calling — a zero streak
// must get its own sentence, never ordinal(0)). The 1-19 forms are irregular enough to
// table (fifth, eighth, ninth, twelfth); 20+ combines the tens word with the unit
// ordinal (twenty-fifth) or takes "th" (thirtieth, fortieth).
const UNIT_ORDINALS = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth",
  "eleventh", "twelfth", "thirteenth", "fourteenth", "fifteenth", "sixteenth", "seventeenth", "eighteenth", "nineteenth"];
export const ordinal = (n: number) => {
  if (n < 1) return `${n}th`; // caller bug — surface it in output, never "undefined"
  if (n < 20) return UNIT_ORDINALS[n - 1];
  if (n < 100) {
    const last = n % 10, tens = TENS[Math.floor(n / 10)];
    // 20/30/… drop the "y" and take "ieth": twenty → twentieth, thirty → thirtieth
    return last ? `${tens}-${UNIT_ORDINALS[last - 1]}` : `${tens.slice(0, -1)}ieth`;
  }
  return `${n}th`;
};
// consecutive closes above `threshold`, ending at the latest point
export const aboveStreak = (pts: { value: number }[], threshold: number) => {
  let n = 0;
  for (let i = pts.length - 1; i >= 0; i--) if (pts[i].value > threshold) n++; else break;
  return n;
};
// consecutive readings below `threshold`, ending at the latest point
export const belowStreak = (pts: { value: number }[], threshold: number) => {
  let n = 0;
  for (let i = pts.length - 1; i >= 0; i--) if (pts[i].value < threshold) n++; else break;
  return n;
};
// 10-yr: consecutive session closes above 5% (the "eighth straight close above 5%" copy)
export const treasuryAbove5Streak = aboveStreak(treasury10y, 5);
// refinery utilization: consecutive weeks below 95% (the "second straight week" heading)
export const refineryBelow95Streak = belowStreak(usRefineryUtil2026, 95);
// 10-yr points that are Yahoo session closes, not FRED — the panel's source sub-line
// lists them (was a hand-typed date list; it went stale for the same reason wtiNonFred did)
export const treasuryNonFred = treasury10y.filter((p) => !p.fred).map((p) => p.date);
// 10-yr points that are US Treasury daily par yields (not FRED, not Yahoo) — the
// panel's source sub-line and the tooltip label these separately (Oct 22 onward)
export const treasuryUsDaily = treasury10y.filter((p) => p.usDaily).map((p) => p.date);
// same for WTI — the tooltip source label ("front-month futures close" vs "FRED weekly spot")
export const wtiNonFred = wtiWeekly.filter((p) => !p.fred).map((p) => p.date);

// ---------- UKMTO maritime incidents (attack-frequency chart, Oct 5) ----------
// UKMTO (UK Maritime Trade Operations) numbers each confirmed incident sequentially
// FOR THE YEAR ("NNN-26" = the NNNth confirmed incident of 2026) — the first three
// reports predate the war (the official "incidents since 28 Feb" list starts at #4;
// JMIC Monthly Statistics Mar 2026 puts the last pre-war incident on Feb 17). Its
// "Recent Incidents" page (ukmto.org/recent-incidents) is a SLIDING WINDOW (roughly
// the last 96 days) — the chart plots the window we
// captured on 2026-10-05 (via a web reader; ukmto.org is Cloudflare-blocked from
// this box), and the raw entries are kept here so the series survives the page
// scrolling and future passes can diff the page against this array.
// type is UKMTO's own classification: attack / hijack / attempted boarding /
// advisory / suspicious activity.
// EXTENDING THE SERIES: the page slides, but this array is CUMULATIVE — each pass
// fetches the page, keeps everything already here, appends entries with numbers
// beyond the current max, and updates ukmtoCoverageEnd to the capture date, even
// on quiet days. Keep ukmtoCoverageStart fixed and update the caption date.
// (When the bar count gets unwieldy, trim the plot to a recent span with a caption
// note — do not trim the array.)
// Caveats (also in the chart caption):
//  - the window starts at #78 on Jul 1 → 77 reports preceded it (3 pre-war,
//    the rest Feb 28 – Jun 30);
//  - report numbers #99, #100, #125 are NOT shown on the page; JMIC Update 080
//    (Aug 4) records Egyptian authorities confirming #99/#100 as "likely UAV
//    maritime attacks", so the attack counts may understate by up to 2 (all three
//    would be attacks in that case);
//  - UKMTO only counts incidents it can verify through primary sources and says
//    other strikes probably go unreported.
// #166–#169 are time-late reports (published Oct 12; payload archived
// research/data/ukmto/ukmto-all-2026-10-13T0547Z.json). Rule: UKMTO's explicit
// incident date wins; otherwise the report-logged date stands. #166's report
// body states "Incident Date: 11 Oct 2026" → Oct 11. #167–#169 carry no explicit
// incident date in the body (the API's utcDateOfIncident is the registration
// time) → Oct 12 as logged; the wire (Maritime Executive) places all four on Oct 11.
// #172/#173: the API's utcDateOfIncident says Oct 14 (14:10/14:21 UTC), but the
// ORIGINAL UKMTO warnings print "Incident Date: 13 OCT 2026" (1640/1700 UTC) — and the
// API's own utcDateCreated (Oct 14 13:13/13:23 UTC) PREDATES its claimed incident
// times, which is impossible. The warnings are the primary source; the API field is
// wrong. Rows date the INCIDENT (Oct 13), not the report issuance (Oct 14, time-late).
// Originals archived: research/sources/ukmto-2026-10-14-review/ (PDFs + provenance).
// #180 (Oct 21 fetch): UKMTO WARNING 180-26, time-late report — tanker struck by an
// unknown projectile 30NM southeast of Al Faw, Iraq (northern Arabian Gulf), 20 Oct
// 1830 UTC (explicit "Incident Date: 20 Oct 2026" in the body); crew safe, no reported
// damage/environmental impact. Registered Oct 21 10:26 UTC. (QC Intel's "near Duqm"
// headline is a misplacement — the UKMTO record says Al Faw; primary source wins.)
// 28082035: an ADVISORY-SCHEME slot (advisories carry both a sequential number
// and a separate large ID — the Oct 10 tanker-and-military-forces advisory is #163
// in the sequential scheme and 28082035 in the advisory scheme; same sitecoreId
// 996a55c6). Oct 21 fetch: the API REPURPOSED the 28082035 slot to hold UKMTO
// WARNING 179-26: tanker struck by an unknown projectile 11NM west of Bukha, Oman
// (Strait of Hormuz), 21 Oct 0145 UTC (explicit in body), fire extinguished, at
// anchor, all crew safe (sitecoreId e89b2678). Mirrored here as attack/2026-10-21;
// the internal warning number 179-26 explains the publicly missing #179. The
// advisory itself still stands, as #163.
// Oct 22 follow-up: the API DROPPED the 28082035 slot and re-issued the identical
// record (same sitecoreId e89b2678, same created timestamp Oct 21 12:07 UTC) under
// the sequential number #179. The Oct 22 run then appended #179 as a "new"
// incident and the Bukha attack was double-counted (rows 179 and 28082035). The
// attack is counted ONCE, under #179; the 28082035 row was removed Oct 22 (see
// log 2026-10-22, "Data corrections"). The Oct 10 advisory was withdrawn by
// UKMTO itself; its payload remains in the archive.
// Dec 17 follow-up (same pattern): the API DROPPED the 28082035 slot again and
// re-issued the Ras Al Khafji attack (sitecoreId ec691e99, Warning 248-26, Dec 16
// 05:55 UTC) under the sequential number #248. The Dec 16 pass had appended it as
// 28082035 (excluded from the chart's attack count, which skips num >= 100000);
// the Dec 17 run flagged the re-slot and did NOT append. Reconciled Dec 17: the
// attack is counted ONCE, under #248 (it re-enters the weekly attack count for the
// week of Dec 14–20, which it always belonged to); the 28082035 row was removed
// and the sidecar canonical moved to 248 (alias 28082035 recorded).
// #187: UKMTO RECLASSIFIED it from "suspicious activity" to "attack" in the API
// (Oct 31 fetch; the Oct 30 payload still shows the earlier type). UKMTO WARNING
// 187-26; the coverage identifies the vessel as the Panamanian-flagged tanker
// Louise 1, struck by two limpet mines ~25NM NE of Khasab (GlobalSecurity Day
// 246, Oct 31); the updated warning says the fire was extinguished and the
// vessel resumed its voyage — an attack, not a loss. #188/#189 (both published
// Oct 30): #188 = projectile hit on an unnamed vessel 40NM south of Lavan
// Island (fire onboard, crew safe); #189 = time-late projectile hit on a crude
// tanker outbound in the strait — its incident DATE is 2026-10-28: UKMTO
// Warning 189-26's PDF face states incident date 28 October 2026, time TBC,
// source Verified (PDF transcription: REGULAS SHIPPING, Oct 31; Iran
// International restates the same date). The API's utcDateOfIncident
// (2026-10-30T20:11Z) is the registration time of the time-late report, not
// the incident time (same pattern as the #166–#169 precedent above). Same
// weekly bin (Oct 26–31) either way. ukmto-fetch.mjs suppresses the expected
// flag for this exact pair via RECONCILED_DATES (added Dec 8, after the Dec 8
// pass wrongly applied the API registration date); the row stands at
// 2026-10-28 per the warning PDF and must not be "fixed" back to Oct 30.
// The
// Panamanian-flagged crude tanker RITI (IMO 9249075) had its 25 crew evacuated
// by Oman on Oct 30 while burning — the strongest loss candidate, but no
// confirmed sinking yet (tanker-loss input stays at 1 until confirmed).
// #190 (Oct 31): a dhow boarded by unauthorised personnel in the Indian Ocean
// (Gulf of Aden area, 9.9N 53.05E) — a piracy/PAG concern, NOT a Hormuz attack;
// it still counts in the cumulative array. (Nov 1 fetch, payload archived at
// research/data/ukmto/ukmto-all-20261101T134818Z.json.) Nov 2 fetch: the API
// reclassified the entry "suspicious activity" → "hijack" — adopted (primary
// source wins; payload research/data/ukmto/ukmto-all-20261102T133612Z.json).
// #191/#192: Vanguard Tech identifies the vessels as Selat Storm (reported
// partially sinking) and Largo Atom (reported loss of power), via Maritime
// Executive, Nov 1 article updated with the overnight tanker report. UKMTO
// does not name either vessel. #192 DATE EXCEPTION (resolved Nov 2, per
// review-2026-11-02.md): the API's structured utcDateOfIncident field says
// Nov 2 01:36 UTC (4 min before the warning's creation — a receipt time, not
// the incident), but the face of Warning 192-26 gives incident date 1 Nov
// 2026, time 2347 UTC, source Master — corroborated by two independent
// accounts of the PDF (regulasshipping transcription; Defense & Tech citing
// UKMTO). Incident-date-over-registration policy applies (same as #189):
// row stands at 2026-11-01. This crosses the Monday weekly boundary — the
// Oct 26–Nov 1 bar is 7 (with #193), the Nov 2–8 bar 0.
// #193 DATE EXCEPTION (resolved Nov 2 evening): the API's utcDateOfIncident
// says Nov 2 18:47 UTC — 2 minutes before the warning's creation (18:49),
// a registration timestamp for a time-late report (same pattern as
// #166–#169, #189, #192). Warning 193-26 covers this Lima incident — UKMTO's
// own @UK_MTO post (Nov 2) is labeled "UKMTO WARNING 193-26", so the API
// body's "192-26" label is a UKMTO copy-paste error. Two wire accounts of
// the warning date the incident 20:20 UTC Sunday, Nov 1 (Arab Times, Nov 2:
// "In Warning 193-26, UKMTO said it received a report of the incident at
// 2020 UTC on Nov 1"; Anadolu, Nov 2: "at 2020GMT Sunday"). Incident-date-
// over-registration policy applies: row stands at 2026-11-01. ukmto-fetch.mjs
// suppresses the expected flag for this exact pair via RECONCILED_DATES
// (added Dec 8, after the Dec 8 pass wrongly applied the API registration
// date); do not "fix" the row back to Nov 2.
// #194 (RE-SLOTTED Nov 3 — confirmed in the evening fetch): the Al Jusufi
// attack first appeared in the advisory-scheme slot 28082035 (morning fetch;
// incident 2026-11-02 11:05 UTC per the API); UKMTO re-issued it as #194
// (same sitecoreId 94af9191). Counted ONCE, here as #194 — do not double-
// count (Oct 22 Bukha precedent: e89b2678, #179, previously held the slot).
// At re-slot the API OVERWROTE utcDateOfIncident with the registration
// timestamp (Nov 3 13:16 UTC); the incident date stays 2026-11-02.
// UKMTO WARNING 194-26: Indian-flagged dhow MSV Al Jusufi, strait — one crew
// member died, 13 rescued (India says Omani Coast Guard; UKMTO's warning says
// Royal Navy of Oman); vessel's status unknown.
// #195 (Nov 3 evening): tanker struck by two unidentified projectiles in the
// engine room, 14NM northeast of Lima, Oman (Xinhua/Times of Israel/Arab
// Times). API incident time 21:06 UTC is a registration timestamp (wires: 19:00
// GMT); same calendar day either way — row stands at 2026-11-03.
// #196: UKMTO issued the report Nov 5 for a tanker struck by two projectiles
// 50NM north of Madinat ash Shamal, Qatar (26°23'N 51°01'E). Reuters/AP date
// the incident to Nov 4, 23:20 UTC; the saved API's utcDateOfIncident field
// instead says Nov 5, 08:00 UTC. Use Nov 4 per the time printed in reporting;
// crew status, damage, and environmental impact remain unconfirmed.
// Nov 5 flag re-confirmation: the API re-flagged #189/#192/#193/#194 with the
// SAME registration timestamps as every prior pull (unchanged fields, no body
// edits) — all four rows stand at their adjudicated incident dates above; the
// flags are EXPECTED, not new re-classifications.
// NOTE: keep this array's body to entry lines only — ukmto-fetch.mjs parses each line
// strictly and rewrites the whole array on --apply, so inline comments would break it.
// #202: the payload's type field lags its own body — the Nov 13 archived payload's
// UPDATE 001 says confirmation that the tanker "was struck with an unknown
// projectile… re-classified as an Attack" (research/data/ukmto/ukmto-all-20261113T131557Z.json).
// Adopted as attack Nov 13 (precedent: #187); the fetch script will flag, not
// auto-apply, the API's lagging type.
// #210 (Nov 17): "Attempted Boarding" (UKMTO level 2) — a piracy-type incident
// in the Gulf of Aden (50NM SW of Al Mukalla, Yemen — a skiff repelled after
// warning shots, no casualties), NOT a conflict attack in the strait: it does
// not count in the weekly attack bars (which tally type "attack" only).
// Manual add, Nov 17 evening pass — ukmto-fetch.mjs refused auto-apply on the
// then-unknown type (correct behavior). The type was added to the site's
// vocabulary in the evening post-review (TS union here, ukmto-fetch.mjs
// KNOWN_TYPES, the test template, and the UkmtoChart copy), so the API's
// classification is carried verbatim and the next fetch will not flag it.
// Payload archived: research/data/ukmto/ukmto-all-20261117T1625S.json.
// #225 (Nov 29 fetch): the Nov 28 hijack first appeared under the advisory-scheme
// slot 28082035 (sitecoreId bf775019-4101-4a1e-904b-b38eff9cb0d7) and was
// appended under that slot. The Nov 29 API re-slotted the identical record
// (same sitecoreId) to sequential #225 — the second such re-slot (see the
// #179/28082035 history above). The row now carries #225; the stale 28082035
// slot was dropped, so the hijack is counted ONCE. Type carried as reported
// ("Hijack"), per the rule that the API classification is verbatim. Payload
// archived: research/data/ukmto/ukmto-all-20261129T*.json.
// #228 (Dec 1 fetch): TIME-LATE report — the API's utcDateOfIncident
// (2026-11-30T14:20Z, ~6 min after utcDateCreated) is a registration
// timestamp; the face of Warning 228-26 gives incident date 27 Nov 2026,
// 2018 UTC: a tanker struck by an unknown projectile 6NM north of Khasab,
// Oman, on an outbound transit; no casualties or environmental impact.
// Incident-date-over-registration policy applies (same pattern as #166–
// #169, #189, #192–#196): the row stands at 2026-11-27. The Dec 1 pass
// first appended it at the API's placeholder date (2026-11-30); corrected
// Dec 1 after the external review asked for the raw payload, which was
// then archived: research/data/ukmto/ukmto-all-20261201T*.json.
// #249 (Dec 18 fetch): RECLASSIFIED — the API re-issued Warning 249-26 with
// UPDATE 001: "UKMTO has reclassified this incident to an Attack." The row's
// type changes to "attack"; the DATE stands at 2026-12-16 (the incident —
// projectile debris falling on ships at the Fujairah anchorage — occurred
// Dec 16 15:28 UTC; the API's re-issued utcDateOfIncident, Dec 17 16:54, is
// the reissuance/registration time of the update, same pattern as #166–#169,
// #189, #192–#196, #228). The reclassification moves the Dec 14–20 weekly
// attack count from 12 to 13. RECONCILED_DATES in ukmto-fetch.mjs carries
// the pair (local 2026-12-16 / API 2026-12-17) so the next fetch does not
// re-flag it. Payload: research/data/ukmto/ukmto-all-20261218T*.json.
// #250 (Dec 18 fetch): UPDATE 001 (Dec 17 20:06 UTC) — "UKMTO has been
// informed the Tanker has not sunk. The vessel remains on fire and 4 crew
// members reported as missing." The Lilac sinking reports (AP, Lloyd's List,
// UKMTO's original warning) are revised: the vessel remains afloat. The row
// stands (attack, Dec 16 — the incident date; the API's re-issued date,
// Dec 17 20:06, is the update's registration time); RECONCILED_DATES carries
// the pair. Tanker-loss model input: back to 1 — no confirmed loss (the RITI
// precedent above: a burning vessel stays at 1 until a sinking is confirmed).
// #271/#272 (Dec 27 fetch): #272 is explicitly a "time late report" (UKMTO's
// text); for both, the API's utcDateOfIncident (#271 2026-12-27T07:33Z,
// #272 2026-12-27T08:02Z) is a registration-time placeholder — as with
// #228/#249/#250 — not the incident date. The API text carries no incident
// time; the warning PDFs are Cloudflare-gated from this box and were not
// read. The incident times come from GlobalSecurity's Dec 27 edition: #271
// struck 2245 GMT Dec 26 — a tanker 69NM NE of Al Jubail per UKMTO's report
// text ("the Master of the Tanker reported..."; the API's vesselType field
// says "Cargo"), engine room hit, fire on the upper deck, crew safe,
// reported by the ship's master; #272 struck 1918 GMT Dec 25 — a tanker in
// the Strait of Hormuz (26.38N 56.45E), the late report the Dec 26 edition
// did not include; its time is close to Iran's navy's Dec 25 mine claims
// (1810-1915 GMT) but the master reported a projectile and the ship
// continued, and whether the two describe one event could not be
// established. (The timestamp gap alone is not the proof — #269/#270 carry
// similar gaps yet keep their API dates; the correction rests on the
// reported incident times.) Incident-date-over-
// registration policy applies (same pattern as #166–#169, #189, #192–#196,
// #228, #249/#250): the rows stand at 2026-12-26 (#271) and 2026-12-25
// (#272). RECONCILED_DATES in ukmto-fetch.mjs carries both pairs so the next
// fetch does not re-flag them. No confirmed sinking in either — the
// tanker-loss model input stays 1. Payload:
// research/data/ukmto/ukmto-all-20261227T*.json.
// #273/#274 (Dec 28 fetch): two more tanker attacks, both with all crew
// safe. #273 — a tanker struck by an unknown projectile 18NM NE of Khasab,
// Oman, whilst transiting the Strait of Hormuz inbound; incident
// 2026-12-27T21:22Z per the API's utcDateOfIncident, created 184s later;
// the API date is kept (the text does not call it time-late, and no
// conflicting incident time has been found) — recheck against GlobalSecurity
// Day 304 when it posts; all crew safe, no environmental impact. #274 — a tanker struck by
// an unknown projectile in the Strait of Hormuz whilst transiting outbound;
// UKMTO's text explicitly calls it a "time-late report"; incident
// 2026-12-26T06:00Z per the API's utcDateOfIncident, created 2026-12-28T07:04Z
// (49h later), so the API date is the genuine incident time (unlike
// #271/#272's registration-time placeholders) — no reconciliation needed;
// all crew safe, the vessel continued, no environmental impact. Both rows
// stand at their API dates (no RECONCILED_DATES entries needed). No
// confirmed sinking in either — the tanker-loss model input stays 1.
// Separately (not a new UKMTO entry): the tanker MT AL TARF
// (Nicaragua-flagged, 13 Indian crew) was struck by a projectile at
// anchorage off Shinas / N of Sohar (Gulf of Oman) on 24 Dec 2026. India's
// MEA dates the attack 24 Dec 2026 and the IMO confirmed 2 crew dead +
// 3 injured (Dec 27-28 coverage) — a casualty confirmation for #268's
// earlier "multiple casualties" (UKMTO never names vessels; the
// identification is by date + anchorage + casualty match, and the nearby #267
// — also off Shinas on Dec 24 — is excluded: UKMTO's update confirms the
// tanker was not struck, the impact having been to an attached tug). The Al
// Tarf was
// damaged but did NOT sink, so the tanker-loss input stays 1. Payload:
// research/data/ukmto/ukmto-all-20261228T*.json.
// #275-#278 (Dec 29 fetch): four more tanker attacks — three on Dec 28
// (#275, #276, #278) and one on Dec 29 (#277). #275 — a tanker completing an
// outbound transit of the Strait of Hormuz struck on the starboard side of
// the bridge by an unknown projectile 9NM east of Kumzar, Oman; UKMTO's text
// explicitly calls it a "time-late report"; incident 2026-12-28T10:10Z per
// the API's utcDateOfIncident, created 6h34m later; ONE CREW MEMBER INJURED;
// the vessel continued under its own power, no environmental impact (matches
// GlobalSecurity Day 305 / UKMTO warning 275-26). #276 — a verified source
// reported a tanker within the Strait of Hormuz struck by an unknown
// projectile whilst conducting an outbound transit 7NM north of Khasab, Oman;
// incident 2026-12-28T21:37Z, created 6m later (prompt), so the API date is
// the genuine incident time; crew safe, no environmental impact (matches
// warning 276-26, though GlobalSecurity Day 305 printed 1818 GMT for it —
// the API is authoritative). #277 — a tanker 42NM south of Al Faw, Iraq
// (NORTHERN ARABIAN GULF, not the strait itself) reported an unknown
// projectile exploding in close proximity to the starboard side; incident
// 2026-12-29T10:55Z, created 49m later; no damage, casualties or
// environmental impact — the only entry dated Dec 29, postdating GlobalSecurity
// Day 305's 0500 ET cutoff. #278 — UKMTO's text explicitly calls it a
// "time-late report"; a tanker completing an outbound transit struck on the
// port side by an unknown projectile in the Strait of Hormuz, causing a FIRE
// onboard that was extinguished; incident 2026-12-28T18:32Z, created 18h22m
// later, so the API date is the genuine incident time; no casualties or
// environmental impact; published after GlobalSecurity Day 305's cutoff (created
// 2026-12-29T12:54Z). All four rows stand at their API dates (no
// RECONCILED_DATES entries needed). None is a confirmed sinking or CTL (#275
// injured 1; #278's fire was extinguished; #277 no damage; #276 crew safe),
// so the tanker-loss model input stays 1. Payload:
// research/data/ukmto/ukmto-all-20261229T*.json.
// Separately (not matched to a UKMTO entry — UKMTO does not name vessels, and
// separately and does not sum them): the Antigua-and-Barbuda-flagged Ocean
// Freedom was hit by a drone in the strait on 28 Dec; ONE Indian crew member
// (Tudar Bellarmine Fernando) died of his injuries (India announced it 29
// Dec; the vessel had 17 Indian crew, 16 safe; diverted to Khor Fakkan, UAE;
// India's MEA condemned the attack but did not attribute it). And Nakilat's
// Qatari LNG carrier Bu Samra was struck by several "unidentified objects"
// in the strait on 28 Dec — damaged, no crew injuries, pollution checks under
// way (December's fourth Qatari gas-carrier incident, after Al Shamal on
// 22 Dec). The IRGC Navy claimed early 29 Dec that three tankers caught fire
// after hitting mines (one north of Khasab, two in the west of the strait)
// on "unauthorized" routes — UNVERIFIED; JMIC has not confirmed and attributes
// the documented attacks to projectiles, not mines. #273 recheck: the
// GlobalSecurity Day 304 edition (the source type that corrected #271/#272)
// could not be fetched on 29 Dec (the day page was unavailable), so #273's
// API date (2026-12-27T21:22Z) stands as the default; it will be corrected
// if a later edition conflicts.
// #279-#282 (Dec 30 fetch): two tanker strikes, one car-carrier strike, and
// one pirate hijack. #279 — a tanker conducting an INBOUND transit of the
// Strait of Hormuz struck by an unknown projectile just east of the Musandam
// tip, Oman (26.348N 56.595E); incident 2026-12-29T22:01Z per the API's
// utcDateOfIncident, created 4m45s later (prompt); crew safe, no environmental
// impact (matches GlobalSecurity Day 306 / UKMTO warning 279-26, though GS
// printed 2030 GMT for it — the API is authoritative per the #276 precedent).
// #280 — a tanker at the Jazan refinery, Saudi Arabia (Southern Red Sea,
// 17.267N 42.333E) struck by an unknown projectile; incident 2026-12-30T03:25Z
// per the API, created 7m29s later (prompt); crew safe, no environmental impact
// (matches warning 280-26; GlobalSecurity Day 306 / the warning printed 0146
// GMT — the API is authoritative). The Jazan refinery processes 400,000 b/d;
// the hit came hours after the Houthis called on ships to stay away from seven
// Saudi Red Sea ports (Jeddah, Yanbu, Jazan and NEOM among them) and declared
// them a "theatre of military operations". #281 — a CAR CARRIER (vehicle
// carrier) hit by an unknown projectile causing a FIRE onboard 5NM east of
// Fujairah, UAE (Gulf of Oman, 25.183N 56.45E); incident 2026-12-30T07:00Z,
// created 2h0m later (third-party source); not in GlobalSecurity Day 306
// (created about an hour before its 0500 ET cutoff); not a tanker, no confirmed sinking. #282 —
// UKMTO's text explicitly calls it a "time-late report"; a fishing DHOW boarded
// and seized by 8 armed persons believed to be pirates off Durdura, Somalia
// (Somali Basin, 8.55N 50.4E); incident 2026-12-29T11:00Z, created 23h32m
// later. This is SOMALI PIRACY — unrelated to the Iran/Hormuz conflict, not a
// tanker, and no conflict actor is implicated. All four rows stand at their API
// dates (no RECONCILED_DATES entries needed). None is a confirmed tanker sinking
// or CTL (#279/#280 crew safe; #281 a car carrier with a fire, no confirmed
// sinking; #282 a dhow hijack), so the tanker-loss model input stays 1. Payload:
// research/data/ukmto/ukmto-all-20261230T*.json. Separately (not matched to a
// UKMTO entry): the IRGC Navy claimed early 30 Dec that two MORE tankers had
// exploded and burned (one near Musandam, one west of the strait); with the three
// it claimed early Dec 29 that brings its announced total to six in little over a
// day — though the itemized claims add to only five — UNVERIFIED; UKMTO confirmed only
// one strike in the strait during the window (#279) and attributed the attacks
// to a projectile, not mines. The Houthi-run health ministry said a 28 Dec air
// strike on Mocha (Yemen) killed 37 and wounded 12; the Saudi-led coalition said
// it shot down two Houthi drones and two cruise missiles and struck assembly
// workshops on 30 Dec. #273 recheck: the GlobalSecurity Day 304 edition still
// returns HTTP 404 on 30 Dec, so #273's API date (2026-12-27T21:22Z) stands as
// the default.
export const ukmtoIncidents: { num: number; type: "attack" | "hijack" | "attempted boarding" | "illegal boarding" | "advisory" | "suspicious activity"; date: string }[] = [
  { num: 77, type: "illegal boarding", date: "2026-07-01" },
  { num: 78, type: "suspicious activity", date: "2026-07-01" },
  { num: 79, type: "attack", date: "2026-07-05" },
  { num: 80, type: "attack", date: "2026-07-06" },
  { num: 81, type: "attack", date: "2026-07-07" },
  { num: 82, type: "attack", date: "2026-07-07" },
  { num: 83, type: "attack", date: "2026-07-11" },
  { num: 84, type: "suspicious activity", date: "2026-07-13" },
  { num: 85, type: "attack", date: "2026-07-13" },
  { num: 86, type: "attack", date: "2026-07-14" },
  { num: 87, type: "attack", date: "2026-07-14" },
  { num: 88, type: "attack", date: "2026-07-17" },
  { num: 89, type: "advisory", date: "2026-07-17" },
  { num: 90, type: "hijack", date: "2026-07-17" },
  { num: 91, type: "advisory", date: "2026-07-17" },
  { num: 92, type: "attack", date: "2026-07-19" },
  { num: 93, type: "attack", date: "2026-07-19" },
  { num: 94, type: "attack", date: "2026-07-20" },
  { num: 95, type: "attack", date: "2026-07-22" },
  { num: 96, type: "advisory", date: "2026-07-25" },
  { num: 97, type: "suspicious activity", date: "2026-07-24" },
  { num: 98, type: "advisory", date: "2026-07-27" },
  { num: 101, type: "attack", date: "2026-08-01" },
  { num: 102, type: "attack", date: "2026-08-01" },
  { num: 103, type: "advisory", date: "2026-08-02" },
  { num: 104, type: "attack", date: "2026-08-03" },
  { num: 105, type: "attack", date: "2026-08-05" },
  { num: 106, type: "attack", date: "2026-08-05" },
  { num: 107, type: "advisory", date: "2026-08-05" },
  { num: 108, type: "attack", date: "2026-08-08" },
  { num: 109, type: "advisory", date: "2026-08-11" },
  { num: 110, type: "attack", date: "2026-08-11" },
  { num: 111, type: "attack", date: "2026-08-14" },
  { num: 112, type: "attack", date: "2026-08-14" },
  { num: 113, type: "attack", date: "2026-08-14" },
  { num: 114, type: "hijack", date: "2026-08-17" },
  { num: 115, type: "attack", date: "2026-08-18" },
  { num: 116, type: "attack", date: "2026-08-18" },
  { num: 117, type: "attack", date: "2026-08-18" },
  { num: 118, type: "hijack", date: "2026-08-20" },
  { num: 119, type: "attack", date: "2026-08-24" },
  { num: 120, type: "attack", date: "2026-08-24" },
  { num: 121, type: "attack", date: "2026-08-27" },
  { num: 122, type: "attack", date: "2026-08-29" },
  { num: 123, type: "advisory", date: "2026-08-31" },
  { num: 124, type: "attack", date: "2026-08-31" },
  { num: 126, type: "attack", date: "2026-09-02" },
  { num: 127, type: "advisory", date: "2026-09-05" },
  { num: 128, type: "advisory", date: "2026-09-08" },
  { num: 129, type: "advisory", date: "2026-09-09" },
  { num: 130, type: "attack", date: "2026-09-09" },
  { num: 131, type: "attack", date: "2026-09-09" },
  { num: 132, type: "suspicious activity", date: "2026-09-10" },
  { num: 133, type: "attack", date: "2026-09-10" },
  { num: 134, type: "attack", date: "2026-09-12" },
  { num: 135, type: "attack", date: "2026-09-15" },
  { num: 136, type: "suspicious activity", date: "2026-09-17" },
  { num: 137, type: "attack", date: "2026-09-17" },
  { num: 138, type: "attack", date: "2026-09-18" },
  { num: 139, type: "attack", date: "2026-09-18" },
  { num: 140, type: "attack", date: "2026-09-21" },
  { num: 141, type: "attack", date: "2026-09-21" },
  { num: 142, type: "attack", date: "2026-09-23" },
  { num: 143, type: "suspicious activity", date: "2026-09-28" },
  { num: 144, type: "attack", date: "2026-09-30" },
  { num: 145, type: "attack", date: "2026-09-30" },
  { num: 146, type: "attack", date: "2026-09-30" },
  { num: 147, type: "attack", date: "2026-10-01" },
  { num: 148, type: "attack", date: "2026-10-02" },
  { num: 149, type: "attack", date: "2026-10-02" },
  { num: 150, type: "attack", date: "2026-10-04" },
  { num: 151, type: "suspicious activity", date: "2026-10-04" },
  { num: 152, type: "suspicious activity", date: "2026-10-05" },
  { num: 153, type: "attack", date: "2026-10-04" },
  { num: 154, type: "attack", date: "2026-10-04" },
  { num: 155, type: "attack", date: "2026-10-03" },
  { num: 156, type: "attack", date: "2026-10-05" },
  { num: 157, type: "attack", date: "2026-10-05" },
  { num: 158, type: "attack", date: "2026-10-07" },
  { num: 159, type: "attack", date: "2026-10-06" },
  { num: 160, type: "attack", date: "2026-10-09" },
  { num: 162, type: "attack", date: "2026-10-10" },
  { num: 163, type: "advisory", date: "2026-10-10" },
  { num: 164, type: "attack", date: "2026-10-11" },
  { num: 165, type: "attack", date: "2026-10-11" },
  { num: 166, type: "attack", date: "2026-10-11" },
  { num: 167, type: "attack", date: "2026-10-12" },
  { num: 168, type: "attack", date: "2026-10-12" },
  { num: 169, type: "attack", date: "2026-10-12" },
  { num: 170, type: "attack", date: "2026-10-13" },
  { num: 171, type: "attack", date: "2026-10-13" },
  { num: 172, type: "attack", date: "2026-10-13" },
  { num: 173, type: "attack", date: "2026-10-13" },
  { num: 174, type: "attack", date: "2026-10-16" },
  { num: 175, type: "attack", date: "2026-10-16" },
  { num: 176, type: "attack", date: "2026-10-17" },
  { num: 177, type: "attack", date: "2026-10-18" },
  { num: 178, type: "advisory", date: "2026-10-20" },
  { num: 179, type: "attack", date: "2026-10-21" },
  { num: 180, type: "attack", date: "2026-10-20" },
  { num: 181, type: "attack", date: "2026-10-22" },
  { num: 182, type: "attack", date: "2026-10-23" },
  { num: 183, type: "suspicious activity", date: "2026-10-26" },
  { num: 184, type: "advisory", date: "2026-10-28" },
  { num: 185, type: "suspicious activity", date: "2026-10-29" },
  { num: 186, type: "attack", date: "2026-10-29" },
  { num: 187, type: "attack", date: "2026-10-29" },
  { num: 188, type: "attack", date: "2026-10-30" },
  { num: 189, type: "attack", date: "2026-10-28" },
  { num: 190, type: "hijack", date: "2026-10-31" },
  { num: 191, type: "attack", date: "2026-11-01" },
  { num: 192, type: "attack", date: "2026-11-01" },
  { num: 193, type: "attack", date: "2026-11-01" },
  { num: 194, type: "attack", date: "2026-11-02" },
  { num: 195, type: "attack", date: "2026-11-03" },
  { num: 196, type: "attack", date: "2026-11-04" },
  { num: 197, type: "attack", date: "2026-11-06" },
  { num: 198, type: "advisory", date: "2026-11-07" },
  { num: 199, type: "attack", date: "2026-11-07" },
  { num: 200, type: "attack", date: "2026-11-07" },
  { num: 201, type: "attack", date: "2026-11-10" },
  { num: 202, type: "suspicious activity", date: "2026-11-11" },
  { num: 203, type: "attack", date: "2026-11-10" },
  { num: 204, type: "attack", date: "2026-11-11" },
  { num: 205, type: "attack", date: "2026-11-15" },
  { num: 206, type: "suspicious activity", date: "2026-11-16" },
  { num: 207, type: "attack", date: "2026-11-16" },
  { num: 208, type: "attack", date: "2026-11-16" },
  { num: 209, type: "attack", date: "2026-11-13" },
  { num: 210, type: "attempted boarding", date: "2026-11-17" },
  { num: 211, type: "attack", date: "2026-11-18" },
  { num: 212, type: "attack", date: "2026-11-18" },
  { num: 213, type: "suspicious activity", date: "2026-11-20" },
  { num: 214, type: "attack", date: "2026-11-20" },
  { num: 215, type: "attack", date: "2026-11-21" },
  { num: 216, type: "attack", date: "2026-11-21" },
  { num: 217, type: "advisory", date: "2026-11-22" },
  { num: 218, type: "attack", date: "2026-11-22" },
  { num: 219, type: "attack", date: "2026-11-22" },
  { num: 220, type: "attack", date: "2026-11-22" },
  { num: 221, type: "attack", date: "2026-11-22" },
  { num: 222, type: "suspicious activity", date: "2026-11-25" },
  { num: 223, type: "attack", date: "2026-11-25" },
  { num: 224, type: "advisory", date: "2026-11-26" },
  { num: 225, type: "hijack", date: "2026-11-28" },
  { num: 226, type: "attack", date: "2026-11-28" },
  { num: 227, type: "attack", date: "2026-11-28" },
  { num: 228, type: "attack", date: "2026-11-27" },
  { num: 229, type: "attack", date: "2026-12-02" },
  { num: 230, type: "attack", date: "2026-12-04" },
  { num: 231, type: "attack", date: "2026-12-05" },
  { num: 232, type: "attack", date: "2026-12-05" },
  { num: 233, type: "suspicious activity", date: "2026-12-05" },
  { num: 234, type: "attack", date: "2026-12-06" },
  { num: 235, type: "advisory", date: "2026-12-06" },
  { num: 236, type: "attack", date: "2026-12-07" },
  { num: 237, type: "attack", date: "2026-12-07" },
  { num: 238, type: "attack", date: "2026-12-08" },
  { num: 239, type: "attack", date: "2026-12-11" },
  { num: 240, type: "attack", date: "2026-12-11" },
  { num: 241, type: "attack", date: "2026-12-14" },
  { num: 242, type: "attack", date: "2026-12-14" },
  { num: 243, type: "attack", date: "2026-12-14" },
  { num: 244, type: "attack", date: "2026-12-14" },
  { num: 245, type: "attack", date: "2026-12-15" },
  { num: 246, type: "illegal boarding", date: "2026-12-15" },
  { num: 247, type: "attack", date: "2026-12-15" },
  { num: 248, type: "attack", date: "2026-12-16" },
  { num: 249, type: "attack", date: "2026-12-16" },
  { num: 250, type: "attack", date: "2026-12-16" },
  { num: 251, type: "attack", date: "2026-12-16" },
  { num: 252, type: "attack", date: "2026-12-17" },
  { num: 253, type: "attack", date: "2026-12-17" },
  { num: 254, type: "attack", date: "2026-12-17" },
  { num: 255, type: "attack", date: "2026-12-20" },
  { num: 256, type: "attack", date: "2026-12-20" },
  { num: 257, type: "attack", date: "2026-12-21" },
  { num: 258, type: "attack", date: "2026-12-21" },
  { num: 259, type: "attack", date: "2026-12-21" },
  { num: 260, type: "attack", date: "2026-12-20" },
  { num: 261, type: "attack", date: "2026-12-22" },
  { num: 262, type: "attack", date: "2026-12-22" },
  { num: 263, type: "advisory", date: "2026-12-22" },
  { num: 264, type: "attack", date: "2026-12-22" },
  { num: 265, type: "attack", date: "2026-12-23" },
  { num: 266, type: "attack", date: "2026-12-23" },
  { num: 267, type: "attack", date: "2026-12-24" },
  { num: 268, type: "attack", date: "2026-12-24" },
  { num: 269, type: "attack", date: "2026-12-24" },
  { num: 270, type: "attack", date: "2026-12-25" },
  { num: 271, type: "attack", date: "2026-12-26" },
  { num: 272, type: "attack", date: "2026-12-25" },
  { num: 273, type: "attack", date: "2026-12-27" },
  { num: 274, type: "attack", date: "2026-12-26" },
  { num: 275, type: "attack", date: "2026-12-28" },
  { num: 276, type: "attack", date: "2026-12-28" },
  { num: 277, type: "attack", date: "2026-12-29" },
  { num: 278, type: "attack", date: "2026-12-28" },
  { num: 279, type: "attack", date: "2026-12-29" },
  { num: 280, type: "attack", date: "2026-12-30" },
  { num: 281, type: "attack", date: "2026-12-30" },
  { num: 282, type: "hijack", date: "2026-12-29" },
];

// Reports that existed before the captured window — the smallest number present,
// minus one (min, not [0], so it stays right even if the array is ever reordered;
// the window opens at #78 → 77 today). Note the pre-war reports (#1–3) are INCLUDED
// in this count — they precede the window even though they predate the war.
export const ukmtoReportsBeforeWindow = Math.min(...ukmtoIncidents.map((i) => i.num)) - 1;

// Capture bounds are explicit: a quiet day must not shorten the covered period.
export const ukmtoCoverageStart = "2026-07-01";
export const ukmtoCoverageEnd = "2026-12-31";

// Include every Monday–Sunday week, even when it has no attack reports.
// Partial weeks cover fewer than seven days and don't enter full-week comparisons.
export const weeklyAttackCounts = (
  incidents: { type: string; date: string }[], start: string, end: string,
): { weekStart: string; count: number; partial: boolean }[] => {
  const monday = (iso: string) => {
    const d = new Date(iso + "T00:00:00Z");
    d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7);
    return d;
  };
  const byWeek = new Map<string, number>();
  for (const incident of incidents) {
    if (incident.type !== "attack" || incident.date < start || incident.date > end) continue;
    const key = monday(incident.date).toISOString().slice(0, 10);
    byWeek.set(key, (byWeek.get(key) ?? 0) + 1);
  }
  const weeks = [];
  for (const d = monday(start); d.toISOString().slice(0, 10) <= end; d.setUTCDate(d.getUTCDate() + 7)) {
    const weekStart = d.toISOString().slice(0, 10);
    const sunday = new Date(d.getTime() + 6 * 86400000).toISOString().slice(0, 10);
    weeks.push({ weekStart, count: byWeek.get(weekStart) ?? 0, partial: weekStart < start || sunday > end });
  }
  return weeks;
};
export const ukmtoWeeklyAttacks = weeklyAttackCounts(ukmtoIncidents, ukmtoCoverageStart, ukmtoCoverageEnd);
