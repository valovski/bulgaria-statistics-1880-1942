# Verbatim Codebook and Variable Dictionary — DOI #1: Statistical Yearbooks of the Kingdom of Bulgaria (`1880–1942`, `v8.0.0-alpha.2`)

> **ALPHA PRE-RELEASE NOTICE (`v8.0.0-alpha.2` — AI-ASSISTED / UNAUDITED):** Per-table variable schemas and notes in this codebook are generated deterministically from [`codebook_master.csv`](codebook_master.csv) via [`build_codebooks.py`](build_codebooks.py) (primary visual transcription: **Google Gemini Neon**, `High`, Dec 2026; `100%` visual printed-header audit: **Google Gemini Hydrogen**, Dec 2026). All `82` primary CSV tables passed `verify_all.py` (`3,400` checks, `0` errors) and `audit_integrity.py` (`14,010` checks, `0` errors), and all `81/81` source CSVs underwent a complete front/back preface and cell-level footnote audit (documented in [`METHODOLOGY_EN.md`](METHODOLOGY_EN.md) and [`METHODOLOGY_BG.md`](METHODOLOGY_BG.md)). However, narrative prose is AI-drafted and the curator's independent stratified blind visual audit (`n = 370` / DOI [`1,110` pooled], `seed = 2026`, Clopper–Pearson 95% CI) and manual line-by-line review/rewrite have **not yet been completed** ahead of the frozen `v8.0.0` release.

This codebook documents the global data standards, missing-value semantics, analytical/geographic flags, all **245 Master Panel variables** (auto-synced with SPSS `.sav` DDI labels; variable-level source pages, formulas, and missing-year maps in [`master_panel_provenance.csv`](master_panel_provenance.csv) and [`PROVENANCE_AND_EXCLUSIONS.md`](PROVENANCE_AND_EXCLUSIONS.md)), the exact schema index of all **82 primary CSV tables**, and all **13 documented original primary-source print quirks**.

*(Complete machine-readable column types, byte sizes, and SHA-256 hashes of all 82 CSVs are stored in `datapackage.json`. For software guides see `exports/spss/README_SPSS.md`, `exports/gapminder/README_GAPMINDER.md` + `GAPMINDER_INDICATOR_DESCRIPTIONS.xlsx`, and `exports/excel/README_EXCEL_R_PYTHON.md`.)*

---

## 1. Variable Provenance Taxonomy (`Origin` Column)

Every variable documented below carries an explicit `Origin` classification so zero derivations or curator-constructed helper keys are ever implicit:

| `Origin` Tag | Definition | Verification Method |
| :--- | :--- | :--- |
| `printed_primary` | Raw count, amount, wage, yield, or primary measure transcribed verbatim from the printed NSI scan (printed dash `—` → `0`). | Stratified blind visual audit (`sample_blind_audit.py`) + `verify_all.py` |
| `printed_agg_rate` | Printed NSI total, subtotal, difference, average, percentage, or vital rate copied verbatim from the source scan. | 100% deterministic arithmetic checks in `verify_all.py` (Tier 2 visual fallback only for rate-only tables) |
| `curator_derived` | Deterministic analytical variable computed by the curator from primary columns (e.g., `*_calc`, `trade_balance_*`, `enp_*`); never overwrites a printed NSI value. | Formula documented explicitly + verified in `verify_all.py` |
| `structural_key` | Curator-constructed or source-identifying key, flag, date/period plotting key (e.g., exact midpoint `period_midyear = (start + end) / 2`, `year_end`, `lower_leva`/`upper_leva`), or metadata citation. | Enforced by `audit_integrity.py` and documented with explicit rules |

## 2. Verbatim Codebook Standard and 4-Rule Derivation Charter (Rules 1–4 / Classes D1–D4)

Every column in this collection carries explicit provenance in [`codebook_master.csv`](codebook_master.csv), and every individually derived or unit-scaled cell is indexed by exact coordinate (`csv_rel`, `csv_line`, `row_key`, `column_name`) in [`cell_derivation_manifest.csv`](cell_derivation_manifest.csv):

1. **Verbatim Archival Header and Footnote Alignment:** Each non-key column records its printed Bulgarian (`verbatim_header_bg`) and French (`verbatim_header_fr`) header from the cited NSI/GDS source, an exact literal English translation (`literal_label_en`), and any archival footnote or coverage note (`official_source_definition`, `ARCHIVAL_FOOTNOTES.md`).
2. **4-Rule Derivation Charter (Default = Forbidden):** No column or cell is derived ad hoc. Estimation, interpolation, imputation, unweighted proxy averaging, and interpretive recoding are prohibited. Under the **One-Row-Contamination Rule**, if even a single row in a column is summed, unit-scaled, or computed, the entire column is classified as `curator_derived` at the column level (excluding it from blind printed-cell audits), while `cell_derivation_manifest.csv` distinguishes the exact derived cells from verbatim printed rows on hybrid columns:
   - **Rule 1 (`D1` / `D3` / `D4`) — Longitudinal Unit and Taxonomy Continuity:** Deterministic, lossless unit scaling (`÷10`, `×10`, `÷1,000`, `×1,000`), `10:1` currency redenomination (1962 leva), sub-column alignment where NSI merged or split categories across editions, exact index chain-linking, or cross-table denominator joins.
   - **Rule 2 (`D1`) — Exact Algebraic Margin Closure:** `A + B` or `Total − Subset` reconstructed strictly from printed cells on the same archival page when NSI printed component counts without a combined total.
   - **Rule 3 (`D3` `*_calc`) — Arithmetic Verification Counterpart:** Recalculated total, index, or share paired beside an untouched printed figure when the archival source contains a printer's arithmetic error (zero silent corrections).
   - **Rule 4 (`D2`) — Standardized Analytical Ratios:** Denominator-safe rates, shares, per-capita indicators, and net balances rounded uniformly to **3 decimal places (`0.001`)**, excluded from blind printed-cell audits and validated by deterministic arithmetic CI checks.
3. **Strict Column-Origin Separation (`origin`):**
   - `structural_key`: Identifiers, temporal/geographic keys, and source-citation metadata.
   - `printed_primary`: Single verbatim printed archival count, amount, or measurement (`1:1` cell match).
   - `printed_agg_rate`: Single verbatim printed archival total, subtotal, percentage, rate, or index (`1:1` cell match).
   - `curator_derived`: Any column with one or more derived/transformed cells under Rules 1–4 (exact cell coordinates logged in `cell_derivation_manifest.csv`).

## 3. Missingness, Zero-Value and Flag Conventions

### 3.1 Global Standards and Missingness Semantics
- **Encoding and Syntax:** Primary CSVs use UTF-8 with BOM (`utf-8-sig`), RFC 4180 CSV, lowercase ASCII `snake_case` variable names. *(Gapminder CSVs use plain UTF-8 without BOM and human-readable headers for strict Vizabi/Gapminder Tools Offline compatibility.)*
- **Latest-Vintage Principle:** Values reflect the latest revised Yearbook publication (`1942_Г34` primary backbone; `1936_Г28`, `1935_Г27`, `1934_Г26` [pre-May 1934 civil society organizations], and `1931_Г23` for pre-1934 Okruzi, 1887–1926 ethnicity/religion, 1922–1930 strikes, 1930 army staffing, and 1927–28 household budgets; `1941_Г33` for the International Review missing from the scanned 1942 PDF).
- **Missing-Value and Zero Standardization Rule (ISO / DDI — Strict Print-Symbol Mapping):**
  - Original NSI print **`—` (em-dash)** = **True zero** (nil / zero occurrences, e.g., `0` anthracite output in 1896, `0` strikes in 1924, `0` Catholic suicides in Sofia in 1941) → encoded as **numeric `0`** across CSV, Excel (`.xlsx`), SPSS (`.sav`), R, and Python.
  - Original NSI print **`.` (dot), `...`, or blank cell** = **Missing / not reported / not collected / structurally inapplicable** (e.g., wartime gaps `1913–1918`, South Dobrudzha cities under Romanian rule `1920–1926`, unquoted exchange rates, pre-1941 Ruse Oblast rows) → encoded as **empty string `""`** in CSV, **true blank cell (`None`)** in Excel (`.xlsx`), **SPSS System-Missing (`SYSMIS`, displayed as `.`)** in `.sav` (keeping the row intact), and **`NA` / `NaN`** in R/Python. **Never impute `0` for missing cells (`NA`/`SYSMIS`).**
- **Licensing and Third-Party Source Attribution:** The curator's **CC BY 4.0** license applies exclusively to the curated CSV datasets, schemas, code, and documentation in this repository. Original scanned publications remain official public-domain state statistical documents of the National Statistical Institute of Bulgaria (`https://statlib.nsi.bg/bg`; Bulgarian Copyright Act Art. 4). Starting in `v8.0.0`, no raw NSI page-scan images are redistributed in `datasets/audit/`.

---

### 3.2 Standard Analytical and Geographic Flags (Exact Column Names)
| Variable | Values / Format | Meaning |
| :--- | :--- | :--- |
| `territory_code` | `1`–`6` (int) | Identifies the 6 official historical territorial regimes in `demography_01_population_1881_1942.csv` and Master Panel: `1` = `1881–1885` (`97,985.1 km²`), `2` = `1886–1913` (`96,345.5 km²`), `3` = `1914–1915` (`111,836.9 km²`), `4` = `1916–1919` (`114,424.5 km²`), `5` = `1920–1940` (`103,146.2 km²`), `6` = `1941–1942` incl. Southern Dobrudzha (`110,842.0 km²`, excl. WWII newly administered territories). |
| `flag_calendar_1916` | `0` / `1` | `1` in `1916` (Gregorian calendar reform year, 352 calendar days). |
| `flag_war_period` | `0` / `1` | `1` in Balkan Wars / WWI / WWII war years. |
| `flag_currency_regime` | `1`–`3` (int) | Matches exact coding in `economy_01_wages_1895_1941.csv`, Master Panel and SPSS value labels: `1` = Gold Lev (`1895–1915`), `2` = WWI/post-WWI inflation (`1916–1923`), `3` = De facto / legal stabilized Lev (`1924–1941`; note WWII price inflation begins in `1940–1941`). |
| `flag_includes_wwii_territories` | `0` / `1` | `1` when data include WWII newly administered territories (`Битоля`, `Скопие`, `Бѣломорие` — `1941` chitalishta, cinemas, posts/telephones, prisons, and `1941/42` theaters). Do not divide `flag=1` counts by `1941` demographic population (`110,842 km²`, `flag=0`). |
| `flag_preliminary` | `0` / `1` | `1` when marked `* Предварителни данни` (e.g., Sofia Univ. `1941/42`, Cooperatives `1941`). |
| `admin_system` | `okrug_1909_1933` / `oblast_1934_1940` / `oblast_1934_1941` / `oblast_1941_1942` / `national_total_pre_1941` | Mandatory geographic regime key on all `03_regions/` tables. Use `region_crosswalk_okruzi_to_oblasti.csv` for longitudinal harmonization across May 1934. |
| `data_tier` | `secondary_compiled (League of Nations via GSB 1941)` | Explicitly tags all secondary League of Nations international benchmark tables in `04_international/` (separating them from primary Bulgarian GSB statistics in Layers 01–03). |

---

## 4. Confirmed Original NSI Print Quirks (`[QUIRK]`) and Double-Count Prevention

### 4.1 Documented Original Primary-Source Print Quirks (Preserved Faithfully)
Following the international **Verbatim Transcription Standard (ICPSR / IPUMS / Clio Infra)**, authentic printer typos in the original GSB Yearbooks are **never silently altered**; they are preserved exactly as printed and documented below:

| # | Dataset | Source Page | Printed Value vs. Mathematical Identity | Notes |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `households_01_size_by_class_1934.csv` | `1942_Г34`, p. 33 | `transport/worker hh_size=8` printed **`336`** vs. `386` (sum `1,284,943` vs. `1,284,993`) | Confirmed at 350 DPI. |
| 2 | `households_03_budgets_by_class_1927_1928.csv` | `1931_Г23`, p. 346 | Civil servants `60–72k` `inc_main_occ_head` printed **`33,875`** vs. `38,875` (`+5,000`) | Triangulated against cols `b)` and `c)`. |
| 3 | `households_03_budgets_by_class_1927_1928.csv` | `1931_Г23`, p. 346 | Civil servants `60–72k` `exp_food` printed **`24,933`** vs. `24,983` (`+50`) | Triangulated against cols `b)` and `c)`. |
| 4 | `health_01_public_health_1936_1941.csv` | `1942_Г34`, p. 150 | `1939` feldshers `355+157+668 = 1,180` vs. printed total **`1,190`** (`+10`) | Confirmed at 360 DPI. |
| 5 | `culture_01_periodicals_press_1938_1941.csv` | `1942_Г34`, p. 767 | Table 4 `1939` sums to **`392` magazines / `905` total** vs. `393 / 906` in Tables 1–3 | 1 magazine without region assignment. |
| 6 | `culture_03_theaters_1937_1942.csv` | `1942_Г34`, p. 769 | `1941/42` theater rows sum to **`24`** vs. printed ensemble **`22`** | All 16 other numeric columns sum identically. |
| 7 | `culture_02_cinemas_by_region_1939_1941.csv` | `1942_Г34`, p. 770 | `1939` silent (`29`) + sound (`10,480`) = `10,509` vs. printed **`10,524`** | 15 unclassified films. |
| 8 | `intl_01_vital_stats_41_countries_1935_1939.csv` | `1941_Г33`, p. 833 | British India `1937`: `births − deaths = 3,275,882` vs. printed **`3,276,082`** (`+200`) | Also minor original print quirks in Portugal `1938`, NZ `1939`, N. Ireland `1900–02`, Austria (misprinted `"1933–33"` for `1930–33`), Sofia Okrug `1909–12` (`26.9` vs. `20.9`), and `1910` trade total (`305,409` vs. `306,409`). |

---

## 5. Master Panel Reference, File Schema Index and Expansion Registry

### 5.1 Complete Master Panel Variable Dictionary (`bulgaria_master_panel_1881_1942.csv`, 62 × 245)
Auto-verified 1:1 against [`codebook_master.csv`](codebook_master.csv), [`bulgaria_master_panel_1881_1942_codebook.md`](codebooks/01_national_time_series/bulgaria_master_panel_1881_1942_codebook.md), and native SPSS `.sav` DDI labels:

| # | Variable Name | Origin | Literal EN Label / DDI Description | Non-Missing Years |
| :-: | :--- | :---: | :--- | :--- |
| 1 | `year` | `structural_key` | Year (unpivoted from 1938–1941 column groups) | 1881–1942 (n=62) |
| 2 | `is_census_start` | `structural_key` | Indicator derived from '*' marker on census-start years | 1881–1942 (n=62) |
| 3 | `area_km2` | `printed_primary` | Area in square kilometers | 1881–1942 (n=62) |
| 4 | `pop_start_male` | `printed_primary` | Population toward the beginning of the year: male | 1881–1942 (n=62) |
| 5 | `pop_start_female` | `printed_primary` | Population toward the beginning of the year: female | 1881–1942 (n=62) |
| 6 | `pop_start_total` | `printed_agg_rate` | Population toward the beginning of the year: total | 1881–1942 (n=62) |
| 7 | `pop_mid_male` | `printed_primary` | Population toward the middle of the year: male | 1881–1941 (n=61) |
| 8 | `pop_mid_female` | `printed_primary` | Population toward the middle of the year: female | 1881–1941 (n=61) |
| 9 | `pop_mid_total` | `curator_derived` | Population toward the middle of the year: total | 1881–1941 (n=61) |
| 10 | `density_start_per_km2` | `printed_agg_rate` | Population density at the beginning of the year (per sq. km) | 1881–1942 (n=62) |
| 11 | `territory_regime` | `structural_key` | Curator territorial regime label | 1881–1942 (n=62) |
| 12 | `territory_code` | `structural_key` | Curator territorial regime numeric code | 1881–1942 (n=62) |
| 13 | `flag_calendar_1916` | `structural_key` | Flag for 1916 Gregorian calendar reform year | 1881–1942 (n=62) |
| 14 | `flag_war_period` | `structural_key` | Flag for war period rows | 1881–1942 (n=62) |
| 15 | `pop_mid_vital_scope` | `printed_primary` | Population toward the middle of the year | 1890–1941 (n=45) |
| 16 | `marriages` | `printed_primary` | Marriages (number) | 1890–1941 (n=45) |
| 17 | `live_births_male` | `printed_primary` | Live births: male | 1890–1941 (n=45) |
| 18 | `live_births_female` | `printed_primary` | Live births: female | 1890–1941 (n=45) |
| 19 | `live_births_total` | `printed_agg_rate` | Live births: total | 1890–1941 (n=45) |
| 20 | `stillbirths_male` | `printed_primary` | Stillbirths: male | 1890–1941 (n=45) |
| 21 | `stillbirths_female` | `printed_primary` | Stillbirths: female | 1890–1941 (n=45) |
| 22 | `stillbirths_total` | `printed_agg_rate` | Stillbirths: total | 1890–1941 (n=45) |
| 23 | `deaths_male` | `printed_primary` | Deaths: male | 1890–1941 (n=45) |
| 24 | `deaths_female` | `printed_primary` | Deaths: female | 1890–1941 (n=45) |
| 25 | `deaths_total` | `printed_agg_rate` | Deaths: total | 1890–1941 (n=45) |
| 26 | `nat_increase_male` | `printed_agg_rate` | Natural increase: male | 1890–1941 (n=45) |
| 27 | `nat_increase_female` | `printed_agg_rate` | Natural increase: female | 1890–1941 (n=45) |
| 28 | `nat_increase_total` | `printed_agg_rate` | Natural increase: total | 1890–1941 (n=45) |
| 29 | `marriage_rate_per1000` | `printed_agg_rate` | Marriages per 1,000 inhabitants | 1890–1941 (n=45) |
| 30 | `live_birth_rate_per1000` | `printed_agg_rate` | Live births per 1,000 inhabitants | 1890–1941 (n=45) |
| 31 | `death_rate_per1000` | `printed_agg_rate` | Deaths per 1,000 inhabitants | 1890–1941 (n=45) |
| 32 | `nat_increase_rate_per1000` | `printed_agg_rate` | Natural increase per 1,000 inhabitants | 1890–1941 (n=45) |
| 33 | `sex_ratio_live_m_per1000f` | `printed_agg_rate` | Boys per 1,000 girls among live births | 1890–1941 (n=45) |
| 34 | `sex_ratio_still_m_per1000f` | `printed_agg_rate` | Boys per 1,000 girls among stillbirths | 1890–1941 (n=45) |
| 35 | `sex_ratio_deaths_m_per1000f` | `printed_agg_rate` | Deceased men per 1,000 deceased women | 1890–1941 (n=45) |
| 36 | `stillbirth_rate_male_per1000` | `printed_agg_rate` | Stillbirths per 1,000 births: boys | 1890–1941 (n=45) |
| 37 | `stillbirth_rate_female_per1000` | `printed_agg_rate` | Stillbirths per 1,000 births: girls | 1890–1941 (n=45) |
| 38 | `stillbirth_rate_total_per1000` | `printed_agg_rate` | Stillbirths per 1,000 births: total | 1890–1941 (n=45) |
| 39 | `flag_war_registration_scope` | `structural_key` | Flag for war-period registration scope | 1890–1941 (n=45) |
| 40 | `urban_pop_mid` | `printed_primary` | Urban pop mid | 1913–1941 (n=29) |
| 41 | `urban_birth_rate_per1000` | `printed_agg_rate` | Urban birth rate per1000 | 1913–1941 (n=29) |
| 42 | `urban_death_rate_per1000` | `printed_agg_rate` | Urban death rate per1000 | 1913–1941 (n=29) |
| 43 | `urban_nat_increase_rate_per1000` | `printed_agg_rate` | Urban nat increase rate per1000 | 1913–1941 (n=29) |
| 44 | `rural_pop_mid` | `printed_primary` | Rural pop mid | 1913–1941 (n=29) |
| 45 | `rural_birth_rate_per1000` | `printed_agg_rate` | Rural birth rate per1000 | 1913–1941 (n=29) |
| 46 | `rural_death_rate_per1000` | `printed_agg_rate` | Rural death rate per1000 | 1913–1941 (n=29) |
| 47 | `rural_nat_increase_rate_per1000` | `printed_agg_rate` | Rural nat increase rate per1000 | 1913–1941 (n=29) |
| 48 | `legit_rate_under1y_per1000` | `printed_agg_rate` | Legitimate infants deceased up to 1 year per 1,000 births | 1912–1941 (n=20) |
| 49 | `illegit_rate_under1y_per1000` | `printed_agg_rate` | Illegitimate infants deceased at age under 1 year per 1,000 births | 1912–1941 (n=20) |
| 50 | `total_infant_deaths_under1y` | `curator_derived` | Curator-computed sum of legitimate and illegitimate deaths under age 1 year | 1912–1941 (n=20) |
| 51 | `total_infant_mortality_per1000` | `curator_derived` | Curator-computed total infant deaths under 1 year per 1,000 total live births | 1912–1941 (n=20) |
| 52 | `illegit_birth_share_pct` | `curator_derived` | Curator-computed percentage share of illegitimate births in total live births | 1912–1941 (n=20) |
| 53 | `urban_infant_mortality_per1000` | `printed_agg_rate` | Urban infant mortality per1000 | 1912–1941 (n=20) |
| 54 | `rural_infant_mortality_per1000` | `printed_agg_rate` | Rural infant mortality per1000 | 1912–1941 (n=20) |
| 55 | `suicides_male` | `printed_primary` | Suicides: male | 1900–1941 (n=33) |
| 56 | `suicides_female` | `printed_primary` | Suicides: female | 1900–1941 (n=33) |
| 57 | `suicides_total` | `printed_agg_rate` | Suicides: total | 1900–1941 (n=36) |
| 58 | `attempts_male` | `printed_primary` | Suicide attempts: male | 1900–1941 (n=33) |
| 59 | `attempts_female` | `printed_primary` | Suicide attempts: female | 1900–1941 (n=33) |
| 60 | `attempts_total` | `printed_agg_rate` | Suicide attempts: total | 1900–1941 (n=36) |
| 61 | `suic_and_att_male` | `printed_agg_rate` | Total suicides and attempts: male | 1900–1941 (n=33) |
| 62 | `suic_and_att_female` | `printed_agg_rate` | Total suicides and attempts: female | 1900–1941 (n=33) |
| 63 | `suic_and_att_total` | `printed_agg_rate` | Total suicides and attempts: total | 1900–1941 (n=36) |
| 64 | `suic_att_rate_male_per1M` | `printed_agg_rate` | Suicides and suicide attempts per 1,000,000 inhabitants: male | 1900–1941 (n=33) |
| 65 | `suic_att_rate_female_per1M` | `printed_agg_rate` | Suicides and suicide attempts per 1,000,000 inhabitants: female | 1900–1941 (n=33) |
| 66 | `suic_att_rate_total_per1M` | `printed_agg_rate` | Suicides and suicide attempts per 1,000,000 inhabitants: total | 1900–1941 (n=35) |
| 67 | `flag_attempts_reporting_shift_1926` | `structural_key` | Flag for 1926 shift in suicide attempts reporting | 1900–1941 (n=36) |
| 68 | `urban_pop_share_pct` | `curator_derived` | Urban pop share pct | 1913–1941 (n=29) |
| 69 | `completed_suicide_rate_per1M` | `printed_agg_rate` | Completed suicide rate per1m | 1900–1941 (n=36) |
| 70 | `wage_ordinary_worker_leva` | `printed_primary` | Daily wage of an ordinary worker / unskilled laborer (leva) | 1895–1941 (n=47) |
| 71 | `wage_mason_leva` | `printed_primary` | Daily wage of a mason (leva) | 1895–1941 (n=47) |
| 72 | `wage_ordinary_worker_idx1929_calc` | `curator_derived` | Curator-recalculated wage index of an ordinary worker (1929 = 100) | 1895–1941 (n=47) |
| 73 | `wage_mason_idx1929_printed` | `printed_agg_rate` | Wage index of a mason (1929 = 100, printed) | 1895–1941 (n=47) |
| 74 | `skill_premium_mason_to_worker` | `curator_derived` | Curator-computed ratio of mason daily wage to ordinary worker daily wage | 1895–1941 (n=47) |
| 75 | `flag_currency_regime` | `structural_key` | Flag for currency regime period | 1895–1941 (n=47) |
| 76 | `col_food_1929` | `printed_agg_rate` | Cost-of-living index, food (1929 = 100) | 1929–1941 (n=13) |
| 77 | `col_total_1908_12` | `printed_agg_rate` | Cost-of-living index, total (1908–1912 = 100) | 1929–1941 (n=13) |
| 78 | `col_total_1914` | `printed_agg_rate` | Cost-of-living index, total (1914 = 100) | 1929–1941 (n=13) |
| 79 | `col_total_1929` | `printed_agg_rate` | Cost-of-living index, total (1929 = 100) | 1929–1941 (n=13) |
| 80 | `real_wage_worker_idx1929` | `curator_derived` | Real wage worker idx1929 | 1929–1941 (n=13) |
| 81 | `real_wage_mason_idx1929` | `curator_derived` | Real wage mason idx1929 | 1929–1941 (n=13) |
| 82 | `wheat_primary_kgha` | `curator_derived` | Primary wheat yield per hectare coalescing combined wheat (1896/97–1898/99, 1936/37–1939/40) and winter wheat (1902/03–1935/36) (kg/ha) | 1897–1940 (n=41) |
| 83 | `maize_kgha` | `printed_agg_rate` | Yield per hectare, maize (kg/ha) | 1897–1940 (n=41) |
| 84 | `oats_kgha` | `printed_agg_rate` | Yield per hectare, oats (kg/ha) | 1897–1940 (n=41) |
| 85 | `tobacco_kgha` | `printed_agg_rate` | Yield per hectare, tobacco (kg/ha) | 1897–1940 (n=41) |
| 86 | `sugar_beet_kgha` | `printed_agg_rate` | Yield per hectare, sugar beet (kg/ha) | 1898–1940 (n=40) |
| 87 | `sunflower_kgha` | `printed_agg_rate` | Yield per hectare, sunflower (kg/ha) | 1920–1940 (n=21) |
| 88 | `salt_kg_pc` | `curator_derived` | Salt consumption per capita (kg) | 1911–1940 (n=25) |
| 89 | `tobacco_mfg_kg_pc` | `curator_derived` | Manufactured tobacco consumption per capita (kg) | 1911–1940 (n=25) |
| 90 | `sugar_kg_pc` | `curator_derived` | Sugar consumption per capita (kg) | 1911–1940 (n=25) |
| 91 | `wine_L_pc` | `curator_derived` | Wine consumption per capita (liters) | 1911–1940 (n=25) |
| 92 | `rakia_L_pc` | `curator_derived` | Rakia consumption per capita (liters) | 1911–1940 (n=25) |
| 93 | `beer_L_pc` | `curator_derived` | Beer consumption per capita (liters) | 1911–1940 (n=25) |
| 94 | `wheat_rye_maslin_kg_pc` | `curator_derived` | Wheat, rye and maslin remainder for sowing/consumption per capita (kg) | 1911–1940 (n=25) |
| 95 | `maize_kg_pc` | `curator_derived` | Maize remainder for sowing/consumption per capita (kg) | 1911–1940 (n=25) |
| 96 | `crime_office_conv` | `printed_primary` | Crime office conv | 1921–1941 (n=21) |
| 97 | `crime_persons_conv` | `printed_primary` | Crime persons conv | 1921–1941 (n=21) |
| 98 | `crime_property_conv` | `printed_primary` | Crime property conv | 1921–1941 (n=21) |
| 99 | `crime_state_conv` | `printed_primary` | Crime state conv | 1921–1941 (n=21) |
| 100 | `crime_total_conv` | `printed_agg_rate` | Crime total conv | 1921–1941 (n=21) |
| 101 | `crime_office_conv_per100k` | `printed_agg_rate` | Crime office conv per100k | 1921–1941 (n=21) |
| 102 | `crime_persons_conv_per100k` | `printed_agg_rate` | Crime persons conv per100k | 1921–1941 (n=21) |
| 103 | `crime_property_conv_per100k` | `printed_agg_rate` | Crime property conv per100k | 1921–1941 (n=21) |
| 104 | `crime_state_conv_per100k` | `printed_agg_rate` | Crime state conv per100k | 1921–1941 (n=21) |
| 105 | `crime_total_conv_per100k` | `printed_agg_rate` | Crime total conv per100k | 1921–1941 (n=21) |
| 106 | `crime_total_perp` | `printed_agg_rate` | Crime total perp | 1921–1941 (n=21) |
| 107 | `crime_total_perp_per100k` | `printed_agg_rate` | Crime total perp per100k | 1921–1941 (n=21) |
| 108 | `flag_right_censored_perp` | `structural_key` | Curator flag for right-censored perpetration-year counts | 1921–1941 (n=21) |
| 109 | `flag_post_1934_special_laws` | `structural_key` | Curator flag for post-1934 special laws series break | 1921–1941 (n=21) |
| 110 | `edu_schools_total` | `printed_agg_rate` | Edu schools total | 1912–1942 (n=23) |
| 111 | `edu_students_total` | `printed_agg_rate` | Edu students total | 1912–1942 (n=23) |
| 112 | `edu_teachers_total` | `printed_agg_rate` | Edu teachers total | 1912–1942 (n=23) |
| 113 | `edu_university_students` | `printed_primary` | Edu university students | 1912–1942 (n=23) |
| 114 | `edu_students_per_teacher` | `curator_derived` | Edu students per teacher | 1912–1942 (n=23) |
| 115 | `election_turnout_total_pct` | `printed_agg_rate` | Election turnout total pct | 1903–1940 (n=12) |
| 116 | `election_turnout_urban_pct` | `printed_agg_rate` | Election turnout urban pct | 1903–1940 (n=12) |
| 117 | `election_turnout_rural_pct` | `printed_agg_rate` | Election turnout rural pct | 1903–1940 (n=12) |
| 118 | `election_electors_total` | `printed_agg_rate` | Election electors total | 1903–1940 (n=12) |
| 119 | `divorces_urban` | `printed_primary` | Divorces in towns/cities (number) | 1926–1941 (n=16) |
| 120 | `divorces_rural` | `printed_primary` | Divorces in villages (number) | 1926–1941 (n=16) |
| 121 | `divorces_total` | `printed_agg_rate` | Total divorces (number) | 1926–1941 (n=16) |
| 122 | `divorces_urban_per1000mar` | `printed_agg_rate` | Divorces in towns/cities per 1,000 marriages (FR: new marriages) | 1926–1941 (n=16) |
| 123 | `divorces_rural_per1000mar` | `printed_agg_rate` | Divorces in villages per 1,000 marriages (FR: new marriages) | 1926–1941 (n=16) |
| 124 | `divorces_total_per1000mar` | `printed_agg_rate` | Total divorces per 1,000 marriages (FR: new marriages) | 1926–1941 (n=16) |
| 125 | `labor_strikes_n` | `printed_primary` | Labor strikes n | 1922–1936 (n=15) |
| 126 | `labor_strike_estab_n` | `printed_primary` | Labor strike estab n | 1922–1936 (n=15) |
| 127 | `labor_strike_days_cal` | `printed_primary` | Labor strike days cal | 1922–1936 (n=15) |
| 128 | `labor_strikers_n` | `printed_primary` | Labor strikers n | 1922–1936 (n=15) |
| 129 | `labor_strikes_full_succ` | `printed_primary` | Labor strikes full succ | 1922–1936 (n=15) |
| 130 | `labor_strikes_part_succ` | `printed_primary` | Labor strikes part succ | 1922–1936 (n=15) |
| 131 | `labor_strikes_failure` | `printed_primary` | Labor strikes failure | 1922–1936 (n=15) |
| 132 | `mig_emigrants_m` | `printed_primary` | Mig emigrants m | 1937–1941 (n=5) |
| 133 | `mig_emigrants_f` | `printed_primary` | Mig emigrants f | 1937–1941 (n=5) |
| 134 | `mig_emigrants_total` | `printed_agg_rate` | Mig emigrants total | 1937–1941 (n=5) |
| 135 | `mig_immigrants_m` | `printed_primary` | Mig immigrants m | 1937–1941 (n=5) |
| 136 | `mig_immigrants_f` | `printed_primary` | Mig immigrants f | 1937–1941 (n=5) |
| 137 | `mig_immigrants_total` | `printed_agg_rate` | Mig immigrants total | 1937–1941 (n=5) |
| 138 | `mig_net_balance` | `printed_primary` | Mig net balance | 1937–1941 (n=5) |
| 139 | `uni_sofia_enr_m` | `printed_primary` | Uni sofia enr m | 1932–1942 (n=11) |
| 140 | `uni_sofia_enr_f` | `printed_primary` | Uni sofia enr f | 1932–1942 (n=11) |
| 141 | `uni_sofia_enr_total` | `printed_agg_rate` | Uni sofia enr total | 1932–1942 (n=11) |
| 142 | `uni_sofia_grad_m` | `printed_primary` | Uni sofia grad m | 1932–1942 (n=11) |
| 143 | `uni_sofia_grad_f` | `printed_primary` | Uni sofia grad f | 1932–1942 (n=11) |
| 144 | `uni_sofia_grad_total` | `printed_agg_rate` | Uni sofia grad total | 1932–1942 (n=11) |
| 145 | `uni_sofia_female_pct` | `printed_agg_rate` | Uni sofia female pct | 1932–1942 (n=11) |
| 146 | `cult_newspapers_n` | `printed_primary` | Cult newspapers n | 1938–1941 (n=4) |
| 147 | `cult_magazines_n` | `printed_primary` | Cult magazines n | 1938–1941 (n=4) |
| 148 | `cult_periodicals_total` | `printed_agg_rate` | Cult periodicals total | 1938–1941 (n=4) |
| 149 | `cult_books_bg_orig` | `printed_primary` | Cult books bg orig | 1939–1941 (n=3) |
| 150 | `cult_books_bg_trans` | `printed_primary` | Cult books bg trans | 1939–1941 (n=3) |
| 151 | `cult_books_foreign` | `printed_primary` | Cult books foreign | 1939–1941 (n=3) |
| 152 | `cult_books_total` | `printed_agg_rate` | Cult books total | 1939–1941 (n=3) |
| 153 | `cult_books_sociology` | `printed_primary` | Cult books sociology | 1939–1941 (n=3) |
| 154 | `cult_theater_attendance` | `printed_primary` | Cult theater attendance | 1938–1942 (n=5) |
| 155 | `cult_theater_perfs` | `printed_primary` | Cult theater perfs | 1938–1942 (n=5) |
| 156 | `cult_theater_rev_1000lv` | `printed_primary` | Cult theater rev 1000lv | 1938–1942 (n=5) |
| 157 | `cult_cinemas_n` | `printed_primary` | Cult cinemas n | 1939–1941 (n=3) |
| 158 | `cult_cinema_films_n` | `printed_primary` | Cult cinema films n | 1939–1941 (n=3) |
| 159 | `census_urban_pct` | `printed_agg_rate` | Census urban pct | 1887–1934 (n=8) |
| 160 | `census_literacy_pct_total` | `printed_agg_rate` | Census literacy pct total | 1910–1934 (n=4) |
| 161 | `census_literacy_pct_female` | `printed_agg_rate` | Census literacy pct female | 1910–1934 (n=4) |
| 162 | `census_orthodox_pct` | `printed_agg_rate` | Census orthodox pct | 1887–1926 (n=7) |
| 163 | `census_bulgarian_pct` | `printed_agg_rate` | Census bulgarian pct | 1910–1926 (n=3) |
| 164 | `health_doctors_n` | `printed_primary` | Health doctors n | 1936–1941 (n=6) |
| 165 | `health_dentists_n` | `printed_primary` | Health dentists n | 1936–1941 (n=6) |
| 166 | `health_feldshers_n` | `printed_primary` | Health feldshers n | 1936–1941 (n=6) |
| 167 | `health_midwives_n` | `printed_primary` | Health midwives n | 1936–1941 (n=6) |
| 168 | `health_tb_beds_n` | `curator_derived` | Health tb beds n | 1936–1940 (n=5) |
| 169 | `health_contag_cases` | `printed_primary` | Health contag cases | 1936–1941 (n=6) |
| 170 | `health_contag_deaths` | `printed_primary` | Health contag deaths | 1936–1941 (n=6) |
| 171 | `infra_rail_km` | `printed_primary` | Infra rail km | 1888–1940 (n=17) |
| 172 | `infra_post_stations` | `printed_primary` | Infra post stations | 1911–1941 (n=12) |
| 173 | `infra_letters_1000` | `printed_primary` | Infra letters 1000 | 1911–1941 (n=12) |
| 174 | `infra_tel_subscribers` | `printed_primary` | Infra tel subscribers | 1929–1941 (n=13) |
| 175 | `infra_telegrams_1000` | `printed_primary` | Infra telegrams 1000 | 1911–1941 (n=12) |
| 176 | `infra_radio_rev_1000lv` | `printed_primary` | Infra radio rev 1000lv | 1936–1941 (n=6) |
| 177 | `infra_radio_subs_n` | `printed_primary` | Infra radio subs n | 1941–1941 (n=1) |
| 178 | `trade_imports_1000lv` | `printed_primary` | Trade imports 1000lv | 1891–1941 (n=51) |
| 179 | `trade_exports_1000lv` | `printed_primary` | Trade exports 1000lv | 1891–1941 (n=51) |
| 180 | `trade_imports_1000chf` | `printed_primary` | Trade imports 1000chf | 1891–1941 (n=51) |
| 181 | `trade_exports_1000chf` | `printed_primary` | Trade exports 1000chf | 1891–1941 (n=51) |
| 182 | `trade_balance_1000lv` | `curator_derived` | Trade balance 1000lv | 1891–1941 (n=51) |
| 183 | `trade_exp_per_100_imp` | `printed_primary` | Trade exp per 100 imp | 1891–1941 (n=51) |
| 184 | `trade_germany_imp_pct` | `printed_agg_rate` | Trade germany imp pct | 1937–1941 (n=5) |
| 185 | `trade_germany_exp_pct` | `printed_agg_rate` | Trade germany exp pct | 1937–1941 (n=5) |
| 186 | `budget_exp_total_1000lv` | `printed_agg_rate` | Budget exp total 1000lv | 1914–1941 (n=7) |
| 187 | `budget_exp_war_1000lv` | `printed_primary` | Budget exp war 1000lv | 1914–1941 (n=7) |
| 188 | `budget_exp_edu_1000lv` | `printed_primary` | Budget exp edu 1000lv | 1914–1941 (n=7) |
| 189 | `budget_exp_debt_1000lv` | `printed_primary` | Budget exp debt 1000lv | 1914–1941 (n=7) |
| 190 | `budget_exp_interior_1000lv` | `printed_primary` | Budget exp interior 1000lv | 1914–1941 (n=7) |
| 191 | `budget_war_pct_reg` | `printed_agg_rate` | Budget war pct reg | 1914–1941 (n=7) |
| 192 | `budget_edu_pct_reg` | `printed_agg_rate` | Budget edu pct reg | 1914–1941 (n=7) |
| 193 | `coop_total_n` | `printed_agg_rate` | Coop total n | 1938–1941 (n=4) |
| 194 | `coop_members_total` | `printed_agg_rate` | Coop members total | 1938–1941 (n=4) |
| 195 | `fin_protested_bills_n` | `printed_primary` | Fin protested bills n | 1927–1941 (n=15) |
| 196 | `fin_protested_1000lv` | `printed_primary` | Fin protested 1000lv | 1927–1941 (n=15) |
| 197 | `fin_bankruptcies_n` | `printed_primary` | Fin bankruptcies n | 1934–1941 (n=8) |
| 198 | `accidents_work_n` | `printed_primary` | Accidents work n | 1937–1941 (n=5) |
| 199 | `accidents_work_fatal` | `printed_primary` | Accidents work fatal | 1937–1941 (n=5) |
| 200 | `trade_imports_chf_pc` | `curator_derived` | Trade imports chf pc | 1891–1940 (n=50) |
| 201 | `trade_exports_chf_pc` | `curator_derived` | Trade exports chf pc | 1891–1940 (n=50) |
| 202 | `trade_total_chf_pc` | `curator_derived` | Trade total chf pc | 1891–1940 (n=50) |
| 203 | `trade_balance_1000chf` | `curator_derived` | Trade balance 1000chf | 1891–1941 (n=51) |
| 204 | `budget_war_to_edu_ratio` | `curator_derived` | Budget war to edu ratio | 1914–1941 (n=7) |
| 205 | `health_doctors_per_10k` | `curator_derived` | Health doctors per 10k | 1936–1941 (n=6) |
| 206 | `health_dentists_per_10k` | `curator_derived` | Health dentists per 10k | 1936–1941 (n=6) |
| 207 | `health_midwives_per_10k` | `curator_derived` | Health midwives per 10k | 1936–1941 (n=6) |
| 208 | `health_tb_beds_per_100k` | `curator_derived` | Health tb beds per 100k | 1936–1940 (n=5) |
| 209 | `infra_rail_km_per_1000km2` | `curator_derived` | Infra rail km per 1000km2 | 1888–1940 (n=17) |
| 210 | `infra_rail_km_per_100k_pop` | `curator_derived` | Infra rail km per 100k pop | 1888–1940 (n=17) |
| 211 | `infra_tel_per_10k_pop` | `curator_derived` | Infra tel per 10k pop | 1929–1940 (n=12) |
| 212 | `infra_letters_pc` | `curator_derived` | Infra letters pc | 1911–1940 (n=11) |
| 213 | `coop_members_pct_pop` | `curator_derived` | Coop members pct pop | 1938–1941 (n=4) |
| 214 | `edu_students_per_1000_pop` | `curator_derived` | Edu students per 1000 pop | 1912–1940 (n=21) |
| 215 | `uni_sofia_grad_female_pct` | `curator_derived` | Uni sofia grad female pct | 1932–1942 (n=11) |
| 216 | `urban_to_rural_birth_ratio` | `curator_derived` | Urban to rural birth ratio | 1913–1941 (n=29) |
| 217 | `urban_to_rural_imr_ratio` | `curator_derived` | Urban to rural imr ratio | 1912–1941 (n=20) |
| 218 | `money_banknotes_dec_1000lv` | `printed_primary` | Money banknotes dec 1000lv | 1911–1941 (n=26) |
| 219 | `money_coins_dec_1000lv` | `printed_primary` | Money coins dec 1000lv | 1928–1941 (n=14) |
| 220 | `money_currency_total_dec_1000lv` | `curator_derived` | Money currency total dec 1000lv | 1928–1941 (n=14) |
| 221 | `fx_chf_100_lv` | `printed_agg_rate` | BNB average selling exchange rate (devises): Switzerland, 100 francs (leva) | 1911–1941 (n=31) |
| 222 | `fx_usd_1_lv` | `printed_agg_rate` | BNB average selling exchange rate (devises): United States, 1 dollar (leva) | 1913–1941 (n=29) |
| 223 | `fx_gbp_1_lv` | `printed_agg_rate` | BNB average selling exchange rate (devises): England, 1 pound sterling (leva) | 1911–1941 (n=31) |
| 224 | `fx_rm_100_lv` | `printed_agg_rate` | BNB average selling exchange rate (devises): Germany, 100 gold marks / reichsmarks (leva) | 1911–1941 (n=31) |
| 225 | `fx_frf_100_lv` | `printed_agg_rate` | BNB average selling exchange rate (devises): France, 100 francs (leva) | 1911–1941 (n=31) |
| 226 | `wpi_general_1914` | `printed_agg_rate` | Wholesale price index by commodity group (1914 = 100): general index | 1929–1941 (n=13) |
| 227 | `wpi_export_1934_35` | `printed_agg_rate` | Wholesale prices (commerce point of view): export goods, 1934/35 = 100.0 | 1929–1941 (n=13) |
| 228 | `wpi_import_1934_35` | `printed_agg_rate` | Wholesale prices (commerce point of view): import goods, 1934/35 = 100.0 | 1929–1941 (n=13) |
| 229 | `terms_of_trade_export_import` | `curator_derived` | Terms of trade export import | 1929–1941 (n=13) |
| 230 | `rent_2room_12city_lv` | `printed_primary` | 2-room dwelling rent — 12-city average (leva) | 1914–1941 (n=10) |
| 231 | `coal_grand_total_t` | `printed_primary` | Gross coal production: grand total (tonnes) | 1896–1939 (n=44) |
| 232 | `elec_prod_total_1000kwh` | `printed_primary` | Production from power stations: total (thousand kWh) | 1933–1941 (n=9) |
| 233 | `elec_capacity_kw` | `printed_primary` | Capacity of electricity-producing machines in all power stations (kW) | 1933–1941 (n=9) |
| 234 | `ind_wage_male_lv` | `printed_primary` | Ind wage male lv | 1937–1941 (n=5) |
| 235 | `ind_wage_female_lv` | `printed_primary` | Ind wage female lv | 1937–1941 (n=5) |
| 236 | `ind_wage_female_to_male_pct` | `curator_derived` | Ind wage female to male pct | 1937–1941 (n=5) |
| 237 | `welfare_ret_pensions_n` | `printed_primary` | Welfare ret pensions n | 1927–1941 (n=15) |
| 238 | `welfare_state_pensions_n` | `printed_primary` | Welfare state pensions n | 1927–1941 (n=15) |
| 239 | `welfare_socins_rev_1000lv` | `printed_primary` | Welfare socins rev 1000lv | 1926–1940 (n=15) |
| 240 | `welfare_socins_exp_1000lv` | `printed_primary` | Welfare socins exp 1000lv | 1926–1940 (n=15) |
| 241 | `cls_conscripts_total` | `printed_agg_rate` | Cls conscripts total | 1929–1939 (n=11) |
| 242 | `cls_workdays_state_total` | `printed_agg_rate` | Cls workdays state total | 1927–1936 (n=10) |
| 243 | `money_banknotes_per_capita_lv` | `curator_derived` | Money banknotes per capita lv | 1911–1940 (n=25) |
| 244 | `coal_kg_per_capita` | `curator_derived` | Coal kg per capita | 1896–1939 (n=44) |
| 245 | `elec_kwh_per_capita` | `curator_derived` | Elec kwh per capita | 1933–1941 (n=9) |

---

### 5.2 Exact File and Schema Index of All 82 Primary CSVs (Auto-Verified)

| # | File | Shape | First 8 Columns (exact `snake_case`) |
| :-: | :--- | :---: | :--- |
| 1 | `01_national_time_series/bulgaria_master_panel_1881_1942.csv` | 62 × 245 | `year`, `is_census_start`, `area_km2`, `pop_start_male`, `pop_start_female`, `pop_start_total`, `pop_mid_male`, `pop_mid_female` ... |
| 2 | `01_national_time_series/tables/culture_01_periodicals_press_1938_1941.csv` | 164 × 10 | `year`, `dimension`, `category_code`, `category_bg`, `category_en`, `newspapers`, `magazines`, `total` ... |
| 3 | `01_national_time_series/tables/culture_02_books_1939_1941.csv` | 48 × 30 | `year`, `subject_code`, `is_subcategory`, `subject_bg`, `subject_en`, `bg_original`, `bg_trans_en`, `bg_trans_gr` ... |
| 4 | `01_national_time_series/tables/culture_03_theaters_1937_1942.csv` | 33 × 25 | `season`, `year_end`, `ownership`, `theater_type`, `theaters_n`, `seats`, `attendance`, `perf_daytime` ... |
| 5 | `01_national_time_series/tables/demography_01_population_1881_1942.csv` | 62 × 16 | `year`, `is_census_start`, `area_km2`, `pop_start_male`, `pop_start_female`, `pop_start_total`, `pop_mid_male`, `pop_mid_female` ... |
| 6 | `01_national_time_series/tables/demography_02_vital_stats_national_1890_1941.csv` | 45 × 30 | `year`, `pop_mid_vital_scope`, `marriages`, `live_births_male`, `live_births_female`, `live_births_total`, `stillbirths_male`, `stillbirths_female` ... |
| 7 | `01_national_time_series/tables/demography_03_vital_stats_urban_rural_1913_1941.csv` | 58 × 15 | `year`, `area_type`, `pop_mid`, `marriages`, `live_births`, `deaths`, `nat_increase`, `marriage_rate_per1000` ... |
| 8 | `01_national_time_series/tables/demography_04_infant_mortality_1912_1941.csv` | 60 × 17 | `year`, `area_type`, `legit_live_births`, `legit_deaths_under1m`, `legit_deaths_1m_to_1y`, `legit_deaths_under1y`, `legit_rate_under1m_per1000`, `legit_rate_1m_to_1y_per1000surv` ... |
| 9 | `01_national_time_series/tables/demography_05_suicides_1900_1941.csv` | 36 × 16 | `year`, `suicides_male`, `suicides_female`, `suicides_total`, `attempts_male`, `attempts_female`, `attempts_total`, `suic_and_att_male` ... |
| 10 | `01_national_time_series/tables/demography_06_divorces_orthodox_1926_1941.csv` | 16 × 9 | `year`, `divorces_urban`, `divorces_rural`, `divorces_total`, `divorces_urban_per1000mar`, `divorces_rural_per1000mar`, `divorces_total_per1000mar`, `scope_note` ... |
| 11 | `01_national_time_series/tables/demography_07_external_migration_1931_1941.csv` | 456 × 11 | `flow_type`, `period_type`, `period`, `destination_origin`, `destination_origin_bg`, `destination_origin_en`, `male`, `female` ... |
| 12 | `01_national_time_series/tables/economy_01_wages_1895_1941.csv` | 47 × 10 | `year`, `wage_ordinary_worker_leva`, `wage_mason_leva`, `wage_ordinary_worker_idx1929_printed`, `wage_mason_idx1929_printed`, `wage_ordinary_worker_idx1929_calc`, `skill_premium_mason_to_worker`, `flag_currency_regime` ... |
| 13 | `01_national_time_series/tables/economy_02_cost_of_living_1929_1941.csv` | 13 × 21 | `year`, `col_food_1908_12`, `col_heat_light_1908_12`, `col_cloth_1908_12`, `col_rent_1908_12`, `col_misc_1908_12`, `col_total_1908_12`, `col_food_1914` ... |
| 14 | `01_national_time_series/tables/economy_03_crop_yields_1896_1940.csv` | 41 × 28 | `ag_year`, `year`, `wheat_winter_kgha`, `wheat_spring_kgha`, `wheat_combined_kgha`, `rye_winter_kgha`, `rye_spring_kgha`, `rye_combined_kgha` ... |
| 15 | `01_national_time_series/tables/economy_04_consumption_1911_1940.csv` | 25 × 47 | `year`, `salt_t_prod`, `salt_t_imp`, `salt_t_exp`, `salt_t_cons`, `tobacco_mfg_t_prod`, `tobacco_mfg_t_imp`, `tobacco_mfg_t_exp` ... |
| 16 | `01_national_time_series/tables/economy_05_state_budget_1914_1941.csv` | 112 × 9 | `year`, `budget_section`, `ministry_code`, `ministry_bg`, `ministry_en`, `paid_1000_lv`, `pct_of_regular`, `flag_currency_regime` ... |
| 17 | `01_national_time_series/tables/economy_06_foreign_trade_1891_1941.csv` | 51 × 13 | `year`, `imports_tonnes`, `imports_1000_lv`, `imports_1000_chf`, `exports_tonnes`, `exports_1000_lv`, `exports_1000_chf`, `total_trade_1000_lv` ... |
| 18 | `01_national_time_series/tables/economy_06b_foreign_trade_partners_1937_1941.csv` | 70 × 9 | `year`, `partner_code`, `partner_bg`, `partner_en`, `imports_1000_lv`, `imports_pct`, `exports_1000_lv`, `exports_pct` ... |
| 19 | `01_national_time_series/tables/economy_07_cooperatives_1938_1941.csv` | 28 × 9 | `year`, `group_code`, `group_bg`, `group_en`, `cooperatives_n`, `members_n`, `flag_preliminary`, `source_ref` ... |
| 20 | `01_national_time_series/tables/economy_08_bankruptcies_protests_1927_1941.csv` | 15 × 7 | `year`, `protested_bills_n`, `protested_bills_1000_lv`, `bankruptcies_declared`, `bankruptcies_concluded`, `source_ref`, `source_note` |
| 21 | `01_national_time_series/tables/economy_09_exchange_rates_money_supply_1911_1941.csv` | 31 × 19 | `year`, `banknotes_dec_1000_lv`, `coins_dec_1000_lv`, `currency_total_dec_1000_lv`, `fx_gbp_1_lv`, `fx_bel_100_lv`, `fx_rm_100_lv`, `fx_grd_100_lv` ... |
| 22 | `01_national_time_series/tables/economy_10_wholesale_prices_rents_1914_1941.csv` | 14 × 40 | `year`, `wpi_plant_food_1914`, `wpi_animal_food_1914`, `wpi_textiles_1914`, `wpi_building_1914`, `wpi_fuel_1914`, `wpi_misc_1914`, `wpi_general_1914` ... |
| 23 | `01_national_time_series/tables/economy_11_coal_electricity_1896_1941.csv` | 46 × 27 | `year`, `coal_lignite_state_t`, `coal_lignite_private_t`, `coal_lignite_total_t`, `coal_black_state_t`, `coal_black_private_t`, `coal_black_total_t`, `coal_anthracite_state_t` ... |
| 24 | `01_national_time_series/tables/education_01_schools_1931_1942.csv` | 33 × 15 | `school_year`, `year`, `metric`, `kindergarten`, `primary`, `progymnasium`, `gymnasium`, `special` ... |
| 25 | `01_national_time_series/tables/education_01b_schools_historical_1911_1931.csv` | 12 × 33 | `school_year`, `year_end`, `schools_kindergarten`, `schools_primary`, `schools_progymnasia`, `schools_gymnasia`, `schools_special`, `schools_vocational` ... |
| 26 | `01_national_time_series/tables/education_02_sofia_university_1931_1942.csv` | 132 × 14 | `academic_year`, `year_end`, `section`, `category_code`, `category_bg`, `category_en`, `enrolled_male`, `enrolled_female` ... |
| 27 | `01_national_time_series/tables/health_01_public_health_1936_1941.csv` | 6 × 34 | `year`, `doctors_state`, `doctors_municipal`, `doctors_private`, `doctors_total`, `dentists_total`, `feldshers_state`, `feldshers_municipal` ... |
| 28 | `01_national_time_series/tables/infra_01_transport_comms_1888_1941.csv` | 18 × 22 | `year`, `rail_std_total_km`, `rail_std_state_km`, `rail_std_private_km`, `rail_narrow_km`, `post_stations`, `post_boxes`, `post_routes_km` ... |
| 29 | `01_national_time_series/tables/justice_01_crime_1921_1941.csv` | 105 × 22 | `year`, `crime_group`, `crimes_by_perp_year`, `crimes_by_conv_year`, `lag0_same_yr`, `lag1_yr`, `lag2_yr`, `lag3_yr` ... |
| 30 | `01_national_time_series/tables/justice_02_prisons_1941.csv` | 24 × 18 | `snapshot_date`, `prison_code`, `prison_bg`, `prison_en`, `flag_includes_wwii_territories`, `remand_total`, `convicted_hard_labor`, `convicted_reclusion` ... |
| 31 | `01_national_time_series/tables/labor_01_strikes_1922_1936.csv` | 15 × 28 | `year`, `strikes_declared`, `establishments_affected`, `strike_days_calendar`, `strike_days_work`, `workers_in_estab`, `strikers_total`, `non_strikers_stopped` ... |
| 32 | `01_national_time_series/tables/labor_02_work_accidents_1937_1941.csv` | 9 × 15 | `year`, `includes_state_railways`, `accidents_total`, `nature_death`, `nature_severe_injury`, `nature_light_injury`, `nature_illness`, `lost_work_days` ... |
| 33 | `01_national_time_series/tables/labor_03_industrial_wages_sex_age_1937_1941.csv` | 5 × 23 | `year`, `wage_over18_male_lv`, `wage_over18_female_lv`, `wage_over18_total_lv`, `wage_18_and_under_male_lv`, `wage_18_and_under_female_lv`, `wage_18_and_under_total_lv`, `wage_all_male_lv` ... |
| 34 | `01_national_time_series/tables/politics_01_elections_1903_1940.csv` | 15 × 22 | `election_date`, `year`, `assembly`, `deputies`, `voters_urban`, `voters_rural`, `voters_total`, `electors_urban` ... |
| 35 | `01_national_time_series/tables/state_01_pensions_social_insurance_1926_1941.csv` | 16 × 41 | `year`, `socins_fiscal_period`, `ret_pensions_n`, `ret_pensions_1000_lv`, `state_war_invalid_n`, `state_war_invalid_1000_lv`, `state_civil_invalid_n`, `state_civil_invalid_1000_lv` ... |
| 36 | `01_national_time_series/tables/state_02_compulsory_labor_service_1926_1939.csv` | 14 × 26 | `year`, `budget_fiscal_period`, `conscripts_railways_ports`, `conscripts_public_works`, `conscripts_agri_commerce`, `conscripts_war_ministry`, `conscripts_labor_dir`, `conscripts_other` ... |
| 37 | `02_censuses_and_surveys/census_01_literacy_1910_1934.csv` | 60 × 7 | `census_year`, `age_scope`, `residence`, `literacy_status`, `sex`, `count`, `source_ref` |
| 38 | `02_censuses_and_surveys/census_01b_literacy_by_nationality_1910_1926.csv` | 33 × 24 | `census_year`, `nationality_code`, `nationality_bg`, `nationality_en`, `literate_urban_total`, `literate_urban_male`, `literate_urban_female`, `literate_rural_total` ... |
| 39 | `02_censuses_and_surveys/census_02_ethnicity_religion_1887_1926.csv` | 100 × 12 | `census_year`, `classification`, `category_code`, `category_bg`, `category_en`, `urban`, `rural`, `male` ... |
| 40 | `02_censuses_and_surveys/census_03_age_urbanization_1880_1934.csv` | 90 × 15 | `census_year`, `section`, `category_code`, `scope_note`, `urban_male`, `urban_female`, `urban_total`, `rural_male` ... |
| 41 | `02_censuses_and_surveys/civil_society_01_unions_associations_1932_1933.csv` | 156 × 17 | `category_code`, `category_en`, `item_no`, `organization_bg`, `organization_fr`, `reporting_year`, `organizations_n`, `members_n` ... |
| 42 | `02_censuses_and_surveys/culture_01_radio_subscribers_class_1941.csv` | 108 × 9 | `year`, `city_code`, `city_bg`, `city_en`, `subscriber_category`, `subscriber_category_bg`, `subscriber_category_en`, `count` ... |
| 43 | `02_censuses_and_surveys/demography_01_suicides_cause_residence_1941.csv` | 156 × 7 | `year`, `residence`, `outcome`, `sex`, `cause`, `count`, `source_ref` |
| 44 | `02_censuses_and_surveys/demography_02_suicides_cause_marital_1941.csv` | 208 × 7 | `year`, `outcome`, `sex`, `cause`, `marital_status`, `count`, `source_ref` |
| 45 | `02_censuses_and_surveys/demography_03_suicides_religion_nationality_1941.csv` | 20 × 19 | `period`, `residence`, `outcome`, `sex`, `nat_bulgarians`, `nat_turks`, `nat_gypsies`, `nat_jews` ... |
| 46 | `02_censuses_and_surveys/demography_04_newlywed_literacy_1906_1941.csv` | 12 × 14 | `period`, `residence`, `newlyweds_male`, `newlyweds_female`, `newlyweds_total`, `literate_male`, `literate_female`, `literate_total` ... |
| 47 | `02_censuses_and_surveys/economy_01_land_inequality_farms_1934.csv` | 32 × 12 | `census_year`, `residence`, `size_bracket`, `size_bg`, `size_en`, `farms_n`, `parcels_n`, `avg_parcels_per_farm` ... |
| 48 | `02_censuses_and_surveys/economy_02_debt_relief_profession_1934.csv` | 14 × 12 | `filing_wave`, `oblast`, `farmers_debtors_n`, `farmers_debt_1000_lv`, `artisans_debtors_n`, `artisans_debt_1000_lv`, `merchants_debtors_n`, `merchants_debt_1000_lv` ... |
| 49 | `02_censuses_and_surveys/economy_03_foreign_capital_joint_stock_1937_1941.csv` | 24 × 18 | `year`, `record_type`, `origin_country`, `credit_foundation_mln_lv`, `credit_paid_mln_lv`, `insurance_foundation_mln_lv`, `insurance_paid_mln_lv`, `industrial_foundation_mln_lv` ... |
| 50 | `02_censuses_and_surveys/economy_04_public_debt_schedule_1911_1942.csv` | 32 × 14 | `debt_class`, `loan_name`, `currency`, `nominal_original_1000`, `balance_1911_jan1_1000`, `balance_1939_jan1_1000`, `balance_1940_jan1_1000`, `balance_1941_jan1_1000` ... |
| 51 | `02_censuses_and_surveys/households_01_size_by_class_1934.csv` | 451 × 8 | `year`, `sector`, `occupational_status`, `hh_size`, `hh_size_code`, `count`, `source_note`, `source_ref` |
| 52 | `02_censuses_and_surveys/households_02_children_by_class_1934.csv` | 287 × 7 | `year`, `sector`, `occupational_status`, `children_up_to_14`, `children_code`, `count`, `source_ref` |
| 53 | `02_censuses_and_surveys/households_03_budgets_by_class_1927_1928.csv` | 1056 × 17 | `survey_period`, `social_group`, `social_group_bg`, `social_group_en`, `income_bracket`, `income_bracket_bg`, `income_bracket_en`, `n_households` ... |
| 54 | `02_censuses_and_surveys/housing_01_buildings_1910_1934.csv` | 72 × 8 | `census_year`, `usage_group`, `building_type`, `type_bg`, `type_en`, `residence`, `count`, `source_ref` |
| 55 | `02_censuses_and_surveys/justice_01_convicted_occupation_1941.csv` | 180 × 7 | `year`, `sex`, `law_type`, `crime_group`, `occupation`, `count`, `source_ref` |
| 56 | `02_censuses_and_surveys/justice_02_convicted_nationality_1941.csv` | 96 × 7 | `year`, `sex`, `law_type`, `crime_group`, `nationality`, `count`, `source_ref` |
| 57 | `02_censuses_and_surveys/justice_03_convicted_recidivism_1941.csv` | 12 × 9 | `year`, `sex`, `law_type`, `crime_group`, `total_convicted`, `general_crime_convicted`, `recidivists`, `recidivism_pct` ... |
| 58 | `02_censuses_and_surveys/labor_01_artisans_census_1936.csv` | 26 × 8 | `census_date`, `dimension`, `category_code`, `category_bg`, `category_en`, `sex`, `count`, `source_ref` |
| 59 | `02_censuses_and_surveys/labor_02_private_employees_1936.csv` | 140 × 10 | `census_date`, `role_code`, `role_bg`, `role_en`, `education_code`, `education_bg`, `education_en`, `sex` ... |
| 60 | `02_censuses_and_surveys/labor_03_civil_servants_pension_census_1937.csv` | 18 × 13 | `sex`, `monthly_salary_bracket_lv`, `edu_primary_incomplete`, `edu_primary_complete`, `edu_secondary_incomplete`, `edu_secondary_complete`, `edu_higher_incomplete`, `edu_higher_complete` ... |
| 61 | `02_censuses_and_surveys/military_01_army_gendarmerie_1930.csv` | 12 × 9 | `branch`, `unit_type`, `officers`, `ncos`, `volunteers`, `personnel_total_calc`, `horses`, `source_note` ... |
| 62 | `02_censuses_and_surveys/politics_01_parliament_elite_1939_1940.csv` | 364 × 7 | `election_year`, `dimension`, `category`, `status`, `region`, `count`, `source_ref` |
| 63 | `02_censuses_and_surveys/politics_02_parliament_elites_1899_1931.csv` | 882 × 8 | `assembly`, `year`, `dimension`, `category`, `count`, `assembly_total`, `share_pct`, `source_ref` |
| 64 | `02_censuses_and_surveys/politics_03_parliament_elites_harmonized_1899_1940.csv` | 16 × 12 | `assembly`, `year`, `deputies_total`, `farmers_n`, `farmers_pct`, `lawyers_n`, `lawyers_pct`, `university_completed_n` ... |
| 65 | `02_censuses_and_surveys/state_01_civil_service_ministries_1941_1942.csv` | 19 × 9 | `budget_category`, `institution_en`, `staff_1941`, `credits_1941_1000_lv`, `paid_1941_1000_lv`, `staff_1942`, `credits_1942_net_1000_lv`, `source_note` ... |
| 66 | `03_regions/cities_01_urban_population_1887_1934.csv` | 102 × 12 | `city_bg`, `city_fr`, `pop_1887`, `pop_1900`, `pop_1910`, `pop_1920`, `pop_1926`, `pop_1934_or_1941` ... |
| 67 | `03_regions/culture_01_chitalishta_by_region_1939_1941.csv` | 28 × 31 | `admin_system`, `ethnicity_type`, `region_code`, `region_bg`, `region_en`, `residence`, `flag_includes_wwii_territories`, `founded_pre1870` ... |
| 68 | `03_regions/culture_02_cinemas_by_region_1939_1941.csv` | 21 × 23 | `admin_system`, `year`, `residence`, `region_code`, `region_bg`, `region_en`, `flag_includes_wwii_territories`, `own_private` ... |
| 69 | `03_regions/oblasti_01_vital_stats_harmonized_1909_1941.csv` | 22 × 19 | `admin_system`, `region_code`, `region_bg`, `region_en`, `period`, `period_midyear`, `flag_includes_wwii_territories`, `marriages_urban` ... |
| 70 | `03_regions/oblasti_02_health_elections_crime_1939_1941.csv` | 8 × 21 | `admin_system`, `region_code`, `region_bg`, `region_en`, `flag_includes_wwii_territories`, `towns_1934`, `villages_1934`, `doctors_1941` ... |
| 71 | `03_regions/oblasti_03_population_taxes_divorces_1926_1941.csv` | 8 × 47 | `admin_system`, `region_code`, `region_bg`, `region_en`, `flag_includes_wwii_territories`, `area_km2`, `localities_1934`, `pop_1934_male` ... |
| 72 | `03_regions/oblasti_04_taxes_panel_1937_1941.csv` | 41 × 19 | `admin_system`, `region_code`, `region_bg`, `region_en`, `year`, `is_subregion_city`, `flag_includes_wwii_territories`, `turnover_general_taxpayers` ... |
| 73 | `03_regions/okruzi_01_population_density_1920_1926.csv` | 16 × 13 | `admin_system`, `region_code`, `region_bg`, `region_en`, `area_km2`, `pop_1926_male`, `pop_1926_female`, `pop_1926_total` ... |
| 74 | `03_regions/okruzi_02_vital_stats_1909_1928.csv` | 43 × 20 | `admin_system`, `region_code`, `region_bg`, `region_en`, `period`, `period_midyear`, `flag_includes_wwii_territories`, `marriages_urban_avg` ... |
| 75 | `03_regions/okruzi_03_socioeconomic_profile_1926_1930.csv` | 16 × 45 | `admin_system`, `region_code`, `region_bg`, `region_en`, `flag_includes_wwii_territories`, `area_km2`, `pop_1920_total`, `pop_1926_total` ... |
| 76 | `03_regions/region_crosswalk_okruzi_to_oblasti.csv` | 19 × 11 | `okrug_code_pre1934`, `okrug_bg`, `okrug_en`, `oblast_code_1934_1940`, `oblast_bg_note`, `oblast_en_note`, `oblast_code_1941_1942`, `mapping_type` ... |
| 77 | `04_international/intl_01_vital_stats_41_countries_1935_1939.csv` | 123 × 23 | `region`, `country_code_iso3`, `country_bg`, `country_en`, `year`, `pop_midyear`, `marriages`, `marriage_rate_per_1000` ... |
| 78 | `04_international/intl_02_life_expectancy_29_countries_1870_1937.csv` | 66 × 11 | `country_code_iso3`, `country_bg`, `country_en`, `era_slot`, `period`, `period_midyear`, `life_exp_male`, `life_exp_female` ... |
| 79 | `04_international/intl_03_active_pop_sectors_1910_1934.csv` | 57 × 19 | `country_code_iso3`, `country_bg`, `country_en`, `census_year`, `agriculture_forestry_fishing_1000`, `industry_mining_1000`, `commerce_communications_1000`, `army_navy_1000` ... |
| 80 | `04_international/intl_04_radios_motor_vehicles_1936_1938.csv` | 45 × 21 | `region`, `country_code_iso3`, `country_bg`, `country_en`, `radios_1936`, `radios_1937`, `radios_1938`, `radios_per_1000_pop` ... |
| 81 | `04_international/intl_05_foreign_trade_43_countries_1934_1940.csv` | 43 × 22 | `region`, `country_code_iso3`, `country_bg`, `country_en`, `currency_millions`, `imports_1934`, `imports_1935`, `imports_1936` ... |
| 82 | `04_international/intl_06_public_debt_39_countries_1938_1940.csv` | 39 × 15 | `region`, `country_code_iso3`, `country_bg`, `country_en`, `currency_millions`, `reference_date`, `internal_consolidated_mln`, `internal_floating_mln` ... |

---

### 5.3 License, Citation and Extraction/Verification Protocol

- **License:** **Creative Commons Attribution 4.0 International (`CC-BY-4.0`)** (`https://creativecommons.org/licenses/by/4.0/`). Free to reuse, adapt, and redistribute with attribution to both the dataset curator and the original primary source (General Directorate of Statistics of the Kingdom of Bulgaria / NSI Digital Library `https://statlib.nsi.bg/bg` and `https://www.nsi.bg/publications/statisticheski-godishnik-1925-godina-2192`).
- **How to Cite:** See machine-readable [`CITATION.cff`](CITATION.cff) and formatted APA 7th / BibTeX entries in [`README.md`](README.md).
  > Valovski, V. (2026). *Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942)* (Version 8.0.0) [Data set]. Digitized from the General Directorate of Statistics of the Kingdom of Bulgaria (NSI Digital Library). Zenodo. `https://doi.org/10.5281/zenodo.24783494`
- **Data Extraction and Verification Protocol (0% Raw OCR for Numbers):** Embedded OCR fails systematically on pre-1945 Bulgarian orthography (`ѣ`, `ѫ`, `ъ`) and dense numeric grids. **Zero numerical values were extracted via OCR.** Every table was visually transcribed from 240–400 DPI renders of official NSI PDFs using an AI-assisted vision workflow, validated via **`3,400` deterministic Python arithmetic, row/column checksum, denominator-hygiene, and provenance assertions (`verify_all.py`, `0` errors)**, resolved at 350–400 DPI zooms on every discrepancy, and scheduled for curator stratified visual audit (`n = 370` / DOI (`1,110` pooled) independent non-summing cells, `seed = 2026`, Clopper–Pearson 95% CI) prior to `v8.0.0` Zenodo minting. Full methodology, exclusion registry, and epistemological notes are documented in [`METHODOLOGY_EN.md`](METHODOLOGY_EN.md), [`PROVENANCE_AND_EXCLUSIONS.md`](PROVENANCE_AND_EXCLUSIONS.md), and `METHODOLOGY_BG.md`.

---

### 5.4 `v8.0.0` Expansion Registry (18 Primary CSVs · 28 New Master Panel Variables · 5 Additional Documented Print Quirks)

- **Layer 01 (`6` new national annual tables + `28` new columns in `bulgaria_master_panel_1881_1942.csv`, now `62 × 245`):**
  - `economy_09_exchange_rates_money_supply_1911_1941.csv` (`SG_1942_p605-607`): Dec 31 banknotes and coins in circulation (`1000 lv`) + BNB average selling rates for 13 foreign currencies (incl. `fx_chf_100_lv`, `fx_usd_1_lv`, `fx_gbp_1_lv`, `fx_rm_100_lv`).
  - `economy_10_wholesale_prices_rents_1914_1941.csv` (`SG_1942_p585_590-591`): Wholesale Price Indices (`1914=100`, `1929=100`), Terms-of-Trade Export/Import/Domestic/Agri/Industrial indices (`1934/35=100`), and 12-city and Sofia urban monthly housing rents (`1-, 2-, 3-room + kitchen`).
  - `economy_11_coal_electricity_1896_1941.csv` (`SG_1942_p154_416-417`): 44-year coal output (`1896–1939`, lignite/black/anthracite × state/private) + electricity generation (`1933–1941`, installed kW, hydro/steam/thermal/mixed kWh, sales, losses, value).
  - `labor_03_industrial_wages_sex_age_1937_1941.csv` (`SG_1942_p418_420_425-426`): National and branch (coal, metallurgy, cotton textiles, tobacco) industrial 8h gross daily wages by sex and age (`>18` vs `≤18`) + female-to-male wage ratio.
  - `state_01_pensions_social_insurance_1926_1941.csv` (`SG_1942_p718_721`): Civil retirement and state pensions (war/civil invalids, veterans, national) + Social Insurance Fund pensions, contributions by risk branch (accident, illness/maternity, invalidity/old age, unemployment), and payouts.
  - `state_02_compulsory_labor_service_1926_1939.csv` (`SG_1942_p450-452`): Regular Compulsory Labor Service (`Трудова повинност`) conscripts by ministry, work-days, buyout taxes, revenues, expenditures and fiscal balance.
- **Layer 02 (`9` new structural/survey tables):** `civil_society_01_unions_associations_1932_1933.csv` (`156` named organizations pre-May 19, 1934 ban, `SG_1934_p372-377`), `demography_03_suicides_religion_nationality_1941.csv` (`SG_1942_p830`), `demography_04_newlywed_literacy_1906_1941.csv` (`SG_1942_p104`), `economy_02_debt_relief_profession_1934.csv` (`SG_1942_p626`), `economy_03_foreign_capital_joint_stock_1937_1941.csv` (`SG_1942_p647`), `economy_04_public_debt_schedule_1911_1942.csv` (`SG_1942_p684-687`), `labor_03_civil_servants_pension_census_1937.csv` (`N=138,126`, `SG_1942_p79`), `state_01_civil_service_ministries_1941_1942.csv` (`SG_1942_p650-651`), and `military_01_army_gendarmerie_1930.csv` (`SG_1931_p445`).
- **Layer 03 (`1` new urban-history table):** `cities_01_urban_population_1887_1934.csv` (`102` Bulgarian cities across 6 censuses `1887–1934`, plus Jan 31, 1941 South Dobrudzha census, `SG_1942_p27-28`).
- **Layer 04 (`2` new secondary-compiled international macro tables):** `intl_05_foreign_trade_43_countries_1934_1940.csv` (`SG_1941_p861`) and `intl_06_public_debt_39_countries_1938_1940.csv` (`SG_1941_p871`).
- **5 Additional Confirmed Original Primary-Source Print Quirks (preserved verbatimally, total `13` across DOI #1):**
  1. `economy_10` (`SG_1942_p590` Table 8, `1940`): `wpi_general_1929` printed as `84.8` vs `2520/3304*100 = 76.3`.
  2. `economy_11` (`SG_1942_p154` Table 5, `1938`): lignite state (`1,297,583`) + private (`265,681`) = `1,563,264` vs printed total `1,563,263` (`-1 t`).
  3. `state_02` (`SG_1942_p452` Table 6, `1926/27`): `162,292 - 146,548 = 15,744k lv` vs printed surplus `15,740k lv` (`-4k lv`).
  4. `civil_society_01` (`SG_1934_p375` V.17 *Samaritaine*): `34,487 - 18,284 = 16,203 lv` vs printed surplus `16,213 lv` (`+10 lv`).
  5. `intl_06` (`SG_1941_p871` Bulgaria): internal (`10,173`) + external (`12,691`) = `22,864 mln lv` vs. original printed total `28,864 mln lv` (`+6,000 mln lv` typeset typo; officially corrected to `22,864` via `SG 1941` Errata slip, PDF p. 925).


---

### 5.5 Summary / Total Rows Mixed with Breakdowns (Double-Count Prevention)

Five tables in this collection retain published aggregate/subtotal rows alongside category breakdowns for verbatim fidelity (`culture_02_books_1939_1941.csv`, `demography_07_external_migration_1931_1941.csv`, `economy_06b_foreign_trade_partners_1937_1941.csv`, `economy_07_cooperatives_1938_1941.csv`, and `education_02_sofia_university_1931_1942.csv`). Always filter out summary/total rows before summing across categories (see `exports/spss/README_SPSS.md`).

---

## 6. Complete 1:1 Per-Table Variable Dictionary (All 82 Primary CSVs)

*(Generated deterministically from [`codebook_master.csv`](codebook_master.csv) via [`build_codebooks.py`](build_codebooks.py). Every table also has a standalone verbatim codebook under `datasets/codebooks/<layer>/<table_stem>_codebook.md` with full source-page locations and D1–D4 derivation formulas. Zero auto-generated placeholder stubs.)*

### 1. `datasets/01_national_time_series/bulgaria_master_panel_1881_1942.csv` (`62` rows × `245` columns)
- **Standalone Codebook:** [`bulgaria_master_panel_1881_1942_codebook.md`](codebooks/01_national_time_series/bulgaria_master_panel_1881_1942_codebook.md) | **BG Title:** Обобщен национален панел на Царство България (1881–1942) | **FR Title:** Panel national synthétique du Royaume de Bulgarie (1881–1942)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | 1938; 1939; 1940; 1941 | 1938; 1939; 1940; 1941 | Year (unpivoted from 1938–1941 column groups) | — | 0 | `1881`, `1882`, `1883` |
| `is_census_start` | integer | `nominal` | `structural_key` | * | * | Indicator derived from '*' marker on census-start years | — | 0 | `0`, `1` |
| `area_km2` | numeric | `scale` | `printed_primary` | Повърхнина кв. клм. | Superficie klm. carrés | Area in square kilometers | — | 0 | `97985.1`, `96345.5`, `111836.9` |
| `pop_start_male` | integer | `scale` | `printed_primary` | Къмъ началото на годината  /  мѫже | Vers le début de l'année  /  hommes | Population toward the beginning of the year: male | — | 0 | `1454000`, `1482500`, `1511800` |
| `pop_start_female` | integer | `scale` | `printed_primary` | Къмъ началото на годината  /  жени | Vers le début de l'année  /  femmes | Population toward the beginning of the year: female | — | 0 | `1398600`, `1426400`, `1455000` |
| `pop_start_total` | integer | `scale` | `printed_agg_rate` | Къмъ началото на годината  /  общо | Vers le début de l'année  /  total | Population toward the beginning of the year: total | — | 0 | `2852600`, `2908900`, `2966800` |
| `pop_mid_male` | numeric | `scale` | `printed_primary` | Къмъ срѣдата на годината  /  мѫже | Vers le milieu de l'année  /  hommes | Population toward the middle of the year: male | — | 1 | `1468300.0`, `1497100.0`, `1526750.0` |
| `pop_mid_female` | numeric | `scale` | `printed_primary` | Къмъ срѣдата на годината  /  жени | Vers le milieu de l'année  /  femmes | Population toward the middle of the year: female | — | 1 | `1412500.0`, `1440700.0`, `1469650.0` |
| `pop_mid_total` | numeric | `scale` | `curator_derived` | Къмъ срѣдата на годината  /  общо | Vers le milieu de l'année  /  total | Population toward the middle of the year: total [D4: Joined mid-year total population denominator from demography_01_population_1881_1942.csv (not printed on SG 1942 pp. 796-797)] | — | 1 | `2880800.0`, `2937800.0`, `2996400.0` |
| `density_start_per_km2` | numeric | `scale` | `printed_agg_rate` | Гѫстота на населението къмъ началото на годината | Densité de la population au début de l'année | Population density at the beginning of the year (per sq. km) | — | 0 | `29.1`, `29.7`, `30.3` |
| `territory_regime` | string | `nominal` | `structural_key` | — | — | Curator territorial regime label | — | 0 | `1881-1885_Principality_Easte...`, `1886-1913_PostUnification_96...`, `1914-1915_PostBucharest_1118...` |
| `territory_code` | integer | `nominal` | `structural_key` | — | — | Curator territorial regime numeric code | — | 0 | `1`, `2`, `3` |
| `flag_calendar_1916` | integer | `nominal` | `structural_key` | — | — | Flag for 1916 Gregorian calendar reform year | — | 0 | `0`, `1` |
| `flag_war_period` | integer | `nominal` | `structural_key` | — | — | Flag for war period rows | — | 0 | `0`, `1` |
| `pop_mid_vital_scope` | numeric | `scale` | `printed_primary` | Население къмъ срѣдата на годината | Population vers le milieu de l'année | Population toward the middle of the year | — | 17 | `3231600.0`, `3603000.0`, `3658900.0` |
| `marriages` | numeric | `scale` | `printed_primary` | Женитби | Mariages | Marriages (number) | — | 17 | `29423.0`, `28232.0`, `32077.0` |
| `live_births_male` | numeric | `scale` | `printed_primary` | Раждания  /  Живородени  /  м | Naissances  /  Nés vivants  /  h | Live births: male | — | 17 | `58990.0`, `73103.0`, `76844.0` |
| `live_births_female` | numeric | `scale` | `printed_primary` | Раждания  /  Живородени  /  ж | Naissances  /  Nés vivants  /  f | Live births: female | — | 17 | `53782.0`, `67943.0`, `71328.0` |
| `live_births_total` | numeric | `scale` | `printed_agg_rate` | Раждания  /  Живородени  /  об | Naissances  /  Nés vivants  /  t | Live births: total | — | 17 | `112772.0`, `141046.0`, `148172.0` |
| `stillbirths_male` | numeric | `scale` | `printed_primary` | Раждания  /  Мъртвородени  /  м | Naissances  /  Mort-nés  /  h | Stillbirths: male | — | 17 | `191.0`, `499.0`, `508.0` |
| `stillbirths_female` | numeric | `scale` | `printed_primary` | Раждания  /  Мъртвородени  /  ж | Naissances  /  Mort-nés  /  f | Stillbirths: female | — | 17 | `174.0`, `391.0`, `326.0` |
| `stillbirths_total` | numeric | `scale` | `printed_agg_rate` | Раждания  /  Мъртвородени  /  об | Naissances  /  Mort-nés  /  t | Stillbirths: total | — | 17 | `365.0`, `890.0`, `834.0` |
| `deaths_male` | numeric | `scale` | `printed_primary` | Умирания  /  м | Décès  /  h | Deaths: male | — | 17 | `35515.0`, `42769.0`, `46498.0` |
| `deaths_female` | numeric | `scale` | `printed_primary` | Умирания  /  ж | Décès  /  f | Deaths: female | — | 17 | `32339.0`, `39956.0`, `43826.0` |
| `deaths_total` | numeric | `scale` | `printed_agg_rate` | Умирания  /  об | Décès  /  t | Deaths: total | — | 17 | `67854.0`, `82725.0`, `90324.0` |
| `nat_increase_male` | numeric | `scale` | `printed_agg_rate` | Естествено нарастване  /  м | Accroissement naturel  /  h | Natural increase: male | — | 17 | `23475.0`, `30334.0`, `30346.0` |
| `nat_increase_female` | numeric | `scale` | `printed_agg_rate` | Естествено нарастване  /  ж | Accroissement naturel  /  f | Natural increase: female | — | 17 | `21443.0`, `27987.0`, `27502.0` |
| `nat_increase_total` | numeric | `scale` | `printed_agg_rate` | Естествено нарастване  /  об | Accroissement naturel  /  t | Natural increase: total | — | 17 | `44918.0`, `58321.0`, `57848.0` |
| `marriage_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  женитби | Proportion pour mille habitants  /  mariages | Marriages per 1,000 inhabitants | — | 17 | `9.1`, `7.8`, `8.8` |
| `live_birth_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  живородени | Proportion pour mille habitants  /  nés vivants | Live births per 1,000 inhabitants | — | 17 | `34.9`, `39.2`, `40.5` |
| `death_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  умирания | Proportion pour mille habitants  /  décès | Deaths per 1,000 inhabitants | — | 17 | `21.0`, `23.0`, `24.7` |
| `nat_increase_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  естествено нарастване | Proportion pour mille habitants  /  accroissement naturel | Natural increase per 1,000 inhabitants | — | 17 | `13.9`, `16.2`, `15.8` |
| `sex_ratio_live_m_per1000f` | numeric | `scale` | `printed_agg_rate` | Момчета на 1000 момичета  /  между живороденитѣ | Proportion des garçons pour 1000 filles  /  parmi les enfants nés vivants | Boys per 1,000 girls among live births | — | 17 | `1097.0`, `1076.0`, `1077.0` |
| `sex_ratio_still_m_per1000f` | numeric | `scale` | `printed_agg_rate` | Момчета на 1000 момичета  /  между мъртвороденитѣ | Proportion des garçons pour 1000 filles  /  parmi les mort-nés | Boys per 1,000 girls among stillbirths | — | 17 | `1098.0`, `1276.0`, `1558.0` |
| `sex_ratio_deaths_m_per1000f` | numeric | `scale` | `printed_agg_rate` | Умрѣли мѫже на 1000 умрѣли жени | Hommes décédés pour 1000 femmes décédées | Deceased men per 1,000 deceased women | — | 17 | `1098.0`, `1070.0`, `1061.0` |
| `stillbirth_rate_male_per1000` | numeric | `scale` | `printed_agg_rate` | Мъртвородени на 1000 раждания  /  момчета | Proportion des mort-nés pour 1000 naissances  /  garçons | Stillbirths per 1,000 births: boys | — | 17 | `3.2`, `6.8`, `6.6` |
| `stillbirth_rate_female_per1000` | numeric | `scale` | `printed_agg_rate` | Мъртвородени на 1000 раждания  /  момичета | Proportion des mort-nés pour 1000 naissances  /  filles | Stillbirths per 1,000 births: girls | — | 17 | `3.2`, `5.7`, `4.6` |
| `stillbirth_rate_total_per1000` | numeric | `scale` | `printed_agg_rate` | Мъртвородени на 1000 раждания  /  общо | Proportion des mort-nés pour 1000 naissances  /  total | Stillbirths per 1,000 births: total | — | 17 | `3.2`, `6.3`, `5.6` |
| `flag_war_registration_scope` | numeric | `nominal` | `structural_key` | — | — | Flag for war-period registration scope | — | 17 | `0.0`, `1.0` |
| `urban_pop_mid` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban pop mid | — | 33 | `838200.0`, `827500.0`, `840200.0` |
| `urban_birth_rate_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban birth rate per1000 | — | 33 | `21.1`, `31.4`, `30.5` |
| `urban_death_rate_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban death rate per1000 | — | 33 | `29.7`, `19.8`, `20.6` |
| `urban_nat_increase_rate_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban nat increase rate per1000 | — | 33 | `-8.6`, `11.6`, `9.9` |
| `rural_pop_mid` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Rural pop mid | — | 33 | `3355900.0`, `3406300.0`, `3433700.0` |
| `rural_birth_rate_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Rural birth rate per1000 | — | 33 | `26.8`, `48.4`, `42.6` |
| `rural_death_rate_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Rural death rate per1000 | — | 33 | `28.8`, `20.9`, `19.7` |
| `rural_nat_increase_rate_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Rural nat increase rate per1000 | — | 33 | `-2.0`, `27.5`, `22.9` |
| `legit_rate_under1y_per1000` | numeric | `scale` | `printed_agg_rate` | Законни  /  Умрѣли на възрасть до 1 год.  /  на 1000 родени | Légitimes  /  Décédés à l'âge jusqu'à 1 an  /  pour 1000 nés | Legitimate infants deceased up to 1 year per 1,000 births | — | 42 | `133.1`, `164.4`, `149.5` |
| `illegit_rate_under1y_per1000` | numeric | `scale` | `printed_agg_rate` | Незаконни  /  Умрѣли на възрасть до 1 година на 1000 родени | Illégitimes  /  Enfants décédés à l'âge de moins de 1 an pour 1000 enfants nés | Illegitimate infants deceased at age under 1 year per 1,000 births | — | 42 | `134.6`, `200.2`, `196.5` |
| `total_infant_deaths_under1y` | numeric | `scale` | `curator_derived` | — | — | Curator-computed sum of legitimate and illegitimate deaths under age 1 year [D1: legit_deaths_under1y + illegit_deaths_under1y] | — | 42 | `24589.0`, `31702.0`, `31074.0` |
| `total_infant_mortality_per1000` | numeric | `scale` | `curator_derived` | — | — | Curator-computed total infant deaths under 1 year per 1,000 total live births [D2: 1000 * total_infant_deaths_under1y / total_live_births] | — | 42 | `133.13`, `164.79`, `150.03` |
| `illegit_birth_share_pct` | numeric | `scale` | `curator_derived` | — | — | Curator-computed percentage share of illegitimate births in total live births [D2: 100 * illegit_live_births / total_live_births] | — | 42 | `0.61`, `1.09`, `1.17` |
| `urban_infant_mortality_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban infant mortality per1000 | — | 42 | `146.81`, `158.74`, `152.51` |
| `rural_infant_mortality_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Rural infant mortality per1000 | — | 42 | `130.85`, `165.9`, `149.58` |
| `suicides_male` | numeric | `scale` | `printed_primary` | Самоубийства  /  м | Suicides  /  h | Suicides: male | — | 29 | `94.0`, `101.0`, `126.0` |
| `suicides_female` | numeric | `scale` | `printed_primary` | Самоубийства  /  ж | Suicides  /  f | Suicides: female | — | 29 | `31.0`, `35.0`, `36.0` |
| `suicides_total` | numeric | `scale` | `printed_agg_rate` | Самоубийства  /  общо | Suicides  /  total | Suicides: total | — | 26 | `125.0`, `136.0`, `162.0` |
| `attempts_male` | numeric | `scale` | `printed_primary` | Опити за самоубийство  /  м | Tentatives de suicide  /  h | Suicide attempts: male | — | 29 | `9.0`, `6.0`, `16.0` |
| `attempts_female` | numeric | `scale` | `printed_primary` | Опити за самоубийство  /  ж | Tentatives de suicide  /  f | Suicide attempts: female | — | 29 | `2.0`, `0.0`, `6.0` |
| `attempts_total` | numeric | `scale` | `printed_agg_rate` | Опити за самоубийство  /  общо | Tentatives de suicide  /  total | Suicide attempts: total | — | 26 | `11.0`, `6.0`, `18.0` |
| `suic_and_att_male` | numeric | `scale` | `printed_agg_rate` | Общо  /  м | Total  /  h | Total suicides and attempts: male | — | 29 | `103.0`, `107.0`, `142.0` |
| `suic_and_att_female` | numeric | `scale` | `printed_agg_rate` | Общо  /  ж | Total  /  f | Total suicides and attempts: female | — | 29 | `33.0`, `35.0`, `38.0` |
| `suic_and_att_total` | numeric | `scale` | `printed_agg_rate` | Общо  /  общо | Total  /  total | Total suicides and attempts: total | — | 26 | `136.0`, `142.0`, `180.0` |
| `suic_att_rate_male_per1M` | numeric | `scale` | `printed_agg_rate` | Самоубийства и опити за самоубийство на 1000000 жители  /  м | Suicides et tentatives de suicide pour 1000000 habitants  /  h | Suicides and suicide attempts per 1,000,000 inhabitants: male | — | 29 | `54.0`, `56.0`, `73.0` |
| `suic_att_rate_female_per1M` | numeric | `scale` | `printed_agg_rate` | Самоубийства и опити за самоубийство на 1000000 жители  /  ж | Suicides et tentatives de suicide pour 1000000 habitants  /  f | Suicides and suicide attempts per 1,000,000 inhabitants: female | — | 29 | `18.0`, `19.0`, `20.0` |
| `suic_att_rate_total_per1M` | numeric | `scale` | `printed_agg_rate` | Самоубийства и опити за самоубийство на 1000000 жители  /  общо | Suicides et tentatives de suicide pour 1000000 habitants  /  total | Suicides and suicide attempts per 1,000,000 inhabitants: total | — | 27 | `37.0`, `38.0`, `47.0` |
| `flag_attempts_reporting_shift_1926` | numeric | `nominal` | `structural_key` | — | — | Flag for 1926 shift in suicide attempts reporting | — | 26 | `0.0`, `1.0` |
| `urban_pop_share_pct` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban pop share pct [D2: urban_pop_mid / (urban_pop_mid + rural_pop_mid) * 100] | — | 33 | `19.99`, `19.55`, `19.66` |
| `completed_suicide_rate_per1M` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Completed suicide rate per1m | — | 26 | `33.6`, `36.1`, `42.3` |
| `wage_ordinary_worker_leva` | numeric | `scale` | `printed_primary` | Обикновенъ работникъ  /  лева | Ouvrier manoeuvre  /  leva | Daily wage of an ordinary worker / unskilled laborer (leva) | — | 15 | `1.78`, `1.7`, `1.73` |
| `wage_mason_leva` | numeric | `scale` | `printed_primary` | Зидарь  /  лева | Maçon  /  leva | Daily wage of a mason (leva) | — | 15 | `2.91`, `2.81`, `2.68` |
| `wage_ordinary_worker_idx1929_calc` | numeric | `scale` | `curator_derived` | — | — | Curator-recalculated wage index of an ordinary worker (1929 = 100) [D3: 100 * wage_ordinary_worker_leva / wage_ordinary_worker_leva[1929] (recalculated counterpart verifying printed index)] | — | 15 | `2.9`, `2.8`, `2.4` |
| `wage_mason_idx1929_printed` | numeric | `scale` | `printed_agg_rate` | Зидарь  /  индекси 1929=100 | Maçon  /  indices 1929=100 | Wage index of a mason (1929 = 100, printed) | — | 15 | `2.6`, `2.5`, `2.4` |
| `skill_premium_mason_to_worker` | numeric | `scale` | `curator_derived` | — | — | Curator-computed ratio of mason daily wage to ordinary worker daily wage [D2: wage_mason_leva / wage_ordinary_worker_leva] | — | 15 | `1.635`, `1.653`, `1.624` |
| `flag_currency_regime` | numeric | `nominal` | `structural_key` | — | — | Flag for currency regime period | — | 15 | `1.0`, `2.0`, `3.0` |
| `col_food_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Храна | 1929 = 100  /  Vivres | Cost-of-living index, food (1929 = 100) | — | 49 | `100.0`, `81.5`, `64.0` |
| `col_total_1908_12` | numeric | `scale` | `printed_agg_rate` | 1908–1912 = 100  /  Общо | 1908–1912 = 100  /  Total | Cost-of-living index, total (1908–1912 = 100) | — | 49 | `3281.0`, `3001.0`, `2621.0` |
| `col_total_1914` | numeric | `scale` | `printed_agg_rate` | 1914 = 100  /  Общо | 1914 = 100  /  Total | Cost-of-living index, total (1914 = 100) | — | 49 | `2941.0`, `2690.0`, `2349.0` |
| `col_total_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Общо | 1929 = 100  /  Total | Cost-of-living index, total (1929 = 100) | — | 49 | `100.0`, `91.5`, `79.9` |
| `real_wage_worker_idx1929` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Real wage worker idx1929 [D2: wage_ordinary_worker_idx1929_calc / col_total_1929 * 100 (uses calculated 66.3 for 1933, not inverted-digit print typo 96.3)] | — | 49 | `100.0`, `98.8`, `100.8` |
| `real_wage_mason_idx1929` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Real wage mason idx1929 [D2: wage_mason_idx1929_printed / col_total_1929 * 100] | — | 49 | `100.0`, `100.3`, `100.4` |
| `wheat_primary_kgha` | numeric | `scale` | `curator_derived` | — | — | Primary wheat yield per hectare coalescing combined wheat (1896/97–1898/99, 1936/37–1939/40) and winter wheat (1902/03–1935/36) (kg/ha) [D4: wheat_combined_kgha for 1896/97-1898/99 and 1936/37-1939/40 where NSI printed a single combined column; wheat_winter_kgha for 1902/03-1935/36 where NSI split winter/spring wheat] | — | 21 | `896.0`, `1182.0`, `713.0` |
| `maize_kgha` | numeric | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  царевица  /  килограми | Céréales (grain)  /  maïs | Yield per hectare, maize (kg/ha) | — | 21 | `1991.0`, `1939.0`, `1163.0` |
| `oats_kgha` | numeric | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  овесъ  /  килограми | Céréales (grain)  /  avoine | Yield per hectare, oats (kg/ha) | — | 21 | `898.0`, `1105.0`, `613.0` |
| `tobacco_kgha` | numeric | `scale` | `printed_agg_rate` | Индустриални растения  /  тютюнъ  /  килограми | tabac | Yield per hectare, tobacco (kg/ha) | — | 21 | `737.0`, `987.0`, `775.0` |
| `sugar_beet_kgha` | numeric | `scale` | `printed_agg_rate` | Индустриални растения  /  захарно цвекло  /  килограми | betteraves à sucre | Yield per hectare, sugar beet (kg/ha) | — | 22 | `12784.0`, `18777.0`, `12379.0` |
| `sunflower_kgha` | numeric | `scale` | `printed_agg_rate` | Индустриални растения  /  слънчогледъ  /  килограми | tournesol | Yield per hectare, sunflower (kg/ha) | — | 41 | `644.0`, `635.0`, `720.0` |
| `salt_kg_pc` | numeric | `scale` | `curator_derived` | — | — | Salt consumption per capita (kg) [D2: salt_cons_tons * 1000 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)] | — | 37 | `11.86`, `15.63`, `18.17` |
| `tobacco_mfg_kg_pc` | numeric | `scale` | `curator_derived` | — | — | Manufactured tobacco consumption per capita (kg) [D2: tobacco_mfg_cons_tons * 1000 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)] | — | 37 | `0.616`, `0.444`, `0.411` |
| `sugar_kg_pc` | numeric | `scale` | `curator_derived` | — | — | Sugar consumption per capita (kg) [D2: sugar_cons_tons * 1000 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)] | — | 37 | `4.41`, `2.35`, `3.22` |
| `wine_L_pc` | numeric | `scale` | `curator_derived` | — | — | Wine consumption per capita (liters) [D2: wine_cons_hl * 100 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)] | — | 37 | `12.62`, `12.44`, `12.26` |
| `rakia_L_pc` | numeric | `scale` | `curator_derived` | — | — | Rakia consumption per capita (liters) [D2: rakia_cons_hl * 100 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)] | — | 37 | `1.43`, `1.52`, `1.57` |
| `beer_L_pc` | numeric | `scale` | `curator_derived` | — | — | Beer consumption per capita (liters) [D2: beer_cons_hl * 100 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)] | — | 37 | `4.59`, `1.66`, `0.25` |
| `wheat_rye_maslin_kg_pc` | numeric | `scale` | `curator_derived` | — | — | Wheat, rye and maslin remainder for sowing/consumption per capita (kg) [D2: wheat_rye_maslin_cons_tons * 1000 / pop_mid_total (numerator is Остатъкъ за посѣвъ и консумация — includes sowing; not printed per capita in SG 1942 pp. 600-601)] | — | 37 | `292.1`, `173.4`, `138.4` |
| `maize_kg_pc` | numeric | `scale` | `curator_derived` | — | — | Maize remainder for sowing/consumption per capita (kg) [D2: maize_cons_tons * 1000 / pop_mid_total (numerator is Остатъкъ за посѣвъ и консумация — includes sowing; not printed per capita in SG 1942 pp. 600-601)] | — | 37 | `96.8`, `79.7`, `39.2` |
| `crime_office_conv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime office conv | — | 41 | `126.0`, `187.0`, `224.0` |
| `crime_persons_conv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime persons conv | — | 41 | `2888.0`, `3072.0`, `3968.0` |
| `crime_property_conv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime property conv | — | 41 | `7607.0`, `8272.0`, `9951.0` |
| `crime_state_conv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime state conv | — | 41 | `471.0`, `518.0`, `846.0` |
| `crime_total_conv` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime total conv | — | 41 | `11092.0`, `12049.0`, `14989.0` |
| `crime_office_conv_per100k` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime office conv per100k | — | 41 | `2.57`, `3.74`, `4.39` |
| `crime_persons_conv_per100k` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime persons conv per100k | — | 41 | `58.97`, `61.46`, `77.79` |
| `crime_property_conv_per100k` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime property conv per100k | — | 41 | `155.34`, `165.51`, `195.08` |
| `crime_state_conv_per100k` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime state conv per100k | — | 41 | `9.62`, `10.36`, `16.58` |
| `crime_total_conv_per100k` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime total conv per100k | — | 41 | `226.51`, `241.08`, `293.84` |
| `crime_total_perp` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime total perp | — | 41 | `14790.0`, `15814.0`, `15103.0` |
| `crime_total_perp_per100k` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime total perp per100k | — | 41 | `302.02`, `316.41`, `296.07` |
| `flag_right_censored_perp` | numeric | `nominal` | `structural_key` | — | — | Curator flag for right-censored perpetration-year counts | — | 41 | `0.0`, `1.0` |
| `flag_post_1934_special_laws` | numeric | `nominal` | `structural_key` | — | — | Curator flag for post-1934 special laws series break | — | 41 | `0.0`, `1.0` |
| `edu_schools_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Edu schools total | — | 39 | `5378.0`, `6334.0`, `7085.0` |
| `edu_students_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Edu students total | — | 39 | `568629.0`, `702894.0`, `746329.0` |
| `edu_teachers_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Edu teachers total | — | 39 | `14592.0`, `19843.0`, `21919.0` |
| `edu_university_students` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Edu university students | — | 39 | `2380.0`, `5487.0`, `3509.0` |
| `edu_students_per_teacher` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Edu students per teacher [D2: edu_students_total / edu_teachers_total] | — | 39 | `38.97`, `35.42`, `34.05` |
| `election_turnout_total_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Election turnout total pct | — | 50 | `41.2`, `50.2`, `47.4` |
| `election_turnout_urban_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Election turnout urban pct | — | 50 | `43.7`, `46.4`, `38.7` |
| `election_turnout_rural_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Election turnout rural pct | — | 50 | `40.4`, `51.3`, `49.7` |
| `election_electors_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Election electors total | — | 50 | `839605.0`, `931633.0`, `844909.0` |
| `divorces_urban` | numeric | `scale` | `printed_primary` | Въ градоветѣ | Dans les villes | Divorces in towns/cities (number) | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 46 | `561.0`, `516.0`, `524.0` |
| `divorces_rural` | numeric | `scale` | `printed_primary` | Въ селата | Dans les villages | Divorces in villages (number) | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 46 | `851.0`, `823.0`, `763.0` |
| `divorces_total` | numeric | `scale` | `printed_agg_rate` | Общо | Ensemble | Total divorces (number) | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 46 | `1412.0`, `1339.0`, `1287.0` |
| `divorces_urban_per1000mar` | numeric | `scale` | `printed_agg_rate` | На 1000 женитби  /  Въ градоветѣ | Pour 1000 nouveaux mariages  /  Dans les villes | Divorces in towns/cities per 1,000 marriages (FR: new marriages) | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 46 | `70.4`, `69.5`, `65.6` |
| `divorces_rural_per1000mar` | numeric | `scale` | `printed_agg_rate` | На 1000 женитби  /  Въ селата | Pour 1000 nouveaux mariages  /  Dans les villages | Divorces in villages per 1,000 marriages (FR: new marriages) | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 46 | `22.8`, `23.1`, `19.7` |
| `divorces_total_per1000mar` | numeric | `scale` | `printed_agg_rate` | На 1000 женитби  /  Общо | Pour 1000 nouveaux mariages  /  Ensemble | Total divorces per 1,000 marriages (FR: new marriages) | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 46 | `31.1`, `27.5`, `29.1` |
| `labor_strikes_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Labor strikes n | — | 47 | `190.0`, `59.0`, `0.0` |
| `labor_strike_estab_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Labor strike estab n | — | 47 | `190.0`, `59.0`, `0.0` |
| `labor_strike_days_cal` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Labor strike days cal | — | 47 | `3504.0`, `720.0`, `0.0` |
| `labor_strikers_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Labor strikers n | — | 47 | `15361.0`, `2640.0`, `0.0` |
| `labor_strikes_full_succ` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Labor strikes full succ | — | 47 | `27.0`, `14.0`, `0.0` |
| `labor_strikes_part_succ` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Labor strikes part succ | — | 47 | `100.0`, `15.0`, `0.0` |
| `labor_strikes_failure` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Labor strikes failure | — | 47 | `63.0`, `30.0`, `0.0` |
| `mig_emigrants_m` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Mig emigrants m | — | 57 | `12323.0`, `13209.0`, `20798.0` |
| `mig_emigrants_f` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Mig emigrants f | — | 57 | `8093.0`, `8540.0`, `8323.0` |
| `mig_emigrants_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Mig emigrants total | — | 57 | `20416.0`, `21749.0`, `29121.0` |
| `mig_immigrants_m` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Mig immigrants m | — | 57 | `1153.0`, `1114.0`, `769.0` |
| `mig_immigrants_f` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Mig immigrants f | — | 57 | `470.0`, `547.0`, `322.0` |
| `mig_immigrants_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Mig immigrants total | — | 57 | `1623.0`, `1661.0`, `1091.0` |
| `mig_net_balance` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Mig net balance | — | 57 | `-18793.0`, `-20088.0`, `-28030.0` |
| `uni_sofia_enr_m` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia enr m | — | 51 | `4258.0`, `5159.0`, `5415.0` |
| `uni_sofia_enr_f` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia enr f | — | 51 | `1850.0`, `2045.0`, `2087.0` |
| `uni_sofia_enr_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia enr total | — | 51 | `6108.0`, `7204.0`, `7502.0` |
| `uni_sofia_grad_m` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia grad m | — | 51 | `457.0`, `523.0`, `546.0` |
| `uni_sofia_grad_f` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia grad f | — | 51 | `170.0`, `174.0`, `188.0` |
| `uni_sofia_grad_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia grad total | — | 51 | `627.0`, `697.0`, `734.0` |
| `uni_sofia_female_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia female pct | — | 51 | `30.29`, `28.39`, `27.82` |
| `cult_newspapers_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult newspapers n | — | 58 | `531.0`, `513.0`, `522.0` |
| `cult_magazines_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult magazines n | — | 58 | `381.0`, `393.0`, `404.0` |
| `cult_periodicals_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult periodicals total | — | 58 | `912.0`, `906.0`, `926.0` |
| `cult_books_bg_orig` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult books bg orig | — | 59 | `2786.0`, `2659.0`, `2323.0` |
| `cult_books_bg_trans` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult books bg trans | — | 59 | `382.0`, `368.0`, `417.0` |
| `cult_books_foreign` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult books foreign | — | 59 | `145.0`, `66.0`, `104.0` |
| `cult_books_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult books total | — | 59 | `3329.0`, `3122.0`, `2894.0` |
| `cult_books_sociology` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult books sociology | — | 59 | `325.0`, `304.0`, `257.0` |
| `cult_theater_attendance` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult theater attendance | — | 57 | `1339370.0`, `1456996.0`, `1520609.0` |
| `cult_theater_perfs` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult theater perfs | — | 57 | `3624.0`, `4017.0`, `4030.0` |
| `cult_theater_rev_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult theater rev 1000lv | — | 57 | `19681.0`, `18877.0`, `20848.0` |
| `cult_cinemas_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult cinemas n | — | 59 | `155.0`, `160.0`, `197.0` |
| `cult_cinema_films_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult cinema films n | — | 59 | `10524.0`, `11883.0`, `13703.0` |
| `census_urban_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Census urban pct | — | 54 | `18.8`, `19.7`, `19.8` |
| `census_literacy_pct_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Census literacy pct total | — | 58 | `33.51`, `44.46`, `47.86` |
| `census_literacy_pct_female` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Census literacy pct female | — | 58 | `20.4`, `33.18`, `37.2` |
| `census_orthodox_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Census orthodox pct | — | 55 | `76.86`, `78.74`, `80.64` |
| `census_bulgarian_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Census bulgarian pct | — | 59 | `80.64`, `81.45`, `81.32` |
| `health_doctors_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health doctors n | — | 56 | `2809.0`, `2945.0`, `3098.0` |
| `health_dentists_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health dentists n | — | 56 | `1042.0`, `1105.0`, `1163.0` |
| `health_feldshers_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health feldshers n | — | 56 | `1241.0`, `1247.0`, `1193.0` |
| `health_midwives_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health midwives n | — | 56 | `877.0`, `937.0`, `925.0` |
| `health_tb_beds_n` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health tb beds n [D1: Sum of the 5 printed tuberculosis bed columns on SG 1942 p. 142 Table 2 (state + private pulmonary sanatoria + targeted TB sanatoria + hospital TB wards + climatic stations)] | — | 57 | `2377.0`, `2479.0`, `2471.0` |
| `health_contag_cases` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health contag cases | — | 56 | `35070.0`, `36458.0`, `27013.0` |
| `health_contag_deaths` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health contag deaths | — | 56 | `2082.0`, `2072.0`, `1830.0` |
| `infra_rail_km` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra rail km | — | 45 | `693.04`, `1934.166`, `2337.925` |
| `infra_post_stations` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra post stations | — | 50 | `374.0`, `575.0`, `576.0` |
| `infra_letters_1000` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra letters 1000 | — | 50 | `26401.0`, `16431.0`, `14422.0` |
| `infra_tel_subscribers` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra tel subscribers | — | 49 | `17212.0`, `17373.0`, `17598.0` |
| `infra_telegrams_1000` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra telegrams 1000 | — | 50 | `1794.0`, `2421.0`, `2109.0` |
| `infra_radio_rev_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra radio rev 1000lv | — | 56 | `6748.0`, `12170.0`, `15280.0` |
| `infra_radio_subs_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra radio subs n | — | 61 | `109367.0` |
| `trade_imports_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade imports 1000lv | — | 11 | `81348.0`, `77303.0`, `90868.0` |
| `trade_exports_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade exports 1000lv | — | 11 | `71065.0`, `74640.0`, `91464.0` |
| `trade_imports_1000chf` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade imports 1000chf | — | 11 | `81348.0`, `77303.0`, `90868.0` |
| `trade_exports_1000chf` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade exports 1000chf | — | 11 | `71065.0`, `74640.0`, `91464.0` |
| `trade_balance_1000lv` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade balance 1000lv [D2: Revenue/exports minus expenditure/imports] | — | 11 | `-10283.0`, `-2663.0`, `596.0` |
| `trade_exp_per_100_imp` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade exp per 100 imp | — | 11 | `87.4`, `96.6`, `100.7` |
| `trade_germany_imp_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade germany imp pct | — | 57 | `58.2`, `52.0`, `65.5` |
| `trade_germany_exp_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade germany exp pct | — | 57 | `47.1`, `58.9`, `67.8` |
| `budget_exp_total_1000lv` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget exp total 1000lv | — | 55 | `260715.0`, `6273967.0`, `7170977.0` |
| `budget_exp_war_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget exp war 1000lv | — | 55 | `53646.0`, `1584345.0`, `2143337.0` |
| `budget_exp_edu_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget exp edu 1000lv | — | 55 | `26220.0`, `849387.0`, `878501.0` |
| `budget_exp_debt_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget exp debt 1000lv | — | 55 | `57370.0`, `1951935.0`, `2104507.0` |
| `budget_exp_interior_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget exp interior 1000lv | — | 55 | `14110.0`, `457334.0`, `508592.0` |
| `budget_war_pct_reg` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget war pct reg | — | 55 | `26.04`, `25.79`, `30.26` |
| `budget_edu_pct_reg` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget edu pct reg | — | 55 | `12.73`, `13.83`, `12.4` |
| `coop_total_n` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Coop total n | — | 58 | `3306.0`, `3502.0`, `3734.0` |
| `coop_members_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Coop members total | — | 58 | `924672.0`, `995805.0`, `1052325.0` |
| `fin_protested_bills_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Fin protested bills n | — | 47 | `188845.0`, `199599.0`, `247528.0` |
| `fin_protested_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Fin protested 1000lv | — | 47 | `1585034.0`, `1431896.0`, `2123416.0` |
| `fin_bankruptcies_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Fin bankruptcies n | — | 54 | `22.0`, `16.0`, `20.0` |
| `accidents_work_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Accidents work n | — | 57 | `5880.0`, `7069.0`, `6994.0` |
| `accidents_work_fatal` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Accidents work fatal | — | 57 | `146.0`, `154.0`, `147.0` |
| `trade_imports_chf_pc` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade imports chf pc [D2: (trade_imports_1000chf * 1000) / pop_mid_total] | — | 12 | `24.93`, `23.46`, `27.24` |
| `trade_exports_chf_pc` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade exports chf pc [D2: (trade_exports_1000chf * 1000) / pop_mid_total] | — | 12 | `21.78`, `22.65`, `27.41` |
| `trade_total_chf_pc` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade total chf pc [D2: ((trade_imports_1000chf + trade_exports_1000chf) * 1000) / pop_mid_total] | — | 12 | `46.71`, `46.12`, `54.65` |
| `trade_balance_1000chf` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade balance 1000chf [D2: Revenue/exports minus expenditure/imports] | — | 11 | `-10283.0`, `-2663.0`, `596.0` |
| `budget_war_to_edu_ratio` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget war to edu ratio [D2: budget_exp_war_1000lv / budget_exp_edu_1000lv] | — | 55 | `2.05`, `1.87`, `2.44` |
| `health_doctors_per_10k` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health doctors per 10k [D2: (health_doctors_n / pop_mid_total) * 10000] | — | 56 | `4.56`, `4.74`, `4.95` |
| `health_dentists_per_10k` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health dentists per 10k [D2: (health_dentists_n / pop_mid_total) * 10000] | — | 56 | `1.69`, `1.78`, `1.86` |
| `health_midwives_per_10k` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health midwives per 10k [D2: (health_midwives_n / pop_mid_total) * 10000] | — | 56 | `1.43`, `1.51`, `1.48` |
| `health_tb_beds_per_100k` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health tb beds per 100k [D2: (health_tb_beds_n / pop_mid_total) * 100000 (1941 not reported)] | — | 57 | `38.62`, `39.94`, `39.52` |
| `infra_rail_km_per_1000km2` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra rail km per 1000km2 [D2: (infra_rail_km / area_km2) * 1000 (pre-1941 scope only)] | — | 45 | `7.19`, `20.08`, `22.67` |
| `infra_rail_km_per_100k_pop` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra rail km per 100k pop [D2: (infra_rail_km / pop_mid_total) * 100000 (pre-1941 scope only)] | — | 45 | `21.86`, `44.27`, `43.11` |
| `infra_tel_per_10k_pop` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra tel per 10k pop [D2: (infra_tel_subscribers / pop_mid_total) * 10000; masked to NA in 1941 (WWII territories mismatch)] | — | 50 | `30.41`, `30.3`, `31.3` |
| `infra_letters_pc` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra letters pc [D2: (infra_letters_1000 * 1000) / pop_mid_total; masked to NA in 1941 (WWII territories mismatch)] | — | 51 | `6.04`, `2.83`, `2.45` |
| `coop_members_pct_pop` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Coop members pct pop [D2: (coop_members_total / pop_mid_total) * 100] | — | 58 | `14.79`, `15.83`, `16.62` |
| `edu_students_per_1000_pop` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Edu students per 1000 pop [D2: (edu_students_total / pop_mid_total) * 1000; masked to NA in 1941-1942 (WWII territories mismatch)] | — | 41 | `128.3`, `143.5`, `149.3` |
| `uni_sofia_grad_female_pct` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia grad female pct [D2: (uni_sofia_grad_f / uni_sofia_grad_total) * 100] | — | 51 | `27.1`, `25.0`, `25.6` |
| `urban_to_rural_birth_ratio` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban to rural birth ratio [D2: urban_birth_rate_per1000 / rural_birth_rate_per1000] | — | 33 | `0.787`, `0.649`, `0.716` |
| `urban_to_rural_imr_ratio` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban to rural imr ratio [D2: urban_infant_mortality_per1000 / rural_infant_mortality_per1000] | — | 42 | `1.122`, `0.957`, `1.02` |
| `money_banknotes_dec_1000lv` | integer | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Money banknotes dec 1000lv | — | 36 | `110788`, `1492768`, `2298619` |
| `money_coins_dec_1000lv` | integer | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Money coins dec 1000lv | — | 48 | `136434`, `150735`, `233153` |
| `money_currency_total_dec_1000lv` | integer | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Money currency total dec 1000lv [D1: Total currency in circulation on Dec 31 = banknotes + coins (thousand leva)] | — | 48 | `4309451`, `3759378`, `3528667` |
| `fx_chf_100_lv` | numeric | `scale` | `printed_agg_rate` | Швейцария — 100 франка | Suisse — 100 francs | BNB average selling exchange rate (devises): Switzerland, 100 francs (leva) | — | 31 | `100.4`, `100.6`, `103.5` |
| `fx_usd_1_lv` | numeric | `scale` | `printed_agg_rate` | Съединени-щати — 1 доларъ | Etats-Unis — 1 dollar | BNB average selling exchange rate (devises): United States, 1 dollar (leva) | — | 33 | `5.4`, `5.7`, `6.8` |
| `fx_gbp_1_lv` | numeric | `scale` | `printed_agg_rate` | Англия — 1 лира | Angleterre — 1 livre sterling | BNB average selling exchange rate (devises): England, 1 pound sterling (leva) | — | 31 | `25.4`, `26.2`, `27.9` |
| `fx_rm_100_lv` | numeric | `scale` | `printed_agg_rate` | Германия — 100 зл. марки / reichsmarks | Allemagne — 100 reichsmarks | BNB average selling exchange rate (devises): Germany, 100 gold marks / reichsmarks (leva) | — | 31 | `123.9`, `127.9`, `136.3` |
| `fx_frf_100_lv` | numeric | `scale` | `printed_agg_rate` | Франция — 100 франка | France — 100 francs | BNB average selling exchange rate (devises): France, 100 francs (leva) | — | 31 | `100.4`, `100.5`, `103.5` |
| `wpi_general_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100 -> Общъ индексъ | 1914 = 100 -> Indice général | Wholesale price index by commodity group (1914 = 100): general index | — | 49 | `3304`, `2682`, `2211` |
| `wpi_export_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на едро -> Търговско гледище -> износни стоки (1934/35 = 100.0) | Prix de gros -> Point de vue du commerce -> marchandises d'exportation (1934/35 = 100.0) | Wholesale prices (commerce point of view): export goods, 1934/35 = 100.0 | — | 49 | `243.8`, `176.1`, `150.0` |
| `wpi_import_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на едро -> Търговско гледище -> вносни стоки (1934/35 = 100.0) | Prix de gros -> Point de vue du commerce -> marchandises d'importation (1934/35 = 100.0) | Wholesale prices (commerce point of view): import goods, 1934/35 = 100.0 | — | 49 | `137.1`, `124.9`, `106.5` |
| `terms_of_trade_export_import` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Terms of trade export import [D2: 100 * wpi_export_goods / wpi_import_goods (Rule 4 standardized 3-decimal ratio; mirrors economy_10_wholesale_prices_rents_1914_1941.csv)] | — | 49 | `177.8`, `141.0`, `140.8` |
| `rent_2room_12city_lv` | integer | `scale` | `printed_primary` | Две стаи и кухня -> Общо въ 12-тѣ града -> срѣденъ наемъ (лева) | Deux chambres et une cuisine -> Ensemble des 12 villes -> loyer moyen (leva) | 2-room dwelling rent — 12-city average (leva) | — | 52 | `43`, `1040`, `792` |
| `coal_grand_total_t` | integer | `scale` | `printed_primary` | Общо -> тона | Total général -> tonnes | Gross coal production: grand total (tonnes) | — | 18 | `76953`, `80645`, `104886` |
| `elec_prod_total_1000kwh` | integer | `scale` | `printed_primary` | Производство отъ електроцентрали* -> всичко -> въ хиляди киловатчаса | Production des centrales électriques* -> total -> en milliers de kilowattheures | Production from power stations: total (thousand kWh) | — | 53 | `128454`, `138104`, `140350` |
| `elec_capacity_kw` | integer | `scale` | `printed_primary` | Мощность на електропроизводителнитѣ машини въ всички електроцентрали -> к. в. | Puissance des machines productrices d'électricité dans toutes les centrales électriques -> k. w. | Capacity of electricity-producing machines in all power stations (kW) | — | 53 | `87170`, `99785`, `101718` |
| `ind_wage_male_lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Ind wage male lv | — | 57 | `52.8`, `54.24`, `56.56` |
| `ind_wage_female_lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Ind wage female lv | — | 57 | `38.96`, `42.24`, `42.88` |
| `ind_wage_female_to_male_pct` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Ind wage female to male pct [D2: Female-to-male industrial daily wage ratio (%)] | — | 57 | `73.79`, `77.88`, `75.81` |
| `welfare_ret_pensions_n` | integer | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Welfare ret pensions n | — | 47 | `27291`, `32837`, `36666` |
| `welfare_state_pensions_n` | integer | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Welfare state pensions n | — | 47 | `102755`, `100994`, `105198` |
| `welfare_socins_rev_1000lv` | integer | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Welfare socins rev 1000lv | — | 47 | `67999`, `68529`, `93962` |
| `welfare_socins_exp_1000lv` | integer | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Welfare socins exp 1000lv | — | 47 | `40815`, `54257`, `66592` |
| `cls_conscripts_total` | integer | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cls conscripts total | — | 51 | `16320`, `16440`, `16605` |
| `cls_workdays_state_total` | integer | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cls workdays state total | — | 52 | `1541736`, `1615157`, `1822284` |
| `money_banknotes_per_capita_lv` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Money banknotes per capita lv [D2: Derived: banknotes_dec_1000_lv * 1000 / pop_mid_total (leva per capita)] | — | 37 | `25.36`, `295.52`, `450.67` |
| `coal_kg_per_capita` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Coal kg per capita [D2: Derived: coal_grand_total_t * 1000 / pop_mid_total (kg coal per capita)] | — | 18 | `22.02`, `22.73`, `29.11` |
| `elec_kwh_per_capita` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Elec kwh per capita [D2: Derived: elec_prod_total_1000kwh * 1000 / pop_mid_total (kWh per capita)] | — | 53 | `21.55`, `22.87`, `23.0` |

### 2. `datasets/01_national_time_series/tables/culture_01_periodicals_press_1938_1941.csv` (`164` rows × `10` columns)
- **Standalone Codebook:** [`culture_01_periodicals_press_1938_1941_codebook.md`](codebooks/01_national_time_series/culture_01_periodicals_press_1938_1941_codebook.md) | **BG Title:** 3. Периодични издания по съдържание и цена (и таблици 2 и 4) | **FR Title:** Publications périodiques par matière et prix (avec tableaux 2 et 4)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | 1938; 1939; 1940; 1941 | 1938; 1939; 1940; 1941 | Year (unpivoted from 1938–1941 column groups) | — | 0 | `1938`, `1939`, `1940` |
| `dimension` | string | `nominal` | `structural_key` | — | — | Classification dimension grouping sub-tables (language, periodicity, subject, price) | — | 0 | `language`, `periodicity`, `subject` |
| `category_code` | string | `nominal` | `structural_key` | — | — | Standardized row category identifier | — | 0 | `bulgarian`, `foreign`, `daily` |
| `category_bg` | string | `nominal` | `structural_key` | Съдържание; Цена (По съдържание; По цена) | Matières; Prix (Par matière; Par prix) | Printed Bulgarian row category label (subject, price, language, or periodicity) | — | 0 | `На български език`, `На чужди езици`, `Всекидневно или 6 пъти седми...` |
| `category_en` | string | `nominal` | `structural_key` | — | — | English translation of printed row category | — | 0 | `In Bulgarian`, `In foreign languages`, `Daily or 6 times/week` |
| `newspapers` | integer | `scale` | `printed_primary` | Вестници | Journaux | Number of newspapers | — | 0 | `515`, `496`, `511` |
| `magazines` | integer | `scale` | `printed_primary` | Списания | Revues | Number of magazines / reviews | — | 0 | `357`, `376`, `387` |
| `total` | integer | `scale` | `printed_agg_rate` | Всичко | Total | Total number of periodical publications | — | 0 | `872`, `898`, `811` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `1942_G34_p766-767` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source print quirks | — | 154 | `ORIGINAL_1942_PRINT_QUIRK: T...` |

### 3. `datasets/01_national_time_series/tables/culture_02_books_1939_1941.csv` (`48` rows × `30` columns)
- **Standalone Codebook:** [`culture_02_books_1939_1941_codebook.md`](codebooks/01_national_time_series/culture_02_books_1939_1941_codebook.md) | **BG Title:** 5. Издадени книги по съдържание и езикъ | **FR Title:** Livres édités, par matière et par langue

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1939`, `1940`, `1941` |
| `subject_code` | string | `nominal` | `structural_key` | — | — | Standardized subject identifier | — | 0 | `general_biblio`, `philosophy_morals`, `religion_theology` |
| `is_subcategory` | integer | `nominal` | `structural_key` | Отъ тѣхъ | Dont | Indicator for indented sub-category ('Of which') | — | 0 | `0`, `1` |
| `subject_bg` | string | `nominal` | `structural_key` | Съдържание | Matière | Printed Bulgarian subject label | — | 0 | `Общи съчинения. Книжнина`, `Философия. Морал`, `Религия. Теология` |
| `subject_en` | string | `nominal` | `structural_key` | — | — | English translation of printed subject label | — | 0 | `General works. Bibliology`, `Philosophy. Morals`, `Religion. Theology` |
| `bg_original` | integer | `scale` | `printed_primary` | На български езикъ  /  оригинални | En langue bulgare  /  originaux | Books in Bulgarian language: original works | — | 0 | `536`, `541`, `359` |
| `bg_trans_en` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  английски | En langue bulgare  /  livres traduits  /  de l'anglais | Books in Bulgarian language: translated from English | — | 0 | `0`, `2`, `7` |
| `bg_trans_gr` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  гръцки | En langue bulgare  /  livres traduits  /  du grec | Books in Bulgarian language: translated from Greek | — | 0 | `0`, `1`, `3` |
| `bg_trans_it` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  италиански | En langue bulgare  /  livres traduits  /  de l'italien | Books in Bulgarian language: translated from Italian | — | 0 | `0`, `1`, `3` |
| `bg_trans_la` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  латински | En langue bulgare  /  livres traduits  /  du latin | Books in Bulgarian language: translated from Latin | — | 0 | `0`, `1`, `9` |
| `bg_trans_de` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  нѣмски | En langue bulgare  /  livres traduits  /  de l'allemand | Books in Bulgarian language: translated from German | — | 0 | `0`, `1`, `3` |
| `bg_trans_ru` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  руски | En langue bulgare  /  livres traduits  /  du russe | Books in Bulgarian language: translated from Russian | — | 0 | `1`, `0`, `2` |
| `bg_trans_sr` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  сръбски | En langue bulgare  /  livres traduits  /  du serbe | Books in Bulgarian language: translated from Serbian | — | 0 | `0`, `5`, `4` |
| `bg_trans_fr` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  френски | En langue bulgare  /  livres traduits  /  du français | Books in Bulgarian language: translated from French | — | 0 | `0`, `4`, `1` |
| `bg_trans_other` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  други | En langue bulgare  /  livres traduits  /  autres | Books in Bulgarian language: translated from other languages | — | 0 | `0`, `1`, `2` |
| `bg_trans_total` | integer | `scale` | `printed_agg_rate` | На български езикъ  /  преведени отъ  /  всичко | En langue bulgare  /  livres traduits  /  total | Books in Bulgarian language: total translated | — | 0 | `1`, `0`, `10` |
| `bg_total` | integer | `scale` | `printed_agg_rate` | На български езикъ  /  общо | En langue bulgare  /  en général | Books in Bulgarian language: total (original and translated) | — | 0 | `537`, `541`, `360` |
| `fl_en` | integer | `scale` | `printed_primary` | На чужди езици  /  английски | En langues étrangères  /  anglais | Books in foreign languages: English | — | 0 | `0`, `1`, `2` |
| `fl_am` | integer | `scale` | `printed_primary` | На чужди езици  /  арменски | En langues étrangères  /  arménien | Books in foreign languages: Armenian | — | 0 | `0`, `1`, `3` |
| `fl_it` | integer | `scale` | `printed_primary` | На чужди езици  /  италиански | En langues étrangères  /  italien | Books in foreign languages: Italian | — | 0 | `0`, `2`, `1` |
| `fl_de` | integer | `scale` | `printed_primary` | На чужди езици  /  нѣмски | En langues étrangères  /  allemand | Books in foreign languages: German | — | 0 | `3`, `5`, `8` |
| `fl_ru` | integer | `scale` | `printed_primary` | На чужди езици  /  руски | En langues étrangères  /  russe | Books in foreign languages: Russian | — | 0 | `0`, `1`, `5` |
| `fl_fr` | integer | `scale` | `printed_primary` | На чужди езици  /  френски | En langues étrangères  /  français | Books in foreign languages: French | — | 0 | `20`, `7`, `10` |
| `fl_tr` | integer | `scale` | `printed_primary` | На чужди езици  /  турски | En langues étrangères  /  turc | Books in foreign languages: Turkish | — | 0 | `0`, `2`, `1` |
| `fl_other` | integer | `scale` | `printed_primary` | На чужди езици  /  други | En langues étrangères  /  autres | Books in foreign languages: other | — | 0 | `0`, `6`, `1` |
| `fl_total` | integer | `scale` | `printed_agg_rate` | На чужди езици  /  всичко | En langues étrangères  /  total | Books in foreign languages: total | — | 0 | `23`, `15`, `22` |
| `bilingual` | integer | `scale` | `printed_primary` | 2 езика | 2 langues | Books in 2 languages | — | 0 | `0`, `8`, `20` |
| `grand_total` | integer | `scale` | `printed_agg_rate` | Общъ сборъ | Total général | Grand total of published books | — | 0 | `560`, `556`, `382` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `1942_G34_p768` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source | — | 48 | — |

### 4. `datasets/01_national_time_series/tables/culture_03_theaters_1937_1942.csv` (`33` rows × `25` columns)
- **Standalone Codebook:** [`culture_03_theaters_1937_1942_codebook.md`](codebooks/01_national_time_series/culture_03_theaters_1937_1942_codebook.md) | **BG Title:** C. Театри и кинотеатри — 1. Театри | **FR Title:** Théâtres et cinémathéques — 1. Théâtres

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `season` | string | `nominal` | `structural_key` | Години | Années | Theatrical season / years (e.g. 1937/38) | — | 0 | `1937/38`, `1938/39`, `1939/40` |
| `year_end` | integer | `scale` | `structural_key` | — | — | Ending calendar year extracted from season | — | 0 | `1938`, `1939`, `1940` |
| `ownership` | string | `nominal` | `structural_key` | Държавни; Областни; ... | De l'Etat; Régionaux; ... | Theater ownership group (state, regional, municipal) | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `state`, `regional`, `municipal` |
| `theater_type` | string | `nominal` | `structural_key` | Народна опера; Народенъ театъръ; Други драматични театри; ... | Opéra national; Théâtre national; Autres théâtres dramatiques; ... | Theater institution / type subheader | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `national_opera`, `national_theater`, `other_drama` |
| `theaters_n` | integer | `scale` | `printed_primary` | Брой на театритѣ | Nombre des théâtres | Number of theaters | — | 0 | `1`, `4`, `3` |
| `seats` | integer | `scale` | `printed_primary` | Мѣста | Places | Number of seats / places | — | 10 | `1126`, `1171`, `2465` |
| `attendance` | integer | `scale` | `printed_primary` | Посѣщения | Fréquentations | Number of visits / attendances | — | 0 | `129032`, `114295`, `133232` |
| `perf_daytime` | integer | `scale` | `printed_primary` | Представления  /  дневни | Spectacles  /  de jours | Daytime performances | — | 0 | `30`, `24`, `35` |
| `perf_evening` | integer | `scale` | `printed_primary` | Представления  /  вечерни | Spectacles  /  de soirs | Evening performances | — | 0 | `153`, `144`, `135` |
| `perf_total` | integer | `scale` | `printed_agg_rate` | Представления  /  всичко | Spectacles  /  total | Total performances | — | 0 | `183`, `168`, `170` |
| `new_plays_bg` | integer | `scale` | `printed_primary` | Представени нови пиеси  /  български | Pièces nouvelles représentées  /  bulgares | New plays performed: Bulgarian | — | 0 | `1`, `0`, `2` |
| `new_plays_trans` | integer | `scale` | `printed_primary` | Представени нови пиеси  /  преводни | Pièces nouvelles représentées  /  de traduction | New plays performed: translated | — | 0 | `5`, `7`, `3` |
| `new_plays_total` | integer | `scale` | `printed_agg_rate` | Представени нови пиеси  /  всичко | Pièces nouvelles représentées  /  total | New plays performed: total | — | 0 | `6`, `7`, `4` |
| `staff_art_m` | integer | `scale` | `printed_primary` | Персоналъ *  /  артистиченъ  /  м | Personnel *  /  artistique  /  m | Artistic personnel: male | — | 0 | `108`, `118`, `121` |
| `staff_art_f` | integer | `scale` | `printed_primary` | Персоналъ *  /  артистиченъ  /  ж | Personnel *  /  artistique  /  f | Artistic personnel: female | — | 0 | `64`, `66`, `69` |
| `staff_adm_m` | integer | `scale` | `printed_primary` | Персоналъ *  /  административенъ  /  м | Personnel *  /  administratif  /  m | Administrative personnel: male | — | 0 | `0`, `2`, `10` |
| `staff_adm_f` | integer | `scale` | `printed_primary` | Персоналъ *  /  административенъ  /  ж | Personnel *  /  administratif  /  f | Administrative personnel: female | — | 0 | `0`, `4`, `5` |
| `staff_tech_m` | integer | `scale` | `printed_primary` | Персоналъ *  /  технически  /  м | Personnel *  /  technique  /  m | Technical personnel: male | — | 0 | `0`, `83`, `85` |
| `staff_tech_f` | integer | `scale` | `printed_primary` | Персоналъ *  /  технически  /  ж | Personnel *  /  technique  /  f | Technical personnel: female | — | 0 | `0`, `11`, `12` |
| `staff_low_m` | integer | `scale` | `printed_primary` | Персоналъ *  /  низшъ  /  м | Personnel *  /  inférieur  /  m | Lower/subordinate personnel: male | — | 0 | `0`, `6`, `9` |
| `staff_low_f` | integer | `scale` | `printed_primary` | Персоналъ *  /  низшъ  /  ж | Personnel *  /  inférieur  /  f | Lower/subordinate personnel: female | — | 0 | `0`, `14`, `15` |
| `revenue_1000_lv` | integer | `scale` | `printed_agg_rate` | Приходъ  /  всичко  /  1000 лв. | Recettes  /  total  /  1000 lv. | Total revenue (1,000 leva) | — | 0 | `2861`, `2973`, `3437` |
| `avg_rev_per_perf_1000_lv` | integer | `scale` | `printed_agg_rate` | Приходъ  /  срѣдно на представление  /  1000 лв. | Recettes  /  moyenne par spectacle  /  1000 lv. | Average revenue per performance (1,000 leva) | — | 0 | `16`, `18`, `20` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | ** | ** | Flag derived from '**' marker on 1941/42 row | — | 0 | `0`, `1` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `1942_G34_p769` |

### 5. `datasets/01_national_time_series/tables/demography_01_population_1881_1942.csv` (`62` rows × `16` columns)
- **Standalone Codebook:** [`demography_01_population_1881_1942_codebook.md`](codebooks/01_national_time_series/demography_01_population_1881_1942_codebook.md) | **BG Title:** 3. Население на България, изчислено къмъ началото и срѣдата на всѣка година | **FR Title:** Population de la Bulgarie calculée vers le début et le milieu de chaque année

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1881`, `1882`, `1883` |
| `is_census_start` | integer | `nominal` | `structural_key` | * | * | Indicator derived from '*' marker on census-start years | — | 0 | `0`, `1` |
| `area_km2` | numeric | `scale` | `printed_primary` | Повърхнина кв. клм. | Superficie klm. carrés | Area in square kilometers | — | 0 | `97985.1`, `96345.5`, `111836.9` |
| `pop_start_male` | integer | `scale` | `printed_primary` | Къмъ началото на годината  /  мѫже | Vers le début de l'année  /  hommes | Population toward the beginning of the year: male | — | 0 | `1454000`, `1482500`, `1511800` |
| `pop_start_female` | integer | `scale` | `printed_primary` | Къмъ началото на годината  /  жени | Vers le début de l'année  /  femmes | Population toward the beginning of the year: female | — | 0 | `1398600`, `1426400`, `1455000` |
| `pop_start_total` | integer | `scale` | `printed_agg_rate` | Къмъ началото на годината  /  общо | Vers le début de l'année  /  total | Population toward the beginning of the year: total | — | 0 | `2852600`, `2908900`, `2966800` |
| `pop_mid_male` | integer | `scale` | `printed_primary` | Къмъ срѣдата на годината  /  мѫже | Vers le milieu de l'année  /  hommes | Population toward the middle of the year: male | — | 1 | `1468300`, `1497100`, `1526750` |
| `pop_mid_female` | integer | `scale` | `printed_primary` | Къмъ срѣдата на годината  /  жени | Vers le milieu de l'année  /  femmes | Population toward the middle of the year: female | — | 1 | `1412500`, `1440700`, `1469650` |
| `pop_mid_total` | integer | `scale` | `printed_agg_rate` | Къмъ срѣдата на годината  /  общо | Vers le milieu de l'année  /  total | Population toward the middle of the year: total | — | 1 | `2880800`, `2937800`, `2996400` |
| `density_start_per_km2` | numeric | `scale` | `printed_agg_rate` | Гѫстота на населението къмъ началото на годината | Densité de la population au début de l'année | Population density at the beginning of the year (per sq. km) | — | 0 | `29.1`, `29.7`, `30.3` |
| `territory_regime` | string | `nominal` | `structural_key` | — | — | Curator territorial regime label | — | 0 | `1881-1885_Principality_Easte...`, `1886-1913_PostUnification_96...`, `1914-1915_PostBucharest_1118...` |
| `territory_code` | integer | `nominal` | `structural_key` | — | — | Curator territorial regime numeric code | — | 0 | `1`, `2`, `3` |
| `flag_calendar_1916` | integer | `nominal` | `structural_key` | — | — | Flag for 1916 Gregorian calendar reform year | — | 0 | `0`, `1` |
| `flag_war_period` | integer | `nominal` | `structural_key` | — | — | Flag for war period rows | — | 0 | `0`, `1` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source | — | 59 | `Original 1942 print likely t...`, `Includes Southern Dobrudja (...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `SG_1942_p21_pdf43` |

### 6. `datasets/01_national_time_series/tables/demography_02_vital_stats_national_1890_1941.csv` (`45` rows × `30` columns)
- **Standalone Codebook:** [`demography_02_vital_stats_national_1890_1941_codebook.md`](codebooks/01_national_time_series/demography_02_vital_stats_national_1890_1941_codebook.md) | **BG Title:** 1. Женитби, раждания, умирания и естествено нарастване на населението по години | **FR Title:** Mariages, naissances, décès et accroissement naturel de la population par années

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години / Периоди | Années / Périodes | Year / period | — | 0 | `1890`, `1898`, `1899` |
| `pop_mid_vital_scope` | integer | `scale` | `printed_primary` | Население къмъ срѣдата на годината | Population vers le milieu de l'année | Population toward the middle of the year | — | 0 | `3231600`, `3603000`, `3658900` |
| `marriages` | integer | `scale` | `printed_primary` | Женитби | Mariages | Marriages (number) | — | 0 | `29423`, `28232`, `32077` |
| `live_births_male` | integer | `scale` | `printed_primary` | Раждания  /  Живородени  /  м | Naissances  /  Nés vivants  /  h | Live births: male | — | 0 | `58990`, `73103`, `76844` |
| `live_births_female` | integer | `scale` | `printed_primary` | Раждания  /  Живородени  /  ж | Naissances  /  Nés vivants  /  f | Live births: female | — | 0 | `53782`, `67943`, `71328` |
| `live_births_total` | integer | `scale` | `printed_agg_rate` | Раждания  /  Живородени  /  об | Naissances  /  Nés vivants  /  t | Live births: total | — | 0 | `112772`, `141046`, `148172` |
| `stillbirths_male` | integer | `scale` | `printed_primary` | Раждания  /  Мъртвородени  /  м | Naissances  /  Mort-nés  /  h | Stillbirths: male | — | 0 | `191`, `499`, `508` |
| `stillbirths_female` | integer | `scale` | `printed_primary` | Раждания  /  Мъртвородени  /  ж | Naissances  /  Mort-nés  /  f | Stillbirths: female | — | 0 | `174`, `391`, `326` |
| `stillbirths_total` | integer | `scale` | `printed_agg_rate` | Раждания  /  Мъртвородени  /  об | Naissances  /  Mort-nés  /  t | Stillbirths: total | — | 0 | `365`, `890`, `834` |
| `deaths_male` | integer | `scale` | `printed_primary` | Умирания  /  м | Décès  /  h | Deaths: male | — | 0 | `35515`, `42769`, `46498` |
| `deaths_female` | integer | `scale` | `printed_primary` | Умирания  /  ж | Décès  /  f | Deaths: female | — | 0 | `32339`, `39956`, `43826` |
| `deaths_total` | integer | `scale` | `printed_agg_rate` | Умирания  /  об | Décès  /  t | Deaths: total | — | 0 | `67854`, `82725`, `90324` |
| `nat_increase_male` | integer | `scale` | `printed_agg_rate` | Естествено нарастване  /  м | Accroissement naturel  /  h | Natural increase: male | — | 0 | `23475`, `30334`, `30346` |
| `nat_increase_female` | integer | `scale` | `printed_agg_rate` | Естествено нарастване  /  ж | Accroissement naturel  /  f | Natural increase: female | — | 0 | `21443`, `27987`, `27502` |
| `nat_increase_total` | integer | `scale` | `printed_agg_rate` | Естествено нарастване  /  об | Accroissement naturel  /  t | Natural increase: total | — | 0 | `44918`, `58321`, `57848` |
| `marriage_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  женитби | Proportion pour mille habitants  /  mariages | Marriages per 1,000 inhabitants | — | 0 | `9.1`, `7.8`, `8.8` |
| `live_birth_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  живородени | Proportion pour mille habitants  /  nés vivants | Live births per 1,000 inhabitants | — | 0 | `34.9`, `39.2`, `40.5` |
| `death_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  умирания | Proportion pour mille habitants  /  décès | Deaths per 1,000 inhabitants | — | 0 | `21.0`, `23.0`, `24.7` |
| `nat_increase_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  естествено нарастване | Proportion pour mille habitants  /  accroissement naturel | Natural increase per 1,000 inhabitants | — | 0 | `13.9`, `16.2`, `15.8` |
| `sex_ratio_live_m_per1000f` | integer | `scale` | `printed_agg_rate` | Момчета на 1000 момичета  /  между живороденитѣ | Proportion des garçons pour 1000 filles  /  parmi les enfants nés vivants | Boys per 1,000 girls among live births | — | 0 | `1097`, `1076`, `1077` |
| `sex_ratio_still_m_per1000f` | integer | `scale` | `printed_agg_rate` | Момчета на 1000 момичета  /  между мъртвороденитѣ | Proportion des garçons pour 1000 filles  /  parmi les mort-nés | Boys per 1,000 girls among stillbirths | — | 0 | `1098`, `1276`, `1558` |
| `sex_ratio_deaths_m_per1000f` | integer | `scale` | `printed_agg_rate` | Умрѣли мѫже на 1000 умрѣли жени | Hommes décédés pour 1000 femmes décédées | Deceased men per 1,000 deceased women | — | 0 | `1098`, `1070`, `1061` |
| `stillbirth_rate_male_per1000` | numeric | `scale` | `printed_agg_rate` | Мъртвородени на 1000 раждания  /  момчета | Proportion des mort-nés pour 1000 naissances  /  garçons | Stillbirths per 1,000 births: boys | — | 0 | `3.2`, `6.8`, `6.6` |
| `stillbirth_rate_female_per1000` | numeric | `scale` | `printed_agg_rate` | Мъртвородени на 1000 раждания  /  момичета | Proportion des mort-nés pour 1000 naissances  /  filles | Stillbirths per 1,000 births: girls | — | 0 | `3.2`, `5.7`, `4.6` |
| `stillbirth_rate_total_per1000` | numeric | `scale` | `printed_agg_rate` | Мъртвородени на 1000 раждания  /  общо | Proportion des mort-nés pour 1000 naissances  /  total | Stillbirths per 1,000 births: total | — | 0 | `3.2`, `6.3`, `5.6` |
| `territory_regime` | string | `nominal` | `structural_key` | — | — | Curator territorial regime label | — | 0 | `1886-1913_PostUnification_96...`, `1914-1915_PostBucharest_1118...`, `1916-1919_WWI_114425km2` |
| `flag_calendar_1916` | integer | `nominal` | `structural_key` | — | — | Flag for 1916 Gregorian calendar reform year | — | 0 | `0`, `1` |
| `flag_war_registration_scope` | integer | `nominal` | `structural_key` | — | — | Flag for war-period registration scope | — | 0 | `0`, `1` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source | — | 37 | `pop_mid_vital_scope reflects...`, `Original 1942 print gives st...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `SG_1942_p92-93_pdf114-115` |

### 7. `datasets/01_national_time_series/tables/demography_03_vital_stats_urban_rural_1913_1941.csv` (`58` rows × `15` columns)
- **Standalone Codebook:** [`demography_03_vital_stats_urban_rural_1913_1941_codebook.md`](codebooks/01_national_time_series/demography_03_vital_stats_urban_rural_1913_1941_codebook.md) | **BG Title:** 2. Женитби, раждания, умирания и естествено нарастване на населението въ градоветѣ и селата по години | **FR Title:** Mariages, naissances, décès et accroissement naturel de la population dans les villes et les villages par années

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1913`, `1914`, `1915` |
| `area_type` | string | `nominal` | `structural_key` | Въ градоветѣ; Въ селата | Dans les villes; Dans les villages | Area section: in towns/cities vs. in villages | — | 0 | `rural`, `urban` |
| `pop_mid` | integer | `scale` | `printed_primary` | Население къмъ срѣдата на годината | Population vers le milieu de l'année | Population toward the middle of the year | — | 0 | `3355900`, `838200`, `3406300` |
| `marriages` | integer | `scale` | `printed_primary` | Женитби  /  брой | Mariages  /  nombre | Marriages (number) | — | 0 | `19599`, `4153`, `43769` |
| `live_births` | integer | `scale` | `printed_primary` | Живородени  /  брой | Nés vivants  /  nombre | Live births (number) | — | 0 | `90004`, `17653`, `164974` |
| `deaths` | integer | `scale` | `printed_primary` | Умирания  /  брой | Décès  /  nombre | Deaths (number) | — | 0 | `96622`, `24878`, `71361` |
| `nat_increase` | integer | `scale` | `printed_agg_rate` | Естествено нарастване  /  брой | Accroissement naturel  /  nombre | Natural increase (number) | — | 0 | `-6618`, `-7225`, `93613` |
| `marriage_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Женитби  /  на 1000 жители | Mariages  /  pour 1000 habitants | Marriages per 1,000 inhabitants | — | 0 | `5.8`, `5.0`, `12.8` |
| `live_birth_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Живородени  /  на 1000 жители | Nés vivants  /  pour 1000 habitants | Live births per 1,000 inhabitants | — | 0 | `26.8`, `21.1`, `48.4` |
| `death_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Умирания  /  на 1000 жители | Décès  /  pour 1000 habitants | Deaths per 1,000 inhabitants | — | 0 | `28.8`, `29.7`, `20.9` |
| `nat_increase_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Естествено нарастване  /  на 1000 жители | Accroissement naturel  /  pour 1000 habitants | Natural increase per 1,000 inhabitants | — | 0 | `-2.0`, `-8.6`, `27.5` |
| `area_type_code` | integer | `nominal` | `structural_key` | — | — | Curator numeric code for area_type | — | 0 | `2`, `1` |
| `flag_calendar_1916` | integer | `nominal` | `structural_key` | — | — | Flag for 1916 Gregorian calendar reform year | — | 0 | `0`, `1` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source | — | 56 | `Original 1942 print: urban (...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `SG_1942_p94_pdf116` |

### 8. `datasets/01_national_time_series/tables/demography_04_infant_mortality_1912_1941.csv` (`60` rows × `17` columns)
- **Standalone Codebook:** [`demography_04_infant_mortality_1912_1941_codebook.md`](codebooks/01_national_time_series/demography_04_infant_mortality_1912_1941_codebook.md) | **BG Title:** 7. Смъртность на живородени законни и незаконни деца на възрасть до 1 година | **FR Title:** Mortalité d'enfants nés vivants légitimes et illégitimes de moins de 1 an

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години / Периоди | Années / Périodes | Year / period | — | 0 | `1912`, `1923`, `1924` |
| `area_type` | string | `nominal` | `structural_key` | Въ градоветѣ; (Въ селата; Общо) | Dans les villes; (Dans les villages; Ensemble) | Area section: towns/cities, villages, or total | — | 0 | `rural`, `total`, `urban` |
| `legit_live_births` | integer | `scale` | `printed_primary` | Законни  /  Родени | Légitimes  /  Nés | Legitimate live births (number) | — | 0 | `157589`, `183583`, `25994` |
| `legit_deaths_under1m` | integer | `scale` | `printed_primary` | Законни  /  Умрѣли на възрасть до 1 мес.  /  брой | Légitimes  /  Décédés à l'âge jusqu'à 1 mois  /  nombre | Legitimate infants deceased at age up to 1 month (number) | — | 0 | `8057`, `9609`, `1552` |
| `legit_deaths_1m_to_1y` | integer | `scale` | `printed_primary` | Законни  /  Умрѣли на възрасть отъ 1 мес. до 1 год.  /  брой | Légitimes  /  Décédés à l'âge de 1 mois à 1 an  /  nombre | Legitimate infants deceased at age 1 month to 1 year (number) | — | 0 | `12559`, `14829`, `2270` |
| `legit_deaths_under1y` | integer | `scale` | `printed_agg_rate` | Законни  /  Умрѣли на възрасть до 1 год.  /  брой | Légitimes  /  Décédés à l'âge jusqu'à 1 an  /  nombre | Legitimate infants deceased at age up to 1 year (number) | — | 0 | `20616`, `24438`, `3822` |
| `legit_rate_under1m_per1000` | numeric | `scale` | `printed_agg_rate` | Законни  /  Умрѣли на възрасть до 1 мес.  /  на 1000 родени | Légitimes  /  Décédés à l'âge jusqu'à 1 mois  /  pour 1000 nés | Legitimate infants deceased up to 1 month per 1,000 births | — | 0 | `51.1`, `52.3`, `59.7` |
| `legit_rate_1m_to_1y_per1000surv` | numeric | `scale` | `printed_agg_rate` | Законни  /  Умрѣли на възрасть отъ 1 мес. до 1 год.  /  на 1000 преживѣли 1 месецъ | Légitimes  /  Décédés à l'âge de 1 mois à 1 an  /  pour 1000 ayant survécu un mois | Legitimate infants deceased at age 1 month to 1 year per 1,000 surviving 1 month | — | 0 | `84.0`, `85.2`, `92.9` |
| `legit_rate_under1y_per1000` | numeric | `scale` | `printed_agg_rate` | Законни  /  Умрѣли на възрасть до 1 год.  /  на 1000 родени | Légitimes  /  Décédés à l'âge jusqu'à 1 an  /  pour 1000 nés | Legitimate infants deceased up to 1 year per 1,000 births | — | 0 | `130.8`, `133.1`, `147.0` |
| `illegit_live_births` | integer | `scale` | `printed_primary` | Незаконни  /  Родени | Illégitimes  /  Nés | Illegitimate live births (number) | — | 0 | `797`, `1122`, `325` |
| `illegit_deaths_under1y` | integer | `scale` | `printed_primary` | Незаконни  /  Умрѣли на възрасть до 1 г.  /  брой | Illégitimes  /  Décédés à l'âge jusqu'à 1 an  /  nombre | Illegitimate infants deceased at age up to 1 year (number) | — | 0 | `109`, `151`, `42` |
| `illegit_rate_under1y_per1000` | numeric | `scale` | `printed_agg_rate` | Незаконни  /  Умрѣли на възрасть до 1 година на 1000 родени | Illégitimes  /  Enfants décédés à l'âge de moins de 1 an pour 1000 enfants nés | Illegitimate infants deceased at age under 1 year per 1,000 births | — | 0 | `136.8`, `134.6`, `129.2` |
| `total_live_births` | integer | `scale` | `curator_derived` | — | — | Curator-computed sum of legitimate and illegitimate live births [D1: legit_live_births + illegit_live_births] | — | 0 | `158386`, `184705`, `26319` |
| `total_infant_deaths_under1y` | integer | `scale` | `curator_derived` | — | — | Curator-computed sum of legitimate and illegitimate deaths under age 1 year [D1: legit_deaths_under1y + illegit_deaths_under1y] | — | 0 | `20725`, `24589`, `3864` |
| `total_infant_mortality_per1000` | numeric | `scale` | `curator_derived` | — | — | Curator-computed total infant deaths under 1 year per 1,000 total live births [D2: 1000 * total_infant_deaths_under1y / total_live_births] | — | 0 | `130.85`, `133.13`, `146.81` |
| `illegit_birth_share_pct` | numeric | `scale` | `curator_derived` | — | — | Curator-computed percentage share of illegitimate births in total live births [D2: 100 * illegit_live_births / total_live_births] | — | 0 | `0.5`, `0.61`, `1.23` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `SG_1942_p128_pdf150` |

### 9. `datasets/01_national_time_series/tables/demography_05_suicides_1900_1941.csv` (`36` rows × `16` columns)
- **Standalone Codebook:** [`demography_05_suicides_1900_1941_codebook.md`](codebooks/01_national_time_series/demography_05_suicides_1900_1941_codebook.md) | **BG Title:** 1. Самоубийства и опити за самоубийство по години | **FR Title:** Suicides et tentatives de suicide par années

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1900`, `1901`, `1902` |
| `suicides_male` | integer | `scale` | `printed_primary` | Самоубийства  /  м | Suicides  /  h | Suicides: male | — | 3 | `94`, `101`, `126` |
| `suicides_female` | integer | `scale` | `printed_primary` | Самоубийства  /  ж | Suicides  /  f | Suicides: female | — | 3 | `31`, `35`, `36` |
| `suicides_total` | integer | `scale` | `printed_agg_rate` | Самоубийства  /  общо | Suicides  /  total | Suicides: total | — | 0 | `125`, `136`, `162` |
| `attempts_male` | integer | `scale` | `printed_primary` | Опити за самоубийство  /  м | Tentatives de suicide  /  h | Suicide attempts: male | — | 3 | `9`, `6`, `16` |
| `attempts_female` | integer | `scale` | `printed_primary` | Опити за самоубийство  /  ж | Tentatives de suicide  /  f | Suicide attempts: female | — | 3 | `2`, `0`, `6` |
| `attempts_total` | integer | `scale` | `printed_agg_rate` | Опити за самоубийство  /  общо | Tentatives de suicide  /  total | Suicide attempts: total | — | 0 | `11`, `6`, `18` |
| `suic_and_att_male` | integer | `scale` | `printed_agg_rate` | Общо  /  м | Total  /  h | Total suicides and attempts: male | — | 3 | `103`, `107`, `142` |
| `suic_and_att_female` | integer | `scale` | `printed_agg_rate` | Общо  /  ж | Total  /  f | Total suicides and attempts: female | — | 3 | `33`, `35`, `38` |
| `suic_and_att_total` | integer | `scale` | `printed_agg_rate` | Общо  /  общо | Total  /  total | Total suicides and attempts: total | — | 0 | `136`, `142`, `180` |
| `suic_att_rate_male_per1M` | integer | `scale` | `printed_agg_rate` | Самоубийства и опити за самоубийство на 1000000 жители  /  м | Suicides et tentatives de suicide pour 1000000 habitants  /  h | Suicides and suicide attempts per 1,000,000 inhabitants: male | — | 3 | `54`, `56`, `73` |
| `suic_att_rate_female_per1M` | integer | `scale` | `printed_agg_rate` | Самоубийства и опити за самоубийство на 1000000 жители  /  ж | Suicides et tentatives de suicide pour 1000000 habitants  /  f | Suicides and suicide attempts per 1,000,000 inhabitants: female | — | 3 | `18`, `19`, `20` |
| `suic_att_rate_total_per1M` | integer | `scale` | `printed_agg_rate` | Самоубийства и опити за самоубийство на 1000000 жители  /  общо | Suicides et tentatives de suicide pour 1000000 habitants  /  total | Suicides and suicide attempts per 1,000,000 inhabitants: total | — | 1 | `37`, `38`, `47` |
| `flag_attempts_reporting_shift_1926` | integer | `nominal` | `structural_key` | — | — | Flag for 1926 shift in suicide attempts reporting | — | 0 | `0`, `1` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source | — | 30 | `First digit of suic_att_rate...`, `suic_att_rate_total_per1M bl...`, `Sex breakdown unavailable (m...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `SG_1942_p817_pdf839` |

### 10. `datasets/01_national_time_series/tables/demography_06_divorces_orthodox_1926_1941.csv` (`16` rows × `9` columns)
- **Standalone Codebook:** [`demography_06_divorces_orthodox_1926_1941_codebook.md`](codebooks/01_national_time_series/demography_06_divorces_orthodox_1926_1941_codebook.md) | **BG Title:** В. Бракоразводи — 1. Бракоразводи по години | **FR Title:** Divorces — 1. Divorces par années

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | 1926–1941 | 1926–1941 | Year (unpivoted from 1926–1941 columns) | — | 0 | `1926`, `1927`, `1928` |
| `divorces_urban` | integer | `scale` | `printed_primary` | Въ градоветѣ | Dans les villes | Divorces in towns/cities (number) | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 0 | `561`, `516`, `524` |
| `divorces_rural` | integer | `scale` | `printed_primary` | Въ селата | Dans les villages | Divorces in villages (number) | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 0 | `851`, `823`, `763` |
| `divorces_total` | integer | `scale` | `printed_agg_rate` | Общо | Ensemble | Total divorces (number) | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 0 | `1412`, `1339`, `1287` |
| `divorces_urban_per1000mar` | numeric | `scale` | `printed_agg_rate` | На 1000 женитби  /  Въ градоветѣ | Pour 1000 nouveaux mariages  /  Dans les villes | Divorces in towns/cities per 1,000 marriages (FR: new marriages) | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 0 | `70.4`, `69.5`, `65.6` |
| `divorces_rural_per1000mar` | numeric | `scale` | `printed_agg_rate` | На 1000 женитби  /  Въ селата | Pour 1000 nouveaux mariages  /  Dans les villages | Divorces in villages per 1,000 marriages (FR: new marriages) | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 0 | `22.8`, `23.1`, `19.7` |
| `divorces_total_per1000mar` | numeric | `scale` | `printed_agg_rate` | На 1000 женитби  /  Общо | Pour 1000 nouveaux mariages  /  Ensemble | Total divorces per 1,000 marriages (FR: new marriages) | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 0 | `31.1`, `27.5`, `29.1` |
| `scope_note` | string | `nominal` | `structural_key` | (Само за населението отъ източно-православно вѣроисповѣдание) | (Seulement pour la population de religion gréco-orthodoxe) | Printed religious scope restriction note | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 0 | `Eastern Orthodox population ...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `SG_1942_p106_pdf128` |

### 11. `datasets/01_national_time_series/tables/demography_07_external_migration_1931_1941.csv` (`456` rows × `11` columns)
- **Standalone Codebook:** [`demography_07_external_migration_1931_1941_codebook.md`](codebooks/01_national_time_series/demography_07_external_migration_1931_1941_codebook.md) | **BG Title:** Е. Външни преселвания — 1. Емигранти и имигранти презъ 1941 година по месеци, материци и държави | **FR Title:** Migrations extérieures — 1. Emigrants et immigrants en 1941 par mois et pays, suivant les continents

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `flow_type` | string | `nominal` | `structural_key` | Емигранти; (Имигранти) | Emigrants; (Immigrants) | Migration flow section: emigrants or immigrants | — | 0 | `emigrants`, `immigrants` |
| `period_type` | string | `nominal` | `structural_key` | — | — | Curator indicator for period granularity (monthly_1941, annual, five_year_avg) | — | 0 | `monthly_1941`, `annual`, `five_year_avg` |
| `period` | string | `nominal` | `structural_key` | Месеци / Години / Срѣдно 1936–1940 | Mois / Années / Moyenne 1936–1940 | Month, year, or 1936–1940 average period | — | 0 | `1941-01`, `1941-02`, `1941-03` |
| `destination_origin` | string | `nominal` | `structural_key` | — | — | Standardized destination or origin country/continent code | — | 0 | `germany`, `greece`, `european_turkey` |
| `destination_origin_bg` | string | `nominal` | `structural_key` | Германия; Гърция; Европейска Турция; ... | Allemagne; Grèce; Turquie d'Europe; ... | Printed Bulgarian country or continent column header | — | 0 | `Германия`, `Гърция`, `Европейска Турция` |
| `destination_origin_en` | string | `nominal` | `structural_key` | — | — | English translation of printed country or continent header | — | 0 | `Germany`, `Greece`, `European Turkey` |
| `male` | integer | `scale` | `printed_primary` | м | h | Migrants: male | — | 0 | `304`, `0`, `121` |
| `female` | integer | `scale` | `printed_primary` | ж | f | Migrants: female | — | 0 | `4`, `0`, `101` |
| `total` | integer | `scale` | `curator_derived` | Всичко об (брой) | Total t (nm.) | Migrants: total [D1: Rule 2 hybrid sum: male + female on 418 individual country/region rows (SG 1942 p. 136 prints м and ж only per destination/origin); directly printed 1:1 on 38 Всичко/Total rows] | — | 0 | `308`, `0`, `222` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `1942_G34_p136` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on territorial/country scope changes | — | 304 | `1940-1941 include Austria an...`, `1940-1941 Slovakia only; ear...`, `Up to March 1941 Yugoslavia;...` |

### 12. `datasets/01_national_time_series/tables/economy_01_wages_1895_1941.csv` (`47` rows × `10` columns)
- **Standalone Codebook:** [`economy_01_wages_1895_1941_codebook.md`](codebooks/01_national_time_series/economy_01_wages_1895_1941_codebook.md) | **BG Title:** 2. Надници на обикновенъ работникъ и на зидарь | **FR Title:** Salaire d'un ouvrier manoeuvre et d'un maçon

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1895`, `1896`, `1897` |
| `wage_ordinary_worker_leva` | numeric | `scale` | `printed_primary` | Обикновенъ работникъ  /  лева | Ouvrier manoeuvre  /  leva | Daily wage of an ordinary worker / unskilled laborer (leva) | — | 0 | `1.78`, `1.7`, `1.73` |
| `wage_mason_leva` | numeric | `scale` | `printed_primary` | Зидарь  /  лева | Maçon  /  leva | Daily wage of a mason (leva) | — | 0 | `2.91`, `2.81`, `2.68` |
| `wage_ordinary_worker_idx1929_printed` | numeric | `scale` | `printed_agg_rate` | Обикновенъ работникъ  /  индекси 1929=100 | Ouvrier manoeuvre  /  indices 1929=100 | Wage index of an ordinary worker / unskilled laborer (1929 = 100, printed) | — | 0 | `2.9`, `2.8`, `2.4` |
| `wage_mason_idx1929_printed` | numeric | `scale` | `printed_agg_rate` | Зидарь  /  индекси 1929=100 | Maçon  /  indices 1929=100 | Wage index of a mason (1929 = 100, printed) | — | 0 | `2.6`, `2.5`, `2.4` |
| `wage_ordinary_worker_idx1929_calc` | numeric | `scale` | `curator_derived` | — | — | Curator-recalculated wage index of an ordinary worker (1929 = 100) [D3: 100 * wage_ordinary_worker_leva / wage_ordinary_worker_leva[1929] (recalculated counterpart verifying printed index)] | — | 0 | `2.9`, `2.8`, `2.4` |
| `skill_premium_mason_to_worker` | numeric | `scale` | `curator_derived` | — | — | Curator-computed ratio of mason daily wage to ordinary worker daily wage [D2: wage_mason_leva / wage_ordinary_worker_leva] | — | 0 | `1.635`, `1.653`, `1.624` |
| `flag_currency_regime` | integer | `nominal` | `structural_key` | — | — | Flag for currency regime period | — | 0 | `1`, `2`, `3` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source print typo | — | 46 | `Original 1942 print typo: wa...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `SG_1942_p427_pdf449` |

### 13. `datasets/01_national_time_series/tables/economy_02_cost_of_living_1929_1941.csv` (`13` rows × `21` columns)
- **Standalone Codebook:** [`economy_02_cost_of_living_1929_1941_codebook.md`](codebooks/01_national_time_series/economy_02_cost_of_living_1929_1941_codebook.md) | **BG Title:** 4. Индексъ за издръжката на живота по години | **FR Title:** Indice du coût de la vie par années

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1929`, `1930`, `1931` |
| `col_food_1908_12` | integer | `scale` | `printed_agg_rate` | 1908–1912 = 100  /  Храна | 1908–1912 = 100  /  Vivres | Cost-of-living index, food (1908–1912 = 100) | — | 0 | `3367`, `2745`, `2153` |
| `col_heat_light_1908_12` | integer | `scale` | `printed_agg_rate` | 1908–1912 = 100  /  Отопление и освѣтление | 1908–1912 = 100  /  Chauffage et éclairage | Cost-of-living index, heating and lighting (1908–1912 = 100) | — | 0 | `2962`, `2627`, `2418` |
| `col_cloth_1908_12` | integer | `scale` | `printed_agg_rate` | 1908–1912 = 100  /  Облѣкло | 1908–1912 = 100  /  Habillement | Cost-of-living index, clothing (1908–1912 = 100) | — | 0 | `3420`, `3286`, `3030` |
| `col_rent_1908_12` | integer | `scale` | `printed_agg_rate` | 1908–1912 = 100  /  Наемъ | 1908–1912 = 100  /  Loyer | Cost-of-living index, rent (1908–1912 = 100) | — | 0 | `3132`, `3140`, `2881` |
| `col_misc_1908_12` | integer | `scale` | `printed_agg_rate` | 1908–1912 = 100  /  Разни | 1908–1912 = 100  /  Divers | Cost-of-living index, miscellaneous (1908–1912 = 100) | — | 0 | `3049`, `2927`, `2925` |
| `col_total_1908_12` | integer | `scale` | `printed_agg_rate` | 1908–1912 = 100  /  Общо | 1908–1912 = 100  /  Total | Cost-of-living index, total (1908–1912 = 100) | — | 0 | `3281`, `3001`, `2621` |
| `col_food_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100  /  Храна | 1914 = 100  /  Vivres | Cost-of-living index, food (1914 = 100) | — | 0 | `2992`, `2439`, `1913` |
| `col_heat_light_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100  /  Отопление и освѣтление | 1914 = 100  /  Chauffage et éclairage | Cost-of-living index, heating and lighting (1914 = 100) | — | 0 | `2570`, `2280`, `2098` |
| `col_cloth_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100  /  Облѣкло | 1914 = 100  /  Habillement | Cost-of-living index, clothing (1914 = 100) | — | 0 | `3213`, `3087`, `2846` |
| `col_rent_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100  /  Наемъ | 1914 = 100  /  Loyer | Cost-of-living index, rent (1914 = 100) | — | 0 | `2789`, `2797`, `2566` |
| `col_misc_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100  /  Разни | 1914 = 100  /  Divers | Cost-of-living index, miscellaneous (1914 = 100) | — | 0 | `2376`, `2281`, `2280` |
| `col_total_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100  /  Общо | 1914 = 100  /  Total | Cost-of-living index, total (1914 = 100) | — | 0 | `2941`, `2690`, `2349` |
| `col_food_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Храна | 1929 = 100  /  Vivres | Cost-of-living index, food (1929 = 100) | — | 0 | `100.0`, `81.5`, `64.0` |
| `col_heat_light_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Отопление и освѣтление | 1929 = 100  /  Chauffage et éclairage | Cost-of-living index, heating and lighting (1929 = 100) | — | 0 | `100.0`, `88.7`, `81.6` |
| `col_cloth_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Облѣкло | 1929 = 100  /  Habillement | Cost-of-living index, clothing (1929 = 100) | — | 0 | `100.0`, `96.1`, `88.6` |
| `col_rent_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Наемъ | 1929 = 100  /  Loyer | Cost-of-living index, rent (1929 = 100) | — | 0 | `100.0`, `100.3`, `92.0` |
| `col_misc_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Разни | 1929 = 100  /  Divers | Cost-of-living index, miscellaneous (1929 = 100) | — | 0 | `100.0`, `96.0`, `95.9` |
| `col_total_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Общо | 1929 = 100  /  Total | Cost-of-living index, total (1929 = 100) | — | 0 | `100.0`, `91.5`, `79.9` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source print discrepancy | — | 12 | `Original 1942 print discrepa...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `SG_1942_p587_pdf609` |

### 14. `datasets/01_national_time_series/tables/economy_03_crop_yields_1896_1940.csv` (`41` rows × `28` columns)
- **Standalone Codebook:** [`economy_03_crop_yields_1896_1940_codebook.md`](codebooks/01_national_time_series/economy_03_crop_yields_1896_1940_codebook.md) | **BG Title:** 4. Добивъ отъ хектаръ по култури и години | **FR Title:** Rendement d'un hectare, par cultures et par années

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `ag_year` | string | `nominal` | `structural_key` | Земедѣлски години | Années agricoles | Agricultural year (e.g. 1896/97) | — | 0 | `1896/97`, `1897/98`, `1898/99` |
| `year` | integer | `scale` | `structural_key` | — | — | Harvest calendar year extracted from agricultural year | — | 0 | `1897`, `1898`, `1899` |
| `wheat_winter_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  пшеница  /  зимна  /  килограми | Céréales (grain)  /  froment  /  d'hiver | Yield per hectare, winter wheat (kg/ha) | — | 7 | `1217`, `1267`, `986` |
| `wheat_spring_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  пшеница  /  пролѣтна  /  килограми | Céréales (grain)  /  froment  /  de printemps | Yield per hectare, spring wheat (kg/ha) | — | 7 | `972`, `1086`, `713` |
| `wheat_combined_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно) / пшеница (обща колона, 1896/97–1898/99 и 1936/37–1939/40) / килограми на хектаръ | Céréales (grains) / froment (colonne unique, 1896/97–1898/99 et 1936/37–1939/40) / kilogrammes par hectare | Yield per hectare, wheat combined across winter and spring columns in 1896/97–1898/99 (kg/ha) | — | 34 | `896`, `1182`, `713` |
| `rye_winter_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  ръжь  /  зимна  /  килограми | Céréales (grain)  /  seigle  /  d'hiver | Yield per hectare, winter rye (kg/ha) | — | 7 | `1186`, `1155`, `1052` |
| `rye_spring_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  ръжь  /  пролѣтна  /  килограми | Céréales (grain)  /  seigle  /  de printemps | Yield per hectare, spring rye (kg/ha) | — | 7 | `885`, `859`, `798` |
| `rye_combined_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно) / ръжь (обща колона, 1896/97–1898/99 и 1936/37–1939/40) / килограми на хектаръ | Céréales (grains) / seigle (colonne unique, 1896/97–1898/99 et 1936/37–1939/40) / kilogrammes par hectare | Yield per hectare, rye combined across winter and spring columns in 1896/97–1898/99 (kg/ha) | — | 34 | `960`, `984`, `799` |
| `maslin_winter_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  смѣсь  /  зимна  /  килограми | Céréales (grain)  /  méteil  /  d'hiver | Yield per hectare, winter maslin (kg/ha) | — | 7 | `1341`, `1308`, `1106` |
| `maslin_spring_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  смѣсь  /  пролѣтна  /  килограми | Céréales (grain)  /  méteil  /  de printemps | Yield per hectare, spring maslin (kg/ha) | — | 7 | `1303`, `1010`, `763` |
| `maslin_combined_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно) / смѣсь (обща колона, 1896/97–1898/99 и 1936/37–1939/40) / килограми на хектаръ | Céréales (grains) / méteil (colonne unique, 1896/97–1898/99 et 1936/37–1939/40) / kilogrammes par hectare | Yield per hectare, maslin combined across winter and spring columns in 1896/97–1898/99 (kg/ha) | — | 34 | `964`, `1260`, `1131` |
| `barley_winter_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  ечемикъ  /  зименъ  /  килограми | Céréales (grain)  /  orge  /  d'hiver | Yield per hectare, winter barley (kg/ha) | — | 7 | `1324`, `1374`, `1195` |
| `barley_spring_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  ечемикъ  /  пролѣтенъ  /  килограми | Céréales (grain)  /  orge  /  de printemps | Yield per hectare, spring barley (kg/ha) | — | 7 | `1071`, `981`, `875` |
| `barley_combined_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно) / ечемикъ (обща колона, 1896/97–1898/99 и 1936/37–1939/40) / килограми на хектаръ | Céréales (grains) / orge (colonne unique, 1896/97–1898/99 et 1936/37–1939/40) / kilogrammes par hectare | Yield per hectare, barley combined across winter and spring columns in 1896/97–1898/99 (kg/ha) | — | 34 | `1313`, `1316`, `677` |
| `oats_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  овесъ  /  килограми | Céréales (grain)  /  avoine | Yield per hectare, oats (kg/ha) | — | 0 | `898`, `1105`, `613` |
| `millet_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  просо  /  килограми | Céréales (grain)  /  millet | Yield per hectare, millet (kg/ha) | — | 0 | `1684`, `1343`, `662` |
| `maize_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  царевица  /  килограми | Céréales (grain)  /  maïs | Yield per hectare, maize (kg/ha) | — | 0 | `1991`, `1939`, `1163` |
| `rice_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  1) оризъ  /  килограми | Céréales (grain)  /  riz | Yield per hectare, rice (kg/ha) | — | 0 | `959`, `1058`, `1392` |
| `tobacco_kgha` | integer | `scale` | `printed_agg_rate` | Индустриални растения  /  тютюнъ  /  килограми | tabac | Yield per hectare, tobacco (kg/ha) | — | 0 | `737`, `987`, `775` |
| `sugar_beet_kgha` | integer | `scale` | `printed_agg_rate` | Индустриални растения  /  захарно цвекло  /  килограми | betteraves à sucre | Yield per hectare, sugar beet (kg/ha) | — | 1 | `12784`, `18777`, `12379` |
| `sunflower_kgha` | integer | `scale` | `printed_agg_rate` | Индустриални растения  /  слънчогледъ  /  килограми | tournesol | Yield per hectare, sunflower (kg/ha) | — | 20 | `644`, `635`, `720` |
| `rapeseed_kgha` | integer | `scale` | `printed_agg_rate` | Индустриални растения  /  рѣпица  /  килограми | colza | Yield per hectare, rapeseed (kg/ha) | — | 0 | `544`, `248`, `413` |
| `cotton_seed_kgha` | integer | `scale` | `printed_agg_rate` | Индустриални растения  /  памукъ, засѣтъ отдѣлно  /  семе  /  килограми | coton ensemencé séparément  /  graines | Yield per hectare, cotton sown separately: seed (kg/ha) | — | 26 | `442`, `368`, `338` |
| `cotton_fiber_kgha` | integer | `scale` | `printed_agg_rate` | Индустриални растения  /  памукъ, засѣтъ отдѣлно  /  влакна  /  килограми | coton ensemencé séparément  /  filasses | Yield per hectare, cotton sown separately: fiber (kg/ha) | — | 0 | `107`, `171`, `238` |
| `wheat_primary_kgha` | integer | `scale` | `curator_derived` | — | — | Curator-derived primary wheat yield per hectare coalescing combined (1896–1899) and winter wheat series (kg/ha) [D4: wheat_combined_kgha for 1896/97-1898/99 and 1936/37-1939/40 where NSI printed a single combined column; wheat_winter_kgha for 1902/03-1935/36 where NSI split winter/spring wheat] | — | 0 | `896`, `1182`, `713` |
| `flag_rice_paddy_from_1935` | integer | `nominal` | `structural_key` | — | — | Flag for 1935+ rice measurement shift from clean rice to paddy (per footnote 1) | — | 0 | `0`, `1` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on footnote 1 | — | 40 | `Footnote 1: Rice yield measu...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `SG_1942_p264_pdf286` |

### 15. `datasets/01_national_time_series/tables/economy_04_consumption_1911_1940.csv` (`25` rows × `47` columns)
- **Standalone Codebook:** [`economy_04_consumption_1911_1940_codebook.md`](codebooks/01_national_time_series/economy_04_consumption_1911_1940_codebook.md) | **BG Title:** 4. Производство и консумация на нѣкои стоки | **FR Title:** Production et consommation de certaines marchandises

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1911`, `1917`, `1918` |
| `salt_t_prod` | integer | `scale` | `printed_primary` | Каменна и морска соль  /  Производство  /  тона | Sel gemme et sel marin  /  Production  /  tonnes | Rock and sea salt: production (tonnes) | — | 0 | `16104`, `2599`, `5366` |
| `salt_t_imp` | integer | `scale` | `printed_primary` | Каменна и морска соль  /  Вносъ  /  тона | Sel gemme et sel marin  /  Importation  /  tonnes | Rock and sea salt: imports (tonnes) | — | 0 | `35720`, `76348`, `87313` |
| `salt_t_exp` | integer | `scale` | `printed_primary` | Каменна и морска соль  /  Износъ  /  тона | Sel gemme et sel marin  /  Exportation  /  tonnes | Rock and sea salt: exports (tonnes) | — | 0 | `12`, `0`, `1` |
| `salt_t_cons` | integer | `scale` | `printed_agg_rate` | Каменна и морска соль  /  Остатъкъ за консумация  /  тона | Sel gemme et sel marin  /  Reste pour consommation  /  tonnes | Rock and sea salt: remainder for consumption (tonnes) | — | 0 | `51812`, `78947`, `92679` |
| `tobacco_mfg_t_prod` | integer | `scale` | `printed_primary` | Тютюнъ (фабрикуванъ)  /  Производство  /  тона | Tabac (fabriqué)  /  Production  /  tonnes | Tobacco (manufactured): production (tonnes) | — | 0 | `2692`, `2401`, `2142` |
| `tobacco_mfg_t_imp` | integer | `scale` | `printed_primary` | Тютюнъ (фабрикуванъ)  /  Вносъ  /  тона | Tabac (fabriqué)  /  Importation  /  tonnes | Tobacco (manufactured): imports (tonnes) | — | 0 | `2`, `0`, `1` |
| `tobacco_mfg_t_exp` | integer | `scale` | `printed_primary` | Тютюнъ (фабрикуванъ)  /  Износъ  /  тона | Tabac (fabriqué)  /  Exportation  /  tonnes | Tobacco (manufactured): exports (tonnes) | — | 0 | `1`, `156`, `44` |
| `tobacco_mfg_t_cons` | integer | `scale` | `printed_agg_rate` | Тютюнъ (фабрикуванъ)  /  Остатъкъ за консумация  /  тона | Tabac (fabriqué)  /  Reste pour consommation  /  tonnes | Tobacco (manufactured): remainder for consumption (tonnes) | — | 0 | `2693`, `2245`, `2098` |
| `wine_hl_prod` | integer | `scale` | `printed_primary` | Вино  /  Производство  /  хектолитри | Vin  /  Production  /  hectolitres | Wine: production (hectoliters) | — | 0 | `551003`, `628291`, `627036` |
| `wine_hl_imp` | integer | `scale` | `printed_primary` | Вино  /  Вносъ  /  хектолитри | Vin  /  Importation  /  hectolitres | Wine: imports (hectoliters) | — | 0 | `164`, `85`, `131` |
| `wine_hl_exp` | integer | `scale` | `printed_primary` | Вино  /  Износъ  /  хектолитри | Vin  /  Exportation  /  hectolitres | Wine: exports (hectoliters) | — | 0 | `5`, `75`, `1962` |
| `wine_hl_cons` | integer | `scale` | `printed_agg_rate` | Вино  /  Остатъкъ за консумация  /  хектолитри | Vin  /  Reste pour consommation  /  hectolitres | Wine: remainder for consumption (hectoliters) | — | 0 | `551162`, `628301`, `625205` |
| `rakia_hl_prod` | integer | `scale` | `printed_primary` | Ракия (33°)  /  Производство  /  хектолитри | Eau-de-vie (33°)  /  Production  /  hectolitres | Rakia: production (hectoliters; lower panel of SG 1942 pp. 600–601) | — | 0 | `62577`, `76733`, `80146` |
| `rakia_hl_imp` | integer | `scale` | `printed_primary` | Ракия (33°)  /  Вносъ  /  хектолитри | Eau-de-vie (33°)  /  Importation  /  hectolitres | Rakia: imports (hectoliters; lower panel of SG 1942 pp. 600–601) | — | 0 | `6`, `101`, `4` |
| `rakia_hl_exp` | integer | `scale` | `printed_primary` | Ракия (33°)  /  Износъ  /  хектолитри | Eau-de-vie (33°)  /  Exportation  /  hectolitres | Rakia: exports (hectoliters; lower panel of SG 1942 pp. 600–601) | — | 0 | `0`, `181`, `3` |
| `rakia_hl_cons` | integer | `scale` | `printed_agg_rate` | Ракия (33°)  /  Остатъкъ за консумация  /  хектолитри | Eau-de-vie (33°)  /  Reste pour consommation  /  hectolitres | Rakia: remainder for consumption (hectoliters; lower panel of SG 1942 pp. 600–601) | — | 0 | `62583`, `76653`, `80150` |
| `wheat_rye_maslin_t_prod` | integer | `scale` | `printed_primary` | Пшеница, ръжь и смѣсь  /  Производство  /  тона | Froment, seigle et méteil  /  Production  /  tonnes | Wheat, rye and maslin: production (tonnes) | — | 0 | `1653499`, `876932`, `699341` |
| `wheat_rye_maslin_t_imp` | integer | `scale` | `printed_primary` | Пшеница, ръжь и смѣсь  /  Вносъ  /  тона | Froment, seigle et méteil  /  Importation  /  tonnes | Wheat, rye and maslin: imports (tonnes) | — | 0 | `334`, `1014`, `7337` |
| `wheat_rye_maslin_t_exp` | integer | `scale` | `printed_primary` | Пшеница, ръжь и смѣсь  /  Износъ  /  тона | Froment, seigle et méteil  /  Exportation  /  tonnes | Wheat, rye and maslin: exports (tonnes) | — | 0 | `377626`, `1956`, `532` |
| `wheat_rye_maslin_t_sowing_cons` | integer | `scale` | `printed_agg_rate` | Пшеница, ръжь и смѣсь  /  Остатъкъ за сѣитба и консумация  /  тона | Froment, seigle et méteil  /  Reste pour ensemencement et consommation  /  tonnes | Wheat, rye and maslin: remainder for sowing and consumption (tonnes) | — | 0 | `1276207`, `875990`, `706146` |
| `maize_t_prod` | integer | `scale` | `printed_primary` | Царевица  /  Производство  /  тона | Maïs  /  Production  /  tonnes | Maize: production (tonnes) | — | 0 | `777042`, `402187`, `195671` |
| `maize_t_imp` | integer | `scale` | `printed_primary` | Царевица  /  Вносъ  /  тона | Maïs  /  Importation  /  tonnes | Maize: imports (tonnes) | — | 0 | `770`, `1218`, `4130` |
| `maize_t_exp` | integer | `scale` | `printed_primary` | Царевица  /  Износъ  /  тона | Maïs  /  Exportation  /  tonnes | Maize: exports (tonnes) | — | 0 | `355116`, `958`, `76` |
| `maize_t_cons` | integer | `scale` | `printed_agg_rate` | Царевица  /  Остатъкъ за посѣвъ и консумация  /  тона | Maïs  /  Reste pour ensemencement et consommation  /  tonnes | Maize: remainder for sowing and consumption (tonnes) | — | 0 | `422696`, `402447`, `199725` |
| `beer_hl_prod` | integer | `scale` | `printed_primary` | Бира  /  Производство  /  хектолитри | Bière  /  Production  /  hectolitres | Beer: production (hectoliters; lower panel of SG 1942 pp. 600–601) | — | 0 | `220180`, `91381`, `12038` |
| `beer_hl_local_fact` | integer | `scale` | `printed_primary` | Бира  /  Изнесена отъ фабрикитѣ за вѫтрѣшна консумация  /  хектолитри | Bière  /  Exportée par les fabriques pour la consommation locale  /  hectolitres | Beer: shipped from factories for domestic consumption (hectoliters; lower panel of SG 1942 pp. 600–601) | — | 0 | `199857`, `83328`, `12631` |
| `beer_hl_imp` | integer | `scale` | `printed_primary` | Бира  /  Вносъ  /  хектолитри | Bière  /  Importation  /  hectolitres | Beer: imports (hectoliters; lower panel of SG 1942 pp. 600–601) | — | 0 | `608`, `464`, `350` |
| `beer_hl_cons` | integer | `scale` | `printed_agg_rate` | Бира  /  Всичко за консумация  /  хектолитри | Bière  /  Total pour consommation  /  hectolitres | Beer: total for consumption (hectoliters; lower panel of SG 1942 pp. 600–601) | — | 0 | `200465`, `83792`, `12981` |
| `spirit_hl_prod` | integer | `scale` | `printed_primary` | Спиртъ  /  Производство  /  хектолитри | Alcool  /  Production  /  hectolitres | Spirit/alcohol: production (hectoliters; lower panel of SG 1942 pp. 600–601) | — | 0 | `44891`, `10495`, `5900` |
| `spirit_hl_local_fact` | integer | `scale` | `printed_primary` | Спиртъ  /  Изнесенъ отъ фабрикитѣ за вѫтрѣшна консумация  /  чистъ-рафине  /  хектолитри | Alcool  /  Exporté par les fabriques pour la consommation locale  /  pur-raffiné  /  hectolitres | Spirit/alcohol: shipped from factories for domestic consumption (hectoliters; lower panel of SG 1942 pp. 600–601) | Footnote 1) on SG 1942 p. 600: „Включително и изнесения спиртъ за произвеждане на оцетъ отъ една фабрика — Y compris l'alcool exporté par une fabrique en vue de la production de vinaigre.“  /  Selects the first printed subcolumn (чистъ-рафине / pur-raffiné). SG 1942 p. 600 fn. 1: includes alcohol sent out by one factory for vinegar production. | 0 | `41033`, `2180`, `4459` |
| `spirit_hl_imp` | integer | `scale` | `printed_primary` | Спиртъ  /  Вносъ на чистъ спиртъ  /  хектолитри | Alcool  /  Importation d'alcool raffiné  /  hectolitres | Spirit/alcohol: imports (hectoliters; lower panel of SG 1942 pp. 600–601) | — | 0 | `1825`, `380`, `167` |
| `spirit_hl_cons` | integer | `scale` | `printed_agg_rate` | Спиртъ  /  Всичко за консумация на чистъ спиртъ  /  хектолитри | Alcool  /  Total pour consommation d'alcool raffiné  /  hectolitres | Spirit/alcohol: total for consumption (hectoliters; lower panel of SG 1942 pp. 600–601) | — | 0 | `42858`, `2560`, `4626` |
| `sugar_t_prod` | integer | `scale` | `printed_primary` | Захаръ  /  Производство  /  тона | Sucre  /  Production  /  tonnes | Sugar: production (tonnes) | — | 0 | `5404`, `13795`, `3260` |
| `sugar_t_factory_domestic_shipments` | integer | `scale` | `printed_primary` | Захаръ  /  Изнесено отъ фабрикитѣ за вѫтрешна консумация  /  тона | Sucre  /  Exporté par les fabriques pour la consommation locale  /  tonnes | Sugar: shipped out from factories for domestic consumption (tonnes) | — | 0 | `5326`, `10219`, `9568` |
| `sugar_t_imp` | integer | `scale` | `printed_primary` | Захаръ  /  Вносъ  /  тона | Sucre  /  Importation  /  tonnes | Sugar: imports (tonnes) | — | 0 | `13942`, `1674`, `6869` |
| `sugar_t_cons` | integer | `scale` | `printed_agg_rate` | Захаръ  /  Всичко за консумация  /  тона | Sucre  /  Tout pour consommation  /  tonnes | Sugar: total for consumption (tonnes) | — | 0 | `19268`, `11893`, `16437` |
| `pop_mid_total` | integer | `scale` | `curator_derived` | — (lower panel or joined mid-year population) | — (lower panel or joined mid-year population) | Mid-year total population (used as per-capita denominator) [D4: Joined mid-year total population denominator from demography_01_population_1881_1942.csv] | — | 0 | `4368900`, `5051300`, `5100500` |
| `salt_kg_pc` | numeric | `scale` | `curator_derived` | Каменна и морска соль  /  Остатъкъ за консумация (изчислено на глава чрезъ pop_mid_total; нѣма отпечатана колона „на глава“ въ СГ 1942, стр. 600–601) | Sel gemme et sel marin  /  Reste pour consommation (calculé par habitant via pop_mid_total; aucune colonne imprimée «par habitant» dans SG 1942, pp. 600–601) | Rock and sea salt: remainder for consumption per capita (kg, derived) [D2: salt_cons_tons * 1000 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)] | — | 0 | `11.86`, `15.63`, `18.17` |
| `tobacco_mfg_kg_pc` | numeric | `scale` | `curator_derived` | — | — | Manufactured tobacco: consumption per capita (kg, derived) [D2: tobacco_mfg_cons_tons * 1000 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)] | — | 0 | `0.616`, `0.444`, `0.411` |
| `sugar_kg_pc` | numeric | `scale` | `curator_derived` | Захаръ  /  Всичко за консумация (изчислено на глава чрезъ pop_mid_total; нѣма отпечатана колона „на глава“ въ СГ 1942, стр. 600–601) | Sucre  /  Tout pour consommation (calculé par habitant via pop_mid_total; aucune colonne imprimée «par habitant» dans SG 1942, pp. 600–601) | Sugar: total for consumption per capita (kg, derived) [D2: sugar_cons_tons * 1000 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)] | — | 0 | `4.41`, `2.35`, `3.22` |
| `wine_L_pc` | numeric | `scale` | `curator_derived` | Вино  /  Остатъкъ за консумация (изчислено на глава чрезъ pop_mid_total; нѣма отпечатана колона „на глава“ въ СГ 1942, стр. 600–601) | Vin  /  Reste pour consommation (calculé par habitant via pop_mid_total; aucune colonne imprimée «par habitant» dans SG 1942, pp. 600–601) | Wine: remainder for consumption per capita (liters, derived) [D2: wine_cons_hl * 100 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)] | — | 0 | `12.62`, `12.44`, `12.26` |
| `rakia_L_pc` | numeric | `scale` | `curator_derived` | Ракия (33°)  /  Остатъкъ за консумация (изчислено на глава чрезъ pop_mid_total; нѣма отпечатана колона „на глава“ въ СГ 1942, стр. 600–601) | Eau-de-vie (33°)  /  Reste pour consommation (calculé par habitant via pop_mid_total; aucune colonne imprimée «par habitant» dans SG 1942, pp. 600–601) | Rakia (33 deg): remainder for consumption per capita (liters, derived) [D2: rakia_cons_hl * 100 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)] | — | 0 | `1.43`, `1.52`, `1.57` |
| `beer_L_pc` | numeric | `scale` | `curator_derived` | Бира  /  Всичко за консумация (изчислено на глава чрезъ pop_mid_total; нѣма отпечатана колона „на глава“ въ СГ 1942, стр. 600–601) | Bière  /  Total pour consommation (calculé par habitant via pop_mid_total; aucune colonne imprimée «par habitant» dans SG 1942, pp. 600–601) | Beer: total for consumption per capita (liters, derived) [D2: beer_cons_hl * 100 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)] | — | 0 | `4.59`, `1.66`, `0.25` |
| `wheat_rye_maslin_kg_pc` | numeric | `scale` | `curator_derived` | — | — | Wheat, rye and maslin: remainder for sowing and consumption per capita (kg, derived) [D2: wheat_rye_maslin_cons_tons * 1000 / pop_mid_total (numerator is Остатъкъ за посѣвъ и консумация — includes sowing; not printed per capita in SG 1942 pp. 600-601)] | — | 0 | `292.1`, `173.4`, `138.4` |
| `maize_kg_pc` | numeric | `scale` | `curator_derived` | Царевица  /  Остатъкъ за посѣвъ и консумация (изчислено на глава чрезъ pop_mid_total; нѣма отпечатана колона „на глава“ въ СГ 1942, стр. 600–601) | Maïs  /  Reste pour ensemencement et consommation (calculé par habitant via pop_mid_total; aucune colonne imprimée «par habitant» dans SG 1942, pp. 600–601) | Maize: remainder for sowing and consumption per capita (kg, derived) [D2: maize_cons_tons * 1000 / pop_mid_total (numerator is Остатъкъ за посѣвъ и консумация — includes sowing; not printed per capita in SG 1942 pp. 600-601)] | — | 0 | `96.8`, `79.7`, `39.2` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `SG_1942_p600-601_pdf622-623` |

### 16. `datasets/01_national_time_series/tables/economy_05_state_budget_1914_1941.csv` (`112` rows × `9` columns)
- **Standalone Codebook:** [`economy_05_state_budget_1914_1941_codebook.md`](codebooks/01_national_time_series/economy_05_state_budget_1914_1941_codebook.md) | **BG Title:** 3. Разходи на държавата по сключени бюджети (редовни и извънредни) и министерства | **FR Title:** Dépenses de l'Etat par exercices budgets clôturés (ordinaires et extraordinaires) et par ministères

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | 1914; 1936; 1937; 1938; 1939; 1940; 1941 | 1914; 1936; 1937; 1938; 1939; 1940; 1941 | Budget year (unpivoted from 1914, 1936–1941 columns) | — | 0 | `1914`, `1936`, `1937` |
| `budget_section` | string | `nominal` | `structural_key` | — | — | Budget section classification (regular ministry, regular subtotal, extraordinary) | — | 0 | `regular_ministry`, `subtotal_regular`, `extraordinary` |
| `ministry_code` | string | `nominal` | `structural_key` | — | — | Standardized ministry identifier | — | 0 | `supreme_gov`, `public_debt`, `audit_office` |
| `ministry_bg` | string | `nominal` | `structural_key` | Министерства | Ministères | Printed Bulgarian ministry or budget item name | — | 0 | `Върховно правителство`, `Дирекция на държавните дълго...`, `Върховна и областни сметни п...` |
| `ministry_en` | string | `nominal` | `structural_key` | — | — | English translation of ministry name | — | 0 | `Supreme government`, `Public Debt Directorate`, `Audit Office` |
| `paid_1000_lv` | integer | `scale` | `printed_primary` | платени суми  /  хиляди лева | sommes payées  /  milliers de leva | Sums paid (1,000 leva) | — | 0 | `4567`, `57370`, `355` |
| `pct_of_regular` | numeric | `scale` | `curator_derived` | — | — | Curator-computed percentage share of regular budget expenditure [D2: 100 * expenditure_1000_leva / regular_budget_total_1000_leva] | — | 0 | `2.22`, `27.85`, `0.17` |
| `flag_currency_regime` | integer | `nominal` | `structural_key` | — | — | Flag for currency regime period | — | 0 | `1`, `3` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `1942_G34_p664-665` |

### 17. `datasets/01_national_time_series/tables/economy_06_foreign_trade_1891_1941.csv` (`51` rows × `13` columns)
- **Standalone Codebook:** [`economy_06_foreign_trade_1891_1941_codebook.md`](codebooks/01_national_time_series/economy_06_foreign_trade_1891_1941_codebook.md) | **BG Title:** 1. Външната търговия на България по години | **FR Title:** Commerce extérieur de la Bulgarie par années

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1891`, `1892`, `1893` |
| `imports_tonnes` | integer | `scale` | `printed_primary` | Вносъ  /  Количество  /  тона | Importations  /  Quantité  /  tonnes | Imports: quantity (tonnes) | — | 0 | `179547`, `173622`, `218449` |
| `imports_1000_lv` | integer | `scale` | `printed_primary` | Вносъ  /  Стойность  /  1000 лв. | Importations  /  Valeur  /  1000 lv. | Imports: value (1,000 leva) | — | 0 | `81348`, `77303`, `90868` |
| `imports_1000_chf` | integer | `scale` | `printed_primary` | Вносъ  /  Стойность  /  1000 шв. фр. | Importations  /  Valeur  /  1000 francs suisses | Imports: value (1,000 Swiss francs) | — | 0 | `81348`, `77303`, `90868` |
| `exports_tonnes` | integer | `scale` | `printed_primary` | Износъ  /  Количество  /  тона | Exportations  /  Quantité  /  tonnes | Exports: quantity (tonnes) | — | 0 | `515534`, `545303`, `809724` |
| `exports_1000_lv` | integer | `scale` | `printed_primary` | Износъ  /  Стойность  /  1000 лв. | Exportations  /  Valeur  /  1000 vl. | Exports: value (1,000 leva) | — | 0 | `71065`, `74640`, `91464` |
| `exports_1000_chf` | integer | `scale` | `printed_primary` | Износъ  /  Стойность  /  1000 шв. фр. | Exportations  /  Valeur  /  1000 francs suisses | Exports: value (1,000 Swiss francs) | — | 0 | `71065`, `74640`, `91464` |
| `total_trade_1000_lv` | integer | `scale` | `printed_agg_rate` | Общо  /  Стойность  /  1000 лв. | Total  /  Valeur  /  1000 lv. | Total trade value (1,000 leva) | — | 0 | `152413`, `151943`, `182332` |
| `trade_balance_1000_lv` | integer | `scale` | `curator_derived` | Превесъ  /  1000 лв. | Balance du commerce  /  1000 lv. | Trade balance (1,000 leva) [D2: Revenue/exports minus expenditure/imports] | — | 0 | `-10283`, `-2663`, `596` |
| `exports_per_100_imports` | numeric | `scale` | `printed_agg_rate` | Износъ на 100 лв. вносъ | Exportations pour 100 leva d'importations | Exports per 100 leva of imports | — | 0 | `87.4`, `96.6`, `100.7` |
| `flag_currency_regime` | integer | `nominal` | `structural_key` | — | — | Flag for currency regime period | — | 0 | `1`, `2`, `3` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `1942_G34_p513` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on currency regime and print quirks | — | 29 | `Pre-1913 gold lev parity (1 ...`, `Pre-1913 gold lev; ORIGINAL_...` |

### 18. `datasets/01_national_time_series/tables/economy_06b_foreign_trade_partners_1937_1941.csv` (`70` rows × `9` columns)
- **Standalone Codebook:** [`economy_06b_foreign_trade_partners_1937_1941_codebook.md`](codebooks/01_national_time_series/economy_06b_foreign_trade_partners_1937_1941_codebook.md) | **BG Title:** 2. Вносъ и износъ по държави | **FR Title:** Importations et exportations par pays

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | 1937; 1938; 1939; 1940; 1941 | 1937; 1938; 1939; 1940; 1941 | Year (unpivoted from 1937–1941 columns) | — | 0 | `1937`, `1938`, `1939` |
| `partner_code` | string | `nominal` | `structural_key` | — | — | Standardized trading partner country code | — | 0 | `DEU_AUT`, `CSK_BM`, `ITA` |
| `partner_bg` | string | `nominal` | `structural_key` | Държави | Pays | Printed Bulgarian trading partner country name | — | 0 | `Германия вкл. Австрия`, `Бохемия и Моравия / Чехослов...`, `Италия` |
| `partner_en` | string | `nominal` | `structural_key` | — | — | English translation of trading partner country name | — | 0 | `Germany incl. Austria`, `Bohemia-Moravia (Czechoslova...`, `Italy` |
| `imports_1000_lv` | integer | `scale` | `printed_primary` | Вносъ  /  хиляди лева | Importations  /  milliers de leva | Imports value (1,000 leva) | — | 0 | `2901227`, `249354`, `246875` |
| `imports_pct` | numeric | `scale` | `printed_agg_rate` | Вносъ  /  % отъ стойностьта | Importations  /  % de la valeur | Imports share (% of total value) | — | 0 | `58.2`, `5.0`, `4.7` |
| `exports_1000_lv` | integer | `scale` | `printed_primary` | Износъ  /  хиляди лева | Exportations  /  milliers de leva | Exports value (1,000 leva) | — | 0 | `2364681`, `278968`, `210785` |
| `exports_pct` | numeric | `scale` | `printed_agg_rate` | Износъ  /  % отъ стойностьта | Exportations  /  % de la valeur | Exports share (% of total value) | — | 0 | `47.1`, `5.6`, `4.2` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | 0 | `1942_G34_p514-515` |

### 19. `datasets/01_national_time_series/tables/economy_07_cooperatives_1938_1941.csv` (`28` rows × `9` columns)
- **Standalone Codebook:** [`economy_07_cooperatives_1938_1941_codebook.md`](codebooks/01_national_time_series/economy_07_cooperatives_1938_1941_codebook.md) | **BG Title:** 1. Действували сдружения и брой на членоветѣ имъ по групи и видове | **FR Title:** 1. Sociétés coopératives en activité et nombre de leurs membres par groupes et par espèces

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | 1938 / 1939 / 1940 / 1941* | 1938 / 1939 / 1940 / 1941* | Year (printed as column headers in source table) | — | 0 | `1938`, `1939`, `1940` |
| `group_code` | string | `nominal` | `structural_key` | — | — | Curator short identifier for cooperative group | — | 0 | `production`, `commerce`, `credit` |
| `group_bg` | string | `nominal` | `structural_key` | Групи и видове сдружения | Groupes et espèces de coopératives | Groups and types of cooperatives (Bulgarian) | — | 0 | `В областта на производството`, `В областта на търговията`, `В областта на кредита (земед...` |
| `group_en` | string | `nominal` | `structural_key` | Групи и видове сдружения | Groupes et espèces de coopératives | Groups and types of cooperatives (English) | — | 0 | `Production cooperatives`, `Commerce / Consumer cooperat...`, `Credit cooperatives (agricul...` |
| `cooperatives_n` | integer | `scale` | `printed_primary` | Сдружения | Coopératives | Active cooperatives (number) | — | 0 | `633`, `285`, `2286` |
| `members_n` | integer | `scale` | `printed_primary` | Членове (лични и колективни) | Membres (individuels et collectifs) | Members (individual and collective, number) | — | 0 | `172236`, `111942`, `473755` |
| `flag_preliminary` | integer | `nominal` | `structural_key` | 1941* | 1941* | Curator flag for preliminary 1941 figures marked with asterisk | — | 0 | `0`, `1` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `1942_G34_p628` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator source note | — | 27 | `1941 insurance jump reflects...` |

### 20. `datasets/01_national_time_series/tables/economy_08_bankruptcies_protests_1927_1941.csv` (`15` rows × `7` columns)
- **Standalone Codebook:** [`economy_08_bankruptcies_protests_1927_1941_codebook.md`](codebooks/01_national_time_series/economy_08_bankruptcies_protests_1927_1941_codebook.md) | **BG Title:** 1. Протестирани полици (p.792); 3. Несъстоятелности по изходъ и сждилища (p.793) | **FR Title:** 1. Traites protestées (p.792); 3. Faillites par tribunaux, d'après l'issue des fillites (p.793)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1927`, `1928`, `1929` |
| `protested_bills_n` | integer | `scale` | `printed_primary` | Всичко -> Брой | Total -> Nombre | Protested bills — annual total (number) | — | 0 | `188845`, `199599`, `247528` |
| `protested_bills_1000_lv` | integer | `scale` | `printed_primary` | Всичко -> Хиляди лева | Total -> Milliers de leva | Protested bills — annual total (thousand leva) | — | 0 | `1585034`, `1431896`, `2123416` |
| `bankruptcies_declared` | integer | `scale` | `printed_primary` | Обявени | Déclarées | Bankruptcies declared (number) | — | 7 | `22`, `16`, `20` |
| `bankruptcies_concluded` | integer | `scale` | `printed_primary` | Сключени -> всичко | Conclues -> total | Bankruptcies concluded — total (number) | — | 7 | `46`, `33`, `56` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `1942_G34_p792-793` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator source note | — | 14 | `Protested bills 1941 cover o...` |

### 21. `datasets/01_national_time_series/tables/economy_09_exchange_rates_money_supply_1911_1941.csv` (`31` rows × `19` columns)
- **Standalone Codebook:** [`economy_09_exchange_rates_money_supply_1911_1941_codebook.md`](codebooks/01_national_time_series/economy_09_exchange_rates_money_supply_1911_1941_codebook.md) | **BG Title:** 2. Банкноти и монети въ обращение въ края на всѣки месецъ (p.605); 5. Размѣненъ курсъ на лева спрямо чуждитѣ валути по години (Българска народна банка — срѣденъ курсъ продава — девизи —) (p.606-607) | **FR Title:** 2. Billets de banque et monnaies en circulation à la fin de chaque mois (p.605); 5. Cours de change du lev par rapport aux devises étrangères, par années (Banque Nationale de Bulgarie — cours moyen de vente — devises) (p.606-607)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1911`, `1912`, `1913` |
| `banknotes_dec_1000_lv` | integer | `scale` | `printed_primary` | Дек. (хиляди лева) — Банкноти | Décembre (milliers de leva) — Billets de banque | Banknotes in circulation at end of December (thousand leva) | — | 5 | `110788`, `1492768`, `2298619` |
| `coins_dec_1000_lv` | integer | `scale` | `printed_primary` | Монети -> Дек. (хиляди лева) | Monnaies -> Décembre (milliers de leva) | Coins in circulation at end of December (thousand leva) | — | 17 | `136434`, `150735`, `233153` |
| `currency_total_dec_1000_lv` | integer | `scale` | `curator_derived` | — | — | Total currency in circulation at year-end (1,000 leva, derived sum) [D1: banknotes_dec_1000_lv + coins_dec_1000_lv (SG 1942 p. 605 Table 2 prints Banknotes and Coins separately)] | — | 17 | `4309451`, `3759378`, `3528667` |
| `fx_gbp_1_lv` | numeric | `scale` | `printed_agg_rate` | Англия — 1 лира | Angleterre — 1 livre sterling | BNB average selling exchange rate (devises): England, 1 pound sterling (leva) | — | 0 | `25.4`, `26.2`, `27.9` |
| `fx_bel_100_lv` | numeric | `scale` | `printed_agg_rate` | Белгия — 100 франка / белги | Belgique — 100 francs belges | BNB average selling exchange rate (devises): Belgium, 100 francs / belgas (leva) | — | 4 | `100.0`, `100.1`, `102.8` |
| `fx_rm_100_lv` | numeric | `scale` | `printed_agg_rate` | Германия — 100 зл. марки / reichsmarks | Allemagne — 100 reichsmarks | BNB average selling exchange rate (devises): Germany, 100 gold marks / reichsmarks (leva) | — | 0 | `123.9`, `127.9`, `136.3` |
| `fx_grd_100_lv` | numeric | `scale` | `printed_agg_rate` | Гърция — 100 драхми | Grèce — 100 drachmes | BNB average selling exchange rate (devises): Greece, 100 drachmas (leva) | — | 0 | `100.9`, `101.0`, `104.7` |
| `fx_itl_100_lv` | numeric | `scale` | `printed_agg_rate` | Италия — 100 лирети | Italie — 100 lirettes | BNB average selling exchange rate (devises): Italy, 100 lire (leva) | — | 0 | `99.9`, `101.9`, `109.2` |
| `fx_ron_100_lv` | numeric | `scale` | `printed_agg_rate` | Ромъния — 100 леи | Roumanie — 100 lei | BNB average selling exchange rate (devises): Romania, 100 lei (leva) | — | 9 | `134.5`, `129.5`, `103.4` |
| `fx_usd_1_lv` | numeric | `scale` | `printed_agg_rate` | Съединени-щати — 1 доларъ | Etats-Unis — 1 dollar | BNB average selling exchange rate (devises): United States, 1 dollar (leva) | — | 2 | `5.4`, `5.7`, `6.8` |
| `fx_try_1_lv` | numeric | `scale` | `printed_agg_rate` | Турция — 1 лира | Turquie — 1 livre turque | BNB average selling exchange rate (devises): Turkey, 1 Turkish lira (leva) | — | 0 | `23.1`, `23.8`, `25.2` |
| `fx_frf_100_lv` | numeric | `scale` | `printed_agg_rate` | Франция — 100 франка | France — 100 francs | BNB average selling exchange rate (devises): France, 100 francs (leva) | — | 0 | `100.4`, `100.5`, `103.5` |
| `fx_nlg_100_lv` | numeric | `scale` | `printed_agg_rate` | Холандия — 100 флорини | Hollande — 100 florins | BNB average selling exchange rate (devises): Holland, 100 florins (leva) | — | 0 | `209.9`, `210.7`, `216.0` |
| `fx_sek_100_lv` | numeric | `scale` | `printed_agg_rate` | Швеция — 100 крони | Suède — 100 couronnes | BNB average selling exchange rate (devises): Sweden, 100 kronor (leva) | — | 4 | `183.8`, `204.1`, `265.8` |
| `fx_chf_100_lv` | numeric | `scale` | `printed_agg_rate` | Швейцария — 100 франка | Suisse — 100 francs | BNB average selling exchange rate (devises): Switzerland, 100 francs (leva) | — | 0 | `100.4`, `100.6`, `103.5` |
| `fx_yud_100_lv` | numeric | `scale` | `printed_agg_rate` | Югославия — 100 динара | Yougoslavie — 100 dinars | BNB average selling exchange rate (devises): Yugoslavia, 100 dinars (leva) | — | 9 | `229.4`, `248.2`, `205.5` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator source note | — | 28 | `German Reichsmark rate refle...`, `Belgium quoted per 100 Belgi...`, `Legal gold stabilization of ...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `SG_1942_p605-607_pdf627-629` |

### 22. `datasets/01_national_time_series/tables/economy_10_wholesale_prices_rents_1914_1941.csv` (`14` rows × `40` columns)
- **Standalone Codebook:** [`economy_10_wholesale_prices_rents_1914_1941_codebook.md`](codebooks/01_national_time_series/economy_10_wholesale_prices_rents_1914_1941_codebook.md) | **BG Title:** 2. Наеми на жилищата въ 15 града (p.585); 8. Индекси на ценитѣ на едро по групи стоки (p.590); 9. Индекси на ценитѣ на едро и дребно, групирани отъ търговско, консумативно и производствено гледище (p.591) | **FR Title:** 2. Loyers des logements dans 15 villes (p.585); 8. Indices des prix de gros par groupes de marchandises (p.590); 9. Indices des prix de gros et de détail, groupés au point de vue du commerce, de la consommation et de la production (p.591)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1914`, `1929`, `1930` |
| `wpi_plant_food_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100 -> Храни отъ растителенъ произходъ | 1914 = 100 -> Aliments d'origine végétale | Wholesale price index by commodity group (1914 = 100): plant food | — | 1 | `3254`, `2377`, `1778` |
| `wpi_animal_food_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100 -> Храни отъ животински произходъ | 1914 = 100 -> Aliments d'origine animale | Wholesale price index by commodity group (1914 = 100): animal food | — | 1 | `3944`, `2990`, `2382` |
| `wpi_textiles_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100 -> Текстилни материали и произведения | 1914 = 100 -> Matières textiles et leurs produits | Wholesale price index by commodity group (1914 = 100): textiles | — | 1 | `3230`, `2707`, `2261` |
| `wpi_building_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100 -> Строителни материали | 1914 = 100 -> Matériaux de construction | Wholesale price index by commodity group (1914 = 100): building materials | — | 1 | `2502`, `2348`, `2048` |
| `wpi_fuel_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100 -> Гориво | 1914 = 100 -> Combustible | Wholesale price index by commodity group (1914 = 100): fuel | — | 1 | `2811`, `2685`, `2471` |
| `wpi_misc_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100 -> Разни | 1914 = 100 -> Divers | Wholesale price index by commodity group (1914 = 100): miscellaneous | — | 1 | `3772`, `3447`, `3155` |
| `wpi_general_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100 -> Общъ индексъ | 1914 = 100 -> Indice général | Wholesale price index by commodity group (1914 = 100): general index | — | 1 | `3304`, `2682`, `2211` |
| `wpi_plant_food_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100 -> Храни отъ растителенъ произходъ | 1929 = 100 -> Aliments d'origine végétale | Wholesale price index by commodity group (1929 = 100): plant food | — | 1 | `100.0`, `73.0`, `54.6` |
| `wpi_animal_food_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100 -> Храни отъ животински произходъ | 1929 = 100 -> Aliments d'origine animale | Wholesale price index by commodity group (1929 = 100): animal food | — | 1 | `100.0`, `75.8`, `60.4` |
| `wpi_textiles_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100 -> Текстилни материали и произведения | 1929 = 100 -> Matières textiles et leurs produits | Wholesale price index by commodity group (1929 = 100): textiles | — | 1 | `100.0`, `83.8`, `70.0` |
| `wpi_building_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100 -> Строителни материали | 1929 = 100 -> Matériaux de construction | Wholesale price index by commodity group (1929 = 100): building materials | — | 1 | `100.0`, `93.8`, `81.9` |
| `wpi_fuel_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100 -> Гориво | 1929 = 100 -> Combustible | Wholesale price index by commodity group (1929 = 100): fuel | — | 1 | `100.0`, `95.5`, `87.9` |
| `wpi_misc_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100 -> Разни | 1929 = 100 -> Divers | Wholesale price index by commodity group (1929 = 100): miscellaneous | — | 1 | `100.0`, `91.4`, `83.6` |
| `wpi_general_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100 -> Общъ индексъ | 1929 = 100 -> Indice général | Wholesale price index by commodity group (1929 = 100): general index | — | 1 | `100.0`, `81.2`, `66.9` |
| `wpi_total_72_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на едро -> Общо — пъленъ стоковъ съставъ (72 стоки) (1934/35 = 100.0) | Prix de gros -> Total — composition de marchandises complète (72 marchandises) (1934/35 = 100.0) | Wholesale prices: Total — full commodity composition (72 commodities), 1934/35 = 100.0 | — | 1 | `182.6`, `148.3`, `122.2` |
| `wpi_export_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на едро -> Търговско гледище -> износни стоки (1934/35 = 100.0) | Prix de gros -> Point de vue du commerce -> marchandises d'exportation (1934/35 = 100.0) | Wholesale prices (commerce point of view): export goods, 1934/35 = 100.0 | — | 1 | `243.8`, `176.1`, `150.0` |
| `wpi_import_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на едро -> Търговско гледище -> вносни стоки (1934/35 = 100.0) | Prix de gros -> Point de vue du commerce -> marchandises d'importation (1934/35 = 100.0) | Wholesale prices (commerce point of view): import goods, 1934/35 = 100.0 | — | 1 | `137.1`, `124.9`, `106.5` |
| `wpi_domestic_cons_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на едро -> Търговско гледище -> мѣстни стоки за мѣстна консумация (1934/35 = 100.0) | Prix de gros -> Point de vue du commerce -> marchandises indigènes destinées à la consommation locale (1934/35 = 100.0) | Wholesale prices (commerce point of view): domestic goods for local consumption, 1934/35 = 100.0 | — | 1 | `172.4`, `144.0`, `116.7` |
| `wpi_consumption_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на едро -> Консумативно гледище -> консумативни блага (1934/35 = 100.0) | Prix de gros -> Point de vue de la consommation -> biens de consommation (1934/35 = 100.0) | Wholesale prices (consumption point of view): consumption goods, 1934/35 = 100.0 | — | 1 | `188.6`, `151.0`, `123.7` |
| `wpi_investment_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на едро -> Консумативно гледище -> инвестиционни блага (1934/35 = 100.0) | Prix de gros -> Point de vue de la consommation -> biens d'investissement (1934/35 = 100.0) | Wholesale prices (consumption point of view): investment goods, 1934/35 = 100.0 | — | 1 | `135.3`, `126.7`, `110.4` |
| `wpi_dom_agri_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на едро -> Производствено гледище -> земедѣлски мѣстни произведения (1934/35 = 100.0) | Prix de gros -> Point de vue de la production -> produits agricoles indigènes (1934/35 = 100.0) | Wholesale prices (production point of view): domestic agricultural products, 1934/35 = 100.0 | — | 1 | `212.0`, `160.3`, `129.8` |
| `wpi_dom_ind_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на едро -> Производствено гледище -> индустриални мѣстни произведения -> общо (1934/35 = 100.0) | Prix de gros -> Point de vue de la production -> Produits industriels indigènes -> total (1934/35 = 100.0) | Wholesale prices (production point of view): domestic industrial products — total, 1934/35 = 100.0 | — | 1 | `156.6`, `139.0`, `116.6` |
| `retail_34_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на дребно -> Общо (34 стоки) (1934/35 = 100.0) | Prix de détail -> Total (34 marchandises) (1934/35 = 100.0) | Retail prices: Total (34 commodities), 1934/35 = 100.0 | — | 1 | `190.7`, `149.8`, `119.7` |
| `urban_col_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на дребно -> издръжка на живота — градско домакинство (1934/35 = 100.0) | Prix de détail -> coût de la vie — ménage urbain (1934/35 = 100.0) | Retail prices: cost of living — urban household, 1934/35 = 100.0 | — | 1 | `162.2`, `148.4`, `129.6` |
| `farm_exp_grain_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на дребно -> Разходи на земедѣлското стопанство -> зърнопроизводително съ излишъкъ (1934/35 = 100.0) | Prix de détail -> Dépenses des exploitations agricoles -> pour production de céréales avec excédent (1934/35 = 100.0) | Retail prices (expenditures of agricultural holdings): grain-producing with surplus, 1934/35 = 100.0 | — | 5 | `105.6`, `101.5`, `98.5` |
| `farm_exp_tobacco_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на дребно -> Разходи на земедѣлското стопанство -> тютюнопроизводително (1934/35 = 100.0) | Prix de détail -> Dépenses des exploitations agricoles -> pour production de tabac (1934/35 = 100.0) | Retail prices (expenditures of agricultural holdings): tobacco-producing, 1934/35 = 100.0 | — | 5 | `100.3`, `101.6`, `98.4` |
| `terms_of_trade_export_import_calc` | numeric | `scale` | `curator_derived` | — | — | Curator-derived ratio of export wholesale price index to import wholesale price index (× 100) [D2: 100 * wpi_export_goods / wpi_import_goods] | — | 1 | `177.8`, `141.0`, `140.8` |
| `rent_1room_12city_lv` | integer | `scale` | `printed_primary` | Една стая и кухня -> Общо въ 12-тѣ града -> срѣденъ наемъ (лева) | Une chambre et une cuisine -> Ensemble des 12 villes -> loyer moyen (leva) | 1-room dwelling rent — 12-city average (leva) | — | 4 | `22`, `484`, `381` |
| `rent_1room_idx_1929` | numeric | `scale` | `printed_agg_rate` | Една стая и кухня -> Общо въ 12-тѣ града -> индексъ 1929=100 | Une chambre et une cuisine -> Ensemble des 12 villes -> indice 1929=100 | 1-room dwelling rent index (1929 = 100) | — | 4 | `4.5`, `100.0`, `78.7` |
| `rent_1room_sofia_lv` | integer | `scale` | `printed_primary` | Една стая и кухня -> Месечни наеми въ -> София (лева) | Une chambre et une cuisine -> Loyers mensuels à -> Sofia (leva) | 1-room dwelling rent — Sofia (leva) | — | 4 | `25`, `598`, `512` |
| `rent_2room_12city_lv` | integer | `scale` | `printed_primary` | Две стаи и кухня -> Общо въ 12-тѣ града -> срѣденъ наемъ (лева) | Deux chambres et une cuisine -> Ensemble des 12 villes -> loyer moyen (leva) | 2-room dwelling rent — 12-city average (leva) | — | 4 | `43`, `1040`, `792` |
| `rent_2room_idx_1929` | numeric | `scale` | `printed_agg_rate` | Две стаи и кухня -> Общо въ 12-тѣ града -> индексъ 1929=100 | Deux chambres et une cuisine -> Ensemble des 12 villes -> indice 1929=100 | 2-room dwelling rent index (1929 = 100) | — | 4 | `4.1`, `100.0`, `76.2` |
| `rent_2room_sofia_lv` | integer | `scale` | `printed_primary` | Две стаи и кухня -> Месечни наеми въ -> София (лева) | Deux chambres et une cuisine -> Loyers mensuels à -> Sofia (leva) | 2-room dwelling rent — Sofia (leva) | — | 4 | `53`, `1395`, `1113` |
| `rent_3room_12city_lv` | integer | `scale` | `printed_primary` | Три стаи и кухня -> Общо въ 12-тѣ града -> срѣденъ наемъ (лева) | Trois chambres et une cuisine -> Ensemble des 12 villes -> loyer moyen (leva) | 3-room dwelling rent — 12-city average (leva) | — | 4 | `64`, `1785`, `1335` |
| `rent_3room_idx_1929` | numeric | `scale` | `printed_agg_rate` | Три стаи и кухня -> Общо въ 12-тѣ града -> индексъ 1929=100 | Trois chambres et une cuisine -> Ensemble des 12 villes -> indice 1929=100 | 3-room dwelling rent index (1929 = 100) | — | 4 | `3.6`, `100.0`, `74.8` |
| `rent_3room_sofia_lv` | integer | `scale` | `printed_primary` | Три стаи и кухня -> Месечни наеми въ -> София (лева) | Trois chambres et une cuisine -> Loyers mensuels à -> Sofia (leva) | 3-room dwelling rent — Sofia (leva) | — | 4 | `78`, `2340`, `1775` |
| `flag_currency_regime` | integer | `nominal` | `structural_key` | — | — | Curator currency regime flag | — | 0 | `1`, `3` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator source note | — | 13 | `Original 1942 print quirk on...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `SG_1942_p585_590-591_pdf607_...` |

### 23. `datasets/01_national_time_series/tables/economy_11_coal_electricity_1896_1941.csv` (`46` rows × `27` columns)
- **Standalone Codebook:** [`economy_11_coal_electricity_1896_1941_codebook.md`](codebooks/01_national_time_series/economy_11_coal_electricity_1896_1941_codebook.md) | **BG Title:** 4. Бруто производство на каменни вжглища (Включително прахъ и пляка) (p.154); 4. Електрическа енергия — производство и разпредѣление (p.416-417) | **FR Title:** 4. Production brute de houille (Y compris poudre et déchets de houille) (p.154); 4. Energie électrique — production et distribution (p.416-417)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1896`, `1897`, `1898` |
| `coal_lignite_state_t` | integer | `scale` | `printed_primary` | Лигнитни -> отъ държавни мини -> тона | De lignite -> mines d'Etat -> tonnes | Gross coal production: lignite from state mines (tonnes) | Includes powder and coal waste (p.154: Включително прахъ и пляка — Y compris poudre et déchets de houille) | 2 | `76670`, `80316`, `104293` |
| `coal_lignite_private_t` | integer | `scale` | `printed_primary` | Лигнитни -> отъ частни мини -> тона | De lignite -> mines privées -> tonnes | Gross coal production: lignite from private mines (tonnes) | — | 2 | `0`, `128`, `1857` |
| `coal_lignite_total_t` | integer | `scale` | `printed_primary` | Лигнитни -> всичко -> тона | De lignite -> total -> tonnes | Gross coal production: lignite total (tonnes) | — | 2 | `76670`, `80316`, `104293` |
| `coal_black_state_t` | integer | `scale` | `printed_primary` | Черни -> отъ държавни мини -> тона | Noire -> mines d'Etat -> tonnes | Gross coal production: black coal from state mines (tonnes) | — | 2 | `283`, `329`, `493` |
| `coal_black_private_t` | integer | `scale` | `printed_primary` | Черни -> отъ частни мини -> тона | Noire -> mines privées -> tonnes | Gross coal production: black coal from private mines (tonnes) | — | 2 | `0`, `100`, `2366` |
| `coal_black_total_t` | integer | `scale` | `printed_primary` | Черни -> всичко -> тона | Noire -> total -> tonnes | Gross coal production: black coal total (tonnes) | — | 2 | `283`, `329`, `593` |
| `coal_anthracite_state_t` | integer | `scale` | `printed_primary` | Антрацитни -> отъ държавни мини -> тона | D'anthracite -> mines d'Etat -> tonnes | Gross coal production: anthracite from state mines (tonnes) | — | 2 | `0`, `72`, `80` |
| `coal_anthracite_private_t` | integer | `scale` | `printed_primary` | Антрацитни -> отъ частни мини -> тона | D'anthracite -> mines privées -> tonnes | Gross coal production: anthracite from private mines (tonnes) | — | 2 | `0`, `470`, `675` |
| `coal_anthracite_total_t` | integer | `scale` | `printed_primary` | Антрацитни -> всичко -> тона | D'anthracite -> total -> tonnes | Gross coal production: anthracite total (tonnes) | — | 2 | `0`, `72`, `470` |
| `coal_briquettes_total_t` | integer | `scale` | `printed_primary` | Брикети -> всичко -> тона | Briquettes -> total -> tonnes | Coal briquettes production total (tonnes) | — | 43 | `131509`, `189436`, `209794` |
| `coal_coke_total_t` | integer | `scale` | `printed_primary` | Коксъ -> всичко -> тона | Coke -> total -> tonnes | Coke production total (tonnes) | — | 43 | `4594`, `4530`, `4758` |
| `coal_slack_total_t` | integer | `scale` | `printed_primary` | Пляка -> всичко -> тона | Déchets de houille -> total -> tonnes | Coal slack / waste production total (tonnes) | — | 43 | `77090`, `111056`, `120432` |
| `coal_grand_total_t` | integer | `scale` | `printed_primary` | Общо -> тона | Total général -> tonnes | Gross coal production: grand total (tonnes) | — | 2 | `76953`, `80645`, `104886` |
| `elec_stations_total` | integer | `scale` | `printed_primary` | Електроцентрали -> всичко -> брой | Centrales électriques -> total -> nombre | Electric power stations — total (number) | — | 37 | `102`, `110`, `111` |
| `elec_stations_active` | integer | `scale` | `printed_primary` | Електроцентрали -> отъ тѣхъ работили презъ месеца -> брой | Centrales électriques -> dont ayant fonctionné pendant le mois -> nombre | Electric power stations — of which having operated during the month/period (number) | — | 37 | `102`, `110`, `111` |
| `elec_capacity_kw` | integer | `scale` | `printed_primary` | Мощность на електропроизводителнитѣ машини въ всички електроцентрали -> к. в. | Puissance des machines productrices d'électricité dans toutes les centrales électriques -> k. w. | Capacity of electricity-producing machines in all power stations (kW) | — | 37 | `87170`, `99785`, `101718` |
| `elec_prod_hydro_1000kwh` | integer | `scale` | `printed_primary` | Производство отъ електроцентрали* -> водни -> въ хиляди киловатчаса | Production des centrales électriques* -> à eau -> en milliers de kilowattheures | Production from power stations: hydro (thousand kWh) | — | 37 | `75333`, `89701`, `89702` |
| `elec_prod_steam_1000kwh` | integer | `scale` | `printed_primary` | Производство отъ електроцентрали* -> парни -> въ хиляди киловатчаса | Production des centrales électriques* -> à vapeur -> en milliers de kilowattheures | Production from power stations: steam (thousand kWh) | — | 37 | `31286`, `27452`, `31036` |
| `elec_prod_other_thermal_1000kwh` | integer | `scale` | `printed_primary` | Производство отъ електроцентрали* -> други термични -> въ хиляди киловатчаса | Production des centrales électriques* -> autres thermiques -> en milliers de kilowattheures | Production from power stations: other thermal (thousand kWh) | — | 37 | `20270`, `18834`, `19612` |
| `elec_prod_mixed_1000kwh` | integer | `scale` | `printed_primary` | Производство отъ електроцентрали* -> смѣсени -> въ хиляди киловатчаса | Production des centrales électriques* -> mixtes -> en milliers de kilowattheures | Production from power stations: mixed (thousand kWh) | — | 39 | `1565`, `2117`, `4553` |
| `elec_prod_total_1000kwh` | integer | `scale` | `printed_primary` | Производство отъ електроцентрали* -> всичко -> въ хиляди киловатчаса | Production des centrales électriques* -> total -> en milliers de kilowattheures | Production from power stations: total (thousand kWh) | — | 37 | `128454`, `138104`, `140350` |
| `elec_sold_total_1000kwh` | integer | `scale` | `printed_primary` | Употрѣбени количества -> продадени -> всичко -> въ хиляди киловатчаса | Quantités consommées** -> vendues -> total -> en milliers de kilowattheures | Quantities consumed — sold: total (thousand kWh) | — | 37 | `82405`, `88619`, `94671` |
| `elec_losses_1000kwh` | integer | `scale` | `printed_primary` | Употрѣбени количества -> Загуби -> въ хиляди киловатчаса | Quantités consommées** -> Pertes -> en milliers de kilowattheures | Quantities consumed — losses (thousand kWh) | — | 37 | `18297`, `19603`, `19964` |
| `elec_sold_value_1000_lv` | integer | `scale` | `printed_primary` | Стойность на продаденитѣ количества -> всичко -> хиляди лева | Valeur des quantités vendues -> total -> milliers de leva | Value of quantities sold — total (thousand leva) | — | 37 | `276928`, `297203`, `288899` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator source note | — | 43 | `From 1937 (Table 5 p.154), l...`, `Preliminary coal data (1938)...`, `Preliminary coal data (1939)...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `SG_1942_p154_416-417_pdf176_...` |

### 24. `datasets/01_national_time_series/tables/education_01_schools_1931_1942.csv` (`33` rows × `15` columns)
- **Standalone Codebook:** [`education_01_schools_1931_1942_codebook.md`](codebooks/01_national_time_series/education_01_schools_1931_1942_codebook.md) | **BG Title:** 1. Учебни заведения по години — заведения, преподаватели и ученици | **FR Title:** 1. Etablissements d'enseignement par années — établissements, corps enseignant et élèves

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `school_year` | string | `nominal` | `structural_key` | Години | Années | School year | — | 0 | `1931/32`, `1932/33`, `1933/34` |
| `year` | integer | `scale` | `structural_key` | — | — | Ending calendar year of school year | — | 0 | `1932`, `1933`, `1934` |
| `metric` | string | `nominal` | `structural_key` | Учебни заведения / [Преподаватели / Ученици] | Etablissements d'enseignement / [Corps enseignant / Elèves] | Table section indicator (establishments, teachers, students) | — | 0 | `schools`, `teachers`, `students` |
| `kindergarten` | integer | `scale` | `printed_primary` | Детски училища -> абсолютни числа | Ecoles enfantines -> chiffres absolus | Infant schools / kindergartens (absolute number) | — | 0 | `151`, `158`, `163` |
| `primary` | integer | `scale` | `printed_primary` | Първоначални училища -> абсолютни числа | Ecoles primaires -> chiffres absolus | Primary schools (absolute number) | — | 0 | `5452`, `5508`, `5486` |
| `progymnasium` | integer | `scale` | `printed_primary` | Прогимназии -> абсолютни числа | Progymnases -> chiffres absolus | Progymnasia (absolute number) | — | 0 | `1723`, `1945`, `1959` |
| `gymnasium` | integer | `scale` | `printed_primary` | Непълни и пълни гимназии* -> абсолютни числа | Gymnases incomplets et complets -> chiffres absolus | Incomplete and complete gymnasia (absolute number) | — | 0 | `117`, `119`, `100` |
| `special` | integer | `scale` | `printed_primary` | Специални училища -> абсолютни числа | Etablissements d'enseignement spécial -> chiffres absolus | Special schools / special educational establishments (absolute number) | — | 0 | `11`, `12`, `10` |
| `vocational` | integer | `scale` | `printed_primary` | Професионални училища -> абсолютни числа | Etablissements d'enseignement professionnel -> chiffres absolus | Vocational schools / professional educational establishments (absolute number) | — | 0 | `315`, `322`, `324` |
| `semi_higher` | integer | `scale` | `printed_primary` | Полувисши училища voir a) -> абсолютни числа | Etablissements d'enseignement supérieur incomplet -> chiffres absolus | Semi-higher / incomplete higher educational establishments (absolute number) | — | 0 | `4`, `3`, `5` |
| `higher` | integer | `scale` | `printed_primary` | Висши училища voir b) -> абсолютни числа | Etablissements d'enseignement supérieur complet -> chiffres absolus | Higher / complete higher educational establishments (absolute number) | — | 0 | `7`, `6`, `493` |
| `institutes_physical_infirmities` | integer | `scale` | `printed_primary` | Институти за деца съ физически недостатъци -> абсолютни числа | Instituts pour enfants ayant des infirmités physiques -> chiffres absolus | Institutes for children with physical infirmities (absolute number) | — | 0 | `4`, `5`, `40` |
| `total` | integer | `scale` | `printed_primary` | Всичко -> абсолютни числа | Total -> chiffres absolus | Total (absolute number) | — | 0 | `7784`, `8076`, `8074` |
| `flag_preliminary_1941_42` | integer | `nominal` | `structural_key` | — | — | Curator preliminary data flag for 1941/42 | — | 0 | `0`, `1` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `SG_1942_p729_pdf751` |

### 25. `datasets/01_national_time_series/tables/education_01b_schools_historical_1911_1931.csv` (`12` rows × `33` columns)
- **Standalone Codebook:** [`education_01b_schools_historical_1911_1931_codebook.md`](codebooks/01_national_time_series/education_01b_schools_historical_1911_1931_codebook.md) | **BG Title:** 1. Учебни заведения по години (SG 1931 p.457); 1. Учебни заведения, преподавателски персоналъ и ученици по години (SG 1935 p.416) | **FR Title:** 1. Etablissements d'enseignement par années (SG 1931 p.457); 1. Etablissements d'enseignement, corps enseignant et élèves, par années (SG 1935 p.416)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `school_year` | string | `nominal` | `structural_key` | Учебни години / Години | Années scolaires / Années | School year | — | 0 | `1911/12`, `1920/21`, `1921/22` |
| `year_end` | integer | `scale` | `structural_key` | — | — | Ending calendar year of school year | — | 0 | `1912`, `1921`, `1922` |
| `schools_kindergarten` | integer | `scale` | `printed_primary` | Заведения -> Детски училища | Etablissements -> Ecoles enfantines | Establishments: infant schools / kindergartens (number) | — | 0 | `58`, `36`, `46` |
| `schools_primary` | integer | `scale` | `printed_primary` | Заведения -> Първоначални училища | Etablissements -> Ecoles primaires élémentaires / Ecoles primaires | Establishments: primary schools (number) | — | 0 | `4763`, `5482`, `5532` |
| `schools_progymnasia` | integer | `scale` | `printed_primary` | Заведения -> Прогимназии | Etablissements -> Progymnases | Establishments: progymnasia (number) | — | 0 | `300`, `528`, `1180` |
| `schools_gymnasia` | integer | `scale` | `printed_primary` | Заведения -> Непълни и пълни гимназии | Etablissements -> Gymnases des dites "réelles" et gymnases complets / Gymnases incomplets et gymnases complets | Establishments: incomplete and complete gymnasia (number) | — | 0 | `108`, `139`, `150` |
| `schools_special` | integer | `scale` | `printed_primary` | Заведения -> Специални образователни заведения / Специални учебни заведения | Etablissements -> Etablissements d'enseignement spécial | Establishments: special educational establishments (number) | — | 0 | `26`, `42`, `45` |
| `schools_vocational` | integer | `scale` | `printed_primary` | Заведения -> Професионални | Etablissements -> Etablissements d'enseignement professionnel | Establishments: vocational educational establishments (number) | — | 0 | `116`, `85`, `110` |
| `schools_semi_higher` | integer | `scale` | `curator_derived` | Заведения -> Полувисши (1925/26–1930/31: SG 1935 p.416; 1911/12–1924/25: сума отъ 3 подколони на SG 1931 p.457) | Etablissements -> Enseignement supérieur incomplet (1925/26–1930/31 direct; 1911/12–1924/25 sum of 3 subcolumns) | Establishments: semi-higher / incomplete higher educational establishments (number) [D1: 1911/12-1924/25 (SG 1931 p.457): sum of 3 printed subcolumns (Учителски институти + Земедѣлски институти + Кооперативна школа); 1925/26-1930/31 (SG 1935 p.416): directly printed 1:1] | — | 0 | `2`, `16`, `15` |
| `schools_higher` | integer | `scale` | `curator_derived` | Заведения -> Висши (1925/26–1930/31: SG 1935 p.416; 1911/12–1924/25: сума отъ 7 подколони на SG 1931 p.457) | Etablissements -> Supérieurs (1925/26–1930/31 direct; 1911/12–1924/25 sum of 7 subcolumns) | Establishments: higher / complete higher educational establishments (number) [D1: 1911/12-1924/25 (SG 1931 p.457): sum of 7 printed subcolumns (Военно у-ще + Художествена академия + Музикална академия + Драматическа школа + Търговско училище + Държавен университет + Свободен университет); 1925/26-1930/31 (SG 1935 p.416): directly printed 1:1] | — | 0 | `1`, `2`, `3` |
| `schools_abnormal` | integer | `scale` | `printed_primary` | Заведения -> Учебни институти за анормални деца (1931) / Учебно-възпит. институти за деца съ физически недостатъци (1935) | Etablissements -> Instituts d'enseignement pour enfants anormaux (1931) / Instituts d'enseignement pour enfants à infirmités physiques (1935) | Establishments: institutes for abnormal children / children with physical infirmities (number) | — | 0 | `4`, `5` |
| `schools_total` | integer | `scale` | `printed_agg_rate` | Заведения -> Всичко | Etablissements -> Total | Establishments: total (number) | — | 0 | `5378`, `6334`, `7085` |
| `teachers_kindergarten` | integer | `scale` | `printed_primary` | [Преподавателски персоналъ -> Детски училища] | [Corps enseignant -> Ecoles enfantines] | Teaching staff: infant schools / kindergartens (number) | — | 0 | `69`, `45`, `54` |
| `teachers_primary` | integer | `scale` | `printed_primary` | [Преподавателски персоналъ -> Първоначални училища] | [Corps enseignant -> Ecoles primaires] | Teaching staff: primary schools (number) | — | 0 | `10681`, `13586`, `14467` |
| `teachers_progymnasia` | integer | `scale` | `printed_primary` | [Преподавателски персоналъ -> Прогимназии] | [Corps enseignant -> Progymnases] | Teaching staff: progymnasia (number) | — | 0 | `1939`, `2957`, `3882` |
| `teachers_gymnasia` | integer | `scale` | `printed_primary` | [Преподавателски персоналъ -> Непълни и пълни гимназии] | [Corps enseignant -> Gymnases incomplets et gymnases complets] | Teaching staff: incomplete and complete gymnasia (number) | — | 0 | `1219`, `2125`, `2169` |
| `teachers_special` | integer | `scale` | `printed_primary` | [Преподавателски персоналъ -> Специални учебни заведения] | [Corps enseignant -> Etablissements d'enseignement spécial] | Teaching staff: special educational establishments (number) | — | 0 | `246`, `407`, `442` |
| `teachers_vocational` | integer | `scale` | `printed_primary` | [Преподавателски персоналъ -> Професионални] | [Corps enseignant -> Etablissements d'enseignement professionnel] | Teaching staff: vocational educational establishments (number) | — | 0 | `345`, `413`, `563` |
| `teachers_semi_higher` | integer | `scale` | `curator_derived` | Преподавателски персоналъ -> Полувисши (1925/26–1930/31: SG 1935 p.416; 1911/12–1924/25: сума отъ 3 подколони на SG 1931 p.457) | Corps enseignant -> Enseignement supérieur incomplet (1925/26–1930/31 direct; 1911/12–1924/25 sum of 3 subcolumns) | Teaching staff: semi-higher / incomplete higher educational establishments (number) [D1: 1911/12-1924/25 (SG 1931 p.457): sum of 3 printed Полувисши teacher subcolumns; 1925/26-1930/31 (SG 1935 p.416): directly printed 1:1] | — | 0 | `13`, `131`, `125` |
| `teachers_higher` | integer | `scale` | `curator_derived` | Преподавателски персоналъ -> Висши (1925/26–1930/31: SG 1935 p.416; 1911/12–1924/25: сума отъ 7 подколони на SG 1931 p.457) | Corps enseignant -> Supérieurs (1925/26–1930/31 direct; 1911/12–1924/25 sum of 7 subcolumns) | Teaching staff: higher / complete higher educational establishments (number) [D1: 1911/12-1924/25 (SG 1931 p.457): sum of 7 printed Висши teacher subcolumns; 1925/26-1930/31 (SG 1935 p.416): directly printed 1:1] | — | 0 | `62`, `158`, `191` |
| `teachers_abnormal` | integer | `scale` | `printed_primary` | [Преподавателски персоналъ -> Учебни институти за анормални деца / Учебно-възпит. институти за деца съ физически недостатъци] | [Corps enseignant -> Instituts d'enseignement pour enfants anormaux / à infirmités physiques] | Teaching staff: institutes for abnormal children / children with physical infirmities (number) | — | 0 | `18`, `21`, `26` |
| `teachers_total` | integer | `scale` | `printed_agg_rate` | [Преподавателски персоналъ -> Всичко] | [Corps enseignant -> Total] | Teaching staff: total (number) | — | 0 | `14592`, `19843`, `21919` |
| `students_kindergarten` | integer | `scale` | `printed_primary` | [Ученици -> Детски училища] | [Elèves -> Ecoles enfantines] | Students: infant schools / kindergartens (number) | — | 0 | `3464`, `1987`, `2494` |
| `students_primary` | integer | `scale` | `printed_primary` | [Ученици -> Първоначални училища] | [Elèves -> Ecoles primaires] | Students: primary schools (number) | — | 0 | `474940`, `559649`, `587319` |
| `students_progymnasia` | integer | `scale` | `printed_primary` | [Ученици -> Прогимназии] | [Elèves -> Progymnases] | Students: progymnasia (number) | — | 0 | `51522`, `71565`, `89269` |
| `students_gymnasia` | integer | `scale` | `printed_primary` | [Ученици -> Непълни и пълни гимназии] | [Elèves -> Gymnases incomplets et gymnases complets] | Students: incomplete and complete gymnasia (number) | — | 0 | `28185`, `50139`, `47581` |
| `students_special` | integer | `scale` | `printed_primary` | [Ученици -> Специални учебни заведения] | [Elèves -> Etablissements d'enseignement spécial] | Students: special educational establishments (number) | — | 0 | `2393`, `4506`, `5315` |
| `students_vocational` | integer | `scale` | `printed_primary` | [Ученици -> Професионални] | [Elèves -> Etablissements d'enseignement professionnel] | Students: vocational educational establishments (number) | — | 0 | `5465`, `7425`, `9170` |
| `students_semi_higher` | integer | `scale` | `curator_derived` | Ученици -> Полувисши (1925/26–1930/31: SG 1935 p.416; 1911/12–1924/25: сума отъ 3 подколони на SG 1931 p.457) | Elèves -> Enseignement supérieur incomplet (1925/26–1930/31 direct; 1911/12–1924/25 sum of 3 subcolumns) | Students: semi-higher / incomplete higher educational establishments (number) [D1: 1911/12-1924/25 (SG 1931 p.457): sum of 3 printed Полувисши student subcolumns; 1925/26-1930/31 (SG 1935 p.416): directly printed 1:1] | — | 0 | `129`, `1988`, `1510` |
| `students_higher` | integer | `scale` | `curator_derived` | Ученици -> Висши (1925/26–1930/31: SG 1935 p.416; 1911/12–1924/25: сума отъ 7 подколони на SG 1931 p.457) | Elèves -> Supérieurs (1925/26–1930/31 direct; 1911/12–1924/25 sum of 7 subcolumns) | Students: higher / complete higher educational establishments (number) [D1: 1911/12-1924/25 (SG 1931 p.457): sum of 7 printed Висши student subcolumns (e.g. 1923/24 = 215+386+230+2373+1865 = 5069); 1925/26-1930/31 (SG 1935 p.416): directly printed 1:1] | — | 0 | `2380`, `5487`, `3509` |
| `students_abnormal` | integer | `scale` | `printed_primary` | [Ученици -> Учебни институти за анормални деца / Учебно-възпит. институти за деца съ физически недостатъци] | [Elèves -> Instituts d'enseignement pour enfants anormaux / à infirmités physiques] | Students: institutes for abnormal children / children with physical infirmities (number) | — | 0 | `151`, `148`, `162` |
| `students_total` | integer | `scale` | `printed_agg_rate` | [Ученици -> Всичко] | [Elèves -> Total] | Students: total (number) | — | 0 | `568629`, `702894`, `746329` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `1931_G23_p457`, `1935_G27_p416` |

### 26. `datasets/01_national_time_series/tables/education_02_sofia_university_1931_1942.csv` (`132` rows × `14` columns)
- **Standalone Codebook:** [`education_02_sofia_university_1931_1942_codebook.md`](codebooks/01_national_time_series/education_02_sofia_university_1931_1942_codebook.md) | **BG Title:** 2. Софийски университетъ — студенти | **FR Title:** 2. Université de Sofia — étudiants

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `academic_year` | string | `nominal` | `structural_key` | 1931/32 ... 1941/42* | 1931/32 ... 1941/42* | Academic year (printed as column headers) | — | 0 | `1931/32`, `1932/33`, `1933/34` |
| `year_end` | integer | `scale` | `structural_key` | — | — | Ending calendar year of academic year | — | 0 | `1932`, `1933`, `1934` |
| `section` | string | `nominal` | `structural_key` | Записани по факултети / по занятие на родителитѣ (p.750) | Etudiants inscrits par facultés / d'après la profession des parents (p.750) | Table grouping section (by faculty or prior occupation) | — | 0 | `by_faculty`, `prior_occupation` |
| `category_code` | string | `nominal` | `structural_key` | — | — | Curator code for faculty or prior occupation category | — | 0 | `hist_phil`, `phys_math`, `law` |
| `category_bg` | string | `nominal` | `structural_key` | Студенти | Etudiants | Faculty or prior occupation category (Bulgarian) | — | 0 | `Историко-филологически`, `Физико-математически`, `Юридически` |
| `category_en` | string | `nominal` | `structural_key` | Студенти | Etudiants | Faculty or prior occupation category (English) | — | 0 | `History and Philology`, `Physics and Mathematics`, `Law` |
| `enrolled_male` | integer | `scale` | `printed_primary` | Записани (за дветѣ полугодия) -> м | Etudiants inscrits pour les deux semestres -> h | Enrolled students for both semesters — male (number) | — | 44 | `790`, `390`, `1611` |
| `enrolled_female` | integer | `scale` | `printed_primary` | Записани (за дветѣ полугодия) -> ж | Etudiants inscrits pour les deux semestres -> f | Enrolled students for both semesters — female (number) | — | 44 | `1020`, `308`, `333` |
| `enrolled_total` | integer | `scale` | `curator_derived` | Записани (за дветѣ полугодия) -> об | Etudiants inscrits pour les deux semestres -> t | Enrolled students for both semesters — total (number) [D1: Rule 2 hybrid sum: enrolled_male + enrolled_female on 77 per-faculty rows (SG 1942 p. 750 prints м and ж only per faculty); directly printed 1:1 on 11 Всичко/Total rows and 44 prior_occupation rows] | — | 0 | `1810`, `698`, `1944` |
| `graduated_male` | integer | `scale` | `printed_primary` | Свършили и получили дипломъ за завършенъ факултетъ -> м | Etudiants ayant terminé leurs études et obtenu un diplôme de fin de cours universitaire complet -> h | Graduated students — male (number) | — | 44 | `52`, `57`, `160` |
| `graduated_female` | integer | `scale` | `printed_primary` | Свършили и получили дипломъ за завършенъ факултетъ -> ж | Etudiants ayant terminé leurs études et obtenu un diplôme de fin de cours universitaire complet -> f | Graduated students — female (number) | — | 44 | `81`, `56`, `12` |
| `graduated_total` | integer | `scale` | `curator_derived` | Свършили и получили дипломъ за завършенъ факултетъ -> об | Etudiants ayant terminé leurs études et obtenu un diplôme de fin de cours universitaire complet -> t | Graduated students — total (number) [D1: Rule 2 hybrid sum: graduated_male + graduated_female on 77 per-faculty rows (SG 1942 p. 750 prints м and ж only per faculty); directly printed 1:1 on 11 Всичко/Total rows] | — | 44 | `133`, `113`, `172` |
| `flag_preliminary` | integer | `nominal` | `structural_key` | 1941/42* | 1941/42* | Curator flag for preliminary 1941/42 figures marked with asterisk | — | 0 | `0`, `1` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `1942_G34_p750` |

### 27. `datasets/01_national_time_series/tables/health_01_public_health_1936_1941.csv` (`6` rows × `34` columns)
- **Standalone Codebook:** [`health_01_public_health_1936_1941_codebook.md`](codebooks/01_national_time_series/health_01_public_health_1936_1941_codebook.md) | **BG Title:** 1. Здравни служби и аптеки въ края на 1941 година по области (p.142; 1936-1941 time series from Table 2); 3. Заболѣли и умрѣли отъ остри заразни болести (p.143); 7. Лѣчебни и профилактични заведения и институти презъ 1940 година (p.150) | **FR Title:** 1. Services hygiéniques et pharmacies à la fin de 1941, par régions administratives (p.142); 3. Malades et décédés à la suite de maladies contagieuses aiguës (p.143); 7. Etablissements médicaux et prophylactiques et instituts en 1940 (p.150)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1936`, `1937`, `1938` |
| `doctors_state` | integer | `scale` | `printed_primary` | Медицински лѣкари -> на служба -> държавна | Médecins -> au service -> de l'Etat | Doctors: state (number) | — | 0 | `1395`, `1376`, `1468` |
| `doctors_municipal` | integer | `scale` | `printed_primary` | Медицински лѣкари -> на служба -> общинска | Médecins -> au service -> communal | Doctors: municipal (number) | — | 0 | `221`, `233`, `246` |
| `doctors_private` | integer | `scale` | `printed_primary` | Медицински лѣкари -> на частна практика* | Médecins -> en pratique privée* | Doctors: private (number) | — | 0 | `1193`, `1336`, `1384` |
| `doctors_total` | integer | `scale` | `printed_agg_rate` | Медицински лѣкари -> всичко | Médecins -> total | Doctors: total (number) | — | 0 | `2809`, `2945`, `3098` |
| `dentists_total` | integer | `scale` | `printed_primary` | Зѫболѣкари | Dentistes | Dentists: total (number) | — | 0 | `1042`, `1105`, `1163` |
| `feldshers_state` | integer | `scale` | `printed_primary` | Медицински фелдшери -> на служба -> държавна | Aides-médecins -> au service -> de l'Etat | Feldshers (medical assistants): state (number) | — | 0 | `525`, `495`, `471` |
| `feldshers_municipal` | integer | `scale` | `printed_primary` | Медицински фелдшери -> на служба -> общинска | Aides-médecins -> au service -> communal | Feldshers (medical assistants): municipal (number) | — | 0 | `179`, `208`, `182` |
| `feldshers_private` | integer | `scale` | `printed_primary` | Медицински фелдшери -> на частна практика* | Aides-médecins -> en pratique privée* | Feldshers (medical assistants): private (number) | — | 0 | `537`, `544`, `540` |
| `feldshers_total` | integer | `scale` | `printed_agg_rate` | Медицински фелдшери -> всичко | Aides-médecins -> total | Feldshers (medical assistants): total (number) | — | 0 | `1241`, `1247`, `1193` |
| `midwives_state` | integer | `scale` | `printed_primary` | Акушерки -> на служба -> държавна | Sages-femmes -> au service -> de l'Etat | Midwives: state (number) | — | 0 | `174`, `167`, `192` |
| `midwives_municipal` | integer | `scale` | `printed_primary` | Акушерки -> на служба -> общинска | Sages-femmes -> au service -> communal | Midwives: municipal (number) | — | 0 | `209`, `248`, `267` |
| `midwives_private` | integer | `scale` | `printed_primary` | Акушерки -> на частна практика* | Sages-femmes -> en pratique privée* | Midwives: private (number) | — | 0 | `494`, `522`, `466` |
| `midwives_total` | integer | `scale` | `printed_agg_rate` | Акушерки -> всичко | Sages-femmes -> total | Midwives: total (number) | — | 0 | `877`, `937`, `925` |
| `tb_beds_total` | integer | `scale` | `curator_derived` | [Tuberculosis beds time series on p.150 / adjacent page] | [Tuberculosis beds time series on p.150 / adjacent page] | Tuberculosis beds across sanatoria, wards and climatic stations: total (derived sum) [D1: Sum of the 5 printed tuberculosis bed columns on SG 1942 p. 142 Table 2 (state + private pulmonary sanatoria + targeted TB sanatoria + hospital TB wards + climatic stations)] | — | 1 | `2377`, `2479`, `2471` |
| `cases_typhus` | integer | `scale` | `printed_primary` | Заболѣли -> Петнисть тифъ | Malades -> Typhus exanthématique | Cases of acute contagious diseases: exanthematic typhus (number) | — | 0 | `207`, `160`, `91` |
| `cases_typhoid_paratyphoid` | integer | `scale` | `printed_primary` | Заболѣли -> Коременъ тифъ и паратифъ | Malades -> Fièvre typhoïde et paratyphoïde | Cases of acute contagious diseases: typhoid fever and paratyphoid (number) | — | 0 | `7128`, `4509`, `2911` |
| `cases_diphtheria` | integer | `scale` | `printed_primary` | Заболѣли -> Дифтерия | Malades -> Diphtérie | Cases of acute contagious diseases: diphtheria (number) | — | 0 | `10025`, `9208`, `5728` |
| `cases_scarlet_fever` | integer | `scale` | `printed_primary` | Заболѣли -> Скарлатина | Malades -> Scarlatine | Cases of acute contagious diseases: scarlet fever (number) | — | 0 | `2956`, `3831`, `4056` |
| `cases_dysentery` | integer | `scale` | `printed_primary` | Заболѣли -> Дизентерия | Malades -> Dysenterie | Cases of acute contagious diseases: dysentery (number) | — | 0 | `235`, `1955`, `1466` |
| `cases_measles` | integer | `scale` | `printed_primary` | Заболѣли -> Брусница | Malades -> Rougeole | Cases of acute contagious diseases: measles (number) | — | 0 | `9073`, `11340`, `5858` |
| `cases_whooping_cough` | integer | `scale` | `printed_primary` | Заболѣли -> Лоша кашлица | Malades -> Coqueluche | Cases of acute contagious diseases: whooping cough (number) | — | 0 | `4537`, `4618`, `5908` |
| `cases_anthrax` | integer | `scale` | `printed_primary` | Заболѣли -> Синя пѫпка | Malades -> Pustule maligne | Cases of acute contagious diseases: malignant pustule / anthrax (number) | — | 0 | `909`, `837`, `995` |
| `cases_8_contagious_total` | integer | `scale` | `curator_derived` | — | — | Curator-derived sum of cases across the 8 acute contagious diseases in Table 3 (no total column printed) [D1: Sum of printed cases across the 8 acute contagious diseases tabulated in the yearbook panel] | — | 0 | `35070`, `36458`, `27013` |
| `deaths_typhus` | integer | `scale` | `printed_primary` | Умрѣли -> Петнисть тифъ | Décédés -> Typhus exanthématique | Deaths from acute contagious diseases: exanthematic typhus (number) | — | 0 | `25`, `17`, `12` |
| `deaths_typhoid_paratyphoid` | integer | `scale` | `printed_primary` | Умрѣли -> Коременъ тифъ и паратифъ | Décédés -> Fièvre typhoïde et paratyphoïde | Deaths from acute contagious diseases: typhoid fever and paratyphoid (number) | — | 0 | `566`, `359`, `252` |
| `deaths_diphtheria` | integer | `scale` | `printed_primary` | Умрѣли -> Дифтерия | Décédés -> Diphtérie | Deaths from acute contagious diseases: diphtheria (number) | — | 0 | `818`, `733`, `488` |
| `deaths_scarlet_fever` | integer | `scale` | `printed_primary` | Умрѣли -> Скарлатина | Décédés -> Scarlatine | Deaths from acute contagious diseases: scarlet fever (number) | — | 0 | `280`, `472`, `514` |
| `deaths_dysentery` | integer | `scale` | `printed_primary` | Умрѣли -> Дизентерия | Décédés -> Dysenterie | Deaths from acute contagious diseases: dysentery (number) | — | 0 | `50`, `228`, `168` |
| `deaths_measles` | integer | `scale` | `printed_primary` | Умрѣли -> Брусница | Décédés -> Rougeole | Deaths from acute contagious diseases: measles (number) | — | 0 | `52`, `46`, `41` |
| `deaths_whooping_cough` | integer | `scale` | `printed_primary` | Умрѣли -> Лоша кашлица | Décédés -> Coqueluche | Deaths from acute contagious diseases: whooping cough (number) | — | 0 | `223`, `166`, `283` |
| `deaths_anthrax` | integer | `scale` | `printed_primary` | Умрѣли -> Синя пѫпка | Décédés -> Pustule maligne | Deaths from acute contagious diseases: malignant pustule / anthrax (number) | — | 0 | `68`, `51`, `72` |
| `deaths_8_contagious_total` | integer | `scale` | `curator_derived` | — | — | Curator-derived sum of deaths across the 8 acute contagious diseases in Table 3 (no total column printed) [D1: Sum of printed deaths across the 8 acute contagious diseases tabulated in the yearbook panel] | — | 0 | `2082`, `2072`, `1830` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `1942_G34_p142_143_150` |

### 28. `datasets/01_national_time_series/tables/infra_01_transport_comms_1888_1941.csv` (`18` rows × `22` columns)
- **Standalone Codebook:** [`infra_01_transport_comms_1888_1941_codebook.md`](codebooks/01_national_time_series/infra_01_transport_comms_1888_1941_codebook.md) | **BG Title:** 1. Развитие на желѣзопѫтната мрежа въ България (p.487); 1. Станции и пощенски пѫтища (p.502); 5. Радиоапарати и радиоабонати въ края на 1941 година (p.504); 8. Телеграфни станции, мрежи и телеграми / 9. Приходи отъ пощи, телеграфи, телефони и радиоразпръскване по видъ (p.506) | **FR Title:** 1. Développement du réseau des chemins de fer en Bulgarie (p.487); 1. Stations et voies postales (p.502); 5. Appareils de radio et abonnés au radio à la fin de 1941 (p.504); 8. Stations télégraphiques, réseaux et télégrammes / 9. Recettes des postes, télégraphes, téléphones et radio-diffusion, par espèce (p.506)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1888`, `1911`, `1926` |
| `rail_std_total_km` | numeric | `scale` | `printed_primary` | Дължина на желѣзопѫтнитѣ линии въ експлоатация -> нормална широчина -> общо -> километри | Longueur des lignes en exploitation -> écartement normal -> total -> kilomètres | Length of railway lines in operation: standard gauge — total (kilometres) | SG 1942 p. 487 Table 1 reports pre-1934 railway lengths by fiscal year ending 31 March (1925/26-1932/33 mapped to end-year 1926-1933 in integer year); during the 1934 fiscal-to-calendar transition, 9-month calendar 1934 is stored on year=1934 (intermediate 1933/34 recorded in ARCHIVAL_FOOTNOTES.md). | 1 | `693.04`, `1934.166`, `2337.925` |
| `rail_std_state_km` | numeric | `scale` | `printed_primary` | Дължина на желѣзопѫтнитѣ линии въ експлоатация -> нормална широчина -> принадлежащи на държавата -> километри | Longueur des lignes en exploitation -> écartement normal -> appartenant à l'Etat -> kilomètres | Length of railway lines in operation: standard gauge belonging to the State (kilometres) | SG 1942 p. 487 Table 1 reports pre-1934 railway lengths by fiscal year ending 31 March (1925/26-1932/33 mapped to end-year 1926-1933 in integer year); during the 1934 fiscal-to-calendar transition, 9-month calendar 1934 is stored on year=1934 (intermediate 1933/34 recorded in ARCHIVAL_FOOTNOTES.md). | 1 | `337.523`, `1930.93`, `2297.379` |
| `rail_std_private_km` | numeric | `scale` | `printed_primary` | Дължина на желѣзопѫтнитѣ линии въ експлоатация -> нормална широчина -> принадлежащи на частни лица -> километри | Longueur des lignes en exploitation -> écartement normal -> appartenant à des particuliers -> kilomètres | Length of railway lines in operation: standard gauge belonging to private persons (kilometres) | SG 1942 p. 487 Table 1 reports pre-1934 railway lengths by fiscal year ending 31 March (1925/26-1932/33 mapped to end-year 1926-1933 in integer year); during the 1934 fiscal-to-calendar transition, 9-month calendar 1934 is stored on year=1934 (intermediate 1933/34 recorded in ARCHIVAL_FOOTNOTES.md). | 1 | `309.23`, `3.236`, `29.974` |
| `rail_narrow_km` | numeric | `scale` | `printed_primary` | Дължина на желѣзопѫтнитѣ линии въ експлоатация -> тѣснопѫтни -> километри | Longueur des lignes en exploitation -> voie étroite -> kilomètres | Length of railway lines in operation: narrow gauge (kilometres) | SG 1942 p. 487 Table 1 reports pre-1934 railway lengths by fiscal year ending 31 March (1925/26-1932/33 mapped to end-year 1926-1933 in integer year); during the 1934 fiscal-to-calendar transition, 9-month calendar 1934 is stored on year=1934 (intermediate 1933/34 recorded in ARCHIVAL_FOOTNOTES.md). | 1 | `0.0`, `412.9`, `474.6` |
| `post_stations` | integer | `scale` | `printed_primary` | Станции съ пощенска служба -> брой | Stations ayant un service postal -> nombre | Stations having a postal service (number) | — | 6 | `374`, `575`, `576` |
| `post_boxes` | integer | `scale` | `printed_primary` | Пощенски кутии -> брой | Boîtes postales -> nombre | Post boxes (number) | — | 6 | `3333`, `3436`, `3824` |
| `post_routes_km` | integer | `scale` | `printed_primary` | Пощенски пѫтища -> всичко -> километри | Voies postales -> total -> kilomètres | Postal routes — total (kilometres) | 1) Includes water postal routes (p.502: Включително воднитѣ пощенски пѫтища — Y compris les voies postales à eau) | 6 | `24910`, `21480`, `21551` |
| `post_dom_letters_1000` | integer | `scale` | `printed_primary` | Вѫтрешни прости -> писма (въ хиляди) | Correspondance intérieure simple -> lettres (en milliers) | Domestic letters posted (thousands) | — | 6 | `26401`, `16431`, `14422` |
| `post_dom_newspapers_1000` | integer | `scale` | `printed_primary` | Вѫтрешни прости -> вестници (въ хиляди) | Correspondance intérieure simple -> journaux (en milliers) | Domestic newspapers and periodicals posted (thousands) | — | 6 | `23653`, `76775`, `75443` |
| `tel_stations` | integer | `scale` | `printed_primary` | Станции съ телефонна служба (брой) | Stations ayant un service téléphonique (nombre) | Telephone stations (number) | — | 4 | `34`, `442`, `443` |
| `tel_subscribers` | integer | `scale` | `printed_primary` | Абонатни постове (брой) | Postes d'abonnés (nombre) | Telephone subscribers (number) | — | 5 | `17212`, `17373`, `17598` |
| `tel_wire_km` | integer | `scale` | `printed_primary` | Дължина на мрежитѣ -> Всичко -> жица (километри) | Longueur des réseaux -> Total -> fil conducteur (kilomètres) | Length of telephone wires (kilometres) | — | 4 | `11770`, `78732`, `89032` |
| `tel_local_calls_1000` | integer | `scale` | `printed_primary` | Между абонати (въ хиляди) | Entre abonnés (en milliers) | Local telephone calls (thousands) | — | 4 | `7126`, `49211`, `52547` |
| `tg_stations` | integer | `scale` | `printed_primary` | Станции съ телеграфна служба -> брой | Stations ayant un service télégraphique -> nombre | Stations having a telegraph service (number) | — | 6 | `374`, `512`, `509` |
| `tg_dom_sent_1000` | integer | `scale` | `printed_primary` | Подадени вѫтрешни телеграми -> всичко -> въ хиляди | Télégrammes intérieurs expédiés -> total -> en milliers | Domestic telegrams sent — total (thousands) | — | 6 | `1794`, `2421`, `2109` |
| `tg_intl_sent_1000` | integer | `scale` | `printed_primary` | Международни телеграми (включ. тия по радио) -> подадени -> всичко -> въ хиляди | Télégrammes internationaux (y compris ceux expédiés par radio) -> expédiés -> total -> en milliers | International telegrams (including radio) sent — total (thousands) | — | 6 | `207`, `177`, `137` |
| `tg_intl_rec_1000` | integer | `scale` | `printed_primary` | Международни телеграми (включ. тия по радио) -> получени -> всичко -> въ хиляди | Télégrammes internationaux (y compris ceux expédiés par radio) -> reçus -> total -> en milliers | International telegrams (including radio) received — total (thousands) | — | 6 | `214`, `187`, `150` |
| `radio_revenue_1000lv` | integer | `scale` | `printed_primary` | Приходи -> Радиоразпръскване (хиляди лева) | Recettes -> Radio-diffusion (milliers de leva) | Revenue from radio-broadcasting (thousand leva) | — | 12 | `6748`, `12170`, `15280` |
| `radio_subscribers_end` | integer | `scale` | `printed_primary` | Абонати -> Всичко | Abonnés -> Total | Radio subscribers at end of year (number) | — | 17 | `109367` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | * Даннитѣ се отнасятъ за Обединена България | * Les données se rapportent à la Bulgarie Unifiée | Curator flag for 1941 data referring to Unified Bulgaria | * Data refer to Unified Bulgaria (p.502, p.506) | 0 | `0`, `1` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `1942_G34_p487_502_504_506` |

### 29. `datasets/01_national_time_series/tables/justice_01_crime_1921_1941.csv` (`105` rows × `22` columns)
- **Standalone Codebook:** [`justice_01_crime_1921_1941_codebook.md`](codebooks/01_national_time_series/justice_01_crime_1921_1941_codebook.md) | **BG Title:** 1. Престѫпления по групи и години на извършване и осѫждане | **FR Title:** 1. Crimes et délits par groupes et par années de perpétration et de condamnation

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1921`, `1922`, `1923` |
| `crime_group` | string | `nominal` | `structural_key` | Общо по Наказателния законъ и по нарочнитѣ закони / Престѫпления противъ ... | Total général d'après le code pénal et les lois spéciales / Crimes et délits contre ... | Crime and misdemeanor group | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `state`, `persons`, `property` |
| `crimes_by_perp_year` | integer | `scale` | `printed_primary` | Престѫпления съ влѣзли въ законна сила присѫди -> споредъ времеизвършване на престѫпленията | Crimes et délits avec des jugements entrés en vigueur -> d'après le temps de la perpétration des crimes | Crimes and misdemeanors with judgments entered into force, by time of perpetration (number) | — | 0 | `892`, `1232`, `1235` |
| `crimes_by_conv_year` | integer | `scale` | `printed_primary` | Престѫпления съ влѣзли въ законна сила присѫди -> споредъ времето, когато присѫдитѣ сѫ влѣзли въ законна сила | Crimes et délits avec des jugements entrés en vigueur -> d'après le temps où les jugements sont entrés en vigueur | Crimes and misdemeanors with judgments entered into force, by time judgments entered into force (number) | — | 0 | `471`, `518`, `846` |
| `lag0_same_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ сѫщата година | Dont perpétrés -> pendant la même année | Of those, perpetrated during the same year (number) | — | 0 | `136`, `98`, `126` |
| `lag1_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 1 | Dont perpétrés -> pendant les années précédentes -> 1 | Of those, perpetrated 1 preceding year earlier (number) | — | 0 | `157`, `238`, `331` |
| `lag2_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 2 | Dont perpétrés -> pendant les années précédentes -> 2 | Of those, perpetrated 2 preceding years earlier (number) | — | 0 | `60`, `73`, `169` |
| `lag3_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 3 | Dont perpétrés -> pendant les années précédentes -> 3 | Of those, perpetrated 3 preceding years earlier (number) | — | 50 | `108`, `94`, `106` |
| `lag4_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 4 | Dont perpétrés -> pendant les années précédentes -> 4 | Of those, perpetrated 4 preceding years earlier (number) | — | 50 | `84`, `108`, `50` |
| `lag5_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 5 | Dont perpétrés -> pendant les années précédentes -> 5 | Of those, perpetrated 5 preceding years earlier (number) | — | 50 | `63`, `100`, `68` |
| `lag6_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 6 | Dont perpétrés -> pendant les années précédentes -> 6 | Of those, perpetrated 6 preceding years earlier (number) | — | 50 | `68`, `69`, `67` |
| `lag7_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 7 | Dont perpétrés -> pendant les années précédentes -> 7 | Of those, perpetrated 7 preceding years earlier (number) | — | 50 | `41`, `62`, `42` |
| `lag8_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 8 | Dont perpétrés -> pendant les années précédentes -> 8 | Of those, perpetrated 8 preceding years earlier (number) | — | 50 | `39`, `54`, `41` |
| `lag_other_yrs` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> други години | Dont perpétrés -> autres années | Of those, perpetrated in other years (number) | — | 0 | `118`, `109`, `220` |
| `attempts` | integer | `scale` | `printed_primary` | Опити за престѫпления | Tentatives faites en vue de perpétrer des crimes et délits | Attempts made to perpetrate crimes and misdemeanors (number) | — | 0 | `5`, `7`, `10` |
| `pop_mid_total` | integer | `scale` | `curator_derived` | — [not printed on pp.796-797] | — [not printed on pp.796-797] | Mid-year total population denominator (joined from demography_01) [D4: Joined mid-year total population denominator from demography_01_population_1881_1942.csv (not printed on SG 1942 pp. 796-797)] | — | 0 | `4897000`, `4998000`, `5101100` |
| `conv_rate_per100k` | numeric | `scale` | `curator_derived` | — | — | Curator-derived crimes by judgment year per 100,000 mid-year population [D2: 100000 * crimes_by_judgment_year / pop_mid_total] | — | 0 | `9.62`, `10.36`, `16.58` |
| `perp_rate_per100k` | numeric | `scale` | `curator_derived` | — | — | Curator-derived crimes by perpetration year per 100,000 mid-year population [D2: 100000 * crimes_by_perpetration_year / pop_mid_total] | — | 0 | `18.22`, `24.65`, `24.21` |
| `flag_right_censored_perp` | integer | `nominal` | `structural_key` | — | — | Curator flag for right-censored perpetration-year counts | — | 0 | `0`, `1` |
| `flag_post_1934_special_laws` | integer | `nominal` | `structural_key` | — | — | Curator flag for post-1934 special laws series break | — | 0 | `0`, `1` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator source note | — | 104 | `Original 1942 print discrepa...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `SG_1942_p796-797_pdf818-819` |

### 30. `datasets/01_national_time_series/tables/justice_02_prisons_1941.csv` (`24` rows × `18` columns)
- **Standalone Codebook:** [`justice_02_prisons_1941_codebook.md`](codebooks/01_national_time_series/justice_02_prisons_1941_codebook.md) | **BG Title:** 4. Затворени и задържани лица въ затворитѣ на 31. XII. 1941 споредъ наложенитѣ имъ наказания | **FR Title:** 4. Individus emprisonnés et détenus dans les prisons au 31. XII. 1941 d'après les peines infligées

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `snapshot_date` | string | `nominal` | `structural_key` | на 31. XII. 1941 | au 31. XII. 1941 | Snapshot date (31 December 1941) | — | 0 | `1941-12-31` |
| `prison_code` | string | `nominal` | `structural_key` | — | — | Curator identifier for prison city | — | 0 | `burgas`, `varna`, `vidin` |
| `prison_bg` | string | `nominal` | `structural_key` | Затвори въ градоветѣ | Prisons | Prisons in cities (Bulgarian) | — | 0 | `Бургас`, `Варна`, `Видин` |
| `prison_en` | string | `nominal` | `structural_key` | Затвори въ градоветѣ | Prisons | Prisons in cities (English) | — | 0 | `Burgas`, `Varna`, `Vidin` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Curator flag for prisons in WWII-annexed territories | — | 0 | `0`, `1` |
| `remand_total` | integer | `scale` | `printed_primary` | Подъ сѫдъ и следствие -> Общо | Sous inculpation et instruction -> Ensemble | Under trial and investigation — total (number) | — | 0 | `74`, `88`, `54` |
| `convicted_hard_labor` | integer | `scale` | `printed_primary` | Окончателно осѫдени -> Строгъ тъмниченъ затворъ -> Общо | Définitivement condamnés -> Travaux forcés -> Ensemble | Definitively sentenced: hard labor / rigorous imprisonment — total (number) | — | 0 | `102`, `128`, `109` |
| `convicted_reclusion` | integer | `scale` | `printed_primary` | Окончателно осѫдени -> Тъмниченъ затворъ -> Общо | Définitivement condamnés -> Réclusion -> Total | Definitively sentenced: reclusion — total (number) | — | 0 | `142`, `78`, `39` |
| `convicted_imprisonment` | integer | `scale` | `printed_primary` | Окончателно осѫдени -> Запиране -> Общо | Définitivement condamnés -> Emprisonnement -> Total | Definitively sentenced: detention / imprisonment — total (number) | — | 0 | `10`, `2`, `0` |
| `convicted_male` | integer | `scale` | `printed_primary` | Окончателно осѫдени -> Всичко -> м | Définitivement condamnés -> Total -> h | Definitively sentenced: total male (number) | — | 0 | `254`, `201`, `138` |
| `convicted_female` | integer | `scale` | `printed_primary` | Окончателно осѫдени -> Всичко -> ж | Définitivement condamnés -> Total -> f | Definitively sentenced: total female (number) | — | 0 | `0`, `7`, `10` |
| `convicted_total` | integer | `scale` | `printed_agg_rate` | Окончателно осѫдени -> Всичко -> об | Définitivement condamnés -> Total -> t | Definitively sentenced: total (number) | — | 0 | `254`, `208`, `148` |
| `all_male_adult` | integer | `scale` | `printed_primary` | Всичко -> Пълнолѣтни -> м | Total -> Majeurs d'âge -> h | Total prisoners: male adults (number) | — | 0 | `314`, `283`, `187` |
| `all_male_minor` | integer | `scale` | `printed_primary` | Всичко -> Непълнолѣтни -> м | Total -> Mineurs d'âge -> h | Total prisoners: male minors (number) | — | 0 | `14`, `3`, `0` |
| `all_female_adult` | integer | `scale` | `printed_primary` | Всичко -> Пълнолѣтни -> ж | Total -> Majeurs d'âge -> f | Total prisoners: female adults (number) | — | 0 | `0`, `9`, `15` |
| `all_female_minor` | integer | `scale` | `printed_primary` | Всичко -> Непълнолѣтни -> ж | Total -> Mineurs d'âge -> f | Total prisoners: female minors (number) | — | 0 | `0`, `1`, `3` |
| `grand_total` | integer | `scale` | `printed_agg_rate` | Всичко -> Общо | Total -> Total | Total prisoners — grand total (number) | — | 0 | `328`, `296`, `202` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `1942_G34_p814-815` |

### 31. `datasets/01_national_time_series/tables/labor_01_strikes_1922_1936.csv` (`15` rows × `28` columns)
- **Standalone Codebook:** [`labor_01_strikes_1922_1936_codebook.md`](codebooks/01_national_time_series/labor_01_strikes_1922_1936_codebook.md) | **BG Title:** 1. Обявени и свършени стачки презъ 1929 год. (SG 1931 p.252-253); Обявени и свършени стачки презъ 1933 год. (SG 1935 p.180-181) | **FR Title:** 1. Grèves déclarées et terminées en 1929 (SG 1931 p.252-253); Grèves déclarées et terminées en 1933 (SG 1935 p.180-181)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | — [from annual table titles] | — [from annual table titles] | Year | — | 0 | `1922`, `1923`, `1924` |
| `strikes_declared` | integer | `scale` | `printed_primary` | Обявени стачки -> брой | Grèves déclarées -> nombre | Strikes declared (number) | — | 0 | `190`, `59`, `0` |
| `establishments_affected` | integer | `scale` | `printed_primary` | Заведения, засегнати отъ стачкитѣ -> брой | Etablissements atteints par la grève -> nombre | Establishments affected by strikes (number) | — | 0 | `190`, `59`, `0` |
| `strike_days_calendar` | numeric | `scale` | `printed_primary` | Стачни дни -> календарни -> брой | Jours de grèves -> du calendrier -> nombre | Strike days: calendar days (number) | — | 0 | `3504.0`, `720.0`, `0.0` |
| `strike_days_work` | numeric | `scale` | `printed_primary` | Стачни дни -> работни -> брой | Jours de grèves -> du travail -> nombre | Strike days: work days (number) | — | 4 | `0.0`, `276.0`, `95.0` |
| `workers_in_estab` | integer | `scale` | `printed_primary` | Работници въ засегнатитѣ отъ стачкитѣ заведения -> брой | Ouvriers dans les établissements atteints par la grève -> nombre | Workers in establishments affected by strikes (number) | — | 0 | `16609`, `4073`, `0` |
| `strikers_total` | integer | `scale` | `printed_primary` | Стачници -> брой | Grévistes -> nombre | Strikers (number) | — | 0 | `15361`, `2640`, `0` |
| `non_strikers_stopped` | integer | `scale` | `printed_primary` | Нестачкуващи работници, спрѣли работа поради стачкитѣ -> брой | Ouvriers non grévistes ayant cessé le travail à cause des grèves -> nombre | Non-striking workers who ceased work due to strikes (number) | — | 4 | `0`, `32`, `22` |
| `full_success_strikes` | integer | `scale` | `printed_primary` | Стачки свършили съ пъленъ успѣхъ -> Обявени стачки -> брой | Grèves terminées par succès complet -> Grèves déclarées -> nombre | Strikes ended with full success: strikes declared (number) | — | 0 | `27`, `14`, `0` |
| `full_success_estab` | integer | `scale` | `printed_primary` | Стачки свършили съ пъленъ успѣхъ -> Засегнати заведения -> брой | Grèves terminées par succès complet -> Etablissements atteints -> nombre | Strikes ended with full success: establishments affected (number) | — | 0 | `27`, `14`, `0` |
| `full_success_strikers_start` | integer | `scale` | `printed_primary` | Стачки свършили съ пъленъ успѣхъ -> Стачници въ началото на стачката -> брой | Grèves terminées par succès complet -> Grévistes au commencement de la grève -> nombre | Strikes ended with full success: strikers at start of strike (number) | — | 0 | `1164`, `181`, `0` |
| `full_success_strikers_end` | integer | `scale` | `printed_primary` | Стачки свършили съ пъленъ успѣхъ -> Стачници при свършване на стачката -> брой | Grèves terminées par succès complet -> Grévistes à la fin de la grève -> nombre | Strikes ended with full success: strikers at end of strike (number) | — | 6 | `0`, `133`, `142` |
| `full_success_lost_days` | integer | `scale` | `printed_primary` | Стачки свършили съ пъленъ успѣхъ -> Загубени надници -> брой | Grèves terminées par succès complet -> Salaires perdus -> nombre | Strikes ended with full success: lost daily wages (number) | — | 2 | `0`, `192`, `515` |
| `full_success_lost_lv` | integer | `scale` | `printed_primary` | Стачки свършили съ пъленъ успѣхъ -> Загубени надници -> сума -> лв. | Grèves terminées par succès complet -> Salaires perdus -> somme -> lv. | Strikes ended with full success: lost wages amount (leva) | — | 2 | `0`, `9000`, `43675` |
| `partial_success_strikes` | integer | `scale` | `printed_primary` | Стачки свършили съ частиченъ успѣхъ -> Обявени стачки -> брой | Grèves terminées par succès partiel -> Grèves déclarées -> nombre | Strikes ended with partial success: strikes declared (number) | — | 0 | `100`, `15`, `0` |
| `partial_success_estab` | integer | `scale` | `printed_primary` | Стачки свършили съ частиченъ успѣхъ -> Засегнати заведения -> брой | Grèves terminées par succès partiel -> Etablissements atteints -> nombre | Strikes ended with partial success: establishments affected (number) | — | 1 | `100`, `15`, `0` |
| `partial_success_strikers_start` | integer | `scale` | `printed_primary` | Стачки свършили съ частиченъ успѣхъ -> Стачници въ началото на стачката -> брой | Grèves terminées par succès partiel -> Grévistes au commencement de la grève -> nombre | Strikes ended with partial success: strikers at start of strike (number) | — | 0 | `13018`, `1100`, `0` |
| `partial_success_strikers_end` | integer | `scale` | `printed_primary` | Стачки свършили съ частиченъ успѣхъ -> Стачници при свършване на стачката -> брой | Grèves terminées par succès partiel -> Grévistes à la fin de la grève -> nombre | Strikes ended with partial success: strikers at end of strike (number) | — | 4 | `0`, `49`, `14216` |
| `partial_success_lost_days` | integer | `scale` | `printed_primary` | Стачки свършили съ частиченъ успѣхъ -> Загубени надници -> брой | Grèves terminées par succès partiel -> Salaires perdus -> nombre | Strikes ended with partial success: lost daily wages (number) | — | 2 | `0`, `213`, `271` |
| `partial_success_lost_lv` | integer | `scale` | `printed_primary` | Стачки свършили съ частиченъ успѣхъ -> Загубени надници -> сума -> лв. | Grèves terminées par succès partiel -> Salaires perdus -> somme -> lv. | Strikes ended with partial success: lost wages amount (leva) | — | 2 | `0`, `6545`, `10550` |
| `failure_strikes` | integer | `scale` | `printed_primary` | Стачки свършили съ неуспѣхъ -> Обявени стачки -> брой | Grèves terminées par insuccès -> Grèves déclarées -> nombre | Strikes ended with failure: strikes declared (number) | — | 0 | `63`, `30`, `0` |
| `failure_estab` | integer | `scale` | `printed_primary` | Стачки свършили съ неуспѣхъ -> Засегнати заведения -> брой | Grèves terminées par insuccès -> Etablissements atteints -> nombre | Strikes ended with failure: establishments affected (number) | — | 0 | `63`, `30`, `0` |
| `failure_strikers_start` | integer | `scale` | `printed_primary` | Стачки свършили съ неуспѣхъ -> Стачници въ началото на стачката -> брой | Grèves terminées par insuccès -> Grévistes au commencement de la grève -> nombre | Strikes ended with failure: strikers at start of strike (number) | — | 0 | `972`, `1231`, `0` |
| `failure_strikers_end` | integer | `scale` | `printed_primary` | Стачки свършили съ неуспѣхъ -> Стачници при свършване на стачката -> брой | Grèves terminées par insuccès -> Grévistes à la fin de la grève -> nombre | Strikes ended with failure: strikers at end of strike (number) | — | 4 | `0`, `370`, `430` |
| `failure_lost_days` | numeric | `scale` | `printed_primary` | Стачки свършили съ неуспѣхъ -> Загубени надници -> брой | Grèves terminées par insuccès -> Salaires perdus -> nombre | Strikes ended with failure: lost daily wages (number) | — | 2 | `0.0`, `1806.0`, `56733.0` |
| `failure_lost_lv` | integer | `scale` | `printed_primary` | Стачки свършили съ неуспѣхъ -> Загубени надници -> сума -> лв. | Grèves terminées par insuccès -> Salaires perdus -> somme -> lv. | Strikes ended with failure: lost wages amount (leva) | — | 2 | `0`, `119530`, `2519626` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `1931_G23_p252-253`, `1931_G23_p252_fn18`, `1935_G27_p180-181` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator source note | — | 0 | `Total lost wages across all ...`, `Footnote 18 explicitly state...`, `Outcome/estab incomplete for...` |

### 32. `datasets/01_national_time_series/tables/labor_02_work_accidents_1937_1941.csv` (`9` rows × `15` columns)
- **Standalone Codebook:** [`labor_02_work_accidents_1937_1941_codebook.md`](codebooks/01_national_time_series/labor_02_work_accidents_1937_1941_codebook.md) | **BG Title:** 1. Злополуки презъ 1941 година по естество, изгубени надници, изходъ и стопанска дейность на заведенията | **FR Title:** 1. Accidents du travail en 1941 d'après la nature et les suites des accidents, les journées de travail perdues et l'activité économique des établissements

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | — [from annual table titles] | — [from annual table titles] | Year | — | 0 | `1937`, `1938`, `1939` |
| `includes_state_railways` | integer | `scale` | `structural_key` | — | — | Curator indicator for whether State Railways are included | — | 0 | `0`, `1` |
| `accidents_total` | integer | `scale` | `printed_primary` | Всичко злополуки | Total des accidents | Total accidents (number) | — | 0 | `5880`, `7069`, `7644` |
| `nature_death` | integer | `scale` | `printed_primary` | Естество на злополукитѣ -> смърть -> случаи | Nature des accidents -> mort -> cas | Nature of accidents: death (cases) | — | 0 | `105`, `99`, `106` |
| `nature_severe_injury` | integer | `scale` | `printed_primary` | Естество на злополукитѣ -> тежко нараняване -> случаи | Nature des accidents -> blessure légère [print swap with blessure grave] -> cas | Nature of accidents: severe injury (cases; French label swapped in 1942 print) | — | 0 | `517`, `713`, `752` |
| `nature_light_injury` | integer | `scale` | `printed_primary` | Естество на злополукитѣ -> леко нараняване -> случаи | Nature des accidents -> blessure grave [print swap with blessure légère] -> cas | Nature of accidents: light injury (cases; French label swapped in 1942 print) | — | 0 | `5257`, `6250`, `6779` |
| `nature_illness` | integer | `scale` | `printed_primary` | Естество на злополукитѣ -> заболяване -> случаи | Nature des accidents -> maladies -> cas | Nature of accidents: illness (cases) | — | 0 | `1`, `7`, `2` |
| `lost_work_days` | integer | `scale` | `printed_primary` | Изгубени надници -> дни -> брой | Journées de travail perdues -> jours -> nombre | Lost work-days — days (number) | — | 0 | `84947`, `108940`, `117960` |
| `lost_wages_lv` | integer | `scale` | `printed_primary` | Изгубени надници -> сума -> лева | Journées de travail perdues -> somme -> leva | Lost daily wages — amount (leva) | — | 0 | `3995127`, `5443495`, `6094048` |
| `outcome_death` | integer | `scale` | `printed_primary` | Изходъ на злополукитѣ -> смърть -> случаи | Suites des accidents -> mort -> cas | Outcome of accidents: death (cases) | — | 0 | `146`, `154`, `162` |
| `outcome_full_incapacity` | integer | `scale` | `printed_primary` | Изходъ на злополукитѣ -> пълна неработоспособность -> случаи | Suites des accidents -> complète incapacité de travail -> cas | Outcome of accidents: complete incapacity to work (cases) | — | 0 | `9`, `4`, `6` |
| `outcome_partial_incapacity` | integer | `scale` | `printed_primary` | Изходъ на злополукитѣ -> полуработоспособность -> случаи | Suites des accidents -> demi-capacité de travail -> cas | Outcome of accidents: half work capacity / partial incapacity (cases) | — | 0 | `69`, `129`, `136` |
| `outcome_full_recovery` | integer | `scale` | `printed_primary` | Изходъ на злополукитѣ -> възстановена пълна работоспособность -> случаи | Suites des accidents -> capacité complète de travail -> cas | Outcome of accidents: restored full work capacity (cases) | — | 0 | `5656`, `6782`, `7342` |
| `outcome_unspecified` | integer | `scale` | `printed_primary` | Изходъ на злополукитѣ -> непоказано -> случаи | Suites des accidents -> non déclaré -> cas | Outcome of accidents: not declared (cases) | — | 0 | `0`, `49` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `1942_G34_p441` |

### 33. `datasets/01_national_time_series/tables/labor_03_industrial_wages_sex_age_1937_1941.csv` (`5` rows × `23` columns)
- **Standalone Codebook:** [`labor_03_industrial_wages_sex_age_1937_1941_codebook.md`](codebooks/01_national_time_series/labor_03_industrial_wages_sex_age_1937_1941_codebook.md) | **BG Title:** 1. Брутни срѣдни дневни заплати на индустриалнитѣ работници по години, полъ, възрастови групи и видове стопанска дейность | **FR Title:** 1. Salaires moyens bruts par jour des ouvriers industriels par années, sexe, groupes d'âge et espèces d'activité économique

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Срѣдна за януарий и юлий -> 1937..1941 | Moyenne pour janvier et juillet -> 1937..1941 | Year (column headers in source table) | — | 0 | `1937`, `1938`, `1939` |
| `wage_over18_male_lv` | numeric | `scale` | `printed_agg_rate` | Общо за мини, кариери, солници и преработка на материали -> Работници надъ 18 години -> Плащани на време (за день) -> м -> Срѣдно за януарий и юлий (лева) | Ensemble des mines, carrières, salines et transformation de matériaux -> Ouvriers de plus de 18 ans -> à l'unité de temps (par jour) -> h -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): all industries, workers over 18 years, paid by time (per day), male (leva) | — | 0 | `54.88`, `56.48`, `58.64` |
| `wage_over18_female_lv` | numeric | `scale` | `printed_agg_rate` | Общо за мини, кариери, солници и преработка на материали -> Работници надъ 18 години -> Плащани на време (за день) -> ж -> Срѣдно за януарий и юлий (лева) | Ensemble des mines, carrières, salines et transformation de matériaux -> Ouvriers de plus de 18 ans -> à l'unité de temps (par jour) -> f -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): all industries, workers over 18 years, paid by time (per day), female (leva) | — | 0 | `40.88`, `43.68`, `43.52` |
| `wage_over18_total_lv` | numeric | `scale` | `printed_agg_rate` | Общо за мини, кариери, солници и преработка на материали -> Работници надъ 18 години -> Плащани на време (за день) -> м ж -> Срѣдно за януарий и юлий (лева) | Ensemble des mines, carrières, salines et transformation de matériaux -> Ouvriers de plus de 18 ans -> à l'unité de temps (par jour) -> h f -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): all industries, workers over 18 years, paid by time (per day), male and female total (leva) | — | 0 | `47.2`, `49.52`, `50.48` |
| `wage_18_and_under_male_lv` | numeric | `scale` | `printed_agg_rate` | Общо за мини, кариери, солници и преработка на материали -> Работници до 18 години включително -> Плащани на време (за день) -> м -> Срѣдно за януарий и юлий (лева) | Ensemble des mines, carrières, salines et transformation de matériaux -> Ouvriers jusqu'à 18 ans inclus -> à l'unité de temps (par jour) -> h -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): all industries, workers up to 18 years inclusive, paid by time (per day), male (leva) | — | 0 | `27.68`, `27.04`, `28.88` |
| `wage_18_and_under_female_lv` | numeric | `scale` | `printed_agg_rate` | Общо за мини, кариери, солници и преработка на материали -> Работници до 18 години включително -> Плащани на време (за день) -> ж -> Срѣдно за януарий и юлий (лева) | Ensemble des mines, carrières, salines et transformation de matériaux -> Ouvriers jusqu'à 18 ans inclus -> à l'unité de temps (par jour) -> f -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): all industries, workers up to 18 years inclusive, paid by time (per day), female (leva) | — | 0 | `27.52`, `30.8`, `31.84` |
| `wage_18_and_under_total_lv` | numeric | `scale` | `printed_agg_rate` | Общо за мини, кариери, солници и преработка на материали -> Работници до 18 години включително -> Плащани на време (за день) -> м ж -> Срѣдно за януарий и юлий (лева) | Ensemble des mines, carrières, salines et transformation de matériaux -> Ouvriers jusqu'à 18 ans inclus -> à l'unité de temps (par jour) -> h f -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): all industries, workers up to 18 years inclusive, paid by time (per day), male and female total (leva) | — | 0 | `27.6`, `29.52`, `30.88` |
| `wage_all_male_lv` | numeric | `scale` | `printed_agg_rate` | Общо за мини, кариери, солници и преработка на материали -> Общо за дветѣ възрастови групи -> Плащани на време (за день) -> м -> Срѣдно за януарий и юлий (лева) | Ensemble des mines, carrières, salines et transformation de matériaux -> Ensemble des deux groupes d'âge -> à l'unité de temps (par jour) -> h -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): all industries, both age groups, paid by time (per day), male (leva) | — | 0 | `52.8`, `54.24`, `56.56` |
| `wage_all_female_lv` | numeric | `scale` | `printed_agg_rate` | Общо за мини, кариери, солници и преработка на материали -> Общо за дветѣ възрастови групи -> Плащани на време (за день) -> ж -> Срѣдно за януарий и юлий (лева) | Ensemble des mines, carrières, salines et transformation de matériaux -> Ensemble des deux groupes d'âge -> à l'unité de temps (par jour) -> f -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): all industries, both age groups, paid by time (per day), female (leva) | — | 0 | `38.96`, `42.24`, `42.88` |
| `wage_all_total_lv` | numeric | `scale` | `printed_agg_rate` | Общо за мини, кариери, солници и преработка на материали -> Общо за дветѣ възрастови групи -> Плащани на време (за день) -> м ж -> Срѣдно за януарий и юлий (лева) | Ensemble des mines, carrières, salines et transformation de matériaux -> Ensemble des deux groupes d'âge -> à l'unité de temps (par jour) -> h f -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): all industries, both age groups, paid by time (per day), male and female total (leva) | — | 0 | `44.88`, `47.52`, `49.04` |
| `wage_coal_time_male_lv` | numeric | `scale` | `printed_agg_rate` | Каменовѫглени мини -> Работници надъ 18 години -> Общо подземни и надземни -> Плащани на време (за день) -> Общо -> м -> Срѣдно за януарий и юлий (лева) | Mines de houille -> Ouvriers de plus de 18 ans -> Ensemble des ouvriers travaillant à la surface de la terre et au sous-sol -> à l'unité de temps (par jour) -> Total -> h -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): coal mines (over 18, underground and surface total), paid by time (per day), male (leva) | — | 0 | `54.8`, `56.24`, `63.92` |
| `wage_coal_piece_male_lv` | numeric | `scale` | `printed_agg_rate` | Каменовѫглени мини -> Работници надъ 18 години -> Общо подземни и надземни -> Плащани на парче (за день) -> Общо -> м -> Срѣдно за януарий и юлий (лева) | Mines de houille -> Ouvriers de plus de 18 ans -> Ensemble des ouvriers travaillant à la surface de la terre et au sous-sol -> à la tâche (par jour) -> Total -> h -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): coal mines (over 18, underground and surface total), paid by piece (per day), male (leva) | — | 0 | `71.41`, `66.98`, `78.14` |
| `wage_metallurgy_male_lv` | numeric | `scale` | `printed_agg_rate` | Металургия, производство на метални издѣлия -> Работници надъ 18 години -> Плащани на време (за день) -> Общо -> м -> Срѣдно за януарий и юлий (лева) | Métallurgie, ouvrages en métaux -> Ouvriers de plus de 18 ans -> à l'unité de temps (par jour) -> Total -> h -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): metallurgy (over 18), paid by time (per day), male (leva) | — | 0 | `58.96`, `59.44`, `59.12` |
| `wage_cotton_male_lv` | numeric | `scale` | `printed_agg_rate` | Предене и тъкане на памукъ -> Общо за дветѣ възрастови групи -> Плащани на време (за день) -> м -> Срѣдно за януарий и юлий (лева) | Filature et tissage du coton -> Ensemble des deux groupes d'âge -> à l'unité de temps (par jour) -> h -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): cotton spinning and weaving, both age groups, paid by time (per day), male (leva) | — | 0 | `50.24`, `53.36`, `55.28` |
| `wage_cotton_female_lv` | numeric | `scale` | `printed_agg_rate` | Предене и тъкане на памукъ -> Общо за дветѣ възрастови групи -> Плащани на време (за день) -> ж -> Срѣдно за януарий и юлий (лева) | Filature et tissage du coton -> Ensemble des deux groupes d'âge -> à l'unité de temps (par jour) -> f -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): cotton spinning and weaving, both age groups, paid by time (per day), female (leva) | — | 0 | `35.44`, `40.16`, `39.84` |
| `wage_cotton_total_lv` | numeric | `scale` | `printed_agg_rate` | Предене и тъкане на памукъ -> Общо за дветѣ възрастови групи -> Плащани на време (за день) -> м ж -> Срѣдно за януарий и юлий (лева) | Filature et tissage du coton -> Ensemble des deux groupes d'âge -> à l'unité de temps (par jour) -> h f -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): cotton spinning and weaving, both age groups, paid by time (per day), male and female total (leva) | — | 0 | `38.64`, `43.04`, `43.28` |
| `wage_tobacco_wh_male_lv` | numeric | `scale` | `printed_agg_rate` | Общо въ тютюневитѣ складове -> м -> Срѣдна за януарий и юлий (лева) | Ensemble des entrepôts de tabac -> h -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): tobacco warehouses, male (leva) | — | 0 | `46.48`, `68.88`, `70.08` |
| `wage_tobacco_wh_female_lv` | numeric | `scale` | `printed_agg_rate` | Общо въ тютюневитѣ складове -> ж -> Срѣдна за януарий и юлий (лева) | Ensemble des entrepôts de tabac -> f -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): tobacco warehouses, female (leva) | — | 0 | `47.76`, `51.44`, `53.36` |
| `wage_tobacco_wh_total_lv` | numeric | `scale` | `printed_agg_rate` | Общо въ тютюневитѣ складове -> м ж -> Срѣдна за януарий и юлий (лева) | Ensemble des entrepôts de tabac -> h f -> Moyenne pour janvier et juillet (leva) | Gross average daily wage (Jan and Jul): tobacco warehouses, male and female total (leva) | — | 0 | `52.4`, `56.16`, `58.72` |
| `female_to_male_wage_pct_all` | numeric | `scale` | `curator_derived` | — | — | Curator-derived female-to-male gross average daily wage ratio for all ages (percent) [D2: 100 * gross_daily_wage_female_all / gross_daily_wage_male_all] | — | 0 | `73.79`, `77.88`, `75.81` |
| `female_to_male_wage_pct_over18` | numeric | `scale` | `curator_derived` | — | — | Curator-derived female-to-male gross average daily wage ratio for workers over 18 years (percent) [D2: 100 * gross_daily_wage_female_over18 / gross_daily_wage_male_over18] | — | 0 | `74.49`, `77.34`, `74.22` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator source note | — | 3 | `Tobacco warehouses total (52...`, `July 1941 observed industria...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `SG_1942_p418_420_425-426_pdf...` |

### 34. `datasets/01_national_time_series/tables/politics_01_elections_1903_1940.csv` (`15` rows × `22` columns)
- **Standalone Codebook:** [`politics_01_elections_1903_1940_codebook.md`](codebooks/01_national_time_series/politics_01_elections_1903_1940_codebook.md) | **BG Title:** 1. Гласували лица и избиратели по изборни години | **FR Title:** 1. Votants et électeurs par années électorales

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `election_date` | string | `nominal` | `structural_key` | Дата на изборитѣ | Date des élections | Date of elections | — | 0 | `19.X.1903`, `25.V.1908`, `5.VI.1911` |
| `year` | integer | `scale` | `structural_key` | — | — | Election year | — | 0 | `1903`, `1908`, `1911` |
| `assembly` | string | `nominal` | `structural_key` | Народни събрания | Assemblées nationales | National Assemblies | — | 0 | `XIII`, `XIV`, `V Grand` |
| `deputies` | integer | `scale` | `printed_primary` | Народни представители | Députés | Deputies (number) | — | 0 | `189`, `203`, `426` |
| `voters_urban` | integer | `scale` | `printed_primary` | Гласували лица -> въ градскитѣ общини | Votants -> des communes urbaines | Persons who voted — in urban communes (number) | — | 0 | `81875`, `96097`, `100589` |
| `voters_rural` | integer | `scale` | `printed_primary` | Гласували лица -> въ селскитѣ общини | Votants -> des communes rurales | Persons who voted — in rural communes (number) | — | 0 | `263807`, `371510`, `456193` |
| `voters_total` | integer | `scale` | `printed_agg_rate` | Гласували лица -> всичко | Votants -> total | Persons who voted — total (number) | — | 0 | `345682`, `467607`, `556782` |
| `electors_urban` | integer | `scale` | `printed_primary` | Избиратели -> въ градскитѣ общини | Electeurs -> des communes urbaines | Electors — in urban communes (number) | — | 0 | `187235`, `207302`, `222768` |
| `electors_rural` | integer | `scale` | `printed_primary` | Избиратели -> въ селскитѣ общини | Electeurs -> des communes rurales | Electors — in rural communes (number) | — | 0 | `652370`, `724331`, `808042` |
| `electors_total` | integer | `scale` | `printed_agg_rate` | Избиратели -> всичко | Electeurs -> total | Electors — total (number) | — | 0 | `839605`, `931633`, `1030810` |
| `sections` | integer | `scale` | `printed_primary` | Избирателни секции | Sections électorales | Electoral sections (number) | — | 0 | `374`, `399`, `2252` |
| `pop_urban` | integer | `scale` | `printed_primary` | Население -> въ градскитѣ общини | Population -> des communes urbaines | Population — in urban communes (number) | — | 0 | `780440`, `822998`, `883728` |
| `pop_rural` | integer | `scale` | `printed_primary` | Население -> въ селскитѣ общини | Population -> des communes rurales | Population — in rural communes (number) | — | 0 | `3081810`, `3341439`, `3500731` |
| `pop_total` | integer | `scale` | `printed_agg_rate` | Население -> всичко | Population -> total | Population — total (number) | — | 0 | `3862250`, `4164437`, `4384459` |
| `electors_per_deputy` | integer | `scale` | `printed_agg_rate` | Избиратели срѣдно на единъ народенъ представитель | Electeurs en moyenne par député | Electors on average per deputy | — | 0 | `4442`, `4589`, `2420` |
| `turnout_urban_pct` | numeric | `scale` | `printed_agg_rate` | Гласували на 100 избиратели voir a) -> въ градскитѣ общини | Votants sur 100 électeurs -> des communes urbaines | Voters per 100 electors — in urban communes | — | 0 | `43.7`, `46.4`, `45.2` |
| `turnout_rural_pct` | numeric | `scale` | `printed_agg_rate` | Гласували на 100 избиратели voir a) -> въ селскитѣ общини | Votants sur 100 électeurs -> des communes rurales | Voters per 100 electors — in rural communes | — | 0 | `40.4`, `51.3`, `56.5` |
| `turnout_total_pct` | numeric | `scale` | `printed_agg_rate` | Гласували на 100 избиратели voir a) -> общо | Votants sur 100 électeurs -> total | Voters per 100 electors — total | — | 0 | `41.2`, `50.2`, `54.0` |
| `pop_per_section` | integer | `scale` | `printed_agg_rate` | На 1 избирателна секция b) -> жители | Par section électorale -> habitants | Inhabitants per 1 electoral section | — | 0 | `10327`, `10437`, `1947` |
| `electors_per_section` | integer | `scale` | `printed_agg_rate` | На 1 избирателна секция b) -> избиратели | Par section électorale -> électeurs | Electors per 1 electoral section | — | 0 | `2245`, `2335`, `458` |
| `flag_women_suffrage_partial` | integer | `nominal` | `structural_key` | — | — | Curator flag for elections with partial women's suffrage | — | 0 | `0`, `1` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `SG_1942_p776_pdf798` |

### 35. `datasets/01_national_time_series/tables/state_01_pensions_social_insurance_1926_1941.csv` (`16` rows × `41` columns)
- **Standalone Codebook:** [`state_01_pensions_social_insurance_1926_1941_codebook.md`](codebooks/01_national_time_series/state_01_pensions_social_insurance_1926_1941_codebook.md) | **BG Title:** 1. Пенсии за изслужено време и държавни пенсии (p.718); В. Фондъ Обществени осигуровки — 1. Пенсии / 2. Приходи на Фонда / [3. Разходи на Фонда] (p.721) | **FR Title:** 1. Pensions de retraite et pensions de l'Etat (p.718); B. Fonds Assurances sociales — 1. Pensions / 2. Revenus du Fonds / [3. Dépenses du Fonds] (p.721)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | 0 | `1926`, `1927`, `1928` |
| `socins_fiscal_period` | string | `nominal` | `structural_key` | Години | Années | Social Insurance Fund fiscal period | — | 1 | `1926/27`, `1927/28`, `1928/29` |
| `ret_pensions_n` | integer | `scale` | `printed_primary` | Пенсии за изслужено време -> брой [секция Общо — Ensemble, p.718] | Pensions de retraite -> nombre (Pensions personnelles + héréditaires) | Retirement pensions (for years of service) — personal plus hereditary (number) | — | 1 | `27291`, `32837`, `36666` |
| `ret_pensions_1000_lv` | integer | `scale` | `printed_primary` | Пенсии за изслужено време -> 1000 лв. [секция Общо — Ensemble, p.718] | Pensions de retraite -> 1000 lv. (Pensions personnelles + héréditaires) | Retirement pensions (for years of service) — personal plus hereditary (thousand leva) | — | 1 | `573712`, `698264`, `777940` |
| `state_war_invalid_n` | integer | `scale` | `printed_primary` | Държавни пенсии -> Военно-инвалидни -> брой [секция Общо — Ensemble, p.718] | Pensions de l'Etat -> Pour invalides militaires -> nombre (personnelles + héréditaires) | State pensions: for military invalids — personal plus hereditary (number) | — | 1 | `99621`, `97764`, `101891` |
| `state_war_invalid_1000_lv` | integer | `scale` | `printed_primary` | Държавни пенсии -> Военно-инвалидни -> 1000 лв. [секция Общо — Ensemble, p.718] | Pensions de l'Etat -> Pour invalides militaires -> 1000 lv. (personnelles + héréditaires) | State pensions: for military invalids — personal plus hereditary (thousand leva) | — | 1 | `365796`, `355589`, `378667` |
| `state_civil_invalid_n` | integer | `scale` | `printed_primary` | Държавни пенсии -> Гражданско-инвалидни* -> брой [секция Общо — Ensemble, p.718] | Pensions de l'Etat -> Pour invalides civils * -> nombre (personnelles + héréditaires) | State pensions: for civil invalids — personal plus hereditary (number) | — | 1 | `1627`, `1758`, `1890` |
| `state_civil_invalid_1000_lv` | integer | `scale` | `printed_primary` | Държавни пенсии -> Гражданско-инвалидни* -> 1000 лв. [секция Общо — Ensemble, p.718] | Pensions de l'Etat -> Pour invalides civils * -> 1000 lv. (personnelles + héréditaires) | State pensions: for civil invalids — personal plus hereditary (thousand leva) | — | 1 | `5327`, `5900`, `11024` |
| `state_militia_volunteer_n` | integer | `scale` | `printed_primary` | Държавни пенсии -> Опълченски и поборнически -> брой [секция Общо — Ensemble, p.718] | Pensions de l'Etat -> Pour miliciens et volontaires -> nombre (personnelles + héréditaires) | State pensions: for militiamen and volunteers (Opalchentsi and Pobornitsi) — personal plus hereditary (number) | — | 1 | `1337`, `1301`, `1250` |
| `state_militia_volunteer_1000_lv` | integer | `scale` | `printed_primary` | Държавни пенсии -> Опълченски и поборнически -> 1000 лв. [секция Общо — Ensemble, p.718] | Pensions de l'Etat -> Pour miliciens et volontaires -> 1000 lv. (personnelles + héréditaires) | State pensions: for militiamen and volunteers (Opalchentsi and Pobornitsi) — personal plus hereditary (thousand leva) | — | 1 | `19019`, `18366`, `17386` |
| `state_national_n` | integer | `scale` | `printed_primary` | Държавни пенсии -> Народни -> брой [секция Общо — Ensemble, p.718] | Pensions de l'Etat -> Pensions nationales -> nombre (personnelles + héréditaires) | State pensions: national pensions — personal plus hereditary (number) | — | 1 | `127`, `130`, `128` |
| `state_national_1000_lv` | integer | `scale` | `printed_primary` | Държавни пенсии -> Народни -> 1000 лв. [секция Общо — Ensemble, p.718] | Pensions de l'Etat -> Pensions nationales -> 1000 lv. (personnelles + héréditaires) | State pensions: national pensions — personal plus hereditary (thousand leva) | — | 1 | `2040`, `2075`, `2255` |
| `state_state_invalid_n` | integer | `scale` | `printed_primary` | Държавни пенсии -> Държавно-инвалидни* -> брой [секция Общо — Ensemble, p.718] | Pensions de l'Etat -> Pour invalides d'Etat* -> nombre (personnelles + héréditaires) | State pensions: for state invalids — personal plus hereditary (number) | — | 1 | `43`, `41`, `39` |
| `state_state_invalid_1000_lv` | integer | `scale` | `printed_primary` | Държавни пенсии -> Държавно-инвалидни* -> 1000 лв. [секция Общо — Ensemble, p.718] | Pensions de l'Etat -> Pour invalides d'Etat* -> 1000 lv. (personnelles + héréditaires) | State pensions: for state invalids — personal plus hereditary (thousand leva) | — | 1 | `567`, `542`, `523` |
| `state_pensions_total_n` | integer | `scale` | `printed_primary` | Държавни пенсии -> Всичко -> брой [секция Общо — Ensemble, p.718] | Pensions de l'Etat -> Total -> nombre (personnelles + héréditaires) | State pensions: total — personal plus hereditary (number) | — | 1 | `102755`, `100994`, `105198` |
| `state_pensions_total_1000_lv` | integer | `scale` | `printed_primary` | Държавни пенсии -> Всичко -> 1000 лв. [секция Общо — Ensemble, p.718] | Pensions de l'Etat -> Total -> 1000 lv. (personnelles + héréditaires) | State pensions: total — personal plus hereditary (thousand leva) | — | 1 | `392749`, `382472`, `409855` |
| `socins_pensions_personal_n` | integer | `scale` | `printed_primary` | Фондъ Обществени осигуровки -> Пенсии -> Всичко -> лични -> брой | Fonds Assurances sociales -> Pensions -> Total -> personnelles -> nom. | Social Insurance Fund pensions: total personal pensions (number) | — | 2 | `392`, `488`, `590` |
| `socins_pensions_personal_1000_lv` | integer | `scale` | `printed_primary` | Фондъ Обществени осигуровки -> Пенсии -> Всичко -> лични -> 1000 лв. | Fonds Assurances sociales -> Pensions -> Total -> personnelles -> 1000 lv. | Social Insurance Fund pensions: total personal pensions (thousand leva) | — | 2 | `1138`, `1566`, `5377` |
| `socins_pensions_survivor_n` | integer | `scale` | `printed_primary` | Фондъ Обществени осигуровки -> Пенсии -> Всичко -> наследствени -> брой | Fonds Assurances sociales -> Pensions -> Total -> héréditaires -> nom. | Social Insurance Fund pensions: total hereditary (survivor) pensions (number) | — | 2 | `323`, `410`, `464` |
| `socins_pensions_survivor_1000_lv` | integer | `scale` | `printed_primary` | Фондъ Обществени осигуровки -> Пенсии -> Всичко -> наследствени -> 1000 лв. | Fonds Assurances sociales -> Pensions -> Total -> héréditaires -> 1000 lv. | Social Insurance Fund pensions: total hereditary (survivor) pensions (thousand leva) | — | 2 | `1436`, `1977`, `6860` |
| `socins_contrib_accident_1000_lv` | integer | `scale` | `printed_primary` | Вноски отъ работодатели и осигурени лица на осигуровки -> злополука (хиляди лева) | Versements faits par des patrons et personnes assurées, pour assurances -> accident (milliers de leva) | Social Insurance Fund revenues: contributions by employers and insured persons for accident insurance (thousand leva) | — | 1 | `135`, `245`, `2735` |
| `socins_contrib_illness_maternity_1000_lv` | integer | `scale` | `printed_primary` | Вноски отъ работодатели и осигурени лица на осигуровки -> болесть и майчинство (хиляди лева) | Versements faits par des patrons et personnes assurées, pour assurances -> maladies et maternité (milliers de leva) | Social Insurance Fund revenues: contributions by employers and insured persons for illness and maternity insurance (thousand leva) | — | 1 | `29523`, `29471`, `40811` |
| `socins_contrib_invalidity_oldage_1000_lv` | integer | `scale` | `printed_primary` | Вноски отъ работодатели и осигурени лица на осигуровки -> инвалидность и старость (хиляди лева) | Versements faits par des patrons et personnes assurées, pour assurances -> invalidité et vieillesse (milliers de leva) | Social Insurance Fund revenues: contributions by employers and insured persons for invalidity and old-age insurance (thousand leva) | — | 1 | `26680`, `27065`, `35611` |
| `socins_contrib_unemployment_1000_lv` | integer | `scale` | `printed_primary` | Вноски отъ работодатели и осигурени лица на осигуровки -> безработица (хиляди лева) | Versements faits par des patrons et personnes assurées, pour assurances -> chômage (milliers de leva) | Social Insurance Fund revenues: contributions by employers and insured persons for unemployment insurance (thousand leva) | — | 1 | `8773`, `9343`, `12788` |
| `socins_contrib_total_1000_lv` | integer | `scale` | `printed_primary` | Вноски отъ работодатели и осигурени лица на осигуровки -> общо (хиляди лева) | Versements faits par des patrons et personnes assurées, pour assurances -> total (milliers de leva) | Social Insurance Fund revenues: contributions by employers and insured persons — total (thousand leva) | — | 1 | `65111`, `66124`, `91945` |
| `socins_state_contrib_1000_lv` | integer | `scale` | `printed_primary` | Приходи на Фонда -> Вноски на държавата (хиляди лева) | Revenus du Fonds -> Versements de l'Etat (milliers de leva) | Social Insurance Fund revenues: State contributions / payments (thousand leva) | — | 1 | `0`, `32000`, `11500` |
| `socins_capital_interest_1000_lv` | integer | `scale` | `printed_primary` | Приходи на Фонда -> Лихви на капитала (хиляди лева) | Revenus du Fonds -> Intérêts du capital (milliers de leva) | Social Insurance Fund revenues: interest on capital (thousand leva) | — | 5 | `23985`, `29921`, `32709` |
| `socins_other_rev_1000_lv` | integer | `scale` | `printed_primary` | Приходи на Фонда -> Други (хиляди лева) | Revenus du Fonds -> Autres (milliers de leva) | Social Insurance Fund revenues: other (thousand leva) | — | 1 | `2888`, `2405`, `2017` |
| `socins_rev_total_1000_lv` | integer | `scale` | `printed_primary` | Приходи на Фонда -> Всичко * (хиляди лева) | Revenus du Fonds -> Total (milliers de leva) | Social Insurance Fund revenues: total (thousand leva) | — | 1 | `67999`, `68529`, `93962` |
| `socins_exp_med_accident_1000_lv` | integer | `scale` | `printed_primary` | 3. Разходи на Фонда -> Лѣкуване по осигуровки -> злополука (хиляди лева) | 3. Dépenses du Fonds -> Soins médicaux par assurances -> accident (milliers de leva) | Social Insurance Fund expenditures: medical aid for accident (thousand leva) | — | 1 | `874`, `933`, `1353` |
| `socins_exp_med_illness_1000_lv` | integer | `scale` | `printed_primary` | 3. Разходи на Фонда -> Лѣкуване по осигуровки -> болесть и майчинство (хиляди лева) | 3. Dépenses du Fonds -> Soins médicaux par assurances -> maladie et maternité (milliers de leva) | Social Insurance Fund expenditures: medical aid for illness and maternity (thousand leva) | — | 1 | `15463`, `22398`, `25206` |
| `socins_exp_cash_accident_1000_lv` | integer | `scale` | `printed_primary` | 3. Разходи на Фонда -> Парични помощи по осигуровки -> злополука (хиляди лева) | 3. Dépenses du Fonds -> Secours d'argent par assurances -> accident (milliers de leva) | Social Insurance Fund expenditures: cash benefits for accident (thousand leva) | — | 1 | `1380`, `1777`, `1630` |
| `socins_exp_cash_illness_1000_lv` | integer | `scale` | `printed_primary` | 3. Разходи на Фонда -> Парични помощи по осигуровки -> болесть и майчинство (хиляди лева) | 3. Dépenses du Fonds -> Secours d'argent par assurances -> maladie et maternité (milliers de leva) | Social Insurance Fund expenditures: cash benefits for illness and maternity (thousand leva) | — | 1 | `12802`, `17510`, `19845` |
| `socins_exp_cash_unemployment_1000_lv` | integer | `scale` | `printed_primary` | 3. Разходи на Фонда -> Парични помощи по осигуровки -> безработица (хиляди лева) | 3. Dépenses du Fonds -> Secours d'argent par assurances -> chômage (milliers de leva) | Social Insurance Fund expenditures: cash benefits for unemployment (thousand leva) | — | 1 | `100`, `1120`, `1649` |
| `socins_exp_pen_accident_1000_lv` | integer | `scale` | `printed_primary` | 3. Разходи на Фонда -> Пенсии и еднократни обезщетения -> злополука (хиляди лева) | 3. Dépenses du Fonds -> Pensions et indemnités en une seule fois -> accident (milliers de leva) | Social Insurance Fund expenditures: accident pensions (thousand leva) | — | 1 | `2108`, `2618`, `3187` |
| `socins_exp_pen_inv_oldage_1000_lv` | integer | `scale` | `printed_primary` | 3. Разходи на Фонда -> Пенсии и еднократни обезщетения -> инвалидность, старость и смърть (хиляди лева) | 3. Dépenses du Fonds -> Pensions et indemnités en une seule fois -> invalidité, vieillesse et décès (milliers de leva) | Social Insurance Fund expenditures: invalidity and old-age pensions (thousand leva) | — | 1 | `0`, `203`, `677` |
| `socins_exp_admin_1000_lv` | integer | `scale` | `printed_primary` | 3. Разходи на Фонда -> Административни разходи (хиляди лева) | 3. Dépenses du Fonds -> Dépenses administratives (milliers de leva) | Social Insurance Fund expenditures: administrative expenses (thousand leva) | — | 1 | `8088`, `7901`, `13722` |
| `socins_exp_other_1000_lv` | integer | `scale` | `printed_primary` | 3. Разходи на Фонда -> Други (хиляди лева) | 3. Dépenses du Fonds -> Autres (milliers de leva) | Social Insurance Fund expenditures: other (thousand leva) | — | 1 | `0`, `1964`, `597` |
| `socins_exp_total_1000_lv` | integer | `scale` | `printed_primary` | 3. Разходи на Фонда -> Всичко (хиляди лева) | 3. Dépenses du Fonds -> Total (milliers de leva) | Social Insurance Fund expenditures: total (thousand leva) | — | 1 | `40815`, `54257`, `66592` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator source note | — | 6 | `Social Insurance Fund revenu...`, `1934 Social Insurance Fund f...`, `1941 pension totals refer to...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | 0 | `SG_1942_p718_721_pdf740_743` |

### 36. `datasets/01_national_time_series/tables/state_02_compulsory_labor_service_1926_1939.csv` (`14` rows × `26` columns)
- **Standalone Codebook:** [`state_02_compulsory_labor_service_1926_1939_codebook.md`](codebooks/01_national_time_series/state_02_compulsory_labor_service_1926_1939_codebook.md) | **BG Title:** F. Редовна трудова повинность: 1. Трудоваци по ведомства за които сѫ работили; 3. Изработени надници; 5. Приходи на трудовата повинность; 6. Разходи на трудовата повинность | **FR Title:** F. Service obligatoire du travail: 1. Prestataires d'après les administrations pour lesquelles ils ont travaillé; 3. Journées de travail; 5. Recettes du service obligatoire du travail; 6. Dépenses du service obligatoire du travail

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Години (Табл. 1, 3: календарни години; Табл. 5, 6: начални години на бюджетнитѣ периоди) | Années (Tabl. 1, 3: années civiles; Tabl. 5, 6: année de début de l'exercice) | Year (calendar year in Tables 1 and 3; starting year of fiscal period in Tables 5 and 6) | — | 0 | `1926`, `1927`, `1928` |
| `budget_fiscal_period` | string | `nominal` | `structural_key` | Години (Табл. 5, 6) | Années (Tabl. 5, 6) | Fiscal/budget year printed in Tables 5 and 6 | — | 1 | `1926/27`, `1927/28`, `1928/29` |
| `conscripts_railways_ports` | integer | `scale` | `printed_primary` | Министерства и дирекции: Министерство на желѣзницитѣ и пристанищата | Ministères et directions: Ministère des chemins de fer et des ports | Labor conscripts (prestataires) working for Ministry of Railways and Ports (count) | — | 3 | `1000`, `1400`, `935` |
| `conscripts_public_works` | integer | `scale` | `printed_primary` | Министерства и дирекции: Министерство на общественитѣ сгради, пѫтищата и благоустройството | Ministères et directions: Ministère des travaux publics, chaussées et voieries | Labor conscripts (prestataires) working for Ministry of Public Buildings, Roads and Public Works (count) | — | 3 | `11200`, `11050`, `10850` |
| `conscripts_agri_commerce` | integer | `scale` | `curator_derived` | Министерства и дирекции: Министерство на земедѣлието и държавнитѣ имоти + Министерство на търговията, промишленостьта и труда | Ministères et directions: Ministère de l'agriculture et des domaines + Ministère du commerce, de l'industrie et du travail | Labor conscripts (prestataires) working for Ministry of Agriculture and Domains and Ministry of Commerce, Industry and Labor (count; bracketed together in 1934–1936, summed across two rows in 1929–1933 and 1938) [D1: Printed Ministry of Agriculture and Domains + printed Ministry of Commerce, Industry and Labor conscripts] | — | 3 | `170`, `300`, `215` |
| `conscripts_war_ministry` | integer | `scale` | `printed_primary` | Министерства и дирекции: Министерство на войната | Ministères et directions: Ministère de la guerre | Labor conscripts (prestataires) working for Ministry of War (count) | — | 3 | `1550`, `1450`, `1800` |
| `conscripts_labor_dir` | integer | `scale` | `printed_primary` | Министерства и дирекции: Главна дирекция на трудовата повинность | Ministères et directions: Direction générale du service obligatoire du travail | Labor conscripts (prestataires) working for General Directorate of Compulsory Labor Service (count) | — | 3 | `2300`, `2480`, `2240` |
| `conscripts_other` | integer | `scale` | `printed_primary` | Министерства и дирекции: Разни учреждения | Ministères et directions: Divers autres établissements | Labor conscripts (prestataires) working for various other institutions (count) | — | 3 | `100`, `160`, `250` |
| `conscripts_total` | integer | `scale` | `printed_agg_rate` | Всичко * | Total * | Total labor conscripts (prestataires) across ministries and directorates (count) | SG 1942 p. 450 (PDF p. 472) footnote *: "Презъ зимния сезонъ сѫ работили по-малъкъ брой трудоваци — Pendant la saison d'hiver ont travaillé un petit nombre de troudovaks (prestataires)." | 3 | `16320`, `16440`, `16605` |
| `workdays_roads_rail` | integer | `scale` | `printed_primary` | Изработени надници: Постройка на пѫтища и желѣзници — брой | Journées de travail: Construction de routes et de chemins de fer — nombre | Workdays performed on construction of roads and railways (count) | — | 4 | `1375781`, `1308178`, `1310166` |
| `workdays_other_state` | integer | `scale` | `printed_primary` | Изработени надници: Други държавни предприятия и стопанства — брой | Journées de travail: Autres travaux et domaines de l'Etat — nombre | Workdays performed on other state enterprises and domains (count) | — | 4 | `165955`, `306979`, `512118` |
| `workdays_state_total` | integer | `scale` | `printed_agg_rate` | Изработени надници: Всичко — брой (държавни) | Journées de travail: Total — nombre (Etat) | Total state workdays performed (roads/railways plus other state enterprises; count) | — | 4 | `1541736`, `1615157`, `1822284` |
| `workdays_state_value_1000_lv` | integer | `scale` | `printed_agg_rate` | Изработени надници: Всичко — 1000 лева (държавни) | Journées de travail: Total — 1000 leva (Etat) | Total value of state workdays performed (thousand leva) | — | 4 | `129684`, `148516`, `207056` |
| `workdays_nonstate` | integer | `scale` | `printed_primary` | Изработени надници: Не държавни учреждения и предприятия — брой | Journées de travail: Etablissements et entreprises n'appartenant pas à l'Etat — nombre | Workdays performed for non-state establishments and enterprises (count) | — | 4 | `0`, `920772`, `1246748` |
| `workdays_nonstate_value_1000_lv` | integer | `scale` | `printed_primary` | Изработени надници: Не държавни учреждения и предприятия — 1000 лева * | Journées de travail: Etablissements et entreprises n'appartenant pas à l'Etat — 1000 leva * | Value of workdays performed for non-state establishments and enterprises (thousand leva) | SG 1942 p. 451 (PDF p. 473) footnote *: "Разходитѣ по издръжката на трудовацитѣ сѫ направени отъ съответнитѣ учреждения и предприятия. — Les dépenses pour l'entretien des troudovaks (prestataires) sont assumées par les entreprises et établissements correspondants." | 4 | `0`, `58325`, `72958` |
| `rev_forests_1000_lv` | integer | `scale` | `printed_primary` | Приходи: Отъ производство — Горско (хиляди лева) | Recettes: De production — De forêts (milliers de leva) | Receipts from production: forestry (thousand leva) | — | 1 | `39883`, `31349`, `41089` |
| `rev_labor_wages_1000_lv` | integer | `scale` | `printed_primary` | Приходи: Надници (хиляди лева) | Recettes: Salaires (milliers de leva) | Receipts: daily wages / labor earnings (thousand leva) | — | 1 | `72744`, `143752`, `173601` |
| `rev_buyout_regular_1000_lv` | integer | `scale` | `printed_primary` | Приходи: Данъци — Откупъ отъ редовна трудова повинность (хиляди лева) | Recettes: Impôts — Rachat d'obligation de travail obligatoire régulier (milliers de leva) | Receipts from taxes: buyout of regular compulsory labor obligation (thousand leva) | — | 1 | `36953`, `45314`, `77535` |
| `rev_buyout_temp_1000_lv` | integer | `scale` | `printed_primary` | Приходи: Данъци — Откупъ отъ временна трудова повинность (хиляди лева) | Recettes: Impôts — Rachat d'obligation de travail obligatoire temporaire (milliers de leva) | Receipts from taxes: buyout of temporary compulsory labor obligation (thousand leva) | — | 1 | `0`, `1438`, `244` |
| `rev_total_1000_lv` | integer | `scale` | `printed_agg_rate` | Приходи: Всичко (хиляди лева) | Recettes: Total (milliers de leva) | Total receipts of compulsory labor service (thousand leva) | — | 1 | `162292`, `233259`, `310366` |
| `exp_salaries_1000_lv` | integer | `scale` | `printed_primary` | Разходи: За персоналъ — Заплати (хиляди лева) | Dépenses: Pour le personnel — Appointements (milliers de leva) | Expenditures for personnel: salaries (thousand leva) | — | 1 | `30538`, `31485`, `33567` |
| `exp_food_men_1000_lv` | integer | `scale` | `printed_primary` | Разходи: Производствени разноски — Храна на хората (хиляди лева) | Dépenses: Dépenses de production — Alimentation des hommes (milliers de leva) | Production expenses: food for men (thousand leva) | — | 1 | `54310`, `59855`, `60463` |
| `exp_total_1000_lv` | integer | `scale` | `printed_agg_rate` | Разходи: Всичко (хиляди лева) | Dépenses: Total (milliers de leva) | Total expenditures of compulsory labor service (thousand leva) | — | 1 | `146548`, `154389`, `164483` |
| `surplus_deficit_1000_lv` | integer | `scale` | `curator_derived` | Излишъкъ (Табл. 6) / Недостигъ (Табл. 5) (хиляди лева) | Excédent (Tabl. 6) / Déficit (Tabl. 5) (milliers de leva) | Surplus (Table 6) or deficit as negative value (Table 5) (thousand leva) [D2: Revenue/exports minus expenditure/imports] | — | 1 | `15740`, `78870`, `145883` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on fiscal periods and print quirks | — | 4 | `Fiscal year 1926/27; origina...`, `Budget columns refer to fisc...`, `1934 fiscal transition (9-mo...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | 0 | `SG_1942_p450-452_pdf472-474` |

### 37. `datasets/02_censuses_and_surveys/census_01_literacy_1910_1934.csv` (`60` rows × `7` columns)
- **Standalone Codebook:** [`census_01_literacy_1910_1934_codebook.md`](codebooks/02_censuses_and_surveys/census_01_literacy_1910_1934_codebook.md) | **BG Title:** 15. Население по грамотность | **FR Title:** 15. Population par degré d'instruction

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `census_year` | integer | `scale` | `structural_key` | 1910 / 1920 / 1926 / 1934 | 1910 / 1920 / 1926 / 1934 | Census year (column super-header) | — | 0 | `1910`, `1920`, `1926` |
| `age_scope` | string | `nominal` | `structural_key` | Цѣлото население / Безъ децата 0—7 години | Population totale / Non compris les enfants de 0—7 ans | Age scope: total population vs. excluding children aged 0–7 years | — | 0 | `all_ages`, `age_8plus` |
| `residence` | string | `nominal` | `structural_key` | Въ градоветѣ / Въ селата | Dans les villes / Dans les villages | Residence section: in towns (urban) vs. in villages (rural) | — | 0 | `urban`, `rural` |
| `literacy_status` | string | `nominal` | `structural_key` | Грамотность: Грамотни / Неграмотни / Непоказани | Degré d'instruction: Lettrés / Illettrés / Non déclarés | Degree of instruction: literate, illiterate, or not declared | — | 0 | `literate`, `illiterate`, `unspecified` |
| `sex` | string | `nominal` | `structural_key` | м / ж | h / f | Sex: male (h) vs. female (f) | — | 0 | `male`, `female` |
| `count` | integer | `scale` | `printed_primary` | Абсолютенъ брой | Nombre absolu | Absolute number of persons | — | 0 | `274933`, `177652`, `151813` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference | — | 0 | `1942_G34_p35` |

### 38. `datasets/02_censuses_and_surveys/census_01b_literacy_by_nationality_1910_1926.csv` (`33` rows × `24` columns)
- **Standalone Codebook:** [`census_01b_literacy_by_nationality_1910_1926_codebook.md`](codebooks/02_censuses_and_surveys/census_01b_literacy_by_nationality_1910_1926_codebook.md) | **BG Title:** 20. Грамотното население по народность | **FR Title:** 20. Population lettrée par nationalité

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `census_year` | integer | `scale` | `structural_key` | Години на преброяванията | Années de recensements | Census year | — | 0 | `1910`, `1920`, `1926` |
| `nationality_code` | string | `nominal` | `structural_key` | Народность | Nationalité ethnique | Standardized code for ethnic nationality | — | 0 | `bulgarians`, `pomaks`, `turks` |
| `nationality_bg` | string | `nominal` | `structural_key` | Народность | Nationalité ethnique | Ethnic nationality in Bulgarian (verbatim from stub) | — | 0 | `Българи`, `Българи-мохамедани`, `Турци` |
| `nationality_en` | string | `nominal` | `structural_key` | Народность | Nationalité ethnique | Ethnic nationality rendered in English | — | 0 | `Bulgarians`, `Bulgarian-Muslims (Pomaks)`, `Turks` |
| `literate_urban_total` | integer | `scale` | `printed_agg_rate` | Въ градоветѣ: всичко — брой | Dans les villes: total — nombre | Literate population in towns: total (count) | — | 0 | `381856`, `527580`, `627917` |
| `literate_urban_male` | integer | `scale` | `printed_primary` | Въ градоветѣ: само мѫже — брой | Dans les villes: Dont hommes — nombre | Literate population in towns: of which males (count) | — | 0 | `231031`, `303255`, `355105` |
| `literate_urban_female` | integer | `scale` | `curator_derived` | — (не е отпечатано; изчислено като всичко минус мѫже) | — (non imprimé; calculé comme total moins hommes) | Literate population in towns: females, derived as urban total minus urban males (count) [D1: literate_urban_total - literate_urban_male (exact complete archival margin reconstruction)] | — | 0 | `150825`, `224325`, `272812` |
| `literate_rural_total` | integer | `scale` | `printed_agg_rate` | Въ селата: всичко — брой | Dans les villages: total — nombre | Literate population in villages: total (count) | — | 0 | `956193`, `1481794`, `1794151` |
| `literate_rural_male` | integer | `scale` | `printed_primary` | Въ селата: само мѫже — брой | Dans les villages: Dont hommes — nombre | Literate population in villages: of which males (count) | — | 0 | `707463`, `948603`, `1111492` |
| `literate_rural_female` | integer | `scale` | `curator_derived` | — (не е отпечатано; изчислено като всичко минус мѫже) | — (non imprimé; calculé comme total moins hommes) | Literate population in villages: females, derived as rural total minus rural males (count) [D1: literate_rural_total - literate_rural_male (exact complete archival margin reconstruction)] | — | 0 | `248730`, `533191`, `682659` |
| `literate_total` | integer | `scale` | `printed_agg_rate` | Общо: всичко — брой | En général: total — nombre | Total literate population (general): total (count) | — | 0 | `1338049`, `2009374`, `2422068` |
| `literate_male` | integer | `scale` | `printed_primary` | Общо: само мѫже — брой | En général: Dont hommes — nombre | Total literate population (general): of which males (count) | — | 0 | `938494`, `1251858`, `1466597` |
| `literate_female` | integer | `scale` | `curator_derived` | — (не е отпечатано; изчислено като всичко минус мѫже) | — (non imprimé; calculé comme total moins hommes) | Total literate population (general): females, derived as total minus males (count) [D1: literate_total - literate_male (exact complete archival margin reconstruction)] | — | 0 | `399555`, `757516`, `955471` |
| `pct_literate_urban_male` | numeric | `scale` | `printed_agg_rate` | Въ градоветѣ: мѫже — на 100 съответно | Dans les villes: hommes — pour 100 respectivement | Literate males in towns per 100 respective males (percent) | — | 0 | `71.2`, `76.9`, `76.5` |
| `pct_literate_urban_female` | numeric | `scale` | `printed_agg_rate` | Въ градоветѣ: жени — на 100 съответно | Dans les villes: femmes — pour 100 respectivement | Literate females in towns per 100 respective females (percent) | — | 0 | `50.0`, `59.9`, `60.6` |
| `pct_literate_urban_total` | numeric | `scale` | `printed_agg_rate` | Въ градоветѣ: общо — на 100 съответно | Dans les villes: en général — pour 100 respectivement | Literate population in towns in general per 100 respective population (percent) | — | 0 | `61.0`, `68.6`, `68.7` |
| `pct_literate_rural_male` | numeric | `scale` | `printed_agg_rate` | Въ селата: мѫже — на 100 съответно | Dans les villages: hommes — pour 100 respectivement | Literate males in villages per 100 respective males (percent) | — | 0 | `48.8`, `60.3`, `63.2` |
| `pct_literate_rural_female` | numeric | `scale` | `printed_agg_rate` | Въ селата: жени — на 100 съответно | Dans les villages: femmes — pour 100 respectivement | Literate females in villages per 100 respective females (percent) | — | 0 | `17.5`, `33.2`, `38.3` |
| `pct_literate_rural_total` | numeric | `scale` | `printed_agg_rate` | Въ селата: общо — на 100 съответно | Dans les villages: en général — pour 100 respectivement | Literate population in villages in general per 100 respective population (percent) | — | 0 | `33.3`, `46.6`, `50.7` |
| `pct_literate_male` | numeric | `scale` | `printed_agg_rate` | Общо: мѫже — на 100 съответно | En général: hommes — pour 100 respectivement | Literate males in general per 100 respective males (percent) | — | 0 | `52.9`, `63.6`, `65.9` |
| `pct_literate_female` | numeric | `scale` | `printed_agg_rate` | Общо: жени — на 100 съответно | En général: femmes — pour 100 respectivement | Literate females in general per 100 respective females (percent) | — | 0 | `23.2`, `38.3`, `42.8` |
| `pct_literate_total` | numeric | `scale` | `printed_agg_rate` | Общо: общо — на 100 съответно | En général: en général — pour 100 respectivement | Literate population in general per 100 respective population (percent) | — | 0 | `38.3`, `50.9`, `54.4` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference | — | 0 | `1936_G28_p30` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on denominator and taxonomy | — | 0 | `All-ages denominator; ethnic...` |

### 39. `datasets/02_censuses_and_surveys/census_02_ethnicity_religion_1887_1926.csv` (`100` rows × `12` columns)
- **Standalone Codebook:** [`census_02_ethnicity_religion_1887_1926_codebook.md`](codebooks/02_censuses_and_surveys/census_02_ethnicity_religion_1887_1926_codebook.md) | **BG Title:** 16. Разпредѣление на населението по вѣроизповѣдане споредъ извършенитѣ преброявания; 18. Разпредѣление на населението по народность споредъ тритѣ последни преброявания | **FR Title:** 16. Répartition de la population par religion d'après les recensements généraux; 18. Répartition de la population par nationalité d'après les trois derniers recensements généraux

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `census_year` | integer | `scale` | `structural_key` | Години на преброяванията (Табл. 16) / Година на преброяването (Табл. 18) | Années de recensements (Tabl. 16) / Années des recensements (Tabl. 18) | Census year | — | 0 | `1887`, `1892`, `1900` |
| `classification` | string | `nominal` | `structural_key` | Вѣроизповѣдание (Табл. 16) / Народность (Табл. 18) | Religion (Tabl. 16) / Nationalité ethnique (Tabl. 18) | Classification dimension: religion (Table 16) vs. ethnic nationality (Table 18) | — | 0 | `religion`, `nationality` |
| `category_code` | string | `nominal` | `structural_key` | Вѣроизповѣдание / Народность | Religion / Nationalité ethnique | Standardized code for religion or ethnic nationality category | — | 0 | `orthodox`, `muslim`, `catholic` |
| `category_bg` | string | `nominal` | `structural_key` | Вѣроизповѣдание (Табл. 16) / Народность (Табл. 18) | Religion / Nationalité ethnique | Religion or ethnic nationality category in Bulgarian (verbatim from stub) | — | 0 | `Източноправославно`, `Мохамеданско`, `Католическо` |
| `category_en` | string | `nominal` | `structural_key` | Вѣроизповѣдание / Народность | Religion / Nationalité ethnique | Religion or ethnic nationality category rendered in English | — | 0 | `Greek-Orthodox`, `Muslim`, `Catholic` |
| `urban` | integer | `scale` | `printed_primary` | Брой на жителитѣ: въ градоветѣ (Табл. 18) | Nombre des habitants: dans les villes (Tabl. 18) | Number of inhabitants in towns (Table 18 only; count) | — | 49 | `626154`, `769148`, `914074` |
| `rural` | integer | `scale` | `printed_primary` | Брой на жителитѣ: въ селата (Табл. 18) | Nombre des habitants: dans les villages (Tabl. 18) | Number of inhabitants in villages (Table 18 only; count) | — | 49 | `2871459`, `3178509`, `3541281` |
| `male` | integer | `scale` | `printed_primary` | Пол: м. (Табл. 16) / Брой на жителитѣ: мѫже (Табл. 18) | Sexe: h. (Tabl. 16) / Nombre des habitants: hommes (Tabl. 18) | Number of male inhabitants (count) | — | 0 | `1233195`, `1330131`, `1538945` |
| `female` | integer | `scale` | `printed_primary` | Пол: ж. (Табл. 16) / Брой на жителитѣ: жени (Табл. 18) | Sexe: f. (Tabl. 16) / Nombre des habitants: femmes (Tabl. 18) | Number of female inhabitants (count) | — | 0 | `1191176`, `1276655`, `1480351` |
| `total` | integer | `scale` | `printed_agg_rate` | Пол: вс. — брой (Табл. 16) / Брой на жителитѣ: всичко (Табл. 18) | Sexe: t. — nombre (Tabl. 16) / Nombre des habitants: total (Tabl. 18) | Total number of inhabitants (count) | — | 0 | `2424371`, `2606786`, `3019296` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference | — | 0 | `1931_G23_p32`, `1931_G23_p34` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on historical classification and footnotes | — | 47 | `In 1887 Armenian-Gregorians ...`, `State ethnic taxonomy of Kin...` |

### 40. `datasets/02_censuses_and_surveys/census_03_age_urbanization_1880_1934.csv` (`90` rows × `15` columns)
- **Standalone Codebook:** [`census_03_age_urbanization_1880_1934_codebook.md`](codebooks/02_censuses_and_surveys/census_03_age_urbanization_1880_1934_codebook.md) | **BG Title:** 1. Население на България споредъ преброяванията; 21. Население по възрасть | **FR Title:** 1. Population de la Bulgarie d'après les recensements; [Tabl. 21 FR title not printed on p. 42]

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `census_year` | integer | `scale` | `structural_key` | Години (Табл. 1) / 1910, 1920, 1926, 1934 (Табл. 21) | Années (Tabl. 1) / 1910, 1920, 1926, 1934 (Tabl. 21) | Census year | — | 0 | `1880`, `1884`, `1887` |
| `section` | string | `nominal` | `structural_key` | — | — | Table section identifier (urbanization Table 1 vs. age pyramid Table 21) | — | 0 | `urbanization`, `age_pyramid` |
| `category_code` | string | `nominal` | `structural_key` | Възрасть въ навършени години (Табл. 21) | — (non imprimé sur p. 42) | Age in completed years bracket code (Table 21) or summary marker (Table 1) | — | 0 | `urban_rural_summary`, `00_04`, `05_09` |
| `scope_note` | string | `nominal` | `structural_key` | — | — | Curator territorial scope note for early censuses (1880, 1884) | — | 0 | `Northern Bulgaria (Principal...`, `Eastern Rumelia only`, `Unified Principality of Bulg...` |
| `urban_male` | integer | `scale` | `printed_primary` | Въ градоветѣ: мѫже (Табл. 1) | Dans les villes: hommes (Tabl. 1) | Males in towns (count) | — | 80 | `179490`, `112280`, `307310` |
| `urban_female` | integer | `scale` | `printed_primary` | Въ градоветѣ: жени (Табл. 1) | Dans les villes: femmes (Tabl. 1) | Females in towns (count) | — | 80 | `156612`, `111825`, `286237` |
| `urban_total` | integer | `scale` | `printed_agg_rate` | Въ градоветѣ: общо (Табл. 1) | Dans les villes: total (Tabl. 1) | Total population in towns (count) | — | 80 | `336102`, `224105`, `593547` |
| `rural_male` | integer | `scale` | `printed_primary` | Въ селата: мѫже (Табл. 1) | Dans les villages: hommes (Tabl. 1) | Males in villages (count) | — | 80 | `848313`, `364182`, `1298079` |
| `rural_female` | integer | `scale` | `printed_primary` | Въ селата: жени (Табл. 1) | Dans les villages: femmes (Tabl. 1) | Females in villages (count) | — | 80 | `823504`, `354393`, `1262749` |
| `rural_total` | integer | `scale` | `printed_agg_rate` | Въ селата: общо (Табл. 1) | Dans les villages: total (Tabl. 1) | Total population in villages (count) | — | 80 | `1671817`, `718575`, `2560828` |
| `male_total` | integer | `scale` | `printed_agg_rate` | Общо: мѫже (Табл. 1) / Абсолютенъ брой: м (Табл. 21) | Total: hommes (Tabl. 1) / Nombre absolu: h (Tabl. 21) | Total males (count) | — | 0 | `1027803`, `476462`, `1605389` |
| `female_total` | integer | `scale` | `printed_agg_rate` | Общо: жени (Табл. 1) / Абсолютенъ брой: ж (Табл. 21) | Total: femmes (Tabl. 1) / Nombre absolu: f (Tabl. 21) | Total females (count) | — | 0 | `980116`, `466218`, `1548986` |
| `grand_total` | integer | `scale` | `printed_agg_rate` | Общо: общо (Табл. 1) / Абсолютенъ брой: об (Табл. 21) | Total: total (Tabl. 1) / Nombre absolu: t (Tabl. 21) | Grand total population (count) | — | 0 | `2007919`, `942680`, `3154375` |
| `urban_pct` | numeric | `scale` | `printed_agg_rate` | % градско население (Табл. 1) | Proportion de la population urbaine (Tabl. 1) | Proportion of urban population (percent) | — | 80 | `16.7`, `23.8`, `18.8` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference | — | 0 | `1942_G34_p20`, `1942_G34_p42` |

### 41. `datasets/02_censuses_and_surveys/civil_society_01_unions_associations_1932_1933.csv` (`156` rows × `17` columns)
- **Standalone Codebook:** [`civil_society_01_unions_associations_1932_1933_codebook.md`](codebooks/02_censuses_and_surveys/civil_society_01_unions_associations_1932_1933_codebook.md) | **BG Title:** 1. Брой, съставъ и финансово състояние на професионалнитѣ, културно-просвѣтни и други дружества и съюзи | **FR Title:** 1. Nombre, composition et état financier des unions et sociétés professionnelles, de haute culture et autres

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `category_code` | string | `nominal` | `structural_key` | I, II, III, IV (заглавия на отдѣлитѣ) | I, II, III, IV (titres des sections) | Roman numeral section code of union/society group | — | 0 | `I`, `II`, `III` |
| `category_en` | string | `nominal` | `structural_key` | I–IV. Съюзи / Дружества и съюзи... | I–IV. Unions / Sociétés et unions... | English label of union/society section heading | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `Private-sector workers and emp...`, `State and municipal civil serv...`, `Liberal professions societie...` |
| `item_no` | integer | `scale` | `structural_key` | 1, 2, 3... (пореденъ номеръ) | 1, 2, 3... (numéro d'ordre) | Printed item sequence number within section | — | 0 | `1`, `2`, `3` |
| `organization_bg` | string | `nominal` | `structural_key` | Видове дружества и съюзи | Espèces de sociétés et unions | Kinds/names of societies and unions in Bulgarian (verbatim) | — | 0 | `Свободен общ работнически си...`, `Автомобилно-шофьорски съюз`, `Съюз на текстилните техници ...` |
| `organization_fr` | string | `nominal` | `structural_key` | Видове дружества и съюзи | Espèces de sociétés et unions | Kinds/names of societies and unions in French (verbatim) | — | 0 | `Union des syndicats libres d...`, `Union des chauffeurs d'autom...`, `Union des techniciens de l'i...` |
| `reporting_year` | string | `nominal` | `structural_key` | Отчетни години | Années de comptes-rendus | Reporting years (years of financial statements) | — | 0 | `1932/1933`, `1933`, `1932/33` |
| `organizations_n` | integer | `scale` | `printed_primary` | Съставъ: Организации ¹) — брой | Composition: Organisations ¹) — nombre | Composition: organizations (count) | SG 1934 p. 372 (PDF p. 394) footnote 1): "Поставеното въ тази колона тире (—) означава, че дружеството или съюза нѣматъ отдѣлни клонове или секции, а членоветѣ сѫ записани направо въ централното управление — Le tiret (—) de cette colonne désigne que la société ou l'union ne possèdent pas de succursales ou sections à part, tandis que les membres sont inscrits directement dans l'administration centrale." | 1 | `42`, `32`, `7` |
| `members_n` | integer | `scale` | `printed_primary` | Съставъ: Членове — брой | Composition: Membres — nombre | Composition: members (count) | — | 2 | `2542`, `4191`, `218` |
| `revenue_lv` | integer | `scale` | `printed_primary` | Приходъ²) — лева | Recettes²) — lévas | Receipts (leva) | SG 1934 p. 372 (PDF p. 394) footnote 2): "Приходо-разходътъ е само за централнитѣ управления — Les recettes-dépenses ne sont que pour les administrations centrales." | 0 | `85279`, `236487`, `20524` |
| `expenditure_lv` | integer | `scale` | `printed_primary` | Разходъ²) — лева | Dépenses²) — lévas | Expenditures (leva) | SG 1934 p. 372 (PDF p. 394) footnote 2): "Приходо-разходътъ е само за централнитѣ управления — Les recettes-dépenses ne sont que pour les administrations centrales." | 0 | `77933`, `222391`, `20036` |
| `surplus_deficit_lv` | integer | `scale` | `curator_derived` | Излишъкъ или дефицитъ (—) — лева | Excédent ou déficit — lévas | Surplus or deficit (—) (leva) [D2: Revenue/exports minus expenditure/imports] | — | 0 | `7346`, `14096`, `488` |
| `funds_available_means_lv` | integer | `scale` | `printed_primary` | Фондове и др. налични срѣдства — лева | Fonds et autres moyens effectifs — lévas | Funds and other effective/available means (leva) | — | 0 | `0`, `1143682`, `378858` |
| `movable_assets_lv` | integer | `scale` | `printed_primary` | Имоти: Движими — лева | Biens: Meubles — lévas | Property: movable assets (leva) | — | 0 | `6000`, `41633`, `0` |
| `real_estate_lv` | integer | `scale` | `printed_primary` | Имоти: Недвижими — лева | Biens: Immeubles — lévas | Property: immovable/real estate assets (leva) | — | 0 | `0`, `4564449`, `1050000` |
| `debts_lv` | integer | `scale` | `printed_primary` | Дългове — лева | Dettes — lévas | Debts (leva) | — | 0 | `0`, `53228`, `222764` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on source print quirks/typos | — | 153 | `Original prints '1632/1933' ...`, `Original 1934 print quirk: r...`, `Original prints '1932/1932' ...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | 0 | `SG_1934_p372-377_pdf394-399` |

### 42. `datasets/02_censuses_and_surveys/culture_01_radio_subscribers_class_1941.csv` (`108` rows × `9` columns)
- **Standalone Codebook:** [`culture_01_radio_subscribers_class_1941_codebook.md`](codebooks/02_censuses_and_surveys/culture_01_radio_subscribers_class_1941_codebook.md) | **BG Title:** 5. Радиоапарати и радиоабонати въ края на 1941 година | **FR Title:** 5. Appareils de radio et abonnés au radio à la fin de 1941

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | 1941 (отъ заглавието) | 1941 (du titre) | Year (end of 1941) | — | 0 | `1941` |
| `city_code` | string | `nominal` | `structural_key` | Градове | Villes | Standardized city code | — | 0 | `sofia`, `plovdiv`, `varna` |
| `city_bg` | string | `nominal` | `structural_key` | Градове | Villes | City name in Bulgarian (verbatim) | — | 0 | `София`, `Пловдив`, `Варна` |
| `city_en` | string | `nominal` | `structural_key` | Градове | Villes | City name in English/French transliteration | — | 0 | `Sofia`, `Plovdiv`, `Varna` |
| `subscriber_category` | string | `nominal` | `structural_key` | Абонати: Чиновници / Търговци / Занаятчии / Земедѣлци / Общ. заведения / Други | Abonnés: Fonctionnaires / Commerçants / Artisans / Agriculteurs / Locaux publics / Autres | Subscriber category code | — | 0 | `civil_servants`, `merchants`, `artisans` |
| `subscriber_category_bg` | string | `nominal` | `structural_key` | Абонати: Чиновници / Търговци / Занаятчии / Земедѣлци / Общ. заведения / Други | Abonnés: Fonctionnaires / Commerçants / Artisans / Agriculteurs / Locaux publics / Autres | Subscriber category in Bulgarian (verbatim) | — | 0 | `Чиновници`, `Търговци`, `Занаятчии` |
| `subscriber_category_en` | string | `nominal` | `structural_key` | Абонати: Чиновници / Търговци / Занаятчии / Земедѣлци / Общ. заведения / Други | Abonnés: Fonctionnaires / Commerçants / Artisans / Agriculteurs / Locaux publics / Autres | Subscriber category rendered in English | — | 0 | `Civil servants`, `Merchants`, `Artisans` |
| `count` | integer | `scale` | `printed_primary` | Абонати | Abonnés | Number of radio subscribers (count) | — | 0 | `12274`, `6418`, `2757` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference | — | 0 | `1942_G34_p504` |

### 43. `datasets/02_censuses_and_surveys/demography_01_suicides_cause_residence_1941.csv` (`156` rows × `7` columns)
- **Standalone Codebook:** [`demography_01_suicides_cause_residence_1941_codebook.md`](codebooks/02_censuses_and_surveys/demography_01_suicides_cause_residence_1941_codebook.md) | **BG Title:** 3. Самоубийства и опити за самоубийство презъ 1941 година по вѣроятни причини | **FR Title:** 3. Suicides et tentatives de suicide en 1941 d'après les causes probables

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | 1941 (отъ заглавието) | 1941 (du titre) | Year (1941) | — | 0 | `1941` |
| `residence` | string | `nominal` | `structural_key` | Мѣстожителство на самоубилитѣ се: София / Другитѣ градове / Селата | Lieu de résidence des suicidés: Sofia / Autres villes / Villages | Place of residence of suicides: Sofia, other cities, or villages | — | 0 | `sofia`, `other_cities`, `villages` |
| `outcome` | string | `nominal` | `structural_key` | самоубийства / опити | suicides / tentatives | Outcome: suicides vs. attempts | — | 0 | `suicide`, `attempt` |
| `sex` | string | `nominal` | `structural_key` | м / ж | h / f | Sex: male (h) vs. female (f) | — | 0 | `male`, `female` |
| `cause` | string | `nominal` | `structural_key` | Душевно и нервно разстройство / Физически болести и страдания / Любовь и ревность / Семейни неразбории и раздори / Разкаяние, срамъ и страхъ отъ наказание / Умора и отвращение отъ живота / Скърбь и обида / Мизерия / Разорение / Безработица / Пиянство / Други / Непоказани | Troubles mentaux et nerveux / Maladies et souffrances physiques / Amour et jalousie / Désagréments et discordes de famille / Repentir, honte et peur de punition / Fatigue et dégoût de la vie / Chagrin et outrage (atteinte à l'amour propre) / Misère / Perte de fortune / Chômage / Ivrognerie / Autres / Non déclarées | Probable cause of suicide or attempt (unpivoted column header) | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `mental_disorder`, `physical_illness`, `love_jealousy` |
| `count` | integer | `scale` | `printed_primary` | брой (клетки по причини и полъ) | nombre (cellules par causes et sexe) | Number of suicides or attempts (count) | — | 0 | `9`, `1`, `2` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | 0 | `SG_1942_p819_pdf841` |

### 44. `datasets/02_censuses_and_surveys/demography_02_suicides_cause_marital_1941.csv` (`208` rows × `7` columns)
- **Standalone Codebook:** [`demography_02_suicides_cause_marital_1941_codebook.md`](codebooks/02_censuses_and_surveys/demography_02_suicides_cause_marital_1941_codebook.md) | **BG Title:** 5. Самоубийства и опити за самоубийство презъ 1941 година по вѣроятни причини, мѣстожителство и семейно положение | **FR Title:** 5. Suicides et tentatives de suicide en 1941 d'après les causes probables et le lieu de résidence, par état civil

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | 1941 (отъ заглавието) | 1941 (du titre) | Year (1941) | — | 0 | `1941` |
| `outcome` | string | `nominal` | `structural_key` | Самоубийства / Опити | Suicides / Tentatives | Outcome: suicides vs. attempts | — | 0 | `suicide`, `attempt` |
| `sex` | string | `nominal` | `structural_key` | Мѫже / Жени | Hommes / Femmes | Sex: men vs. women | — | 0 | `male`, `female` |
| `cause` | string | `nominal` | `structural_key` | Вѣроятни причини на самоубийствата | Causes probables des suicides | Probable cause of suicide or attempt (stub category) | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `mental_disorder`, `physical_illness`, `love_jealousy` |
| `marital_status` | string | `nominal` | `structural_key` | неженени (неомѫжени) / женени (омѫжени) / овдовѣли / разведени | célibataires / mariés (mariées) / veufs (veuves) / divorcés (divorcées) | Marital status (unpivoted column header) | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `single`, `married`, `widowed` |
| `count` | integer | `scale` | `printed_primary` | брой (клетки по семейно положение) | nombre (cellules par état civil) | Number of suicides or attempts (count) | — | 0 | `25`, `56`, `14` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | 0 | `SG_1942_p821_pdf843` |

### 45. `datasets/02_censuses_and_surveys/demography_03_suicides_religion_nationality_1941.csv` (`20` rows × `19` columns)
- **Standalone Codebook:** [`demography_03_suicides_religion_nationality_1941_codebook.md`](codebooks/02_censuses_and_surveys/demography_03_suicides_religion_nationality_1941_codebook.md) | **BG Title:** 9. Самоубийства и опити за самоубийство презъ 1941 година по народность, вѣроизповѣдание и мѣстожителство | **FR Title:** 9. Suicides et tentatives de suicide en 1941 d'après la nationalité, le religion et le lieu de résidence

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `period` | string | `nominal` | `structural_key` | 1941 / 1940 / 1929-1941 срѣдно | 1941 / 1940 / 1929-1941 moyenne | Year or multi-year average period | — | 0 | `1941`, `1940`, `1929-1941_avg` |
| `residence` | string | `nominal` | `structural_key` | Мѣстожителство на самоубилитѣ се: София / Другитѣ градове / Селата | Lieu de résidence des suicidés: Sofia / Autres villes / Villages | Place of residence of suicides: Sofia, other cities, or villages | — | 0 | `sofia`, `other_cities`, `villages` |
| `outcome` | string | `nominal` | `structural_key` | Самоубийства / Опити | Suicides / Tentatives | Outcome: suicides vs. attempts | — | 0 | `suicide`, `attempt` |
| `sex` | string | `nominal` | `structural_key` | Полъ: м / ж | Sexe: h / f | Sex: male (h) vs. female (f) | — | 0 | `male`, `female` |
| `nat_bulgarians` | integer | `scale` | `printed_primary` | Народность: Българи | Nationalité: Bulgares | Nationality: Bulgarians (count) | — | 0 | `25`, `17`, `118` |
| `nat_turks` | integer | `scale` | `printed_primary` | Народность: Турци | Nationalité: Turcs | Nationality: Turks (count) | — | 0 | `0`, `4`, `1` |
| `nat_gypsies` | integer | `scale` | `printed_primary` | Народность: Цигани | Nationalité: Tsiganes | Nationality: Gypsies | — | 0 | `0`, `2`, `1` |
| `nat_jews` | integer | `scale` | `printed_primary` | Народность: Евреи | Nationalité: Juifs | Nationality: Jews (count) | — | 0 | `1`, `6`, `4` |
| `nat_other` | integer | `scale` | `printed_primary` | Народность: Други | Nationalité: Autres | Nationality: other (count) | — | 0 | `1`, `0`, `7` |
| `total_by_nationality` | integer | `scale` | `printed_agg_rate` | Народность: Всичко | Nationalité: Total | Total by nationality (count) | — | 0 | `27`, `23`, `135` |
| `rel_orthodox` | integer | `scale` | `printed_primary` | Вѣроизповѣдание: Източно-православни | Religion: Gréco-orthodoxes | Religion: Greek-Orthodox (count) | — | 0 | `26`, `18`, `120` |
| `rel_catholic` | integer | `scale` | `printed_primary` | Вѣроизповѣдание: Католици | Religion: Catholiques | Religion: Catholics (count) | — | 0 | `0`, `1`, `4` |
| `rel_protestant` | integer | `scale` | `printed_primary` | Вѣроизповѣдание: Протестанти | Religion: Protestants | Religion: Protestants (count) | — | 0 | `0`, `1`, `3` |
| `rel_armenian_gregorian` | integer | `scale` | `printed_primary` | Вѣроизповѣдание: Армено-григоряни | Religion: Arméno-grégoriens | Religion: Armenian-Gregorians (count) | — | 0 | `0`, `3`, `2` |
| `rel_mohammedan` | integer | `scale` | `printed_primary` | Вѣроизповѣдание: Мохамедани | Religion: Mahométans | Religion: Mohammedans (count) | — | 0 | `0`, `6`, `1` |
| `rel_israelite` | integer | `scale` | `printed_primary` | Вѣроизповѣдание: Израилтяни | Religion: Israélites | Religion: Israelites (count) | — | 0 | `1`, `5`, `4` |
| `total_by_religion` | integer | `scale` | `printed_agg_rate` | Вѣроизповѣдание: Всичко | Religion: Total | Total by religion (count) | — | 0 | `27`, `23`, `135` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note | — | 20 | — |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | 0 | `SG_1942_p830_pdf852` |

### 46. `datasets/02_censuses_and_surveys/demography_04_newlywed_literacy_1906_1941.csv` (`12` rows × `14` columns)
- **Standalone Codebook:** [`demography_04_newlywed_literacy_1906_1941_codebook.md`](codebooks/02_censuses_and_surveys/demography_04_newlywed_literacy_1906_1941_codebook.md) | **BG Title:** 10. Грамотность на встѫпилитѣ въ бракъ (SG 1942 p. 104) | **FR Title:** 10. Degré d'instruction des nouveaux mariés (SG 1942 p. 104)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `period` | string | `nominal` | `structural_key` | Срѣдно годишно | Moyennes annuelles | Annual averages / year (stub period) | — | 0 | `1906-1910`, `1926-1930`, `1936-1940` |
| `residence` | string | `nominal` | `structural_key` | Въ градоветѣ / Въ селата / Общо | Dans les villes / Dans les villages / Ensemble | Residence section: in towns, in villages, or total | — | 0 | `urban`, `rural`, `total` |
| `newlyweds_male` | integer | `scale` | `printed_primary` | Встѫпили въ бракъ лица: м | Nouveaux mariés: h | Persons entering marriage: males (count) | — | 0 | `7144`, `10115`, `11902` |
| `newlyweds_female` | integer | `scale` | `printed_primary` | Встѫпили въ бракъ лица: ж | Nouveaux mariés: f | Persons entering marriage: females (count) | — | 0 | `7144`, `10115`, `11902` |
| `newlyweds_total` | integer | `scale` | `printed_agg_rate` | Встѫпили въ бракъ лица: об | Nouveaux mariés: t | Persons entering marriage: total (count) | — | 0 | `14288`, `20230`, `23804` |
| `literate_male` | integer | `scale` | `printed_primary` | Отъ тѣхъ грамотни: м | Dont lettrés: h | Of whom literate: males (count) | — | 0 | `5554`, `8980`, `11246` |
| `literate_female` | integer | `scale` | `printed_primary` | Отъ тѣхъ грамотни: ж | Dont lettrés: f | Of whom literate: females (count) | — | 0 | `4532`, `8182`, `10880` |
| `literate_total` | integer | `scale` | `printed_agg_rate` | Отъ тѣхъ грамотни: об | Dont lettrés: t | Of whom literate: total (count) | — | 0 | `10086`, `17162`, `22126` |
| `literacy_pct_male` | numeric | `scale` | `printed_agg_rate` | На 100 отъ встѫпилитѣ въ бракъ сѫ грамотни: м | Proportion des lettrés pour 100 nouveaux mariés: h | Proportion of literate per 100 newlyweds: males (percent) | — | 0 | `77.7`, `88.8`, `94.5` |
| `literacy_pct_female` | numeric | `scale` | `printed_agg_rate` | На 100 отъ встѫпилитѣ въ бракъ сѫ грамотни: ж | Proportion des lettrés pour 100 nouveaux mariés: f | Proportion of literate per 100 newlyweds: females (percent) | — | 0 | `63.4`, `80.9`, `91.4` |
| `literacy_pct_total` | numeric | `scale` | `printed_agg_rate` | На 100 отъ встѫпилитѣ въ бракъ сѫ грамотни: об | Proportion des lettrés pour 100 nouveaux mariés: t | Proportion of literate per 100 newlyweds: total (percent) | — | 0 | `70.6`, `84.8`, `93.0` |
| `literate_women_per_100_literate_men` | numeric | `scale` | `printed_agg_rate` | Грамотни жени на 100 грамотни мѫже | Proportion des femmes lettrées pour 100 hommes lettrés | Literate women per 100 literate men | — | 0 | `81.6`, `91.1`, `96.7` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on multi-year averages | — | 3 | `Annual average for multi-yea...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | 0 | `SG_1942_p104_pdf126` |

### 47. `datasets/02_censuses_and_surveys/economy_01_land_inequality_farms_1934.csv` (`32` rows × `12` columns)
- **Standalone Codebook:** [`economy_01_land_inequality_farms_1934_codebook.md`](codebooks/02_censuses_and_surveys/economy_01_land_inequality_farms_1934_codebook.md) | **BG Title:** 2. Частни земедѣлски стопанства по размѣръ и видъ | **FR Title:** 2. Exploitations agricoles privées d'après l'étendue et l'espèce

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `census_year` | integer | `scale` | `structural_key` | 1934 (отъ реда 'Всичко 1934') | 1934 (de la ligne 'Всичко 1934') | Census year (1934) | — | 0 | `1934` |
| `residence` | string | `nominal` | `structural_key` | Въ градоветѣ / [Въ селата] | [Dans les villes / Dans les villages] | Residence section: in towns vs. in villages | — | 0 | `urban`, `rural` |
| `size_bracket` | string | `nominal` | `structural_key` | Групи стопанства по размѣръ на стопанисваната земя (отъ . . . декари включително, до . . . декари) | — | Standardized code for farm size bracket by operated land (dca) | — | 0 | `le_10`, `10_20`, `20_30` |
| `size_bg` | string | `nominal` | `structural_key` | Групи стопанства по размѣръ на стопанисваната земя | — | Farm size bracket in Bulgarian (verbatim) | — | 0 | `До 10 дка`, `10–20 дка`, `20–30 дка` |
| `size_en` | string | `nominal` | `structural_key` | Групи стопанства по размѣръ на стопанисваната земя | — | Farm size bracket rendered in English | — | 0 | `Up to 10 dca (<=1 ha)`, `10–20 dca (1–2 ha)`, `20–30 dca (2–3 ha)` |
| `farms_n` | integer | `scale` | `printed_primary` | Всичко стопанисвана земя: стопанства | Total des terres exploitées: exploitations | Total operated land: private agricultural holdings/farms (count) | — | 0 | `42224`, `77403`, `15657` |
| `parcels_n` | integer | `scale` | `printed_primary` | Всичко стопанисвана земя: парчета | Total des terres exploitées: parcelles | Total operated land: parcels (count) | — | 0 | `85171`, `273951`, `70561` |
| `avg_parcels_per_farm` | numeric | `scale` | `curator_derived` | — (не е отпечатано; изчислено като парчета / стопанства) | — (non imprimé; calculé comme parcelles / exploitations) | Average parcels per holding, derived as parcels_n / farms_n (ratio) [D2: parcels_n / farms_n] | — | 0 | `2.02`, `3.54`, `4.51` |
| `total_area_dca` | numeric | `scale` | `printed_primary` | Всичко стопанисвана земя: декари | Total des terres exploitées: décares | Total operated land area (decares) | — | 0 | `171878.0`, `412211.1`, `218620.0` |
| `cultivated_area_dca` | numeric | `scale` | `printed_agg_rate` | Обработвана земя: всичко — декари | всичко — total: décares | Cultivated land: total area (decares) | — | 0 | `160063.6`, `379823.2`, `200659.4` |
| `avg_area_dca_per_farm` | numeric | `scale` | `curator_derived` | — (не е отпечатано; изчислено като декари / стопанства) | — (non imprimé; calculé comme décares / exploitations) | Average operated area in decares per holding, derived as total_area_dca / farms_n (decares) [D2: total_area_dca / farms_n] | — | 0 | `4.07`, `5.33`, `13.96` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference | — | 0 | `1942_G34_p190` |

### 48. `datasets/02_censuses_and_surveys/economy_02_debt_relief_profession_1934.csv` (`14` rows × `12` columns)
- **Standalone Codebook:** [`economy_02_debt_relief_profession_1934_codebook.md`](codebooks/02_censuses_and_surveys/economy_02_debt_relief_profession_1934_codebook.md) | **BG Title:** 3. Длъжници по занятие и задълженията имъ къмъ 7. VIII. 1934 | **FR Title:** 3. Débiteurs par profession et leurs dettes en date du 7. VIII. 1934

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `filing_wave` | string | `nominal` | `structural_key` | а) Решени дѣла по молбитѣ подадени въ срока отъ 7. VIII. — 7. XII. 1934 / б) 1. V. — 1. IX. 1939 | а) Procès résolus sur les requêtes présentées dans le délai du 7. VIII. — 7. XII. 1934 / б) 1. V. — 1. IX. 1939 | Filing period wave for resolved cases (1934 deadline vs. 1939 deadline) | — | 0 | `1934_wave`, `1939_wave` |
| `oblast` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative region (oblast) | — | 0 | `Burgas`, `Vratsa`, `Plovdiv` |
| `farmers_debtors_n` | integer | `scale` | `printed_primary` | Земедѣлци: брой | Agriculteurs: nom. | Farmers/agriculturists: number of debtors (count) | — | 0 | `19401`, `30154`, `17963` |
| `farmers_debt_1000_lv` | integer | `scale` | `printed_primary` | Земедѣлци: 1000 лв. | Agriculteurs: lv. | Farmers/agriculturists: debt (thousand leva) | — | 0 | `539260`, `724271`, `405644` |
| `artisans_debtors_n` | integer | `scale` | `printed_primary` | Занаятчии: брой | Artisans: nom. | Artisans: number of debtors (count) | — | 0 | `901`, `1153`, `1346` |
| `artisans_debt_1000_lv` | integer | `scale` | `printed_primary` | Занаятчии: 1000 лв. | Artisans: lv. | Artisans: debt (thousand leva) | — | 0 | `32220`, `40946`, `37620` |
| `merchants_debtors_n` | integer | `scale` | `printed_primary` | Търговци: брой | Commerçants: nom. | Merchants: number of debtors (count) | — | 0 | `325`, `429`, `504` |
| `merchants_debt_1000_lv` | integer | `scale` | `printed_primary` | Търговци: 1000 лв. | Commerçants: lv. | Merchants: debt (thousand leva) | — | 0 | `24392`, `50925`, `48864` |
| `total_debtors_n` | integer | `scale` | `printed_agg_rate` | Общо: брой | Total: nom. | Total number of debtors (count) | — | 0 | `20627`, `31736`, `19813` |
| `total_debt_1000_lv` | integer | `scale` | `printed_agg_rate` | Общо: 1000 лв. | Total: lv. | Total debt (thousand leva) | — | 0 | `595872`, `816142`, `492128` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on statutory reference date | — | 0 | `Debt stock as of 7.VIII.1934...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | 0 | `SG_1942_p626_pdf648` |

### 49. `datasets/02_censuses_and_surveys/economy_03_foreign_capital_joint_stock_1937_1941.csv` (`24` rows × `18` columns)
- **Standalone Codebook:** [`economy_03_foreign_capital_joint_stock_1937_1941_codebook.md`](codebooks/02_censuses_and_surveys/economy_03_foreign_capital_joint_stock_1937_1941_codebook.md) | **BG Title:** 6. Акционерни дружества съ преобладаващъ чуждестраненъ капиталъ въ края на 1941 година по стопанска дейность и държави | **FR Title:** 6. Sociétés par actions avec un capital étranger prédominant à la fin de 1941 par activité économique et par pays

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | 1941 (отъ заглавието) / 1941..1937 (въ реда 'Всичко') | 1941 (du titre) / 1941..1937 (dans la ligne 'Total') | Year (1941 for country breakdown; 1937–1941 for totals) | — | 0 | `1941`, `1940`, `1939` |
| `record_type` | string | `nominal` | `structural_key` | — | — | Row type (foreign country, total foreign capital, or total Bulgarian capital) | — | 0 | `foreign_country`, `foreign_total`, `bulgarian_total` |
| `origin_country` | string | `nominal` | `structural_key` | Държави | Pays | Country of capital origin (or total row label) | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `United Kingdom`, `Belgium`, `Bohemia and Moravia` |
| `credit_foundation_mln_lv` | numeric | `scale` | `printed_primary` | Кредитни: основенъ (милиони лева) | De crédit: de fondation (millions de leva) | Credit companies: foundation/charter capital (million leva) | — | 0 | `0.0`, `10.0`, `40.0` |
| `credit_paid_mln_lv` | numeric | `scale` | `printed_primary` | Кредитни: внесенъ (милиони лева) | De crédit: versé (millions de leva) | Credit companies: paid-in capital (million leva) | — | 0 | `0.0`, `10.0`, `40.0` |
| `insurance_foundation_mln_lv` | numeric | `scale` | `printed_primary` | Застрахователни: основенъ (милиони лева) | D'assurances: de fondation (millions de leva) | Insurance companies: foundation/charter capital (million leva) | — | 0 | `2.0`, `0.0`, `3.0` |
| `insurance_paid_mln_lv` | numeric | `scale` | `printed_primary` | Застрахователни: внесенъ (милиони лева) | D'assurances: versé (millions de leva) | Insurance companies: paid-in capital (million leva) | — | 0 | `2.0`, `0.0`, `3.0` |
| `industrial_foundation_mln_lv` | numeric | `scale` | `printed_primary` | Индустриални: основенъ (милиони лева) | Industrielles: de fondation (millions de leva) | Industrial companies: foundation/charter capital (million leva) | — | 0 | `20.4`, `50.7`, `83.4` |
| `industrial_paid_mln_lv` | numeric | `scale` | `printed_primary` | Индустриални: внесенъ (милиони лева) | Industrielles: versé (millions de leva) | Industrial companies: paid-in capital (million leva) | — | 0 | `20.4`, `50.7`, `82.4` |
| `commercial_foundation_mln_lv` | numeric | `scale` | `printed_primary` | Търговски: основенъ (милиони лева) | Commerciales: de fondation (millions de leva) | Commercial companies: foundation/charter capital (million leva) | — | 0 | `0.5`, `2.0`, `0.4` |
| `commercial_paid_mln_lv` | numeric | `scale` | `printed_primary` | Търговски: внесенъ (милиони лева) | Commerciales: versé (millions de leva) | Commercial companies: paid-in capital (million leva) | — | 0 | `0.5`, `2.0`, `0.4` |
| `transport_foundation_mln_lv` | numeric | `scale` | `printed_primary` | Превозни: основенъ (милиони лева) | De transport: de fondation (millions de leva) | Transport companies: foundation/charter capital (million leva) | — | 0 | `0.0`, `16.9`, `6.0` |
| `transport_paid_mln_lv` | numeric | `scale` | `printed_primary` | Превозни: внесенъ (милиони лева) | De transport: versé (millions de leva) | Transport companies: paid-in capital (million leva) | — | 0 | `0.0`, `15.7`, `6.0` |
| `total_foundation_mln_lv` | numeric | `scale` | `printed_agg_rate` | Всичко: основенъ (милиони лева) | Total: de fondation (millions de leva) | Total across sectors: foundation/charter capital (million leva) | — | 0 | `22.9`, `62.7`, `123.8` |
| `total_paid_mln_lv` | numeric | `scale` | `printed_agg_rate` | Всичко: внесенъ (милиони лева) | Total: versé (millions de leva) | Total across sectors: paid-in capital (million leva) | — | 0 | `22.9`, `62.7`, `122.8` |
| `share_of_foreign_paid_pct` | numeric | `scale` | `printed_agg_rate` | Всичко: % | Total: % | Percentage share of total foreign paid-in capital (percent) | — | 9 | `1.9`, `5.1`, `10.1` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on >50% foreign capital definition | — | 0 | `Predominant (>50%) foreign v...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | 0 | `SG_1942_p647_pdf669` |

### 50. `datasets/02_censuses_and_surveys/economy_04_public_debt_schedule_1911_1942.csv` (`32` rows × `14` columns)
- **Standalone Codebook:** [`economy_04_public_debt_schedule_1911_1942_codebook.md`](codebooks/02_censuses_and_surveys/economy_04_public_debt_schedule_1911_1942_codebook.md) | **BG Title:** 14. Положение на държавнитѣ дългове | **FR Title:** 14. Situation de la dette publique

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `debt_class` | string | `nominal` | `structural_key` | Външни дългове / Вѫтрешни дългове (Консолидирани / Неконсолидирани) | Dettes extérieures / Dettes intérieures (Dettes consolidées / non consolidées) | Debt classification section (external/internal, consolidated/unconsolidated) | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `external_consolidated`, `external_unconsolidated`, `internal_consolidated` |
| `loan_name` | string | `nominal` | `structural_key` | Наименование на дълговетѣ | Désignation des dettes | Designation/name of debt or loan | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `State Loan 6% 1892`, `State Loan 5% 1902`, `State Loan 5% 1904` |
| `currency` | string | `nominal` | `structural_key` | Монета | Monnaie | Currency of denomination | — | 0 | `gold_francs`, `french_francs`, `paper_rubles` |
| `nominal_original_1000` | integer | `scale` | `printed_primary` | Първоначална сума (хиляди единици отъ съответната валута) | Valeur nominale (milliers d'unités du change correspondant) | Original nominal value (thousand units of corresponding currency) | — | 5 | `124963`, `106000`, `99980` |
| `balance_1911_jan1_1000` | integer | `scale` | `printed_primary` | Положение на дълговетѣ на 1 януарий 1911: Остатъкъ (хиляди единици отъ съответната валута) | Situation de la dette publique au 1-er janvier 1911: Solde (milliers d'unités du change correspondant) | Balance/remainder of debt on 1 January 1911 (thousand units of corresponding currency) | — | 0 | `86768`, `101605`, `97117` |
| `balance_1939_jan1_1000` | integer | `scale` | `printed_primary` | Положение на дълговетѣ на 1 януарий 1939: Остатъкъ (хиляди единици отъ съответната валута) | Situation de la dette publique au 1-er janvier 1939: Solde (milliers d'unités du change correspondant) | Balance/remainder of debt on 1 January 1939 (thousand units of corresponding currency) | — | 2 | `6772`, `81212`, `79019` |
| `balance_1940_jan1_1000` | integer | `scale` | `printed_primary` | Положение на дълговетѣ на 1 януарий 1940: Остатъкъ (хиляди единици отъ съответната валута) | Situation de la dette publique au 1-er janvier 1940: Solde (milliers d'unités du change correspondant) | Balance/remainder of debt on 1 January 1940 (thousand units of corresponding currency) | — | 2 | `6765`, `81200`, `79011` |
| `balance_1941_jan1_1000` | integer | `scale` | `printed_primary` | Положение на дълговетѣ на 1 януарий 1941: Остатъкъ (хиляди единици отъ съответната валута) | Situation de la dette publique au 1-er janvier 1941: Solde (milliers d'unités du change correspondant) | Balance/remainder of debt on 1 January 1941 (thousand units of corresponding currency) | — | 2 | `6765`, `81192`, `79005` |
| `balance_1942_jan1_1000` | integer | `scale` | `printed_primary` | Положение на дълговетѣ на 1 януарий 1942: Остатъкъ (хиляди единици отъ съответната валута) | Situation de la dette publique au 1-er janvier 1942: Solde (milliers d'unités du change correspondant) | Balance/remainder of debt on 1 January 1942 (thousand units of corresponding currency) | — | 2 | `6765`, `81189`, `78999` |
| `balance_1942_jun30_orig_1000` | integer | `scale` | `printed_primary` | Остатъкъ на 30. VI. 1942: въ съответна монета (хиляди единици) | Solde au 30. VI. 1942: en monnaie correspondante (milliers d'unités) | Balance on 30 June 1942 in corresponding currency (thousand units) | — | 0 | `6765`, `81189`, `78999` |
| `balance_1942_jun30_gold_fr_1000` | integer | `scale` | `printed_primary` | Остатъкъ на 30. VI. 1942: въ златни франка (хиляди единици) | Solde au 30. VI. 1942: en fr. or / en francs-or (milliers d'unités) | Balance on 30 June 1942 in gold francs (thousand gold francs) | — | 0 | `3247`, `74510`, `73430` |
| `balance_1942_jun30_leva_1000` | integer | `scale` | `printed_primary` | Остатъкъ на 30. VI. 1942: въ лева (хиляди единици) | Solde au 30. VI. 1942: en leva (milliers d'unités) | Balance on 30 June 1942 in leva (thousand leva) | — | 0 | `86729`, `1990090`, `1961233` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on p. 687 header date typo | — | 15 | `p.687 header prints '30.VI.1...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, pages, and PDF page reference | — | 0 | `SG_1942_p684-687_pdf706-709` |

### 51. `datasets/02_censuses_and_surveys/households_01_size_by_class_1934.csv` (`451` rows × `8` columns)
- **Standalone Codebook:** [`households_01_size_by_class_1934_codebook.md`](codebooks/02_censuses_and_surveys/households_01_size_by_class_1934_codebook.md) | **BG Title:** 13. Обикновени домакинства споредъ занятието на главата на домакинството и брой на членоветѣ; сѫщо по брой на децата | **FR Title:** 13. Ménages ordinaires d'après la profession du chef de ménage et le nombre de leurs membres; idem d'après le nombre des enfants

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | 1934 (преброяване) | 1934 (recensement) | Census year (1934) | — | 0 | `1934` |
| `sector` | string | `nominal` | `structural_key` | Области на стопанска дейность | Domaines d'activité économique | Domain of economic activity of household head | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `agriculture`, `mining`, `manufacturing` |
| `occupational_status` | string | `nominal` | `structural_key` | Положение въ занятието | Situation dans la profession | Status/position in occupation of household head | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `independent`, `helper`, `employee` |
| `hh_size` | string | `nominal` | `structural_key` | Домакинства съ членове: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 и повече | Ménages ayant des membres: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 et plus | Number of members in household (1 to 11 and more) | — | 0 | `1`, `2`, `3` |
| `hh_size_code` | integer | `nominal` | `structural_key` | Домакинства съ членове: 1..11 и повече | Ménages ayant des membres: 1..11 et plus | Household member count bracket code | — | 0 | `1`, `2`, `3` |
| `count` | integer | `scale` | `printed_primary` | брой (клетки въ 'Домакинства съ членове') | nombre (cellules sous 'Ménages ayant des membres') | Number of ordinary households (count) | — | 0 | `8510`, `42860`, `86920` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on print typos | — | 450 | `Original 1942 print typo: pr...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | 0 | `SG_1942_p33_pdf55` |

### 52. `datasets/02_censuses_and_surveys/households_02_children_by_class_1934.csv` (`287` rows × `7` columns)
- **Standalone Codebook:** [`households_02_children_by_class_1934_codebook.md`](codebooks/02_censuses_and_surveys/households_02_children_by_class_1934_codebook.md) | **BG Title:** 13. Обикновени домакинства споредъ занятието на главата на домакинството и брой на членоветѣ; сѫщо по брой на децата | **FR Title:** 13. Ménages ordinaires d'après la profession du chef de ménage et le nombre de leurs membres; idem d'après le nombre des enfants

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | 1934 (преброяване) | 1934 (recensement) | Census year (1934) | — | 0 | `1934` |
| `sector` | string | `nominal` | `structural_key` | Области на стопанска дейность | Domaines d'activité économique | Domain of economic activity of household head | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `agriculture`, `mining`, `manufacturing` |
| `occupational_status` | string | `nominal` | `structural_key` | Положение въ занятието | Situation dans la profession | Status/position in occupation of household head | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `independent`, `helper`, `employee` |
| `children_up_to_14` | string | `nominal` | `structural_key` | Съ деца до 14 години: 0, 1, 2, 3, 4, 5, 6 и повече | Avec enfants jusqu'à 14 ans: 0, 1, 2, 3, 4, 5, 6 et plus | Number of children up to 14 years (0 to 6 and more) | — | 0 | `0`, `1`, `2` |
| `children_code` | integer | `nominal` | `structural_key` | Съ деца до 14 години: 0..6 и повече | Avec enfants jusqu'à 14 ans: 0..6 et plus | Children count bracket code | — | 0 | `0`, `1`, `2` |
| `count` | integer | `scale` | `printed_primary` | брой (клетки въ 'Съ деца до 14 години') | nombre (cellules sous 'Avec enfants jusqu'à 14 ans') | Number of ordinary households (count) | — | 0 | `125062`, `170852`, `196256` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | 0 | `SG_1942_p33_pdf55` |

### 53. `datasets/02_censuses_and_surveys/households_03_budgets_by_class_1927_1928.csv` (`1056` rows × `17` columns)
- **Standalone Codebook:** [`households_03_budgets_by_class_1927_1928_codebook.md`](codebooks/02_censuses_and_surveys/households_03_budgets_by_class_1927_1928_codebook.md) | **BG Title:** 1. Приходъ и разходъ, по пера на бюджета, на 173 чиновнически и 93 работнически домакинства, разпредѣлени въ групи споредъ голѣмината на годишния имъ приходъ презъ времето отъ 1. VI. 1927 до 31. V. 1928 г. | **FR Title:** 1. Revenus et dépenses, par chapitres du budget, de 173 ménages de fonctionnaires et 93 ménages d'ouvriers, répartis en groupes d'après l'importance de leurs revenus annuels pour la période du 1. VI. 1927 au 31. V. 1928

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `survey_period` | string | `nominal` | `structural_key` | презъ времето отъ 1. VI. 1927 до 31. V. 1928 г. | pour la période du 1. VI. 1927 au 31. V. 1928 | Survey period (1 June 1927 to 31 May 1928, from table title) | — | 0 | `1927-06-01/1928-05-31` |
| `social_group` | string | `nominal` | `structural_key` | a) 173 чиновнически домакинства *) / b) 93 работнически домакинства *) | a) 173 ménages de fonctionnaires *) / b) 93 ménages d'ouvriers *) | Household social group identifier (civil servants' households / workers' households) | — | 0 | `civil_servants_173`, `workers_93` |
| `social_group_bg` | string | `nominal` | `structural_key` | a) 173 чиновнически домакинства *) / b) 93 работнически домакинства *) | a) 173 ménages de fonctionnaires *) / b) 93 ménages d'ouvriers *) | 173 civil servants' households / 93 workers' households (Bulgarian subheading) | — | 0 | `Чиновнически домакинства (n=...`, `Работнически домакинства (n=...` |
| `social_group_en` | string | `nominal` | `structural_key` | a) 173 чиновнически домакинства *) / b) 93 работнически домакинства *) | a) 173 ménages de fonctionnaires *) / b) 93 ménages d'ouvriers *) | 173 civil servants' households / 93 workers' households (English rendering) | — | 0 | `Civil servants' households (...`, `Workers' households (n=93)` |
| `income_bracket` | string | `nominal` | `structural_key` | Домакинства, чийто годишенъ приходъ е лв. | Ménages dont le revenu annuel est de lévas | Households whose annual income is (leva, bracket identifier) | — | 0 | `under_36000`, `36000_48000`, `48000_60000` |
| `income_bracket_bg` | string | `nominal` | `structural_key` | Домакинства, чийто годишенъ приходъ е лв.: по-малко отъ 36,000; 36,000—48,000; 48,000—60,000; 60,000—72,000; 72,000—84,000; 84,000—96,000; повече отъ 96,000 | Ménages dont le revenu annuel est de lévas: moins de 36,000; 36,000—48,000; 48,000—60,000; 60,000—72,000; 72,000—84,000; 84,000—96,000; plus de 96,000 | Households whose annual income is in leva (Bulgarian bracket header) | — | 0 | `По-малко от 36 000 лв.`, `36 000–48 000 лв.`, `48 000–60 000 лв.` |
| `income_bracket_en` | string | `nominal` | `structural_key` | Домакинства, чийто годишенъ приходъ е лв. | Ménages dont le revenu annuel est de lévas | Households whose annual income is in leva (English rendering of bracket header) | — | 0 | `Under 36,000 leva`, `36,000–48,000 leva`, `48,000–60,000 leva` |
| `n_households` | integer | `scale` | `printed_primary` | Заб. *): „Тия домакинства, въ зависимость отъ прихода, сѫ разпредѣлени, както следва: ... — [брой] дом.“ (СГ 1931, стр. 346, 348; не е отпечатано като колонен надпис) | Note *): «Ces ménages sont répartis, en dépendance du revenu, comme suit : ... — [nombre] ménages» (SG 1931, pp. 347, 349; non imprimé comme en-tête de colonne) | Number of households in income bracket (from footnote *) on SG 1931 pp. 346–349) | Footnote *) on SG 1931 p. 346 (173 чиновнически домакинства: 26, 31, 24, 30, 18, 10, 34) and p. 348 (93 работнически домакинства: 39, 28, 17, 4, 3, 1, 1). Note: French p. 347 prints 173 in subtitle but misprints bracket 1 as 29 ménages (bracket sum 176 vs. 173). | 0 | `26`, `31`, `24` |
| `budget_side` | string | `nominal` | `structural_key` | Приходъ отъ: (и Разходъ) | Revenus de: (et Dépenses) | Budget side: Income from / Expenditure | — | 0 | `income`, `expenditure` |
| `item_type` | string | `nominal` | `structural_key` | — (структура на редоветѣ въ Пера на бюджета: редовни, Всичко редовни приходи, извънредни) | — (structure des lignes dans Chapitres du budget: ordinaires, Total des revenus ordin., extraordinaires) | Curator classification of budget stub row (regular item, printed regular subtotal, extraordinary item) | — | 0 | `regular`, `subtotal_regular`, `extraordinary` |
| `item_code` | string | `nominal` | `structural_key` | Пера на бюджета | Chapitres du budget | Budget item identifier (slug for printed stub chapter) | — | 0 | `inc_main_occ_head`, `inc_sec_occ_head`, `inc_main_occ_spouse` |
| `item_label_bg` | string | `nominal` | `structural_key` | Пера на бюджета | Chapitres du budget | Chapters of the budget (Bulgarian stub label) | — | 0 | `Главно занятие на домакина`, `Допълнително занятие на дома...`, `Главно занятие на съпругата` |
| `item_label_en` | string | `nominal` | `structural_key` | Пера на бюджета | Chapitres du budget | Chapters of the budget (English rendering) | — | 0 | `Main occupation of household...`, `Secondary occupation of hous...`, `Main occupation of spouse` |
| `avg_per_household_lv` | integer | `scale` | `printed_primary` | a) Срѣдно на домакинство (лв.) | a) Moyenne par ménage (lévas) | Average per household (leva) | — | 0 | `26876`, `52`, `112` |
| `pct_of_total_calc` | numeric | `scale` | `curator_derived` | — (изчислено до 2 знака; въ d) е отпечатано закръглено: На сто отъ общия прих. или разходъ) | — (calculé à 2 décimales; en d) est imprimé arrondi: Pour cent des rev. ou des dépenses totales) | Calculated percentage of total income or expenditure (2 decimals; panel d prints 1-decimal rounded percentages) [D3: 100 * item_leva / total_leva (exact 2-decimal verification counterpart alongside printed rounded %)] | — | 0 | `77.89`, `0.15`, `0.32` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `1931_G23_p346-347`, `1931_G23_p348-349` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Editorial/source note on printed table quirks | — | 922 | `French footnote p.347 mispri...`, `ORIGINAL_1931_PRINT_QUIRK: p...` |

### 54. `datasets/02_censuses_and_surveys/housing_01_buildings_1910_1934.csv` (`72` rows × `8` columns)
- **Standalone Codebook:** [`housing_01_buildings_1910_1934_codebook.md`](codebooks/02_censuses_and_surveys/housing_01_buildings_1910_1934_codebook.md) | **BG Title:** 1. Сгради въ Царството по начинъ на използуването | **FR Title:** Bâtiments dans le Royaume d'après le mode d'utilisation

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `census_year` | integer | `scale` | `structural_key` | 1910 / 1920 / 1926 / 1934 | 1910 / 1920 / 1926 / 1934 | Year (1910, 1920, 1926, 1934 column spanners) | — | 0 | `1910`, `1920`, `1926` |
| `usage_group` | string | `nominal` | `structural_key` | Само за живѣене / За живѣене и за други цели | Pour habitation seulement / Pour habitation et autres buts | Mode of use group identifier (for dwelling only / for dwelling and other purposes / non-dwelling) | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `dwelling_only`, `mixed_dwelling_other`, `non_dwelling_only` |
| `building_type` | string | `nominal` | `structural_key` | Категории сгради | Catégories de bâtiments | Categories of buildings (slug) | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `ordinary_houses`, `collective_dwellings`, `public_admin` |
| `type_bg` | string | `nominal` | `structural_key` | Категории сгради | Catégories de bâtiments | Categories of buildings (Bulgarian stub label) | — | 0 | `Обикновени къщи`, `Други сгради за живеене (хот...`, `Учреждения и сгради за общес...` |
| `type_en` | string | `nominal` | `structural_key` | Категории сгради | Catégories de bâtiments | Categories of buildings (English rendering) | — | 0 | `Ordinary houses`, `Other residential buildings ...`, `Public administration buildi...` |
| `residence` | string | `nominal` | `structural_key` | Въ градоветѣ / Въ селата | Dans les villes / Dans les villages | In towns / In villages (urban/rural column subheader) | — | 0 | `urban`, `rural` |
| `count` | integer | `scale` | `printed_primary` | Въ градоветѣ / Въ селата (число сгради) | Dans les villes / Dans les villages (nombre de bâtiments) | Number of buildings in towns / in villages | — | 0 | `117656`, `356327`, `147246` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `1942_G34_p456` |

### 55. `datasets/02_censuses_and_surveys/justice_01_convicted_occupation_1941.csv` (`180` rows × `7` columns)
- **Standalone Codebook:** [`justice_01_convicted_occupation_1941_codebook.md`](codebooks/02_censuses_and_surveys/justice_01_convicted_occupation_1941_codebook.md) | **BG Title:** 5. Осждени лица презъ 1941 година по занятия и народность | **FR Title:** Individus condamnés en 1941 par professions et par nationalité

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | презъ 1941 година | en 1941 | Year (1941, from table title) | — | 0 | `1941` |
| `sex` | string | `nominal` | `structural_key` | Мѫже / Жени | Hommes / Femmes | Men / Women (printed section dividers) | — | 0 | `male`, `female` |
| `law_type` | string | `nominal` | `structural_key` | По Наказателния законъ / По нарочнитѣ закони | D'après le code pénal / D'après les lois spéciales | According to the penal code / According to the special laws | — | 0 | `penal_code`, `special_laws` |
| `crime_group` | string | `nominal` | `structural_key` | Групи престѫпления | Groupes de crimes et délits | Groups of crimes and offences | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `state`, `persons`, `property` |
| `occupation` | string | `nominal` | `structural_key` | Области на стопанска дейность | Domaines d'activité économique | Domains of economic activity (table title: by occupations/professions) | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `agriculture`, `mining`, `manufacturing` |
| `count` | integer | `scale` | `printed_primary` | Осждени лица (по области на стопанска дейность) | Individus condamnés (par domaines d'activité économique) | Number of convicted persons by domain of economic activity | — | 0 | `1032`, `1`, `118` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `SG_1942_p804-805_pdf826-827` |

### 56. `datasets/02_censuses_and_surveys/justice_02_convicted_nationality_1941.csv` (`96` rows × `7` columns)
- **Standalone Codebook:** [`justice_02_convicted_nationality_1941_codebook.md`](codebooks/02_censuses_and_surveys/justice_02_convicted_nationality_1941_codebook.md) | **BG Title:** 5. Осждени лица презъ 1941 година по занятия и народность | **FR Title:** Individus condamnés en 1941 par professions et par nationalité

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | презъ 1941 година | en 1941 | Year (1941, from table title) | — | 0 | `1941` |
| `sex` | string | `nominal` | `structural_key` | Мѫже / Жени | Hommes / Femmes | Men / Women (printed section dividers) | — | 0 | `male`, `female` |
| `law_type` | string | `nominal` | `structural_key` | По Наказателния законъ / По нарочнитѣ закони | D'après le code pénal / D'après les lois spéciales | According to the penal code / According to the special laws | — | 0 | `penal_code`, `special_laws` |
| `crime_group` | string | `nominal` | `structural_key` | Групи престѫпления | Groupes de crimes et délits | Groups of crimes and offences | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `state`, `persons`, `property` |
| `nationality` | string | `nominal` | `structural_key` | Народность | Nationalité | Nationality | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `Bulgarians`, `Turks`, `Greeks` |
| `count` | integer | `scale` | `printed_primary` | Осждени лица (по народность) | Individus condamnés (par nationalité) | Number of convicted persons by nationality | — | 0 | `1246`, `67`, `1` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `SG_1942_p805_pdf827` |

### 57. `datasets/02_censuses_and_surveys/justice_03_convicted_recidivism_1941.csv` (`12` rows × `9` columns)
- **Standalone Codebook:** [`justice_03_convicted_recidivism_1941_codebook.md`](codebooks/02_censuses_and_surveys/justice_03_convicted_recidivism_1941_codebook.md) | **BG Title:** 5. Осждени лица презъ 1941 година по занятия и народность | **FR Title:** Individus condamnés en 1941 par professions et par nationalité

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | презъ 1941 година | en 1941 | Year (1941, from table title) | — | 0 | `1941` |
| `sex` | string | `nominal` | `structural_key` | Мѫже / Жени | Hommes / Femmes | Men / Women (printed section dividers) | — | 0 | `male`, `female` |
| `law_type` | string | `nominal` | `structural_key` | По Наказателния законъ / По нарочнитѣ закони | D'après le code pénal / D'après les lois spéciales | According to the penal code / According to the special laws | — | 0 | `penal_code`, `special_laws` |
| `crime_group` | string | `nominal` | `structural_key` | Групи престѫпления | Groupes de crimes et délits | Groups of crimes and offences | — | 0 | `state`, `persons`, `property` |
| `total_convicted` | integer | `scale` | `printed_primary` | Всичко | Total | Total (all convicted persons) | — | 0 | `1352`, `5452`, `10979` |
| `general_crime_convicted` | integer | `scale` | `printed_primary` | Лица осѫдени за престѫпления отъ общъ характеръ — Всичко | Individus condamnés pour crimes et délits de caractère général — Total | Persons convicted for crimes and offences of general character — Total | — | 0 | `1338`, `1648`, `10870` |
| `recidivists` | integer | `scale` | `printed_primary` | Лица осѫдени за престѫпления отъ общъ характеръ — отъ тѣхъ съ предишни осѫждания: всичко | Individus condamnés pour crimes et délits de caractère général — dont avec condamnations antérieures: total | Persons convicted for crimes of general character — of whom with previous convictions: total | — | 0 | `335`, `434`, `3324` |
| `recidivism_pct` | numeric | `scale` | `printed_agg_rate` | Лица осѫдени за престѫпления отъ общъ характеръ — отъ тѣхъ съ предишни осѫждания: % | Individus condamnés pour crimes et délits de caractère général — dont avec condamnations antérieures: % | Persons convicted for crimes of general character — of whom with previous convictions: % | — | 0 | `25.0`, `26.3`, `30.6` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `SG_1942_p805_pdf827` |

### 58. `datasets/02_censuses_and_surveys/labor_01_artisans_census_1936.csv` (`26` rows × `8` columns)
- **Standalone Codebook:** [`labor_01_artisans_census_1936_codebook.md`](codebooks/02_censuses_and_surveys/labor_01_artisans_census_1936_codebook.md) | **BG Title:** 2. Занаятчии по занаятъ и народность — (Продължение и край) | **FR Title:** Artisans par profession et par nationalité (Suite et fin)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `census_date` | string | `nominal` | `structural_key` | — | — | Census reference date (1936-09-15) | — | 0 | `1936-09-15` |
| `dimension` | string | `nominal` | `structural_key` | Народность / Образование (SG 1942 pp.72–73) | Nationalité / Instruction (SG 1942 pp.72–73) | Classification dimension (nationality and education dimensions) | — | 0 | `education`, `nationality` |
| `category_code` | string | `nominal` | `structural_key` | Българи / Турци / Цигани / Арменци / Евреи / Други и непоказани; степени на образование (pp.72–73) | Bulgares / Turcs / Tsiganes / Arméniens / Juifs / Autres et non déclarés; degrés d'instruction (pp.72–73) | Category identifier (nationality and education classifications) | — | 0 | `primary_incomplete`, `primary_complete`, `secondary_incomplete` |
| `category_bg` | string | `nominal` | `structural_key` | Българи / Турци / Цигани / Арменци / Евреи / Други и непоказани (на стр. 72-73) | Bulgares / Turcs / Tzigans / Arméniens / Juifs / Autres et non déclarés (pp. 72-73) | Category label in Bulgarian (nationality and education classifications) | — | 0 | `Основно незавършено`, `Основно завършено`, `Средно незавършено` |
| `category_en` | string | `nominal` | `structural_key` | Българи / Турци / Цигани / Арменци / Евреи / Други и непоказани (на стр. 72-73) | Bulgares / Turcs / Tzigans / Arméniens / Juifs / Autres et non déclarés (pp. 72-73) | Category label in English (nationality and education classifications) | — | 0 | `Primary incomplete`, `Primary complete`, `Secondary incomplete` |
| `sex` | string | `nominal` | `structural_key` | м / ж | h / f | Male / Female (m / f) | — | 0 | `male`, `female` |
| `count` | integer | `scale` | `printed_primary` | Занаятчии (м / ж) | Artisans (h / f) | Number of artisans by sex (summary totals across nationality and education breakdowns) | — | 0 | `51317`, `1882`, `9858` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `1942_G34_p72-73` |

### 59. `datasets/02_censuses_and_surveys/labor_02_private_employees_1936.csv` (`140` rows × `10` columns)
- **Standalone Codebook:** [`labor_02_private_employees_1936_codebook.md`](codebooks/02_censuses_and_surveys/labor_02_private_employees_1936_codebook.md) | **BG Title:** 4. Служащи по възрасть и видъ на службата | **FR Title:** Employés par âge, d'après l'espèce de l'emploi

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `census_date` | string | `nominal` | `structural_key` | — | — | Census reference date (1936-06-01) | — | 0 | `1936-06-01` |
| `role_code` | string | `nominal` | `structural_key` | видъ на службата: Общи служби / Служби присѫщи на заведението | l'espèce de l'emploi: Emplois généraux / Emplois inhérents à l'établissement | Kind of employment identifier (role subcolumn slug) | — | 0 | `office_managers`, `office_clerks`, `traveling_sales` |
| `role_bg` | string | `nominal` | `structural_key` | Канцеларски персоналъ (Ръководители / Изпълнители); Пѫтуващи служители; Хора на изкуството; Аптекари; Други заети въ здравеопазване и лѣчение; Учители; Други заети въ наука и образование; Други специални служби (Ръководители / Изпълнители) | Personnel de bureau (Dirigeants / Exécutants); Commis-voyageurs; Personnes s'occupant d'art; Pharmaciens; Autres personnes occupées à l'hygiène et aux soins médicaux; Instituteurs; Autres personnes occupées à la science et à l'instruction; Autres emplois spéciaux (Dirigeants / Exécutants) | Kind of employment column header (Bulgarian) | — | 0 | `Канцеларски персонал — Ръков...`, `Канцеларски персонал — Изпъл...`, `Пътуващи служители` |
| `role_en` | string | `nominal` | `structural_key` | видъ на службата | l'espèce de l'emploi | Kind of employment column header (English rendering) | — | 0 | `Office managers`, `Office clerks / staff`, `Traveling salesmen / agents` |
| `education_code` | string | `nominal` | `structural_key` | — (стр. 90-91 показватъ 'Възрасть въ навършени години', а не образование) | — (pp. 90-91 montrent 'Age en années révolues', non l'instruction) | Education level identifier (education-by-role breakdown) | — | 0 | `primary_incomplete`, `primary_complete`, `secondary_incomplete` |
| `education_bg` | string | `nominal` | `structural_key` | — (стр. 90-91 показватъ 'Възрасть въ навършени години', а не образование) | — (pp. 90-91 montrent 'Age en années révolues', non l'instruction) | Education level in Bulgarian (education-by-role breakdown) | — | 0 | `Основно незавършено`, `Основно завършено`, `Средно незавършено` |
| `education_en` | string | `nominal` | `structural_key` | — (стр. 90-91 показватъ 'Възрасть въ навършени години', а не образование) | — (pp. 90-91 montrent 'Age en années révolues', non l'instruction) | Education level in English (education-by-role breakdown) | — | 0 | `Primary incomplete`, `Primary complete`, `Secondary incomplete` |
| `sex` | string | `nominal` | `structural_key` | м / ж | h / f | Male / Female (m / f) | — | 0 | `male`, `female` |
| `count` | integer | `scale` | `printed_primary` | Служащи (м / ж) | Employés (h / f) | Number of employees by role, education, and sex | — | 0 | `38`, `0`, `98` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `1942_G34_p90-91` |

### 60. `datasets/02_censuses_and_surveys/labor_03_civil_servants_pension_census_1937.csv` (`18` rows × `13` columns)
- **Standalone Codebook:** [`labor_03_civil_servants_pension_census_1937_codebook.md`](codebooks/02_censuses_and_surveys/labor_03_civil_servants_pension_census_1937_codebook.md) | **BG Title:** 2. Участвуващи лица въ фонда по образование и размѣръ на заплатата | **FR Title:** Personnes participant au fonds par instruction, d'après le montant du traitement

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `sex` | string | `nominal` | `structural_key` | Мѫже (и Жени) | Hommes (et Femmes) | Men / Women (section header) | — | 0 | `male`, `female` |
| `monthly_salary_bracket_lv` | string | `nominal` | `structural_key` | Месечна заплата (лева) | Traitement mensuel (leva) | Monthly salary (leva, bracket stub) | — | 0 | `up_to_1000`, `1001_1500`, `1501_2000` |
| `edu_primary_incomplete` | integer | `scale` | `printed_primary` | Образование — основно — незавършено | Instruction — primaire — Inachevée | Education — primary — incomplete | — | 0 | `7451`, `18202`, `11059` |
| `edu_primary_complete` | integer | `scale` | `printed_primary` | Образование — основно — завършено | Instruction — primaire — achevée | Education — primary — complete | — | 0 | `1058`, `6190`, `5878` |
| `edu_secondary_incomplete` | integer | `scale` | `printed_primary` | Образование — срѣдно — незавършено | Instruction — secondaire — Inachevée | Education — secondary — incomplete | — | 0 | `287`, `1917`, `4883` |
| `edu_secondary_complete` | integer | `scale` | `printed_primary` | Образование — срѣдно — завършено | Instruction — secondaire — achevée | Education — secondary — complete | — | 0 | `240`, `558`, `5060` |
| `edu_higher_incomplete` | integer | `scale` | `printed_primary` | Образование — висше — незавършено | Instruction — supérieure — Inachevée | Education — higher — incomplete | — | 0 | `15`, `42`, `234` |
| `edu_higher_complete` | integer | `scale` | `printed_primary` | Образование — висше — завършено | Instruction — supérieure — achevée | Education — higher — complete | — | 0 | `19`, `114`, `359` |
| `edu_illiterate` | integer | `scale` | `printed_primary` | неграмотни | illettrés | Illiterate | — | 0 | `116`, `282`, `82` |
| `edu_self_taught` | integer | `scale` | `printed_primary` | самоуци | autodidactes | Self-taught | — | 0 | `38`, `64`, `37` |
| `total_fund_participants` | integer | `scale` | `printed_agg_rate` | Всичко (Участвуващи лица въ фонда) | Total (Personnes participant au fonds) | Total (persons participating in the fund) | — | 0 | `9224`, `27369`, `27592` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Editorial/source note | — | 16 | `1937 State Pension Fund Cens...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `SG_1942_p79_pdf101` |

### 61. `datasets/02_censuses_and_surveys/military_01_army_gendarmerie_1930.csv` (`12` rows × `9` columns)
- **Standalone Codebook:** [`military_01_army_gendarmerie_1930_codebook.md`](codebooks/02_censuses_and_surveys/military_01_army_gendarmerie_1930_codebook.md) | **BG Title:** Войската, жандармерията и граничната стража къмъ 31 декемврий 1930 год.*) | **FR Title:** L'armée, la gendarmerie et la garde frontière vers le 31 décembre 1930*)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `branch` | string | `nominal` | `structural_key` | I. Войска (и Жандармерия / Гранична стража) | I. Armée (et Gendarmerie / Garde frontière) | Armed service branch (Army, Gendarmerie, Border Guard) | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `Army`, `Gendarmerie`, `Border Guard` |
| `unit_type` | string | `nominal` | `structural_key` | Части | Espèces d'armes | Units / Types of arms | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `Royal Suite`, `Ministry of War`, `Military School` |
| `officers` | integer | `scale` | `printed_primary` | Офицери | Officiers | Officers | — | 0 | `4`, `58`, `35` |
| `ncos` | integer | `scale` | `printed_primary` | Подофицери | Sous-officiers | Non-commissioned officers | — | 0 | `0`, `65`, `836` |
| `volunteers` | integer | `scale` | `printed_primary` | Доброволци | Volontaires | Volunteers | — | 0 | `0`, `300`, `11335` |
| `personnel_total_calc` | integer | `scale` | `curator_derived` | — (не е отпечатано; сума отъ Офицери + Подофицери + Доброволци) | — (non imprimé; somme de Officiers + Sous-officiers + Volontaires) | Calculated sum of officers, non-commissioned officers, and volunteers (no total column printed on scan) [D3: officers + ncos + volunteers (exact additive verification counterpart)] | — | 0 | `4`, `58`, `400` |
| `horses` | integer | `scale` | `printed_primary` | Коне | Chevaux | Horses | — | 0 | `0`, `20`, `145` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Editorial/source note | — | 0 | `Treaty of Neuilly (Art. 66) ...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `SG_1931_p445_pdf482` |

### 62. `datasets/02_censuses_and_surveys/politics_01_parliament_elite_1939_1940.csv` (`364` rows × `7` columns)
- **Standalone Codebook:** [`politics_01_parliament_elite_1939_1940_codebook.md`](codebooks/02_censuses_and_surveys/politics_01_parliament_elite_1939_1940_codebook.md) | **BG Title:** 6. Законодателни избори 1939/40 — лица, кандидати и избрани за народни представители по възрасть и образование — по области | **FR Title:** Elections législatives 1939/40 — candidats pour députés et députés élus d'après l'âge et l'instruction, par régions administratives

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `election_year` | string | `nominal` | `structural_key` | 1939/40 | 1939/40 | Legislative elections 1939/40 | — | 0 | `1939/40` |
| `dimension` | string | `nominal` | `structural_key` | Възрасть / Образование (и Занятие отъ Таблица 7 на стр. 779-780) | Age / Instruction (et Profession du Tableau 7, pp. 779-780) | Age / Instruction (and Occupation from Table 7 continuing past p. 779) | — | 0 | `age`, `education`, `occupation` |
| `category` | string | `nominal` | `structural_key` | Възрасть / Образование | Age / Instruction | Stub category under Age or Instruction | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `30-34`, `35-39`, `40-44` |
| `status` | string | `nominal` | `structural_key` | Кандидати / Избрани | Candidats / Elus | Candidates / Elected | — | 0 | `candidate`, `elected` |
| `region` | string | `nominal` | `structural_key` | Бургасъ / Вратца / Пловдивъ / Плѣвенъ / София / Ст.-Загора / Шуменъ / Всичко / XXIV О. Н. С. | Bourgas / Vratza / Plovdiv / Pléven / Sofia / St.-Zagora / Choumen / Total / XXIV A. N. Ordinaire | Administrative region column header | — | 0 | `Bourgas`, `Vratsa`, `Plovdiv` |
| `count` | integer | `scale` | `printed_primary` | Лица, кандидати и избрани за народни представители | Candidats pour députés et députés élus | Number of candidates / elected deputies | — | 0 | `7`, `5`, `6` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `SG_1942_p779_pdf801` |

### 63. `datasets/02_censuses_and_surveys/politics_02_parliament_elites_1899_1931.csv` (`882` rows × `8` columns)
- **Standalone Codebook:** [`politics_02_parliament_elites_1899_1931_codebook.md`](codebooks/02_censuses_and_surveys/politics_02_parliament_elites_1899_1931_codebook.md) | **BG Title:** 3. Народни представители по политически партии и групировки / 4. Народни представители по професия / 5. Народни представители по образование | **FR Title:** 3. Députés d'après les partis et les groupements politiques / 4. Députés d'après la profession / 5. Députés d'après l'instruction

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `assembly` | string | `nominal` | `structural_key` | Народни представители — отъ X–XXIII Обикн. нар. събрание | Députés — X–XXIII Assemblée nation. ordinaire | Ordinary National Assembly Roman numeral (X to XXIII) | — | 0 | `X`, `XI`, `XII` |
| `year` | integer | `scale` | `structural_key` | — (годинитѣ 1899, 1901, 1902 и т.н. не сѫ отпечатани въ заглавкитѣ на колонитѣ на стр. 452-454) | — (les années 1899, 1901, 1902 etc. ne sont pas imprimées dans les en-têtes des colonnes aux pp. 452-454) | Assembly election year assigned from external chronology (not printed in column headers on pp. 452-454) | — | 0 | `1899`, `1901`, `1902` |
| `dimension` | string | `nominal` | `structural_key` | Партии, къмъ които се числятъ народнитѣ прѣдставители / Професии / Образование | Partis auxquels sont attachés les députés / Professions / Instruction | Classification dimension (Party / Profession / Education) | — | 0 | `profession`, `education`, `party` |
| `category` | string | `nominal` | `structural_key` | Партии, къмъ които се числятъ народнитѣ прѣдставители / Професии / Образование | Partis auxquels sont attachés les députés / Professions / Instruction | Stub category under party, profession, or education | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `farmers_landowners`, `industrialists_artisans`, `merchants_bankers` |
| `count` | integer | `scale` | `printed_primary` | а) Абсолютни числа | a) Nombres absolus | Absolute numbers of deputies | — | 0 | `17`, `35`, `42` |
| `assembly_total` | integer | `scale` | `printed_agg_rate` | а) Абсолютни числа  /  Всичко (редъ въ края на таблицата) | a) Nombres absolus  /  Total (ligne au bas du tableau) | Total deputies in assembly (printed bottom total row on SG 1931 pp. 452–454) | — | 0 | `169`, `167`, `189` |
| `share_pct` | numeric | `scale` | `curator_derived` | б) Относителни числа | b) Nombres relatifs | Percentage share of assembly total (1 decimal, printed section b) Относителни числа) [D2: round(100 * count / assembly_total, 3) for dimension='party' (SG 1931 p.452 prints counts only); verbatim printed under b) Относителни числа for profession and education (pp.453-454)] | Printed directly under b) Относителни числа in Tables 4-5 (SG 1931 pp. 453-454); derived as count / assembly_total * 100 for Table 3 (dimension="party", p. 452) which prints absolute numbers only. | 0 | `10.1`, `21.0`, `22.2` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `SG_1931_p453_pdf480`, `SG_1931_p454_pdf481`, `SG_1931_p452_pdf479` |

### 64. `datasets/02_censuses_and_surveys/politics_03_parliament_elites_harmonized_1899_1940.csv` (`16` rows × `12` columns)
- **Standalone Codebook:** [`politics_03_parliament_elites_harmonized_1899_1940_codebook.md`](codebooks/02_censuses_and_surveys/politics_03_parliament_elites_harmonized_1899_1940_codebook.md) | **BG Title:** 4. Народни представители по професия / 5. Народни представители по образование (1931) и 6. Законодателни избори 1939/40 (1942) | **FR Title:** 4. Députés d'après la profession / 5. Députés d'après l'instruction (1931) et 6. Elections législatives 1939/40 (1942)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `assembly` | string | `nominal` | `structural_key` | X–XXIII Обикн. нар. събрание / XXIV О. Н. С. | X–XXIII Assemblée nation. ordinaire / XXIV A. N. Ordinaire | Ordinary National Assembly Roman numeral | — | 0 | `X`, `XI`, `XII` |
| `year` | integer | `scale` | `structural_key` | — (не е отпечатано за X–XXIII; '1939/40' въ заглавието на стр. 779) | — (non imprimé pour X–XXIII; '1939/40' dans le titre p. 779) | Election year (curator-supplied for X-XXIII; 1939/40 printed in title on p. 779) | — | 0 | `1899`, `1901`, `1902` |
| `deputies_total` | integer | `scale` | `printed_primary` | Всичко (Избрани на стр. 779; общъ редъ на стр. 453-454) | Total (Elus p. 779; ligne total pp. 453-454) | Total elected deputies | — | 0 | `169`, `167`, `189` |
| `farmers_n` | integer | `scale` | `printed_primary` | Земледѣлци и селски стопани (а) Абсолютни числа) | Agriculteurs et propriétaires fonciers (a) Nombres absolus) | Farmers and landowners — absolute number | — | 0 | `17`, `35`, `42` |
| `farmers_pct` | numeric | `scale` | `curator_derived` | — | — | Farmers share of deputies in % (calculated for 1939/40 since p. 779 prints counts only) [D2: 100 * farmers_n / deputies_total (computed for 1939/40 where SG 1942 p. 779 prints counts only; printed directly for 1899-1931)] | — | 0 | `10.1`, `21.0`, `22.2` |
| `lawyers_n` | integer | `scale` | `printed_primary` | Свободни професии: адвокати и прошенописци (а) Абсолютни числа) | Professions libres: avocats et composit. de pétitions (a) Nombres absolus) | Lawyers and petition drafters — absolute number | — | 0 | `63`, `60`, `61` |
| `lawyers_pct` | numeric | `scale` | `curator_derived` | — | — | Lawyers and petition drafters share of deputies in % (calculated for 1939/40) [D2: 100 * lawyers_n / deputies_total (computed for 1939/40 where SG 1942 p. 779 prints counts only; printed directly for 1899-1931)] | — | 0 | `37.3`, `35.9`, `32.3` |
| `university_completed_n` | integer | `scale` | `curator_derived` | Висше — завършено (1899–1931 SG 1931 p.454: юридическо + друго завършено; 1939/40 SG 1942 p.779: Висше — з) | Supérieure — achevée (1899–1931 SG 1931 p.454: juridique + autre achevée; 1939/40 SG 1942 p.779) | Higher education completed — absolute number [D1: 1899-1931 (SG 1931 p. 454): Висше юридическо завършено + Висше друго завършено (e.g. XXIII ONS 121+36=157); 1939/40 (SG 1942 p. 779): directly printed 1:1 (Висше — з)] | з) Завършено, (a) achevée (SG 1942, p. 779) | 0 | `45`, `59`, `43` |
| `university_completed_pct` | numeric | `scale` | `curator_derived` | — | — | Higher education completed share of deputies in % (calculated for 1939/40) [D2: 100 * university_completed_n / deputies_total (computed for 1939/40 where SG 1942 p. 779 prints counts only; printed directly for 1899-1931)] | — | 0 | `26.6`, `35.3`, `31.2` |
| `primary_only_n` | integer | `scale` | `printed_primary` | Първоначално (стр. 454) / Първоначално — з (стр. 779) | Primaire (p. 454) / Primaire — a (p. 779) | Primary education — absolute number | — | 0 | `20`, `28`, `39` |
| `primary_only_pct` | numeric | `scale` | `curator_derived` | — | — | Primary education share of deputies in % (calculated for 1939/40) [D2: 100 * primary_only_n / deputies_total (computed for 1939/40 where SG 1942 p. 779 prints counts only; printed directly for 1899-1931)] | — | 0 | `11.8`, `16.8`, `20.6` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `SG_1931_p453-454`, `SG_1942_p779` |

### 65. `datasets/02_censuses_and_surveys/state_01_civil_service_ministries_1941_1942.csv` (`19` rows × `9` columns)
- **Standalone Codebook:** [`state_01_civil_service_ministries_1941_1942_codebook.md`](codebooks/02_censuses_and_surveys/state_01_civil_service_ministries_1941_1942_codebook.md) | **BG Title:** 1. Държавни служители, кредити и платени суми за заплати и други възнаграждения | **FR Title:** Fonctionnaires et employés de l'Etat, crédits et sommes payées pour les appointements et autres gratifications

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `budget_category` | string | `nominal` | `structural_key` | Министерства / Дирекции / Фондове (раздѣли въ таблицата) | Ministères / Directions / Fonds (sections du tableau) | Budget section (state budget, autonomous railways, autonomous funds) | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `state_budget`, `autonomous_railways`, `autonomous_funds` |
| `institution_en` | string | `nominal` | `structural_key` | Министерства / Дирекции / Фондове | Ministères / Directions / Fonds | Ministries / Directorates / Funds (English rendering) | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `Supreme Government (Court, P...`, `General Directorate of Publi...`, `High and Regional Audit Courts...` |
| `staff_1941` | integer | `scale` | `printed_primary` | 1941 — Служители — брой | 1941 — Fonctionnaires et employés — nom. | 1941 — Civil servants and employees — number | — | 1 | `180`, `170`, `563` |
| `credits_1941_1000_lv` | integer | `scale` | `printed_primary` | 1941 — Всичко за заплати безъ процентното намаление — кредити — 1000 лв. | 1941 — Total des crédits pour appointements, sans la diminution en pour cent — crédits — 1000 lv. | 1941 — Total for salaries excluding the percentage reduction — credits — 1,000 leva | — | 0 | `27468`, `6520`, `25412` |
| `paid_1941_1000_lv` | integer | `scale` | `printed_primary` | 1941 — Всичко за заплати безъ процентното намаление — платени суми — 1000 лв. | 1941 — Total des crédits pour appointements, sans la diminution en pour cent — sommes payées — 1000 lv. | 1941 — Total for salaries excluding the percentage reduction — sums paid — 1,000 leva | — | 1 | `30483`, `6950`, `26744` |
| `staff_1942` | integer | `scale` | `printed_primary` | 1942 — Служители — брой | 1942 — Fonctionnaires et employés — nom. | 1942 — Civil servants and employees — number | — | 1 | `261`, `134`, `573` |
| `credits_1942_net_1000_lv` | integer | `scale` | `printed_primary` | 1942 — хиляди лева — Всичко кредити за заплати безъ процентното намаление | 1942 — milliers de leva — Total des crédits prévus pour appointements sans la diminution en pour cent | 1942 — Total credits foreseen for salaries without [net of] the percentage reduction — thousand leva | — | 0 | `35325`, `5705`, `26564` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Editorial/source note | — | 18 | `Paid 1941 wartime supplement...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `SG_1942_p650-651_pdf672-673` |

### 66. `datasets/03_regions/cities_01_urban_population_1887_1934.csv` (`102` rows × `12` columns)
- **Standalone Codebook:** [`cities_01_urban_population_1887_1934_codebook.md`](codebooks/03_regions/cities_01_urban_population_1887_1934_codebook.md) | **BG Title:** 9. Нарастване на населението на градоветѣ 1887 — 1934 | **FR Title:** Accroissement de la population des villes 1887 — 1934

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `city_bg` | string | `nominal` | `structural_key` | Градове | Villes | Towns (Bulgarian name) | — | 0 | `Айтос`, `Асеновград`, `Ахтопол` |
| `city_fr` | string | `nominal` | `structural_key` | Градове | Villes | Towns (French name) | — | 0 | `Aïtos`, `Assénovgrade`, `Ahtopol` |
| `pop_1887` | integer | `scale` | `printed_primary` | Налично население — 1887 | Population présente (de fait) — 1887 | De facto (present) population — 1887 | — | 19 | `3539`, `12191`, `4272` |
| `pop_1900` | integer | `scale` | `printed_primary` | Налично население — 1900 | Population présente (de fait) — 1900 | De facto (present) population — 1900 | — | 19 | `4589`, `14054`, `5860` |
| `pop_1910` | integer | `scale` | `printed_primary` | Налично население — 1910 | Population présente (de fait) — 1910 | De facto (present) population — 1910 | — | 19 | `5168`, `12969`, `6616` |
| `pop_1920` | integer | `scale` | `printed_primary` | Налично население — 1920 | Population présente (de fait) — 1920 | De facto (present) population — 1920 | — | 5 | `7089`, `13990`, `771` |
| `pop_1926` | integer | `scale` | `printed_primary` | Налично население — 1926 | Population présente (de fait) — 1926 | De facto (present) population — 1926 | — | 5 | `8480`, `17287`, `874` |
| `pop_1934_or_1941` | integer | `scale` | `printed_primary` | Налично население — 1934 * | Population présente (de fait) — 1934 * | De facto (present) population — 1934* (footnote * for 1941 South Dobrudzha census) | — | 0 | `8680`, `17773`, `972` |
| `growth_pct_1900_1910` | numeric | `scale` | `printed_agg_rate` | Презъ периода въ % — 1900—1910 | Pendant la période en % — 1900—1910 | Change during the period in % — 1900-1910 | — | 19 | `12.6`, `-7.7`, `12.9` |
| `growth_pct_1920_1934` | numeric | `scale` | `printed_agg_rate` | Презъ периода въ % — 1920—1934 * | Pendant la période en % — 1920—1934 * | Change during the period in % — 1920-1934* | — | 5 | `22.4`, `27.0`, `26.1` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Editorial/source note | — | 97 | `1934 column reports South Do...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `SG_1942_p27-28_pdf49-50` |

### 67. `datasets/03_regions/culture_01_chitalishta_by_region_1939_1941.csv` (`28` rows × `31` columns)
- **Standalone Codebook:** [`culture_01_chitalishta_by_region_1939_1941_codebook.md`](codebooks/03_regions/culture_01_chitalishta_by_region_1939_1941_codebook.md) | **BG Title:** 8. Читалища по години на основаване и състояние | **FR Title:** Salles de lecture par années de fondation et situation

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative system metadata (1941-1942 oblasts) | — | 0 | `oblast_1941_1942` |
| `ethnicity_type` | string | `nominal` | `structural_key` | Видове читалища (Български и т.н.) | Espèces de salles de lecture (Bulgares etc.) | Kinds of reading rooms (section header: Bulgarian, Armenian, Jewish, etc.) | — | 0 | `bulgarian`, `armenian`, `jewish` |
| `region_code` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative region identifier | — | 0 | `bitola`, `burgas`, `belomorie` |
| `region_bg` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative regions (Bulgarian name) | — | 0 | `Битоля`, `Бургас`, `Беломорие` |
| `region_en` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative regions (English rendering) | — | 0 | `Bitola`, `Burgas`, `Belomorie (Aegean Thrace)` |
| `residence` | string | `nominal` | `structural_key` | Мѣстонамиране (гр / с) | Siège (vl / vg) | Seat/location (town / village) | — | 0 | `urban`, `rural` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Curator flag indicating inclusion of WWII-administered territories (e.g., Bitola, Belomorie) | — | 0 | `1`, `0` |
| `founded_pre1870` | integer | `scale` | `printed_primary` | Основани — до 1870 вкл. | Fondées — jusqu'en 1870 inclus | Founded — up to 1870 inclusive | — | 0 | `0`, `3`, `1` |
| `founded_1871_1880` | integer | `scale` | `printed_primary` | Основани — 1871—1880 | Fondées — 1871—1880 | Founded — 1871-1880 | — | 0 | `0`, `1`, `7` |
| `founded_1881_1890` | integer | `scale` | `printed_primary` | Основани — 1881—1890 | Fondées — 1881—1890 | Founded — 1881-1890 | — | 0 | `0`, `1`, `3` |
| `founded_1891_1900` | integer | `scale` | `printed_primary` | Основани — 1891—1900 | Fondées — 1891—1900 | Founded — 1891-1900 | — | 0 | `0`, `3`, `5` |
| `founded_1901_1905` | integer | `scale` | `printed_primary` | Основани — 1901—1905 | Fondées — 1901—1905 | Founded — 1901-1905 | — | 0 | `0`, `1`, `10` |
| `founded_1906_1910` | integer | `scale` | `printed_primary` | Основани — 1906—1910 | Fondées — 1906—1910 | Founded — 1906-1910 | — | 0 | `0`, `12`, `14` |
| `founded_1911_1915` | integer | `scale` | `printed_primary` | Основани — 1911—1915 | Fondées — 1911—1915 | Founded — 1911-1915 | — | 0 | `0`, `3`, `2` |
| `founded_1916_1920` | integer | `scale` | `printed_primary` | Основани — 1916—1920 | Fondées — 1916—1920 | Founded — 1916-1920 | — | 0 | `0`, `3`, `7` |
| `founded_1921_1925` | integer | `scale` | `printed_primary` | Основани — 1921—1925 | Fondées — 1921—1925 | Founded — 1921-1925 | — | 0 | `0`, `2`, `11` |
| `founded_1926_1930` | integer | `scale` | `printed_primary` | Основани — 1926—1930 | Fondées — 1926—1930 | Founded — 1926-1930 | — | 0 | `0`, `1`, `214` |
| `founded_1931_1935` | integer | `scale` | `printed_primary` | Основани — 1931—1935 | Fondées — 1931—1935 | Founded — 1931-1935 | — | 0 | `0`, `34`, `24` |
| `founded_1936_1940` | integer | `scale` | `printed_primary` | Основани — 1936—1940 | Fondées — 1936—1940 | Founded — 1936-1940 | — | 0 | `0`, `8`, `41` |
| `founded_1941` | integer | `scale` | `printed_primary` | Основани — 1941 | Fondées — 1941 | Founded — 1941 | — | 0 | `2`, `7`, `0` |
| `founded_total` | integer | `scale` | `printed_primary` | Основани — всичко | Fondées — total | Founded — total | — | 0 | `2`, `7`, `22` |
| `active_1939` | integer | `scale` | `printed_primary` | Действували — 1939 | En activité — 1939 | Active — 1939 | — | 0 | `0`, `18`, `238` |
| `active_1940` | integer | `scale` | `printed_primary` | Действували — 1940 | En activité — 1940 | Active — 1940 | — | 0 | `0`, `18`, `225` |
| `active_1941` | integer | `scale` | `printed_primary` | Действували — 1941 | En activité — 1941 | Active — 1941 | — | 0 | `1`, `17`, `208` |
| `stagnant_1939` | integer | `scale` | `printed_primary` | Въ организация и застой — 1939 | En état d'organisation et en stagnation — 1939 | In organization and stagnation — 1939 | — | 0 | `0`, `71`, `57` |
| `stagnant_1940` | integer | `scale` | `printed_primary` | Въ организация и застой — 1940 | En état d'organisation et en stagnation — 1940 | In organization and stagnation — 1940 | — | 0 | `0`, `4`, `90` |
| `stagnant_1941` | integer | `scale` | `printed_primary` | Въ организация и застой — 1941 | En état d'organisation et en stagnation — 1941 | In organization and stagnation — 1941 | — | 0 | `1`, `6`, `5` |
| `ceased_1939` | integer | `scale` | `printed_primary` | Престанали да действуватъ и слѣти — 1939 | Ayant cessé de fonctionner et fusionnées — 1939 | Having ceased to function and merged — 1939 | — | 0 | `0`, `9`, `6` |
| `ceased_1940` | integer | `scale` | `printed_primary` | Престанали да действуватъ и слѣти — 1940 | Ayant cessé de fonctionner et fusionnées — 1940 | Having ceased to function and merged — 1940 | — | 0 | `0`, `11`, `6` |
| `ceased_1941` | integer | `scale` | `printed_primary` | Престанали да действуватъ и слѣти — 1941 | Ayant cessé de fonctionner et fusionnées — 1941 | Having ceased to function and merged — 1941 | — | 0 | `0`, `11`, `6` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `1942_G34_p761` |

### 68. `datasets/03_regions/culture_02_cinemas_by_region_1939_1941.csv` (`21` rows × `23` columns)
- **Standalone Codebook:** [`culture_02_cinemas_by_region_1939_1941_codebook.md`](codebooks/03_regions/culture_02_cinemas_by_region_1939_1941_codebook.md) | **BG Title:** 2. Кинотеатри презъ 1941 година по области | **FR Title:** — (не е отпечатано на стр. 770)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | Области | — | Administrative system metadata (1941-1942 oblasts / national total pre-1941) | — | 0 | `oblast_1941_1942`, `national_total_pre_1941` |
| `year` | integer | `scale` | `structural_key` | презъ 1941 година / 1940 / 1939 (p.770) | en 1941 / 1940 / 1939 (p.770) | Year (1941 from title; 1939-1940 from lower comparative rows) | — | 0 | `1941`, `1940`, `1939` |
| `residence` | string | `nominal` | `structural_key` | Въ градоветѣ (и въ селата / общо) | — | In towns / in villages / total (section header) | — | 0 | `urban`, `rural`, `total` |
| `region_code` | string | `nominal` | `structural_key` | Области | — | Administrative region identifier | — | 0 | `bitola`, `burgas`, `belomorie` |
| `region_bg` | string | `nominal` | `structural_key` | Области | — | Regions (Bulgarian name) | — | 0 | `Битоля`, `Бургас`, `Беломорие` |
| `region_en` | string | `nominal` | `structural_key` | Области | — | Regions (English rendering) | — | 0 | `Bitola`, `Burgas`, `Belomorie (Aegean Thrace)` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Curator flag indicating inclusion of WWII-administered territories | — | 0 | `1`, `0` |
| `own_private` | integer | `scale` | `printed_primary` | Притежание — частни | Appartenance — à des particuliers | Ownership — private (belonging to individuals) | — | 0 | `2`, `8`, `3` |
| `own_chitalishte` | integer | `scale` | `printed_primary` | Притежание — читалищни | Appartenance — à des salles de lecture | Ownership — reading-room (chitalishte) | — | 0 | `0`, `4`, `1` |
| `own_society` | integer | `scale` | `printed_primary` | Притежание — дружествени | Appartenance — à des sociétés | Ownership — belonging to societies/associations | — | 0 | `0`, `2`, `5` |
| `own_state_muni` | integer | `scale` | `printed_primary` | Притежание — държавни и общински | Appartenance — de l'Etat et des communes | Ownership — state and municipal | — | 0 | `0`, `1`, `3` |
| `cinemas_total` | integer | `scale` | `printed_agg_rate` | Притежание — всичко | Appartenance — total | Ownership — total cinemas | — | 0 | `2`, `14`, `5` |
| `days_le100` | integer | `scale` | `printed_primary` | Кинотеатри работили — до 100 дни | Cinémathéâtres ayant fonctionné — jusqu'à 100 jours | Cinemas having operated — up to 100 days | — | 0 | `0`, `4`, `2` |
| `days_101_200` | integer | `scale` | `printed_primary` | Кинотеатри работили — отъ 101 до 200 дни | Cinémathéâtres ayant fonctionné — de 101 à 200 jours | Cinemas having operated — from 101 to 200 days | — | 0 | `1`, `0`, `4` |
| `days_201_300` | integer | `scale` | `printed_primary` | Кинотеатри работили — отъ 201 до 300 дни | Cinémathéâtres ayant fonctionné — de 201 à 300 jours | Cinemas having operated — from 201 to 300 days | — | 0 | `0`, `4`, `5` |
| `days_301_365` | integer | `scale` | `printed_primary` | Кинотеатри работили — отъ 301 до 365 дни | Cinémathéâtres ayant fonctionné — de 301 à 365 jours | Cinemas having operated — from 301 to 365 days | — | 0 | `1`, `10`, `0` |
| `total_work_days` | integer | `scale` | `printed_primary` | Всичко работни дни | Total des journées de travail | Total working days | — | 0 | `470`, `4596`, `347` |
| `films_silent` | integer | `scale` | `printed_primary` | Представени филми — нѣми | Films projetés — muets | Films screened — silent | — | 0 | `0`, `2`, `4` |
| `films_sound` | integer | `scale` | `printed_primary` | Представени филми — тонфилми | Films projetés — sonores | Films screened — sound films | — | 0 | `140`, `1235`, `110` |
| `films_total` | integer | `scale` | `printed_agg_rate` | Представени филми — всичко | Films projetés — total | Films screened — total | — | 0 | `140`, `1237`, `110` |
| `film_length_1000m` | integer | `scale` | `printed_primary` | Обща дължина на представенитѣ филми — 1000 метри | Longueur totale des films projetés — 1000 mètres | Total length of films screened — 1,000 metres | — | 0 | `380`, `3228`, `287` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `1942_G34_p770` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Editorial/source note | — | 20 | `ORIGINAL_1942_PRINT_QUIRK: f...` |

### 69. `datasets/03_regions/oblasti_01_vital_stats_harmonized_1909_1941.csv` (`22` rows × `19` columns)
- **Standalone Codebook:** [`oblasti_01_vital_stats_harmonized_1909_1941_codebook.md`](codebooks/03_regions/oblasti_01_vital_stats_harmonized_1909_1941_codebook.md) | **BG Title:** 2. Женитби по области (стр. 97) / 5. Раждания по области (стр. 114) / 2. Умирания по области (стр. 125) | **FR Title:** 2. Mariages par régions administratives (p. 97) / 5. Naissances par régions administratives (p. 114) / 2. Décès par régions administratives (p. 125)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative system metadata | — | 0 | `oblast_1934_1940`, `oblast_1941_1942` |
| `region_code` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative region identifier | — | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| `region_bg` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative regions (Bulgarian name) | — | 0 | `Бургас`, `Враца`, `Пловдив` |
| `region_en` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative regions (English rendering) | — | 0 | `Burgas`, `Vratsa`, `Plovdiv` |
| `period` | string | `nominal` | `structural_key` | 1909—1912 / 1933—1936 / 1941 | 1909—1912 / 1933—1936 / 1941 | Period column spanner (1909-1912, 1933-1936, 1941) | — | 0 | `1909-1912`, `1933-1936`, `1941` |
| `period_midyear` | numeric | `scale` | `structural_key` | — | — | Calculated midpoint year of period | — | 0 | `1910.5`, `1934.5`, `1941` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Curator flag indicating inclusion of WWII-administered territories | — | 0 | `0` |
| `marriages_urban` | integer | `scale` | `printed_primary` | Женитби — брой (Срѣдно годишно за 1909-1912, 1933-1936; 1941) — въ градоветѣ | Mariages — nombre (Moyennes annuelles pour 1909-1912, 1933-1936; 1941) — villes | Marriages — number (annual average for 1909-1912 and 1933-1936; 1941) — in towns | — | 0 | `737`, `519`, `890` |
| `marriages_rural` | integer | `scale` | `printed_primary` | Женитби — брой (Срѣдно годишно за 1909-1912, 1933-1936; 1941) — въ селата | Mariages — nombre (Moyennes annuelles pour 1909-1912, 1933-1936; 1941) — villages | Marriages — number (annual average for 1909-1912 and 1933-1936; 1941) — in villages | — | 0 | `2284`, `3625`, `2611` |
| `marriages_total` | integer | `scale` | `printed_agg_rate` | Женитби — брой (Срѣдно годишно за 1909-1912, 1933-1936; 1941) — общо | Mariages — nombre (Moyennes annuelles pour 1909-1912, 1933-1936; 1941) — total | Marriages — number (annual average for 1909-1912 and 1933-1936; 1941) — total | — | 0 | `3021`, `4144`, `3501` |
| `births_total` | integer | `scale` | `printed_primary` | Раждания — брой (Срѣдно годишно за 1909-1912, 1933-1936; 1941) | Naissances — nombre (Moyennes annuelles pour 1909-1912, 1933-1936; 1941) | Births — number (annual average for 1909-1912 and 1933-1936; 1941) | — | 0 | `14896`, `19248`, `23292` |
| `birth_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Раждания — Срѣдно годишно — на 1000 жители | Naissances — Moyennes annuelles — pour 1000 habitants | Births — annual average — per 1,000 inhabitants (printed for 1909-1912 and 1933-1936) | — | 8 | `42.4`, `43.1`, `39.4` |
| `deaths_male` | integer | `scale` | `printed_primary` | Умирания — брой (Срѣдно годишно за 1909-1912, 1933-1936; 1941) — м | Décès — nombre (Moyennes annuelles pour 1909-1912, 1933-1936; 1941) — h | Deaths — number (annual average for 1909-1912 and 1933-1936; 1941) — male | — | 0 | `5088`, `6018`, `5965` |
| `deaths_female` | integer | `scale` | `printed_primary` | Умирания — брой (Срѣдно годишно за 1909-1912, 1933-1936; 1941) — ж | Décès — nombre (Moyennes annuelles pour 1909-1912, 1933-1936; 1941) — f | Deaths — number (annual average for 1909-1912 and 1933-1936; 1941) — female | — | 0 | `4617`, `5537`, `5687` |
| `deaths_total` | integer | `scale` | `printed_agg_rate` | Умирания — брой (Срѣдно годишно за 1909-1912, 1933-1936; 1941) — об | Décès — nombre (Moyennes annuelles pour 1909-1912, 1933-1936; 1941) — t | Deaths — number (annual average for 1909-1912 and 1933-1936; 1941) — total | — | 0 | `9705`, `11555`, `11652` |
| `death_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Умирания — Срѣдно годишно — на 1000 жители съответно — об | Décès — Moyennes annuelles — pour 1000 habitants respectivement — t | Deaths — annual average — per 1,000 inhabitants respectively — total (printed for 1909-1912 and 1933-1936) | — | 8 | `27.6`, `21.0`, `26.0` |
| `natural_increase_calc` | integer | `scale` | `curator_derived` | — (не е отпечатано на стр. 97, 114 или 125; изчислено като Раждания minus Умирания) | — (non imprimé aux pp. 97, 114 ou 125; calculé comme Naissances moins Décès) | Calculated natural increase (births_total minus deaths_total; not printed on pp. 97, 114, or 125) [D3: births_total - deaths_total] | — | 0 | `5191`, `7693`, `11640` |
| `natural_increase_rate_calc` | numeric | `scale` | `curator_derived` | — (не е отпечатано на стр. 97, 114 или 125; изчислено като разлика между раждаемость и смъртность на 1000 жители) | — (non imprimé aux pp. 97, 114 ou 125; calculé comme différence entre taux de natalité et de mortalité pour 1000 hab.) | Calculated natural increase rate per 1,000 inhabitants (birth_rate_per_1000 minus death_rate_per_1000; not printed on pp. 97, 114, or 125) [D3: live_birth_rate_per1000 - death_rate_per1000] | — | 8 | `14.8`, `21.4`, `17.1` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | 0 | `1942_G34_p97_114_125` |

### 70. `datasets/03_regions/oblasti_02_health_elections_crime_1939_1941.csv` (`8` rows × `21` columns)
- **Standalone Codebook:** [`oblasti_02_health_elections_crime_1939_1941_codebook.md`](codebooks/03_regions/oblasti_02_health_elections_crime_1939_1941_codebook.md) | **BG Title:** 5. Агломерация на населението по области (SG 1942 p.24); 7. Лѣчебни и профилактични заведения и институти презъ 1940 година (p.150); 3. Законодателни избори 1939/40 — гласували лица и избиратели въ градоветѣ и селата — по области (p.777); 3. Престѫпления и осѫдени лица презъ 1941 година по области, гдето сѫ извършени престѫпленията (p.799) | **FR Title:** 5. Agglomération de la population par régions (p.24); 7. [Établissements médicaux 1940 — titre fr. absent] (p.150); 3. Elections législatives 1939/40 — votants et électeurs dans les villes et les villages, par régions administratives (p.777); 3. Crimes et délits et individus condamnés en 1941 d'après les régions administratives où ont été commis les crimes et délits (p.799)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | — | — | Administrative system classification identifier | — | 0 | `oblast_1934_1941` |
| `region_code` | string | `nominal` | `structural_key` | — | — | Standardized region identifier code | — | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| `region_bg` | string | `nominal` | `structural_key` | — | — | Region name in Bulgarian | — | 0 | `Бургас`, `Враца`, `Пловдив` |
| `region_en` | string | `nominal` | `structural_key` | — | — | Region name in English | — | 0 | `Burgas`, `Vratsa`, `Plovdiv` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Binary indicator for inclusion of WWII-annexed territories | — | 0 | `0` |
| `towns_1934` | integer | `scale` | `printed_primary` | Градове -> Всичко (p.24) | Villes -> Total (p.24) | Towns, total number of localities (31.XII.1934, 1940 administrative division) | — | 1 | `14`, `9`, `16` |
| `villages_1934` | integer | `scale` | `printed_primary` | Села [-> Всичко] (p.24) | Villages [-> Total] (p.24) | Villages, total number of localities (31.XII.1934, 1940 administrative division) | — | 1 | `457`, `449`, `662` |
| `doctors_1941` | integer | `scale` | `printed_primary` | Медицински лѣкари -> всичко (Табл. 8, p.150) | Médecins -> total (Tabl. 8, p.150) | Medical doctors in 1941 (from adjacent Health section table) | — | 1 | `214`, `221`, `363` |
| `dentists_1941` | integer | `scale` | `printed_primary` | Зѫболѣкари (Табл. 8, p.150) | Dentistes (Tabl. 8, p.150) | Dentists in 1941 (from adjacent Health section table) | — | 1 | `71`, `57`, `153` |
| `feldshers_1941` | integer | `scale` | `printed_primary` | Медицински фелдшери -> всичко (Табл. 8, p.150) | Aides-médecins -> total (Tabl. 8, p.150) | Feldshers (medical assistants) in 1941 (from adjacent Health section table) | — | 1 | `98`, `129`, `144` |
| `midwives_1941` | integer | `scale` | `printed_primary` | Акушерки -> всичко (Табл. 8, p.150) | Sages-femmes -> total (Tabl. 8, p.150) | Midwives in 1941 (from adjacent Health section table) | — | 1 | `81`, `98`, `136` |
| `elec_1940_candidates` | integer | `scale` | `printed_primary` | Народни представители -> кандидати (p.777) | Députés -> candidats (p.777) | Deputies, candidates | — | 1 | `57`, `69`, `75` |
| `elec_1940_elected` | integer | `scale` | `printed_primary` | Народни представители -> отъ тѣхъ избрани (p.777) | Députés -> dont élus (p.777) | Deputies, of which elected | — | 1 | `14`, `19`, `26` |
| `elec_1940_voters` | integer | `scale` | `printed_primary` | Гласували лица [общо] (p.777) | Votants [total] (p.777) | Persons who voted, total (cities and villages) | — | 1 | `181616`, `292353`, `251434` |
| `elec_1940_electorate` | integer | `scale` | `printed_primary` | Избиратели [общо] (p.777) | Electeurs [total] (p.777) | Registered electors, total (cities and villages) | — | 1 | `272950`, `421602`, `379158` |
| `elec_1940_turnout_pct` | numeric | `scale` | `printed_agg_rate` | Гласували на 100 избиратели [общо] (p.777) | Proportion des votants pour 100 électeurs [total] (p.777) | Proportion of voters per 100 electors, total | — | 1 | `66.5`, `69.3`, `66.3` |
| `crimes_1941` | integer | `scale` | `printed_primary` | Престѫпления [Всичко] (p.799) | Crimes et délits [Total] (p.799) | Crimes and offenses (Penal Code and special laws combined), 1941 | — | 0 | `3370`, `3410`, `3059` |
| `convicted_1941` | integer | `scale` | `printed_primary` | Осѫдени лица [Всичко] (p.799) | Individus condamnés [Total] (p.799) | Convicted persons (Penal Code and special laws combined), 1941 | — | 0 | `3483`, `3585`, `3053` |
| `crimes_avg_1937_1940` | integer | `scale` | `printed_agg_rate` | Престѫпления -> Срѣдно годишно 1937–1940 (p.799) | Crimes et délits -> Moyenne annuelle 1937–1940 (p.799) | Crimes and offenses, 1937–1940 annual average (SG 1942 p. 799) | — | 0 | `5657`, `5371`, `5635` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | 0 | `1942_G34_p24_150_777_799` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | 0 | `Ruse Oblast re-established i...` |

### 71. `datasets/03_regions/oblasti_03_population_taxes_divorces_1926_1941.csv` (`8` rows × `47` columns)
- **Standalone Codebook:** [`oblasti_03_population_taxes_divorces_1926_1941_codebook.md`](codebooks/03_regions/oblasti_03_population_taxes_divorces_1926_1941_codebook.md) | **BG Title:** 5. Население по околии споредъ преброяването на 31. XII. 1934 (SG 1936 p.18-19); В. Бракоразводи — 2. Бракоразводи по области (SG 1942 p.106); 1. Здравни служби и аптеки въ края на 1941 година по области (SG 1942 p.142) | **FR Title:** 5. Population des arrondissements et régions, d'après le recensement du 31 décembre 1934 (SG 1936 p.18-19); B. Divorces — 2. Divorces par régions administratives (SG 1942 p.106); 1. Services hygiéniques et pharmacies à la fin de 1941, par régions administratives (SG 1942 p.142)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | — | — | Administrative system classification identifier | — | 0 | `oblast_1934_1941` |
| `region_code` | string | `nominal` | `structural_key` | — | — | Standardized region identifier code | — | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| `region_bg` | string | `nominal` | `structural_key` | — | — | Region name in Bulgarian | — | 0 | `Бургас`, `Враца`, `Пловдив` |
| `region_en` | string | `nominal` | `structural_key` | — | — | Region name in English | — | 0 | `Burgas`, `Vratsa`, `Plovdiv` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Binary indicator for inclusion of WWII-annexed territories | — | 0 | `0` |
| `area_km2` | numeric | `scale` | `printed_primary` | Повърхнина въ квадратни километри | Superficie en kilomètres carrés | Surface area in square kilometres | — | 1 | `13680.7`, `11142.7`, `15840.3` |
| `localities_1934` | numeric | `scale` | `printed_primary` | Брой на населенитѣ мѣста | Nombre des localités | Number of localities (31.XII.1934) | — | 1 | `472.0`, `456.0`, `678.0` |
| `pop_1934_male` | numeric | `scale` | `printed_primary` | Налично население споредъ преброяването -> 1934 -> мѫже | Population présente (de fait) d'après le recensement de -> 1934 -> hommes | Present (de facto) population, 1934 census, males | — | 1 | `283011.0`, `371473.0`, `400195.0` |
| `pop_1934_female` | numeric | `scale` | `printed_primary` | Налично население споредъ преброяването -> 1934 -> жени | Population présente (de fait) d'après le recensement de -> 1934 -> femmes | Present (de facto) population, 1934 census, females | — | 1 | `275112.0`, `369177.0`, `403525.0` |
| `pop_1934_total` | numeric | `scale` | `printed_primary` | Налично население споредъ преброяването -> 1934 -> всичко | Population présente (de fait) d'après le recensement de -> 1934 -> total | Present (de facto) population, 1934 census, total | — | 1 | `558123.0`, `740650.0`, `803720.0` |
| `pop_1926_total` | numeric | `scale` | `printed_primary` | Налично население споредъ преброяването -> 1926 | Population présente (de fait) d'après le recensement de -> 1926 | Present (de facto) population, 1926 census, total | — | 1 | `487572.0`, `676837.0`, `713409.0` |
| `density_1934_per_km2` | numeric | `scale` | `printed_agg_rate` | Гѫстота на населението на квадратенъ километъръ -> 1934 | Densité de la population par kilomètre carré -> 1934 | Population density per square kilometre, 1934 | — | 1 | `40.8`, `66.5`, `50.7` |
| `density_1926_per_km2` | numeric | `scale` | `printed_agg_rate` | Гѫстота на населението на квадратенъ километъръ -> 1926 | Densité de la population par kilomètre carré -> 1926 | Population density per square kilometre, 1926 | — | 1 | `35.6`, `60.7`, `45.0` |
| `pop_growth_1926_1934_pct` | numeric | `scale` | `curator_derived` | — | — | Population percentage growth from 1926 to 1934 (derived from pop_1926_total and pop_1934_total) [D2: 100 * (pop_1934_total - pop_1926_total) / pop_1926_total] | — | 1 | `14.47`, `9.43`, `12.66` |
| `doctors_1941` | numeric | `scale` | `printed_primary` | Медицински лѣкари -> всичко (Табл. 8, p.150) | Médecins -> total (Tabl. 8, p.150) | Medical doctors in 1941 (from SG 1942 Health section) | — | 1 | `214.0`, `221.0`, `363.0` |
| `dentists_1941` | numeric | `scale` | `printed_primary` | Зѫболѣкари (Табл. 8, p.150) | Dentistes (Tabl. 8, p.150) | Dentists in 1941 (from SG 1942 Health section) | — | 1 | `71.0`, `57.0`, `153.0` |
| `feldshers_1941` | numeric | `scale` | `printed_primary` | Медицински фелдшери -> всичко (Табл. 8, p.150) | Aides-médecins -> total (Tabl. 8, p.150) | Feldshers in 1941 (from SG 1942 Health section) | — | 1 | `98.0`, `129.0`, `144.0` |
| `midwives_1941` | numeric | `scale` | `printed_primary` | Акушерки -> всичко (Табл. 8, p.150) | Sages-femmes -> total (Tabl. 8, p.150) | Midwives in 1941 (from SG 1942 Health section) | — | 1 | `81.0`, `98.0`, `136.0` |
| `regional_health_services_doctor_1941` | integer | `scale` | `printed_primary` | Участъкови здравни служби -> завеждани отъ лѣкарь | Services médicaux régionaux -> administrés par un médecin | Regional medical services administered by a doctor, end of 1941 | — | 0 | `59`, `92`, `87` |
| `regional_health_services_feldsher_1941` | integer | `scale` | `printed_primary` | Участъкови здравни служби -> завеждани отъ фелдшеръ | Services médicaux régionaux -> administrés par un aide-médecin | Regional medical services administered by a feldsher (medical assistant), end of 1941 | — | 0 | `30`, `28`, `23` |
| `pharmacies_total_1941` | integer | `scale` | `curator_derived` | Аптеки [сума на 4 реда: държавни, общински концесионни, частни концесионни, частни] | Pharmacies [somme de 4 lignes: de l'Etat, communales concessionnaires, concessionnaires privées, privées] | Pharmacies, sum of all 4 printed ownership/concession categories, end of 1941 [D1: Sum of all 4 printed pharmacy ownership/concession categories (1941)] | — | 0 | `37`, `45`, `74` |
| `drogueries_1941` | integer | `scale` | `printed_primary` | Дрогерии — частни | Drogueries — privées | Private drogueries, end of 1941 | — | 0 | `5`, `1`, `8` |
| `orthodox_divorces_1925_28_avg` | numeric | `scale` | `printed_agg_rate` | 1925–1928 -> Срѣдно годишно -> брой -> общо | 1925–1928 -> Moyennes annuelles -> nombre -> total | Divorces among the Eastern Orthodox population, 1925–1928 annual average, total number | "Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe" (SG 1942 p.106) | 1 | `127.0`, `242.0`, `115.0` |
| `orthodox_divorces_1933_36_avg` | numeric | `scale` | `printed_agg_rate` | 1933–1936 -> Срѣдно годишно -> брой -> общо | 1933–1936 -> Moyennes annuelles -> nombre -> total | Divorces among the Eastern Orthodox population, 1933–1936 annual average, total number | "Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe" (SG 1942 p.106) | 1 | `145.0`, `236.0`, `149.0` |
| `orthodox_divorces_1941` | integer | `scale` | `printed_primary` | 1941 -> общо | 1941 -> total | Divorces among the Eastern Orthodox population, 1941, total number | "Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe" (SG 1942 p.106) | 0 | `141`, `278`, `127` |
| `orthodox_divorces_1933_36_per_100k` | numeric | `scale` | `printed_agg_rate` | 1933–1936 -> Срѣдно годишно -> на 100000 жители -> общо | 1933–1936 -> Moyennes annuelles -> pour 100000 habitants -> total | Divorces among the Eastern Orthodox population, 1933–1936 annual average per 100,000 inhabitants, total | "Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe" (SG 1942 p.106) | 1 | `29.6`, `33.4`, `23.6` |
| `orthodox_divorces_1933_36_per_1000_new_marriages` | numeric | `scale` | `printed_agg_rate` | 1933–1936 -> Срѣдно годишно -> на 1000 сключени бракове -> общо | 1933–1936 -> Moyennes annuelles -> pour 1000 nouveaux mariages -> total | Divorces among the Eastern Orthodox population, 1933–1936 annual average per 1,000 new marriages, total | "Само за населението отъ източно-православно вѣроизповѣдание" (SG 1942 p.106); denominator is new marriages ("сключени бракове — nouveaux mariages") | 1 | `32.2`, `38.8`, `27.1` |
| `turnover_tax_1940_1000lv` | numeric | `scale` | `printed_primary` | [SG 1942 p.667: Всичко -> данъкъ 1000 лв.] | [SG 1942 p.667: Total -> impôt 1000 lv.] | Turnover tax collections in 1940, thousand leva (from Finance section p.667) | — | 1 | `23435.0`, `8218.0`, `48486.0` |
| `turnover_tax_1941_1000lv` | numeric | `scale` | `printed_primary` | [SG 1942 p.667/669: Всичко -> данъкъ 1000 лв.] | [SG 1942 p.667/669: Total -> impôt 1000 lv.] | Turnover tax collections in 1941, thousand leva (from Finance section) | — | 0 | `28077.0`, `10863.0`, `74538.0` |
| `patente_artisans_n_1940` | numeric | `scale` | `printed_primary` | [SG 1942 p.668: Данъкъ отъ занаятчии -> общо -> данъкоплатци] | [SG 1942 p.668: Impôt d'artisans -> total -> contribuables] | Patente tax replacing occupational tax, artisans, total taxpayers in 1940 (from p.668) | — | 1 | `9210.0`, `13166.0`, `17356.0` |
| `patente_libprof_n_1940` | numeric | `scale` | `printed_primary` | [SG 1942 p.668: Данъкъ отъ свободни професии -> общо -> данъкоплатци] | [SG 1942 p.668: Impôt de professions libres -> total -> contribuables] | Patente tax replacing occupational tax, liberal professions, total taxpayers in 1940 (from p.668) | — | 1 | `697.0`, `775.0`, `1935.0` |
| `elec_1940_turnout_pct` | numeric | `scale` | `printed_agg_rate` | [SG 1942 p.777: Гласували на 100 избиратели] | [SG 1942 p.777: Proportion des votants pour 100 électeurs] | Proportion of voters per 100 electors in 1939/40 legislative elections (from p.777) | — | 1 | `66.5`, `69.3`, `66.3` |
| `crimes_1941` | integer | `scale` | `printed_primary` | [SG 1942 p.799: Престѫпления Всичко] | [SG 1942 p.799: Crimes et délits Total] | Crimes and offenses in 1941 (from p.799) | — | 0 | `3370`, `3410`, `3059` |
| `convicted_1941` | integer | `scale` | `printed_primary` | [SG 1942 p.799: Осѫдени лица Всичко] | [SG 1942 p.799: Individus condamnés Total] | Convicted persons in 1941 (from p.799) | — | 0 | `3483`, `3585`, `3053` |
| `chitalishta_active_1940` | integer | `scale` | `curator_derived` | Читалища -> Действували -> 1940 (Български об—t + Инородни, p.761) | Salles de lecture -> En activité -> 1940 (Bulgares t + Etrangères, p.761) | Active chitalishta (reading rooms) in 1940 [D1: SG 1942 p. 761 Table 8 prints Bulgarian (Български об—t) and non-Bulgarian (Инородни) chitalishta separately by oblast without a per-oblast total: Bulgarian_active_1940 + non_Bulgarian_active_1940 (e.g. Shumen 331+4=335, Sofia 270+1=271)] | — | 0 | `243`, `327`, `279` |
| `chitalishta_active_1941` | integer | `scale` | `curator_derived` | Читалища -> Действували -> 1941 (Български об—t + Инородни, p.761) | Salles de lecture -> En activité -> 1941 (Bulgares t + Etrangères, p.761) | Active chitalishta (reading rooms) in 1941 [D1: SG 1942 p. 761 Table 8 prints Bulgarian (Български об—t) and non-Bulgarian (Инородни) chitalishta separately by oblast without a per-oblast total: Bulgarian_active_1941 + non_Bulgarian_active_1941 (e.g. Shumen 383+4=387, Sofia 234+1=235)] | — | 0 | `225`, `316`, `259` |
| `cinemas_1941` | integer | `scale` | `printed_primary` | Кинотеатри -> Притежание -> всичко [Общо, p.770] | Cinémathéâtres -> Appartenance -> total [Ensemble, p.770] | Cinemas in 1941 | — | 0 | `14`, `27`, `23` |
| `doctors_per_10k_pop` | numeric | `scale` | `curator_derived` | — | — | Doctors in 1941 per 10,000 of 1934 census population [D2: 10000 * doctors_1941 / pop_1934_total] | — | 1 | `3.83`, `2.98`, `4.52` |
| `dentists_per_10k_pop` | numeric | `scale` | `curator_derived` | — | — | Dentists in 1941 per 10,000 of 1934 census population [D2: 10000 * dentists_1941 / pop_1934_total] | — | 1 | `1.27`, `0.77`, `1.9` |
| `pharmacies_per_100k_pop` | numeric | `scale` | `curator_derived` | — | — | Pharmacies in 1941 per 100,000 of 1934 census population [D2: 100000 * pharmacies_total_1941 / pop_1934_total] | — | 1 | `6.63`, `6.08`, `9.21` |
| `turnover_tax_1940_lv_pc` | numeric | `scale` | `curator_derived` | — | — | Turnover tax collections in 1940 in leva per capita of 1934 census population [D2: 1000 * turnover_tax_1940_1000lv / pop_1934_total] | — | 1 | `41.99`, `11.1`, `60.33` |
| `libprof_per_10k_pop_1940` | numeric | `scale` | `curator_derived` | — | — | Liberal-profession patente taxpayers in 1940 per 10,000 of 1934 census population [D2: 10000 * libprof_taxpayers_1940 / pop_1934_total] | — | 1 | `12.49`, `10.46`, `24.08` |
| `crimes_1941_per_100k_pop` | numeric | `scale` | `curator_derived` | — | — | Crimes and offenses in 1941 per 100,000 of 1934 census population [D2: 100000 * crimes_1941 / pop_1934_total] | — | 1 | `603.8`, `460.4`, `380.6` |
| `chitalishta_1940_per_100k_pop` | numeric | `scale` | `curator_derived` | — | — | Active chitalishta in 1940 per 100,000 of 1934 census population [D2: 100000 * chitalishta_active_1940 / pop_1934_total] | — | 1 | `43.5`, `44.2`, `34.7` |
| `cinemas_1941_per_100k_pop` | numeric | `scale` | `curator_derived` | — | — | Cinemas in 1941 per 100,000 of 1934 census population [D2: 100000 * cinemas_1941 / pop_1934_total] | — | 1 | `2.51`, `3.65`, `2.86` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | 0 | `1936_G28_p18-19 + 1942_G34_p...` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | 0 | `Per-capita rates use final 1...` |

### 72. `datasets/03_regions/oblasti_04_taxes_panel_1937_1941.csv` (`41` rows × `19` columns)
- **Standalone Codebook:** [`oblasti_04_taxes_panel_1937_1941_codebook.md`](codebooks/03_regions/oblasti_04_taxes_panel_1937_1941_codebook.md) | **BG Title:** 5. Данъкъ върху оборота — постѫпления по области (p.667); 6. Патентъ, замѣнящъ данъкъ занятие — облогъ по области (p.668) | **FR Title:** 5. Impôt sur le chiffre d'affaires — recouvrements par régions administratives (p.667); 6. [Impôt de patente — imposition par régions administratives, titre fr. coupé sur p.668]

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | — | — | Administrative system classification identifier | — | 0 | `oblast_1934_1940`, `oblast_1941_1942` |
| `region_code` | string | `nominal` | `structural_key` | — | — | Standardized region identifier code | — | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| `region_bg` | string | `nominal` | `structural_key` | — | — | Region name in Bulgarian | — | 0 | `Бургас`, `Враца`, `Пловдив` |
| `region_en` | string | `nominal` | `structural_key` | — | — | Region name in English | — | 0 | `Burgas`, `Vratsa`, `Plovdiv` |
| `year` | integer | `scale` | `structural_key` | [Години колона без надпис] | [Colonne d'années sans en-tête] | Year | — | 0 | `1937`, `1938`, `1939` |
| `is_subregion_city` | integer | `nominal` | `structural_key` | — | — | Binary indicator for urban sub-region row | — | 0 | `0`, `1` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Binary indicator for inclusion of WWII-annexed territories | — | 0 | `0` |
| `turnover_general_taxpayers` | integer | `scale` | `printed_primary` | По общитѣ правила -> Общо -> данъкоплатци | D'après les règles générales -> Total -> contribuables | Turnover tax under general rules, total taxpayers | — | 0 | `239`, `321`, `309` |
| `turnover_tax_general_1000lv` | integer | `scale` | `printed_primary` | По общитѣ правила -> Общо -> данъкъ 1000 лв. | D'après les règles générales -> Total -> impôt 1000 lv. | Turnover tax collections under general rules, total tax in thousand leva | — | 0 | `9843`, `11051`, `11342` |
| `turnover_special_taxpayers` | integer | `scale` | `printed_primary` | По особенитѣ правила -> Общо -> данъкоплатци | D'après les règles spéciales -> Total -> contribuables | Turnover tax under special rules, total taxpayers | — | 0 | `967`, `1139`, `1072` |
| `turnover_tax_special_1000lv` | integer | `scale` | `printed_primary` | По особенитѣ правила -> Общо -> данъкъ 1000 лв. | D'après les règles spéciales -> Total -> impôt 1000 lv. | Turnover tax collections under special rules, total tax in thousand leva | — | 0 | `3056`, `6105`, `6170` |
| `turnover_total_taxpayers` | integer | `scale` | `printed_primary` | Всичко -> данъкоплатци | Total -> contribuables | Turnover tax, total taxpayers | — | 0 | `1206`, `1460`, `1381` |
| `turnover_tax_total_1000lv` | integer | `scale` | `printed_primary` | Всичко -> данъкъ 1000 лв. | Total -> impôt 1000 lv. | Turnover tax collections, total tax in thousand leva | — | 0 | `12899`, `17156`, `17512` |
| `patente_artisans_taxpayers` | integer | `scale` | `printed_primary` | Данъкъ отъ занаятчии -> общо -> данъкоплатци | Impôt d'artisans -> total -> contribuables | Patente tax from artisans, total taxpayers | — | 0 | `9240`, `7854`, `8960` |
| `patente_artisans_1000lv` | integer | `scale` | `printed_primary` | Данъкъ отъ занаятчии -> общо -> данъкъ 1000 лв. | Impôt d'artisans -> total -> impôt 1000 lv. | Patente tax from artisans, total assessed tax in thousand leva | — | 0 | `4623`, `4166`, `4610` |
| `patente_libprof_taxpayers` | integer | `scale` | `printed_primary` | Данъкъ отъ свободни професии -> общо -> данъкоплатци | Impôt de professions libres -> total -> contribuables | Patente tax from liberal professions, total taxpayers | — | 0 | `670`, `608`, `643` |
| `patente_libprof_1000lv` | integer | `scale` | `printed_primary` | Данъкъ отъ свободни професии -> общо -> данъкъ 1000 лв. | Impôt de professions libres -> total -> impôt 1000 lv. | Patente tax from liberal professions, total assessed tax in thousand leva | — | 0 | `1006`, `1055`, `1120` |
| `turnover_lv_per_capita_1934pop` | numeric | `scale` | `curator_derived` | — | — | Total turnover tax collections in leva per capita of 1934 census population [D2: 1000 * turnover_tax_total_1000lv / pop_1934_total] | — | 9 | `23.11`, `30.74`, `31.38` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | 0 | `1942_G34_p667_668` |

### 73. `datasets/03_regions/okruzi_01_population_density_1920_1926.csv` (`16` rows × `13` columns)
- **Standalone Codebook:** [`okruzi_01_population_density_1920_1926_codebook.md`](codebooks/03_regions/okruzi_01_population_density_1920_1926_codebook.md) | **BG Title:** 9. Територия и население на околиитѣ и окрѫзитѣ споредъ преброяването на 31 декемврий 1926 година | **FR Title:** 9. Superficie territoriale et population des arrondissements et départements d'après le recensement du 31 décembre 1926

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | — | — | Administrative system classification identifier | — | 0 | `okrug_1909_1933` |
| `region_code` | string | `nominal` | `structural_key` | — | — | Standardized region identifier code | — | 0 | `OKR_BURGAS`, `OKR_VARNA`, `OKR_VIDIN` |
| `region_bg` | string | `nominal` | `structural_key` | — | — | Region name in Bulgarian | — | 0 | `Бургас`, `Варна`, `Видин` |
| `region_en` | string | `nominal` | `structural_key` | — | — | Region name in English | — | 0 | `Burgas`, `Varna`, `Vidin` |
| `area_km2` | numeric | `scale` | `printed_primary` | Повърхнина въ квадратни километри | Superficie en kilomètres carrés | Surface area in square kilometres | — | 0 | `13618.3`, `3809.7`, `4236.4` |
| `pop_1926_male` | integer | `scale` | `printed_primary` | Налично население -> споредъ преброяването на 31.XII.1926 -> мѫже | Population présente (de fait) -> d'après le recens. du 31. XII. 1926 -> hommes | Present (de facto) population, 31.XII.1926 census, males | — | 0 | `245667`, `116291`, `138049` |
| `pop_1926_female` | integer | `scale` | `printed_primary` | Налично население -> споредъ преброяването на 31.XII.1926 -> жени | Population présente (de fait) -> d'après le recens. du 31. XII. 1926 -> femmes | Present (de facto) population, 31.XII.1926 census, females | — | 0 | `239092`, `113830`, `138855` |
| `pop_1926_total` | integer | `scale` | `printed_primary` | Налично население -> споредъ преброяването на 31.XII.1926 -> всичко | Population présente (de fait) -> d'après le recens. du 31. XII. 1926 -> total | Present (de facto) population, 31.XII.1926 census, total | — | 0 | `484759`, `230121`, `276904` |
| `pop_1920_total` | integer | `scale` | `printed_primary` | Налично население -> споредъ преброяването на 1920 год. | Population présente (de fait) -> d'après le recens. 1920 | Present (de facto) population, 1920 census, total | — | 0 | `432755`, `203137`, `249282` |
| `density_1926_per_km2` | numeric | `scale` | `printed_agg_rate` | Гѫстота на населението на квадр. километъръ -> 1926 | Densité de la population par kilomètre carré -> 1926 | Population density per square kilometre, 1926 | — | 0 | `35.6`, `60.4`, `65.4` |
| `density_1920_per_km2` | numeric | `scale` | `printed_agg_rate` | Гѫстота на населението на квадр. километъръ -> 1920 | Densité de la population par kilomètre carré -> 1920 | Population density per square kilometre, 1920 | — | 0 | `31.8`, `53.3`, `58.8` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Binary indicator for inclusion of WWII-annexed territories | — | 0 | `0` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | 0 | `1931_G23_p22-23` |

### 74. `datasets/03_regions/okruzi_02_vital_stats_1909_1928.csv` (`43` rows × `20` columns)
- **Standalone Codebook:** [`okruzi_02_vital_stats_1909_1928_codebook.md`](codebooks/03_regions/okruzi_02_vital_stats_1909_1928_codebook.md) | **BG Title:** 3. Женитби по окрѫзи и периоди (p.60); 2. Раждания по окрѫзи и периоди (p.73); 2. Умирания по окрѫзи и периоди (p.91) | **FR Title:** 3. Mariages par départements et par périodes (p.60); 2. Naissances par départements et par périodes (p.73); 2. Décès par départements et par périodes (p.91)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | — | — | Administrative system classification identifier | — | 0 | `okrug_1909_1933` |
| `region_code` | string | `nominal` | `structural_key` | — | — | Standardized region identifier code | — | 0 | `OKR_BURGAS`, `OKR_VARNA`, `OKR_VIDIN` |
| `region_bg` | string | `nominal` | `structural_key` | — | — | Region name in Bulgarian | — | 0 | `Бургас`, `Варна`, `Видин` |
| `region_en` | string | `nominal` | `structural_key` | — | — | Region name in English | — | 0 | `Burgas`, `Varna`, `Vidin` |
| `period` | string | `nominal` | `structural_key` | Периоди*) | Périodes*) | Multi-year periods | "1) Територията на отдѣлнитѣ окрѫзи е споредъ преброяванията, извършени въ срѣдата на означенитѣ периоди. — 1) Le territoire des différents départements est d'après les recensements effectués au milieu des périodes indiquées." (SG 1931 p.60) | 0 | `1909-1912`, `1919-1922`, `1925-1928` |
| `period_midyear` | numeric | `scale` | `structural_key` | — | — | Midpoint year of multi-year period | — | 0 | `1910.5`, `1920.5`, `1926.5` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Binary indicator for inclusion of WWII-annexed territories | — | 0 | `0` |
| `marriages_urban_avg` | integer | `scale` | `printed_agg_rate` | Срѣденъ годишенъ брой -> въ градоветѣ (p.60) | Nombre moyen annuel -> dans les villes (p.60) | Marriages, annual average number in cities | — | 0 | `737`, `1561`, `1206` |
| `marriages_rural_avg` | integer | `scale` | `printed_agg_rate` | Срѣденъ годишенъ брой -> въ селата (p.60) | Nombre moyen annuel -> dans les villages (p.60) | Marriages, annual average number in villages | — | 0 | `2284`, `4424`, `3924` |
| `marriages_total_avg` | integer | `scale` | `printed_agg_rate` | Срѣденъ годишенъ брой -> всичко (p.60) | Nombre moyen annuel -> total (p.60) | Marriages, annual average number, total | — | 0 | `3021`, `5985`, `5130` |
| `births_total_avg` | integer | `scale` | `printed_agg_rate` | Срѣденъ годишенъ брой на роденитѣ деца (p.73) | Nombre moyen annuel des enfants nés (p.73) | Annual average number of children born | — | 0 | `14896`, `18383`, `19690` |
| `birth_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Раждания на 1,000 -> отъ цѣлото население (p.73) | Naissances pour 1,000 -> de la population totale (p.73) | Births per 1,000 of the total population | — | 0 | `42.4`, `42.9`, `40.6` |
| `deaths_male_avg` | integer | `scale` | `printed_agg_rate` | Срѣденъ годиш. брой на умрѣлитѣ презъ периодитъ -> мѫже (p.91) | Nombre moyen annuel des décédés pend. les périodes -> hommes (p.91) | Annual average number of deceased during the periods, males | — | 0 | `5088`, `5668`, `5127` |
| `deaths_female_avg` | integer | `scale` | `printed_agg_rate` | Срѣденъ годиш. брой на умрѣлитѣ презъ периодитъ -> жени (p.91) | Nombre moyen annuel des décédés pend. les périodes -> femmes (p.91) | Annual average number of deceased during the periods, females | — | 0 | `4617`, `5431`, `4704` |
| `deaths_total_avg` | integer | `scale` | `printed_agg_rate` | Срѣденъ годиш. брой на умрѣлитѣ презъ периодитъ -> изобщо (p.91) | Nombre moyen annuel des décédés pend. les périodes -> en génér. (p.91) | Annual average number of deceased during the periods, total | — | 0 | `9705`, `11099`, `9831` |
| `death_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | На 1,000 жители -> изобщо (p.91) | Pour 1,000 habitants -> en génér. (p.91) | Deaths per 1,000 inhabitants, total | — | 0 | `27.6`, `25.9`, `20.3` |
| `natural_increase_avg` | integer | `scale` | `curator_derived` | — | — | Annual average natural increase (births_total_avg minus deaths_total_avg) [D1: births_total_avg - deaths_total_avg] | — | 0 | `5191`, `7284`, `9859` |
| `natural_increase_rate_calc` | numeric | `scale` | `curator_derived` | — | — | Natural increase rate per 1,000 (birth_rate_per_1000 minus death_rate_per_1000) [D3: live_birth_rate_per1000 - death_rate_per1000] | — | 0 | `14.8`, `17.0`, `20.3` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | 0 | `1931_G23_p60_73_91` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | 42 | `ORIGINAL_1931_PRINT_QUIRK: S...` |

### 75. `datasets/03_regions/okruzi_03_socioeconomic_profile_1926_1930.csv` (`16` rows × `45` columns)
- **Standalone Codebook:** [`okruzi_03_socioeconomic_profile_1926_1930_codebook.md`](codebooks/03_regions/okruzi_03_socioeconomic_profile_1926_1930_codebook.md) | **BG Title:** 9. Територия и население на околиитѣ и окрѫзитѣ споредъ преброяването на 31 декемврий 1926 година (p.22-23); 1. Бракоразводи по окрѫзи и години (p.70); 2. Раждания по окрѫзи и периоди (p.73) [+ др. отдѣли на SG 1931] | **FR Title:** 9. Superficie territoriale et population des arrondissements et départements d'après le recensement du 31 décembre 1926 (p.22-23); 1. Divorces par départements et par années (p.70); 2. Naissances par départements et par périodes (p.73) [+ autres sections de SG 1931]

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | — | — | Administrative system classification identifier | — | 0 | `okrug_1909_1933` |
| `region_code` | string | `nominal` | `structural_key` | — | — | Standardized region identifier code | — | 0 | `OKR_BURGAS`, `OKR_VARNA`, `OKR_VIDIN` |
| `region_bg` | string | `nominal` | `structural_key` | — | — | Region name in Bulgarian | — | 0 | `Бургас`, `Варна`, `Видин` |
| `region_en` | string | `nominal` | `structural_key` | — | — | Region name in English | — | 0 | `Burgas`, `Varna`, `Vidin` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Binary indicator for inclusion of WWII-annexed territories | — | 0 | `0` |
| `area_km2` | numeric | `scale` | `printed_primary` | Повърхнина въ квадратни километри (p.22-23) | Superficie en kilomètres carrés (p.22-23) | Surface area in square kilometres | — | 0 | `13618.3`, `3809.7`, `4236.4` |
| `pop_1920_total` | integer | `scale` | `printed_primary` | Налично население -> споредъ преброяването на 1920 год. (p.22-23) | Population présente (de fait) -> d'après le recens. 1920 (p.22-23) | Present (de facto) population, 1920 census, total | — | 0 | `432755`, `203137`, `249282` |
| `pop_1926_total` | integer | `scale` | `printed_primary` | Налично население -> споредъ преброяването на 31.XII.1926 -> всичко (p.22-23) | Population présente (de fait) -> d'après le recens. du 31. XII. 1926 -> total (p.22-23) | Present (de facto) population, 31.XII.1926 census, total | — | 0 | `484759`, `230121`, `276904` |
| `density_1926_per_km2` | numeric | `scale` | `printed_agg_rate` | Гѫстота на населението на квадр. километъръ -> 1926 (p.22-23) | Densité de la population par kilomètre carré -> 1926 (p.22-23) | Population density per square kilometre, 1926 | — | 0 | `35.6`, `60.4`, `65.4` |
| `pop_growth_1920_1926_pct` | numeric | `scale` | `curator_derived` | — | — | Population percentage growth from 1920 to 1926 [D2: 100 * (pop_1926 - pop_1920) / pop_1920] | — | 0 | `12.02`, `13.28`, `11.08` |
| `orthodox_pop_1926_urban` | integer | `scale` | `printed_primary` | Налично население само отъ изт.-правосл. вѣроизповѣдание споредъ преброяването на 31.XII.1926 г. -> градско (p.70) | Population présente seulement de religion gréco-orthodoxe, d'après le recensement du 31.XII.1926 -> urbaine (p.70) | Present Eastern Orthodox population, 31.XII.1926 census, urban | — | 0 | `113012`, `52258`, `35185` |
| `orthodox_pop_1926_rural` | integer | `scale` | `printed_primary` | Налично население само отъ изт.-правосл. вѣроизповѣдание споредъ преброяването на 31.XII.1926 г. -> селско (p.70) | Population présente seulement de religion gréco-orthodoxe, d'après le recensement du 31.XII.1926 -> rurale (p.70) | Present Eastern Orthodox population, 31.XII.1926 census, rural | — | 0 | `314119`, `123395`, `231294` |
| `orthodox_pop_1926_total` | integer | `scale` | `printed_primary` | Налично население само отъ изт.-правосл. вѣроизповѣдание споредъ преброяването на 31.XII.1926 г. -> всичко (p.70) | Population présente seulement de religion gréco-orthodoxe, d'après le recensement du 31.XII.1926 -> totale (p.70) | Present Eastern Orthodox population, 31.XII.1926 census, total | — | 0 | `427131`, `175653`, `266479` |
| `orthodox_share_of_pop_pct` | numeric | `scale` | `curator_derived` | — | — | Eastern Orthodox population as percentage of total 1926 population [D2: 100 * orthodox_total_1926 / pop_1926] | — | 0 | `88.11`, `76.33`, `96.24` |
| `orthodox_urban_pct_1926` | numeric | `scale` | `curator_derived` | — | — | Urban Eastern Orthodox population as percentage of total Eastern Orthodox population, 1926 [D2: 100 * orthodox_urban_1926 / orthodox_total_1926] | — | 0 | `26.46`, `29.75`, `13.2` |
| `birth_rate_1925_28` | numeric | `scale` | `printed_agg_rate` | Раждания на 1,000 -> отъ цѣлото население [1925–1928] (p.73) | Naissances pour 1,000 -> de la population totale [1925–1928] (p.73) | Births per 1,000 of total population, 1925–1928 | — | 0 | `40.6`, `36.1`, `32.8` |
| `death_rate_1925_28` | numeric | `scale` | `printed_agg_rate` | [SG 1931 p.91: На 1,000 жители -> изобщо 1925–1928] | [SG 1931 p.91: Pour 1,000 habitants -> en génér. 1925–1928] | Deaths per 1,000 inhabitants, 1925–1928 (from SG 1931 p.91) | — | 0 | `20.3`, `19.1`, `16.6` |
| `nat_increase_rate_1925_28` | numeric | `scale` | `curator_derived` | — | — | Natural increase rate per 1,000, 1925–1928 (birth_rate_1925_28 minus death_rate_1925_28) [D2: birth_rate_1925_28 - death_rate_1925_28] | — | 0 | `20.3`, `17.0`, `16.2` |
| `orthodox_divorces_1925_28_avg` | integer | `scale` | `curator_derived` | Абсолютенъ брой -> Срѣдно 1925–1928 -> въ градоветѣ + въ селата (p.70) | Nombre absolu -> Moyenne 1925–1928 -> dans les villes + dans les villag. (p.70) | Divorces among the Eastern Orthodox population, 1925–1928 average, total [D1: SG 1931 p. 70 Table 1 prints urban (въ градоветѣ) and rural (въ селата) separately without a total column: urban_avg + rural_avg (e.g. Bourgas 54+73=127, Pashmakli 2+0=2)] | "Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe" (SG 1931 p.70) | 0 | `127`, `72`, `147` |
| `orthodox_divorces_1929` | integer | `scale` | `curator_derived` | Абсолютенъ брой -> 1929 -> въ градоветѣ + въ селата (p.70) | Nombre absolu -> 1929 -> dans les villes + dans les villag. (p.70) | Divorces among the Eastern Orthodox population, 1929, total [D1: SG 1931 p. 70 Table 1 prints urban (въ градоветѣ) and rural (въ селата) separately without a total column: urban_1929 + rural_1929 (e.g. Pashmakli 1+3=4, Sofia 152+53=205)] | "Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe" (SG 1931 p.70) | 0 | `123`, `101`, `106` |
| `orthodox_divorces_1925_28_per_100k` | numeric | `scale` | `printed_agg_rate` | Срѣдногодишенъ брой бракоразводи презъ 1925-1928 -> На 100,000 жители -> всичко (p.70) | Nombre moyen annuel des divorces en 1925-1928 -> Pour 100,000 habitants -> total (p.70) | Average annual divorces in 1925–1928 per 100,000 (Eastern Orthodox) inhabitants, total | "Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe" (SG 1931 p.70) | 0 | `29.7`, `41.0`, `55.2` |
| `orthodox_divorces_1925_28_per_1000_new_marriages` | numeric | `scale` | `printed_agg_rate` | Срѣдногодишенъ брой бракоразводи презъ 1925-1928 -> На 1,000 женитби -> всичко (p.70) | Nombre moyen annuel des divorces en 1925-1928 -> Pour 1,000 mariages -> total (p.70) | Average annual divorces in 1925–1928 per 1,000 weddings/new marriages (Eastern Orthodox population), total | "Само за населението отъ източно-православно вѣроизповѣдание" (SG 1931 p.70); rate is per 1,000 weddings ("На 1,000 женитби") | 0 | `24.7`, `29.7`, `51.4` |
| `farms_1926_n` | integer | `scale` | `printed_primary` | Стопанства -> Всичко -> брой (p.125) | Exploitations agricoles possédant des terres exploitées -> Total -> nombre (p.125) | Number of agricultural holdings (farms), 1926 (from SG 1931 p.125) | — | 0 | `65597`, `28126`, `37926` |
| `farms_area_1926_dca` | numeric | `scale` | `printed_primary` | Стопанства -> Всичко -> декари (p.125) | Exploitations agricoles possédant des terres exploitées -> Total -> décares (p.125) | Total area of agricultural holdings in decares, 1926 (from SG 1931 p.125) | — | 0 | `5182716.9`, `1657201.2`, `2949200.5` |
| `avg_farm_size_1926_dca` | numeric | `scale` | `curator_derived` | — | — | Average agricultural holding size in decares, 1926 (farms_area_1926_dca / farms_1926_n) [D2: farms_area_1926_dca / farms_1926_n] | — | 0 | `79.01`, `58.92`, `77.76` |
| `agr_workers_1926_total` | integer | `scale` | `printed_primary` | Постоянно заети лица въ стопанствата -> всичко -> брой (p.125) | Personnes occupées d'une manière permanente dans les exploitations agricoles -> total -> nombre (p.125) | Active population in agriculture, total, 1926 | — | 0 | `200920`, `87997`, `146739` |
| `agr_workers_pct_pop_1926` | numeric | `scale` | `curator_derived` | — | — | Agricultural workers as percentage of total 1926 population [D2: 100 * agr_workers_1926 / pop_1926] | — | 0 | `41.45`, `38.24`, `52.99` |
| `encouraged_factories_1930` | numeric | `scale` | `printed_primary` | Индустрии -> Всичко -> декемврий -> Брой на заведенията (p.238) | Industries -> Total -> décembre -> Nombre d'établissements (p.238) | Encouraged industrial establishments in 1930 (from SG 1931 p.238) | — | 3 | `111.0`, `67.0`, `60.0` |
| `factories_per_100k_pop` | numeric | `scale` | `curator_derived` | — | — | Encouraged industrial establishments in 1930 per 100,000 of 1926 population [D2: 100000 * factories_1930 / pop_1926] | — | 3 | `22.9`, `29.12`, `21.67` |
| `dept_rev_reg_1929_30_lv` | integer | `scale` | `printed_primary` | Приходи -> Редовни -> всичко (лева, p.440) | Recettes -> Ordinaires -> total (lévas, p.440) | Departmental regular revenues in 1929/30, leva (from SG 1931 pp.440-441) | — | 0 | `6631291`, `5886669`, `1963060` |
| `dept_rev_total_1929_30_lv` | integer | `scale` | `printed_primary` | Приходи -> А всичко (лева, p.440) | Recettes -> Total général (lévas, p.440) | Departmental total revenues in 1929/30, leva (from SG 1931 pp.440-441) | — | 0 | `14171120`, `10768542`, `4362916` |
| `dept_exp_total_1929_30_lv` | integer | `scale` | `printed_primary` | Разходи -> А всичко (лева, p.441) | Dépenses -> Total général (lévas, p.441) | Departmental total expenditures in 1929/30, leva (from SG 1931 pp.440-441) | — | 0 | `14159099`, `10685943`, `4317588` |
| `dept_rev_lv_per_capita` | numeric | `scale` | `curator_derived` | — | — | Departmental total revenues in 1929/30 in leva per capita of 1926 population [D2: 1000 * dept_rev_1929_30_1000lv / pop_1926] | — | 0 | `29.23`, `46.8`, `15.76` |
| `chitalishta_active_1928` | integer | `scale` | `printed_primary` | Отъ тѣхъ -> действували (1928, p.497) | Dont -> ayant fonctionné (1928, p.497) | Active chitalishta (reading rooms) in 1928 (from SG 1931 p.497) | — | 0 | `136`, `114`, `118` |
| `chitalishta_members_1928` | integer | `scale` | `printed_primary` | Членове на действувалитѣ читалища -> всичко (1928, p.497) | Membres des salles de lecture ayant fonctionné -> total (1928, p.497) | Chitalishta members in 1928 (from SG 1931 p.497) | — | 0 | `6366`, `5050`, `5665` |
| `chitalishta_active_1929` | integer | `scale` | `printed_primary` | Отъ тѣхъ -> действували (1929, p.497) | Dont -> ayant fonctionné (1929, p.497) | Active chitalishta (reading rooms) in 1929 (from SG 1931 p.497) | — | 0 | `188`, `124`, `138` |
| `chitalishta_members_1929` | integer | `scale` | `printed_primary` | Членове на действувалитѣ читалища -> всичко (1929, p.497) | Membres des salles de lecture ayant fonctionné -> total (1929, p.497) | Chitalishta members in 1929 (from SG 1931 p.497) | — | 0 | `8497`, `5090`, `6530` |
| `chitalishta_members_per_1000_1929` | numeric | `scale` | `curator_derived` | — | — | Chitalishta members in 1929 per 1,000 of 1926 population [D2: 1000 * chitalishta_members_1929 / pop_1926] | — | 0 | `17.53`, `22.12`, `23.58` |
| `crimes_1911` | numeric | `scale` | `printed_primary` | Престѫпления и осѫдени лица въ окрѫзитѣ -> Престѫпления (1911, pp.576–577) | Crimes et délits et personnes condamnées dans les départements -> Crimes et délits (1911, pp.576–577) | Crimes and offenses in 1911 (from SG 1931 Justice section) | — | 4 | `868.0`, `780.0`, `574.0` |
| `crimes_1927` | integer | `scale` | `printed_primary` | Престѫпления и осѫдени лица въ окрѫзитѣ -> Престѫпления (1927, pp.576–577) | Crimes et délits et personnes condamnées dans les départements -> Crimes et délits (1927, pp.576–577) | Crimes and offenses in 1927 (from SG 1931 Justice section) | — | 0 | `2282`, `1125`, `955` |
| `crimes_1928` | integer | `scale` | `printed_primary` | Престѫпления и осѫдени лица въ окрѫзитѣ -> Престѫпления (1928, pp.576–577) | Crimes et délits et personnes condamnées dans les départements -> Crimes et délits (1928, pp.576–577) | Crimes and offenses in 1928 (from SG 1931 Justice section) | — | 0 | `2309`, `1292`, `946` |
| `convicted_1928` | integer | `scale` | `printed_primary` | Престѫпления и осѫдени лица въ окрѫзитѣ -> Осѫдени лица (1928, pp.576–577) | Crimes et délits et personnes condamnées dans les départements -> Pers. condamnées (1928, pp.576–577) | Convicted persons in 1928 (from SG 1931 Justice section) | — | 0 | `2621`, `1370`, `1007` |
| `crimes_1928_per_100k_pop` | numeric | `scale` | `curator_derived` | — | — | Crimes and offenses in 1928 per 100,000 of 1926 population [D2: 100000 * crimes_1928 / pop_1926] | — | 0 | `476.3`, `561.4`, `341.6` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | 0 | `1931_G23_p22-23_70_73_91_125...` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | 0 | `Encouraged factories 1930 co...` |

### 76. `datasets/03_regions/region_crosswalk_okruzi_to_oblasti.csv` (`19` rows × `11` columns)
- **Standalone Codebook:** [`region_crosswalk_okruzi_to_oblasti_codebook.md`](codebooks/03_regions/region_crosswalk_okruzi_to_oblasti_codebook.md) | **BG Title:** 9. Територия и население на околиитѣ и окрѫзитѣ споредъ преброяването на 31 декемврий 1926 година (SG 1931 p.22-23); 4. Общини и населени мѣста на 31 декемврий 1941 по околии и области (SG 1942 p.22-23) | **FR Title:** 9. Superficie territoriale et population des arrondissements et départements d'après le recensement du 31 décembre 1926 (SG 1931 p.22-23); 4. Communes et localités au 31 décembre 1941, par arrondissements et régions administratives (SG 1942 p.22-23)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `okrug_code_pre1934` | string | `nominal` | `structural_key` | — | — | Standardized pre-1934 okrug (department) code | — | 0 | `OKR_BURGAS`, `OKR_VIDIN`, `OKR_VRATSA` |
| `okrug_bg` | string | `nominal` | `structural_key` | Околии и окрѫзи -> Окрѫгъ (SG 1931 p.22-23) | Arrondissements et départements -> Départ. (SG 1931 p.22-23) | Pre-1934 okrug (department) name in Bulgarian | — | 0 | `Бургас`, `Видин`, `Враца` |
| `okrug_en` | string | `nominal` | `structural_key` | Околии и окрѫзи -> Окрѫгъ (SG 1931 p.22-23) | Arrondissements et départements -> Départ. (SG 1931 p.22-23) | Pre-1934 okrug (department) name in English | — | 0 | `Burgas Okrug`, `Vidin Okrug`, `Vratsa Okrug` |
| `oblast_code_1934_1940` | string | `nominal` | `structural_key` | — | — | Standardized 1934–1940 oblast (region) code | — | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| `oblast_bg_note` | string | `nominal` | `structural_key` | Околии — Области -> Область (SG 1942 p.22-23) | Arrondissements — Régions -> Région (SG 1942 p.22-23) | Corresponding 1934–1940 oblast name note in Bulgarian | — | 0 | `Бургас`, `Враца`, `Пловдив` |
| `oblast_en_note` | string | `nominal` | `structural_key` | Околии — Области -> Область (SG 1942 p.22-23) | Arrondissements — Régions -> Région (SG 1942 p.22-23) | Corresponding 1934–1940 oblast name note in English | — | 0 | `Burgas Oblast`, `Vratsa Oblast`, `Plovdiv Oblast` |
| `oblast_code_1941_1942` | string | `nominal` | `structural_key` | — | — | Standardized 1941–1942 oblast (region) code | — | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| `mapping_type` | string | `nominal` | `structural_key` | — | — | Crosswalk territorial correspondence classification | — | 0 | `exact_many_to_one`, `split_okrug`, `reestablished_1941` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Binary indicator for inclusion of WWII-annexed territories | — | 0 | `0`, `1` |
| `harmonization_note` | string | `nominal` | `structural_key` | — | — | Okolii-level territorial harmonization note | — | 0 | `All 12 okoliis transferred i...`, `All 4 okoliis (Belogradchik,...`, `All 5 okoliis merged into Vr...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | 0 | `1931_G23_p22-23 + 1942_G34_p...` |

### 77. `datasets/04_international/intl_01_vital_stats_41_countries_1935_1939.csv` (`123` rows × `23` columns)
- **Standalone Codebook:** [`intl_01_vital_stats_41_countries_1935_1939_codebook.md`](codebooks/04_international/intl_01_vital_stats_41_countries_1935_1939_codebook.md) | **BG Title:** 7. Движение на населението | **FR Title:** 7. Mouvement de la population

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `region` | string | `nominal` | `structural_key` | — | — | Geographic macro-region name in English | — | 0 | `Europe`, `Americas`, `Asia` |
| `country_code_iso3` | string | `nominal` | `structural_key` | — | — | ISO 3166-1 alpha-3 or sub-national country code | — | 0 | `BEL`, `BGR`, `GBR_EW` |
| `country_bg` | string | `nominal` | `structural_key` | Държави | Pays | Country or territory name in Bulgarian | — | 0 | `Белгия`, `България`, `Англия и Уелс` |
| `country_en` | string | `nominal` | `structural_key` | — | — | Country or territory name in English | — | 0 | `Belgium`, `Bulgaria`, `England and Wales` |
| `year` | integer | `scale` | `structural_key` | Години | Années | Calendar year | — | 0 | `1937`, `1938`, `1939` |
| `pop_midyear` | integer | `scale` | `printed_primary` | Население изчислено къмъ срѣдата на годината | Population calculée vers le milieu de l'année | Population estimated towards mid-year | — | 0 | `8346089`, `8373887`, `8391415` |
| `marriages` | integer | `scale` | `printed_primary` | Женитби -> общъ брой | Mariages -> nombre total | Marriages, total number | — | 11 | `63435`, `61549`, `54871` |
| `marriage_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Женитби -> на 1000 жители | Mariages -> pour 1000 habitants | Marriages per 1,000 inhabitants | — | 11 | `7.6`, `7.34`, `6.42` |
| `divorces` | integer | `scale` | `printed_primary` | Бракоразводи -> общъ брой | Divorces -> nombre total | Divorces, total number | — | 55 | `3208`, `3501`, `3423` |
| `divorce_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Бракоразводи -> на 1000 жители | Divorces -> pour 1000 habitants | Divorces per 1,000 inhabitants | — | 55 | `0.38`, `0.42`, `0.41` |
| `live_births` | integer | `scale` | `printed_primary` | Живородени -> общъ брой | Nés vivants -> nombre total | Live births, total number | — | 0 | `127506`, `132345`, `128758` |
| `birth_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Живородени -> на 1000 жители | Nés vivants -> pour 1000 habitants | Live births per 1,000 inhabitants | — | 0 | `15.3`, `15.8`, `24.3` |
| `illegitimate_births` | integer | `scale` | `printed_primary` | Незаконородени -> общъ брой | Illégitimes -> nombre total | Illegitimate births, total number | — | 51 | `3207`, `3317`, `3150` |
| `illegitimate_pct_births` | numeric | `scale` | `printed_agg_rate` | Незаконородени -> на 100 живородени | Illégitimes -> pour 100 nés vivants | Illegitimate births per 100 live births | — | 51 | `2.5`, `2.6`, `2.4` |
| `deaths` | integer | `scale` | `printed_primary` | Умирания (безъ мъртвороденитѣ) -> общъ брой | Décès (non compris les mort-nés) -> nombre total | Deaths (excluding stillbirths), total number | "безъ мрътвороденитѣ — non compris les mort-nés" (SG 1941 p.831, 833) | 0 | `109140`, `109631`, `115586` |
| `death_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Умирания (безъ мъртвороденитѣ) -> на 1000 жители | Décès (non compris les mort-nés) -> pour 1000 habitants | Deaths (excluding stillbirths) per 1,000 inhabitants | "безъ мрътвороденитѣ — non compris les mort-nés" (SG 1941 p.831, 833) | 0 | `13.1`, `13.8`, `13.6` |
| `infant_deaths_under_1` | integer | `scale` | `printed_primary` | Умирания на деца до 1 годишна възрасть -> общъ брой | Décès de la première année -> nombre total | Deaths of children under 1 year of age, total number | — | 8 | `9461`, `9853`, `9457` |
| `infant_mort_per_100_births` | numeric | `scale` | `printed_agg_rate` | Умирания на деца до 1 годишна възрасть -> на 100 живородени | Décès de la première année -> pour 100 nés vivants | Deaths of children under 1 year of age per 100 live births | — | 8 | `7.4`, `7.5`, `8.2` |
| `natural_increase` | integer | `scale` | `printed_primary` | Естествено нарастване -> общъ брой | Accroissement naturel -> nombre total | Natural increase, total number | — | 0 | `18366`, `22714`, `13172` |
| `natural_increase_per_1000` | numeric | `scale` | `printed_agg_rate` | Естествено нарастване -> на 1000 жители | Accroissement naturel -> pour 1000 habitants | Natural increase per 1,000 inhabitants | — | 0 | `2.2`, `2.7`, `1.5` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | 88 | `Fn.1: Divorces for Greek-Ort...`, `Great Britain constituent un...`, `Fn.2: Excludes military deat...` |
| `data_tier` | string | `nominal` | `structural_key` | — | — | Source provenance and compilation tier label | — | 0 | `secondary_compiled (League o...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | 0 | `1941_G33_p830-833` |

### 78. `datasets/04_international/intl_02_life_expectancy_29_countries_1870_1937.csv` (`66` rows × `11` columns)
- **Standalone Codebook:** [`intl_02_life_expectancy_29_countries_1870_1937_codebook.md`](codebooks/04_international/intl_02_life_expectancy_29_countries_1870_1937_codebook.md) | **BG Title:** 9. Срѣдна продължителность на живота | **FR Title:** 9. Vie moyenne

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `country_code_iso3` | string | `nominal` | `structural_key` | — | — | ISO 3166-1 alpha-3 or sub-national country code | — | 0 | `GBR_EW`, `GBR_SCT`, `IRL` |
| `country_bg` | string | `nominal` | `structural_key` | Държави | Pays | Country or territory name in Bulgarian | — | 0 | `Англия и Уелс`, `Шотландия`, `Независима Ирландия` |
| `country_en` | string | `nominal` | `structural_key` | — | — | Country or territory name in English | — | 0 | `England and Wales`, `Scotland`, `Ireland` |
| `era_slot` | string | `nominal` | `structural_key` | — | — | Historical period slot identifier | — | 0 | `late_19c`, `early_20c`, `interwar` |
| `period` | string | `nominal` | `structural_key` | Периоди | Périodes | Observation period | — | 0 | `1871-1880`, `1901-1910`, `1933-1935` |
| `period_midyear` | numeric | `scale` | `structural_key` | — | — | Midpoint year of observation period | — | 0 | `1875.5`, `1905.5`, `1934` |
| `life_exp_male` | numeric | `scale` | `printed_agg_rate` | Срѣдна продължителность -> мѫже | Durée moyenne -> hommes | Average duration of life (life expectancy), males | — | 0 | `41.35`, `48.53`, `59.65` |
| `life_exp_female` | numeric | `scale` | `printed_agg_rate` | Срѣдна продължителность -> жени | Durée moyenne -> femmes | Average duration of life (life expectancy), females | — | 1 | `44.62`, `52.38`, `63.63` |
| `data_tier` | string | `nominal` | `structural_key` | — | — | Source provenance and compilation tier label | — | 0 | `secondary_compiled (League o...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | 0 | `1941_G33_p835` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | 56 | `ORIGINAL_1941_PRINT_QUIRK: 1...`, `ORIGINAL_1941_PRINT_QUIRK: 3...`, `Fn.1: 42.28 refers to both s...` |

### 79. `datasets/04_international/intl_03_active_pop_sectors_1910_1934.csv` (`57` rows × `19` columns)
- **Standalone Codebook:** [`intl_03_active_pop_sectors_1910_1934_codebook.md`](codebooks/04_international/intl_03_active_pop_sectors_1910_1934_codebook.md) | **BG Title:** 6. Активно население по групи занятия | **FR Title:** 6. Population active par groupes de professions

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `country_code_iso3` | string | `nominal` | `structural_key` | — | — | ISO 3166-1 alpha-3 or sub-national country code | — | 0 | `BEL`, `BGR`, `GBR` |
| `country_bg` | string | `nominal` | `structural_key` | Държави | Pays | Country or territory name in Bulgarian | — | 0 | `Белгия (без Йопен-Малмеди)`, `България`, `Великобритания` |
| `country_en` | string | `nominal` | `structural_key` | — | — | Country or territory name in English | — | 0 | `Belgium (excl. Eupen-Malmedy...`, `Bulgaria`, `Great Britain` |
| `census_year` | integer | `scale` | `structural_key` | Години на преброяването | Années du recensement | Census year | — | 0 | `1920`, `1930`, `1934` |
| `agriculture_forestry_fishing_1000` | numeric | `scale` | `printed_primary` | абсолютни числа (въ хиляди) -> Земедѣлие, горско стопанство, риболовство | chiffres absolus (en milliers) -> Agriculture, sylviculture, pêche | Active population in agriculture, forestry, and fishing, in thousands | — | 0 | `617.5`, `641.5`, `2740.1` |
| `industry_mining_1000` | numeric | `scale` | `printed_primary` | абсолютни числа (въ хиляди) -> Индустрия, мини | chiffres absolus (en milliers) -> Industrie, mines | Active population in industry and mining, in thousands | — | 0 | `1567.9`, `1833.5`, `280.4` |
| `commerce_communications_1000` | numeric | `scale` | `printed_primary` | абсолютни числа (въ хиляди) -> Търговия, съобщения | chiffres absolus (en milliers) -> Commerce, communications | Active population in commerce and communications, in thousands | — | 0 | `585.2`, `794.0`, `181.1` |
| `army_navy_1000` | numeric | `scale` | `printed_primary` | абсолютни числа (въ хиляди) -> Армия, флота | chiffres absolus (en milliers) -> Armée, flotte | Active population in army and navy, in thousands | — | 1 | `68.8`, `54.2`, `29.7` |
| `public_services_liberal_prof_1000` | numeric | `scale` | `printed_primary` | абсолютни числа (въ хиляди) -> Други обществени служби, свободни професии | chiffres absolus (en milliers) -> Autres services publics, professions libérales | Active population in other public services and liberal professions, in thousands | — | 0 | `222.3`, `269.1`, `95.1` |
| `domestic_1000` | numeric | `scale` | `printed_primary` | абсолютни числа (въ хиляди) -> Домашна и лична прислуга | chiffres absolus (en milliers) -> Service domestique et personnel | Active population in domestic and personal service, in thousands | — | 2 | `143.5`, `158.0`, `82.6` |
| `pct_agriculture_forestry_fishing` | numeric | `scale` | `printed_agg_rate` | % -> Земедѣлие, горско стопанство, риболовство | % -> Agriculture, sylviculture, pêche | Percentage of active population in agriculture, forestry, and fishing | — | 5 | `19.3`, `17.1`, `79.8` |
| `pct_industry_mining` | numeric | `scale` | `printed_agg_rate` | % -> Индустрия, мини | % -> Industrie, mines | Percentage of active population in industry and mining | — | 5 | `48.9`, `8.2`, `50.5` |
| `pct_commerce_communications` | numeric | `scale` | `printed_agg_rate` | % -> Търговия, съобщения | % -> Commerce, communications | Percentage of active population in commerce and communications | — | 5 | `18.3`, `21.2`, `3.4` |
| `pct_army_navy` | numeric | `scale` | `printed_agg_rate` | % -> Армия, флота | % -> Armée, flotte | Percentage of active population in army and navy | — | 6 | `2.1`, `1.4`, `0.9` |
| `pct_public_services_liberal_prof` | numeric | `scale` | `printed_agg_rate` | % -> Други обществени служби, свободни професии | % -> Autres services publics, professions libérales | Percentage of active population in other public services and liberal professions | — | 5 | `6.9`, `7.2`, `2.8` |
| `pct_domestic` | numeric | `scale` | `printed_agg_rate` | % -> Домашна и лична прислуга | % -> Service domestique et personnel | Percentage of active population in domestic and personal service | — | 7 | `4.5`, `4.2`, `2.4` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | 50 | `Excl. Eupen-Malmedy`, `Note 1: +87.0k (2.5%) unallo...`, `Excl. Memel` |
| `data_tier` | string | `nominal` | `structural_key` | — | — | Source provenance and compilation tier label | — | 0 | `secondary_compiled (League o...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | 0 | `1941_G33_p829` |

### 80. `datasets/04_international/intl_04_radios_motor_vehicles_1936_1938.csv` (`45` rows × `21` columns)
- **Standalone Codebook:** [`intl_04_radios_motor_vehicles_1936_1938_codebook.md`](codebooks/04_international/intl_04_radios_motor_vehicles_1936_1938_codebook.md) | **BG Title:** 21. Радиоапарати (p.850); 23. Моторни превозни срѣдства (p.853) | **FR Title:** 21. Appareils de radio (p.850); 23. Véhicules à moteurs (p.853)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `region` | string | `nominal` | `structural_key` | — | — | Geographic macro-region name in English | — | 0 | `Americas`, `Oceania`, `Europe` |
| `country_code_iso3` | string | `nominal` | `structural_key` | — | — | ISO 3166-1 alpha-3 or sub-national country code | — | 0 | `ARG`, `AUS`, `AUT` |
| `country_bg` | string | `nominal` | `structural_key` | Държави | Pays | Country or territory name in Bulgarian | — | 0 | `Аржентина`, `Австралия`, `Австрия` |
| `country_en` | string | `nominal` | `structural_key` | — | — | Country or territory name in English | — | 0 | `Argentina`, `Australia`, `Austria` |
| `radios_1936` | numeric | `scale` | `printed_primary` | 1936 -> брой (p.850) | 1936 -> nombre (p.850) | Radio sets, 1936, number | — | 5 | `950000.0`, `887015.0`, `593815.0` |
| `radios_1937` | numeric | `scale` | `printed_primary` | 1937 -> брой (p.850) | 1937 -> nombre (p.850) | Radio sets, 1937, number | — | 6 | `1095000.0`, `1008595.0`, `619623.0` |
| `radios_1938` | numeric | `scale` | `printed_primary` | 1938 -> Брой (p.850) | 1938 -> Nombre (p.850) | Radio sets, 1938, number | — | 11 | `1100000.0`, `1102000.0`, `1126000.0` |
| `radios_per_1000_pop` | numeric | `scale` | `printed_agg_rate` | 1938 -> на 1000 жители (p.850) | 1938 -> pour 1000 habitants (p.850) | Radio sets per 1,000 inhabitants, 1938 | — | 5 | `91.0`, `161.0`, `92.0` |
| `automobiles_1937` | numeric | `scale` | `printed_primary` | 1937 -> Автомобили¹) (p.853) | 1937 -> Automobiles¹) (p.853) | Automobiles, 1937 | — | 11 | `211994.0`, `518165.0`, `145114.0` |
| `trucks_1937` | numeric | `scale` | `printed_primary` | 1937 -> Камиони (p.853) | 1937 -> Camions (p.853) | Trucks, 1937 | — | 11 | `55763.0`, `231966.0`, `75259.0` |
| `vehicles_total_1937` | numeric | `scale` | `printed_primary` | 1937 -> Всичко (p.853) | 1937 -> Total (p.853) | Total motor vehicles (automobiles plus trucks), 1937 | — | 11 | `267757.0`, `750131.0`, `220373.0` |
| `inhabitants_per_vehicle_1937` | numeric | `scale` | `printed_agg_rate` | 1937 -> Жители на автомобилъ (p.853) | 1937 -> Habitants par automobile (p.853) | Inhabitants per motor vehicle (automobile/truck), 1937 | — | 11 | `45.0`, `13.0`, `38.0` |
| `automobiles_1938` | numeric | `scale` | `printed_primary` | 1938 -> Автомобили¹) (p.853) | 1938 -> Automobiles¹) (p.853) | Automobiles, 1938 | — | 9 | `221396.0`, `578000.0`, `150681.0` |
| `trucks_1938` | numeric | `scale` | `printed_primary` | 1938 -> Камиони (p.853) | 1938 -> Camions (p.853) | Trucks, 1938 | — | 9 | `57871.0`, `221750.0`, `76226.0` |
| `vehicles_total_1938` | numeric | `scale` | `printed_primary` | 1938 -> Всичко (p.853) | 1938 -> Total (p.853) | Total motor vehicles (automobiles plus trucks), 1938 | — | 8 | `279267.0`, `799750.0`, `226907.0` |
| `inhabitants_per_vehicle_1938` | numeric | `scale` | `printed_agg_rate` | 1938 -> Жители на автомобилъ (p.853) | 1938 -> Habitants par automobile (p.853) | Inhabitants per motor vehicle (automobile/truck), 1938 | — | 8 | `46.0`, `9.0`, `37.0` |
| `vehicles_per_1000_pop_1938` | numeric | `scale` | `curator_derived` | — | — | Motor vehicles per 1,000 inhabitants, 1938 (derived as 1000 / inhabitants_per_vehicle_1938) [D2: 1000 / inhabitants_per_vehicle_1938] | — | 8 | `21.74`, `111.11`, `27.03` |
| `motorcycles_1938` | numeric | `scale` | `printed_primary` | 1938 -> Мотоциклети (p.853) | 1938 -> Motocyclettes (p.853) | Motorcycles, 1938 | — | 12 | `2000.0`, `80250.0`, `67946.0` |
| `data_tier` | string | `nominal` | `structural_key` | — | — | Source provenance and compilation tier label | — | 0 | `secondary_compiled (League o...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | 0 | `1941_G33_p850_853` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | 37 | `per_1000 = 1937`, `1938 excl. Sudetenland`, `1938 incl. Austria and Sudeten...` |

### 81. `datasets/04_international/intl_05_foreign_trade_43_countries_1934_1940.csv` (`43` rows × `22` columns)
- **Standalone Codebook:** [`intl_05_foreign_trade_43_countries_1934_1940_codebook.md`](codebooks/04_international/intl_05_foreign_trade_43_countries_1934_1940_codebook.md) | **BG Title:** 27. Външна търговия | **FR Title:** 27. Commerce extérieur

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `region` | string | `nominal` | `structural_key` | — | — | Geographic macro-region name in English | — | 0 | `Europe`, `Americas`, `Asia` |
| `country_code_iso3` | string | `nominal` | `structural_key` | — | — | ISO 3166-1 alpha-3 or sub-national country code | — | 0 | `BEL`, `BGR`, `GBR` |
| `country_bg` | string | `nominal` | `structural_key` | Държави | Pays | Country or territory name in Bulgarian | — | 0 | `Белгия и Люксембург`, `България`, `Великобритания и Северна Ирл...` |
| `country_en` | string | `nominal` | `structural_key` | — | — | Country or territory name in English | — | 0 | `Belgium and Luxembourg`, `Bulgaria`, `United Kingdom` |
| `currency_millions` | string | `nominal` | `structural_key` | Видъ на монетата | Espèce de la monnaie | Currency unit (values expressed in millions) | — | 0 | `Francs`, `Leva`, `GBP` |
| `imports_1934` | integer | `scale` | `printed_primary` | Вносъ -> 1934 -> въ милиони | Importations -> 1934 -> en millions | Imports in 1934, in millions of currency units | — | 0 | `13703`, `2247`, `680` |
| `imports_1935` | integer | `scale` | `printed_primary` | Вносъ -> 1935 -> въ милиони | Importations -> 1935 -> en millions | Imports in 1935, in millions of currency units | — | 0 | `17112`, `3009`, `701` |
| `imports_1936` | integer | `scale` | `printed_primary` | Вносъ -> 1936 -> въ милиони | Importations -> 1936 -> en millions | Imports in 1936, in millions of currency units | — | 1 | `21299`, `3181`, `787` |
| `imports_1937` | integer | `scale` | `printed_primary` | Вносъ -> 1937 -> въ милиони | Importations -> 1937 -> en millions | Imports in 1937, in millions of currency units | — | 1 | `27487`, `4986`, `953` |
| `imports_1938` | integer | `scale` | `printed_primary` | Вносъ -> 1938 -> въ милиони | Importations -> 1938 -> en millions | Imports in 1938, in millions of currency units | — | 2 | `22694`, `4934`, `859` |
| `imports_1939` | integer | `scale` | `printed_primary` | Вносъ -> 1939 -> въ милиони | Importations -> 1939 -> en millions | Imports in 1939, in millions of currency units | — | 10 | `19428`, `5197`, `840` |
| `imports_1940` | integer | `scale` | `printed_primary` | Вносъ -> 1940 -> въ милиони | Importations -> 1940 -> en millions | Imports in 1940, in millions of currency units | — | 15 | `7028`, `1074`, `47` |
| `exports_1934` | integer | `scale` | `printed_primary` | Износъ -> 1934 -> въ милиони | Exportations -> 1934 -> en millions | Exports in 1934, in millions of currency units | — | 0 | `13540`, `2535`, `396` |
| `exports_1935` | integer | `scale` | `printed_primary` | Износъ -> 1935 -> въ милиони | Exportations -> 1935 -> en millions | Exports in 1935, in millions of currency units | — | 0 | `15786`, `3253`, `426` |
| `exports_1936` | integer | `scale` | `printed_primary` | Износъ -> 1936 -> въ милиони | Exportations -> 1936 -> en millions | Exports in 1936, in millions of currency units | — | 1 | `19525`, `3910`, `441` |
| `exports_1937` | integer | `scale` | `printed_primary` | Износъ -> 1937 -> въ милиони | Exportations -> 1937 -> en millions | Exports in 1937, in millions of currency units | — | 1 | `25206`, `5019`, `521` |
| `exports_1938` | integer | `scale` | `printed_primary` | Износъ -> 1938 -> въ милиони | Exportations -> 1938 -> en millions | Exports in 1938, in millions of currency units | — | 2 | `21493`, `5578`, `471` |
| `exports_1939` | integer | `scale` | `printed_primary` | Износъ -> 1939 -> въ милиони | Exportations -> 1939 -> en millions | Exports in 1939, in millions of currency units | — | 12 | `21576`, `6065`, `439` |
| `exports_1940` | integer | `scale` | `printed_primary` | Износъ -> 1940 -> въ милиони | Exportations -> 1940 -> en millions | Exports in 1940, in millions of currency units | — | 16 | `7019`, `413`, `33` |
| `data_tier` | string | `nominal` | `structural_key` | — | — | Source provenance and compilation tier label | — | 0 | `secondary_compiled (League o...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | 0 | `SG_1941_p861_pdf881` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | 38 | `Original 1941 print quirk: c...`, `Original 1941 print quirk: S...` |

### 82. `datasets/04_international/intl_06_public_debt_39_countries_1938_1940.csv` (`39` rows × `15` columns)
- **Standalone Codebook:** [`intl_06_public_debt_39_countries_1938_1940_codebook.md`](codebooks/04_international/intl_06_public_debt_39_countries_1938_1940_codebook.md) | **BG Title:** 32. Вѫтрешни и външни дългове (въ милиони на съответната монетна единица) | **FR Title:** 32. Dettes intérieures et extérieures (en millions de l'unité monétaire correspondante)

| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |
|---|---|---|---|---|---|---|---|---:|---|
| `region` | string | `nominal` | `structural_key` | — | — | Geographic macro-region name in English | — | 0 | `Europe`, `Americas`, `Asia` |
| `country_code_iso3` | string | `nominal` | `structural_key` | — | — | ISO 3166-1 alpha-3 or sub-national country code | — | 0 | `BEL`, `BGR`, `GBR` |
| `country_bg` | string | `nominal` | `structural_key` | Държави | Pays | Country name in Bulgarian | — | 0 | `Белгия`, `България`, `Великобритания` |
| `country_en` | string | `nominal` | `structural_key` | — | — | Country or territory name in English | — | 0 | `Belgium`, `Bulgaria`, `United Kingdom` |
| `currency_millions` | string | `nominal` | `structural_key` | Монетна единица | Unité monétaire | Monetary unit (values in millions) | "(въ милиони на съответната монетна единица — en millions de l'unité monétaire correspondante)" (SG 1941 p.871) | 0 | `Franc`, `Lev`, `GBP` |
| `reference_date` | string | `nominal` | `structural_key` | Положение на | Situation au | Reference date (situation as of) | — | 0 | `1939-12-31`, `1940-03-31`, `1940-06-30` |
| `internal_consolidated_mln` | integer | `scale` | `printed_primary` | Вѫтрешни дългове -> консолидирани | Dettes intérieures -> consolidées | Internal debt, consolidated, in millions of monetary unit | — | 1 | `35888`, `5943`, `6410` |
| `internal_floating_mln` | integer | `scale` | `printed_primary` | Вѫтрешни дългове -> лѣтящи | Dettes intérieures -> flottantes | Internal debt, floating, in millions of monetary unit | — | 3 | `4430`, `4230`, `1489` |
| `internal_total_mln` | integer | `scale` | `printed_primary` | Вѫтрешни дългове -> всичко | Dettes intérieures -> total | Internal debt, total, in millions of monetary unit | — | 2 | `40318`, `10173`, `7899` |
| `external_total_mln` | integer | `scale` | `printed_primary` | Външни дългове | Dettes extérieures | External debt, total, in millions of monetary unit | — | 3 | `19000`, `12691`, `1032` |
| `debt_total_mln` | integer | `scale` | `printed_primary` | Общо | Dette total | Total public debt, in millions of monetary unit | — | 5 | `59318`, `22864`, `8931` |
| `fiscal_year` | string | `nominal` | `structural_key` | Финансова година | Année financière | Financial (fiscal) year | — | 2 | `1940`, `1940/41`, `1939/40` |
| `data_tier` | string | `nominal` | `structural_key` | — | — | Source provenance and compilation tier label | — | 0 | `secondary_compiled (League o...` |
| `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | 0 | `SG_1941_p871_pdf891` |
| `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | 37 | `Corrected per official SG 19...`, `Original prints '31.IV.1940'...` |
