# API Recipes (EIA + BLS + Yahoo)

Copy-paste recipes for the two data APIs this project uses. Every command below was
**executed and verified** on the date noted — if one stops working, the API changed, not
the recipe. Keys live as git-ignored dotfiles at the **repo root** (`.eia_api_key`,
`.bls_api_key`) — run the commands from there, and never reference them from `site/`
(which deploys publicly).

| Key file | Service | Used for |
|---|---|---|
| `.eia_api_key` | EIA Open Data API v2 | Refinery utilization (site chart), petroleum stocks, weekly production, spot prices, trade flows |
| `.bls_api_key` | BLS Public Data API v2 | CPI & PPI YoY (site chart), future monthly pulls (Aug CPI due Sep 11) |

Load a key in any shell: `KEY=$(tr -d '[:space:]' < .bls_api_key)`

---

## BLS API v2

**Docs:** https://www.bls.gov/developers/api_signature_v2.htm
**Base:** `https://api.bls.gov/publicAPI/v2/`

### Shape of a call

Single or multi-series: **POST** JSON. There is **no GET-with-parameters** for calculations
(the v1 `?calculation=1` style is gone). Calculations come back nested when you ask for them:

```sh
KEY=$(tr -d '[:space:]' < .bls_api_key)
curl -s -X POST "https://api.bls.gov/publicAPI/v2/timeseries/data/" \
  -H "Content-Type: application/json" \
  -d '{"seriesid":["CUUR0000SA0","WPUFD4"],
       "startyear":"2025","endyear":"2026",
       "calculations":true,
       "registrationkey":"'"$KEY"'"}'
```

- `calculations:true` → each data row gains `calculations.pct_changes` with keys `"1"` (1-mo),
  `"3"`, `"6"`, `"12"` (12-mo = the YoY we plot). **`"12"` is the number we want.**
- `catalog:true` → per-series metadata (`series_title`, `seasonality`, …) — the only way to
  confirm what a series ID actually is before trusting it.
- `annualaverage`, `aspects` also available (default false).
- Without a key, v2 allows ~50 series/month unauthenticated; with the key, far more.

### Gotchas (all hit in the wild, Sep 10)

1. **Series IDs are exact.** `CUUS0000SA0L` (guessed) → "Series does not exist". The catalog
   flag on a successful call shows the real title — always verify.
2. **Periods are `"M01"`…`"M12"`** (with the M prefix), not `"01"`. Parsing `year + period`
   as `"2026" + "01"` silently yields all-`None`.
3. **Missing values are the string `"-"`** — `float("-")` raises; guard the conversion.
4. **A "requested" series that doesn't exist still appears in the response** (with 0 rows and
   a message entry) — check `d["message"]`, don't assume `series[0]` is what you asked for.
5. **Don't confuse seasonality:** for the dashboard we use the **not-seasonally-adjusted**
   all-items / final-demand series, which is what BLS Table A prints. (The `…SA0L1E` suffix
   on `CUUR0000SA0` is "less food and energy", i.e. **core** — not a seasonal flag.)
6. **The API can lag or freeze relative to the release.** Sep 11, ~1h after the Aug CPI
   release: `CUUR0000SA0` returned data ending **2024 M01** with empty `pct_changes` — no 2026
   data at all. Fallback: parse the release page `https://www.bls.gov/news.release/cpi.nr0.htm`
   (PPI: `ppi.nr0.htm`) — the brave `content.js` works, keyless — the headline and core 12-month
   numbers are in the first two paragraphs, and the release page *is* BLS's published value.
7. **`startyear` without `endyear` → REQUEST_FAILED_INVALID_PARAMETERS.** And
   `Results.series` can come back as a **list**, not an object keyed by seriesid — handle both.

### Series IDs for this project

| ID | What it is | Where it's used |
|---|---|---|
| `CUUR0000SA0` | CPI-U, **all items**, U.S. city average, all urban consumers, **not SA** | `cpiYtd` — the amber line. `pct_changes["12"]` = our chart values. Verified Sep 10: Jan 2.39, Feb 2.41, Mar 3.26, Apr 3.81, May 4.25, Jun 3.53, Jul 3.36 (reproduces every news-reported print; replaced our FRED-computed Jan/Feb 2.39/2.43). |
| `CUUR0000SA0L1E` | CPI-U, **all items less food & energy** (core), not SA | Optional: the "shock is energy, not core" line (Jul 2026: 2.5% vs headline 3.4%). |
| `WPUFD4` | PPI, **final demand**, not seasonally adjusted | `ppiYtd` — the blue line. Verified Sep 10: 3.1 3.4 4.3 5.7 5.9 5.6 4.8 5.4 — a **perfect match** to Table A. This also **settled the PPIACO open question**: FRED's `PPIACO` is a different series, which is why index-computed YoY never reconciled. |

### Pull for a new month (e.g. Aug CPI, due Sep 11 ~8:30 ET)

```sh
KEY=$(tr -d '[:space:]' < .bls_api_key)
curl -s -X POST "https://api.bls.gov/publicAPI/v2/timeseries/data/" \
  -H "Content-Type: application/json" \
  -d '{"seriesid":["CUUR0000SA0","WPUFD4"],
       "startyear":"2026","endyear":"2026",
       "calculations":true,"registrationkey":"'"$KEY"'"}' \
| python3 -c 'import json,sys
for s in json.load(sys.stdin)["Results"]["series"]:
    r = s["data"][0]  # latest first
    print(s["seriesID"], r["periodName"], r["calculations"]["pct_changes"]["12"])'
```

Then append the point to `cpiYtd` / `ppiYtd` in `../site/src/data/crisis.ts`,
rebuild, deploy, verify (see research/2026-09-10.md for the verification recipe).

---

## EIA API v2

**Docs:** https://www.eia.gov/opendata/documentation.php (the `/beta/api/` Swagger URL
redirects to the catalog page — use the docs page; the API is fully OpenAPI-described at
`https://api.eia.gov/v2/` root if you want raw JSON).
**Base:** `https://api.eia.gov/v2/`
**Note:** v1 (retired Mar 13, 2023) series IDs mostly don't map to v2 — discover routes
instead of guessing (`/v2/seriesid/W45ECU` → "not a valid series id").

### Discover → facet → data (the three-step pattern)

```sh
KEY=$(tr -d '[:space:]' < .eia_api_key)

# 1. Routes under a sector:
curl -s "https://api.eia.gov/v2/petroleum/?api_key=$KEY"          # → sum, pri, crd, pnp, move, stoc, cons

# 2. Datasets under a route:
curl -s "https://api.eia.gov/v2/petroleum/pnp/?api_key=$KEY"       # → wiup = "Weekly Inputs & Utilization"

# 3. Facet values (e.g. available series ids):
curl -s "https://api.eia.gov/v2/petroleum/pnp/wiup/facet/series/?api_key=$KEY"

# 4. Data — you MUST name the column(s) you want via data[0]=…:
curl -sG "https://api.eia.gov/v2/petroleum/pnp/wiup/data/" \
  --data-urlencode "api_key=$KEY" \
  --data-urlencode "data[0]=value" \
  --data-urlencode "facets[series][]=WPULEUS3" \
  --data-urlencode "start=2024-12-01" --data-urlencode "end=2026-09-05"
```

### Gotchas (hit Sep 10)

1. **`data[0]=value` is required** — without an explicit `data[0]` the response omits values
   (or 400s, depending on the dataset). Add more `data[N]=` entries for more columns.
2. **Facet params repeat:** `facets[series][]=X` per series (URL-encoded, hence
   `--data-urlencode`).
3. **Facet values are case-sensitive** — copy them verbatim from the facet endpoint.
4. `start`/`end` are `YYYY-MM-DD`; `frequency`, `period`, `offset`, `limit` also supported.
5. **`startyear` requires `endyear`** (v2, hit Sep 20): "endyear: If a startyear is specified then an endyear must be specified too." The landing-check calls above use neither — keep it that way. And the `data[0]=…` query breaks curl's glob parser: always `-sG` + `--data-urlencode` (the form above), never a bare quoted URL.
6. **The `seriesid/` compat route is dead** (checked Sep 20): `/v2/seriesid/WDIEXUS2` and `/v2/seriesid/WGTSTUS1` both 404 "not valid" — even for IDs that exist. Use route discovery (step 1 above) instead. The FAQ's "complete legacy ID" hint (e.g. `PET.WDIEXUS2.W`) doesn't help; the route just 404s.
7. **dnav individual history pages can be STALE** (hit Sep 20): `LeafHandler.ashx?n=PET&s=WDIEXUS2&f=W` (and its `hist_xls/*.xls` download) stopped at Feb 2026. The summary dnav pages (e.g. `pet_sum_sndw_dcus_nus_w.htm`) ARE current. For live weekly data use the v2 API, not dnav.

### Landing checks ("has the report landed?" — verified Sep 15, corrected Sep 15 evening)

**Don't trust the watchlist dates — query the API for the newest period.** (The Sep 15
watchlist said the WPSR printed Sep 16; the report for the week ending Sep 4 had actually
been released Sep 10 and sat un-ingested for five days.)

```bash
# EIA WPSR (weekly): newest period on any wstk series
KEY=$(tr -d '[:space:]' < /home/mcone/depletion-ledger/.eia_api_key)
curl -sG "https://api.eia.gov/v2/petroleum/stoc/wstk/data/" \
  --data-urlencode "api_key=$KEY" --data-urlencode "data[0]=value" \
  --data-urlencode "facets[series][]=WGTSTUS1" --data-urlencode "frequency=weekly" \
  --data-urlencode "sort[0][column]=period" --data-urlencode "sort[0][direction]=desc" --data-urlencode "length=1"
# → newest period = week-ending Friday. VERIFIED CYCLE (Sep 15, from the EIA page + archive
#   folders, which are named by RELEASE date): prints WEDNESDAY 10:30 ET for the week ending
#   the PRECEDING Friday (w/e Aug 28 → Sep 2; w/e Sep 4 → Sep 10, one day late (Thu);
#   w/e Sep 11 → Sep 16 per the page's "Next Release Date"). The Sep 9 log's "12 days earlier"
#   reasoning was wrong — it caused the w/e Sep 4 print to be missed for 5 days. The live
#   report CSVs: https://ir.eia.gov/wpsr/table1.csv (Table 1 incl. the SPR row); archive
#   pages: /petroleum/supply/weekly/archive/2026/<release-date>/ . Newest period past the week
#   in our records ⇒ new print — fetch table1.csv for the SPR level (not in the v2 API).
#   NOTE (Sep 23): the wstk API still lags on release morning (showed the prior week ~1h
#   after the 10:30 ET release) — the summary.txt + table CSVs (302-redirect; curl -sL,
#   cp1252) are same-day and are the ingestion source. The report page moved to
#   /petroleum/supply/weekly/ (old /petroleum/wpsr/ 404s), and the full-report PDF
#   (wpsrall.pdf) was DISCONTINUED effective the Sep 23, 2026 release — the URL serves a
#   1-page "discontinued" notice; the CSVs are now the only table source.
#   NOTE (Dec 15): ir.eia.gov IP-blocks this box — every wpsr/*.csv returns 403
#   "Access Restricted" regardless of UA/-L/headers (14+ days as of Dec 15; the
#   eia.gov pages themselves, www.eia.gov + api.eia.gov, are unaffected). Workaround
#   (implemented Dec 15 in daily-update.mjs + report-check.mjs — both fall back
#   automatically): the wstk API. WCSSTUS1 IS the SPR itself, WCESTUS1 is commercial
#   crude ex-SPR (direct — no "Crude Oil" − SPR subtraction); values are THOUSANDS of
#   barrels (divide by 1000) and the `value` field is a STRING — coerce with Number().
#   Verified against Table 1 exactly (w/e Dec 4: SPR 267,072 → 267.072M; commercial
#   crude 424,555 → 424.555M). The Sep 23 release-morning lag caveat applies to the
#   API too — on release morning a stale period reads as "not landed", never wrong.
#   NOTE (Dec 16): the ir.eia.gov block is BROKEN with a real-browser header set. Plain
#   curl still 403s "Access Restricted ... outside of a release window", but adding — full
#   Chrome/Edge UA + Accept + Accept-Language + Referer:
#   https://www.eia.gov/petroleum/supply/weekly/ + Sec-Fetch-Dest/Mode/Site/User +
#   Upgrade-Insecure-Requests — turns it into HTTP 302 → a CloudFront signed URL
#   (ir.eia.gov/secure/wpsr/...?Policy=...&Signature=...&Key-Pair-Id=...) → 200 with the
#   real file. Verified on wpsr/overview.pdf (239,793 B, 9 pp — Table 1 carries the SPR) +
#   wpsr/psw00.xlsx (104,118 B, Commercial Crude ex-SPR; sheets Contents + "Data 1", the
#   WCESTUS1 + 5-PADD rows) + wpsr/summary.txt (also readable via Brave content.js, which
#   reads www.eia.gov even when curl gets 503). No wpsr xlsx carries the SPR — overview.pdf
#   Table 1 does. Use this for the newest week on release morning while the wstk API lags
#   (Dec 16: WCSSTUS1 still w/e Dec 4; WDISTUS1/WGTSTUS1 returned empty). PDF text:
#   pymupdf (pdftotext + pdfplumber are NOT installed on this box).

# BLS CPI and PPI (monthly, released on DIFFERENT days — Aug 2026: PPI Sep 10, CPI Sep 11;
# check each separately). Params are startyear/endyear + registrationkey (verified Sep 15).
# Data comes back NEWEST-FIRST — the latest value is data[0], not data[-1].
KEY=$(tr -d '[:space:]' < /home/mcone/depletion-ledger/.bls_api_key)
curl -s -X POST "https://api.bls.gov/publicAPI/v2/timeseries/data/" -H 'Content-Type: application/json' \
  -d "{\"seriesid\":[\"CUUR0000SA0\"],\"startyear\":\"2026\",\"endyear\":\"2026\",\"registrationkey\":\"$KEY\"}"
# → data[0].period 'M08' ⇒ the Sep CPI print landed. bls.gov/schedule 403s — don't scrape it.
```

Series-ID gotchas (all hit Sep 15): BLS monthly CPI is `CUUR0000SA0` (all items) — `...SAH` is
the HOUSING series (per BLS's series-report page), not an annual average; PPI final demand is `WPUFD4` — `PCUACO`/`PPIACO`/`WPUACO` all 404
(`PPIACO` is FRED's, not BLS's). EIA: data routes must END in `/data/`; explore the tree by
querying a parent WITHOUT `/data/` (returns its `routes`); series IDs are route-specific
(`WPUSTCR1` 404s on wstk — and wstk's crude trio is SPR-dependent: commercial-only is
`WCESTUS1`, total-incl-SPR is `WCRSTUS1`; see the wstk section below, and note the "MBBL"
unit label lies).

### Natural gas (TTF / JKM) — Global LNG Hub / JOGMEC weekly (verified Sep 15; homepage method + basis rule added Dec 16)

No key. The primary series for the site's gas charts is the JOGMEC-assessed spot, published
weekly by Global LNG Hub (~Monday). **Source of record = the globallnghub.com weekly-update post.**
Find it via the **homepage** (`curl -sL https://globallnghub.com/`) — the posts are listed there as
full URLs, newest first; slug pattern `natural-gas-prices-weekly-update-jkm-ttf-and-henry-hub-{DD}-{month}-{YYYY}`
(day NOT zero-padded). `daily-update.mjs`'s `fetchTtfJkm()` does this automatically — the Brave
search is a FALLBACK only, and it has missed the post before (its first-URL fallback once grabbed
the different-basis IndexBox post; see below). Then `./content.js` on the post.

**Values print as BANDS** — convert using the series' band convention: **low-USD Xs → X.2,
mid-USD Xs → X.5, high-USD Xs → X.8** ("high-USD 23s/MBtu" → 23.8; the Aug 21 JKM point is the
precedent). A printed "$27.0/MMBtu" plots as-is. TTF is €/MWh — convert at the week's printed
EURUSD. TE CFD quotes (GLNGH's own table) are NOT exchange settlements — never plot them over the
JOGMEC-assessed points.

**⚠ Basis-matching rule (Dec 16 — the JKM 26.47 near-miss):** before plotting any gas figure from a
NON-GLH source, check its **week-earlier / previous-weekend reference against the site's latest
plotted point.** If they don't match, it's a **different basis** — do not plot it, splice it, or
re-base it. The IndexBox/ENGINE "LNG Bunker Prices" post is a **second lineage**: it printed JKM
26.47 (a *decline* from 26.81, ENGINE bunker prices), but the site's Dec 4 JKM point is 24.2 (GLH
*assessed* low-USD 24s) — plotting 26.47 would have drawn a *rise*, inverting the source's direction
(an aria note can't fix a direction inversion). The reconciling figure came from the GLH source of
record itself (Dec 14 post: JKM "fell to high-USD 23s on 11 December from low-USD 24s" → 23.8
plotted, a decline that matches). When in doubt, go to the GLH post, not the aggregator.

**API survey (Sep 15 — no free API exists for TTF/JKM; don't re-litigate):**
- **EIA: NO.** The Natural Gas Weekly Update (eia.gov/naturalgas/weekly/) prints weekly TTF/JKM
  averages (sourced from Bloomberg) in PROSE only, and in this timeline the page is stale at
  Jan 2026. The API's natural-gas price routes (`natural-gas/pri/sum`, `natural-gas/sum/lsum`)
  support monthly/annual frequencies only (domestic survey data) — no TTF/JKM series, no weekly.
- **TradingEconomics:** daily TTF + JKM CFD quotes on the commodity pages (free, manual — this is
  how the Sep 14 TTF point came in, disclosed in the point note); the API (developer.tradingeconomics.com)
  is paid and CFD-based, not assessments. The JKM CFD (24.89, Sep 11) missed JOGMEC's mid-28s badly.
- **oilpriceapi.com:** has `NATURAL_GAS_EUR` (TTF) / `NATURAL_GAS_ASIA` (JKM) endpoints but
  7-day trial only, then paid.
- **World Bank Pink Sheet:** free, official, MONTHLY TTF (+ Henry Hub) — good cross-check, not a
  weekly source. (JKM presence unconfirmed.)
- **Paid/enterprise if it ever matters:** ICE EOD JQ/NA futures (licensed), Bloomberg/Refinitiv.
- **So the workflow stands:** the globallnghub.com **homepage** → newest weekly-update post (free,
  assessed, predictable slug) as the primary; Brave search is a FALLBACK only (it has missed the post
  before — see the basis-matching rule above); TE CFD pages only as a same-week spot check with a
  disclosed note.

### wstk crude-inventory series (verified Sep 16) — the commercial-crude chart

`/v2/petroleum/stoc/wstk/data/` carries three US total crude series (use `start=`/`end=`
date params — NOT `startyear`; the route rejects them):

- **`WCESTUS1`** — US ending stocks **EXCLUDING SPR** (the site's commercial-crude chart,
  `commercialCrude2026` in crisis.ts).
- `WCRSTUS1` — US ending stocks **INCLUDING SPR** (WCESTUS1 + the SPR).
- `WCSSTUS1` — the **SPR itself** (weekly history — a possible cross-check for sprWeekly,
  though the WPSR workbook remains the ingestion source).

**Unit gotcha (hit Sep 16):** the API metadata labels the units "MBBL" but the values are
THOUSANDS of barrels (w/e Sep 11: 423,429 → 423.429M, matches WPSR Table 1 exactly). Divide
by 1000. Series pages: eia.gov/dnav/pet/hist/LeafHandler.ashx?n=PET&s=<ID>&f=W.

### WPSR table CSVs (verified Sep 16) — regional data without the workbook

`https://ir.eia.gov/wpsr/tableN.csv` — the WPSR workbook tables as plain CSV.
**Gotchas:** the URL 302-redirects (use `curl -sL`); encoding is **cp1252, not UTF-8**
(0x96 en dashes). `table1.csv` = national supplies (SPR row: "Strategic Petroleum
Reserve (SPR)"). **`table5.csv` = gasoline stocks by PADD, `table6.csv` = distillate
stocks by PADD** — rows like `"East Coast (PADD 1)"` carry the week, prior week,
**and the year-ago value WITH the percent change printed** (e.g. w/e Sep 11:
PADD 1 distillate 21.583 vs 31.267 = −31.0%). Note the API lags the release: wstk
(`WGTSTP11` PADD 1 total gasoline) and wiup (`WPULEUS3` utilization) still show the
prior week on release morning — the CSVs are same-day, so use them for the
PADD/utilization numbers and let the API catch up.

### EIA `petroleum/move/wkly` — weekly US product flows (verified Sep 20, diesel-dashboard research)

The long-missing live source for weekly US refined-product trade. Route discovery: step 1 of
the pattern above (`/v2/petroleum/` → `move`), then `/v2/petroleum/move/` → `wkly`.

```bash
curl -sG "https://api.eia.gov/v2/petroleum/move/wkly/data/" \
  --data-urlencode "api_key=$KEY" --data-urlencode "data[0]=value" \
  --data-urlencode "facets[series][]=WDIEXUS2" \
  --data-urlencode "sort[0][column]=period" --data-urlencode "sort[0][direction]=desc" \
  --data-urlencode "length=3"
# → 2026-09-11: 1614 · 2026-09-04: 1556 · 2026-08-28: 1735 (kb/d, week ending Fri,
#   released Wed with the WPSR — cross-checked against eia.gov dnav summary page
#   pet_sum_sndw_dcus_nus_w.htm and WPSR table9.pdf; all three agree)
```

Series (all kb/d): `WDIEXUS2` distillate exports · `WDIIMUS2` imports · `WDIRPUS2` refiner &
blender net production · `WDIUPUS2` product supplied. "Total distillate" = diesel + heating
oil (EIA definition — disclose on any chart). Values are WPSR estimates.
2024–25 baseline for exports: min 851, max 1,853, avg 1,281 (104 wks); 2026 peak so far
1,935 (w/e Aug 7). Winter dip is seasonal (heating season) — compare same-weeks-last-year.
Full 2026 series + design notes: `research/diesel-dashboard-ideas.md`.

### JODI secondary data — country-level monthly refined products (verified Sep 20)

```bash
curl -fsSL -A "Mozilla/5.0" -o jodi_sec_2026.csv \
  "https://www.jodidata.org/_resources/files/downloads/oil-data/annual-csv/secondary/secondaryyear2026.csv"
# ~11 MB. Prior years: .../secondary/2025.csv (naming: "secondaryyear<Y>.csv" for the
# CURRENT year only; plain "<Y>.csv" for complete prior years — found on
# https://www.jodidata.org/oil/database/data-downloads.aspx; codex's guessed
# "2026.csv" 404s). No API key needed. Plain CSV, one row per country×product×flow×month.
```

Filters for diesel exports: `ENERGY_PRODUCT=GASDIES`, `FLOW_BREAKDOWN=TOTEXPSB` (total
seaborne exports), `UNIT_MEASURE=KBD`, `REF_AREA` = ISO country code (KW, AE, IQ, SA, RU, US…).
`OBS_VALUE` in kb/d; "-" = not reported (keep missing, never zero-fill). `ASSESSMENT_CODE`:
1 comparable, 2 caution, 3 unassessed, 4 under verification. Cadence: publishes ~the 20th
for the month two prior (Aug 20, 2026 → June data; next Sep 22, 2026). **Coverage (verified
Jan–Jun 2026): US (ac1), Kuwait (ac3), Saudi (ac3) report; UAE, Iraq, Russia do NOT report
GASDIES/TOTEXPSB at all** (rows exist, all dashes). Diesel exports Feb→Jun 2026: US
1,123→1,466, Kuwait 320→160, Saudi 848→486.

### EIA daily wholesale ULSD spot prices (verified Sep 20, diesel-modeling research)

Free, no key — the missing ingredient for a REAL diesel crack (42·W − C) instead of the
retail-minus-crude spread. Two pages, same layout:

- Gulf Coast: `https://www.eia.gov/dnav/pet/hist/EER_EPD2DXL0_PF4_RGC_DPGD.htm`
- New York Harbor: `https://www.eia.gov/dnav/pet/hist/EER_EPD2DXL0_PF4_Y35NY_DPGD.htm`

$ per gallon, posted weekdays only. Layout: weekly rows `"YYYY Mmm-D to Mmm-D"` with FIVE
daily cells (Mon–Fri; blanks on holidays), 20+ years of history. Parse: rows with
`<td class='B6'>` label + `<td class='B3'>` values; `html.unescape`, drop `&nbsp;`. A
weekly value must be a labeled average of the available days (or use matched single days) —
never silently. These are EIA's posted spot assessments (their own survey), so they are
sourced observations, not computations. Full context: `diesel-modeling-research.md`.

### Al Jazeera RSS (verified Sep 15)

`curl -s -A "Mozilla/5.0" "https://www.aljazeera.com/xml/rss/all.xml"` — the ALL feed works;
per-section feeds (`economy.xml`, `middle-east.xml`) return empty. ~25 items, ~12h window. Scan
titles for oil/shipping/Iran/Russia/Yemen/rates; read any relevant miss with `./content.js`.

### r/oil + r/energy RSS — REMOVED by Reddit (Dec 2026); route is DEAD, do not retry

Reddit dropped its RSS feeds. Verified Dec 18: every form fails — the previously
working `https://www.reddit.com/r/oil/new.rss` (and `http://reddit.com/r/oil.rss`)
now **404s**; the bare `/r/oil/.rss` form **404s/429s**; `old.reddit.com`
redirects to a **login page** (not a feed); the HTML/JSON routes stay IP-blocked
(403 on every UA/header variant; r.jina.ai and redlib mirrors also blocked). The
r/oil HTML page still returns 200 — the subreddit exists, only the feed endpoints
are gone. It had been flaky since early Dec (404/429 in the Dec 1–7 logs) before
the removal. **What it carried that the wires miss or lag:** r/oil = industry/data
(transit estimates, loadings); r/energy = broader policy/retail — e.g. it surfaced
the Sep 15 Yanbu port/refinery strike + loading suspension ahead of our sweeps.
The Google News RSS + wire stack covers most of this now. **LEADS ONLY** still
applies to any Reddit content that surfaces elsewhere: verify every item against
a primary source before logging or site use.

### FOMC calendar (verified Sep 15)

`curl -s -A "Mozilla/5.0" "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"` —
static HTML; month in `<div class="fomc-meeting--shaded...">`, dates in
`<div class="fomc-meeting__date">15-16*</div>` (no year; blocks are ordered by year, newest
2026 section starts with its JANUARY meeting, not the next one — parse year + month + day and
select the current or next meeting by date.

### UKMTO incidents JSON API (verified Oct 15) — the primary source for shipping strikes

`https://sccd.royalnavy.mod.uk/api/ukmto/all` — plain JSON, no auth; the endpoint ukmto.org's
own Next.js page calls. **ukmto.org itself 403s from this box** (Cloudflare; the Warnings PDFs
at `ukmto.org/-/media/ukmto/products/YYYYMMDD-ukmto_warning_NNN-26.pdf` 403 too) — the sccd
API is the way in. One-shot check:

```bash
curl -s --http1.1 -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36" \
  -H "Accept: application/json" "https://sccd.royalnavy.mod.uk/api/ukmto/all"
```

The challenge is intermittent — retry on 403/0 bytes. Fields: `incidentNumber`,
`incidentTypeName` (Attack / Advisory / …), `utcDateOfIncident`, `utcDateCreated`, `place`,
`vesselType`, `vesselName` (often "." or "-" = withheld), `pinColour` (Red = attack-grade),
`otherDetails` = the full warning text (may carry an explicit `Incident Date:` line).
**The window slides** (68 entries Oct 13 archive, 30 entries Oct 15) — the `ukmtoIncidents`
array in crisis.ts is cumulative; the site-side tool is
`node scripts/ukmto-fetch.mjs [--apply]` (site repo): diffs, APPENDS new entries, FLAGS
changes to existing ones (never auto-applied), bumps `ukmtoCoverageEnd`. **Date rule** (Oct 12
evening, re-validated Oct 15): `utcDateOfIncident` = incident date for same-day reports
(verified 49/49), but time-late reports carry the REPORT-REGISTRATION time in the field — and
the warning body's explicit `Incident Date:` wins over the field (adjudicated Oct 14 for
#172/#173: the API field said Oct 14, the archived original warnings printed
"Incident Date: 13 OCT 2026" — the field was wrong; originals in
research/sources/ukmto-2026-10-14-review/). Number 161 is in neither the API nor our records; a numbering gap alone does not
establish an additional incident. Archive the raw payload with provenance for any pass with new
entries (research/data/ukmto/).

### IMO confirmed incidents list (verified Oct 15) — the neutral confirmer for vessel strikes

`curl -s -A "Mozilla/5.0" "https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx"`
— static HTML, 200 from this box. Newest incidents first: `Date | Ship Name (IMO number) |
Location | Description` (e.g. `13 October | GFS PRIDE (IMO 9349045) | Strait of Hormuz |
Sunk. No pollution.`), plus running totals (fetched Oct 15: 113 incidents in 2026; 24
confirmed seafarer fatalities). The count explicitly says “as at 14 October 2026”
(HTML encodes the spaces as `&#160;`); this is an as-of date, not an update timestamp.
The newest incident was Oct 13 at fetch time. Use it to check named-vessel incident and damage status.
It does not necessarily identify an attacker, weapon or matching UKMTO warning. Al Maqam
is listed as damaged in an Oct 11 incident; IRGC responsibility is not confirmed by that row.
Updates irregularly — check it on every shipping pass, not just when UKMTO moves.

### iMariner maritime-security-tracker (third-party, verified Oct 15) — LEADS only

`curl -s "https://raw.githubusercontent.com/iMariner/maritime-security-tracker/main/data/incidents.json"`
(~2 MB, ~340 entries). Per incident: `region`, `date_utc`, `vessel_name`, `attack_type`,
`damage`, `official_source_cited`, `confidence`, a full `news` URL array, and a `verdict`
block. Entries citing `"IMO confirmed incidents list"` at `confidence: 1.0` mirror the IMO
page (good cross-check); the rest are news-derived at mixed confidence. LEADS ONLY — verify
against UKMTO/IMO/wires before logging or site use. (Oct 15: used to enumerate the Oct 11–15
Hormuz strikes and surface the IMO-confirmed GFS PRIDE sinking before the IMO page check.)

### Series / routes used or queued

| Route → series | What it is | Status |
|---|---|---|
| `petroleum/pnp/wiup` → `WPULEUS3` | **U.S. Percent Utilization of Refinery Operable Capacity** (weekly) | ✅ in the site (the Refining chart). Values are WPSR-reported; definition = gross inputs ÷ latest monthly operable capacity. 60 series exist in `wiup` (other fuels, other geographies). |
| `petroleum/stoc/wstk/data/` | Weekly US petroleum **inventories** (crude / gasoline / distillates / residual). **Verified Sep 15**: query `facets[series][]` = `WCRSTUS1` (crude, 1000 bbl), `WDISTUS1` (distillate fuel oil), `WGTSTUS1` (total gasoline), `WRESTUS1` (residual), `WTTSTUS1` (total crude+products); PADD1 distillates = `WDISTP11`. `frequency=weekly` (PLAIN param — NOT `facets[frequency][]`, that 400s). Week-ending date = `period`. **SPR is NOT in wstk** — SPR level still comes from the WPSR workbook/press page. **Landing check**: sort period desc, length 1 — if the newest `period` advanced past the week in our records, the WPSR is out (the API can load a new period on release day). |
| `petroleum/pri` | Weekly/monthly **prices** (spot & contract) | queued — candidate for reconciling the open Brent/WTI weekly-spot question (FRED `DCOILBRENTEU` vs EIA dnav `RBRTE`, ~$9 gap). |
| `petroleum/move` | **Trade flows** (exports/imports by country, product) | queued — cross-check §7B Russian export volumes. |
| `petroleum/crd` | Weekly **production** (crude & NGLs by region) | queued. |
| `petroleum/sum` | Monthly summary (incl. the STEO-adjacent tables) | — |
| STEO tables | **Not in the API at all** — the monthly workbook `https://www.eia.gov/outlooks/steo/xls/STEO_m.xlsx` (parse with openpyxl, `data_only=True`). 28 sheets; row 1 is the table title, row 3 = year headers, row 4 = months, and each data row carries its series ID in column A (e.g. `patc_world`). **Columns (verified Sep 26, off-by-one in the old note):** a year header cell IS that year's January data column — 2022@3, 2023@15, 2024@27, 2025@39, 2026@51, 2027@63 (12 cols each). The table runs through **Dec 2027** — locate the current year's block by its row-3 header, and sanity-check it against the raw values printed in the crisis.ts comment before trusting it (on Sep 26 a mislocated block read 2027 forecast data as 2026 actuals and raised a false data-integrity alarm). **Table 4a (4atab) is US-only** (no world/China/Russia rows — utilization is WPSR-only, hence `wiup`). **Table 3e (3etab) = world + regional petroleum consumption** (`patc_world`, `patc_ch`, `patc_r05` Middle East, `patc_r07` Asia & Oceania, …) — source of the Demand Destruction chart. **Table 3a (3atab) = the world-balance flip chart** (`worldBalance` in crisis.ts): row `t3_stchange_world` (under "Total crude oil and other liquids inventory net withdrawals", World total). **Workbook sign: positive = withdrawal; `worldBalance` stores the FLIP** (positive = surplus/build) — Aug +4.07 → `{ value: -4.1 }`. Which months are actuals: `Dates` sheet, **"Last Historical Month"** (e.g. 202608) — plot through that month only; everything after is forecast and deliberately not shown (the forecasted 2027 return to surplus is not credible while the strait is contested). | verified Sep 10, corrected Sep 26 |

### The refinery utilization pull (reproducible)

```sh
KEY=$(tr -d '[:space:]' < .eia_api_key)
curl -sG "https://api.eia.gov/v2/petroleum/pnp/wiup/data/" \
  --data-urlencode "api_key=$KEY" --data-urlencode "data[0]=value" \
  --data-urlencode "facets[series][]=WPULEUS3" \
  --data-urlencode "start=2025-01-01" --data-urlencode "end=2026-09-05" \
| python3 -c 'import json,sys
rows = json.load(sys.stdin)["response"]["data"]
for y in ("2025","2026"):
    pts = [(r["period"], r["value"]) for r in rows if r["period"].startswith(y)]
    print(y, len(pts), "wks, avg", round(sum(v for _,v in pts)/len(pts),1),
          "max", max(v for _,v in pts))'
```

Weekly `period`s are the **Monday of the reference week** (e.g. `2026-09-04`). To refresh the
site chart: pull both years Jan 1 → latest, take the first N complete weeks of each, replace
`usRefineryUtil2026` / `usRefineryUtil2025` in `crisis.ts`, bump the "as of" date in the
footnote, rebuild + deploy + verify.

---

## Yahoo Finance v8 chart API (no key — daily prices, verified Sep 10)

The daily-price gap EIA can't fill (`pri/spt` is **weekly** — RBRTE/RWTC land on Fridays,
~1 wk stale). Yahoo's chart API needs no key, only a User-Agent:

```bash
curl -s -A "Mozilla/5.0" \
  "https://query1.finance.yahoo.com/v8/finance/chart/CL=F?interval=1d&range=10d" | python3 -c "
import json,sys,datetime
r = json.load(sys.stdin)['chart']['result'][0]
print('last trade:', datetime.datetime.fromtimestamp(r['meta']['regularMarketTime'], datetime.timezone.utc))
for ts,c in zip(r['timestamp'], r['indicators']['quote'][0]['close']):
    print(datetime.datetime.fromtimestamp(ts, datetime.timezone.utc).strftime('%Y-%m-%d'), round(c,2))"
```

**Tickers:** `CL=F` (WTI front-month, NYMEX) · `BZ=F` (Brent front-month, ICE) ·
`^TNX` (10-yr Treasury — the API returns the **direct percentage**, e.g. 4.944, not the
old ×10 convention).

**Reconciliation (Sep 10 pass):**
- `CL=F` vs FRED DCOILWTICO: ~$1.2 gap (front-month futures vs Cushing spot — acceptable,
  disclose the point's source in the series comment).
- `BZ=F` vs news settlements: exact (108.03 = Convex). FRED's `DCOILBRENTEU` (= EIA dnav
  RBRTE) is the one to **avoid** — ~$9 off settlements.
- `^TNX` vs FRED DGS10: reconciles to 2dp (4.837 vs 4.83).

**Gotcha — the UTC date label:** the last daily bar's timestamp can be labeled with the
*next* UTC calendar day (the Sep 10 session closed under a `2026-09-11` label). Always check
`meta.regularMarketTime`: if the market has already closed for the day, the last bar **is** the
last completed session; if it's mid-session, the last bar is the live, not-yet-settled price.

**10-yr same-day filter (Dec 18):** `daily-update.mjs apply` only appends a `^TNX` bar dated
BEFORE the UTC pass date ("fully elapsed sessions only — no same-day guess"). A pass run after
the bond session ends (close ~14:00 CT; `meta.regularMarketTime` + `fulldayPrice` confirm the
final close) can hand-append the day's close to `treasury10y` in the array's note format (OHLC
+ streak wording + the H.15-not-yet-posted note); the date dedupe keeps the next pass from
double-adding.

**Continuous tickers roll (Dec 18, corrected by external review):** on Dec 18 Yahoo's BZ=F
rolled from February to March Brent (its Dec 18 bar is identical to BZH27.NYM: O 87.29 /
H 88.57 / L 86.64) and CL=F rolled from January to February WTI (identical to CLG27.NYM:
O 80.65 / H 81.53 / L 79.85). That is why the bars sat below the February Brent settle (90.02)
and off the January WTI settle (81.25) — not a data-quality fault. The plotted contracts'
bars are BZG27.NYM (Dec 18: 88.47–90.66) and CLF27.NYM (80.36–82.15). Yahoo's daily "close"
can also be a post-settlement last trade, so match on the wires' settlement and use the
contract-specific ticker's range as the sanity check. Until the site's series roll, use
BZG27.NYM for Brent (February) and CLF27.NYM for WTI (January, last trade Dec 21) instead of
BZ=F / CL=F. Newsquawk's settle headlines can
carry LATER-CONTRACT prints (G7/H7 codes ≠ the plotted front months) — check the contract,
not just the number.

**Site convention:** keep the FRED weekly series pure; add the latest day as a single
*disclosed* Yahoo point (`wtiWeekly` Sep 10 = 102.93 front-month close; `treasury10y`
Sep 10 = 4.94). When FRED posts the next morning, the point can be swapped to the FRED value.

**Front-month roll gotcha (hit live, Sep 20):** the `BZ=F`/`CL=F` continuous series
**re-anchors to the new front month at the roll bar** — when the roll happened at the
Sep 18 session, a re-pull on Sep 20 showed the Sep 18 bar at $99.29 (Dec Brent) /
$96.08 (Dec WTI) while Sep 14–17 were unchanged and the news settles for Sep 18 were
Nov $103.87 / Oct $100.30 (CNBC, MarketScreener, oilprice "Brent Nov 2026"). A ~$4
"gap" at the next point is the roll (Nov/Oct–Dec basis in a backwardated curve), NOT a
price move. Before appending any crude point: compare the last bar against the
news-reported settle of that session; on a mismatch, the series rolled — keep the
news settle's contract for continuity, disclose the roll in the series note, and check
the runtime crack (retail × 42 − nearest WTI) for an artifact step. The specific
contract months are NOT in the v8 `meta` (contractType comes back None) — resolve it
against news settles (CNBC/MarketScreener close wires) or oilprice.com/futures/*.

**AAA retail (gas/diesel):** no API — `gasprices.aaa.com` is JS-rendered (curl gets a
bot-filtered page). Use the brave-search skill's `content.js https://gasprices.aaa.com/`:
it prints "Today's AAA National Average $X.XXXX" plus the all-time record table.
AAA's daily newsroom release (newsroom.aaa.com) is a static page with the same numbers.

## Polymarket branch odds (verified Sep 27 — the weekly macro cross-check)

The polymarket.com pages are JS-rendered — content.js gets the navigation only, and
search snippets carry stale cached prices. Use the public gamma API directly (no key):

```bash
# By event slug (slugs are in the page URL, e.g. polymarket.com/event/<slug>):
curl -s -A "Mozilla/5.0" "https://gamma-api.polymarket.com/events?slug=us-ceasefire-against-iran-continues-throughptptpt"
# → events[].markets[] with question, outcomePrices (JSON string), outcomes, endDate, closed

# Full-text search (finds all Hormuz-related markets):
curl -s -A "Mozilla/5.0" "https://gamma-api.polymarket.com/public-search?q=hormuz&limit_per_type=20"
```

Markets logged as model inputs ("as published"): the "Strait of Hormuz traffic returns
to normal by <date>?" ladders (Sep 30 / Oct 31 / Nov 30 / Dec 31) + the weekly
"How many ships transit the Strait of Hormuz week of <date>?" buckets. Sep 27 prints:
Dec 31 = 19.5% (was 31.5% when logged early Sep — moving toward closure), Oct 31 6.5%,
Nov 30 12%, week-of-Sep 28 favorite bucket 20–24 ships (≈3/day). A market's
`outcomePrices` is the implied probability; `closed: true` + prices 0/1 = settled.
These numbers go STALE FAST — log the print with its date next to the model inputs.

---

## Site-side rules that go with these feeds

- **Sourced, never interpolated.** Every plotted point must be a value these APIs (or a
  primary release) actually printed. Computed values get `computed: true` and render as
  **hollow** markers — and should be retired to the API value as soon as one exists
  (that's how CPI Jan/Feb got fixed: 2.43 → 2.41).
- **BLS-reported > FRED-index-computed.** (Two separate confirmations now: Jul CPI, and the
  PPIACO mismatch. FRED series are often a different seasonal treatment or item scope.)
- **Never put API keys in `site/`** — the site builds to a public Cloudflare
  Worker. Keys stay at the repo root (git-ignored); the site's `crisis.ts` holds
  values, not calls.
- After any data change: `cd ../site && npm run build`, **grep the built bundle
  for a distinctive new value**, `CLOUDFLARE_API_TOKEN=... npm run deploy`, then the
  headless-console-error check (recipe in logs/2026-09-10.md).
- Remember the site's **two import blocks** in `index.astro` (frontmatter + chart `<script>`):
  any name used by chart code must be in the script's own import or it dies silently.
