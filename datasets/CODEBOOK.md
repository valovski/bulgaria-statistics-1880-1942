# Unified DDI-Codebook 2.5 Reference (`CODEBOOK.md`, v8.0.0-alpha.2)

> **ALPHA PRE-RELEASE NOTICE (AI-ASSISTED / UNAUDITED):** Per-table variable descriptions and notes in this codebook were drafted with AI assistance (December 2026). All 82 numerical tables passed `verify_all.py` (`3,400` checks, `0` errors) and `audit_integrity.py` (`4,643` checks, `0` errors), and all `81/81` source CSVs underwent an exhaustive front/back preface and cell-level footnote audit (documented in `METHODOLOGY_EN.md` and `METHODOLOGY_BG.md`). However, the curator's independent stratified blind visual audit (`n = 300`, `seed = 2026`, Clopper–Pearson 95% CI) and manual line-by-line prose rewrite have **not yet been completed** ahead of the frozen `v8.0.0` release.

This codebook documents the global data standards, missing-value semantics, analytical/geographic flags, all **245 Master Panel variables** (auto-synced with SPSS `.sav` DDI labels; variable-level source pages, formulas, and missing-year maps in [`master_panel_provenance.csv`](master_panel_provenance.csv) and [`PROVENANCE_AND_EXCLUSIONS.md`](PROVENANCE_AND_EXCLUSIONS.md)), the exact schema index of all **82 primary CSV tables**, and all **13 documented original primary-source print quirks**.

*(Complete machine-readable column types, byte sizes, and SHA-256 hashes of all 82 CSVs are stored in `datapackage.json`. For software guides see `exports/spss/README_SPSS.md`, `exports/gapminder/README_GAPMINDER.md` + `GAPMINDER_INDICATOR_DESCRIPTIONS.xlsx`, and `exports/excel/README_EXCEL_R_PYTHON.md`.)*

---

## Variable Provenance Taxonomy (`Origin` Column)

Every variable documented below carries an explicit `Origin` classification so zero derivations or curator-constructed helper keys are ever implicit:

| `Origin` Tag | Definition | Verification Method |
| :--- | :--- | :--- |
| `printed_primary` | Raw count, amount, wage, yield, or primary measure transcribed verbatim from the printed NSI scan (printed dash `—` → `0`). | Stratified blind visual audit (`sample_blind_audit.py`) + `verify_all.py` |
| `printed_agg_rate` | Printed NSI total, subtotal, difference, average, percentage, or vital rate copied verbatim from the source scan. | 100% deterministic arithmetic checks in `verify_all.py` (Tier 2 visual fallback only for rate-only tables) |
| `curator_derived` | Deterministic analytical variable computed by the curator from primary columns (e.g., `*_calc`, `trade_balance_*`, `enp_*`); never overwrites a printed NSI value. | Formula documented explicitly + verified in `verify_all.py` |
| `structural_key` | Curator-constructed or source-identifying key, flag, date/period plotting key (e.g., exact midpoint `period_midyear = (start + end) / 2`, `year_end`, `lower_leva`/`upper_leva`), or metadata citation. | Enforced by `audit_integrity.py` & documented with explicit rules |

## 1. Global Standards & Missingness Semantics
- **Encoding & Syntax:** Primary CSVs use UTF-8 with BOM (`utf-8-sig`), RFC 4180 CSV, lowercase ASCII `snake_case` variable names. *(Gapminder CSVs use plain UTF-8 without BOM and human-readable headers for strict Vizabi/Gapminder Tools Offline compatibility.)*
- **Latest-Vintage Principle:** Values reflect the latest revised Yearbook publication (`1942_Г34` primary backbone; `1936_Г28`, `1935_Г27`, `1934_Г26` [pre-May 1934 civil society organizations], and `1931_Г23` for pre-1934 Okruzi, 1887–1926 ethnicity/religion, 1922–1930 strikes, 1930 army staffing, and 1927–28 household budgets; `1941_Г33` for the International Review missing from the scanned 1942 PDF).
- **Missing-Value & Zero Standardization Rule (ISO / DDI — Strict Print-Symbol Mapping):**
  - Original NSI print **`—` (em-dash)** = **True zero** (nil / zero occurrences, e.g., `0` anthracite output in 1896, `0` strikes in 1924, `0` Catholic suicides in Sofia in 1941) → encoded as **numeric `0`** across CSV, Excel (`.xlsx`), SPSS (`.sav`), R, and Python.
  - Original NSI print **`.` (dot), `...`, or blank cell** = **Missing / not reported / not collected / structurally inapplicable** (e.g., wartime gaps `1913–1918`, South Dobrudzha cities under Romanian rule `1920–1926`, unquoted exchange rates, pre-1941 Ruse Oblast rows) → encoded as **empty string `""`** in CSV, **true blank cell (`None`)** in Excel (`.xlsx`), **SPSS System-Missing (`SYSMIS`, displayed as `.`)** in `.sav` (keeping the row intact), and **`NA` / `NaN`** in R/Python. **Never impute `0` for missing cells (`NA`/`SYSMIS`).**
- **Licensing & Third-Party Source Attribution:** The curator's **CC BY 4.0** license applies exclusively to the curated CSV datasets, schemas, code, and documentation in this repository. Original scanned publications remain official public-domain state statistical documents of the National Statistical Institute of Bulgaria (`https://statlib.nsi.bg/bg`; Bulgarian Copyright Act Art. 4). Starting in `v8.0.0`, no raw NSI page-scan images are redistributed in `datasets/audit/`.

---

## 2. Standard Analytical & Geographic Flags (Exact Column Names)
| Variable | Values / Format | Meaning |
| :--- | :--- | :--- |
| `territory_code` | `1`–`6` (int) | Identifies the 6 official historical territorial regimes in `demography_01_population_1881_1942.csv` & Master Panel: `1` = `1881–1885` (`97,985.1 km²`), `2` = `1886–1913` (`96,345.5 km²`), `3` = `1914–1915` (`111,836.9 km²`), `4` = `1916–1919` (`114,424.5 km²`), `5` = `1920–1940` (`103,146.2 km²`), `6` = `1941–1942` incl. Southern Dobrudzha (`110,842.0 km²`, excl. WWII newly administered territories). |
| `flag_calendar_1916` | `0` / `1` | `1` in `1916` (Gregorian calendar reform year, 352 calendar days). |
| `flag_war_period` | `0` / `1` | `1` in Balkan Wars / WWI / WWII war years. |
| `flag_currency_regime` | `1`–`3` (int) | Matches exact coding in `economy_01_wages_1895_1941.csv`, Master Panel & SPSS value labels: `1` = Gold Lev (`1895–1915`), `2` = WWI/post-WWI inflation (`1916–1923`), `3` = De facto / legal stabilized Lev (`1924–1941`; note WWII price inflation begins in `1940–1941`). |
| `flag_includes_wwii_territories` | `0` / `1` | `1` when data include WWII newly administered territories (`Битоля`, `Скопие`, `Бѣломорие` — `1941` chitalishta, cinemas, posts/telephones, prisons, and `1941/42` theaters). Do not divide `flag=1` counts by `1941` demographic population (`110,842 km²`, `flag=0`). |
| `flag_preliminary` | `0` / `1` | `1` when marked `* Предварителни данни` (e.g., Sofia Univ. `1941/42`, Cooperatives `1941`). |
| `admin_system` | `okrug_1909_1933` / `oblast_1934_1940` / `oblast_1934_1941` / `oblast_1941_1942` / `national_total_pre_1941` | Mandatory geographic regime key on all `03_regions/` tables. Use `region_crosswalk_okruzi_to_oblasti.csv` for longitudinal harmonization across May 1934. |
| `data_tier` | `secondary_compiled (League of Nations via GSB 1941)` | Explicitly tags all secondary League of Nations international benchmark tables in `04_international/` (separating them from primary Bulgarian GSB statistics in Layers 01–03). |

---

## 3. Documented Original Primary-Source Print Quirks (Preserved Faithfully)
Following the international **Diplomatic Transcription Standard (ICPSR / IPUMS / Clio Infra)**, authentic printer typos in the original GSB Yearbooks are **never silently altered**; they are preserved exactly as printed and documented below:

| # | Dataset | Source Page | Printed Value vs. Mathematical Identity | Notes |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `households_01_size_by_class_1934.csv` | `1942_Г34`, p. 33 | `transport/worker hh_size=8` printed **`336`** vs. `386` (sum `1,284,943` vs. `1,284,993`) | Confirmed at 350 DPI. |
| 2 | `households_03_budgets_by_class_1927_1928.csv` | `1931_Г23`, p. 346 | Civil servants `60–72k` `inc_main_occ_head` printed **`33,875`** vs. `38,875` (`+5,000`) | Triangulated against cols `b)` & `c)`. |
| 3 | `households_03_budgets_by_class_1927_1928.csv` | `1931_Г23`, p. 346 | Civil servants `60–72k` `exp_food` printed **`24,933`** vs. `24,983` (`+50`) | Triangulated against cols `b)` & `c)`. |
| 4 | `health_01_public_health_1936_1941.csv` | `1942_Г34`, p. 150 | `1939` feldshers `355+157+668 = 1,180` vs. printed total **`1,190`** (`+10`) | Confirmed at 360 DPI. |
| 5 | `culture_01_periodicals_press_1938_1941.csv` | `1942_Г34`, p. 767 | Table 4 `1939` sums to **`392` magazines / `905` total** vs. `393 / 906` in Tables 1–3 | 1 magazine without region assignment. |
| 6 | `culture_03_theaters_1937_1942.csv` | `1942_Г34`, p. 769 | `1941/42` theater rows sum to **`24`** vs. printed ensemble **`22`** | All 16 other numeric columns sum identically. |
| 7 | `culture_02_cinemas_by_region_1939_1941.csv` | `1942_Г34`, p. 770 | `1939` silent (`29`) + sound (`10,480`) = `10,509` vs. printed **`10,524`** | 15 unclassified films. |
| 8 | `intl_01_vital_stats_41_countries_1935_1939.csv` | `1941_Г33`, p. 833 | British India `1937`: `births − deaths = 3,275,882` vs. printed **`3,276,082`** (`+200`) | Also minor original print quirks in Portugal `1938`, NZ `1939`, N. Ireland `1900–02`, Austria (misprinted `"1933–33"` for `1930–33`), Sofia Okrug `1909–12` (`26.9` vs. `20.9`), and `1910` trade total (`305,409` vs. `306,409`). |

---

## 4. Complete Master Panel Variable Dictionary (`bulgaria_master_panel_1881_1942.csv`, 62 × 245)
Auto-verified 1:1 against the native SPSS `.sav` DDI labels:

| # | Variable Name | DDI Description / Label | Non-Missing Years |
| :-: | :--- | :--- | :--- |
| 1 | `year` | Calendar year (1881-1942) | 1881–1942 (n=62) |
| 2 | `is_census_start` | Start-of-year population from regular census (1=Yes, 0=Estimated) | 1881–1942 (n=62) |
| 3 | `area_km2` | State territory area (sq. km) | 1881–1942 (n=62) |
| 4 | `pop_start_male` | Male population at start of year | 1881–1942 (n=62) |
| 5 | `pop_start_female` | Female population at start of year | 1881–1942 (n=62) |
| 6 | `pop_start_total` | Total population at start of year | 1881–1942 (n=62) |
| 7 | `pop_mid_male` | Male population at mid-year | 1881–1941 (n=61) |
| 8 | `pop_mid_female` | Female population at mid-year | 1881–1941 (n=61) |
| 9 | `pop_mid_total` | Total population at mid-year | 1881–1941 (n=61) |
| 10 | `density_start_per_km2` | Population density at start of year (per sq. km) | 1881–1942 (n=62) |
| 11 | `territory_regime` | State territorial boundary regime (1881-1942) | 1881–1942 (n=62) |
| 12 | `territory_code` | Territorial regime code (1-6) | 1881–1942 (n=62) |
| 13 | `flag_calendar_1916` | Calendar reform year 1916 (13 fewer days) | 1881–1942 (n=62) |
| 14 | `flag_war_period` | War period indicator (1=War year, 0=Peace) | 1881–1942 (n=62) |
| 15 | `pop_mid_vital_scope` | Mid-year population in vital-registration territory | 1890–1941 (n=45) |
| 16 | `marriages` | Number of marriages (national) | 1890–1941 (n=45) |
| 17 | `live_births_male` | Live births - male | 1890–1941 (n=45) |
| 18 | `live_births_female` | Live births - female | 1890–1941 (n=45) |
| 19 | `live_births_total` | Live births - total | 1890–1941 (n=45) |
| 20 | `stillbirths_male` | Stillbirths - male | 1890–1941 (n=45) |
| 21 | `stillbirths_female` | Stillbirths - female | 1890–1941 (n=45) |
| 22 | `stillbirths_total` | Stillbirths - total | 1890–1941 (n=45) |
| 23 | `deaths_male` | Deaths - male | 1890–1941 (n=45) |
| 24 | `deaths_female` | Deaths - female | 1890–1941 (n=45) |
| 25 | `deaths_total` | Deaths - total | 1890–1941 (n=45) |
| 26 | `nat_increase_male` | Natural increase - male | 1890–1941 (n=45) |
| 27 | `nat_increase_female` | Natural increase - female | 1890–1941 (n=45) |
| 28 | `nat_increase_total` | Natural increase - total | 1890–1941 (n=45) |
| 29 | `marriage_rate_per1000` | Crude marriage rate (per 1,000 inhabitants) | 1890–1941 (n=45) |
| 30 | `birth_rate_per1000` | Crude birth rate (live births per 1,000 inhabitants) | 1890–1941 (n=45) |
| 31 | `death_rate_per1000` | Crude death rate (per 1,000 inhabitants) | 1890–1941 (n=45) |
| 32 | `nat_increase_rate_per1000` | Natural increase rate (per 1,000 inhabitants) | 1890–1941 (n=45) |
| 33 | `sex_ratio_live_m_per1000f` | Sex ratio at birth (boys per 1,000 girls, live births) | 1890–1941 (n=45) |
| 34 | `sex_ratio_still_m_per1000f` | Sex ratio among stillbirths (boys per 1,000 girls) | 1890–1941 (n=45) |
| 35 | `sex_ratio_deaths_m_per1000f` | Sex ratio among deaths (men per 1,000 women) | 1890–1941 (n=45) |
| 36 | `stillbirth_rate_male_per1000` | Stillbirth rate - male (per 1,000 total male births) | 1890–1941 (n=45) |
| 37 | `stillbirth_rate_female_per1000` | Stillbirth rate - female (per 1,000 total female births) | 1890–1941 (n=45) |
| 38 | `stillbirth_rate_total_per1000` | Stillbirth rate - total (per 1,000 total births) | 1890–1941 (n=45) |
| 39 | `flag_war_registration_scope` | Wartime vital registration territory differs from total state area (1913-1919) | 1890–1941 (n=45) |
| 40 | `urban_pop_mid` | Urban mid-year population | 1913–1941 (n=29) |
| 41 | `urban_birth_rate_per1000` | Urban crude birth rate (per 1,000) | 1913–1941 (n=29) |
| 42 | `urban_death_rate_per1000` | Urban crude death rate (per 1,000) | 1913–1941 (n=29) |
| 43 | `urban_nat_increase_rate_per1000` | Urban natural increase rate (per 1,000) | 1913–1941 (n=29) |
| 44 | `rural_pop_mid` | Rural mid-year population | 1913–1941 (n=29) |
| 45 | `rural_birth_rate_per1000` | Rural crude birth rate (per 1,000) | 1913–1941 (n=29) |
| 46 | `rural_death_rate_per1000` | Rural crude death rate (per 1,000) | 1913–1941 (n=29) |
| 47 | `rural_nat_increase_rate_per1000` | Rural natural increase rate (per 1,000) | 1913–1941 (n=29) |
| 48 | `legit_rate_under1y_per1000` | Infant mortality rate - legitimate children (per 1,000 live births) | 1912–1941 (n=20) |
| 49 | `illegit_rate_under1y_per1000` | Infant mortality rate - illegitimate children (per 1,000 live births) | 1912–1941 (n=20) |
| 50 | `total_infant_deaths_under1y` | Total infant deaths under age 1 (legitimate + illegitimate) | 1912–1941 (n=20) |
| 51 | `total_infant_mortality_per1000` | Combined infant mortality rate under age 1 (per 1,000 live births, derived) | 1912–1941 (n=20) |
| 52 | `illegit_birth_share_pct` | Illegitimate live births share (% of total live births, derived) | 1912–1941 (n=20) |
| 53 | `urban_infant_mortality_per1000` | Urban combined infant mortality rate under age 1 (per 1,000 live births, derived) | 1912–1941 (n=20) |
| 54 | `rural_infant_mortality_per1000` | Rural combined infant mortality rate under age 1 (per 1,000 live births, derived) | 1912–1941 (n=20) |
| 55 | `suicides_male` | Completed suicides - male | 1900–1941 (n=33) |
| 56 | `suicides_female` | Completed suicides - female | 1900–1941 (n=33) |
| 57 | `suicides_total` | Completed suicides - total | 1900–1941 (n=36) |
| 58 | `attempts_male` | Suicide attempts - male | 1900–1941 (n=33) |
| 59 | `attempts_female` | Suicide attempts - female | 1900–1941 (n=33) |
| 60 | `attempts_total` | Suicide attempts - total | 1900–1941 (n=36) |
| 61 | `suic_and_att_male` | Suicides and attempts combined - male | 1900–1941 (n=33) |
| 62 | `suic_and_att_female` | Suicides and attempts combined - female | 1900–1941 (n=33) |
| 63 | `suic_and_att_total` | Suicides and attempts combined - total | 1900–1941 (n=36) |
| 64 | `suic_att_rate_male_per1M` | Suicides & attempts per 1,000,000 males | 1900–1941 (n=33) |
| 65 | `suic_att_rate_female_per1M` | Suicides & attempts per 1,000,000 females | 1900–1941 (n=33) |
| 66 | `suic_att_rate_total_per1M` | Suicides & attempts per 1,000,000 inhabitants | 1900–1941 (n=35) |
| 67 | `flag_attempts_reporting_shift_1926` | Expanded registration of non-fatal suicide attempts (1926+) | 1900–1941 (n=36) |
| 68 | `urban_pop_share_pct` | Urban population share (% of mid-year population) | 1913–1941 (n=29) |
| 69 | `completed_suicide_rate_per1M` | Completed suicides per 1,000,000 inhabitants (derived) | 1900–1941 (n=36) |
| 70 | `wage_worker_leva` | Daily nominal wage - ordinary laborer (leva) | 1895–1941 (n=47) |
| 71 | `wage_mason_leva` | Daily nominal wage - mason (leva) | 1895–1941 (n=47) |
| 72 | `wage_worker_idx1929_calc` | Nominal wage index - laborer (1929=100, recalculated without 1933 print typo) | 1895–1941 (n=47) |
| 73 | `wage_mason_idx1929_printed` | Nominal wage index - mason (1929=100) | 1895–1941 (n=47) |
| 74 | `skill_premium_mason_to_worker` | Labor skill premium ratio (mason wage / laborer wage) | 1895–1941 (n=47) |
| 75 | `flag_currency_regime` | Currency regime (1=Gold lev <=1915, 2=War/postwar inflation 1916-1923, 3=Stabilized lev 1924+) | 1895–1941 (n=47) |
| 76 | `col_food_1929` | Cost of living index - food (1929=100) | 1929–1941 (n=13) |
| 77 | `col_total_1908_12` | Cost of living index - total (1908-1912=100) | 1929–1941 (n=13) |
| 78 | `col_total_1914` | Cost of living index - total (1914=100) | 1929–1941 (n=13) |
| 79 | `col_total_1929` | Cost of living index - total (1929=100) | 1929–1941 (n=13) |
| 80 | `real_wage_worker_idx1929` | Real daily wage index - ordinary laborer (1929=100, derived) | 1929–1941 (n=13) |
| 81 | `real_wage_mason_idx1929` | Real daily wage index - mason (1929=100, derived) | 1929–1941 (n=13) |
| 82 | `wheat_primary_kgha` | Wheat yield per hectare (kg/ha; winter wheat 1903-1936, combined otherwise) | 1897–1940 (n=41) |
| 83 | `maize_kgha` | Maize yield per hectare (kg/ha) | 1897–1940 (n=41) |
| 84 | `oats_kgha` | Oats yield per hectare (kg/ha) | 1897–1940 (n=41) |
| 85 | `tobacco_kgha` | Tobacco yield per hectare (kg/ha) | 1897–1940 (n=41) |
| 86 | `sugar_beet_kgha` | Sugar beet yield per hectare (kg/ha) | 1898–1940 (n=40) |
| 87 | `sunflower_kgha` | Sunflower yield per hectare (kg/ha) | 1920–1940 (n=21) |
| 88 | `salt_kg_pc` | Salt consumption per capita (kg/person, derived) | 1911–1940 (n=25) |
| 89 | `tobacco_kg_pc` | Manufactured tobacco consumption per capita (kg/person, derived) | 1911–1940 (n=25) |
| 90 | `sugar_kg_pc` | Sugar consumption per capita (kg/person, derived) | 1911–1940 (n=25) |
| 91 | `wine_L_pc` | Wine available for consumption per capita (litres/person, derived) | 1911–1940 (n=25) |
| 92 | `rakia_L_pc` | Rakia (33 deg) consumption per capita (litres/person, derived) | 1911–1940 (n=25) |
| 93 | `beer_L_pc` | Beer consumption per capita (litres/person, derived) | 1911–1940 (n=25) |
| 94 | `wheat_rye_kg_pc` | Wheat, rye & maslin remaining for consumption/seed per capita (kg/person) | 1911–1940 (n=25) |
| 95 | `maize_kg_pc` | Maize remaining for consumption/seed per capita (kg/person) | 1911–1940 (n=25) |
| 96 | `crime_office_conv` | Convicted crimes committed in official duty (by conviction year) | 1921–1941 (n=21) |
| 97 | `crime_persons_conv` | Convicted crimes against persons (by conviction year) | 1921–1941 (n=21) |
| 98 | `crime_property_conv` | Convicted crimes against property (by conviction year) | 1921–1941 (n=21) |
| 99 | `crime_state_conv` | Convicted crimes against State, public order & religion (by conviction year) | 1921–1941 (n=21) |
| 100 | `crime_total_conv` | Total convicted crimes (by conviction year) | 1921–1941 (n=21) |
| 101 | `crime_office_conv_per100k` | Official-duty crimes per 100,000 inhabitants (by conviction year) | 1921–1941 (n=21) |
| 102 | `crime_persons_conv_per100k` | Crimes against persons per 100,000 inhabitants (by conviction year) | 1921–1941 (n=21) |
| 103 | `crime_property_conv_per100k` | Crimes against property per 100,000 inhabitants (by conviction year) | 1921–1941 (n=21) |
| 104 | `crime_state_conv_per100k` | Crimes against State per 100,000 inhabitants (by conviction year) | 1921–1941 (n=21) |
| 105 | `crime_total_conv_per100k` | Total convicted crimes per 100,000 inhabitants (by conviction year) | 1921–1941 (n=21) |
| 106 | `crime_total_perp` | Total crimes with final convictions (by perpetration year; right-censored 1939-1941) | 1921–1941 (n=21) |
| 107 | `crime_total_perp_per100k` | Total crimes per 100,000 inhabitants (by perpetration year) | 1921–1941 (n=21) |
| 108 | `flag_right_censored_perp` | Crime perpetration series right-censored due to court lag (1=1939-1941) | 1921–1941 (n=21) |
| 109 | `flag_post_1934_special_laws` | Post-May 1934 regime / expanded special laws period (1=1934+) | 1921–1941 (n=21) |
| 110 | `edu_schools_total` | Total educational institutions (all levels) | 1912–1942 (n=23) |
| 111 | `edu_students_total` | Total enrolled students (all levels) | 1912–1942 (n=23) |
| 112 | `edu_teachers_total` | Total regular teachers (all levels) | 1912–1942 (n=23) |
| 113 | `edu_university_students` | University students (higher education) | 1912–1942 (n=23) |
| 114 | `edu_students_per_teacher` | Student-to-teacher ratio (all levels, derived) | 1912–1942 (n=23) |
| 115 | `election_turnout_total_pct` | Parliamentary election voter turnout - total (%) | 1903–1940 (n=12) |
| 116 | `election_turnout_urban_pct` | Parliamentary election voter turnout - urban (%) | 1903–1940 (n=12) |
| 117 | `election_turnout_rural_pct` | Parliamentary election voter turnout - rural (%) | 1903–1940 (n=12) |
| 118 | `election_electors_total` | Registered parliamentary electors - total | 1903–1940 (n=12) |
| 119 | `divorces_urban` | Orthodox divorces - urban (count) | 1926–1941 (n=16) |
| 120 | `divorces_rural` | Orthodox divorces - rural (count) | 1926–1941 (n=16) |
| 121 | `divorces_total` | Orthodox divorces - total (count) | 1926–1941 (n=16) |
| 122 | `divorces_urban_per1000mar` | Orthodox divorces per 1,000 new marriages - urban | 1926–1941 (n=16) |
| 123 | `divorces_rural_per1000mar` | Orthodox divorces per 1,000 new marriages - rural | 1926–1941 (n=16) |
| 124 | `divorces_total_per1000mar` | Orthodox divorces per 1,000 new marriages - total | 1926–1941 (n=16) |
| 125 | `labor_strikes_n` | Declared labor strikes (1922-1936; 0 after 1936 ban) | 1922–1936 (n=15) |
| 126 | `labor_strike_estab_n` | Establishments affected by strikes | 1922–1936 (n=15) |
| 127 | `labor_strike_days_cal` | Total calendar strike days | 1922–1936 (n=15) |
| 128 | `labor_strikers_n` | Total participating strikers | 1922–1936 (n=15) |
| 129 | `labor_strikes_full_succ` | Strikes ending in full success | 1922–1936 (n=15) |
| 130 | `labor_strikes_part_succ` | Strikes ending in partial success | 1922–1936 (n=15) |
| 131 | `labor_strikes_failure` | Strikes ending in failure | 1922–1936 (n=15) |
| 132 | `mig_emigrants_m` | External emigrants: Male (1937-1941) | 1937–1941 (n=5) |
| 133 | `mig_emigrants_f` | External emigrants: Female (1937-1941) | 1937–1941 (n=5) |
| 134 | `mig_emigrants_total` | External emigrants: Total (1937-1941) | 1937–1941 (n=5) |
| 135 | `mig_immigrants_m` | External immigrants: Male (1937-1941) | 1937–1941 (n=5) |
| 136 | `mig_immigrants_f` | External immigrants: Female (1937-1941) | 1937–1941 (n=5) |
| 137 | `mig_immigrants_total` | External immigrants: Total (1937-1941) | 1937–1941 (n=5) |
| 138 | `mig_net_balance` | Net external migration (immigrants minus emigrants) | 1937–1941 (n=5) |
| 139 | `uni_sofia_enr_m` | Sofia University enrolled students: Male | 1932–1942 (n=11) |
| 140 | `uni_sofia_enr_f` | Sofia University enrolled students: Female | 1932–1942 (n=11) |
| 141 | `uni_sofia_enr_total` | Sofia University enrolled students: Total | 1932–1942 (n=11) |
| 142 | `uni_sofia_grad_m` | Sofia University graduated students: Male | 1932–1942 (n=11) |
| 143 | `uni_sofia_grad_f` | Sofia University graduated students: Female | 1932–1942 (n=11) |
| 144 | `uni_sofia_grad_total` | Sofia University graduated students: Total | 1932–1942 (n=11) |
| 145 | `uni_sofia_female_pct` | Sofia University female share of enrolled (%) | 1932–1942 (n=11) |
| 146 | `cult_newspapers_n` | Published newspapers (1938-1941) | 1938–1941 (n=4) |
| 147 | `cult_magazines_n` | Published magazines/revues (1938-1941) | 1938–1941 (n=4) |
| 148 | `cult_periodicals_total` | Total periodicals published (1938-1941) | 1938–1941 (n=4) |
| 149 | `cult_books_bg_orig` | Books published: Bulgarian original (1939-1941) | 1939–1941 (n=3) |
| 150 | `cult_books_bg_trans` | Books published: Translated into Bulgarian (1939-1941) | 1939–1941 (n=3) |
| 151 | `cult_books_foreign` | Books published: Foreign languages (1939-1941) | 1939–1941 (n=3) |
| 152 | `cult_books_total` | Total books published (1939-1941) | 1939–1941 (n=3) |
| 153 | `cult_books_sociology` | Books published in Sociology (1939-1941) | 1939–1941 (n=3) |
| 154 | `cult_theater_attendance` | Total theater attendance (1941/42 incl. WWII territories) | 1938–1942 (n=5) |
| 155 | `cult_theater_perfs` | Total theater performances (1941/42 incl. WWII territories) | 1938–1942 (n=5) |
| 156 | `cult_theater_rev_1000lv` | Total theater revenue (1000 nominal leva) | 1938–1942 (n=5) |
| 157 | `cult_cinemas_n` | Operating cinemas (1941 incl. WWII territories) | 1939–1941 (n=3) |
| 158 | `cult_cinema_films_n` | Films screened in cinemas (1941 incl. WWII territories) | 1939–1941 (n=3) |
| 159 | `census_urban_pct` | Urban population share at census (%) | 1887–1934 (n=8) |
| 160 | `census_literacy_pct_total` | Literacy rate — all ages, both sexes (%) | 1910–1934 (n=4) |
| 161 | `census_literacy_pct_female` | Literacy rate — all ages, female (%) | 1910–1934 (n=4) |
| 162 | `census_orthodox_pct` | Greek-Orthodox population share (%) | 1887–1926 (n=7) |
| 163 | `census_bulgarian_pct` | Bulgarian nationality share (%) | 1910–1926 (n=3) |
| 164 | `health_doctors_n` | Registered physicians (total) | 1936–1941 (n=6) |
| 165 | `health_dentists_n` | Registered dentists (total) | 1936–1941 (n=6) |
| 166 | `health_feldshers_n` | Registered feldshers / paramedics (total) | 1936–1941 (n=6) |
| 167 | `health_midwives_n` | Registered midwives (total) | 1936–1941 (n=6) |
| 168 | `health_tb_beds_n` | Tuberculosis sanatoria & hospital beds | 1936–1940 (n=5) |
| 169 | `health_contag_cases` | Cases of 8 acute contagious diseases | 1936–1941 (n=6) |
| 170 | `health_contag_deaths` | Deaths from 8 acute contagious diseases | 1936–1941 (n=6) |
| 171 | `infra_rail_km` | Standard-gauge railway network (km) | 1888–1940 (n=17) |
| 172 | `infra_post_stations` | Postal stations (1941 incl. WWII territories) | 1911–1941 (n=12) |
| 173 | `infra_letters_1000` | Domestic letters sent (thousands) | 1911–1941 (n=12) |
| 174 | `infra_tel_subscribers` | Telephone subscribers (1941 incl. WWII territories) | 1929–1941 (n=13) |
| 175 | `infra_telegrams_1000` | Domestic telegrams sent (thousands) | 1911–1941 (n=12) |
| 176 | `infra_radio_rev_1000lv` | State radio broadcasting revenue (1000 nominal leva) | 1936–1941 (n=6) |
| 177 | `infra_radio_subs_n` | Registered radio subscribers (end of 1941) | 1941 (n=1) |
| 178 | `trade_imports_1000lv` | Total imports (1000 nominal leva) | 1891–1941 (n=51) |
| 179 | `trade_exports_1000lv` | Total exports (1000 nominal leva) | 1891–1941 (n=51) |
| 180 | `trade_imports_1000chf` | Total imports (1000 Swiss francs — inflation-free) | 1891–1941 (n=51) |
| 181 | `trade_exports_1000chf` | Total exports (1000 Swiss francs — inflation-free) | 1891–1941 (n=51) |
| 182 | `trade_balance_1000lv` | Trade balance (exports minus imports, 1000 leva) | 1891–1941 (n=51) |
| 183 | `trade_exp_per_100_imp` | Exports per 100 leva of imports (%) | 1891–1941 (n=51) |
| 184 | `trade_germany_imp_pct` | Germany (incl. Austria) share of Bulgarian imports (%) | 1937–1941 (n=5) |
| 185 | `trade_germany_exp_pct` | Germany (incl. Austria) share of Bulgarian exports (%) | 1937–1941 (n=5) |
| 186 | `budget_exp_total_1000lv` | Grand total state expenditures paid (1000 nominal leva) | 1914–1941 (n=7) |
| 187 | `budget_exp_war_1000lv` | Ministry of War expenditures paid (1000 nominal leva) | 1914–1941 (n=7) |
| 188 | `budget_exp_edu_1000lv` | Ministry of Public Education expenditures paid (1000 nominal leva) | 1914–1941 (n=7) |
| 189 | `budget_exp_debt_1000lv` | Public Debt Directorate expenditures paid (1000 nominal leva) | 1914–1941 (n=7) |
| 190 | `budget_exp_interior_1000lv` | Interior & Public Health expenditures paid (1000 nominal leva) | 1914–1941 (n=7) |
| 191 | `budget_war_pct_reg` | Ministry of War share of regular state budget (%) | 1914–1941 (n=7) |
| 192 | `budget_edu_pct_reg` | Ministry of Education share of regular state budget (%) | 1914–1941 (n=7) |
| 193 | `coop_total_n` | Active cooperative societies (total) | 1938–1941 (n=4) |
| 194 | `coop_members_total` | Cooperative society members (total) | 1938–1941 (n=4) |
| 195 | `fin_protested_bills_n` | Protested bills of exchange (count) | 1927–1941 (n=15) |
| 196 | `fin_protested_1000lv` | Protested bills of exchange (1000 nominal leva) | 1927–1941 (n=15) |
| 197 | `fin_bankruptcies_n` | Declared commercial bankruptcies (count) | 1934–1941 (n=8) |
| 198 | `accidents_work_n` | Workplace accidents (excl. State Railways) | 1937–1941 (n=5) |
| 199 | `accidents_work_fatal` | Fatal workplace accidents (excl. State Railways) | 1937–1941 (n=5) |
| 200 | `trade_imports_chf_pc` | Foreign trade imports per capita (Swiss francs, real/inflation-free) | 1891–1940 (n=50) |
| 201 | `trade_exports_chf_pc` | Foreign trade exports per capita (Swiss francs, real/inflation-free) | 1891–1940 (n=50) |
| 202 | `trade_total_chf_pc` | Total foreign trade turnover per capita (Swiss francs, real/inflation-free) | 1891–1940 (n=50) |
| 203 | `trade_balance_1000chf` | Foreign trade balance (1000 Swiss francs, exports minus imports) | 1891–1941 (n=51) |
| 204 | `budget_war_to_edu_ratio` | Ratio of Ministry of War to Ministry of Education budget expenditures | 1914–1941 (n=7) |
| 205 | `health_doctors_per_10k` | Licensed physicians (doctors) per 10,000 inhabitants | 1936–1941 (n=6) |
| 206 | `health_dentists_per_10k` | Licensed dentists per 10,000 inhabitants | 1936–1941 (n=6) |
| 207 | `health_midwives_per_10k` | Licensed midwives per 10,000 inhabitants | 1936–1941 (n=6) |
| 208 | `health_tb_beds_per_100k` | Tuberculosis sanatorium/hospital beds per 100,000 inhabitants | 1936–1940 (n=5) |
| 209 | `infra_rail_km_per_1000km2` | Railway network density (km per 1,000 sq. km; pre-1941 scope) | 1888–1940 (n=17) |
| 210 | `infra_rail_km_per_100k_pop` | Railway length per 100,000 inhabitants (pre-1941 scope) | 1888–1940 (n=17) |
| 211 | `infra_tel_per_10k_pop` | Telephone subscribers per 10,000 inhabitants (pre-1941 scope) | 1929–1940 (n=12) |
| 212 | `infra_letters_pc` | Postal letters per capita (pre-1941 scope) | 1911–1940 (n=11) |
| 214 | `coop_members_pct_pop` | Cooperative society members as % of total population | 1938–1941 (n=4) |
| 215 | `edu_students_per_1000_pop` | Total school students per 1,000 inhabitants (pre-1941 scope) | 1912–1940 (n=21) |
| 216 | `uni_sofia_grad_female_pct` | Female share among Sofia University graduates (%) | 1932–1942 (n=11) |
| 217 | `urban_to_rural_birth_ratio` | Ratio of urban to rural crude birth rate | 1913–1941 (n=29) |
| 218 | `urban_to_rural_imr_ratio` | Ratio of urban to rural infant mortality rate | 1912–1941 (n=20) |
| 219 | `money_banknotes_dec_1000lv` | Banknotes in circulation on Dec 31 (thousand leva) | 1911–1941 (n=26) |
| 220 | `money_coins_dec_1000lv` | Coins in circulation on Dec 31 (thousand leva) | 1928–1941 (n=14) |
| 221 | `money_currency_total_dec_1000lv` | Total currency in circulation on Dec 31 = banknotes + coins (thousand leva) | 1928–1941 (n=14) |
| 222 | `fx_chf_100_lv` | BNB average selling rate: leva per 100 Swiss francs (gold-parity anchor) | 1911–1941 (n=31) |
| 223 | `fx_usd_1_lv` | BNB average selling rate: leva per 1 US dollar | 1913–1941 (n=29) |
| 224 | `fx_gbp_1_lv` | BNB average selling rate: leva per 1 British pound sterling | 1911–1941 (n=31) |
| 225 | `fx_rm_100_lv` | BNB average selling rate: leva per 100 German Reichsmarks | 1911–1941 (n=31) |
| 226 | `fx_frf_100_lv` | BNB average selling rate: leva per 100 French francs | 1911–1941 (n=31) |
| 227 | `wpi_general_1914` | General Wholesale Price Index (1914 = 100) | 1929–1941 (n=13) |
| 228 | `wpi_export_1934_35` | Export Goods Wholesale Price Index (1934/35 = 100) | 1929–1941 (n=13) |
| 229 | `wpi_import_1934_35` | Import Goods Wholesale Price Index (1934/35 = 100) | 1929–1941 (n=13) |
| 230 | `terms_of_trade_export_import` | International Terms of Trade = (wpi_export / wpi_import) × 100 | 1929–1941 (n=13) |
| 231 | `rent_2room_12city_lv` | 12-city mean monthly rent for 2 rooms + kitchen (leva) | 1914–1941 (n=10) |
| 232 | `coal_grand_total_t` | Total coal production (metric tons; incl. briquettes/coke/slack from 1937) | 1896–1939 (n=44) |
| 233 | `elec_prod_total_1000kwh` | Total electricity generation by power stations (thousand kWh) | 1933–1941 (n=9) |
| 234 | `elec_capacity_kw` | Installed generating capacity across all power stations (kW) | 1933–1941 (n=9) |
| 235 | `ind_wage_male_lv` | Mean gross daily wage of male industrial workers (all ages, 8h day, leva) | 1937–1941 (n=5) |
| 236 | `ind_wage_female_lv` | Mean gross daily wage of female industrial workers (all ages, 8h day, leva) | 1937–1941 (n=5) |
| 237 | `ind_wage_female_to_male_pct` | Female-to-male industrial daily wage ratio (%) | 1937–1941 (n=5) |
| 238 | `welfare_ret_pensions_n` | Number of civil retirement pensions (personal + survivor) | 1927–1941 (n=15) |
| 239 | `welfare_state_pensions_n` | Number of state pensions (war/civil invalids, veterans, national) | 1927–1941 (n=15) |
| 240 | `welfare_socins_rev_1000lv` | Social Insurance Fund total annual revenue (thousand leva) | 1926–1940 (n=15) |
| 241 | `welfare_socins_exp_1000lv` | Social Insurance Fund total annual expenditure (thousand leva) | 1926–1940 (n=15) |
| 242 | `cls_conscripts_total` | Regular Compulsory Labor Service conscripts (trudovatsi) | 1929–1939 (n=11) |
| 243 | `cls_workdays_state_total` | Compulsory Labor Service state work-days performed | 1927–1936 (n=10) |
| 244 | `money_banknotes_per_capita_lv` | Derived: banknotes_dec_1000_lv × 1000 / pop_mid_total (leva per capita) | 1911–1940 (n=25) |
| 245 | `coal_kg_per_capita` | Derived: coal_grand_total_t × 1000 / pop_mid_total (kg coal per capita) | 1896–1939 (n=44) |
| 245 | `elec_kwh_per_capita` | Derived: elec_prod_total_1000kwh × 1000 / pop_mid_total (kWh per capita) | 1933–1941 (n=9) |

---

## 5. Exact File & Schema Index of All 82 Primary CSVs (Auto-Verified)
| # | Path | Rows × Cols | Exact Columns |
| :-: | :--- | :---: | :--- |
| 1 | `01_national_time_series/bulgaria_master_panel_1881_1942.csv` | 62 × 245 | `year`, `is_census_start`, `area_km2`, `pop_start_male`, `pop_start_female`, `pop_start_total`, `pop_mid_male`, `pop_mid_female`, `pop_mid_total`, `density_start_per_km2`, … *(+235 more; see `datapackage.json`)* |
| 2 | `01_national_time_series/tables/culture_01_periodicals_press_1938_1941.csv` | 164 × 10 | `year`, `dimension`, `category_code`, `category_bg`, `category_en`, `newspapers`, `magazines`, `total`, `source_ref`, `source_note` |
| 3 | `01_national_time_series/tables/culture_02_books_1939_1941.csv` | 48 × 30 | `year`, `subject_code`, `is_subcategory`, `subject_bg`, `subject_en`, `bg_original`, `bg_trans_en`, `bg_trans_gr`, `bg_trans_it`, `bg_trans_la`, … *(+20 more; see `datapackage.json`)* |
| 4 | `01_national_time_series/tables/culture_03_theaters_1937_1942.csv` | 33 × 25 | `season`, `year_end`, `ownership`, `theater_type`, `theaters_n`, `seats`, `attendance`, `perf_matinee`, `perf_evening`, `perf_total`, … *(+15 more; see `datapackage.json`)* |
| 5 | `01_national_time_series/tables/demography_01_population_1881_1942.csv` | 62 × 16 | `year`, `is_census_start`, `area_km2`, `pop_start_male`, `pop_start_female`, `pop_start_total`, `pop_mid_male`, `pop_mid_female`, `pop_mid_total`, `density_start_per_km2`, … *(+6 more; see `datapackage.json`)* |
| 6 | `01_national_time_series/tables/demography_02_vital_stats_national_1890_1941.csv` | 45 × 30 | `year`, `pop_mid_vital_scope`, `marriages`, `live_births_male`, `live_births_female`, `live_births_total`, `stillbirths_male`, `stillbirths_female`, `stillbirths_total`, `deaths_male`, … *(+20 more; see `datapackage.json`)* |
| 7 | `01_national_time_series/tables/demography_03_vital_stats_urban_rural_1913_1941.csv` | 58 × 15 | `year`, `area_type`, `pop_mid`, `marriages`, `live_births`, `deaths`, `nat_increase`, `marriage_rate_per1000`, `birth_rate_per1000`, `death_rate_per1000`, … *(+5 more; see `datapackage.json`)* |
| 8 | `01_national_time_series/tables/demography_04_infant_mortality_1912_1941.csv` | 60 × 17 | `year`, `area_type`, `legit_live_births`, `legit_deaths_under1m`, `legit_deaths_1m_to_1y`, `legit_deaths_under1y`, `legit_rate_under1m_per1000`, `legit_rate_1m_to_1y_per1000surv`, `legit_rate_under1y_per1000`, `illegit_live_births`, … *(+7 more; see `datapackage.json`)* |
| 9 | `01_national_time_series/tables/demography_05_suicides_1900_1941.csv` | 36 × 16 | `year`, `suicides_male`, `suicides_female`, `suicides_total`, `attempts_male`, `attempts_female`, `attempts_total`, `suic_and_att_male`, `suic_and_att_female`, `suic_and_att_total`, … *(+6 more; see `datapackage.json`)* |
| 10 | `01_national_time_series/tables/demography_06_divorces_orthodox_1926_1941.csv` | 16 × 9 | `year`, `divorces_urban`, `divorces_rural`, `divorces_total`, `divorces_urban_per1000mar`, `divorces_rural_per1000mar`, `divorces_total_per1000mar`, `scope_note`, `source_ref` |
| 11 | `01_national_time_series/tables/demography_07_external_migration_1931_1941.csv` | 456 × 11 | `flow_type`, `period_type`, `period`, `destination_origin`, `destination_origin_bg`, `destination_origin_en`, `male`, `female`, `total`, `source_ref`, … *(+1 more; see `datapackage.json`)* |
| 12 | `01_national_time_series/tables/economy_01_wages_1895_1941.csv` | 47 × 10 | `year`, `wage_worker_leva`, `wage_mason_leva`, `wage_worker_idx1929_printed`, `wage_mason_idx1929_printed`, `wage_worker_idx1929_calc`, `skill_premium_mason_to_worker`, `flag_currency_regime`, `source_note`, `source_ref` |
| 13 | `01_national_time_series/tables/economy_02_cost_of_living_1929_1941.csv` | 13 × 21 | `year`, `col_food_1908_12`, `col_heat_1908_12`, `col_cloth_1908_12`, `col_rent_1908_12`, `col_misc_1908_12`, `col_total_1908_12`, `col_food_1914`, `col_heat_1914`, `col_cloth_1914`, … *(+11 more; see `datapackage.json`)* |
| 14 | `01_national_time_series/tables/economy_03_crop_yields_1896_1940.csv` | 41 × 28 | `ag_year`, `year`, `wheat_winter_kgha`, `wheat_spring_kgha`, `wheat_combined_kgha`, `rye_winter_kgha`, `rye_spring_kgha`, `rye_combined_kgha`, `maslin_winter_kgha`, `maslin_spring_kgha`, … *(+18 more; see `datapackage.json`)* |
| 15 | `01_national_time_series/tables/economy_04_consumption_1911_1940.csv` | 25 × 47 | `year`, `salt_t_prod`, `salt_t_imp`, `salt_t_exp`, `salt_t_cons`, `tobacco_t_prod`, `tobacco_t_imp`, `tobacco_t_exp`, `tobacco_t_cons`, `wine_hl_prod`, … *(+37 more; see `datapackage.json`)* |
| 16 | `01_national_time_series/tables/economy_05_state_budget_1914_1941.csv` | 112 × 9 | `year`, `budget_section`, `ministry_code`, `ministry_bg`, `ministry_en`, `paid_1000_lv`, `pct_of_regular`, `flag_currency_regime`, `source_ref` |
| 17 | `01_national_time_series/tables/economy_06_foreign_trade_1891_1941.csv` | 51 × 13 | `year`, `imports_tonnes`, `imports_1000_lv`, `imports_1000_chf`, `exports_tonnes`, `exports_1000_lv`, `exports_1000_chf`, `total_trade_1000_lv`, `trade_balance_1000_lv`, `exports_per_100_imports`, … *(+3 more; see `datapackage.json`)* |
| 18 | `01_national_time_series/tables/economy_06b_foreign_trade_partners_1937_1941.csv` | 70 × 9 | `year`, `partner_code`, `partner_bg`, `partner_en`, `imports_1000_lv`, `imports_pct`, `exports_1000_lv`, `exports_pct`, `source_ref` |
| 19 | `01_national_time_series/tables/economy_07_cooperatives_1938_1941.csv` | 28 × 9 | `year`, `group_code`, `group_bg`, `group_en`, `cooperatives_n`, `members_n`, `flag_preliminary`, `source_ref`, `source_note` |
| 20 | `01_national_time_series/tables/economy_08_bankruptcies_protests_1927_1941.csv` | 15 × 7 | `year`, `protested_bills_n`, `protested_bills_1000_lv`, `bankruptcies_declared`, `bankruptcies_concluded`, `source_ref`, `source_note` |
| 21 | `01_national_time_series/tables/economy_09_exchange_rates_money_supply_1911_1941.csv` | 31 × 19 | `year`, `banknotes_dec_1000_lv`, `coins_dec_1000_lv`, `currency_total_dec_1000_lv`, `fx_gbp_1_lv`, `fx_bel_100_lv`, `fx_rm_100_lv`, `fx_grd_100_lv`, `fx_itl_100_lv`, `fx_ron_100_lv`, … *(+9 more; see `datapackage.json`)* |
| 22 | `01_national_time_series/tables/economy_10_wholesale_prices_rents_1914_1941.csv` | 14 × 40 | `year`, `wpi_plant_food_1914`, `wpi_animal_food_1914`, `wpi_textiles_1914`, `wpi_building_1914`, `wpi_fuel_1914`, `wpi_misc_1914`, `wpi_general_1914`, `wpi_plant_food_1929`, `wpi_animal_food_1929`, … *(+30 more; see `datapackage.json`)* |
| 23 | `01_national_time_series/tables/economy_11_coal_electricity_1896_1941.csv` | 46 × 27 | `year`, `coal_lignite_state_t`, `coal_lignite_private_t`, `coal_lignite_total_t`, `coal_black_state_t`, `coal_black_private_t`, `coal_black_total_t`, `coal_anthracite_state_t`, `coal_anthracite_private_t`, `coal_anthracite_total_t`, … *(+17 more; see `datapackage.json`)* |
| 24 | `01_national_time_series/tables/education_01_schools_1931_1942.csv` | 33 × 15 | `school_year`, `year`, `metric`, `kindergarten`, `primary`, `progymnasium`, `gymnasium`, `special`, `vocational`, `semi_higher`, … *(+5 more; see `datapackage.json`)* |
| 25 | `01_national_time_series/tables/education_01b_schools_historical_1911_1931.csv` | 12 × 33 | `school_year`, `year_end`, `schools_kindergarten`, `schools_primary`, `schools_progymnasia`, `schools_gymnasia`, `schools_special`, `schools_vocational`, `schools_semi_higher`, `schools_higher`, … *(+23 more; see `datapackage.json`)* |
| 26 | `01_national_time_series/tables/education_02_sofia_university_1931_1942.csv` | 132 × 14 | `academic_year`, `year_end`, `section`, `category_code`, `category_bg`, `category_en`, `enrolled_male`, `enrolled_female`, `enrolled_total`, `graduated_male`, … *(+4 more; see `datapackage.json`)* |
| 27 | `01_national_time_series/tables/health_01_public_health_1936_1941.csv` | 6 × 34 | `year`, `doctors_state`, `doctors_municipal`, `doctors_private`, `doctors_total`, `dentists_total`, `feldshers_state`, `feldshers_municipal`, `feldshers_private`, `feldshers_total`, … *(+24 more; see `datapackage.json`)* |
| 28 | `01_national_time_series/tables/infra_01_transport_comms_1888_1941.csv` | 18 × 22 | `year`, `rail_std_total_km`, `rail_std_state_km`, `rail_std_private_km`, `rail_narrow_km`, `post_stations`, `post_boxes`, `post_routes_km`, `post_dom_letters_1000`, `post_dom_newspapers_1000`, … *(+12 more; see `datapackage.json`)* |
| 29 | `01_national_time_series/tables/justice_01_crime_1921_1941.csv` | 105 × 22 | `year`, `crime_group`, `crimes_by_perp_year`, `crimes_by_conv_year`, `lag0_same_yr`, `lag1_yr`, `lag2_yr`, `lag3_yr`, `lag4_yr`, `lag5_yr`, … *(+12 more; see `datapackage.json`)* |
| 30 | `01_national_time_series/tables/justice_02_prisons_1941.csv` | 24 × 18 | `snapshot_date`, `prison_code`, `prison_bg`, `prison_en`, `flag_includes_wwii_territories`, `remand_total`, `convicted_hard_labor`, `convicted_reclusion`, `convicted_imprisonment`, `convicted_male`, … *(+8 more; see `datapackage.json`)* |
| 31 | `01_national_time_series/tables/labor_01_strikes_1922_1936.csv` | 15 × 28 | `year`, `strikes_declared`, `establishments_affected`, `strike_days_calendar`, `strike_days_work`, `workers_in_estab`, `strikers_total`, `non_strikers_stopped`, `full_success_strikes`, `full_success_estab`, … *(+18 more; see `datapackage.json`)* |
| 32 | `01_national_time_series/tables/labor_02_work_accidents_1937_1941.csv` | 9 × 15 | `year`, `includes_state_railways`, `accidents_total`, `nature_death`, `nature_severe_injury`, `nature_light_injury`, `nature_illness`, `lost_work_days`, `lost_wages_lv`, `outcome_death`, … *(+5 more; see `datapackage.json`)* |
| 33 | `01_national_time_series/tables/labor_03_industrial_wages_sex_age_1937_1941.csv` | 5 × 23 | `year`, `wage_over18_male_lv`, `wage_over18_female_lv`, `wage_over18_total_lv`, `wage_under18_male_lv`, `wage_under18_female_lv`, `wage_under18_total_lv`, `wage_all_male_lv`, `wage_all_female_lv`, `wage_all_total_lv`, … *(+13 more; see `datapackage.json`)* |
| 34 | `01_national_time_series/tables/politics_01_elections_1903_1940.csv` | 15 × 22 | `election_date`, `year`, `assembly`, `deputies`, `voters_urban`, `voters_rural`, `voters_total`, `electors_urban`, `electors_rural`, `electors_total`, … *(+12 more; see `datapackage.json`)* |
| 35 | `01_national_time_series/tables/state_01_pensions_social_insurance_1926_1941.csv` | 16 × 41 | `year`, `socins_fiscal_period`, `ret_pensions_n`, `ret_pensions_1000_lv`, `state_war_invalid_n`, `state_war_invalid_1000_lv`, `state_civil_invalid_n`, `state_civil_invalid_1000_lv`, `state_veteran_n`, `state_veteran_1000_lv`, … *(+31 more; see `datapackage.json`)* |
| 36 | `01_national_time_series/tables/state_02_compulsory_labor_service_1926_1939.csv` | 14 × 26 | `year`, `budget_fiscal_period`, `conscripts_railways_ports`, `conscripts_public_works`, `conscripts_agri_commerce`, `conscripts_war_ministry`, `conscripts_labor_dir`, `conscripts_other`, `conscripts_total`, `workdays_roads_rail`, … *(+16 more; see `datapackage.json`)* |
| 37 | `02_censuses_and_surveys/census_01_literacy_1910_1934.csv` | 60 × 7 | `census_year`, `age_scope`, `residence`, `literacy_status`, `sex`, `count`, `source_ref` |
| 38 | `02_censuses_and_surveys/census_01b_literacy_by_nationality_1910_1926.csv` | 33 × 24 | `census_year`, `nationality_code`, `nationality_bg`, `nationality_en`, `literate_urban_total`, `literate_urban_male`, `literate_urban_female`, `literate_rural_total`, `literate_rural_male`, `literate_rural_female`, … *(+14 more; see `datapackage.json`)* |
| 39 | `02_censuses_and_surveys/census_02_ethnicity_religion_1887_1926.csv` | 100 × 12 | `census_year`, `classification`, `category_code`, `category_bg`, `category_en`, `urban`, `rural`, `male`, `female`, `total`, … *(+2 more; see `datapackage.json`)* |
| 40 | `02_censuses_and_surveys/census_03_age_urbanization_1880_1934.csv` | 90 × 15 | `census_year`, `section`, `category_code`, `scope_note`, `urban_male`, `urban_female`, `urban_total`, `rural_male`, `rural_female`, `rural_total`, … *(+5 more; see `datapackage.json`)* |
| 41 | `02_censuses_and_surveys/civil_society_01_unions_associations_1932_1933.csv` | 156 × 17 | `category_code`, `category_en`, `item_no`, `organization_bg`, `organization_fr`, `reporting_year`, `local_branches_n`, `members_n`, `revenue_lv`, `expenditure_lv`, … *(+7 more; see `datapackage.json`)* |
| 42 | `02_censuses_and_surveys/culture_01_radio_subscribers_class_1941.csv` | 108 × 9 | `year`, `city_code`, `city_bg`, `city_en`, `social_class`, `social_class_bg`, `social_class_en`, `count`, `source_ref` |
| 43 | `02_censuses_and_surveys/demography_01_suicides_cause_residence_1941.csv` | 156 × 7 | `year`, `residence`, `outcome`, `sex`, `cause`, `count`, `source_ref` |
| 44 | `02_censuses_and_surveys/demography_02_suicides_cause_marital_1941.csv` | 208 × 7 | `year`, `outcome`, `sex`, `cause`, `marital_status`, `count`, `source_ref` |
| 45 | `02_censuses_and_surveys/demography_03_suicides_religion_nationality_1941.csv` | 20 × 19 | `period`, `residence`, `outcome`, `sex`, `nat_bulgarians`, `nat_turks`, `nat_roma`, `nat_jews`, `nat_other`, `total_by_nationality`, … *(+9 more; see `datapackage.json`)* |
| 46 | `02_censuses_and_surveys/demography_04_newlywed_literacy_1906_1941.csv` | 12 × 14 | `period`, `residence`, `newlyweds_male`, `newlyweds_female`, `newlyweds_total`, `literate_male`, `literate_female`, `literate_total`, `literacy_pct_male`, `literacy_pct_female`, … *(+4 more; see `datapackage.json`)* |
| 47 | `02_censuses_and_surveys/economy_01_land_inequality_farms_1934.csv` | 32 × 12 | `census_year`, `residence`, `size_bracket`, `size_bg`, `size_en`, `farms_n`, `parcels_n`, `avg_parcels_per_farm`, `total_area_dca`, `cultivated_area_dca`, … *(+2 more; see `datapackage.json`)* |
| 48 | `02_censuses_and_surveys/economy_02_debt_relief_profession_1934.csv` | 14 × 12 | `filing_wave`, `oblast`, `farmers_debtors_n`, `farmers_debt_1000_lv`, `artisans_debtors_n`, `artisans_debt_1000_lv`, `merchants_debtors_n`, `merchants_debt_1000_lv`, `total_debtors_n`, `total_debt_1000_lv`, … *(+2 more; see `datapackage.json`)* |
| 49 | `02_censuses_and_surveys/economy_03_foreign_capital_joint_stock_1937_1941.csv` | 24 × 18 | `year`, `record_type`, `origin_country`, `credit_subscribed_mln_lv`, `credit_paid_mln_lv`, `insurance_subscribed_mln_lv`, `insurance_paid_mln_lv`, `industrial_subscribed_mln_lv`, `industrial_paid_mln_lv`, `commercial_subscribed_mln_lv`, … *(+8 more; see `datapackage.json`)* |
| 50 | `02_censuses_and_surveys/economy_04_public_debt_schedule_1911_1942.csv` | 32 × 14 | `debt_class`, `loan_name`, `currency`, `nominal_original_1000`, `balance_1911_jan1_1000`, `balance_1939_jan1_1000`, `balance_1940_jan1_1000`, `balance_1941_jan1_1000`, `balance_1942_jan1_1000`, `balance_1942_jun30_orig_1000`, … *(+4 more; see `datapackage.json`)* |
| 51 | `02_censuses_and_surveys/households_01_size_by_class_1934.csv` | 451 × 8 | `year`, `sector`, `class_position`, `hh_size`, `hh_size_code`, `count`, `source_note`, `source_ref` |
| 52 | `02_censuses_and_surveys/households_02_children_by_class_1934.csv` | 287 × 7 | `year`, `sector`, `class_position`, `children_under14`, `children_code`, `count`, `source_ref` |
| 53 | `02_censuses_and_surveys/households_03_budgets_by_class_1927_1928.csv` | 1056 × 17 | `survey_period`, `social_group`, `social_group_bg`, `social_group_en`, `income_bracket`, `income_bracket_bg`, `income_bracket_en`, `n_households`, `budget_side`, `item_type`, … *(+7 more; see `datapackage.json`)* |
| 54 | `02_censuses_and_surveys/housing_01_buildings_1910_1934.csv` | 72 × 8 | `census_year`, `usage_group`, `building_type`, `type_bg`, `type_en`, `residence`, `count`, `source_ref` |
| 55 | `02_censuses_and_surveys/justice_01_convicted_occupation_1941.csv` | 180 × 7 | `year`, `sex`, `law_type`, `crime_group`, `occupation`, `count`, `source_ref` |
| 56 | `02_censuses_and_surveys/justice_02_convicted_nationality_1941.csv` | 96 × 7 | `year`, `sex`, `law_type`, `crime_group`, `nationality`, `count`, `source_ref` |
| 57 | `02_censuses_and_surveys/justice_03_convicted_recidivism_1941.csv` | 12 × 9 | `year`, `sex`, `law_type`, `crime_group`, `total_convicted`, `general_crime_convicted`, `recidivists`, `recidivism_pct`, `source_ref` |
| 58 | `02_censuses_and_surveys/labor_01_artisans_census_1936.csv` | 26 × 8 | `census_date`, `dimension`, `category_code`, `category_bg`, `category_en`, `sex`, `count`, `source_ref` |
| 59 | `02_censuses_and_surveys/labor_02_private_employees_1936.csv` | 140 × 10 | `census_date`, `role_code`, `role_bg`, `role_en`, `education_code`, `education_bg`, `education_en`, `sex`, `count`, `source_ref` |
| 60 | `02_censuses_and_surveys/labor_03_civil_servants_pension_census_1937.csv` | 18 × 13 | `sex`, `monthly_salary_bracket_lv`, `edu_primary_incomplete`, `edu_primary_complete`, `edu_secondary_incomplete`, `edu_secondary_complete`, `edu_higher_incomplete`, `edu_higher_complete`, `edu_illiterate`, `edu_self_taught`, … *(+3 more; see `datapackage.json`)* |
| 61 | `02_censuses_and_surveys/military_01_army_gendarmerie_1930.csv` | 12 × 9 | `branch`, `unit_type`, `officers`, `ncos`, `volunteers`, `personnel_total_calc`, `horses`, `source_note`, `source_ref` |
| 62 | `02_censuses_and_surveys/politics_01_parliament_elite_1939_1940.csv` | 364 × 7 | `election_year`, `dimension`, `category`, `status`, `region`, `count`, `source_ref` |
| 63 | `02_censuses_and_surveys/politics_02_parliament_elites_1899_1931.csv` | 882 × 8 | `assembly`, `year`, `dimension`, `category`, `count`, `assembly_total`, `share_pct`, `source_ref` |
| 64 | `02_censuses_and_surveys/politics_03_parliament_elites_harmonized_1899_1940.csv` | 16 × 12 | `assembly`, `year`, `deputies_total`, `farmers_n`, `farmers_pct`, `lawyers_n`, `lawyers_pct`, `university_completed_n`, `university_completed_pct`, `primary_only_n`, … *(+2 more; see `datapackage.json`)* |
| 65 | `02_censuses_and_surveys/state_01_civil_service_ministries_1941_1942.csv` | 19 × 9 | `budget_category`, `institution_en`, `staff_1941`, `credits_1941_1000_lv`, `paid_1941_1000_lv`, `staff_1942`, `credits_1942_net_1000_lv`, `source_note`, `source_ref` |
| 66 | `03_regions/cities_01_urban_population_1887_1934.csv` | 102 × 12 | `city_bg`, `city_fr`, `pop_1887`, `pop_1900`, `pop_1910`, `pop_1920`, `pop_1926`, `pop_1934_or_1941`, `growth_pct_1900_1910`, `growth_pct_1920_1934`, … *(+2 more; see `datapackage.json`)* |
| 67 | `03_regions/culture_01_chitalishta_by_region_1939_1941.csv` | 28 × 31 | `admin_system`, `ethnicity_type`, `region_code`, `region_bg`, `region_en`, `residence`, `flag_includes_wwii_territories`, `founded_pre1870`, `founded_1871_1880`, `founded_1881_1890`, … *(+21 more; see `datapackage.json`)* |
| 68 | `03_regions/culture_02_cinemas_by_region_1939_1941.csv` | 21 × 23 | `admin_system`, `year`, `residence`, `region_code`, `region_bg`, `region_en`, `flag_includes_wwii_territories`, `own_private`, `own_chitalishte`, `own_society`, … *(+13 more; see `datapackage.json`)* |
| 69 | `03_regions/oblasti_01_vital_stats_harmonized_1909_1941.csv` | 22 × 19 | `admin_system`, `region_code`, `region_bg`, `region_en`, `period`, `period_midyear`, `flag_includes_wwii_territories`, `marriages_urban`, `marriages_rural`, `marriages_total`, … *(+9 more; see `datapackage.json`)* |
| 70 | `03_regions/oblasti_02_health_elections_crime_1939_1941.csv` | 8 × 21 | `admin_system`, `region_code`, `region_bg`, `region_en`, `flag_includes_wwii_territories`, `towns_1934`, `villages_1934`, `doctors_1941`, `dentists_1941`, `feldshers_1941`, … *(+11 more; see `datapackage.json`)* |
| 71 | `03_regions/oblasti_03_population_taxes_divorces_1926_1941.csv` | 8 × 47 | `admin_system`, `region_code`, `region_bg`, `region_en`, `flag_includes_wwii_territories`, `area_km2`, `localities_1934`, `pop_1934_male`, `pop_1934_female`, `pop_1934_total`, … *(+37 more; see `datapackage.json`)* |
| 72 | `03_regions/oblasti_04_taxes_panel_1937_1941.csv` | 41 × 19 | `admin_system`, `region_code`, `region_bg`, `region_en`, `year`, `is_subregion_city`, `flag_includes_wwii_territories`, `turnover_general_taxpayers`, `turnover_general_1000lv`, `turnover_special_taxpayers`, … *(+9 more; see `datapackage.json`)* |
| 73 | `03_regions/okruzi_01_population_density_1920_1926.csv` | 16 × 13 | `admin_system`, `region_code`, `region_bg`, `region_en`, `area_km2`, `pop_1926_male`, `pop_1926_female`, `pop_1926_total`, `pop_1920_total`, `density_1926_per_km2`, … *(+3 more; see `datapackage.json`)* |
| 74 | `03_regions/okruzi_02_vital_stats_1909_1928.csv` | 43 × 20 | `admin_system`, `region_code`, `region_bg`, `region_en`, `period`, `period_midyear`, `flag_includes_wwii_territories`, `marriages_urban_avg`, `marriages_rural_avg`, `marriages_total_avg`, … *(+10 more; see `datapackage.json`)* |
| 75 | `03_regions/okruzi_03_socioeconomic_profile_1926_1930.csv` | 16 × 45 | `admin_system`, `region_code`, `region_bg`, `region_en`, `flag_includes_wwii_territories`, `area_km2`, `pop_1920_total`, `pop_1926_total`, `density_1926_per_km2`, `pop_growth_1920_1926_pct`, … *(+35 more; see `datapackage.json`)* |
| 76 | `03_regions/region_crosswalk_okruzi_to_oblasti.csv` | 19 × 11 | `okrug_code_pre1934`, `okrug_bg`, `okrug_en`, `oblast_code_1934_1940`, `oblast_bg_note`, `oblast_en_note`, `oblast_code_1941_1942`, `mapping_type`, `flag_includes_wwii_territories`, `harmonization_note`, … *(+1 more; see `datapackage.json`)* |
| 77 | `04_international/intl_01_vital_stats_41_countries_1935_1939.csv` | 123 × 23 | `region`, `country_code_iso3`, `country_bg`, `country_en`, `year`, `pop_midyear`, `marriages`, `marriage_rate_per_1000`, `divorces`, `divorce_rate_per_1000`, … *(+13 more; see `datapackage.json`)* |
| 78 | `04_international/intl_02_life_expectancy_29_countries_1870_1937.csv` | 66 × 12 | `country_code_iso3`, `country_bg`, `country_en`, `era_slot`, `period`, `period_midyear`, `life_exp_male`, `life_exp_female`, `life_exp_both_approx`, `data_tier`, … *(+2 more; see `datapackage.json`)* |
| 79 | `04_international/intl_03_active_pop_sectors_1910_1934.csv` | 57 × 19 | `country_code_iso3`, `country_bg`, `country_en`, `census_year`, `agriculture_1000`, `industry_1000`, `commerce_1000`, `army_1000`, `public_services_1000`, `domestic_1000`, … *(+9 more; see `datapackage.json`)* |
| 80 | `04_international/intl_04_radios_motor_vehicles_1936_1938.csv` | 45 × 21 | `region`, `country_code_iso3`, `country_bg`, `country_en`, `radios_1936`, `radios_1937`, `radios_1938`, `radios_per_1000_pop`, `automobiles_1937`, `trucks_1937`, … *(+11 more; see `datapackage.json`)* |
| 81 | `04_international/intl_05_foreign_trade_43_countries_1934_1940.csv` | 43 × 22 | `region`, `country_code_iso3`, `country_bg`, `country_en`, `currency_millions`, `imports_1934`, `imports_1935`, `imports_1936`, `imports_1937`, `imports_1938`, … *(+12 more; see `datapackage.json`)* |
| 82 | `04_international/intl_06_public_debt_39_countries_1938_1940.csv` | 39 × 15 | `region`, `country_code_iso3`, `country_bg`, `country_en`, `currency_millions`, `reference_date`, `internal_consolidated_mln`, `internal_floating_mln`, `internal_total_mln`, `external_total_mln`, … *(+5 more; see `datapackage.json`)* |
---

## 6. License, Citation & Extraction/Verification Protocol

- **License:** **Creative Commons Attribution 4.0 International (`CC-BY-4.0`)** (`https://creativecommons.org/licenses/by/4.0/`). Free to reuse, adapt, and redistribute with attribution to both the dataset curator and the original primary source (General Directorate of Statistics of the Kingdom of Bulgaria / NSI Digital Library `https://statlib.nsi.bg/bg` & `https://www.nsi.bg/publications/statisticheski-godishnik-1925-godina-2192`).
- **How to Cite:** See machine-readable [`CITATION.cff`](CITATION.cff) and formatted APA 7th / BibTeX entries in [`README.md`](README.md).
  > Valovski, V. (2026). *Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942)* (Version 8.0.0) [Data set]. Digitized from the General Directorate of Statistics of the Kingdom of Bulgaria (NSI Digital Library). Zenodo. `https://doi.org/10.5281/zenodo.24783494`
- **Data Extraction & Verification Protocol (0% Raw OCR for Numbers):** Embedded OCR fails systematically on pre-1945 Bulgarian orthography (`ѣ`, `ѫ`, `ъ`) and dense numeric grids. **Zero numerical values were extracted via OCR.** Every table was visually transcribed from 240–400 DPI renders of official NSI PDFs using an AI-assisted vision workflow, validated via **`3,400` deterministic Python arithmetic, row/column checksum, denominator-hygiene, and provenance assertions (`verify_all.py`, `0` errors)**, resolved at 350–400 DPI zooms on every discrepancy, and scheduled for curator stratified visual audit (`n = 300` independent non-summing cells, `seed = 2026`, Clopper–Pearson 95% CI) prior to `v8.0.0` Zenodo minting. Full methodology, exclusion registry, and epistemological notes are documented in [`METHODOLOGY_EN.md`](METHODOLOGY_EN.md), [`PROVENANCE_AND_EXCLUSIONS.md`](PROVENANCE_AND_EXCLUSIONS.md), and `METHODOLOGY_BG.md`.

---

## `v8.0.0` Expansion Registry (18 Primary CSVs · 28 New Master Panel Variables · 5 Additional Documented Print Quirks)

- **Layer 01 (`6` new national annual tables + `28` new columns in `bulgaria_master_panel_1881_1942.csv`, now `62 × 245`):**
  - `economy_09_exchange_rates_money_supply_1911_1941.csv` (`SG_1942_p605-607`): Dec 31 banknotes & coins in circulation (`1000 lv`) + BNB average selling rates for 13 foreign currencies (incl. `fx_chf_100_lv`, `fx_usd_1_lv`, `fx_gbp_1_lv`, `fx_rm_100_lv`).
  - `economy_10_wholesale_prices_rents_1914_1941.csv` (`SG_1942_p585_590-591`): Wholesale Price Indices (`1914=100`, `1929=100`), Terms-of-Trade Export/Import/Domestic/Agri/Industrial indices (`1934/35=100`), and 12-city & Sofia urban monthly housing rents (`1-, 2-, 3-room + kitchen`).
  - `economy_11_coal_electricity_1896_1941.csv` (`SG_1942_p154_416-417`): 44-year coal output (`1896–1939`, lignite/black/anthracite × state/private) + electricity generation (`1933–1941`, installed kW, hydro/steam/thermal/mixed kWh, sales, losses, value).
  - `labor_03_industrial_wages_sex_age_1937_1941.csv` (`SG_1942_p418_420_425-426`): National & branch (coal, metallurgy, cotton textiles, tobacco) industrial 8h gross daily wages by sex & age (`>18` vs `≤18`) + female-to-male wage ratio.
  - `state_01_pensions_social_insurance_1926_1941.csv` (`SG_1942_p718_721`): Civil retirement & state pensions (war/civil invalids, veterans, national) + Social Insurance Fund pensions, contributions by risk branch (accident, illness/maternity, invalidity/old age, unemployment), and payouts.
  - `state_02_compulsory_labor_service_1926_1939.csv` (`SG_1942_p450-452`): Regular Compulsory Labor Service (`Трудова повинност`) conscripts by ministry, work-days, buyout taxes, revenues, expenditures & fiscal balance.
- **Layer 02 (`9` new structural/survey tables):** `civil_society_01_unions_associations_1932_1933.csv` (`156` named organizations pre-May 19, 1934 ban, `SG_1934_p372-377`), `demography_03_suicides_religion_nationality_1941.csv` (`SG_1942_p830`), `demography_04_newlywed_literacy_1906_1941.csv` (`SG_1942_p104`), `economy_02_debt_relief_profession_1934.csv` (`SG_1942_p626`), `economy_03_foreign_capital_joint_stock_1937_1941.csv` (`SG_1942_p647`), `economy_04_public_debt_schedule_1911_1942.csv` (`SG_1942_p684-687`), `labor_03_civil_servants_pension_census_1937.csv` (`N=138,126`, `SG_1942_p79`), `state_01_civil_service_ministries_1941_1942.csv` (`SG_1942_p650-651`), and `military_01_army_gendarmerie_1930.csv` (`SG_1931_p445`).
- **Layer 03 (`1` new urban-history table):** `cities_01_urban_population_1887_1934.csv` (`102` Bulgarian cities across 6 censuses `1887–1934`, plus Jan 31, 1941 South Dobrudzha census, `SG_1942_p27-28`).
- **Layer 04 (`2` new secondary-compiled international macro tables):** `intl_05_foreign_trade_43_countries_1934_1940.csv` (`SG_1941_p861`) and `intl_06_public_debt_39_countries_1938_1940.csv` (`SG_1941_p871`).
- **5 Additional Confirmed Original Primary-Source Print Quirks (preserved diplomatically, total `13` across DOI #1):**
  1. `economy_10` (`SG_1942_p590` Table 8, `1940`): `wpi_general_1929` printed as `84.8` vs `2520/3304*100 = 76.3`.
  2. `economy_11` (`SG_1942_p154` Table 5, `1938`): lignite state (`1,297,583`) + private (`265,681`) = `1,563,264` vs printed total `1,563,263` (`-1 t`).
  3. `state_02` (`SG_1942_p452` Table 6, `1926/27`): `162,292 - 146,548 = 15,744k lv` vs printed surplus `15,740k lv` (`-4k lv`).
  4. `civil_society_01` (`SG_1934_p375` V.17 *Samaritaine*): `34,487 - 18,284 = 16,203 lv` vs printed surplus `16,213 lv` (`+10 lv`).
  5. `intl_06` (`SG_1941_p871` Bulgaria): internal (`10,173`) + external (`12,691`) = `22,864 mln lv` vs printed total `28,864 mln lv` (`+6,000 mln lv` typeset typo).


---

## Summary / Total Rows Mixed with Breakdowns (Double-Count Prevention)

Five tables in this collection retain published aggregate/subtotal rows alongside category breakdowns for diplomatic fidelity (`culture_02_books_1939_1941.csv`, `demography_07_external_migration_1931_1941.csv`, `economy_06b_foreign_trade_partners_1937_1941.csv`, `economy_07_cooperatives_1938_1941.csv`, and `education_02_sofia_university_1931_1942.csv`). Always filter out summary/total rows before summing across categories (see `exports/spss/README_SPSS.md`).

---
## 7. Complete 1:1 Per-Table Variable Dictionary (All 82 Primary CSVs)
Every column across all 82 primary CSV tables is documented below 1:1 with its data type, SPSS measurement level, DDI variable label, missing-cell count, and representative values.

### 7.1. `01_national_time_series/bulgaria_master_panel_1881_1942.csv` (62 rows × 245 columns)
- **Matching SPSS file:** `exports/spss/01_bulgaria_master_panel_1881_1942.sav` — *Kingdom of Bulgaria Master National Panel (1881-1942, v8.0.0, 24*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (1881-1942) | 0 | `1881`, `1882`, `1883` |
| `is_census_start` | integer | `nominal` | `structural_key` | Start-of-year population from regular census (1=Yes, 0=Estimated) | 0 | `0`, `1` |
| `area_km2` | numeric | `scale` | `printed_primary` | State territory area (sq. km) | 0 | `97985.1`, `96345.5`, `111836.9` |
| `pop_start_male` | integer | `scale` | `printed_primary` | Male population at start of year | 0 | `1454000`, `1482500`, `1511800` |
| `pop_start_female` | integer | `scale` | `printed_primary` | Female population at start of year | 0 | `1398600`, `1426400`, `1455000` |
| `pop_start_total` | integer | `scale` | `printed_agg_rate` | Total population at start of year | 0 | `2852600`, `2908900`, `2966800` |
| `pop_mid_male` | numeric | `scale` | `printed_primary` | Male population at mid-year | 1 | `1468300.0`, `1497100.0`, `1526750.0` |
| `pop_mid_female` | numeric | `scale` | `printed_primary` | Female population at mid-year | 1 | `1412500.0`, `1440700.0`, `1469650.0` |
| `pop_mid_total` | numeric | `scale` | `printed_agg_rate` | Total population at mid-year | 1 | `2880800.0`, `2937800.0`, `2996400.0` |
| `density_start_per_km2` | numeric | `scale` | `printed_agg_rate` | Population density at start of year (per sq. km) | 0 | `29.1`, `29.7`, `30.3` |
| `territory_regime` | string | `nominal` | `structural_key` | State territorial boundary regime (1881-1942) | 0 | `1881-1885_Principality_EasternRu`, `1886-1913_PostUnification_96346k`, `1914-1915_PostBucharest_111837km` |
| `territory_code` | integer | `nominal` | `structural_key` | Territorial regime code (1-6) | 0 | `1`, `2`, `3` |
| `flag_calendar_1916` | integer | `nominal` | `structural_key` | Calendar reform year 1916 (13 fewer days) | 0 | `0`, `1` |
| `flag_war_period` | integer | `nominal` | `structural_key` | War period indicator (1=War year, 0=Peace) | 0 | `0`, `1` |
| `pop_mid_vital_scope` | numeric | `scale` | `printed_primary` | Mid-year population in vital-registration territory | 17 | `3231600.0`, `3603000.0`, `3658900.0` |
| `marriages` | numeric | `scale` | `printed_primary` | Number of marriages (national) | 17 | `29423.0`, `28232.0`, `32077.0` |
| `live_births_male` | numeric | `scale` | `printed_primary` | Live births - male (count/value) | 17 | `58990.0`, `73103.0`, `76844.0` |
| `live_births_female` | numeric | `scale` | `printed_primary` | Live births - female (count/value) | 17 | `53782.0`, `67943.0`, `71328.0` |
| `live_births_total` | numeric | `scale` | `printed_agg_rate` | Live births - total (count/value) | 17 | `112772.0`, `141046.0`, `148172.0` |
| `stillbirths_male` | numeric | `scale` | `printed_primary` | Stillbirths - male (count/value) | 17 | `191.0`, `499.0`, `508.0` |
| `stillbirths_female` | numeric | `scale` | `printed_primary` | Stillbirths - female (count/value) | 17 | `174.0`, `391.0`, `326.0` |
| `stillbirths_total` | numeric | `scale` | `printed_agg_rate` | Stillbirths - total (count/value) | 17 | `365.0`, `890.0`, `834.0` |
| `deaths_male` | numeric | `scale` | `printed_primary` | Deaths - male (count/value) | 17 | `35515.0`, `42769.0`, `46498.0` |
| `deaths_female` | numeric | `scale` | `printed_primary` | Deaths - female (count/value) | 17 | `32339.0`, `39956.0`, `43826.0` |
| `deaths_total` | numeric | `scale` | `printed_agg_rate` | Deaths - total (count/value) | 17 | `67854.0`, `82725.0`, `90324.0` |
| `nat_increase_male` | numeric | `scale` | `printed_agg_rate` | Natural increase - male (count/value) | 17 | `23475.0`, `30334.0`, `30346.0` |
| `nat_increase_female` | numeric | `scale` | `printed_agg_rate` | Natural increase - female (count/value) | 17 | `21443.0`, `27987.0`, `27502.0` |
| `nat_increase_total` | numeric | `scale` | `printed_agg_rate` | Natural increase - total (count/value) | 17 | `44918.0`, `58321.0`, `57848.0` |
| `marriage_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Crude marriage rate (per 1,000 inhabitants) | 17 | `9.1`, `7.8`, `8.8` |
| `birth_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Crude birth rate (live births per 1,000 inhabitants) | 17 | `34.9`, `39.2`, `40.5` |
| `death_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Crude death rate (per 1,000 inhabitants) | 17 | `21.0`, `23.0`, `24.7` |
| `nat_increase_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Natural increase rate (per 1,000 inhabitants) | 17 | `13.9`, `16.2`, `15.8` |
| `sex_ratio_live_m_per1000f` | numeric | `scale` | `printed_agg_rate` | Sex ratio at birth (boys per 1,000 girls, live births) | 17 | `1097.0`, `1076.0`, `1077.0` |
| `sex_ratio_still_m_per1000f` | numeric | `scale` | `printed_agg_rate` | Sex ratio among stillbirths (boys per 1,000 girls) | 17 | `1098.0`, `1276.0`, `1558.0` |
| `sex_ratio_deaths_m_per1000f` | numeric | `scale` | `printed_agg_rate` | Sex ratio among deaths (men per 1,000 women) | 17 | `1098.0`, `1070.0`, `1061.0` |
| `stillbirth_rate_male_per1000` | numeric | `scale` | `printed_agg_rate` | Stillbirth rate - male (per 1,000 total male births) | 17 | `3.2`, `6.8`, `6.6` |
| `stillbirth_rate_female_per1000` | numeric | `scale` | `printed_agg_rate` | Stillbirth rate - female (per 1,000 total female births) | 17 | `3.2`, `5.7`, `4.6` |
| `stillbirth_rate_total_per1000` | numeric | `scale` | `printed_agg_rate` | Stillbirth rate - total (per 1,000 total births) | 17 | `3.2`, `6.3`, `5.6` |
| `flag_war_registration_scope` | numeric | `nominal` | `structural_key` | Wartime vital registration territory differs from total state area (1913-1919) | 17 | `0.0`, `1.0` |
| `urban_pop_mid` | numeric | `scale` | `printed_primary` | Urban mid-year population | 33 | `838200.0`, `827500.0`, `840200.0` |
| `urban_birth_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Urban crude birth rate (per 1,000) | 33 | `21.1`, `31.4`, `30.5` |
| `urban_death_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Urban crude death rate (per 1,000) | 33 | `29.7`, `19.8`, `20.6` |
| `urban_nat_increase_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Urban natural increase rate (per 1,000) | 33 | `-8.6`, `11.6`, `9.9` |
| `rural_pop_mid` | numeric | `scale` | `printed_primary` | Rural mid-year population | 33 | `3355900.0`, `3406300.0`, `3433700.0` |
| `rural_birth_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Rural crude birth rate (per 1,000) | 33 | `26.8`, `48.4`, `42.6` |
| `rural_death_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Rural crude death rate (per 1,000) | 33 | `28.8`, `20.9`, `19.7` |
| `rural_nat_increase_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Rural natural increase rate (per 1,000) | 33 | `-2.0`, `27.5`, `22.9` |
| `legit_rate_under1y_per1000` | numeric | `scale` | `printed_agg_rate` | Infant mortality rate - legitimate children (per 1,000 live births) | 42 | `133.1`, `164.4`, `149.5` |
| `illegit_rate_under1y_per1000` | numeric | `scale` | `printed_agg_rate` | Infant mortality rate - illegitimate children (per 1,000 live births) | 42 | `134.6`, `200.2`, `196.5` |
| `total_infant_deaths_under1y` | numeric | `scale` | `printed_agg_rate` | Total infant deaths under age 1 (legitimate + illegitimate) | 42 | `24589.0`, `31702.0`, `31074.0` |
| `total_infant_mortality_per1000` | numeric | `scale` | `printed_agg_rate` | Combined infant mortality rate under age 1 (per 1,000 live births, derived) | 42 | `133.13`, `164.79`, `150.03` |
| `illegit_birth_share_pct` | numeric | `scale` | `printed_agg_rate` | Illegitimate live births share (% of total live births, derived) | 42 | `0.61`, `1.09`, `1.17` |
| `urban_infant_mortality_per1000` | numeric | `scale` | `printed_agg_rate` | Urban combined infant mortality rate under age 1 (per 1,000 live births, derived) | 42 | `146.81`, `158.74`, `152.51` |
| `rural_infant_mortality_per1000` | numeric | `scale` | `printed_agg_rate` | Rural combined infant mortality rate under age 1 (per 1,000 live births, derived) | 42 | `130.85`, `165.9`, `149.58` |
| `suicides_male` | numeric | `scale` | `printed_primary` | Completed suicides - male (count/value) | 29 | `94.0`, `101.0`, `126.0` |
| `suicides_female` | numeric | `scale` | `printed_primary` | Completed suicides - female (count/value) | 29 | `31.0`, `35.0`, `36.0` |
| `suicides_total` | numeric | `scale` | `printed_agg_rate` | Completed suicides - total (count/value) | 26 | `125.0`, `136.0`, `162.0` |
| `attempts_male` | numeric | `scale` | `printed_primary` | Suicide attempts - male (count/value) | 29 | `9.0`, `6.0`, `16.0` |
| `attempts_female` | numeric | `scale` | `printed_primary` | Suicide attempts - female (count/value) | 29 | `2.0`, `0.0`, `6.0` |
| `attempts_total` | numeric | `scale` | `printed_agg_rate` | Suicide attempts - total (count/value) | 26 | `11.0`, `6.0`, `18.0` |
| `suic_and_att_male` | numeric | `scale` | `printed_primary` | Suicides and attempts combined - male (count/value) | 29 | `103.0`, `107.0`, `142.0` |
| `suic_and_att_female` | numeric | `scale` | `printed_primary` | Suicides and attempts combined - female (count/value) | 29 | `33.0`, `35.0`, `38.0` |
| `suic_and_att_total` | numeric | `scale` | `printed_agg_rate` | Suicides and attempts combined - total (count/value) | 26 | `136.0`, `142.0`, `180.0` |
| `suic_att_rate_male_per1M` | numeric | `scale` | `printed_agg_rate` | Suicides & attempts per 1,000,000 males | 29 | `54.0`, `56.0`, `73.0` |
| `suic_att_rate_female_per1M` | numeric | `scale` | `printed_agg_rate` | Suicides & attempts per 1,000,000 females | 29 | `18.0`, `19.0`, `20.0` |
| `suic_att_rate_total_per1M` | numeric | `scale` | `printed_agg_rate` | Suicides & attempts per 1,000,000 inhabitants | 27 | `37.0`, `38.0`, `47.0` |
| `flag_attempts_reporting_shift_1926` | numeric | `nominal` | `structural_key` | Expanded registration of non-fatal suicide attempts (1926+) | 26 | `0.0`, `1.0` |
| `urban_pop_share_pct` | numeric | `scale` | `printed_agg_rate` | Urban population share (% of mid-year population) | 33 | `19.99`, `19.55`, `19.66` |
| `completed_suicide_rate_per1M` | numeric | `scale` | `printed_agg_rate` | Completed suicides per 1,000,000 inhabitants (derived) | 26 | `33.6`, `36.1`, `42.3` |
| `wage_worker_leva` | numeric | `scale` | `printed_primary` | Daily nominal wage - ordinary laborer (leva) | 15 | `1.78`, `1.7`, `1.73` |
| `wage_mason_leva` | numeric | `scale` | `printed_primary` | Daily nominal wage - mason (leva) | 15 | `2.91`, `2.81`, `2.68` |
| `wage_worker_idx1929_calc` | numeric | `scale` | `curator_derived` | Nominal wage index - laborer (1929=100, recalculated without 1933 print typo) | 15 | `2.9`, `2.8`, `2.4` |
| `wage_mason_idx1929_printed` | numeric | `scale` | `printed_primary` | Nominal wage index - mason (1929=100) | 15 | `2.6`, `2.5`, `2.4` |
| `skill_premium_mason_to_worker` | numeric | `scale` | `printed_primary` | Labor skill premium ratio (mason wage / laborer wage) | 15 | `1.635`, `1.653`, `1.624` |
| `flag_currency_regime` | numeric | `nominal` | `structural_key` | Monetary / currency regime flag (1=Gold Lev <=1915, 2=WWI/post-WWI paper 1916-23, 3=Stabilized/wartime paper >=1924) | 15 | `1.0`, `2.0`, `3.0` |
| `col_food_1929` | numeric | `scale` | `printed_primary` | Cost of living index - food (1929=100) | 49 | `100.0`, `81.5`, `64.0` |
| `col_total_1908_12` | numeric | `scale` | `printed_agg_rate` | Cost of living index - total (1908-1912=100) | 49 | `3281.0`, `3001.0`, `2621.0` |
| `col_total_1914` | numeric | `scale` | `printed_agg_rate` | Cost of living index - total (1914=100) | 49 | `2941.0`, `2690.0`, `2349.0` |
| `col_total_1929` | numeric | `scale` | `printed_agg_rate` | Cost of living index - total (1929=100) | 49 | `100.0`, `91.5`, `79.9` |
| `real_wage_worker_idx1929` | numeric | `scale` | `printed_primary` | Real daily wage index - ordinary laborer (1929=100, derived) | 49 | `100.0`, `98.8`, `100.8` |
| `real_wage_mason_idx1929` | numeric | `scale` | `printed_primary` | Real daily wage index - mason (1929=100, derived) | 49 | `100.0`, `100.3`, `100.4` |
| `wheat_primary_kgha` | numeric | `scale` | `printed_primary` | Wheat primary yield (kg per hectare) | 21 | `896.0`, `1182.0`, `713.0` |
| `maize_kgha` | numeric | `scale` | `printed_primary` | Maize yield (kg per hectare) | 21 | `1991.0`, `1939.0`, `1163.0` |
| `oats_kgha` | numeric | `scale` | `printed_primary` | Oats yield (kg per hectare) | 21 | `898.0`, `1105.0`, `613.0` |
| `tobacco_kgha` | numeric | `scale` | `printed_primary` | Tobacco yield (kg per hectare) | 21 | `737.0`, `987.0`, `775.0` |
| `sugar_beet_kgha` | numeric | `scale` | `printed_primary` | Sugar beet yield (kg per hectare) | 22 | `12784.0`, `18777.0`, `12379.0` |
| `sunflower_kgha` | numeric | `scale` | `printed_primary` | Sunflower yield (kg per hectare) | 41 | `644.0`, `635.0`, `720.0` |
| `salt_kg_pc` | numeric | `scale` | `printed_agg_rate` | Salt consumption per capita (kg/person, derived) | 37 | `11.86`, `15.63`, `18.17` |
| `tobacco_kg_pc` | numeric | `scale` | `printed_agg_rate` | Manufactured tobacco consumption per capita (kg/person, derived) | 37 | `0.616`, `0.444`, `0.411` |
| `sugar_kg_pc` | numeric | `scale` | `printed_agg_rate` | Sugar consumption per capita (kg/person, derived) | 37 | `4.41`, `2.35`, `3.22` |
| `wine_L_pc` | numeric | `scale` | `printed_agg_rate` | Wine available for consumption per capita (litres/person, derived) | 37 | `12.62`, `12.44`, `12.26` |
| `rakia_L_pc` | numeric | `scale` | `printed_agg_rate` | Rakia (33 deg) consumption per capita (litres/person, derived) | 37 | `1.43`, `1.52`, `1.57` |
| `beer_L_pc` | numeric | `scale` | `printed_agg_rate` | Beer consumption per capita (litres/person, derived) | 37 | `4.59`, `1.66`, `0.25` |
| `wheat_rye_kg_pc` | numeric | `scale` | `printed_agg_rate` | Wheat, rye & maslin remaining for consumption/seed per capita (kg/person) | 37 | `292.1`, `173.4`, `138.4` |
| `maize_kg_pc` | numeric | `scale` | `printed_agg_rate` | Maize remaining for consumption/seed per capita (kg/person) | 37 | `96.8`, `79.7`, `39.2` |
| `crime_office_conv` | numeric | `scale` | `printed_primary` | Convicted crimes committed in official duty (by conviction year) | 41 | `126.0`, `187.0`, `224.0` |
| `crime_persons_conv` | numeric | `scale` | `printed_primary` | Convicted crimes against persons (by conviction year) | 41 | `2888.0`, `3072.0`, `3968.0` |
| `crime_property_conv` | numeric | `scale` | `printed_primary` | Convicted crimes against property (by conviction year) | 41 | `7607.0`, `8272.0`, `9951.0` |
| `crime_state_conv` | numeric | `scale` | `printed_primary` | Convicted crimes against State, public order & religion (by conviction year) | 41 | `471.0`, `518.0`, `846.0` |
| `crime_total_conv` | numeric | `scale` | `printed_agg_rate` | Total convicted crimes (by conviction year) | 41 | `11092.0`, `12049.0`, `14989.0` |
| `crime_office_conv_per100k` | numeric | `scale` | `printed_agg_rate` | Official-duty crimes per 100,000 inhabitants (by conviction year) | 41 | `2.57`, `3.74`, `4.39` |
| `crime_persons_conv_per100k` | numeric | `scale` | `printed_agg_rate` | Crimes against persons per 100,000 inhabitants (by conviction year) | 41 | `58.97`, `61.46`, `77.79` |
| `crime_property_conv_per100k` | numeric | `scale` | `printed_agg_rate` | Crimes against property per 100,000 inhabitants (by conviction year) | 41 | `155.34`, `165.51`, `195.08` |
| `crime_state_conv_per100k` | numeric | `scale` | `printed_agg_rate` | Crimes against State per 100,000 inhabitants (by conviction year) | 41 | `9.62`, `10.36`, `16.58` |
| `crime_total_conv_per100k` | numeric | `scale` | `printed_agg_rate` | Total convicted crimes per 100,000 inhabitants (by conviction year) | 41 | `226.51`, `241.08`, `293.84` |
| `crime_total_perp` | numeric | `scale` | `printed_agg_rate` | Total crimes with final convictions (by perpetration year; right-censored 1939-1941) | 41 | `14790.0`, `15814.0`, `15103.0` |
| `crime_total_perp_per100k` | numeric | `scale` | `printed_agg_rate` | Total crimes per 100,000 inhabitants (by perpetration year) | 41 | `302.02`, `316.41`, `296.07` |
| `flag_right_censored_perp` | numeric | `nominal` | `structural_key` | Crime perpetration series right-censored due to court lag (1=1939-1941) | 41 | `0.0`, `1.0` |
| `flag_post_1934_special_laws` | numeric | `nominal` | `structural_key` | Post-May 1934 regime / expanded special laws period (1=1934+) | 41 | `0.0`, `1.0` |
| `edu_schools_total` | numeric | `scale` | `printed_agg_rate` | Total educational institutions (all levels) | 39 | `5378.0`, `6334.0`, `7085.0` |
| `edu_students_total` | numeric | `scale` | `printed_agg_rate` | Total enrolled students (all levels) | 39 | `568629.0`, `702894.0`, `746329.0` |
| `edu_teachers_total` | numeric | `scale` | `printed_agg_rate` | Total regular teachers (all levels) | 39 | `14592.0`, `19843.0`, `21919.0` |
| `edu_university_students` | numeric | `scale` | `printed_primary` | University students (higher education) | 39 | `2380.0`, `5487.0`, `3509.0` |
| `edu_students_per_teacher` | numeric | `scale` | `printed_agg_rate` | Student-to-teacher ratio (all levels, derived) | 39 | `38.97`, `35.42`, `34.05` |
| `election_turnout_total_pct` | numeric | `scale` | `printed_agg_rate` | Parliamentary election voter turnout - total (%) | 50 | `41.2`, `50.2`, `47.4` |
| `election_turnout_urban_pct` | numeric | `scale` | `printed_agg_rate` | Parliamentary election voter turnout - urban (%) | 50 | `43.7`, `46.4`, `38.7` |
| `election_turnout_rural_pct` | numeric | `scale` | `printed_agg_rate` | Parliamentary election voter turnout - rural (%) | 50 | `40.4`, `51.3`, `49.7` |
| `election_electors_total` | numeric | `scale` | `printed_agg_rate` | Registered parliamentary electors - total (count/value) | 50 | `839605.0`, `931633.0`, `844909.0` |
| `divorces_urban` | numeric | `scale` | `printed_primary` | Orthodox divorces - urban (count) | 46 | `561.0`, `516.0`, `524.0` |
| `divorces_rural` | numeric | `scale` | `printed_primary` | Orthodox divorces - rural (count) | 46 | `851.0`, `823.0`, `763.0` |
| `divorces_total` | numeric | `scale` | `printed_agg_rate` | Orthodox divorces - total (count) | 46 | `1412.0`, `1339.0`, `1287.0` |
| `divorces_urban_per1000mar` | numeric | `scale` | `printed_agg_rate` | Orthodox divorces per 1,000 new marriages - urban | 46 | `70.4`, `69.5`, `65.6` |
| `divorces_rural_per1000mar` | numeric | `scale` | `printed_agg_rate` | Orthodox divorces per 1,000 new marriages - rural | 46 | `22.8`, `23.1`, `19.7` |
| `divorces_total_per1000mar` | numeric | `scale` | `printed_agg_rate` | Orthodox divorces per 1,000 new marriages - total | 46 | `31.1`, `27.5`, `29.1` |
| `labor_strikes_n` | numeric | `scale` | `printed_primary` | Declared labor strikes (1922-1936; 0 after 1936 ban) | 47 | `190.0`, `59.0`, `0.0` |
| `labor_strike_estab_n` | numeric | `scale` | `printed_primary` | Establishments affected by strikes (count/value) | 47 | `190.0`, `59.0`, `0.0` |
| `labor_strike_days_cal` | numeric | `scale` | `printed_primary` | Total calendar strike days | 47 | `3504.0`, `720.0`, `0.0` |
| `labor_strikers_n` | numeric | `scale` | `printed_primary` | Total participating strikers (count/value) | 47 | `15361.0`, `2640.0`, `0.0` |
| `labor_strikes_full_succ` | numeric | `scale` | `printed_primary` | Strikes ending in full success (count/value) | 47 | `27.0`, `14.0`, `0.0` |
| `labor_strikes_part_succ` | numeric | `scale` | `printed_primary` | Strikes ending in partial success (count/value) | 47 | `100.0`, `15.0`, `0.0` |
| `labor_strikes_failure` | numeric | `scale` | `printed_primary` | Strikes ending in failure (count/value) | 47 | `63.0`, `30.0`, `0.0` |
| `mig_emigrants_m` | numeric | `scale` | `printed_primary` | External emigrants: Male (1937-1941) | 57 | `12323.0`, `13209.0`, `20798.0` |
| `mig_emigrants_f` | numeric | `scale` | `printed_primary` | External emigrants: Female (1937-1941) | 57 | `8093.0`, `8540.0`, `8323.0` |
| `mig_emigrants_total` | numeric | `scale` | `printed_agg_rate` | External emigrants: Total (1937-1941) | 57 | `20416.0`, `21749.0`, `29121.0` |
| `mig_immigrants_m` | numeric | `scale` | `printed_primary` | External immigrants: Male (1937-1941) | 57 | `1153.0`, `1114.0`, `769.0` |
| `mig_immigrants_f` | numeric | `scale` | `printed_primary` | External immigrants: Female (1937-1941) | 57 | `470.0`, `547.0`, `322.0` |
| `mig_immigrants_total` | numeric | `scale` | `printed_agg_rate` | External immigrants: Total (1937-1941) | 57 | `1623.0`, `1661.0`, `1091.0` |
| `mig_net_balance` | numeric | `scale` | `printed_agg_rate` | Net external migration (immigrants minus emigrants) | 57 | `-18793.0`, `-20088.0`, `-28030.0` |
| `uni_sofia_enr_m` | numeric | `scale` | `printed_primary` | Sofia University enrolled students: Male (count/value) | 51 | `4258.0`, `5159.0`, `5415.0` |
| `uni_sofia_enr_f` | numeric | `scale` | `printed_primary` | Sofia University enrolled students: Female (count/value) | 51 | `1850.0`, `2045.0`, `2087.0` |
| `uni_sofia_enr_total` | numeric | `scale` | `printed_agg_rate` | Sofia University enrolled students: Total (count/value) | 51 | `6108.0`, `7204.0`, `7502.0` |
| `uni_sofia_grad_m` | numeric | `scale` | `printed_primary` | Sofia University graduated students: Male (count/value) | 51 | `457.0`, `523.0`, `546.0` |
| `uni_sofia_grad_f` | numeric | `scale` | `printed_primary` | Sofia University graduated students: Female (count/value) | 51 | `170.0`, `174.0`, `188.0` |
| `uni_sofia_grad_total` | numeric | `scale` | `printed_agg_rate` | Sofia University graduated students: Total (count/value) | 51 | `627.0`, `697.0`, `734.0` |
| `uni_sofia_female_pct` | numeric | `scale` | `printed_agg_rate` | Sofia University female share of enrolled (%) | 51 | `30.29`, `28.39`, `27.82` |
| `cult_newspapers_n` | numeric | `scale` | `printed_primary` | Published newspapers (1938-1941) | 58 | `531.0`, `513.0`, `522.0` |
| `cult_magazines_n` | numeric | `scale` | `printed_primary` | Published magazines/revues (1938-1941) | 58 | `381.0`, `393.0`, `404.0` |
| `cult_periodicals_total` | numeric | `scale` | `printed_agg_rate` | Total periodicals published (1938-1941) | 58 | `912.0`, `906.0`, `926.0` |
| `cult_books_bg_orig` | numeric | `scale` | `printed_primary` | Books published: Bulgarian original (1939-1941) | 59 | `2786.0`, `2659.0`, `2323.0` |
| `cult_books_bg_trans` | numeric | `scale` | `printed_primary` | Books published: Translated into Bulgarian (1939-1941) | 59 | `382.0`, `368.0`, `417.0` |
| `cult_books_foreign` | numeric | `scale` | `printed_primary` | Books published: Foreign languages (1939-1941) | 59 | `145.0`, `66.0`, `104.0` |
| `cult_books_total` | numeric | `scale` | `printed_agg_rate` | Total books published (1939-1941) | 59 | `3329.0`, `3122.0`, `2894.0` |
| `cult_books_sociology` | numeric | `scale` | `printed_primary` | Books published in Sociology (1939-1941) | 59 | `325.0`, `304.0`, `257.0` |
| `cult_theater_attendance` | numeric | `scale` | `printed_primary` | Total theater attendance (1941/42 incl. WWII territories) | 57 | `1339370.0`, `1456996.0`, `1520609.0` |
| `cult_theater_perfs` | numeric | `scale` | `printed_primary` | Total theater performances (1941/42 incl. WWII territories) | 57 | `3624.0`, `4017.0`, `4030.0` |
| `cult_theater_rev_1000lv` | numeric | `scale` | `printed_primary` | Total theater revenue (1000 nominal leva) | 57 | `19681.0`, `18877.0`, `20848.0` |
| `cult_cinemas_n` | numeric | `scale` | `printed_primary` | Operating cinemas (1941 incl. WWII territories) | 59 | `155.0`, `160.0`, `197.0` |
| `cult_cinema_films_n` | numeric | `scale` | `printed_primary` | Films screened in cinemas (1941 incl. WWII territories) | 59 | `10524.0`, `11883.0`, `13703.0` |
| `census_urban_pct` | numeric | `scale` | `printed_agg_rate` | Urban population share at census (%) | 54 | `18.8`, `19.7`, `19.8` |
| `census_literacy_pct_total` | numeric | `scale` | `printed_agg_rate` | Literacy rate — all ages, both sexes (%) | 58 | `33.51`, `44.46`, `47.86` |
| `census_literacy_pct_female` | numeric | `scale` | `printed_agg_rate` | Literacy rate — all ages, female (%) | 58 | `20.4`, `33.18`, `37.2` |
| `census_orthodox_pct` | numeric | `scale` | `printed_agg_rate` | Greek-Orthodox population share (%) | 55 | `76.86`, `78.74`, `80.64` |
| `census_bulgarian_pct` | numeric | `scale` | `printed_agg_rate` | Bulgarian nationality share (%) | 59 | `80.64`, `81.45`, `81.32` |
| `health_doctors_n` | numeric | `scale` | `printed_primary` | Registered physicians (total) | 56 | `2809.0`, `2945.0`, `3098.0` |
| `health_dentists_n` | numeric | `scale` | `printed_primary` | Registered dentists (total) | 56 | `1042.0`, `1105.0`, `1163.0` |
| `health_feldshers_n` | numeric | `scale` | `printed_primary` | Registered feldshers / paramedics (total) | 56 | `1241.0`, `1247.0`, `1193.0` |
| `health_midwives_n` | numeric | `scale` | `printed_primary` | Registered midwives (total) | 56 | `877.0`, `937.0`, `925.0` |
| `health_tb_beds_n` | numeric | `scale` | `printed_primary` | Tuberculosis sanatoria & hospital beds (count/value) | 57 | `2377.0`, `2479.0`, `2471.0` |
| `health_contag_cases` | numeric | `scale` | `printed_primary` | Cases of 8 acute contagious diseases (count/value) | 56 | `35070.0`, `36458.0`, `27013.0` |
| `health_contag_deaths` | numeric | `scale` | `printed_primary` | Deaths from 8 acute contagious diseases (count/value) | 56 | `2082.0`, `2072.0`, `1830.0` |
| `infra_rail_km` | numeric | `scale` | `printed_primary` | Standard-gauge railway network (km) | 45 | `693.04`, `1934.166`, `2337.925` |
| `infra_post_stations` | numeric | `scale` | `printed_primary` | Postal stations (1941 incl. WWII territories) | 50 | `374.0`, `575.0`, `576.0` |
| `infra_letters_1000` | numeric | `scale` | `printed_primary` | Domestic letters sent (thousands) | 50 | `26401.0`, `16431.0`, `14422.0` |
| `infra_tel_subscribers` | numeric | `scale` | `printed_primary` | Telephone subscribers (1941 incl. WWII territories) | 49 | `17212.0`, `17373.0`, `17598.0` |
| `infra_telegrams_1000` | numeric | `scale` | `printed_primary` | Domestic telegrams sent (thousands) | 50 | `1794.0`, `2421.0`, `2109.0` |
| `infra_radio_rev_1000lv` | numeric | `scale` | `printed_primary` | State radio broadcasting revenue (1000 nominal leva) | 56 | `6748.0`, `12170.0`, `15280.0` |
| `infra_radio_subs_n` | numeric | `scale` | `printed_primary` | Registered radio subscribers (end of 1941) | 61 | `109367.0` |
| `trade_imports_1000lv` | numeric | `scale` | `printed_primary` | Total imports (1000 nominal leva) | 11 | `81348.0`, `77303.0`, `90868.0` |
| `trade_exports_1000lv` | numeric | `scale` | `printed_primary` | Total exports (1000 nominal leva) | 11 | `71065.0`, `74640.0`, `91464.0` |
| `trade_imports_1000chf` | numeric | `scale` | `printed_primary` | Total imports (1000 Swiss francs — inflation-free) | 11 | `81348.0`, `77303.0`, `90868.0` |
| `trade_exports_1000chf` | numeric | `scale` | `printed_primary` | Total exports (1000 Swiss francs — inflation-free) | 11 | `71065.0`, `74640.0`, `91464.0` |
| `trade_balance_1000lv` | numeric | `scale` | `curator_derived` | Trade balance (exports minus imports, 1000 leva) | 11 | `-10283.0`, `-2663.0`, `596.0` |
| `trade_exp_per_100_imp` | numeric | `scale` | `printed_agg_rate` | Exports per 100 leva of imports (%) | 11 | `87.4`, `96.6`, `100.7` |
| `trade_germany_imp_pct` | numeric | `scale` | `printed_agg_rate` | Germany (incl. Austria) share of Bulgarian imports (%) | 57 | `58.2`, `52.0`, `65.5` |
| `trade_germany_exp_pct` | numeric | `scale` | `printed_agg_rate` | Germany (incl. Austria) share of Bulgarian exports (%) | 57 | `47.1`, `58.9`, `67.8` |
| `budget_exp_total_1000lv` | numeric | `scale` | `printed_agg_rate` | Grand total state expenditures paid (1000 nominal leva) | 55 | `260715.0`, `6273967.0`, `7170977.0` |
| `budget_exp_war_1000lv` | numeric | `scale` | `printed_primary` | Ministry of War expenditures paid (1000 nominal leva) | 55 | `53646.0`, `1584345.0`, `2143337.0` |
| `budget_exp_edu_1000lv` | numeric | `scale` | `printed_primary` | Ministry of Public Education expenditures paid (1000 nominal leva) | 55 | `26220.0`, `849387.0`, `878501.0` |
| `budget_exp_debt_1000lv` | numeric | `scale` | `printed_primary` | Public Debt Directorate expenditures paid (1000 nominal leva) | 55 | `57370.0`, `1951935.0`, `2104507.0` |
| `budget_exp_interior_1000lv` | numeric | `scale` | `printed_primary` | Interior & Public Health expenditures paid (1000 nominal leva) | 55 | `14110.0`, `457334.0`, `508592.0` |
| `budget_war_pct_reg` | numeric | `scale` | `printed_agg_rate` | Ministry of War share of regular state budget (%) | 55 | `26.04`, `25.79`, `30.26` |
| `budget_edu_pct_reg` | numeric | `scale` | `printed_agg_rate` | Ministry of Education share of regular state budget (%) | 55 | `12.73`, `13.83`, `12.4` |
| `coop_total_n` | numeric | `scale` | `printed_agg_rate` | Active cooperative societies (total) | 58 | `3306.0`, `3502.0`, `3734.0` |
| `coop_members_total` | numeric | `scale` | `printed_agg_rate` | Cooperative society members (total) | 58 | `924672.0`, `995805.0`, `1052325.0` |
| `fin_protested_bills_n` | numeric | `scale` | `printed_primary` | Protested bills of exchange (count) | 47 | `188845.0`, `199599.0`, `247528.0` |
| `fin_protested_1000lv` | numeric | `scale` | `printed_primary` | Protested bills of exchange (1000 nominal leva) | 47 | `1585034.0`, `1431896.0`, `2123416.0` |
| `fin_bankruptcies_n` | numeric | `scale` | `printed_primary` | Declared commercial bankruptcies (count) | 54 | `22.0`, `16.0`, `20.0` |
| `accidents_work_n` | numeric | `scale` | `printed_primary` | Workplace accidents (excl. State Railways) | 57 | `5880.0`, `7069.0`, `6994.0` |
| `accidents_work_fatal` | numeric | `scale` | `printed_primary` | Fatal workplace accidents (excl. State Railways) | 57 | `146.0`, `154.0`, `147.0` |
| `trade_imports_chf_pc` | numeric | `scale` | `printed_agg_rate` | Foreign trade imports per capita (Swiss francs, real/inflation-free) | 12 | `24.93`, `23.46`, `27.24` |
| `trade_exports_chf_pc` | numeric | `scale` | `printed_agg_rate` | Foreign trade exports per capita (Swiss francs, real/inflation-free) | 12 | `21.78`, `22.65`, `27.41` |
| `trade_total_chf_pc` | numeric | `scale` | `printed_agg_rate` | Total foreign trade turnover per capita (Swiss francs, real/inflation-free) | 12 | `46.71`, `46.12`, `54.65` |
| `trade_balance_1000chf` | numeric | `scale` | `curator_derived` | Foreign trade balance (1000 Swiss francs, exports minus imports) | 11 | `-10283.0`, `-2663.0`, `596.0` |
| `budget_war_to_edu_ratio` | numeric | `scale` | `printed_agg_rate` | Ratio of Ministry of War to Ministry of Education budget expenditures | 55 | `2.05`, `1.87`, `2.44` |
| `health_doctors_per_10k` | numeric | `scale` | `printed_agg_rate` | Licensed physicians (doctors) per 10,000 inhabitants | 56 | `4.56`, `4.74`, `4.95` |
| `health_dentists_per_10k` | numeric | `scale` | `printed_agg_rate` | Licensed dentists per 10,000 inhabitants | 56 | `1.69`, `1.78`, `1.86` |
| `health_midwives_per_10k` | numeric | `scale` | `printed_agg_rate` | Licensed midwives per 10,000 inhabitants | 56 | `1.43`, `1.51`, `1.48` |
| `health_tb_beds_per_100k` | numeric | `scale` | `printed_agg_rate` | Tuberculosis sanatorium/hospital beds per 100,000 inhabitants | 57 | `38.62`, `39.94`, `39.52` |
| `infra_rail_km_per_1000km2` | numeric | `scale` | `printed_agg_rate` | Railway network density (km per 1,000 sq. km; pre-1941 scope) | 45 | `7.19`, `20.08`, `22.67` |
| `infra_rail_km_per_100k_pop` | numeric | `scale` | `printed_agg_rate` | Railway length per 100,000 inhabitants (pre-1941 scope) | 45 | `21.86`, `44.27`, `43.11` |
| `infra_tel_per_10k_pop` | numeric | `scale` | `printed_agg_rate` | Telephone subscribers per 10,000 inhabitants (pre-1941 scope) | 50 | `30.41`, `30.3`, `31.3` |
| `infra_letters_pc` | numeric | `scale` | `printed_agg_rate` | Postal letters per capita (pre-1941 scope) | 51 | `6.04`, `2.83`, `2.45` |
| `coop_members_pct_pop` | numeric | `scale` | `printed_agg_rate` | Cooperative society members as % of total population | 58 | `14.79`, `15.83`, `16.62` |
| `edu_students_per_1000_pop` | numeric | `scale` | `printed_agg_rate` | Total school students per 1,000 inhabitants (pre-1941 scope) | 41 | `128.3`, `143.5`, `149.3` |
| `uni_sofia_grad_female_pct` | numeric | `scale` | `printed_agg_rate` | Female share among Sofia University graduates (%) | 51 | `27.1`, `25.0`, `25.6` |
| `urban_to_rural_birth_ratio` | numeric | `scale` | `printed_agg_rate` | Ratio of urban to rural crude birth rate | 33 | `0.787`, `0.649`, `0.716` |
| `urban_to_rural_imr_ratio` | numeric | `scale` | `printed_agg_rate` | Ratio of urban to rural infant mortality rate | 42 | `1.122`, `0.957`, `1.02` |
| `money_banknotes_dec_1000lv` | numeric | `scale` | `printed_primary` | Banknotes in circulation on Dec 31 (thousand leva) | 36 | `110788`, `1492768`, `2298619` |
| `money_coins_dec_1000lv` | numeric | `scale` | `printed_primary` | Coins in circulation on Dec 31 (thousand leva) | 48 | `136434`, `150735`, `233153` |
| `money_currency_total_dec_1000lv` | numeric | `scale` | `printed_agg_rate` | Total currency in circulation on Dec 31 = banknotes + coins (thousand leva) | 48 | `4309451`, `3759378`, `3528667` |
| `fx_chf_100_lv` | numeric | `scale` | `printed_primary` | BNB average selling rate: leva per 100 Swiss francs (gold-parity anchor) | 31 | `100.4`, `100.6`, `103.5` |
| `fx_usd_1_lv` | numeric | `scale` | `printed_primary` | BNB average selling rate: leva per 1 US dollar | 33 | `5.4`, `5.7`, `6.8` |
| `fx_gbp_1_lv` | numeric | `scale` | `printed_primary` | BNB average selling rate: leva per 1 British pound sterling | 31 | `25.4`, `26.2`, `27.9` |
| `fx_rm_100_lv` | numeric | `scale` | `printed_primary` | BNB average selling rate: leva per 100 German Reichsmarks (0.3 in 1923 hyperinflation) | 31 | `123.9`, `127.9`, `136.3` |
| `fx_frf_100_lv` | numeric | `scale` | `printed_primary` | BNB average selling rate: leva per 100 French francs | 31 | `100.4`, `100.5`, `103.5` |
| `wpi_general_1914` | numeric | `scale` | `printed_primary` | General Wholesale Price Index (1914 = 100) | 49 | `3304`, `2682`, `2211` |
| `wpi_export_1934_35` | numeric | `scale` | `printed_primary` | Export Goods Wholesale Price Index (1934/35 = 100) | 49 | `243.8`, `176.1`, `150.0` |
| `wpi_import_1934_35` | numeric | `scale` | `printed_primary` | Import Goods Wholesale Price Index (1934/35 = 100) | 49 | `137.1`, `124.9`, `106.5` |
| `terms_of_trade_export_import` | numeric | `scale` | `printed_primary` | International Terms of Trade = (wpi_export_1934_35 / wpi_import_1934_35) * 100 | 49 | `177.8`, `141.0`, `140.8` |
| `rent_2room_12city_lv` | numeric | `scale` | `printed_primary` | 12-city mean monthly rent for 2 rooms + kitchen (leva) | 52 | `43`, `1040`, `792` |
| `coal_grand_total_t` | numeric | `scale` | `printed_agg_rate` | Total coal production (metric tons; incl. briquettes/coke/slack from 1937) | 18 | `76953`, `80645`, `104886` |
| `elec_prod_total_1000kwh` | numeric | `scale` | `printed_agg_rate` | Total electricity generation by power stations (thousand kWh) | 53 | `128454`, `138104`, `140350` |
| `elec_capacity_kw` | numeric | `scale` | `printed_primary` | Installed generating capacity across all power stations (kW) | 53 | `87170`, `99785`, `101718` |
| `ind_wage_male_lv` | numeric | `scale` | `printed_primary` | Mean gross daily wage of male industrial workers (all ages, 8h day, leva) | 57 | `52.8`, `54.24`, `56.56` |
| `ind_wage_female_lv` | numeric | `scale` | `printed_primary` | Mean gross daily wage of female industrial workers (all ages, 8h day, leva) | 57 | `38.96`, `42.24`, `42.88` |
| `ind_wage_female_to_male_pct` | numeric | `scale` | `printed_agg_rate` | Female-to-male industrial daily wage ratio (%) | 57 | `73.79`, `77.88`, `75.81` |
| `welfare_ret_pensions_n` | numeric | `scale` | `printed_primary` | Number of civil retirement pensions (personal + survivor) | 47 | `27291`, `32837`, `36666` |
| `welfare_state_pensions_n` | numeric | `scale` | `printed_primary` | Number of state pensions (war/civil invalids, veterans, national) | 47 | `102755`, `100994`, `105198` |
| `welfare_socins_rev_1000lv` | numeric | `scale` | `printed_primary` | Social Insurance Fund total annual revenue (thousand leva; fiscal-start indexed through 1933/34) | 47 | `67999`, `68529`, `93962` |
| `welfare_socins_exp_1000lv` | numeric | `scale` | `printed_primary` | Social Insurance Fund total annual expenditure (thousand leva; fiscal-start indexed through 1933/34) | 47 | `40815`, `54257`, `66592` |
| `cls_conscripts_total` | numeric | `scale` | `printed_agg_rate` | Regular Compulsory Labor Service conscripts (trudovatsi) | 51 | `16320`, `16440`, `16605` |
| `cls_workdays_state_total` | numeric | `scale` | `printed_agg_rate` | Compulsory Labor Service state work-days performed | 52 | `1541736`, `1615157`, `1822284` |
| `money_banknotes_per_capita_lv` | numeric | `scale` | `printed_agg_rate` | Derived: banknotes_dec_1000_lv * 1000 / pop_mid_total (leva per capita) | 37 | `25.36`, `295.52`, `450.67` |
| `coal_kg_per_capita` | numeric | `scale` | `printed_agg_rate` | Derived: coal_grand_total_t * 1000 / pop_mid_total (kg coal per capita) | 18 | `22.02`, `22.73`, `29.11` |
| `elec_kwh_per_capita` | numeric | `scale` | `printed_agg_rate` | Derived: elec_prod_total_1000kwh * 1000 / pop_mid_total (kWh per capita) | 53 | `21.55`, `22.87`, `23.0` |

### 7.2. `01_national_time_series/tables/culture_01_periodicals_press_1938_1941.csv` (164 rows × 10 columns)
- **Matching SPSS file:** `exports/spss/01_periodicals_press_1938_1941.sav` — *Periodicals & Press by Language & Frequency (1938-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1938`, `1939`, `1940` |
| `dimension` | string | `nominal` | `structural_key` | Dimension (category/text) (text/category) | 0 | `language`, `periodicity`, `subject` |
| `category_code` | string | `nominal` | `structural_key` | Standardized category code | 0 | `bulgarian`, `foreign`, `daily` |
| `category_bg` | string | `nominal` | `structural_key` | Category label (Bulgarian, archival) | 0 | `На български език`, `На чужди езици`, `Всекидневно или 6 пъти седмично` |
| `category_en` | string | `nominal` | `structural_key` | Category label (English) | 0 | `In Bulgarian`, `In foreign languages`, `Daily or 6 times/week` |
| `newspapers` | integer | `scale` | `printed_primary` | Newspapers (count/value) (count/value) | 0 | `515`, `496`, `511` |
| `magazines` | integer | `scale` | `printed_primary` | Magazines (count/value) (count/value) | 0 | `357`, `376`, `387` |
| `total` | integer | `scale` | `printed_agg_rate` | Total (count/value) (count/value) | 0 | `872`, `898`, `811` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p766-767` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 154 | `ORIGINAL_1942_PRINT_QUIRK: Table` |

### 7.3. `01_national_time_series/tables/culture_02_books_1939_1941.csv` (48 rows × 30 columns)
- **Matching SPSS file:** `exports/spss/01_books_by_subject_language_1939_1941.sav` — *Published Books by Subject and Language (1939-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1939`, `1940`, `1941` |
| `subject_code` | string | `nominal` | `structural_key` | Book subject classification code | 0 | `general_biblio`, `philosophy_morals`, `religion_theology` |
| `is_subcategory` | integer | `nominal` | `structural_key` | Indicates breakdown subcategory row (1=Subcategory, 0=Main subject) | 0 | `0`, `1` |
| `subject_bg` | string | `nominal` | `structural_key` | Book subject (Bulgarian) | 0 | `Общи съчинения. Книжнина`, `Философия. Морал`, `Религия. Теология` |
| `subject_en` | string | `nominal` | `structural_key` | Book subject (English) | 0 | `General works. Bibliology`, `Philosophy. Morals`, `Religion. Theology` |
| `bg_original` | integer | `scale` | `printed_primary` | Books in Bulgarian: original works (count/value) | 0 | `536`, `541`, `359` |
| `bg_trans_en` | integer | `scale` | `structural_key` | Books translated into Bulgarian from English (count/value) | 0 | `0`, `2`, `7` |
| `bg_trans_gr` | integer | `scale` | `printed_primary` | Books translated into Bulgarian from Greek (count/value) | 0 | `0`, `1`, `3` |
| `bg_trans_it` | integer | `scale` | `printed_primary` | Books translated into Bulgarian from Italian (count/value) | 0 | `0`, `1`, `3` |
| `bg_trans_la` | integer | `scale` | `printed_primary` | Books translated into Bulgarian from Latin (count/value) | 0 | `0`, `1`, `9` |
| `bg_trans_de` | integer | `scale` | `printed_primary` | Books translated into Bulgarian from German (count/value) | 0 | `0`, `1`, `3` |
| `bg_trans_ru` | integer | `scale` | `printed_primary` | Books translated into Bulgarian from Russian (count/value) | 0 | `1`, `0`, `2` |
| `bg_trans_sr` | integer | `scale` | `printed_primary` | Books translated into Bulgarian from Serbian/Croatian (count/value) | 0 | `0`, `5`, `4` |
| `bg_trans_fr` | integer | `scale` | `structural_key` | Books translated into Bulgarian from French (count/value) | 0 | `0`, `4`, `1` |
| `bg_trans_other` | integer | `scale` | `printed_primary` | Books translated into Bulgarian from other languages (count/value) | 0 | `0`, `1`, `2` |
| `bg_trans_total` | integer | `scale` | `printed_agg_rate` | Books translated into Bulgarian: total (count/value) | 0 | `1`, `0`, `10` |
| `bg_total` | integer | `scale` | `printed_agg_rate` | All books published in Bulgarian (original + translated) | 0 | `537`, `541`, `360` |
| `fl_en` | integer | `scale` | `structural_key` | Foreign-language books published in Bulgaria: English (count/value) | 0 | `0`, `1`, `2` |
| `fl_am` | integer | `scale` | `printed_primary` | Foreign-language books published in Bulgaria: Armenian (count/value) | 0 | `0`, `1`, `3` |
| `fl_it` | integer | `scale` | `printed_primary` | Foreign-language books published in Bulgaria: Italian (count/value) | 0 | `0`, `2`, `1` |
| `fl_de` | integer | `scale` | `printed_primary` | Foreign-language books published in Bulgaria: German (count/value) | 0 | `3`, `5`, `8` |
| `fl_ru` | integer | `scale` | `printed_primary` | Foreign-language books published in Bulgaria: Russian (count/value) | 0 | `0`, `1`, `5` |
| `fl_fr` | integer | `scale` | `structural_key` | Foreign-language books published in Bulgaria: French (count/value) | 0 | `20`, `7`, `10` |
| `fl_tr` | integer | `scale` | `printed_primary` | Foreign-language books published in Bulgaria: Turkish (count/value) | 0 | `0`, `2`, `1` |
| `fl_other` | integer | `scale` | `printed_primary` | Foreign-language books published in Bulgaria: other languages (count/value) | 0 | `0`, `6`, `1` |
| `fl_total` | integer | `scale` | `printed_agg_rate` | Foreign-language books published in Bulgaria: total (count/value) | 0 | `23`, `15`, `22` |
| `bilingual` | integer | `scale` | `printed_primary` | Bilingual/multilingual books published in Bulgaria (count/value) | 0 | `0`, `8`, `20` |
| `grand_total` | integer | `scale` | `printed_agg_rate` | Grand total (count/value) | 0 | `560`, `556`, `382` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p768` |
| `source_note` | numeric | `scale` | `structural_key` | Archival footnote, scope caveat, or documented print quirk (count/value) | 48 | *(all blank)* |

### 7.4. `01_national_time_series/tables/culture_03_theaters_1937_1942.csv` (33 rows × 25 columns)
- **Matching SPSS file:** `exports/spss/01_theaters_1937_1942.sav` — *Theaters, Staff, Performances & Attendance (1937-1942)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `season` | string | `nominal` | `structural_key` | Theatrical or academic season (YYYY/YY) | 0 | `1937/38`, `1938/39`, `1939/40` |
| `year_end` | integer | `scale` | `structural_key` | Ending calendar year of academic year | 0 | `1938`, `1939`, `1940` |
| `ownership` | string | `nominal` | `structural_key` | Ownership (category/text) (text/category) | 0 | `state`, `regional`, `municipal` |
| `theater_type` | string | `nominal` | `structural_key` | Theater type (category/text) | 0 | `national_opera`, `national_theater`, `other_drama` |
| `theaters_n` | integer | `scale` | `printed_primary` | Theaters (count) (count/value) | 0 | `1`, `4`, `3` |
| `seats` | numeric | `scale` | `printed_primary` | Seats (count/value) (count/value) | 10 | `1126`, `1171`, `2465` |
| `attendance` | integer | `scale` | `printed_primary` | Attendance (count/value) (count/value) | 0 | `129032`, `114295`, `133232` |
| `perf_matinee` | integer | `scale` | `printed_primary` | Perf matinee (count/value) | 0 | `30`, `24`, `35` |
| `perf_evening` | integer | `scale` | `printed_primary` | Perf evening (count/value) | 0 | `153`, `144`, `135` |
| `perf_total` | integer | `scale` | `printed_agg_rate` | Perf total (count/value) | 0 | `183`, `168`, `170` |
| `new_plays_bg` | integer | `scale` | `structural_key` | New plays (Bulgarian archival) | 0 | `1`, `0`, `2` |
| `new_plays_trans` | integer | `scale` | `printed_primary` | New plays trans (count/value) | 0 | `5`, `7`, `3` |
| `new_plays_total` | integer | `scale` | `printed_agg_rate` | New plays total (count/value) | 0 | `6`, `7`, `4` |
| `staff_art_m` | integer | `scale` | `printed_primary` | Staff art male (count/value) | 0 | `108`, `118`, `121` |
| `staff_art_f` | integer | `scale` | `printed_primary` | Staff art female (count/value) | 0 | `64`, `66`, `69` |
| `staff_adm_m` | integer | `scale` | `printed_primary` | Staff administrative male (count/value) | 0 | `0`, `2`, `10` |
| `staff_adm_f` | integer | `scale` | `printed_primary` | Staff administrative female (count/value) | 0 | `0`, `4`, `5` |
| `staff_tech_m` | integer | `scale` | `printed_primary` | Staff tech male (count/value) | 0 | `0`, `83`, `85` |
| `staff_tech_f` | integer | `scale` | `printed_primary` | Staff tech female (count/value) | 0 | `0`, `11`, `12` |
| `staff_low_m` | integer | `scale` | `printed_primary` | Staff low male (count/value) | 0 | `0`, `6`, `9` |
| `staff_low_f` | integer | `scale` | `printed_primary` | Staff low female (count/value) | 0 | `0`, `14`, `15` |
| `revenue_1000_lv` | integer | `scale` | `printed_primary` | Revenue 1000 (leva) | 0 | `2861`, `2973`, `3437` |
| `avg_rev_per_perf_1000_lv` | integer | `scale` | `printed_agg_rate` | Avg rev per perf 1000 (leva) | 0 | `16`, `18`, `20` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | Includes 1941-1942 WWII-administered territories (1=Yes, 0=No) | 0 | `0`, `1` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p769` |

### 7.5. `01_national_time_series/tables/demography_01_population_1881_1942.csv` (62 rows × 16 columns)
- **Matching SPSS file:** `exports/spss/01_population_1881_1942.sav` — *National Population & Density Series (1881-1942)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1881`, `1882`, `1883` |
| `is_census_start` | integer | `nominal` | `structural_key` | Start-of-year population from regular census (1=Yes, 0=Estimated) | 0 | `0`, `1` |
| `area_km2` | numeric | `scale` | `printed_primary` | State territory area (sq. km) | 0 | `97985.1`, `96345.5`, `111836.9` |
| `pop_start_male` | integer | `scale` | `printed_primary` | Male population at start of year | 0 | `1454000`, `1482500`, `1511800` |
| `pop_start_female` | integer | `scale` | `printed_primary` | Female population at start of year | 0 | `1398600`, `1426400`, `1455000` |
| `pop_start_total` | integer | `scale` | `printed_agg_rate` | Total population at start of year | 0 | `2852600`, `2908900`, `2966800` |
| `pop_mid_male` | numeric | `scale` | `printed_primary` | Male population at mid-year | 1 | `1468300`, `1497100`, `1526750` |
| `pop_mid_female` | numeric | `scale` | `printed_primary` | Female population at mid-year | 1 | `1412500`, `1440700`, `1469650` |
| `pop_mid_total` | numeric | `scale` | `printed_agg_rate` | Total population at mid-year | 1 | `2880800`, `2937800`, `2996400` |
| `density_start_per_km2` | numeric | `scale` | `printed_agg_rate` | Population density at start of year (per sq. km) | 0 | `29.1`, `29.7`, `30.3` |
| `territory_regime` | string | `nominal` | `structural_key` | State territorial boundary regime (1881-1942) | 0 | `1881-1885_Principality_EasternRu`, `1886-1913_PostUnification_96346k`, `1914-1915_PostBucharest_111837km` |
| `territory_code` | integer | `nominal` | `structural_key` | Territorial regime code (1-6) | 0 | `1`, `2`, `3` |
| `flag_calendar_1916` | integer | `nominal` | `structural_key` | Calendar reform year 1916 (13 fewer days) | 0 | `0`, `1` |
| `flag_war_period` | integer | `nominal` | `structural_key` | War period indicator (1=War year, 0=Peace) | 0 | `0`, `1` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 59 | `Original 1942 print likely trans`, `Includes Southern Dobrudja (1108` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `SG_1942_p21_pdf43` |

### 7.6. `01_national_time_series/tables/demography_02_vital_stats_national_1890_1941.csv` (45 rows × 30 columns)
- **Matching SPSS file:** `exports/spss/01_vital_stats_national_1890_1941.sav` — *National Vital Statistics: Marriages, Births & Deaths (1890-1941*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1890`, `1898`, `1899` |
| `pop_mid_vital_scope` | integer | `scale` | `printed_primary` | Mid-year population in vital-registration territory | 0 | `3231600`, `3603000`, `3658900` |
| `marriages` | integer | `scale` | `printed_primary` | Number of marriages (national) | 0 | `29423`, `28232`, `32077` |
| `live_births_male` | integer | `scale` | `printed_primary` | Live births - male (count/value) | 0 | `58990`, `73103`, `76844` |
| `live_births_female` | integer | `scale` | `printed_primary` | Live births - female (count/value) | 0 | `53782`, `67943`, `71328` |
| `live_births_total` | integer | `scale` | `printed_agg_rate` | Live births - total (count/value) | 0 | `112772`, `141046`, `148172` |
| `stillbirths_male` | integer | `scale` | `printed_primary` | Stillbirths - male (count/value) | 0 | `191`, `499`, `508` |
| `stillbirths_female` | integer | `scale` | `printed_primary` | Stillbirths - female (count/value) | 0 | `174`, `391`, `326` |
| `stillbirths_total` | integer | `scale` | `printed_agg_rate` | Stillbirths - total (count/value) | 0 | `365`, `890`, `834` |
| `deaths_male` | integer | `scale` | `printed_primary` | Deaths - male (count/value) | 0 | `35515`, `42769`, `46498` |
| `deaths_female` | integer | `scale` | `printed_primary` | Deaths - female (count/value) | 0 | `32339`, `39956`, `43826` |
| `deaths_total` | integer | `scale` | `printed_agg_rate` | Deaths - total (count/value) | 0 | `67854`, `82725`, `90324` |
| `nat_increase_male` | integer | `scale` | `printed_agg_rate` | Natural increase - male (count/value) | 0 | `23475`, `30334`, `30346` |
| `nat_increase_female` | integer | `scale` | `printed_agg_rate` | Natural increase - female (count/value) | 0 | `21443`, `27987`, `27502` |
| `nat_increase_total` | integer | `scale` | `printed_agg_rate` | Natural increase - total (count/value) | 0 | `44918`, `58321`, `57848` |
| `marriage_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Crude marriage rate (per 1,000 inhabitants) | 0 | `9.1`, `7.8`, `8.8` |
| `birth_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Crude birth rate (live births per 1,000 inhabitants) | 0 | `34.9`, `39.2`, `40.5` |
| `death_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Crude death rate (per 1,000 inhabitants) | 0 | `21.0`, `23.0`, `24.7` |
| `nat_increase_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Natural increase rate (per 1,000 inhabitants) | 0 | `13.9`, `16.2`, `15.8` |
| `sex_ratio_live_m_per1000f` | integer | `scale` | `printed_agg_rate` | Sex ratio at birth (boys per 1,000 girls, live births) | 0 | `1097`, `1076`, `1077` |
| `sex_ratio_still_m_per1000f` | integer | `scale` | `printed_agg_rate` | Sex ratio among stillbirths (boys per 1,000 girls) | 0 | `1098`, `1276`, `1558` |
| `sex_ratio_deaths_m_per1000f` | integer | `scale` | `printed_agg_rate` | Sex ratio among deaths (men per 1,000 women) | 0 | `1098`, `1070`, `1061` |
| `stillbirth_rate_male_per1000` | numeric | `scale` | `printed_agg_rate` | Stillbirth rate - male (per 1,000 total male births) | 0 | `3.2`, `6.8`, `6.6` |
| `stillbirth_rate_female_per1000` | numeric | `scale` | `printed_agg_rate` | Stillbirth rate - female (per 1,000 total female births) | 0 | `3.2`, `5.7`, `4.6` |
| `stillbirth_rate_total_per1000` | numeric | `scale` | `printed_agg_rate` | Stillbirth rate - total (per 1,000 total births) | 0 | `3.2`, `6.3`, `5.6` |
| `territory_regime` | string | `nominal` | `structural_key` | State territorial boundary regime (1881-1942) | 0 | `1886-1913_PostUnification_96346k`, `1914-1915_PostBucharest_111837km`, `1916-1919_WWI_114425km2` |
| `flag_calendar_1916` | integer | `nominal` | `structural_key` | Calendar reform year 1916 (13 fewer days) | 0 | `0`, `1` |
| `flag_war_registration_scope` | integer | `nominal` | `structural_key` | Wartime vital registration territory differs from total state area (1913-1919) | 0 | `0`, `1` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 37 | `pop_mid_vital_scope reflects ter`, `pop_mid_vital_scope reflects ter`, `Original 1942 print gives stillb` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `SG_1942_p92-93_pdf114-115` |

### 7.7. `01_national_time_series/tables/demography_03_vital_stats_urban_rural_1913_1941.csv` (58 rows × 15 columns)
- **Matching SPSS file:** `exports/spss/01_vital_stats_urban_rural_1913_1941.sav` — *Urban vs. Rural Vital Statistics (1913-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1913`, `1914`, `1915` |
| `area_type` | string | `nominal` | `structural_key` | Settlement area type (urban / rural / total) | 0 | `rural`, `urban` |
| `pop_mid` | integer | `scale` | `printed_primary` | Population mid-year (count/value) | 0 | `3355900`, `838200`, `3406300` |
| `marriages` | integer | `scale` | `printed_primary` | Number of marriages (national) | 0 | `19599`, `4153`, `43769` |
| `live_births` | integer | `scale` | `printed_primary` | Total live births (count/value) | 0 | `90004`, `17653`, `164974` |
| `deaths` | integer | `scale` | `printed_primary` | Deaths (count/value) (count/value) | 0 | `96622`, `24878`, `71361` |
| `nat_increase` | integer | `scale` | `printed_agg_rate` | Nat increase (count/value) | 0 | `-6618`, `-7225`, `93613` |
| `marriage_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Crude marriage rate (per 1,000 inhabitants) | 0 | `5.8`, `5.0`, `12.8` |
| `birth_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Crude birth rate (live births per 1,000 inhabitants) | 0 | `26.8`, `21.1`, `48.4` |
| `death_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Crude death rate (per 1,000 inhabitants) | 0 | `28.8`, `29.7`, `20.9` |
| `nat_increase_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Natural increase rate (per 1,000 inhabitants) | 0 | `-2.0`, `-8.6`, `27.5` |
| `area_type_code` | integer | `scale` | `structural_key` | Area type code (count/value) | 0 | `2`, `1` |
| `flag_calendar_1916` | integer | `nominal` | `structural_key` | Calendar reform year 1916 (13 fewer days) | 0 | `0`, `1` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 56 | `Original 1942 print: urban (9788` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `SG_1942_p94_pdf116` |

### 7.8. `01_national_time_series/tables/demography_04_infant_mortality_1912_1941.csv` (60 rows × 17 columns)
- **Matching SPSS file:** `exports/spss/01_infant_mortality_1912_1941.sav` — *Infant Mortality & Legitimacy Series (1912-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1912`, `1923`, `1924` |
| `area_type` | string | `nominal` | `structural_key` | Settlement residence scope (urban / rural / total) | 0 | `rural`, `total`, `urban` |
| `legit_live_births` | integer | `scale` | `printed_primary` | Legitimate live births (count) | 0 | `157589`, `183583`, `25994` |
| `legit_deaths_under1m` | integer | `scale` | `printed_primary` | Legit deaths under1m (count/value) | 0 | `8057`, `9609`, `1552` |
| `legit_deaths_1m_to_1y` | integer | `scale` | `printed_primary` | Legit deaths 1m to 1y (count/value) | 0 | `12559`, `14829`, `2270` |
| `legit_deaths_under1y` | integer | `scale` | `printed_primary` | Legit deaths under1y (count/value) | 0 | `20616`, `24438`, `3822` |
| `legit_rate_under1m_per1000` | numeric | `scale` | `printed_agg_rate` | Legitimate neonatal mortality rate under 1 month (per 1,000 live births) | 0 | `51.1`, `52.3`, `59.7` |
| `legit_rate_1m_to_1y_per1000surv` | numeric | `scale` | `printed_agg_rate` | Legitimate post-neonatal mortality rate 1–11 months (per 1,000 survivors at 1 month) | 0 | `84.0`, `85.2`, `92.9` |
| `legit_rate_under1y_per1000` | numeric | `scale` | `printed_agg_rate` | Infant mortality rate - legitimate children (per 1,000 live births) | 0 | `130.8`, `133.1`, `147.0` |
| `illegit_live_births` | integer | `scale` | `printed_primary` | Illegitimate live births (count) | 0 | `797`, `1122`, `325` |
| `illegit_deaths_under1y` | integer | `scale` | `printed_primary` | Illegit deaths under1y (count/value) | 0 | `109`, `151`, `42` |
| `illegit_rate_under1y_per1000` | numeric | `scale` | `printed_agg_rate` | Infant mortality rate - illegitimate children (per 1,000 live births) | 0 | `136.8`, `134.6`, `129.2` |
| `total_live_births` | integer | `scale` | `printed_agg_rate` | Total live births (legitimate + illegitimate, count) | 0 | `158386`, `184705`, `26319` |
| `total_infant_deaths_under1y` | integer | `scale` | `printed_agg_rate` | Total infant deaths under age 1 (legitimate + illegitimate) | 0 | `20725`, `24589`, `3864` |
| `total_infant_mortality_per1000` | numeric | `scale` | `printed_agg_rate` | Combined infant mortality rate under age 1 (per 1,000 live births, derived) | 0 | `130.85`, `133.13`, `146.81` |
| `illegit_birth_share_pct` | numeric | `scale` | `printed_agg_rate` | Illegitimate live births share (% of total live births, derived) | 0 | `0.5`, `0.61`, `1.23` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `SG_1942_p128_pdf150` |

### 7.9. `01_national_time_series/tables/demography_05_suicides_1900_1941.csv` (36 rows × 16 columns)
- **Matching SPSS file:** `exports/spss/01_suicides_1900_1941.sav` — *National Suicides by Sex & Method (1900-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1900`, `1901`, `1902` |
| `suicides_male` | numeric | `scale` | `printed_primary` | Completed suicides - male (count/value) | 3 | `94`, `101`, `126` |
| `suicides_female` | numeric | `scale` | `printed_primary` | Completed suicides - female (count/value) | 3 | `31`, `35`, `36` |
| `suicides_total` | integer | `scale` | `printed_agg_rate` | Completed suicides - total (count/value) | 0 | `125`, `136`, `162` |
| `attempts_male` | numeric | `scale` | `printed_primary` | Suicide attempts - male (count/value) | 3 | `9`, `6`, `16` |
| `attempts_female` | numeric | `scale` | `printed_primary` | Suicide attempts - female (count/value) | 3 | `2`, `0`, `6` |
| `attempts_total` | integer | `scale` | `printed_agg_rate` | Suicide attempts - total (count/value) | 0 | `11`, `6`, `18` |
| `suic_and_att_male` | numeric | `scale` | `printed_primary` | Suicides and attempts combined - male (count/value) | 3 | `103`, `107`, `142` |
| `suic_and_att_female` | numeric | `scale` | `printed_primary` | Suicides and attempts combined - female (count/value) | 3 | `33`, `35`, `38` |
| `suic_and_att_total` | integer | `scale` | `printed_agg_rate` | Suicides and attempts combined - total (count/value) | 0 | `136`, `142`, `180` |
| `suic_att_rate_male_per1M` | numeric | `scale` | `printed_agg_rate` | Suicides & attempts per 1,000,000 males | 3 | `54`, `56`, `73` |
| `suic_att_rate_female_per1M` | numeric | `scale` | `printed_agg_rate` | Suicides & attempts per 1,000,000 females | 3 | `18`, `19`, `20` |
| `suic_att_rate_total_per1M` | numeric | `scale` | `printed_agg_rate` | Suicides & attempts per 1,000,000 inhabitants | 1 | `37`, `38`, `47` |
| `flag_attempts_reporting_shift_1926` | integer | `nominal` | `structural_key` | Expanded registration of non-fatal suicide attempts (1926+) | 0 | `0`, `1` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 30 | `First digit of suic_att_rate_tot`, `suic_att_rate_total_per1M blank `, `Sex breakdown unavailable (marke` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `SG_1942_p817_pdf839` |

### 7.10. `01_national_time_series/tables/demography_06_divorces_orthodox_1926_1941.csv` (16 rows × 9 columns)
- **Matching SPSS file:** `exports/spss/01_divorces_orthodox_1926_1941.sav` — *Bulgarian Orthodox Divorces (1926-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1926`, `1927`, `1928` |
| `divorces_urban` | integer | `scale` | `printed_primary` | Orthodox divorces - urban (count) | 0 | `561`, `516`, `524` |
| `divorces_rural` | integer | `scale` | `printed_primary` | Orthodox divorces - rural (count) | 0 | `851`, `823`, `763` |
| `divorces_total` | integer | `scale` | `printed_agg_rate` | Orthodox divorces - total (count) | 0 | `1412`, `1339`, `1287` |
| `divorces_urban_per1000mar` | numeric | `scale` | `printed_agg_rate` | Orthodox divorces per 1,000 new marriages - urban | 0 | `70.4`, `69.5`, `65.6` |
| `divorces_rural_per1000mar` | numeric | `scale` | `printed_agg_rate` | Orthodox divorces per 1,000 new marriages - rural | 0 | `22.8`, `23.1`, `19.7` |
| `divorces_total_per1000mar` | numeric | `scale` | `printed_agg_rate` | Orthodox divorces per 1,000 new marriages - total | 0 | `31.1`, `27.5`, `29.1` |
| `scope_note` | string | `nominal` | `structural_key` | Age or population scope note | 0 | `Eastern Orthodox population only` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `SG_1942_p106_pdf128` |

### 7.11. `01_national_time_series/tables/demography_07_external_migration_1931_1941.csv` (456 rows × 11 columns)
- **Matching SPSS file:** `exports/spss/01_external_migration_1931_1941.sav` — *External Migration by Country and Sex (1931-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `flow_type` | string | `nominal` | `structural_key` | Migration flow direction (emigrants / immigrants) | 0 | `emigrants`, `immigrants` |
| `period_type` | string | `nominal` | `structural_key` | Period granularity (annual, five_year_avg, monthly_1941) | 0 | `monthly_1941`, `annual`, `five_year_avg` |
| `period` | string | `nominal` | `structural_key` | Statistical period (year or multi-year average) | 0 | `1941-01`, `1941-02`, `1941-03` |
| `destination_origin` | string | `nominal` | `structural_key` | Destination or origin country code | 0 | `germany`, `greece`, `european_turkey` |
| `destination_origin_bg` | string | `nominal` | `structural_key` | Destination or origin country (Bulgarian) | 0 | `Германия`, `Гърция`, `Европейска Турция` |
| `destination_origin_en` | string | `nominal` | `structural_key` | Destination or origin country (English) | 0 | `Germany`, `Greece`, `European Turkey` |
| `male` | integer | `scale` | `printed_primary` | Male count (count/value) | 0 | `304`, `0`, `121` |
| `female` | integer | `scale` | `printed_primary` | Female count (count/value) | 0 | `4`, `0`, `101` |
| `total` | integer | `scale` | `printed_agg_rate` | Total count (count/value) | 0 | `308`, `0`, `222` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p136` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 304 | `1940-1941 include Austria and Pr`, `1940-1941 Slovakia only; earlier`, `Up to March 1941 Yugoslavia; Apr` |

### 7.12. `01_national_time_series/tables/economy_01_wages_1895_1941.csv` (47 rows × 10 columns)
- **Matching SPSS file:** `exports/spss/01_wages_1895_1941.sav` — *Daily Nominal & Real Wages by Occupation (1895-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1895`, `1896`, `1897` |
| `wage_worker_leva` | numeric | `scale` | `printed_primary` | Daily nominal wage - ordinary laborer (leva) | 0 | `1.78`, `1.7`, `1.73` |
| `wage_mason_leva` | numeric | `scale` | `printed_primary` | Daily nominal wage - mason (leva) | 0 | `2.91`, `2.81`, `2.68` |
| `wage_worker_idx1929_printed` | numeric | `scale` | `printed_primary` | Wage worker idx1929 printed (count/value) | 0 | `2.9`, `2.8`, `2.4` |
| `wage_mason_idx1929_printed` | numeric | `scale` | `printed_primary` | Nominal wage index - mason (1929=100) | 0 | `2.6`, `2.5`, `2.4` |
| `wage_worker_idx1929_calc` | numeric | `scale` | `curator_derived` | Nominal wage index - laborer (1929=100, recalculated without 1933 print typo) | 0 | `2.9`, `2.8`, `2.4` |
| `skill_premium_mason_to_worker` | numeric | `scale` | `printed_primary` | Labor skill premium ratio (mason wage / laborer wage) | 0 | `1.635`, `1.653`, `1.624` |
| `flag_currency_regime` | integer | `nominal` | `structural_key` | Monetary / currency regime flag (1=Gold Lev <=1915, 2=WWI/post-WWI paper 1916-23, 3=Stabilized/wartime paper >=1924) | 0 | `1`, `2`, `3` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 46 | `Original 1942 print typo: wage_w` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `SG_1942_p427_pdf449` |

### 7.13. `01_national_time_series/tables/economy_02_cost_of_living_1929_1941.csv` (13 rows × 21 columns)
- **Matching SPSS file:** `exports/spss/01_cost_of_living_1929_1941.sav` — *Cost of Living Indices by Component (1929-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1929`, `1930`, `1931` |
| `col_food_1908_12` | integer | `scale` | `printed_primary` | Col food 1908 12 (count/value) | 0 | `3367`, `2745`, `2153` |
| `col_heat_1908_12` | integer | `scale` | `printed_primary` | Col heat 1908 12 (count/value) | 0 | `2962`, `2627`, `2418` |
| `col_cloth_1908_12` | integer | `scale` | `printed_primary` | Col cloth 1908 12 (count/value) | 0 | `3420`, `3286`, `3030` |
| `col_rent_1908_12` | integer | `scale` | `printed_primary` | Col rent 1908 12 (count/value) | 0 | `3132`, `3140`, `2881` |
| `col_misc_1908_12` | integer | `scale` | `printed_primary` | Col misc 1908 12 (count/value) | 0 | `3049`, `2927`, `2925` |
| `col_total_1908_12` | integer | `scale` | `printed_agg_rate` | Cost of living index - total (1908-1912=100) | 0 | `3281`, `3001`, `2621` |
| `col_food_1914` | integer | `scale` | `printed_primary` | Col food 1914 (count/value) | 0 | `2992`, `2439`, `1913` |
| `col_heat_1914` | integer | `scale` | `printed_primary` | Col heat 1914 (count/value) | 0 | `2570`, `2280`, `2098` |
| `col_cloth_1914` | integer | `scale` | `printed_primary` | Col cloth 1914 (count/value) | 0 | `3213`, `3087`, `2846` |
| `col_rent_1914` | integer | `scale` | `printed_primary` | Col rent 1914 (count/value) | 0 | `2789`, `2797`, `2566` |
| `col_misc_1914` | integer | `scale` | `printed_primary` | Col misc 1914 (count/value) | 0 | `2376`, `2281`, `2280` |
| `col_total_1914` | integer | `scale` | `printed_agg_rate` | Cost of living index - total (1914=100) | 0 | `2941`, `2690`, `2349` |
| `col_food_1929` | numeric | `scale` | `printed_primary` | Cost of living index - food (1929=100) | 0 | `100.0`, `81.5`, `64.0` |
| `col_heat_1929` | numeric | `scale` | `printed_primary` | Col heat 1929 (count/value) | 0 | `100.0`, `88.7`, `81.6` |
| `col_cloth_1929` | numeric | `scale` | `printed_primary` | Col cloth 1929 (count/value) | 0 | `100.0`, `96.1`, `88.6` |
| `col_rent_1929` | numeric | `scale` | `printed_primary` | Col rent 1929 (count/value) | 0 | `100.0`, `100.3`, `92.0` |
| `col_misc_1929` | numeric | `scale` | `printed_primary` | Col misc 1929 (count/value) | 0 | `100.0`, `96.0`, `95.9` |
| `col_total_1929` | numeric | `scale` | `printed_agg_rate` | Cost of living index - total (1929=100) | 0 | `100.0`, `91.5`, `79.9` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 12 | `Original 1942 print discrepancy:` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `SG_1942_p587_pdf609` |

### 7.14. `01_national_time_series/tables/economy_03_crop_yields_1896_1940.csv` (41 rows × 28 columns)
- **Matching SPSS file:** `exports/spss/01_crop_yields_1896_1940.sav` — *Cereal & Industrial Crop Areas & Yields (1896-1940)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `ag_year` | string | `nominal` | `structural_key` | Agricultural harvest year (YYYY/YY) | 0 | `1896/97`, `1897/98`, `1898/99` |
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1897`, `1898`, `1899` |
| `wheat_winter_kgha` | numeric | `scale` | `printed_primary` | Wheat winter yield (kg per hectare) | 7 | `1217`, `1267`, `986` |
| `wheat_spring_kgha` | numeric | `scale` | `printed_primary` | Wheat spring yield (kg per hectare) | 7 | `972`, `1086`, `713` |
| `wheat_combined_kgha` | numeric | `scale` | `printed_primary` | Wheat combined yield (kg per hectare) | 34 | `896`, `1182`, `713` |
| `rye_winter_kgha` | numeric | `scale` | `printed_primary` | Rye winter yield (kg per hectare) | 7 | `1186`, `1155`, `1052` |
| `rye_spring_kgha` | numeric | `scale` | `printed_primary` | Rye spring yield (kg per hectare) | 7 | `885`, `859`, `798` |
| `rye_combined_kgha` | numeric | `scale` | `printed_primary` | Rye combined yield (kg per hectare) | 34 | `960`, `984`, `799` |
| `maslin_winter_kgha` | numeric | `scale` | `printed_primary` | Maslin winter yield (kg per hectare) | 7 | `1341`, `1308`, `1106` |
| `maslin_spring_kgha` | numeric | `scale` | `printed_primary` | Maslin spring yield (kg per hectare) | 7 | `1303`, `1010`, `763` |
| `maslin_combined_kgha` | numeric | `scale` | `printed_primary` | Maslin combined yield (kg per hectare) | 34 | `964`, `1260`, `1131` |
| `barley_winter_kgha` | numeric | `scale` | `printed_primary` | Barley winter yield (kg per hectare) | 7 | `1324`, `1374`, `1195` |
| `barley_spring_kgha` | numeric | `scale` | `printed_primary` | Barley spring yield (kg per hectare) | 7 | `1071`, `981`, `875` |
| `barley_combined_kgha` | numeric | `scale` | `printed_primary` | Barley combined yield (kg per hectare) | 34 | `1313`, `1316`, `677` |
| `oats_kgha` | integer | `scale` | `printed_primary` | Oats yield (kg per hectare) | 0 | `898`, `1105`, `613` |
| `millet_kgha` | integer | `scale` | `printed_primary` | Millet yield (kg per hectare) | 0 | `1684`, `1343`, `662` |
| `maize_kgha` | integer | `scale` | `printed_primary` | Maize yield (kg per hectare) | 0 | `1991`, `1939`, `1163` |
| `rice_kgha` | integer | `scale` | `printed_primary` | Rice yield (kg per hectare) | 0 | `959`, `1058`, `1392` |
| `tobacco_kgha` | integer | `scale` | `printed_primary` | Tobacco yield (kg per hectare) | 0 | `737`, `987`, `775` |
| `sugar_beet_kgha` | numeric | `scale` | `printed_primary` | Sugar beet yield (kg per hectare) | 1 | `12784`, `18777`, `12379` |
| `sunflower_kgha` | numeric | `scale` | `printed_primary` | Sunflower yield (kg per hectare) | 20 | `644`, `635`, `720` |
| `rapeseed_kgha` | integer | `scale` | `printed_primary` | Rapeseed yield (kg per hectare) | 0 | `544`, `248`, `413` |
| `cotton_seed_kgha` | numeric | `scale` | `printed_primary` | Cotton seed yield (kg per hectare) | 26 | `442`, `368`, `338` |
| `cotton_fiber_kgha` | integer | `scale` | `printed_primary` | Cotton fiber yield (kg per hectare) | 0 | `107`, `171`, `238` |
| `wheat_primary_kgha` | integer | `scale` | `printed_primary` | Wheat primary yield (kg per hectare) | 0 | `896`, `1182`, `713` |
| `flag_rice_paddy_from_1935` | integer | `nominal` | `structural_key` | Rice reporting basis flag (0=milled pre-1935, 1=unhusked paddy 1935+) | 0 | `0`, `1` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 40 | `Footnote 1: Rice yield measured ` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `SG_1942_p264_pdf286` |

### 7.15. `01_national_time_series/tables/economy_04_consumption_1911_1940.csv` (25 rows × 47 columns)
- **Matching SPSS file:** `exports/spss/01_consumption_1911_1940.sav` — *Per-Capita Consumption of Food & Goods (1911-1940)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1911`, `1917`, `1918` |
| `salt_t_prod` | integer | `scale` | `printed_primary` | Salt t prod (count/value) | 0 | `16104`, `2599`, `5366` |
| `salt_t_imp` | integer | `scale` | `printed_primary` | Salt t imp (count/value) | 0 | `35720`, `76348`, `87313` |
| `salt_t_exp` | integer | `scale` | `printed_primary` | Salt t exp (count/value) | 0 | `12`, `0`, `1` |
| `salt_t_cons` | integer | `scale` | `printed_primary` | Salt t cons (count/value) | 0 | `51812`, `78947`, `92679` |
| `tobacco_t_prod` | integer | `scale` | `printed_primary` | Tobacco t prod (count/value) | 0 | `2692`, `2401`, `2142` |
| `tobacco_t_imp` | integer | `scale` | `printed_primary` | Tobacco t imp (count/value) | 0 | `2`, `0`, `1` |
| `tobacco_t_exp` | integer | `scale` | `printed_primary` | Tobacco t exp (count/value) | 0 | `1`, `156`, `44` |
| `tobacco_t_cons` | integer | `scale` | `printed_primary` | Tobacco t cons (count/value) | 0 | `2693`, `2245`, `2098` |
| `wine_hl_prod` | integer | `scale` | `printed_primary` | Wine hl prod (count/value) | 0 | `551003`, `628291`, `627036` |
| `wine_hl_imp` | integer | `scale` | `printed_primary` | Wine hl imp (count/value) | 0 | `164`, `85`, `131` |
| `wine_hl_exp` | integer | `scale` | `printed_primary` | Wine hl exp (count/value) | 0 | `5`, `75`, `1962` |
| `wine_hl_cons` | integer | `scale` | `printed_primary` | Wine hl cons (count/value) | 0 | `551162`, `628301`, `625205` |
| `rakia_hl_prod` | integer | `scale` | `printed_primary` | Rakia hl prod (count/value) | 0 | `62577`, `76733`, `80146` |
| `rakia_hl_imp` | integer | `scale` | `printed_primary` | Rakia hl imp (count/value) | 0 | `6`, `101`, `4` |
| `rakia_hl_exp` | integer | `scale` | `printed_primary` | Rakia hl exp (count/value) | 0 | `0`, `181`, `3` |
| `rakia_hl_cons` | integer | `scale` | `printed_primary` | Rakia hl cons (count/value) | 0 | `62583`, `76653`, `80150` |
| `wheat_rye_t_prod` | integer | `scale` | `printed_primary` | Wheat rye t prod (count/value) | 0 | `1653499`, `876932`, `699341` |
| `wheat_rye_t_imp` | integer | `scale` | `printed_primary` | Wheat rye t imp (count/value) | 0 | `334`, `1014`, `7337` |
| `wheat_rye_t_exp` | integer | `scale` | `printed_primary` | Wheat rye t exp (count/value) | 0 | `377626`, `1956`, `532` |
| `wheat_rye_t_cons` | integer | `scale` | `printed_primary` | Wheat rye t cons (count/value) | 0 | `1276207`, `875990`, `706146` |
| `maize_t_prod` | integer | `scale` | `printed_primary` | Maize t prod (count/value) | 0 | `777042`, `402187`, `195671` |
| `maize_t_imp` | integer | `scale` | `printed_primary` | Maize t imp (count/value) | 0 | `770`, `1218`, `4130` |
| `maize_t_exp` | integer | `scale` | `printed_primary` | Maize t exp (count/value) | 0 | `355116`, `958`, `76` |
| `maize_t_cons` | integer | `scale` | `printed_primary` | Maize t cons (count/value) | 0 | `422696`, `402447`, `199725` |
| `beer_hl_prod` | integer | `scale` | `printed_primary` | Beer hl prod (count/value) | 0 | `220180`, `91381`, `12038` |
| `beer_hl_local_fact` | integer | `scale` | `printed_primary` | Beer hl local fact (count/value) | 0 | `199857`, `83328`, `12631` |
| `beer_hl_imp` | integer | `scale` | `printed_primary` | Beer hl imp (count/value) | 0 | `608`, `464`, `350` |
| `beer_hl_cons` | integer | `scale` | `printed_primary` | Beer hl cons (count/value) | 0 | `200465`, `83792`, `12981` |
| `spirit_hl_prod` | integer | `scale` | `printed_primary` | Spirit hl prod (count/value) | 0 | `44891`, `10495`, `5900` |
| `spirit_hl_local_fact` | integer | `scale` | `printed_primary` | Spirit hl local fact (count/value) | 0 | `41033`, `2180`, `4459` |
| `spirit_hl_imp` | integer | `scale` | `printed_primary` | Spirit hl imp (count/value) | 0 | `1825`, `380`, `167` |
| `spirit_hl_cons` | integer | `scale` | `printed_primary` | Spirit hl cons (count/value) | 0 | `42858`, `2560`, `4626` |
| `sugar_t_prod` | integer | `scale` | `printed_primary` | Sugar t prod (count/value) | 0 | `5404`, `13795`, `3260` |
| `sugar_t_local_fact` | integer | `scale` | `printed_primary` | Sugar t local fact (count/value) | 0 | `5326`, `10219`, `9568` |
| `sugar_t_imp` | integer | `scale` | `printed_primary` | Sugar t imp (count/value) | 0 | `13942`, `1674`, `6869` |
| `sugar_t_cons` | integer | `scale` | `printed_primary` | Sugar t cons (count/value) | 0 | `19268`, `11893`, `16437` |
| `pop_mid_total` | integer | `scale` | `printed_agg_rate` | Total population at mid-year | 0 | `4368900`, `5051300`, `5100500` |
| `salt_kg_pc` | numeric | `scale` | `printed_agg_rate` | Salt consumption per capita (kg/person, derived) | 0 | `11.86`, `15.63`, `18.17` |
| `tobacco_kg_pc` | numeric | `scale` | `printed_agg_rate` | Manufactured tobacco consumption per capita (kg/person, derived) | 0 | `0.616`, `0.444`, `0.411` |
| `sugar_kg_pc` | numeric | `scale` | `printed_agg_rate` | Sugar consumption per capita (kg/person, derived) | 0 | `4.41`, `2.35`, `3.22` |
| `wine_L_pc` | numeric | `scale` | `printed_agg_rate` | Wine available for consumption per capita (litres/person, derived) | 0 | `12.62`, `12.44`, `12.26` |
| `rakia_L_pc` | numeric | `scale` | `printed_agg_rate` | Rakia (33 deg) consumption per capita (litres/person, derived) | 0 | `1.43`, `1.52`, `1.57` |
| `beer_L_pc` | numeric | `scale` | `printed_agg_rate` | Beer consumption per capita (litres/person, derived) | 0 | `4.59`, `1.66`, `0.25` |
| `wheat_rye_kg_pc` | numeric | `scale` | `printed_agg_rate` | Wheat, rye & maslin remaining for consumption/seed per capita (kg/person) | 0 | `292.1`, `173.4`, `138.4` |
| `maize_kg_pc` | numeric | `scale` | `printed_agg_rate` | Maize remaining for consumption/seed per capita (kg/person) | 0 | `96.8`, `79.7`, `39.2` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `SG_1942_p600-601_pdf622-623` |

### 7.16. `01_national_time_series/tables/economy_05_state_budget_1914_1941.csv` (112 rows × 9 columns)
- **Matching SPSS file:** `exports/spss/01_state_budget_1914_1941.sav` — *State Budget Expenditures by Ministry (1914, 1936-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1914`, `1936`, `1937` |
| `budget_section` | string | `nominal` | `structural_key` | Budget section (regular_budget / railways_ports / extraordinary) | 0 | `regular_ministry`, `subtotal_regular`, `extraordinary` |
| `ministry_code` | string | `nominal` | `structural_key` | Ministry or budget institution code | 0 | `supreme_gov`, `public_debt`, `audit_office` |
| `ministry_bg` | string | `nominal` | `structural_key` | Ministry / institution (Bulgarian) | 0 | `Върховно правителство`, `Дирекция на държавните дългове`, `Върховна и областни сметни палат` |
| `ministry_en` | string | `nominal` | `structural_key` | Ministry / institution (English) | 0 | `Supreme government`, `Public Debt Directorate`, `Audit Office` |
| `paid_1000_lv` | integer | `scale` | `printed_primary` | Actual state expenditures paid (1,000 nominal leva) | 0 | `4567`, `57370`, `355` |
| `pct_of_regular` | numeric | `scale` | `printed_agg_rate` | Share of total regular state budget expenditures (%) | 0 | `2.22`, `27.85`, `0.17` |
| `flag_currency_regime` | integer | `nominal` | `structural_key` | Monetary / currency regime flag (1=Gold Lev <=1915, 2=WWI/post-WWI paper 1916-23, 3=Stabilized/wartime paper >=1924) | 0 | `1`, `3` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p664-665` |

### 7.17. `01_national_time_series/tables/economy_06_foreign_trade_1891_1941.csv` (51 rows × 13 columns)
- **Matching SPSS file:** `exports/spss/01_foreign_trade_1891_1941.sav` — *Foreign Trade of Bulgaria in Leva and Swiss Francs (1891-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1891`, `1892`, `1893` |
| `imports_tonnes` | integer | `scale` | `printed_primary` | Foreign trade imports volume (metric tonnes) | 0 | `179547`, `173622`, `218449` |
| `imports_1000_lv` | integer | `scale` | `printed_primary` | Foreign trade imports value (1,000 nominal leva) | 0 | `81348`, `77303`, `90868` |
| `imports_1000_chf` | integer | `scale` | `printed_primary` | Foreign trade imports value (1,000 Swiss francs, real/gold-parity) | 0 | `81348`, `77303`, `90868` |
| `exports_tonnes` | integer | `scale` | `printed_primary` | Foreign trade exports volume (metric tonnes) | 0 | `515534`, `545303`, `809724` |
| `exports_1000_lv` | integer | `scale` | `printed_primary` | Foreign trade exports value (1,000 nominal leva) | 0 | `71065`, `74640`, `91464` |
| `exports_1000_chf` | integer | `scale` | `printed_primary` | Foreign trade exports value (1,000 Swiss francs, real/gold-parity) | 0 | `71065`, `74640`, `91464` |
| `total_trade_1000_lv` | integer | `scale` | `printed_agg_rate` | Total foreign trade turnover (1,000 nominal leva) | 0 | `152413`, `151943`, `182332` |
| `trade_balance_1000_lv` | integer | `scale` | `curator_derived` | Foreign trade balance: exports minus imports (1,000 nominal leva) | 0 | `-10283`, `-2663`, `596` |
| `exports_per_100_imports` | numeric | `scale` | `printed_agg_rate` | Export-to-import coverage ratio (exports per 100 leva of imports) | 0 | `87.4`, `96.6`, `100.7` |
| `flag_currency_regime` | integer | `nominal` | `structural_key` | Monetary / currency regime flag (1=Gold Lev <=1915, 2=WWI/post-WWI paper 1916-23, 3=Stabilized/wartime paper >=1924) | 0 | `1`, `2`, `3` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p513` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 29 | `Pre-1913 gold lev parity (1 lev `, `Pre-1913 gold lev; ORIGINAL_1942` |

### 7.18. `01_national_time_series/tables/economy_06b_foreign_trade_partners_1937_1941.csv` (70 rows × 9 columns)
- **Matching SPSS file:** `exports/spss/01_foreign_trade_partners_1937_1941.sav` — *Bilateral Foreign Trade by Partner Country (1937-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1937`, `1938`, `1939` |
| `partner_code` | string | `nominal` | `structural_key` | Partner code (category/text) | 0 | `DEU_AUT`, `CSK_BM`, `ITA` |
| `partner_bg` | string | `nominal` | `structural_key` | Partner (Bulgarian archival) | 0 | `Германия вкл. Австрия`, `Бохемия и Моравия / Чехословашко`, `Италия` |
| `partner_en` | string | `nominal` | `structural_key` | Partner (English standardized) | 0 | `Germany incl. Austria`, `Bohemia-Moravia (Czechoslovakia `, `Italy` |
| `imports_1000_lv` | integer | `scale` | `printed_primary` | Foreign trade imports value (1,000 nominal leva) | 0 | `2901227`, `249354`, `246875` |
| `imports_pct` | numeric | `scale` | `printed_agg_rate` | Imports (%) (count/value) | 0 | `58.2`, `5.0`, `4.7` |
| `exports_1000_lv` | integer | `scale` | `printed_primary` | Foreign trade exports value (1,000 nominal leva) | 0 | `2364681`, `278968`, `210785` |
| `exports_pct` | numeric | `scale` | `printed_agg_rate` | Exports (%) (count/value) | 0 | `47.1`, `5.6`, `4.2` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p514-515` |

### 7.19. `01_national_time_series/tables/economy_07_cooperatives_1938_1941.csv` (28 rows × 9 columns)
- **Matching SPSS file:** `exports/spss/01_cooperatives_1938_1941.sav` — *Cooperative Societies and Members (1938-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1938`, `1939`, `1940` |
| `group_code` | string | `nominal` | `structural_key` | Cooperative sector code | 0 | `production`, `commerce`, `credit` |
| `group_bg` | string | `nominal` | `structural_key` | Cooperative sector (Bulgarian) | 0 | `В областта на производството`, `В областта на търговията`, `В областта на кредита (земеделск` |
| `group_en` | string | `nominal` | `structural_key` | Cooperative sector (English) | 0 | `Production cooperatives`, `Commerce / Consumer cooperatives`, `Credit cooperatives (agricultura` |
| `cooperatives_n` | integer | `scale` | `printed_primary` | Number of active cooperative societies (count/value) | 0 | `633`, `285`, `2286` |
| `members_n` | integer | `scale` | `printed_primary` | Total members of cooperative societies (count/value) | 0 | `172236`, `111942`, `473755` |
| `flag_preliminary` | integer | `nominal` | `structural_key` | Preliminary/provisional figure in source yearbook (1=Yes, 0=No) | 0 | `0`, `1` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p628` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 27 | `1941 insurance jump reflects inc` |

### 7.20. `01_national_time_series/tables/economy_08_bankruptcies_protests_1927_1941.csv` (15 rows × 7 columns)
- **Matching SPSS file:** `exports/spss/01_bankruptcies_protests_1927_1941.sav` — *Commercial Bankruptcies & Protested Bills (1927-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1927`, `1928`, `1929` |
| `protested_bills_n` | integer | `scale` | `printed_primary` | Protested bills (count) | 0 | `188845`, `199599`, `247528` |
| `protested_bills_1000_lv` | integer | `scale` | `printed_primary` | Protested bills 1000 (leva) | 0 | `1585034`, `1431896`, `2123416` |
| `bankruptcies_declared` | numeric | `scale` | `printed_primary` | Bankruptcies declared (count/value) | 7 | `22`, `16`, `20` |
| `bankruptcies_concluded` | numeric | `scale` | `printed_primary` | Bankruptcies concluded (count/value) | 7 | `46`, `33`, `56` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p792-793` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 14 | `Protested bills 1941 cover old K` |

### 7.21. `01_national_time_series/tables/economy_09_exchange_rates_money_supply_1911_1941.csv` (31 rows × 19 columns)
- **Matching SPSS file:** `exports/spss/01_economy_exchange_rates_money_supply_1911_1941.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — economy_09_*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1911`, `1912`, `1913` |
| `banknotes_dec_1000_lv` | numeric | `scale` | `printed_primary` | Banknotes dec (thousand leva) | 5 | `110788`, `1492768`, `2298619` |
| `coins_dec_1000_lv` | numeric | `scale` | `printed_primary` | Coins dec (thousand leva) | 17 | `136434`, `150735`, `233153` |
| `currency_total_dec_1000_lv` | numeric | `scale` | `printed_agg_rate` | Currency (metric tons)otal dec (thousand leva) | 17 | `4309451`, `3759378`, `3528667` |
| `fx_gbp_1_lv` | numeric | `scale` | `printed_primary` | Fx gbp 1 (leva) | 0 | `25.4`, `26.2`, `27.9` |
| `fx_bel_100_lv` | numeric | `scale` | `printed_primary` | Fx bel 100 (leva) | 4 | `100.0`, `100.1`, `102.8` |
| `fx_rm_100_lv` | numeric | `scale` | `printed_primary` | Fx rm 100 (leva) | 0 | `123.9`, `127.9`, `136.3` |
| `fx_grd_100_lv` | numeric | `scale` | `printed_primary` | Fx grd 100 (leva) | 0 | `100.9`, `101.0`, `104.7` |
| `fx_itl_100_lv` | numeric | `scale` | `printed_primary` | Fx itl 100 (leva) | 0 | `99.9`, `101.9`, `109.2` |
| `fx_ron_100_lv` | numeric | `scale` | `printed_primary` | Fx ron 100 (leva) | 9 | `134.5`, `129.5`, `103.4` |
| `fx_usd_1_lv` | numeric | `scale` | `printed_primary` | Fx usd 1 (leva) | 2 | `5.4`, `5.7`, `6.8` |
| `fx_try_1_lv` | numeric | `scale` | `printed_primary` | Fx (metric tons)ry 1 (leva) | 0 | `23.1`, `23.8`, `25.2` |
| `fx_frf_100_lv` | numeric | `scale` | `printed_primary` | Fx frf 100 (leva) | 0 | `100.4`, `100.5`, `103.5` |
| `fx_nlg_100_lv` | numeric | `scale` | `printed_primary` | Fx (count)lg 100 (leva) | 0 | `209.9`, `210.7`, `216.0` |
| `fx_sek_100_lv` | numeric | `scale` | `printed_primary` | Fx sek 100 (leva) | 4 | `183.8`, `204.1`, `265.8` |
| `fx_chf_100_lv` | numeric | `scale` | `printed_primary` | Fx chf 100 (leva) | 0 | `100.4`, `100.6`, `103.5` |
| `fx_yud_100_lv` | numeric | `scale` | `printed_primary` | Fx yud 100 (leva) | 9 | `229.4`, `248.2`, `205.5` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 28 | `German Reichsmark rate reflects `, `Belgium quoted per 100 Belgian f`, `Legal gold stabilization of the ` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1942_p605-607_pdf627-629` |

### 7.22. `01_national_time_series/tables/economy_10_wholesale_prices_rents_1914_1941.csv` (14 rows × 40 columns)
- **Matching SPSS file:** `exports/spss/01_economy_wholesale_prices_rents_1914_1941.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — economy_10_*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1914`, `1929`, `1930` |
| `wpi_plant_food_1914` | numeric | `scale` | `printed_primary` | Wholesale price index: plant food 1914 (index) | 1 | `3254`, `2377`, `1778` |
| `wpi_animal_food_1914` | numeric | `scale` | `printed_primary` | Wholesale price index: animal food 1914 (index) | 1 | `3944`, `2990`, `2382` |
| `wpi_textiles_1914` | numeric | `scale` | `printed_primary` | Wpi (metric tons)extiles 1914 | 1 | `3230`, `2707`, `2261` |
| `wpi_building_1914` | numeric | `scale` | `printed_primary` | Wholesale price index: building 1914 (index) | 1 | `2502`, `2348`, `2048` |
| `wpi_fuel_1914` | numeric | `scale` | `printed_primary` | Wholesale price index: fuel 1914 (index) | 1 | `2811`, `2685`, `2471` |
| `wpi_misc_1914` | numeric | `scale` | `printed_primary` | Wholesale price index: misc 1914 (index) | 1 | `3772`, `3447`, `3155` |
| `wpi_general_1914` | numeric | `scale` | `printed_primary` | Wholesale price index: general 1914 (index) | 1 | `3304`, `2682`, `2211` |
| `wpi_plant_food_1929` | numeric | `scale` | `printed_primary` | Wholesale price index: plant food 1929 (index) | 1 | `100.0`, `73.0`, `54.6` |
| `wpi_animal_food_1929` | numeric | `scale` | `printed_primary` | Wholesale price index: animal food 1929 (index) | 1 | `100.0`, `75.8`, `60.4` |
| `wpi_textiles_1929` | numeric | `scale` | `printed_primary` | Wpi (metric tons)extiles 1929 | 1 | `100.0`, `83.8`, `70.0` |
| `wpi_building_1929` | numeric | `scale` | `printed_primary` | Wholesale price index: building 1929 (index) | 1 | `100.0`, `93.8`, `81.9` |
| `wpi_fuel_1929` | numeric | `scale` | `printed_primary` | Wholesale price index: fuel 1929 (index) | 1 | `100.0`, `95.5`, `87.9` |
| `wpi_misc_1929` | numeric | `scale` | `printed_primary` | Wholesale price index: misc 1929 (index) | 1 | `100.0`, `91.4`, `83.6` |
| `wpi_general_1929` | numeric | `scale` | `printed_primary` | Wholesale price index: general 1929 (index) | 1 | `100.0`, `81.2`, `66.9` |
| `wpi_total_72_1934_35` | numeric | `scale` | `printed_agg_rate` | Wpi (metric tons)otal 72 1934 35 | 1 | `182.6`, `148.3`, `122.2` |
| `wpi_export_1934_35` | numeric | `scale` | `printed_primary` | Wholesale price index: export 1934 35 (index) | 1 | `243.8`, `176.1`, `150.0` |
| `wpi_import_1934_35` | numeric | `scale` | `printed_primary` | Wholesale price index: import 1934 35 (index) | 1 | `137.1`, `124.9`, `106.5` |
| `wpi_domestic_cons_1934_35` | numeric | `scale` | `printed_primary` | Wholesale price index: domestic cons 1934 35 (index) | 1 | `172.4`, `144.0`, `116.7` |
| `wpi_consumption_1934_35` | numeric | `scale` | `printed_primary` | Wholesale price index: consumption 1934 35 (index) | 1 | `188.6`, `151.0`, `123.7` |
| `wpi_investment_1934_35` | numeric | `scale` | `printed_primary` | Wholesale price index: investment 1934 35 (index) | 1 | `135.3`, `126.7`, `110.4` |
| `wpi_dom_agri_1934_35` | numeric | `scale` | `printed_primary` | Wholesale price index: dom agri 1934 35 (index) | 1 | `212.0`, `160.3`, `129.8` |
| `wpi_dom_ind_1934_35` | numeric | `scale` | `printed_primary` | Wholesale price index: dom ind 1934 35 (index) | 1 | `156.6`, `139.0`, `116.6` |
| `retail_34_1934_35` | numeric | `scale` | `printed_primary` | Retail 34 1934 35 (count/value) | 1 | `190.7`, `149.8`, `119.7` |
| `urban_col_1934_35` | numeric | `scale` | `printed_primary` | Urban col 1934 35 (count/value) | 1 | `162.2`, `148.4`, `129.6` |
| `farm_exp_grain_1934_35` | numeric | `scale` | `printed_primary` | Farm exp grain 1934 35 (count/value) | 5 | `105.6`, `101.5`, `98.5` |
| `farm_exp_tobacco_1934_35` | numeric | `scale` | `printed_primary` | Farm exp (metric tons)obacco 1934 35 | 5 | `100.3`, `101.6`, `98.4` |
| `terms_of_trade_export_import_calc` | numeric | `scale` | `curator_derived` | Terms of (metric tons)rade export import calc | 1 | `177.8`, `141.0`, `140.8` |
| `rent_1room_12city_lv` | numeric | `scale` | `printed_primary` | Rent 1room 12city (leva) | 4 | `22`, `484`, `381` |
| `rent_1room_idx_1929` | numeric | `scale` | `printed_primary` | Monthly urban housing rent: 1room idx 1929 (nominal leva) | 4 | `4.5`, `100.0`, `78.7` |
| `rent_1room_sofia_lv` | numeric | `scale` | `printed_primary` | Rent 1room sofia (leva) | 4 | `25`, `598`, `512` |
| `rent_2room_12city_lv` | numeric | `scale` | `printed_primary` | Rent 2room 12city (leva) | 4 | `43`, `1040`, `792` |
| `rent_2room_idx_1929` | numeric | `scale` | `printed_primary` | Monthly urban housing rent: 2room idx 1929 (nominal leva) | 4 | `4.1`, `100.0`, `76.2` |
| `rent_2room_sofia_lv` | numeric | `scale` | `printed_primary` | Rent 2room sofia (leva) | 4 | `53`, `1395`, `1113` |
| `rent_3room_12city_lv` | numeric | `scale` | `printed_primary` | Rent 3room 12city (leva) | 4 | `64`, `1785`, `1335` |
| `rent_3room_idx_1929` | numeric | `scale` | `printed_primary` | Monthly urban housing rent: 3room idx 1929 (nominal leva) | 4 | `3.6`, `100.0`, `74.8` |
| `rent_3room_sofia_lv` | numeric | `scale` | `printed_primary` | Rent 3room sofia (leva) | 4 | `78`, `2340`, `1775` |
| `flag_currency_regime` | integer | `nominal` | `structural_key` | Monetary / currency regime flag (1=Gold Lev <=1915, 2=WWI/post-WWI paper 1916-23, 3=Stabilized/wartime paper >=1924) | 0 | `1`, `3` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 13 | `Original 1942 print quirk on p.5` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1942_p585_590-591_pdf607_612-` |

### 7.23. `01_national_time_series/tables/economy_11_coal_electricity_1896_1941.csv` (46 rows × 27 columns)
- **Matching SPSS file:** `exports/spss/01_economy_coal_electricity_1896_1941.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — economy_11_*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1896`, `1897`, `1898` |
| `coal_lignite_state_t` | numeric | `scale` | `printed_primary` | Coal lignite state (metric tons) | 2 | `76670`, `80316`, `104293` |
| `coal_lignite_private_t` | numeric | `scale` | `printed_primary` | Coal lignite private (metric tons) | 2 | `0`, `128`, `1857` |
| `coal_lignite_total_t` | numeric | `scale` | `printed_agg_rate` | Coal lignite (metric tons)otal (metric tons) | 2 | `76670`, `80316`, `104293` |
| `coal_black_state_t` | numeric | `scale` | `printed_primary` | Coal black state (metric tons) | 2 | `283`, `329`, `493` |
| `coal_black_private_t` | numeric | `scale` | `printed_primary` | Coal black private (metric tons) | 2 | `0`, `100`, `2366` |
| `coal_black_total_t` | numeric | `scale` | `printed_agg_rate` | Coal black (metric tons)otal (metric tons) | 2 | `283`, `329`, `593` |
| `coal_anthracite_state_t` | numeric | `scale` | `printed_primary` | Coal anthracite state (metric tons) | 2 | `0`, `72`, `80` |
| `coal_anthracite_private_t` | numeric | `scale` | `printed_primary` | Coal anthracite private (metric tons) | 2 | `0`, `470`, `675` |
| `coal_anthracite_total_t` | numeric | `scale` | `printed_agg_rate` | Coal anthracite (metric tons)otal (metric tons) | 2 | `0`, `72`, `470` |
| `coal_briquettes_total_t` | numeric | `scale` | `printed_agg_rate` | Coal briquettes (metric tons)otal (metric tons) | 43 | `131509`, `189436`, `209794` |
| `coal_coke_total_t` | numeric | `scale` | `printed_agg_rate` | Coal coke (metric tons)otal (metric tons) | 43 | `4594`, `4530`, `4758` |
| `coal_slack_total_t` | numeric | `scale` | `printed_agg_rate` | Coal slack (metric tons)otal (metric tons) | 43 | `77090`, `111056`, `120432` |
| `coal_grand_total_t` | numeric | `scale` | `printed_agg_rate` | Coal grand (metric tons)otal (metric tons) | 2 | `76953`, `80645`, `104886` |
| `elec_stations_total` | numeric | `scale` | `printed_agg_rate` | Elec stations (metric tons)otal | 37 | `102`, `110`, `111` |
| `elec_stations_active` | numeric | `scale` | `printed_primary` | Elec stations active (count/value) | 37 | `102`, `110`, `111` |
| `elec_capacity_kw` | numeric | `scale` | `printed_primary` | Elec capacity (kW) | 37 | `87170`, `99785`, `101718` |
| `elec_prod_hydro_1000kwh` | numeric | `scale` | `printed_primary` | Elec prod hydro (thousand kWh) | 37 | `75333`, `89701`, `89702` |
| `elec_prod_steam_1000kwh` | numeric | `scale` | `printed_primary` | Elec prod steam (thousand kWh) | 37 | `31286`, `27452`, `31036` |
| `elec_prod_other_thermal_1000kwh` | numeric | `scale` | `printed_primary` | Elec prod other (metric tons)hermal (thousand kWh) | 37 | `20270`, `18834`, `19612` |
| `elec_prod_mixed_1000kwh` | numeric | `scale` | `printed_primary` | Elec prod mixed (thousand kWh) | 39 | `1565`, `2117`, `4553` |
| `elec_prod_total_1000kwh` | numeric | `scale` | `printed_agg_rate` | Elec prod (metric tons)otal (thousand kWh) | 37 | `128454`, `138104`, `140350` |
| `elec_sold_total_1000kwh` | numeric | `scale` | `printed_agg_rate` | Elec sold (metric tons)otal (thousand kWh) | 37 | `82405`, `88619`, `94671` |
| `elec_losses_1000kwh` | numeric | `scale` | `printed_primary` | Elec losses (thousand kWh) | 37 | `18297`, `19603`, `19964` |
| `elec_sold_value_1000_lv` | numeric | `scale` | `printed_primary` | Elec sold value (thousand leva) | 37 | `276928`, `297203`, `288899` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 43 | `From 1937 (Table 5 p.154), ligni`, `Preliminary coal data (1938); li`, `Preliminary coal data (1939).` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1942_p154_416-417_pdf176_438-` |

### 7.24. `01_national_time_series/tables/education_01_schools_1931_1942.csv` (33 rows × 15 columns)
- **Matching SPSS file:** `exports/spss/01_schools_1931_1942.sav` — *Schools, Teachers & Students by Level (1931-1942)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `school_year` | string | `nominal` | `structural_key` | Academic school year (YYYY/YY) | 0 | `1931/32`, `1932/33`, `1933/34` |
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1932`, `1933`, `1934` |
| `metric` | string | `nominal` | `structural_key` | Education count metric (schools / teachers / students) | 0 | `schools`, `teachers`, `students` |
| `kindergarten` | integer | `scale` | `printed_primary` | Kindergarten (count/value) (count/value) | 0 | `151`, `158`, `163` |
| `primary` | integer | `scale` | `printed_primary` | Primary (count/value) (count/value) | 0 | `5452`, `5508`, `5486` |
| `progymnasium` | integer | `scale` | `printed_primary` | Progymnasium (count/value) (count/value) | 0 | `1723`, `1945`, `1959` |
| `gymnasium` | integer | `scale` | `printed_primary` | Gymnasium (count/value) (count/value) | 0 | `117`, `119`, `100` |
| `special` | integer | `scale` | `printed_primary` | Special (count/value) (count/value) | 0 | `11`, `12`, `10` |
| `vocational` | integer | `scale` | `printed_primary` | Vocational (count/value) (count/value) | 0 | `315`, `322`, `324` |
| `semi_higher` | integer | `scale` | `printed_primary` | Semi higher (count/value) | 0 | `4`, `3`, `5` |
| `higher` | integer | `scale` | `printed_primary` | Higher (count/value) (count/value) | 0 | `7`, `6`, `493` |
| `special_needs` | integer | `scale` | `printed_primary` | Special needs (count/value) | 0 | `4`, `5`, `40` |
| `total` | integer | `scale` | `printed_agg_rate` | Total (count/value) (count/value) | 0 | `7784`, `8076`, `8074` |
| `flag_preliminary_1941_42` | integer | `nominal` | `structural_key` | Provisional figures flag (0=final definitive NSI data, 1=preliminary 1941/42) | 0 | `0`, `1` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `SG_1942_p729_pdf751` |

### 7.25. `01_national_time_series/tables/education_01b_schools_historical_1911_1931.csv` (12 rows × 33 columns)
- **Matching SPSS file:** `exports/spss/01_schools_historical_1911_1931.sav` — *Historical School & Enrollment Series (1911-1931)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `school_year` | string | `nominal` | `structural_key` | Academic school year (YYYY/YY) | 0 | `1911/12`, `1920/21`, `1921/22` |
| `year_end` | integer | `scale` | `structural_key` | Ending calendar year of academic year | 0 | `1912`, `1921`, `1922` |
| `schools_kindergarten` | integer | `scale` | `printed_primary` | Schools kindergarten (count/value) | 0 | `58`, `36`, `46` |
| `schools_primary` | integer | `scale` | `printed_primary` | Schools primary (count/value) | 0 | `4763`, `5482`, `5532` |
| `schools_progymnasia` | integer | `scale` | `printed_primary` | Schools progymnasia (count/value) | 0 | `300`, `528`, `1180` |
| `schools_gymnasia` | integer | `scale` | `printed_primary` | Schools gymnasia (count/value) | 0 | `114`, `139`, `150` |
| `schools_special` | integer | `scale` | `printed_primary` | Schools special (count/value) | 0 | `20`, `42`, `45` |
| `schools_vocational` | integer | `scale` | `printed_primary` | Schools vocational (count/value) | 0 | `116`, `85`, `110` |
| `schools_semi_higher` | integer | `scale` | `printed_primary` | Schools semi higher (count/value) | 0 | `2`, `16`, `15` |
| `schools_higher` | integer | `scale` | `printed_primary` | Schools higher (count/value) | 0 | `1`, `2`, `3` |
| `schools_abnormal` | integer | `scale` | `printed_primary` | Schools abnormal (count/value) | 0 | `4`, `5` |
| `schools_total` | integer | `scale` | `printed_agg_rate` | Schools total (count/value) | 0 | `5378`, `6334`, `7085` |
| `teachers_kindergarten` | integer | `scale` | `printed_primary` | Teachers kindergarten (count/value) | 0 | `69`, `45`, `54` |
| `teachers_primary` | integer | `scale` | `printed_primary` | Teachers primary (count/value) | 0 | `10681`, `13586`, `14467` |
| `teachers_progymnasia` | integer | `scale` | `printed_primary` | Teachers progymnasia (count/value) | 0 | `1939`, `2957`, `3882` |
| `teachers_gymnasia` | integer | `scale` | `printed_primary` | Teachers gymnasia (count/value) | 0 | `1354`, `2125`, `2169` |
| `teachers_special` | integer | `scale` | `printed_primary` | Teachers special (count/value) | 0 | `111`, `407`, `442` |
| `teachers_vocational` | integer | `scale` | `printed_primary` | Teachers vocational (count/value) | 0 | `345`, `413`, `563` |
| `teachers_semi_higher` | integer | `scale` | `printed_primary` | Teachers semi higher (count/value) | 0 | `13`, `131`, `125` |
| `teachers_higher` | integer | `scale` | `printed_primary` | Teachers higher (count/value) | 0 | `62`, `158`, `191` |
| `teachers_abnormal` | integer | `scale` | `printed_primary` | Teachers abnormal (count/value) | 0 | `18`, `21`, `26` |
| `teachers_total` | integer | `scale` | `printed_agg_rate` | Teachers total (count/value) | 0 | `14592`, `19843`, `21919` |
| `students_kindergarten` | integer | `scale` | `printed_primary` | Students kindergarten (count/value) | 0 | `3464`, `1987`, `2494` |
| `students_primary` | integer | `scale` | `printed_primary` | Students primary (count/value) | 0 | `474940`, `559649`, `587319` |
| `students_progymnasia` | integer | `scale` | `printed_primary` | Students progymnasia (count/value) | 0 | `51522`, `71565`, `89269` |
| `students_gymnasia` | integer | `scale` | `printed_primary` | Students gymnasia (count/value) | 0 | `28695`, `50139`, `47581` |
| `students_special` | integer | `scale` | `printed_primary` | Students special (count/value) | 0 | `1883`, `4506`, `5315` |
| `students_vocational` | integer | `scale` | `printed_primary` | Students vocational (count/value) | 0 | `5465`, `7425`, `9170` |
| `students_semi_higher` | integer | `scale` | `printed_primary` | Students semi higher (count/value) | 0 | `129`, `1988`, `1510` |
| `students_higher` | integer | `scale` | `printed_primary` | Students higher (count/value) | 0 | `2380`, `5487`, `3509` |
| `students_abnormal` | integer | `scale` | `printed_primary` | Students abnormal (count/value) | 0 | `151`, `148`, `162` |
| `students_total` | integer | `scale` | `printed_agg_rate` | Students total (count/value) | 0 | `568629`, `702894`, `746329` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1935_G27_p416`, `1931_G23_p457` |

### 7.26. `01_national_time_series/tables/education_02_sofia_university_1931_1942.csv` (132 rows × 14 columns)
- **Matching SPSS file:** `exports/spss/01_sofia_university_1931_1942.sav` — *Sofia University Students by Faculty and Sex (1931/32-1941/42)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `academic_year` | string | `nominal` | `structural_key` | Academic year (e.g. 1931/32) | 0 | `1931/32`, `1932/33`, `1933/34` |
| `year_end` | integer | `scale` | `structural_key` | Ending calendar year of academic year | 0 | `1932`, `1933`, `1934` |
| `section` | string | `nominal` | `structural_key` | Table section / breakdown dimension | 0 | `by_faculty`, `prior_occupation` |
| `category_code` | string | `nominal` | `structural_key` | Standardized category code | 0 | `hist_phil`, `phys_math`, `law` |
| `category_bg` | string | `nominal` | `structural_key` | Category label (Bulgarian, archival) | 0 | `Историко-филологически`, `Физико-математически`, `Юридически` |
| `category_en` | string | `nominal` | `structural_key` | Category label (English) | 0 | `History and Philology`, `Physics and Mathematics`, `Law` |
| `enrolled_male` | numeric | `scale` | `printed_primary` | Enrolled students at Sofia University: male (count/value) | 44 | `790`, `390`, `1611` |
| `enrolled_female` | numeric | `scale` | `printed_primary` | Enrolled students at Sofia University: female (count/value) | 44 | `1020`, `308`, `333` |
| `enrolled_total` | integer | `scale` | `printed_agg_rate` | Enrolled students at Sofia University: total (count/value) | 0 | `1810`, `698`, `1944` |
| `graduated_male` | numeric | `scale` | `printed_primary` | Graduated students at Sofia University: male (count/value) | 44 | `52`, `57`, `160` |
| `graduated_female` | numeric | `scale` | `printed_primary` | Graduated students at Sofia University: female (count/value) | 44 | `81`, `56`, `12` |
| `graduated_total` | numeric | `scale` | `printed_agg_rate` | Graduated students at Sofia University: total (count/value) | 44 | `133`, `113`, `172` |
| `flag_preliminary` | integer | `nominal` | `structural_key` | Preliminary/provisional figure in source yearbook (1=Yes, 0=No) | 0 | `0`, `1` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p750` |

### 7.27. `01_national_time_series/tables/health_01_public_health_1936_1941.csv` (6 rows × 34 columns)
- **Matching SPSS file:** `exports/spss/01_public_health_1936_1941.sav` — *Public Health Personnel, Hospitals & Beds (1936-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1936`, `1937`, `1938` |
| `doctors_state` | integer | `scale` | `printed_primary` | Doctors state (count/value) | 0 | `1395`, `1376`, `1468` |
| `doctors_municipal` | integer | `scale` | `printed_primary` | Doctors municipal (count/value) | 0 | `221`, `233`, `246` |
| `doctors_private` | integer | `scale` | `printed_primary` | Doctors private (count/value) | 0 | `1193`, `1336`, `1384` |
| `doctors_total` | integer | `scale` | `printed_agg_rate` | Doctors total (count/value) | 0 | `2809`, `2945`, `3098` |
| `dentists_total` | integer | `scale` | `printed_agg_rate` | Dentists total (count/value) | 0 | `1042`, `1105`, `1163` |
| `feldshers_state` | integer | `scale` | `printed_primary` | Feldshers state (count/value) | 0 | `525`, `495`, `471` |
| `feldshers_municipal` | integer | `scale` | `printed_primary` | Feldshers municipal (count/value) | 0 | `179`, `208`, `182` |
| `feldshers_private` | integer | `scale` | `printed_primary` | Feldshers private (count/value) | 0 | `537`, `544`, `540` |
| `feldshers_total` | integer | `scale` | `printed_agg_rate` | Feldshers total (count/value) | 0 | `1241`, `1247`, `1193` |
| `midwives_state` | integer | `scale` | `printed_primary` | Midwives state (count/value) | 0 | `174`, `167`, `192` |
| `midwives_municipal` | integer | `scale` | `printed_primary` | Midwives municipal (count/value) | 0 | `209`, `248`, `267` |
| `midwives_private` | integer | `scale` | `printed_primary` | Midwives private (count/value) | 0 | `494`, `522`, `466` |
| `midwives_total` | integer | `scale` | `printed_agg_rate` | Midwives total (count/value) | 0 | `877`, `937`, `925` |
| `tb_beds_total` | numeric | `scale` | `printed_agg_rate` | Tb beds total (count/value) | 1 | `2377`, `2479`, `2471` |
| `cases_typhus` | integer | `scale` | `printed_primary` | Cases typhus (count/value) | 0 | `207`, `160`, `91` |
| `cases_typhoid` | integer | `scale` | `printed_primary` | Cases typhoid (count/value) | 0 | `7128`, `4509`, `2911` |
| `cases_diphtheria` | integer | `scale` | `printed_primary` | Cases diphtheria (count/value) | 0 | `10025`, `9208`, `5728` |
| `cases_scarlet_fever` | integer | `scale` | `printed_primary` | Cases scarlet fever (count/value) | 0 | `2956`, `3831`, `4056` |
| `cases_dysentery` | integer | `scale` | `printed_primary` | Cases dysentery (count/value) | 0 | `235`, `1955`, `1466` |
| `cases_measles` | integer | `scale` | `printed_primary` | Cases measles (count/value) | 0 | `9073`, `11340`, `5858` |
| `cases_whooping_cough` | integer | `scale` | `printed_primary` | Cases whooping cough (count/value) | 0 | `4537`, `4618`, `5908` |
| `cases_anthrax` | integer | `scale` | `printed_primary` | Cases anthrax (count/value) | 0 | `909`, `837`, `995` |
| `cases_8_contagious_total` | integer | `scale` | `printed_agg_rate` | Cases 8 contagious total (count/value) | 0 | `35070`, `36458`, `27013` |
| `deaths_typhus` | integer | `scale` | `printed_primary` | Deaths typhus (count/value) | 0 | `25`, `17`, `12` |
| `deaths_typhoid` | integer | `scale` | `printed_primary` | Deaths typhoid (count/value) | 0 | `566`, `359`, `252` |
| `deaths_diphtheria` | integer | `scale` | `printed_primary` | Deaths diphtheria (count/value) | 0 | `818`, `733`, `488` |
| `deaths_scarlet_fever` | integer | `scale` | `printed_primary` | Deaths scarlet fever (count/value) | 0 | `280`, `472`, `514` |
| `deaths_dysentery` | integer | `scale` | `printed_primary` | Deaths dysentery (count/value) | 0 | `50`, `228`, `168` |
| `deaths_measles` | integer | `scale` | `printed_primary` | Deaths measles (count/value) | 0 | `52`, `46`, `41` |
| `deaths_whooping_cough` | integer | `scale` | `printed_primary` | Deaths whooping cough (count/value) | 0 | `223`, `166`, `283` |
| `deaths_anthrax` | integer | `scale` | `printed_primary` | Deaths anthrax (count/value) | 0 | `68`, `51`, `72` |
| `deaths_8_contagious_total` | integer | `scale` | `printed_agg_rate` | Deaths 8 contagious total (count/value) | 0 | `2082`, `2072`, `1830` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p142_143_150` |

### 7.28. `01_national_time_series/tables/infra_01_transport_comms_1888_1941.csv` (18 rows × 22 columns)
- **Matching SPSS file:** `exports/spss/01_transport_comms_1888_1941.sav` — *Railways, Postal, Telegraph & Telephone Infrastructure (1888-194*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1888`, `1911`, `1926` |
| `rail_std_total_km` | numeric | `scale` | `printed_agg_rate` | Rail std total (km) | 1 | `693.04`, `1934.166`, `2337.925` |
| `rail_std_state_km` | numeric | `scale` | `printed_primary` | Rail std state (km) | 1 | `337.523`, `1930.93`, `2297.379` |
| `rail_std_private_km` | numeric | `scale` | `printed_primary` | Rail std private (km) | 1 | `309.23`, `3.236`, `29.974` |
| `rail_narrow_km` | numeric | `scale` | `printed_primary` | Rail narrow (km) | 1 | `0.0`, `412.9`, `474.6` |
| `post_stations` | numeric | `scale` | `printed_primary` | Post stations (count/value) | 6 | `374`, `575`, `576` |
| `post_boxes` | numeric | `scale` | `printed_primary` | Post boxes (count/value) | 6 | `3333`, `3436`, `3824` |
| `post_routes_km` | numeric | `scale` | `printed_primary` | Post routes (km) | 6 | `24910`, `21480`, `21551` |
| `post_dom_letters_1000` | numeric | `scale` | `printed_primary` | Post dom letters 1000 (count/value) | 6 | `26401`, `16431`, `14422` |
| `post_dom_newspapers_1000` | numeric | `scale` | `printed_primary` | Post dom newspapers 1000 (count/value) | 6 | `23653`, `76775`, `75443` |
| `tel_stations` | numeric | `scale` | `printed_primary` | Tel stations (count/value) | 4 | `34`, `442`, `443` |
| `tel_subscribers` | numeric | `scale` | `printed_primary` | Tel subscribers (count/value) | 5 | `17212`, `17373`, `17598` |
| `tel_wire_km` | numeric | `scale` | `printed_primary` | Tel wire (km) | 4 | `11770`, `78732`, `89032` |
| `tel_local_calls_1000` | numeric | `scale` | `printed_primary` | Tel local calls 1000 (count/value) | 4 | `7126`, `49211`, `52547` |
| `tg_stations` | numeric | `scale` | `printed_primary` | Tg stations (count/value) | 6 | `374`, `512`, `509` |
| `tg_dom_sent_1000` | numeric | `scale` | `printed_primary` | Tg dom sent 1000 (count/value) | 6 | `1794`, `2421`, `2109` |
| `tg_intl_sent_1000` | numeric | `scale` | `printed_primary` | Tg intl sent 1000 (count/value) | 6 | `207`, `177`, `137` |
| `tg_intl_rec_1000` | numeric | `scale` | `printed_primary` | Tg intl rec 1000 (count/value) | 6 | `214`, `187`, `150` |
| `radio_revenue_1000lv` | numeric | `scale` | `printed_primary` | Radio revenue 1000lv (count/value) | 12 | `6748`, `12170`, `15280` |
| `radio_subscribers_end` | numeric | `scale` | `printed_primary` | Radio subscribers end (count/value) | 17 | `109367` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | Includes 1941-1942 WWII-administered territories (1=Yes, 0=No) | 0 | `0`, `1` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p487_502_504_506` |

### 7.29. `01_national_time_series/tables/justice_01_crime_1921_1941.csv` (105 rows × 22 columns)
- **Matching SPSS file:** `exports/spss/01_justice_crime_1921_1941.sav` — *01 Justice Crime 1921 1941*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1921`, `1922`, `1923` |
| `crime_group` | string | `nominal` | `structural_key` | Crime category (state, persons, property, office, total) | 0 | `state`, `persons`, `property` |
| `crimes_by_perp_year` | integer | `scale` | `printed_primary` | Crimes with final conviction, by year of perpetration | 0 | `892`, `1232`, `1235` |
| `crimes_by_conv_year` | integer | `scale` | `printed_primary` | Crimes with final conviction, by year conviction entered into force | 0 | `471`, `518`, `846` |
| `lag0_same_yr` | integer | `scale` | `printed_primary` | Convicted in same year as perpetration (lag 0) | 0 | `136`, `98`, `126` |
| `lag1_yr` | integer | `scale` | `printed_primary` | Convicted 1 year after perpetration | 0 | `157`, `238`, `331` |
| `lag2_yr` | integer | `scale` | `printed_primary` | Convicted 2 years after perpetration | 0 | `60`, `73`, `169` |
| `lag3_yr` | numeric | `scale` | `printed_primary` | Convicted 3 years after perpetration (reported 1931+) | 50 | `108`, `94`, `106` |
| `lag4_yr` | numeric | `scale` | `printed_primary` | Convicted 4 years after perpetration (reported 1931+) | 50 | `84`, `108`, `50` |
| `lag5_yr` | numeric | `scale` | `printed_primary` | Convicted 5 years after perpetration (reported 1931+) | 50 | `63`, `100`, `68` |
| `lag6_yr` | numeric | `scale` | `printed_primary` | Convicted 6 years after perpetration (reported 1931+) | 50 | `68`, `69`, `67` |
| `lag7_yr` | numeric | `scale` | `printed_primary` | Convicted 7 years after perpetration (reported 1931+) | 50 | `41`, `62`, `42` |
| `lag8_yr` | numeric | `scale` | `printed_primary` | Convicted 8 years after perpetration (reported 1931+) | 50 | `39`, `54`, `41` |
| `lag_other_yrs` | integer | `scale` | `printed_primary` | Convicted in other/earlier years (3+ yrs in 1921-1930; 9+ yrs in 1931-1941) | 0 | `118`, `109`, `220` |
| `attempts` | integer | `scale` | `printed_primary` | Criminal attempts (count/value) | 0 | `5`, `7`, `10` |
| `pop_mid_total` | integer | `scale` | `printed_agg_rate` | Mid-year population (from Module 1) | 0 | `4897000`, `4998000`, `5101100` |
| `conv_rate_per100k` | numeric | `scale` | `printed_agg_rate` | Convicted crimes per 100,000 inhabitants (by conviction year) | 0 | `9.62`, `10.36`, `16.58` |
| `perp_rate_per100k` | numeric | `scale` | `printed_agg_rate` | Crimes per 100,000 inhabitants (by perpetration year) | 0 | `18.22`, `24.65`, `24.21` |
| `flag_right_censored_perp` | integer | `nominal` | `structural_key` | Right-censored perpetration count (1=1939-1941) | 0 | `0`, `1` |
| `flag_post_1934_special_laws` | integer | `nominal` | `structural_key` | Post-May 1934 special laws period (1=1934+) | 0 | `0`, `1` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note (text/category) | 104 | `Original 1942 print discrepancy:` |
| `source_ref` | string | `nominal` | `structural_key` | Source citation (text/category) | 0 | `SG_1942_p796-797_pdf818-819` |

### 7.30. `01_national_time_series/tables/justice_02_prisons_1941.csv` (24 rows × 18 columns)
- **Matching SPSS file:** `exports/spss/01_prisons_1941.sav` — *Prison Population by Facility (31.XII.1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `snapshot_date` | string | `nominal` | `structural_key` | Statistical snapshot date (ISO 8601) | 0 | `1941-12-31` |
| `prison_code` | string | `nominal` | `structural_key` | Prison identifier code | 0 | `burgas`, `varna`, `vidin` |
| `prison_bg` | string | `nominal` | `structural_key` | Prison name (Bulgarian) | 0 | `Бургас`, `Варна`, `Видин` |
| `prison_en` | string | `nominal` | `structural_key` | Prison name (English) | 0 | `Burgas`, `Varna`, `Vidin` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | Includes 1941-1942 WWII-administered territories (1=Yes, 0=No) | 0 | `0`, `1` |
| `remand_total` | integer | `scale` | `printed_agg_rate` | Detainees held on remand / awaiting trial (count/value) | 0 | `74`, `88`, `54` |
| `convicted_hard_labor` | integer | `scale` | `printed_primary` | Convicted prisoners sentenced to rigorous imprisonment (strogi tumnichen) | 0 | `102`, `128`, `109` |
| `convicted_reclusion` | integer | `scale` | `printed_primary` | Convicted prisoners sentenced to reclusion (tumnichen) | 0 | `142`, `78`, `39` |
| `convicted_imprisonment` | integer | `scale` | `printed_primary` | Convicted prisoners sentenced to simple arrest / detention (count/value) | 0 | `10`, `2`, `0` |
| `convicted_male` | integer | `scale` | `printed_primary` | Convicted prisoners: male (count/value) | 0 | `254`, `201`, `138` |
| `convicted_female` | integer | `scale` | `printed_primary` | Convicted prisoners: female (count/value) | 0 | `0`, `7`, `10` |
| `convicted_total` | integer | `scale` | `printed_agg_rate` | Convicted prisoners: total (count/value) | 0 | `254`, `208`, `148` |
| `all_male_adult` | integer | `scale` | `printed_primary` | All prisoners (remand + convicted): adult males | 0 | `314`, `283`, `187` |
| `all_male_minor` | integer | `scale` | `printed_primary` | All prisoners (remand + convicted): minor males | 0 | `14`, `3`, `0` |
| `all_female_adult` | integer | `scale` | `printed_primary` | All prisoners (remand + convicted): adult females | 0 | `0`, `9`, `15` |
| `all_female_minor` | integer | `scale` | `printed_primary` | All prisoners (remand + convicted): minor females | 0 | `0`, `1`, `3` |
| `grand_total` | integer | `scale` | `printed_agg_rate` | Grand total (count/value) | 0 | `328`, `296`, `202` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p814-815` |

### 7.31. `01_national_time_series/tables/labor_01_strikes_1922_1936.csv` (15 rows × 28 columns)
- **Matching SPSS file:** `exports/spss/01_labor_strikes_1922_1936.sav` — *Labor Strikes in the Kingdom of Bulgaria (1922-1936)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1922`, `1923`, `1924` |
| `strikes_declared` | integer | `scale` | `printed_primary` | Labor strikes declared (count) | 0 | `190`, `59`, `0` |
| `establishments_affected` | integer | `scale` | `printed_primary` | Establishments affected by strikes (count) | 0 | `190`, `59`, `0` |
| `strike_days_calendar` | numeric | `scale` | `printed_primary` | Duration of strikes (calendar days) | 0 | `3504.0`, `720.0`, `0.0` |
| `strike_days_work` | numeric | `scale` | `printed_primary` | Duration of strikes (working days) | 4 | `0.0`, `276.0`, `95.0` |
| `workers_in_estab` | integer | `scale` | `printed_primary` | Total workers employed in strike-affected establishments (count/value) | 0 | `16609`, `4073`, `0` |
| `strikers_total` | integer | `scale` | `printed_agg_rate` | Total striking workers (count/value) | 0 | `15361`, `2640`, `0` |
| `non_strikers_stopped` | numeric | `scale` | `printed_primary` | Non-striking workers forced to stop work (count/value) | 4 | `0`, `32`, `22` |
| `full_success_strikes` | integer | `scale` | `printed_primary` | Strikes ending in full worker success (count) | 0 | `27`, `14`, `0` |
| `full_success_estab` | integer | `scale` | `printed_primary` | Establishments in full-success strikes (count/value) | 0 | `27`, `14`, `0` |
| `full_success_strikers_start` | integer | `scale` | `printed_primary` | Strikers at start of full-success strikes (count/value) | 0 | `1164`, `181`, `0` |
| `full_success_strikers_end` | numeric | `scale` | `printed_primary` | Strikers at end of full-success strikes (count/value) | 6 | `0`, `133`, `142` |
| `full_success_lost_days` | numeric | `scale` | `printed_primary` | Working days lost in full-success strikes | 2 | `0`, `192`, `515` |
| `full_success_lost_lv` | numeric | `scale` | `printed_primary` | Wages lost in full-success strikes (nominal leva) | 2 | `0`, `9000`, `43675` |
| `partial_success_strikes` | integer | `scale` | `printed_primary` | Strikes ending in partial success / compromise (count) | 0 | `100`, `15`, `0` |
| `partial_success_estab` | numeric | `scale` | `printed_primary` | Establishments in partial-success strikes (count/value) | 1 | `100`, `15`, `0` |
| `partial_success_strikers_start` | integer | `scale` | `printed_primary` | Strikers at start of partial-success strikes (count/value) | 0 | `13018`, `1100`, `0` |
| `partial_success_strikers_end` | numeric | `scale` | `printed_primary` | Strikers at end of partial-success strikes (count/value) | 4 | `0`, `49`, `14216` |
| `partial_success_lost_days` | numeric | `scale` | `printed_primary` | Working days lost in partial-success strikes | 2 | `0`, `213`, `271` |
| `partial_success_lost_lv` | numeric | `scale` | `printed_primary` | Wages lost in partial-success strikes (nominal leva) | 2 | `0`, `6545`, `10550` |
| `failure_strikes` | integer | `scale` | `printed_primary` | Strikes ending in worker failure (count) | 0 | `63`, `30`, `0` |
| `failure_estab` | integer | `scale` | `printed_primary` | Establishments in failed strikes (count/value) | 0 | `63`, `30`, `0` |
| `failure_strikers_start` | integer | `scale` | `printed_primary` | Strikers at start of failed strikes (count/value) | 0 | `972`, `1231`, `0` |
| `failure_strikers_end` | numeric | `scale` | `printed_primary` | Strikers at end of failed strikes (count/value) | 4 | `0`, `370`, `430` |
| `failure_lost_days` | numeric | `scale` | `printed_primary` | Working days lost in failed strikes | 2 | `0.0`, `1806.0`, `56733.0` |
| `failure_lost_lv` | numeric | `scale` | `printed_primary` | Wages lost in failed strikes (nominal leva) | 2 | `0`, `119530`, `2519626` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1931_G23_p252-253`, `1931_G23_p252_fn18`, `1935_G27_p180-181` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 0 | `Total lost wages across all 190 `, `Total lost wages across all 59 e`, `Footnote 18 explicitly states: N` |

### 7.32. `01_national_time_series/tables/labor_02_work_accidents_1937_1941.csv` (9 rows × 15 columns)
- **Matching SPSS file:** `exports/spss/01_work_accidents_1937_1941.sav` — *Workplace Accidents by Outcome & Severity (1937-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1937`, `1938`, `1939` |
| `includes_state_railways` | integer | `nominal` | `printed_primary` | Includes state railways (count/value) | 0 | `0`, `1` |
| `accidents_total` | integer | `scale` | `printed_agg_rate` | Accidents total (count/value) | 0 | `5880`, `7069`, `7644` |
| `nature_death` | integer | `scale` | `printed_primary` | Nature death (count/value) | 0 | `105`, `99`, `106` |
| `nature_severe_injury` | integer | `scale` | `printed_primary` | Nature severe injury (count/value) | 0 | `517`, `713`, `752` |
| `nature_light_injury` | integer | `scale` | `printed_primary` | Nature light injury (count/value) | 0 | `5257`, `6250`, `6779` |
| `nature_illness` | integer | `scale` | `printed_primary` | Nature illness (count/value) | 0 | `1`, `7`, `2` |
| `lost_work_days` | integer | `scale` | `printed_primary` | Total lost work days from accidents (days) | 0 | `84947`, `108940`, `117960` |
| `lost_wages_lv` | integer | `scale` | `printed_primary` | Lost wages (leva) | 0 | `3995127`, `5443495`, `6094048` |
| `outcome_death` | integer | `scale` | `printed_primary` | Outcome death (count/value) | 0 | `146`, `154`, `162` |
| `outcome_full_incapacity` | integer | `scale` | `printed_primary` | Outcome full incapacity (count/value) | 0 | `9`, `4`, `6` |
| `outcome_partial_incapacity` | integer | `scale` | `printed_primary` | Outcome partial incapacity (count/value) | 0 | `69`, `129`, `136` |
| `outcome_full_recovery` | integer | `scale` | `printed_primary` | Outcome full recovery (count/value) | 0 | `5656`, `6782`, `7342` |
| `outcome_unspecified` | integer | `scale` | `printed_primary` | Outcome unspecified (count/value) | 0 | `0`, `49` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p441` |

### 7.33. `01_national_time_series/tables/labor_03_industrial_wages_sex_age_1937_1941.csv` (5 rows × 23 columns)
- **Matching SPSS file:** `exports/spss/01_labor_industrial_wages_sex_age_1937_1941.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — labor_03_in*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1937`, `1938`, `1939` |
| `wage_over18_male_lv` | numeric | `scale` | `printed_primary` | Wage over18 male (leva) | 0 | `54.88`, `56.48`, `58.64` |
| `wage_over18_female_lv` | numeric | `scale` | `printed_primary` | Wage over18 female (leva) | 0 | `40.88`, `43.68`, `43.52` |
| `wage_over18_total_lv` | numeric | `scale` | `printed_agg_rate` | Wage over18 (metric tons)otal (leva) | 0 | `47.2`, `49.52`, `50.48` |
| `wage_under18_male_lv` | numeric | `scale` | `printed_primary` | Wage under18 male (leva) | 0 | `27.68`, `27.04`, `28.88` |
| `wage_under18_female_lv` | numeric | `scale` | `printed_primary` | Wage under18 female (leva) | 0 | `27.52`, `30.8`, `31.84` |
| `wage_under18_total_lv` | numeric | `scale` | `printed_agg_rate` | Wage under18 (metric tons)otal (leva) | 0 | `27.6`, `29.52`, `30.88` |
| `wage_all_male_lv` | numeric | `scale` | `printed_primary` | Wage all male (leva) | 0 | `52.8`, `54.24`, `56.56` |
| `wage_all_female_lv` | numeric | `scale` | `printed_primary` | Wage all female (leva) | 0 | `38.96`, `42.24`, `42.88` |
| `wage_all_total_lv` | numeric | `scale` | `printed_agg_rate` | Wage all (metric tons)otal (leva) | 0 | `44.88`, `47.52`, `49.04` |
| `wage_coal_time_male_lv` | numeric | `scale` | `printed_primary` | Wage coal (metric tons)ime male (leva) | 0 | `54.8`, `56.24`, `63.92` |
| `wage_coal_piece_male_lv` | numeric | `scale` | `printed_primary` | Wage coal piece male (leva) | 0 | `71.41`, `66.98`, `78.14` |
| `wage_metallurgy_male_lv` | numeric | `scale` | `printed_primary` | Wage metallurgy male (leva) | 0 | `58.96`, `59.44`, `59.12` |
| `wage_cotton_male_lv` | numeric | `scale` | `printed_primary` | Wage cotton male (leva) | 0 | `50.24`, `53.36`, `55.28` |
| `wage_cotton_female_lv` | numeric | `scale` | `printed_primary` | Wage cotton female (leva) | 0 | `35.44`, `40.16`, `39.84` |
| `wage_cotton_total_lv` | numeric | `scale` | `printed_agg_rate` | Wage cotton (metric tons)otal (leva) | 0 | `38.64`, `43.04`, `43.28` |
| `wage_tobacco_wh_male_lv` | numeric | `scale` | `printed_primary` | Wage (metric tons)obacco wh male (leva) | 0 | `46.48`, `68.88`, `70.08` |
| `wage_tobacco_wh_female_lv` | numeric | `scale` | `printed_primary` | Wage (metric tons)obacco wh female (leva) | 0 | `47.76`, `51.44`, `53.36` |
| `wage_tobacco_wh_total_lv` | numeric | `scale` | `printed_agg_rate` | Wage (metric tons)obacco wh (metric tons)otal (leva) | 0 | `52.4`, `56.16`, `58.72` |
| `female_to_male_wage_pct_all` | numeric | `scale` | `printed_agg_rate` | Female (metric tons)o male wage (%) all | 0 | `73.79`, `77.88`, `75.81` |
| `female_to_male_wage_pct_over18` | numeric | `scale` | `printed_agg_rate` | Female (metric tons)o male wage (%) over18 | 0 | `74.49`, `77.34`, `74.22` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 3 | `Tobacco warehouses total (52.40)`, `July 1941 observed industrial sa` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1942_p418_420_425-426_pdf440_` |

### 7.34. `01_national_time_series/tables/politics_01_elections_1903_1940.csv` (15 rows × 22 columns)
- **Matching SPSS file:** `exports/spss/01_elections_1903_1940.sav` — *National Parliamentary Elections & Turnout (1903-1940)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `election_date` | string | `nominal` | `structural_key` | Parliamentary election date (YYYY-MM-DD) | 0 | `19.X.1903`, `25.V.1908`, `5.VI.1911` |
| `year` | integer | `scale` | `structural_key` | Calendar year (YYYY) | 0 | `1903`, `1908`, `1911` |
| `assembly` | string | `nominal` | `structural_key` | Ordinary National Assembly (X-XXIII) | 0 | `XIII`, `XIV`, `V Grand` |
| `deputies` | integer | `scale` | `printed_primary` | Deputies (count/value) (count/value) | 0 | `189`, `203`, `426` |
| `voters_urban` | integer | `scale` | `printed_primary` | Voters urban (count/value) | 0 | `81875`, `96097`, `100589` |
| `voters_rural` | integer | `scale` | `printed_primary` | Voters rural (count/value) | 0 | `263807`, `371510`, `456193` |
| `voters_total` | integer | `scale` | `printed_agg_rate` | Voters total (count/value) | 0 | `345682`, `467607`, `556782` |
| `electors_urban` | integer | `scale` | `printed_primary` | Electors urban (count/value) | 0 | `187235`, `207302`, `222768` |
| `electors_rural` | integer | `scale` | `printed_primary` | Electors rural (count/value) | 0 | `652370`, `724331`, `808042` |
| `electors_total` | integer | `scale` | `printed_agg_rate` | Electors total (count/value) | 0 | `839605`, `931633`, `1030810` |
| `sections` | integer | `scale` | `printed_primary` | Sections (count/value) (count/value) | 0 | `374`, `399`, `2252` |
| `pop_urban` | integer | `scale` | `printed_primary` | Population urban (count/value) | 0 | `780440`, `822998`, `883728` |
| `pop_rural` | integer | `scale` | `printed_primary` | Population rural (count/value) | 0 | `3081810`, `3341439`, `3500731` |
| `pop_total` | integer | `scale` | `printed_agg_rate` | Population total (count/value) | 0 | `3862250`, `4164437`, `4384459` |
| `electors_per_deputy` | integer | `scale` | `printed_agg_rate` | Registered electors per parliamentary deputy (ratio) | 0 | `4442`, `4589`, `2420` |
| `turnout_urban_pct` | numeric | `scale` | `printed_agg_rate` | Turnout urban (%) | 0 | `43.7`, `46.4`, `45.2` |
| `turnout_rural_pct` | numeric | `scale` | `printed_agg_rate` | Turnout rural (%) | 0 | `40.4`, `51.3`, `56.5` |
| `turnout_total_pct` | numeric | `scale` | `printed_agg_rate` | Turnout total (%) | 0 | `41.2`, `50.2`, `54.0` |
| `pop_per_section` | integer | `scale` | `printed_agg_rate` | Population per electoral voting section (persons/section) | 0 | `10327`, `10437`, `1947` |
| `electors_per_section` | integer | `scale` | `printed_agg_rate` | Registered electors per voting section (electors/section) | 0 | `2245`, `2335`, `458` |
| `flag_women_suffrage_partial` | integer | `nominal` | `structural_key` | Partial female suffrage flag (0=male-only, 1=married/widowed/divorced women 1938+) | 0 | `0`, `1` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `SG_1942_p776_pdf798` |

### 7.35. `01_national_time_series/tables/state_01_pensions_social_insurance_1926_1941.csv` (16 rows × 41 columns)
- **Matching SPSS file:** `exports/spss/01_state_pensions_social_insurance_1926_1941.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — state_01_pe*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1926`, `1927`, `1928` |
| `socins_fiscal_period` | string | `nominal` | `structural_key` | Socins fiscal period (category/text) | 1 | `1926/27`, `1927/28`, `1928/29` |
| `ret_pensions_n` | numeric | `scale` | `printed_primary` | Ret pensions (count) | 1 | `27291`, `32837`, `36666` |
| `ret_pensions_1000_lv` | numeric | `scale` | `printed_primary` | Ret pensions (thousand leva) | 1 | `573712`, `698264`, `777940` |
| `state_war_invalid_n` | numeric | `scale` | `printed_primary` | State war invalid (count) | 1 | `99621`, `97764`, `101891` |
| `state_war_invalid_1000_lv` | numeric | `scale` | `printed_primary` | State war invalid (thousand leva) | 1 | `365796`, `355589`, `378667` |
| `state_civil_invalid_n` | numeric | `scale` | `printed_primary` | State civil invalid (count) | 1 | `1627`, `1758`, `1890` |
| `state_civil_invalid_1000_lv` | numeric | `scale` | `printed_primary` | State civil invalid (thousand leva) | 1 | `5327`, `5900`, `11024` |
| `state_veteran_n` | numeric | `scale` | `printed_primary` | State veteran (count) | 1 | `1337`, `1301`, `1250` |
| `state_veteran_1000_lv` | numeric | `scale` | `printed_primary` | State veteran (thousand leva) | 1 | `19019`, `18366`, `17386` |
| `state_national_n` | numeric | `scale` | `printed_primary` | State (count)ational (count) | 1 | `127`, `130`, `128` |
| `state_national_1000_lv` | numeric | `scale` | `printed_primary` | State (count)ational (thousand leva) | 1 | `2040`, `2075`, `2255` |
| `state_invalid_other_n` | numeric | `scale` | `printed_primary` | State invalid other (count) | 1 | `43`, `41`, `39` |
| `state_invalid_other_1000_lv` | numeric | `scale` | `printed_primary` | State invalid other (thousand leva) | 1 | `567`, `542`, `523` |
| `state_pensions_total_n` | numeric | `scale` | `printed_agg_rate` | State pensions (metric tons)otal (count) | 1 | `102755`, `100994`, `105198` |
| `state_pensions_total_1000_lv` | numeric | `scale` | `printed_agg_rate` | State pensions (metric tons)otal (thousand leva) | 1 | `392749`, `382472`, `409855` |
| `socins_pensions_personal_n` | numeric | `scale` | `printed_primary` | Socins pensions personal (count) | 2 | `392`, `488`, `590` |
| `socins_pensions_personal_1000_lv` | numeric | `scale` | `printed_primary` | Socins pensions personal (thousand leva) | 2 | `1138`, `1566`, `5377` |
| `socins_pensions_survivor_n` | numeric | `scale` | `printed_primary` | Socins pensions survivor (count) | 2 | `323`, `410`, `464` |
| `socins_pensions_survivor_1000_lv` | numeric | `scale` | `printed_primary` | Socins pensions survivor (thousand leva) | 2 | `1436`, `1977`, `6860` |
| `socins_contrib_accident_1000_lv` | numeric | `scale` | `printed_primary` | Socins contrib accident (thousand leva) | 1 | `135`, `245`, `2735` |
| `socins_contrib_illness_maternity_1000_lv` | numeric | `scale` | `printed_primary` | Socins contrib illness maternity (thousand leva) | 1 | `29523`, `29471`, `40811` |
| `socins_contrib_invalidity_oldage_1000_lv` | numeric | `scale` | `printed_primary` | Socins contrib invalidity oldage (thousand leva) | 1 | `26680`, `27065`, `35611` |
| `socins_contrib_unemployment_1000_lv` | numeric | `scale` | `printed_primary` | Socins contrib unemployment (thousand leva) | 1 | `8773`, `9343`, `12788` |
| `socins_contrib_total_1000_lv` | numeric | `scale` | `printed_agg_rate` | Socins contrib (metric tons)otal (thousand leva) | 1 | `65111`, `66124`, `91945` |
| `socins_state_subsidy_1000_lv` | numeric | `scale` | `printed_primary` | Socins state subsidy (thousand leva) | 1 | `0`, `32000`, `11500` |
| `socins_capital_interest_1000_lv` | numeric | `scale` | `printed_primary` | Socins capital interest (thousand leva) | 5 | `23985`, `29921`, `32709` |
| `socins_other_rev_1000_lv` | numeric | `scale` | `printed_primary` | Socins other rev (thousand leva) | 1 | `2888`, `2405`, `2017` |
| `socins_rev_total_1000_lv` | numeric | `scale` | `printed_agg_rate` | Socins rev (metric tons)otal (thousand leva) | 1 | `67999`, `68529`, `93962` |
| `socins_exp_med_accident_1000_lv` | numeric | `scale` | `printed_primary` | Socins exp med accident (thousand leva) | 1 | `874`, `933`, `1353` |
| `socins_exp_med_illness_1000_lv` | numeric | `scale` | `printed_primary` | Socins exp med illness (thousand leva) | 1 | `15463`, `22398`, `25206` |
| `socins_exp_cash_accident_1000_lv` | numeric | `scale` | `printed_primary` | Socins exp cash accident (thousand leva) | 1 | `1380`, `1777`, `1630` |
| `socins_exp_cash_illness_1000_lv` | numeric | `scale` | `printed_primary` | Socins exp cash illness (thousand leva) | 1 | `12802`, `17510`, `19845` |
| `socins_exp_cash_unemployment_1000_lv` | numeric | `scale` | `printed_primary` | Socins exp cash unemployment (thousand leva) | 1 | `100`, `1120`, `1649` |
| `socins_exp_pen_accident_1000_lv` | numeric | `scale` | `printed_primary` | Socins exp pen accident (thousand leva) | 1 | `2108`, `2618`, `3187` |
| `socins_exp_pen_inv_oldage_1000_lv` | numeric | `scale` | `printed_primary` | Socins exp pen inv oldage (thousand leva) | 1 | `0`, `203`, `677` |
| `socins_exp_admin_1000_lv` | numeric | `scale` | `printed_primary` | Socins exp admin (thousand leva) | 1 | `8088`, `7901`, `13722` |
| `socins_exp_other_1000_lv` | numeric | `scale` | `printed_primary` | Socins exp other (thousand leva) | 1 | `0`, `1964`, `597` |
| `socins_exp_total_1000_lv` | numeric | `scale` | `printed_agg_rate` | Socins exp (metric tons)otal (thousand leva) | 1 | `40815`, `54257`, `66592` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 6 | `Social Insurance Fund revenues/e`, `Social Insurance Fund revenues/e`, `Social Insurance Fund revenues/e` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1942_p718_721_pdf740_743` |

### 7.36. `01_national_time_series/tables/state_02_compulsory_labor_service_1926_1939.csv` (14 rows × 26 columns)
- **Matching SPSS file:** `exports/spss/01_state_compulsory_labor_service_1926_1939.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — state_02_co*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1926`, `1927`, `1928` |
| `budget_fiscal_period` | string | `nominal` | `structural_key` | Budget fiscal period (category/text) | 1 | `1926/27`, `1927/28`, `1928/29` |
| `conscripts_railways_ports` | numeric | `scale` | `printed_primary` | Conscripts railways ports (count/value) | 3 | `1000`, `1400`, `935` |
| `conscripts_public_works` | numeric | `scale` | `printed_primary` | Conscripts public works (count/value) | 3 | `11200`, `11050`, `10850` |
| `conscripts_agri_commerce` | numeric | `scale` | `printed_primary` | Conscripts agri commerce (count/value) | 3 | `170`, `300`, `215` |
| `conscripts_war_ministry` | numeric | `scale` | `printed_primary` | Conscripts war ministry (count/value) | 3 | `1550`, `1450`, `1800` |
| `conscripts_labor_dir` | numeric | `scale` | `printed_primary` | Conscripts labor dir (count/value) | 3 | `2300`, `2480`, `2240` |
| `conscripts_other` | numeric | `scale` | `printed_primary` | Conscripts other (count/value) | 3 | `100`, `160`, `250` |
| `conscripts_total` | numeric | `scale` | `printed_agg_rate` | Conscripts (metric tons)otal | 3 | `16320`, `16440`, `16605` |
| `workdays_roads_rail` | numeric | `scale` | `printed_primary` | Workdays roads rail (count/value) | 4 | `1375781`, `1308178`, `1310166` |
| `workdays_other_state` | numeric | `scale` | `printed_primary` | Workdays other state (count/value) | 4 | `165955`, `306979`, `512118` |
| `workdays_state_total` | numeric | `scale` | `printed_agg_rate` | Workdays state (metric tons)otal | 4 | `1541736`, `1615157`, `1822284` |
| `workdays_state_value_1000_lv` | numeric | `scale` | `printed_primary` | Workdays state value (thousand leva) | 4 | `129684`, `148516`, `207056` |
| `workdays_nonstate` | numeric | `scale` | `printed_primary` | Workdays (count)onstate (count/value) | 4 | `0`, `920772`, `1246748` |
| `workdays_nonstate_value_1000_lv` | numeric | `scale` | `printed_primary` | Workdays (count)onstate value (thousand leva) | 4 | `0`, `58325`, `72958` |
| `rev_forests_1000_lv` | numeric | `scale` | `printed_primary` | Rev forests (thousand leva) | 1 | `39883`, `31349`, `41089` |
| `rev_labor_wages_1000_lv` | numeric | `scale` | `printed_primary` | Rev labor wages (thousand leva) | 1 | `72744`, `143752`, `173601` |
| `rev_buyout_regular_1000_lv` | numeric | `scale` | `printed_primary` | Rev buyout regular (thousand leva) | 1 | `36953`, `45314`, `77535` |
| `rev_buyout_temp_1000_lv` | numeric | `scale` | `printed_primary` | Rev buyout (metric tons)emp (thousand leva) | 1 | `0`, `1438`, `244` |
| `rev_total_1000_lv` | numeric | `scale` | `printed_agg_rate` | Rev (metric tons)otal (thousand leva) | 1 | `162292`, `233259`, `310366` |
| `exp_salaries_1000_lv` | numeric | `scale` | `printed_primary` | Exp salaries (thousand leva) | 1 | `30538`, `31485`, `33567` |
| `exp_food_men_1000_lv` | numeric | `scale` | `printed_primary` | Exp food men (thousand leva) | 1 | `54310`, `59855`, `60463` |
| `exp_total_1000_lv` | numeric | `scale` | `printed_agg_rate` | Exp (metric tons)otal (thousand leva) | 1 | `146548`, `154389`, `164483` |
| `surplus_deficit_1000_lv` | numeric | `scale` | `curator_derived` | Surplus deficit (thousand leva) | 1 | `15740`, `78870`, `145883` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 4 | `Fiscal year 1926/27; original 19`, `Budget columns refer to fiscal y`, `Budget columns refer to fiscal y` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1942_p450-452_pdf472-474` |

### 7.37. `02_censuses_and_surveys/census_01_literacy_1910_1934.csv` (60 rows × 7 columns)
- **Matching SPSS file:** `exports/spss/02_census_literacy_1910_1934.sav` — *Census Literacy by Sex and Urban/Rural (1910-1934)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `census_year` | integer | `scale` | `structural_key` | Census year (YYYY) | 0 | `1910`, `1920`, `1926` |
| `age_scope` | string | `nominal` | `structural_key` | Age scope of literacy statistic (all_ages vs. age_7_plus) | 0 | `all_ages`, `age_8plus` |
| `residence` | string | `nominal` | `structural_key` | Place of residence (urban / rural / total) | 0 | `urban`, `rural` |
| `literacy_status` | string | `nominal` | `structural_key` | Literacy status (literate / illiterate) | 0 | `literate`, `illiterate`, `unspecified` |
| `sex` | string | `nominal` | `structural_key` | Sex (male / female / total) | 0 | `male`, `female` |
| `count` | integer | `scale` | `printed_primary` | Frequency count (use with SPSS WEIGHT BY for crosstabs) | 0 | `274933`, `177652`, `151813` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p35` |

### 7.38. `02_censuses_and_surveys/census_01b_literacy_by_nationality_1910_1926.csv` (33 rows × 24 columns)
- **Matching SPSS file:** `exports/spss/02_census_literacy_nationality_1910_1926.sav` — *Literacy by Nationality, Sex & Residence (1910, 1920, 1926 Censu*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `census_year` | integer | `scale` | `structural_key` | Population census year (1910, 1920, 1926) | 0 | `1910`, `1920`, `1926` |
| `nationality_code` | string | `nominal` | `structural_key` | Standardized nationality/ethnicity code | 0 | `bulgarians`, `pomaks`, `turks` |
| `nationality_bg` | string | `nominal` | `structural_key` | Nationality / ethnic group (Bulgarian archival taxonomy) | 0 | `Българи`, `Българи-мохамедани`, `Турци` |
| `nationality_en` | string | `nominal` | `structural_key` | Nationality / ethnic group (English) | 0 | `Bulgarians`, `Bulgarian-Muslims (Pomaks)`, `Turks` |
| `literate_urban_total` | integer | `scale` | `printed_agg_rate` | Literate urban population (both sexes) | 0 | `381856`, `527580`, `627917` |
| `literate_urban_male` | integer | `scale` | `printed_primary` | Literate urban male population | 0 | `231031`, `303255`, `355105` |
| `literate_urban_female` | integer | `scale` | `printed_primary` | Literate urban female population | 0 | `150825`, `224325`, `272812` |
| `literate_rural_total` | integer | `scale` | `printed_agg_rate` | Literate rural population (both sexes) | 0 | `956193`, `1481794`, `1794151` |
| `literate_rural_male` | integer | `scale` | `printed_primary` | Literate rural male population | 0 | `707463`, `948603`, `1111492` |
| `literate_rural_female` | integer | `scale` | `printed_primary` | Literate rural female population | 0 | `248730`, `533191`, `682659` |
| `literate_total` | integer | `scale` | `printed_agg_rate` | Total literate population (urban + rural) | 0 | `1338049`, `2009374`, `2422068` |
| `literate_male` | integer | `scale` | `printed_primary` | Total literate male population | 0 | `938494`, `1251858`, `1466597` |
| `literate_female` | integer | `scale` | `printed_primary` | Total literate female population | 0 | `399555`, `757516`, `955471` |
| `pct_literate_urban_male` | numeric | `scale` | `printed_agg_rate` | Urban male literacy rate (% of all-ages group) | 0 | `71.2`, `76.9`, `76.5` |
| `pct_literate_urban_female` | numeric | `scale` | `printed_agg_rate` | Urban female literacy rate (% of all-ages group) | 0 | `50.0`, `59.9`, `60.6` |
| `pct_literate_urban_total` | numeric | `scale` | `printed_agg_rate` | Urban total literacy rate (% of all-ages group) | 0 | `61.0`, `68.6`, `68.7` |
| `pct_literate_rural_male` | numeric | `scale` | `printed_agg_rate` | Rural male literacy rate (% of all-ages group) | 0 | `48.8`, `60.3`, `63.2` |
| `pct_literate_rural_female` | numeric | `scale` | `printed_agg_rate` | Rural female literacy rate (% of all-ages group) | 0 | `17.5`, `33.2`, `38.3` |
| `pct_literate_rural_total` | numeric | `scale` | `printed_agg_rate` | Rural total literacy rate (% of all-ages group) | 0 | `33.3`, `46.6`, `50.7` |
| `pct_literate_male` | numeric | `scale` | `printed_agg_rate` | Overall male literacy rate (% of all-ages group) | 0 | `52.9`, `63.6`, `65.9` |
| `pct_literate_female` | numeric | `scale` | `printed_agg_rate` | Overall female literacy rate (% of all-ages group) | 0 | `23.2`, `38.3`, `42.8` |
| `pct_literate_total` | numeric | `scale` | `printed_agg_rate` | Overall total literacy rate (% of all-ages group) | 0 | `38.3`, `50.9`, `54.4` |
| `source_ref` | string | `nominal` | `structural_key` | Primary archival source citation | 0 | `1936_G28_p30` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote or methodological caveat | 0 | `All-ages denominator; ethnic tax` |

### 7.39. `02_censuses_and_surveys/census_02_ethnicity_religion_1887_1926.csv` (100 rows × 12 columns)
- **Matching SPSS file:** `exports/spss/02_census_ethnicity_religion_1887_1926.sav` — *Census Ethnicity and Religion (1887-1926)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `census_year` | integer | `scale` | `structural_key` | Census year (YYYY) | 0 | `1887`, `1892`, `1900` |
| `classification` | string | `nominal` | `structural_key` | Census classification (nationality/mother_tongue vs. religion) | 0 | `religion`, `nationality` |
| `category_code` | string | `nominal` | `structural_key` | Standardized category code | 0 | `orthodox`, `muslim`, `catholic` |
| `category_bg` | string | `nominal` | `structural_key` | Category label (Bulgarian, archival) | 0 | `Източноправославно`, `Мохамеданско`, `Католическо` |
| `category_en` | string | `nominal` | `structural_key` | Category label (English) | 0 | `Greek-Orthodox`, `Muslim`, `Catholic` |
| `urban` | numeric | `scale` | `printed_primary` | Urban count (count/value) | 49 | `626154`, `769148`, `914074` |
| `rural` | numeric | `scale` | `printed_primary` | Rural count (count/value) | 49 | `2871459`, `3178509`, `3541281` |
| `male` | integer | `scale` | `printed_primary` | Male count (count/value) | 0 | `1233195`, `1330131`, `1538945` |
| `female` | integer | `scale` | `printed_primary` | Female count (count/value) | 0 | `1191176`, `1276655`, `1480351` |
| `total` | integer | `scale` | `printed_agg_rate` | Total count (count/value) | 0 | `2424371`, `2606786`, `3019296` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1931_G23_p32`, `1931_G23_p34` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 47 | `In 1887 Armenian-Gregorians were`, `State ethnic taxonomy of Kingdom` |

### 7.40. `02_censuses_and_surveys/census_03_age_urbanization_1880_1934.csv` (90 rows × 15 columns)
- **Matching SPSS file:** `exports/spss/02_census_age_urbanization_1880_1934.sav` — *Census Age Pyramid and Urbanization (1880-1934)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `census_year` | integer | `scale` | `structural_key` | Census year (YYYY) | 0 | `1880`, `1884`, `1887` |
| `section` | string | `nominal` | `structural_key` | Table section / breakdown dimension | 0 | `urbanization`, `age_pyramid` |
| `category_code` | string | `nominal` | `structural_key` | Standardized category code | 0 | `urban_rural_summary`, `00_04`, `05_09` |
| `scope_note` | string | `nominal` | `structural_key` | Age or population scope note | 0 | `Northern Bulgaria (Principality `, `Eastern Rumelia only`, `Unified Principality of Bulgaria` |
| `urban_male` | numeric | `scale` | `printed_primary` | Urban male population (count/value) | 80 | `179490`, `112280`, `307310` |
| `urban_female` | numeric | `scale` | `printed_primary` | Urban female population (count/value) | 80 | `156612`, `111825`, `286237` |
| `urban_total` | numeric | `scale` | `printed_agg_rate` | Urban total population (count/value) | 80 | `336102`, `224105`, `593547` |
| `rural_male` | numeric | `scale` | `printed_primary` | Rural male population (count/value) | 80 | `848313`, `364182`, `1298079` |
| `rural_female` | numeric | `scale` | `printed_primary` | Rural female population (count/value) | 80 | `823504`, `354393`, `1262749` |
| `rural_total` | numeric | `scale` | `printed_agg_rate` | Rural total population (count/value) | 80 | `1671817`, `718575`, `2560828` |
| `male_total` | integer | `scale` | `printed_agg_rate` | Total male population (urban + rural) | 0 | `1027803`, `476462`, `1605389` |
| `female_total` | integer | `scale` | `printed_agg_rate` | Total female population (urban + rural) | 0 | `980116`, `466218`, `1548986` |
| `grand_total` | integer | `scale` | `printed_agg_rate` | Grand total (count/value) | 0 | `2007919`, `942680`, `3154375` |
| `urban_pct` | numeric | `scale` | `printed_agg_rate` | Urban share of total population (%) | 80 | `16.7`, `23.8`, `18.8` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p20`, `1942_G34_p42` |

### 7.41. `02_censuses_and_surveys/civil_society_01_unions_associations_1932_1933.csv` (156 rows × 17 columns)
- **Matching SPSS file:** `exports/spss/02_civil_society_unions_associations_1932_1933.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — civil_socie*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `category_code` | string | `nominal` | `structural_key` | Category code (category/text) | 0 | `I`, `II`, `III` |
| `category_en` | string | `nominal` | `structural_key` | Category (English) (text/category) | 0 | `Private-sector workers & employe`, `State & municipal civil servants`, `Liberal professions societies & ` |
| `item_no` | integer | `scale` | `structural_key` | Item (count)o (count/value) | 0 | `1`, `2`, `3` |
| `organization_bg` | string | `nominal` | `structural_key` | Organization / union name (Bulgarian) | 0 | `Свободен общ работнически синдик`, `Автомобилно-шофьорски съюз`, `Съюз на текстилните техници в Бъ` |
| `organization_fr` | string | `nominal` | `structural_key` | Organization / union name (French, as printed in 1934 Yearbook) | 0 | `Union des syndicats libres des o`, `Union des chauffeurs d'automobil`, `Union des techniciens de l'indus` |
| `reporting_year` | string | `nominal` | `structural_key` | Reporting year (category/text) | 0 | `1932/1933`, `1933`, `1932/33` |
| `local_branches_n` | numeric | `scale` | `printed_primary` | Local branches (count) | 1 | `42`, `32`, `7` |
| `members_n` | numeric | `scale` | `printed_primary` | Members (count) (count/value) | 2 | `2542`, `4191`, `218` |
| `revenue_lv` | integer | `scale` | `printed_primary` | Revenue (leva) (count/value) | 0 | `85279`, `236487`, `20524` |
| `expenditure_lv` | integer | `scale` | `printed_primary` | Expenditure (leva) (count/value) | 0 | `77933`, `222391`, `20036` |
| `surplus_deficit_lv` | integer | `scale` | `curator_derived` | Surplus deficit (leva) | 0 | `7346`, `14096`, `488` |
| `funds_cash_lv` | integer | `scale` | `printed_primary` | Funds cash (leva) | 0 | `0`, `1143682`, `378858` |
| `movable_assets_lv` | integer | `scale` | `printed_primary` | Movable assets (leva) | 0 | `6000`, `41633`, `0` |
| `real_estate_lv` | integer | `scale` | `printed_primary` | Real estate (leva) | 0 | `0`, `4564449`, `1050000` |
| `debts_lv` | integer | `scale` | `printed_primary` | Debts (leva) (count/value) | 0 | `0`, `53228`, `222764` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 153 | `Original prints '1632/1933' typo`, `Original 1934 print quirk: reven`, `Original prints '1932/1932' typo` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1934_p372-377_pdf394-399` |

### 7.42. `02_censuses_and_surveys/culture_01_radio_subscribers_class_1941.csv` (108 rows × 9 columns)
- **Matching SPSS file:** `exports/spss/02_radio_subscribers_class_1941.sav` — *Radio Subscribers by City and Social Class (1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1941` |
| `city_code` | string | `nominal` | `structural_key` | City/region code (text/category) | 0 | `sofia`, `plovdiv`, `varna` |
| `city_bg` | string | `nominal` | `structural_key` | City/region name (Bulgarian) | 0 | `София`, `Пловдив`, `Варна` |
| `city_en` | string | `nominal` | `structural_key` | City/region name (English) | 0 | `Sofia`, `Plovdiv`, `Varna` |
| `social_class` | string | `nominal` | `structural_key` | Occupational / social class code of radio subscribers | 0 | `civil_servants`, `merchants`, `artisans` |
| `social_class_bg` | string | `nominal` | `structural_key` | Social class of radio subscribers (Bulgarian) | 0 | `Чиновници`, `Търговци`, `Занаятчии` |
| `social_class_en` | string | `nominal` | `structural_key` | Social class of radio subscribers (English) | 0 | `Civil servants`, `Merchants`, `Artisans` |
| `count` | integer | `scale` | `printed_primary` | Frequency count (use with SPSS WEIGHT BY for crosstabs) | 0 | `12274`, `6418`, `2757` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p504` |

### 7.43. `02_censuses_and_surveys/demography_01_suicides_cause_residence_1941.csv` (156 rows × 7 columns)
- **Matching SPSS file:** `exports/spss/02_suicides_cause_residence_1941.sav` — *02 Suicides Cause Residence 1941*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1941` |
| `residence` | string | `nominal` | `structural_key` | Residence (Sofia / Other cities / Villages) | 0 | `sofia`, `other_cities`, `villages` |
| `outcome` | string | `nominal` | `structural_key` | Completed suicide vs Attempt | 0 | `suicide`, `attempt` |
| `sex` | string | `nominal` | `structural_key` | Sex (category/text) (text/category) | 0 | `male`, `female` |
| `cause` | string | `nominal` | `structural_key` | Probable cause (13 categories) | 0 | `mental_disorder`, `physical_illness`, `love_jealousy` |
| `count` | integer | `scale` | `printed_primary` | Number of cases (use WEIGHT BY count) | 0 | `9`, `1`, `2` |
| `source_ref` | string | `nominal` | `structural_key` | Source citation (text/category) | 0 | `SG_1942_p819_pdf841` |

### 7.44. `02_censuses_and_surveys/demography_02_suicides_cause_marital_1941.csv` (208 rows × 7 columns)
- **Matching SPSS file:** `exports/spss/02_suicides_cause_marital_1941.sav` — *02 Suicides Cause Marital 1941*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1941` |
| `outcome` | string | `nominal` | `structural_key` | Completed suicide vs Attempt | 0 | `suicide`, `attempt` |
| `sex` | string | `nominal` | `structural_key` | Sex (category/text) (text/category) | 0 | `male`, `female` |
| `cause` | string | `nominal` | `structural_key` | Probable cause (13 categories) | 0 | `mental_disorder`, `physical_illness`, `love_jealousy` |
| `marital_status` | string | `nominal` | `structural_key` | Marital status (single/married/widowed/divorced) | 0 | `single`, `married`, `widowed` |
| `count` | integer | `scale` | `printed_primary` | Number of cases (use WEIGHT BY count) | 0 | `25`, `56`, `14` |
| `source_ref` | string | `nominal` | `structural_key` | Source citation (text/category) | 0 | `SG_1942_p821_pdf843` |

### 7.45. `02_censuses_and_surveys/demography_03_suicides_religion_nationality_1941.csv` (20 rows × 19 columns)
- **Matching SPSS file:** `exports/spss/02_suicides_religion_nationality_1941.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — demography_*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `period` | string | `nominal` | `structural_key` | Period (category/text) (text/category) | 0 | `1941`, `1940`, `1929-1941_avg` |
| `residence` | string | `nominal` | `structural_key` | Residence (category/text) (text/category) | 0 | `sofia`, `other_cities`, `villages` |
| `outcome` | string | `nominal` | `structural_key` | Outcome (category/text) (text/category) | 0 | `suicide`, `attempt` |
| `sex` | string | `nominal` | `structural_key` | Sex (category/text) (text/category) | 0 | `male`, `female` |
| `nat_bulgarians` | integer | `scale` | `printed_primary` | Nat bulgarians (count/value) | 0 | `25`, `17`, `118` |
| `nat_turks` | integer | `scale` | `printed_primary` | Nat (metric tons)urks | 0 | `0`, `4`, `1` |
| `nat_roma` | integer | `scale` | `printed_primary` | Nat roma (count/value) | 0 | `0`, `2`, `1` |
| `nat_jews` | integer | `scale` | `printed_primary` | Nat jews (count/value) | 0 | `1`, `6`, `4` |
| `nat_other` | integer | `scale` | `printed_primary` | Nat other (count/value) | 0 | `1`, `0`, `7` |
| `total_by_nationality` | integer | `scale` | `printed_agg_rate` | Total by (count)ationality | 0 | `27`, `23`, `135` |
| `rel_orthodox` | integer | `scale` | `printed_primary` | Rel orthodox (count/value) | 0 | `26`, `18`, `120` |
| `rel_catholic` | integer | `scale` | `printed_primary` | Rel catholic (count/value) | 0 | `0`, `1`, `4` |
| `rel_protestant` | integer | `scale` | `printed_primary` | Rel protestant (count/value) | 0 | `0`, `1`, `3` |
| `rel_armenian_gregorian` | integer | `scale` | `printed_primary` | Rel armenian gregorian (count/value) | 0 | `0`, `3`, `2` |
| `rel_muslim` | integer | `scale` | `printed_primary` | Rel muslim (count/value) | 0 | `0`, `6`, `1` |
| `rel_israelite` | integer | `scale` | `printed_primary` | Rel israelite (count/value) | 0 | `1`, `5`, `4` |
| `total_by_religion` | integer | `scale` | `printed_agg_rate` | Total by religion (count/value) | 0 | `27`, `23`, `135` |
| `source_note` | numeric | `scale` | `structural_key` | Methodological note / original primary-source print quirk (count/value) | 20 | *(all blank)* |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1942_p830_pdf852` |

### 7.46. `02_censuses_and_surveys/demography_04_newlywed_literacy_1906_1941.csv` (12 rows × 14 columns)
- **Matching SPSS file:** `exports/spss/02_newlywed_literacy_1906_1941.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — demography_*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `period` | string | `nominal` | `structural_key` | Period (category/text) (text/category) | 0 | `1906-1910`, `1926-1930`, `1936-1940` |
| `residence` | string | `nominal` | `structural_key` | Residence (category/text) (text/category) | 0 | `urban`, `rural`, `total` |
| `newlyweds_male` | integer | `scale` | `printed_primary` | Newlyweds male (count/value) | 0 | `7144`, `10115`, `11902` |
| `newlyweds_female` | integer | `scale` | `printed_primary` | Newlyweds female (count/value) | 0 | `7144`, `10115`, `11902` |
| `newlyweds_total` | integer | `scale` | `printed_agg_rate` | Newlyweds (metric tons)otal | 0 | `14288`, `20230`, `23804` |
| `literate_male` | integer | `scale` | `printed_primary` | Literate male (count/value) | 0 | `5554`, `8980`, `11246` |
| `literate_female` | integer | `scale` | `printed_primary` | Literate female (count/value) | 0 | `4532`, `8182`, `10880` |
| `literate_total` | integer | `scale` | `printed_agg_rate` | Literate (metric tons)otal | 0 | `10086`, `17162`, `22126` |
| `literacy_pct_male` | numeric | `scale` | `printed_agg_rate` | Literacy (%) male | 0 | `77.7`, `88.8`, `94.5` |
| `literacy_pct_female` | numeric | `scale` | `printed_agg_rate` | Literacy (%) female | 0 | `63.4`, `80.9`, `91.4` |
| `literacy_pct_total` | numeric | `scale` | `printed_agg_rate` | Literacy (%) (metric tons)otal | 0 | `70.6`, `84.8`, `93.0` |
| `literate_women_per_100_literate_men` | numeric | `scale` | `printed_agg_rate` | Literate women per 100 literate men (count/value) | 0 | `81.6`, `91.1`, `96.7` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 3 | `Annual average for multi-year pe` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1942_p104_pdf126` |

### 7.47. `02_censuses_and_surveys/economy_01_land_inequality_farms_1934.csv` (32 rows × 12 columns)
- **Matching SPSS file:** `exports/spss/02_land_inequality_farms_1934.sav` — *Agricultural Farms by Size Bracket (1934 Land Gini=0.4587)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `census_year` | integer | `scale` | `structural_key` | Census year (YYYY) | 0 | `1934` |
| `residence` | string | `nominal` | `structural_key` | Place of residence (urban / rural / total) | 0 | `urban`, `rural` |
| `size_bracket` | string | `nominal` | `structural_key` | Agricultural farm size bracket code (decares) | 0 | `le_10`, `10_20`, `20_30` |
| `size_bg` | string | `nominal` | `structural_key` | Farm size bracket (Bulgarian, decares) | 0 | `До 10 дка`, `10–20 дка`, `20–30 дка` |
| `size_en` | string | `nominal` | `structural_key` | Farm size bracket (English, decares; 10 dca = 1 ha) | 0 | `Up to 10 dca (<=1 ha)`, `10–20 dca (1–2 ha)`, `20–30 dca (2–3 ha)` |
| `farms_n` | integer | `scale` | `printed_primary` | Number of private agricultural farms in size bracket (count/value) | 0 | `42224`, `77403`, `15657` |
| `parcels_n` | integer | `scale` | `printed_primary` | Number of land parcels in size bracket (count/value) | 0 | `85171`, `273951`, `70561` |
| `avg_parcels_per_farm` | numeric | `scale` | `printed_agg_rate` | Average number of parcels per farm | 0 | `2.02`, `3.54`, `4.51` |
| `total_area_dca` | numeric | `scale` | `printed_agg_rate` | Total agricultural land area (decares) | 0 | `171878.0`, `412211.1`, `218620.0` |
| `cultivated_area_dca` | numeric | `scale` | `printed_primary` | Cultivated land area (decares) | 0 | `160063.6`, `379823.2`, `200659.4` |
| `avg_area_dca_per_farm` | numeric | `scale` | `printed_agg_rate` | Average total area per farm (decares) | 0 | `4.07`, `5.33`, `13.96` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p190` |

### 7.48. `02_censuses_and_surveys/economy_02_debt_relief_profession_1934.csv` (14 rows × 12 columns)
- **Matching SPSS file:** `exports/spss/02_debt_relief_profession_1934.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — economy_02_*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `filing_wave` | string | `nominal` | `structural_key` | Filing wave (category/text) | 0 | `1934_wave`, `1939_wave` |
| `oblast` | string | `nominal` | `structural_key` | Oblast (category/text) (text/category) | 0 | `Burgas`, `Vratsa`, `Plovdiv` |
| `farmers_debtors_n` | integer | `scale` | `printed_primary` | Farmers debtors (count) | 0 | `19401`, `30154`, `17963` |
| `farmers_debt_1000_lv` | integer | `scale` | `printed_primary` | Farmers debt (thousand leva) | 0 | `539260`, `724271`, `405644` |
| `artisans_debtors_n` | integer | `scale` | `printed_primary` | Artisans debtors (count) | 0 | `901`, `1153`, `1346` |
| `artisans_debt_1000_lv` | integer | `scale` | `printed_primary` | Artisans debt (thousand leva) | 0 | `32220`, `40946`, `37620` |
| `merchants_debtors_n` | integer | `scale` | `printed_primary` | Merchants debtors (count) | 0 | `325`, `429`, `504` |
| `merchants_debt_1000_lv` | integer | `scale` | `printed_primary` | Merchants debt (thousand leva) | 0 | `24392`, `50925`, `48864` |
| `total_debtors_n` | integer | `scale` | `printed_agg_rate` | Total debtors (count) | 0 | `20627`, `31736`, `19813` |
| `total_debt_1000_lv` | integer | `scale` | `printed_agg_rate` | Total debt (thousand leva) | 0 | `595872`, `816142`, `492128` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 0 | `Debt stock as of 7.VIII.1934 und` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1942_p626_pdf648` |

### 7.49. `02_censuses_and_surveys/economy_03_foreign_capital_joint_stock_1937_1941.csv` (24 rows × 18 columns)
- **Matching SPSS file:** `exports/spss/02_foreign_capital_joint_stock_1937_1941.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — economy_03_*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1941`, `1940`, `1939` |
| `record_type` | string | `nominal` | `structural_key` | Record (metric tons)ype | 0 | `foreign_country`, `foreign_total`, `bulgarian_total` |
| `origin_country` | string | `nominal` | `structural_key` | Origin country (category/text) | 0 | `United Kingdom`, `Belgium`, `Bohemia and Moravia` |
| `credit_subscribed_mln_lv` | numeric | `scale` | `printed_primary` | Credit subscribed (million leva) | 0 | `0.0`, `10.0`, `40.0` |
| `credit_paid_mln_lv` | numeric | `scale` | `printed_primary` | Credit paid (million leva) | 0 | `0.0`, `10.0`, `40.0` |
| `insurance_subscribed_mln_lv` | numeric | `scale` | `printed_primary` | Insurance subscribed (million leva) | 0 | `2.0`, `0.0`, `3.0` |
| `insurance_paid_mln_lv` | numeric | `scale` | `printed_primary` | Insurance paid (million leva) | 0 | `2.0`, `0.0`, `3.0` |
| `industrial_subscribed_mln_lv` | numeric | `scale` | `printed_primary` | Industrial subscribed (million leva) | 0 | `20.4`, `50.7`, `83.4` |
| `industrial_paid_mln_lv` | numeric | `scale` | `printed_primary` | Industrial paid (million leva) | 0 | `20.4`, `50.7`, `82.4` |
| `commercial_subscribed_mln_lv` | numeric | `scale` | `printed_primary` | Commercial subscribed (million leva) | 0 | `0.5`, `2.0`, `0.4` |
| `commercial_paid_mln_lv` | numeric | `scale` | `printed_primary` | Commercial paid (million leva) | 0 | `0.5`, `2.0`, `0.4` |
| `transport_subscribed_mln_lv` | numeric | `scale` | `printed_primary` | Transport subscribed (million leva) | 0 | `0.0`, `16.9`, `6.0` |
| `transport_paid_mln_lv` | numeric | `scale` | `printed_primary` | Transport paid (million leva) | 0 | `0.0`, `15.7`, `6.0` |
| `total_subscribed_mln_lv` | numeric | `scale` | `printed_agg_rate` | Total subscribed (million leva) | 0 | `22.9`, `62.7`, `123.8` |
| `total_paid_mln_lv` | numeric | `scale` | `printed_agg_rate` | Total paid (million leva) | 0 | `22.9`, `62.7`, `122.8` |
| `share_of_foreign_paid_pct` | numeric | `scale` | `printed_agg_rate` | Share of foreign paid (%) | 9 | `1.9`, `5.1`, `10.1` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 0 | `Predominant (>50%) foreign vs Bu` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1942_p647_pdf669` |

### 7.50. `02_censuses_and_surveys/economy_04_public_debt_schedule_1911_1942.csv` (32 rows × 14 columns)
- **Matching SPSS file:** `exports/spss/02_public_debt_schedule_1911_1942.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — economy_04_*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `debt_class` | string | `nominal` | `structural_key` | Debt class (category/text) | 0 | `external_consolidated`, `external_unconsolidated`, `internal_consolidated` |
| `loan_name` | string | `nominal` | `structural_key` | Loan (count)ame (text/category) | 0 | `State Loan 6% 1892`, `State Loan 5% 1902`, `State Loan 5% 1904` |
| `currency` | string | `nominal` | `structural_key` | Currency (category/text) (text/category) | 0 | `gold_francs`, `french_francs`, `paper_rubles` |
| `nominal_original_1000` | numeric | `scale` | `printed_primary` | Nominal original 1000 (count/value) | 5 | `124963`, `106000`, `99980` |
| `balance_1911_jan1_1000` | integer | `scale` | `printed_agg_rate` | Balance 1911 jan1 1000 (count/value) | 0 | `86768`, `101605`, `97117` |
| `balance_1939_jan1_1000` | numeric | `scale` | `printed_agg_rate` | Balance 1939 jan1 1000 (count/value) | 2 | `6772`, `81212`, `79019` |
| `balance_1940_jan1_1000` | numeric | `scale` | `printed_agg_rate` | Balance 1940 jan1 1000 (count/value) | 2 | `6765`, `81200`, `79011` |
| `balance_1941_jan1_1000` | numeric | `scale` | `printed_agg_rate` | Balance 1941 jan1 1000 (count/value) | 2 | `6765`, `81192`, `79005` |
| `balance_1942_jan1_1000` | numeric | `scale` | `printed_agg_rate` | Balance 1942 jan1 1000 (count/value) | 2 | `6765`, `81189`, `78999` |
| `balance_1942_jun30_orig_1000` | integer | `scale` | `printed_agg_rate` | Balance 1942 jun30 orig 1000 (count/value) | 0 | `6765`, `81189`, `78999` |
| `balance_1942_jun30_gold_fr_1000` | integer | `scale` | `printed_agg_rate` | Balance 1942 jun30 gold fr 1000 (count/value) | 0 | `3247`, `74510`, `73430` |
| `balance_1942_jun30_leva_1000` | integer | `scale` | `printed_agg_rate` | Balance 1942 jun30 leva 1000 (count/value) | 0 | `86729`, `1990090`, `1961233` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 15 | `p.687 header prints '30.VI.1941'` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1942_p684-687_pdf706-709` |

### 7.51. `02_censuses_and_surveys/households_01_size_by_class_1934.csv` (451 rows × 8 columns)
- **Matching SPSS file:** `exports/spss/02_households_size_by_class_1934.sav` — *02 Households Size By Class 1934*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Census year (count/value) | 0 | `1934` |
| `sector` | string | `nominal` | `structural_key` | Economic sector of household head | 0 | `agriculture`, `mining`, `manufacturing` |
| `class_position` | string | `nominal` | `structural_key` | Class position (independent/helper/employee/worker/inactive/unknown) | 0 | `independent`, `helper`, `employee` |
| `hh_size` | string | `nominal` | `structural_key` | Household size (number of members) | 0 | `1`, `2`, `3` |
| `hh_size_code` | integer | `nominal` | `structural_key` | Household size numeric code (1-11) | 0 | `1`, `2`, `3` |
| `count` | integer | `scale` | `printed_primary` | Number of households (use WEIGHT BY count) | 0 | `8510`, `42860`, `86920` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note (text/category) | 450 | `Original 1942 print typo: printe` |
| `source_ref` | string | `nominal` | `structural_key` | Source citation (text/category) | 0 | `SG_1942_p33_pdf55` |

### 7.52. `02_censuses_and_surveys/households_02_children_by_class_1934.csv` (287 rows × 7 columns)
- **Matching SPSS file:** `exports/spss/02_households_children_by_class_1934.sav` — *02 Households Children By Class 1934*
- **Verbatim primary source heading (`SG 1942`, p. 33 / PDF p. 55):** *13. Обикновени домакинства споредъ занятието на главата на домакинството и брой на членоветѣ; сѫщо по брой на децата* (*Ménages ordinaires d'après la profession du chef du ménage et le nombre de leurs membres; idem d'après le nombre des enfants*). Sector code mapping (`sector`): `services_health` = *„Домашни и лични услуги; изкуство, развлѣчения, спортъ; здравеопазване, лѣчение“* (*Services domestiques et personnels; art, divertissement, sport, hygiène et soins médicaux*); `class_position`: `independent` (*с–i*, самостоятелни), `helper` (*п–a*, помощници), `employee` (*сл–e*, служащи), `worker` (*р–o*, работници), `inactive` (*н–in*, неактивни), `unknown` (*?*).
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Census year (count/value) | 0 | `1934` |
| `sector` | string | `nominal` | `structural_key` | Economic sector of household head | 0 | `agriculture`, `mining`, `manufacturing` |
| `class_position` | string | `nominal` | `structural_key` | Class position (category/text) | 0 | `independent`, `helper`, `employee` |
| `children_under14` | string | `nominal` | `structural_key` | Number of children under age 14 | 0 | `0`, `1`, `2` |
| `children_code` | integer | `nominal` | `structural_key` | Children numeric code (0-6) | 0 | `0`, `1`, `2` |
| `count` | integer | `scale` | `printed_primary` | Number of households (use WEIGHT BY count) | 0 | `125062`, `170852`, `196256` |
| `source_ref` | string | `nominal` | `structural_key` | Source citation (text/category) | 0 | `SG_1942_p33_pdf55` |

### 7.53. `02_censuses_and_surveys/households_03_budgets_by_class_1927_1928.csv` (1056 rows × 17 columns)
- **Matching SPSS file:** `exports/spss/02_household_budgets_by_class_1927_1928.sav` — *Household Budgets by Class and Income (1927-1928)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `survey_period` | string | `nominal` | `structural_key` | Household budget survey period (1927-06 to 1928-05) | 0 | `1927-06-01/1928-05-31` |
| `social_group` | string | `nominal` | `structural_key` | Social class group (civil_servants vs. workers) | 0 | `civil_servants_173`, `workers_93` |
| `social_group_bg` | string | `nominal` | `structural_key` | Social class group (Bulgarian) | 0 | `Чиновнически домакинства (n=173)`, `Работнически домакинства (n=93)` |
| `social_group_en` | string | `nominal` | `structural_key` | Social class group (English) | 0 | `Civil servants' households (n=17`, `Workers' households (n=93)` |
| `income_bracket` | string | `nominal` | `structural_key` | Annual household income bracket code (nominal leva) | 0 | `under_36000`, `36000_48000`, `48000_60000` |
| `income_bracket_bg` | string | `nominal` | `structural_key` | Annual household income bracket (Bulgarian) | 0 | `По-малко от 36 000 лв.`, `36 000–48 000 лв.`, `48 000–60 000 лв.` |
| `income_bracket_en` | string | `nominal` | `structural_key` | Annual household income bracket (English) | 0 | `Under 36,000 leva`, `36,000–48,000 leva`, `48,000–60,000 leva` |
| `n_households` | integer | `scale` | `printed_primary` | Number of surveyed households in income bracket (count/value) | 0 | `26`, `31`, `24` |
| `budget_side` | string | `nominal` | `structural_key` | Budget side (income vs. expenditure) | 0 | `income`, `expenditure` |
| `item_type` | string | `nominal` | `structural_key` | Line item level (group_total vs. sub_item) | 0 | `regular`, `subtotal_regular`, `extraordinary` |
| `item_code` | string | `nominal` | `structural_key` | Standardized budget item code | 0 | `inc_main_occ_head`, `inc_sec_occ_head`, `inc_main_occ_spouse` |
| `item_label_bg` | string | `nominal` | `structural_key` | Budget item label (Bulgarian) | 0 | `Главно занятие на домакина`, `Допълнително занятие на домакина`, `Главно занятие на съпругата` |
| `item_label_en` | string | `nominal` | `structural_key` | Budget item label (English) | 0 | `Main occupation of household hea`, `Secondary occupation of househol`, `Main occupation of spouse` |
| `avg_per_household_lv` | integer | `scale` | `printed_agg_rate` | Average annual amount per household (nominal leva) | 0 | `26876`, `52`, `112` |
| `pct_of_total_calc` | numeric | `scale` | `curator_derived` | Calculated share of total household income/expenditure (%) | 0 | `77.89`, `0.15`, `0.32` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1931_G23_p346-347`, `1931_G23_p348-349` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 922 | `French footnote p.347 misprinted`, `ORIGINAL_1931_PRINT_QUIRK: print`, `ORIGINAL_1931_PRINT_QUIRK: print` |

### 7.54. `02_censuses_and_surveys/housing_01_buildings_1910_1934.csv` (72 rows × 8 columns)
- **Matching SPSS file:** `exports/spss/02_buildings_1910_1934.sav` — *Buildings by Usage and Urban/Rural (1910-1934)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `census_year` | integer | `scale` | `structural_key` | Census year (YYYY) | 0 | `1910`, `1920`, `1926` |
| `usage_group` | string | `nominal` | `structural_key` | Building usage group (residential / non_residential) | 0 | `dwelling_only`, `mixed_dwelling_other`, `non_dwelling_only` |
| `building_type` | string | `nominal` | `structural_key` | Building type code | 0 | `ordinary_houses`, `collective_dwellings`, `public_admin` |
| `type_bg` | string | `nominal` | `structural_key` | Building type (Bulgarian) | 0 | `Обикновени къщи`, `Други сгради за живеене (хотели,`, `Учреждения и сгради за обществен` |
| `type_en` | string | `nominal` | `structural_key` | Building type (English) | 0 | `Ordinary houses`, `Other residential (hotels, hospi`, `Public administration buildings` |
| `residence` | string | `nominal` | `structural_key` | Place of residence (urban / rural / total) | 0 | `urban`, `rural` |
| `count` | integer | `scale` | `printed_primary` | Frequency count (use with SPSS WEIGHT BY for crosstabs) | 0 | `117656`, `356327`, `147246` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p456` |

### 7.55. `02_censuses_and_surveys/justice_01_convicted_occupation_1941.csv` (180 rows × 7 columns)
- **Matching SPSS file:** `exports/spss/02_convicted_occupation_1941.sav` — *02 Convicted Occupation 1941*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1941` |
| `sex` | string | `nominal` | `structural_key` | Sex (category/text) (text/category) | 0 | `male`, `female` |
| `law_type` | string | `nominal` | `structural_key` | Penal Code vs Special Laws | 0 | `penal_code`, `special_laws` |
| `crime_group` | string | `nominal` | `structural_key` | Crime group (category/text) | 0 | `state`, `persons`, `property` |
| `occupation` | string | `nominal` | `structural_key` | Economic/occupational domain (15 categories) | 0 | `agriculture`, `mining`, `manufacturing` |
| `count` | integer | `scale` | `printed_primary` | Number of convicted persons (use WEIGHT BY count) | 0 | `1032`, `1`, `118` |
| `source_ref` | string | `nominal` | `structural_key` | Source citation (text/category) | 0 | `SG_1942_p804-805_pdf826-827` |

### 7.56. `02_censuses_and_surveys/justice_02_convicted_nationality_1941.csv` (96 rows × 7 columns)
- **Matching SPSS file:** `exports/spss/02_convicted_nationality_1941.sav` — *02 Convicted Nationality 1941*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1941` |
| `sex` | string | `nominal` | `structural_key` | Sex (category/text) (text/category) | 0 | `male`, `female` |
| `law_type` | string | `nominal` | `structural_key` | Penal Code vs Special Laws | 0 | `penal_code`, `special_laws` |
| `crime_group` | string | `nominal` | `structural_key` | Crime group (category/text) | 0 | `state`, `persons`, `property` |
| `nationality` | string | `nominal` | `structural_key` | Declared nationality (8 categories) | 0 | `Bulgarians`, `Turks`, `Greeks` |
| `count` | integer | `scale` | `printed_primary` | Number of convicted persons (use WEIGHT BY count) | 0 | `1246`, `67`, `1` |
| `source_ref` | string | `nominal` | `structural_key` | Source citation (text/category) | 0 | `SG_1942_p805_pdf827` |

### 7.57. `02_censuses_and_surveys/justice_03_convicted_recidivism_1941.csv` (12 rows × 9 columns)
- **Matching SPSS file:** `exports/spss/02_convicted_recidivism_1941.sav` — *Convicted Persons Recidivism (1941, GSB 1942 p.805)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `year` | integer | `scale` | `structural_key` | Calendar year (1941) | 0 | `1941` |
| `sex` | string | `nominal` | `structural_key` | Sex of convicted persons (male / female) | 0 | `male`, `female` |
| `law_type` | string | `nominal` | `structural_key` | Legal regime (penal_code vs. special_laws) | 0 | `penal_code`, `special_laws` |
| `crime_group` | string | `nominal` | `structural_key` | Broad crime group | 0 | `state`, `persons`, `property` |
| `total_convicted` | integer | `scale` | `printed_agg_rate` | Total convicted persons (count/value) | 0 | `1352`, `5452`, `10979` |
| `general_crime_convicted` | integer | `scale` | `printed_primary` | Convicted of general crimes (denominator for recidivism %) | 0 | `1338`, `1648`, `10870` |
| `recidivists` | integer | `scale` | `printed_primary` | Number of recidivists (previously convicted) | 0 | `335`, `434`, `3324` |
| `recidivism_pct` | numeric | `scale` | `printed_agg_rate` | Recidivism rate (%) | 0 | `25.0`, `26.3`, `30.6` |
| `source_ref` | string | `nominal` | `structural_key` | Primary archival source citation (SG 1942 p.805) | 0 | `SG_1942_p805_pdf827` |

### 7.58. `02_censuses_and_surveys/labor_01_artisans_census_1936.csv` (26 rows × 8 columns)
- **Matching SPSS file:** `exports/spss/02_artisans_census_1936.sav` — *Independent Artisans Census (1936)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `census_date` | string | `nominal` | `structural_key` | Census reference date (ISO 8601) | 0 | `1936-09-15` |
| `dimension` | string | `nominal` | `structural_key` | Classification dimension (text/category) | 0 | `education`, `nationality` |
| `category_code` | string | `nominal` | `structural_key` | Standardized category code | 0 | `primary_incomplete`, `primary_complete`, `secondary_incomplete` |
| `category_bg` | string | `nominal` | `structural_key` | Category label (Bulgarian, archival) | 0 | `Основно незавършено`, `Основно завършено`, `Средно незавършено` |
| `category_en` | string | `nominal` | `structural_key` | Category label (English) | 0 | `Primary incomplete`, `Primary complete`, `Secondary incomplete` |
| `sex` | string | `nominal` | `structural_key` | Sex (male / female / total) | 0 | `male`, `female` |
| `count` | integer | `scale` | `printed_primary` | Frequency count (use with SPSS WEIGHT BY for crosstabs) | 0 | `51317`, `1882`, `9858` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p72-73` |

### 7.59. `02_censuses_and_surveys/labor_02_private_employees_1936.csv` (140 rows × 10 columns)
- **Matching SPSS file:** `exports/spss/02_private_employees_1936.sav` — *Private Enterprise Employees Census (1936)*
- **Verbatim primary source heading (`SG 1942`, pp. 86–91 / PDF pp. 108–113):** Section *D. Преброяване на служащитѣ въ частнитѣ предприятия на 1 юний 1936* (*Recensement des employés dans les entreprises privées au 1-er juin 1936*), Table 5: *Служащи по служба и образование* (p. 90–91). `role_bg` preserves the verbatim printed row labels (e.g., `Учители`, without editorial parentheticals); the private-enterprise universe derives from Section D's heading.
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `census_date` | string | `nominal` | `structural_key` | Census reference date (ISO 8601) | 0 | `1936-06-01` |
| `role_code` | string | `nominal` | `structural_key` | Occupational role code (private sector employees) | 0 | `office_managers`, `office_clerks`, `traveling_sales` |
| `role_bg` | string | `nominal` | `structural_key` | Occupational role (Bulgarian) | 0 | `Канцеларски персонал — Ръководит`, `Канцеларски персонал — Изпълните`, `Пътуващи служители` |
| `role_en` | string | `nominal` | `structural_key` | Occupational role (English) | 0 | `Office managers`, `Office clerks / staff`, `Traveling salesmen / agents` |
| `education_code` | string | `nominal` | `structural_key` | Educational attainment level code | 0 | `primary_incomplete`, `primary_complete`, `secondary_incomplete` |
| `education_bg` | string | `nominal` | `structural_key` | Educational attainment level (Bulgarian) | 0 | `Основно незавършено`, `Основно завършено`, `Средно незавършено` |
| `education_en` | string | `nominal` | `structural_key` | Educational attainment level (English) | 0 | `Primary incomplete`, `Primary complete`, `Secondary incomplete` |
| `sex` | string | `nominal` | `structural_key` | Sex (male / female / total) | 0 | `male`, `female` |
| `count` | integer | `scale` | `printed_primary` | Frequency count (use with SPSS WEIGHT BY for crosstabs) | 0 | `38`, `0`, `98` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p90-91` |

### 7.60. `02_censuses_and_surveys/labor_03_civil_servants_pension_census_1937.csv` (18 rows × 13 columns)
- **Matching SPSS file:** `exports/spss/02_civil_servants_pension_census_1937.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — labor_03_ci*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `sex` | string | `nominal` | `structural_key` | Sex (category/text) (text/category) | 0 | `male`, `female` |
| `monthly_salary_bracket_lv` | string | `nominal` | `structural_key` | Monthly salary bracket (leva) | 0 | `up_to_1000`, `1001_1500`, `1501_2000` |
| `edu_primary_incomplete` | integer | `scale` | `printed_primary` | Edu primary incomplete (count/value) | 0 | `7451`, `18202`, `11059` |
| `edu_primary_complete` | integer | `scale` | `printed_primary` | Edu primary complete (count/value) | 0 | `1058`, `6190`, `5878` |
| `edu_secondary_incomplete` | integer | `scale` | `printed_primary` | Edu secondary incomplete (count/value) | 0 | `287`, `1917`, `4883` |
| `edu_secondary_complete` | integer | `scale` | `printed_primary` | Edu secondary complete (count/value) | 0 | `240`, `558`, `5060` |
| `edu_higher_incomplete` | integer | `scale` | `printed_primary` | Edu higher incomplete (count/value) | 0 | `15`, `42`, `234` |
| `edu_higher_complete` | integer | `scale` | `printed_primary` | Edu higher complete (count/value) | 0 | `19`, `114`, `359` |
| `edu_illiterate` | integer | `scale` | `printed_primary` | Edu illiterate (count/value) | 0 | `116`, `282`, `82` |
| `edu_self_taught` | integer | `scale` | `printed_primary` | Edu self (metric tons)aught | 0 | `38`, `64`, `37` |
| `total_civil_servants` | integer | `scale` | `printed_agg_rate` | Total civil servants (count/value) | 0 | `9224`, `27369`, `27592` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 16 | `1937 State Pension Fund Census (` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1942_p79_pdf101` |

### 7.61. `02_censuses_and_surveys/military_01_army_gendarmerie_1930.csv` (12 rows × 9 columns)
- **Matching SPSS file:** `exports/spss/02_military_army_gendarmerie_1930.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — military_01*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `branch` | string | `nominal` | `structural_key` | Branch (category/text) (text/category) | 0 | `Army`, `Gendarmerie`, `Border Guard` |
| `unit_type` | string | `nominal` | `structural_key` | Unit (metric tons)ype | 0 | `Royal Suite`, `Ministry of War`, `Military School` |
| `officers` | integer | `scale` | `printed_primary` | Officers (count/value) (count/value) | 0 | `4`, `58`, `35` |
| `ncos` | integer | `scale` | `printed_primary` | Ncos (count/value) (count/value) | 0 | `0`, `65`, `836` |
| `volunteers` | integer | `scale` | `printed_primary` | Volunteers (count/value) (count/value) | 0 | `0`, `300`, `11335` |
| `personnel_total_calc` | integer | `scale` | `curator_derived` | Personnel (metric tons)otal calc | 0 | `4`, `58`, `400` |
| `horses` | integer | `scale` | `printed_primary` | Horses (count/value) (count/value) | 0 | `0`, `20`, `145` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 0 | `Treaty of Neuilly (Art. 66) rest` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1931_p445_pdf482` |

### 7.62. `02_censuses_and_surveys/politics_01_parliament_elite_1939_1940.csv` (364 rows × 7 columns)
- **Matching SPSS file:** `exports/spss/02_parliament_elite_1939_1940.sav` — *02 Parliament Elite 1939 1940*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `election_year` | string | `nominal` | `structural_key` | Parliamentary election (XXV Assembly, 1939/40) | 0 | `1939/40` |
| `dimension` | string | `nominal` | `structural_key` | Variable dimension (age/education/occupation) | 0 | `age`, `education`, `occupation` |
| `category` | string | `nominal` | `structural_key` | Category label (text/category) | 0 | `30-34`, `35-39`, `40-44` |
| `status` | string | `nominal` | `structural_key` | Candidate or Elected deputy | 0 | `candidate`, `elected` |
| `region` | string | `nominal` | `structural_key` | Administrative region (7 oblasts) | 0 | `Bourgas`, `Vratsa`, `Plovdiv` |
| `count` | integer | `scale` | `printed_primary` | Number of individuals (use WEIGHT BY count) | 0 | `7`, `5`, `6` |
| `source_ref` | string | `nominal` | `structural_key` | Source citation (text/category) | 0 | `SG_1942_p779_pdf801` |

### 7.63. `02_censuses_and_surveys/politics_02_parliament_elites_1899_1931.csv` (882 rows × 8 columns)
- **Matching SPSS file:** `exports/spss/02_parliament_elites_1899_1931.sav` — *02 Parliament Elites 1899 1931*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `assembly` | string | `nominal` | `structural_key` | Ordinary National Assembly (X-XXIII) | 0 | `X`, `XI`, `XII` |
| `year` | integer | `scale` | `structural_key` | Election year (1899-1931) | 0 | `1899`, `1901`, `1902` |
| `dimension` | string | `nominal` | `structural_key` | Elite dimension (profession / education / party) | 0 | `profession`, `education`, `party` |
| `category` | string | `nominal` | `structural_key` | Category (category/text) (text/category) | 0 | `farmers_landowners`, `industrialists_artisans`, `merchants_bankers` |
| `count` | integer | `scale` | `printed_primary` | Number of elected deputies (use WEIGHT BY count) | 0 | `17`, `35`, `42` |
| `assembly_total` | integer | `scale` | `printed_agg_rate` | Total deputies in assembly (count/value) | 0 | `169`, `167`, `189` |
| `share_pct` | numeric | `scale` | `printed_agg_rate` | Share of assembly (%) | 0 | `10.1`, `21.0`, `22.2` |
| `source_ref` | string | `nominal` | `structural_key` | Source citation (text/category) | 0 | `SG_1931_p453_pdf480`, `SG_1931_p454_pdf481`, `SG_1931_p452_pdf479` |

### 7.64. `02_censuses_and_surveys/politics_03_parliament_elites_harmonized_1899_1940.csv` (16 rows × 12 columns)
- **Matching SPSS file:** `exports/spss/02_parliament_elites_harmonized_1899_1940.sav` — *02 Parliament Elites Harmonized 1899 1940*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `assembly` | string | `nominal` | `structural_key` | Ordinary National Assembly (X-XXV, 16 assemblies) | 0 | `X`, `XI`, `XII` |
| `year` | integer | `scale` | `structural_key` | Election year (1899-1940) | 0 | `1899`, `1901`, `1902` |
| `deputies_total` | integer | `scale` | `printed_agg_rate` | Total elected deputies (count/value) | 0 | `169`, `167`, `189` |
| `farmers_n` | integer | `scale` | `printed_primary` | Farmers & landowners (count) | 0 | `17`, `35`, `42` |
| `farmers_pct` | numeric | `scale` | `printed_agg_rate` | Farmers & landowners (%) | 0 | `10.1`, `21.0`, `22.2` |
| `lawyers_n` | integer | `scale` | `printed_primary` | Lawyers (count) (count/value) | 0 | `63`, `60`, `61` |
| `lawyers_pct` | numeric | `scale` | `printed_agg_rate` | Lawyers (%) (count/value) | 0 | `37.3`, `35.9`, `32.3` |
| `university_completed_n` | integer | `scale` | `printed_primary` | Completed university education (count) | 0 | `45`, `59`, `43` |
| `university_completed_pct` | numeric | `scale` | `printed_agg_rate` | Completed university education (%) | 0 | `26.6`, `35.3`, `31.2` |
| `primary_only_n` | integer | `scale` | `printed_primary` | Primary education only (count) | 0 | `20`, `28`, `39` |
| `primary_only_pct` | numeric | `scale` | `printed_agg_rate` | Primary education only (%) | 0 | `11.8`, `16.8`, `20.6` |
| `source_ref` | string | `nominal` | `structural_key` | Source citation (text/category) | 0 | `SG_1931_p453-454`, `SG_1942_p779` |

### 7.65. `02_censuses_and_surveys/state_01_civil_service_ministries_1941_1942.csv` (19 rows × 9 columns)
- **Matching SPSS file:** `exports/spss/02_civil_service_ministries_1941_1942.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — state_01_ci*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `budget_category` | string | `nominal` | `structural_key` | Budget category (category/text) | 0 | `state_budget`, `autonomous_railways`, `autonomous_funds` |
| `institution_en` | string | `nominal` | `structural_key` | Institution (English) (text/category) | 0 | `Supreme Government (Court, Parli`, `General Directorate of Public De`, `High & Regional Audit Courts (Co` |
| `staff_1941` | numeric | `scale` | `printed_primary` | Staff 1941 (count/value) | 1 | `180`, `170`, `563` |
| `credits_1941_1000_lv` | integer | `scale` | `printed_primary` | Credits 1941 (thousand leva) | 0 | `27468`, `6520`, `25412` |
| `paid_1941_1000_lv` | numeric | `scale` | `printed_primary` | Paid 1941 (thousand leva) | 1 | `30483`, `6950`, `26744` |
| `staff_1942` | numeric | `scale` | `printed_primary` | Staff 1942 (count/value) | 1 | `261`, `134`, `573` |
| `credits_1942_net_1000_lv` | integer | `scale` | `printed_primary` | Credits 1942 (count)et (thousand leva) | 0 | `35325`, `5705`, `26564` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 18 | `Paid 1941 wartime supplements in` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1942_p650-651_pdf672-673` |

### 7.66. `03_regions/cities_01_urban_population_1887_1934.csv` (102 rows × 12 columns)
- **Matching SPSS file:** `exports/spss/03_cities_urban_population_1887_1934.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — cities_01_u*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `city_bg` | string | `nominal` | `structural_key` | City name (Bulgarian) | 0 | `Айтос`, `Асеновград`, `Ахтопол` |
| `city_fr` | string | `nominal` | `structural_key` | City name (French, as printed in 1942 Yearbook) | 0 | `Aïtos`, `Assénovgrade`, `Ahtopol` |
| `pop_1887` | numeric | `scale` | `printed_primary` | Pop 1887 (count/value) | 19 | `3539`, `12191`, `4272` |
| `pop_1900` | numeric | `scale` | `printed_primary` | Pop 1900 (count/value) | 19 | `4589`, `14054`, `5860` |
| `pop_1910` | numeric | `scale` | `printed_primary` | Pop 1910 (count/value) | 19 | `5168`, `12969`, `6616` |
| `pop_1920` | numeric | `scale` | `printed_primary` | Pop 1920 (count/value) | 5 | `7089`, `13990`, `771` |
| `pop_1926` | numeric | `scale` | `printed_primary` | Pop 1926 (count/value) | 5 | `8480`, `17287`, `874` |
| `pop_1934_or_1941` | integer | `scale` | `printed_primary` | Pop 1934 or 1941 (count/value) | 0 | `8680`, `17773`, `972` |
| `growth_pct_1900_1910` | numeric | `scale` | `printed_agg_rate` | Growth (%) 1900 1910 | 19 | `12.6`, `-7.7`, `12.9` |
| `growth_pct_1920_1934` | numeric | `scale` | `printed_agg_rate` | Growth (%) 1920 1934 | 5 | `22.4`, `27.0`, `26.1` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 97 | `1934 column reports South Dobrud` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1942_p27-28_pdf49-50` |

### 7.67. `03_regions/culture_01_chitalishta_by_region_1939_1941.csv` (28 rows × 31 columns)
- **Matching SPSS file:** `exports/spss/03_chitalishta_by_region_1939_1941.sav` — *Chitalishta (Community Centers) by Region (1939-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | Administrative-territorial system (okrug vs. oblast regime) | 0 | `oblast_1941_1942` |
| `ethnicity_type` | string | `nominal` | `structural_key` | Community center classification (bulgarian vs. minority/inorodni) | 0 | `bulgarian`, `armenian`, `jewish` |
| `region_code` | string | `nominal` | `structural_key` | Standardized region code | 0 | `bitola`, `burgas`, `belomorie` |
| `region_bg` | string | `nominal` | `structural_key` | Region name (Bulgarian) | 0 | `Битоля`, `Бургас`, `Беломорие` |
| `region_en` | string | `nominal` | `structural_key` | Region name (English) | 0 | `Bitola`, `Burgas`, `Belomorie (Aegean Thrace)` |
| `residence` | string | `nominal` | `structural_key` | Place of residence (urban / rural / total) | 0 | `urban`, `rural` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | Includes 1941-1942 WWII-administered territories (1=Yes, 0=No) | 0 | `1`, `0` |
| `founded_pre1870` | integer | `scale` | `printed_primary` | Chitalishta founded up to 1870 (count/value) | 0 | `0`, `3`, `1` |
| `founded_1871_1880` | integer | `scale` | `printed_primary` | Chitalishta founded 1871-1880 (count/value) | 0 | `0`, `1`, `7` |
| `founded_1881_1890` | integer | `scale` | `printed_primary` | Chitalishta founded 1881-1890 (count/value) | 0 | `0`, `1`, `3` |
| `founded_1891_1900` | integer | `scale` | `printed_primary` | Chitalishta founded 1891-1900 (count/value) | 0 | `0`, `3`, `5` |
| `founded_1901_1905` | integer | `scale` | `printed_primary` | Chitalishta founded 1901-1905 (count/value) | 0 | `0`, `1`, `10` |
| `founded_1906_1910` | integer | `scale` | `printed_primary` | Chitalishta founded 1906-1910 (count/value) | 0 | `0`, `12`, `14` |
| `founded_1911_1915` | integer | `scale` | `printed_primary` | Chitalishta founded 1911-1915 (count/value) | 0 | `0`, `3`, `2` |
| `founded_1916_1920` | integer | `scale` | `printed_primary` | Chitalishta founded 1916-1920 (count/value) | 0 | `0`, `3`, `7` |
| `founded_1921_1925` | integer | `scale` | `printed_primary` | Chitalishta founded 1921-1925 (count/value) | 0 | `0`, `2`, `11` |
| `founded_1926_1930` | integer | `scale` | `printed_primary` | Chitalishta founded 1926-1930 (count/value) | 0 | `0`, `1`, `214` |
| `founded_1931_1935` | integer | `scale` | `printed_primary` | Chitalishta founded 1931-1935 (count/value) | 0 | `0`, `34`, `24` |
| `founded_1936_1940` | integer | `scale` | `printed_primary` | Chitalishta founded 1936-1940 (count/value) | 0 | `0`, `8`, `41` |
| `founded_1941` | integer | `scale` | `printed_primary` | Chitalishta founded in 1941 (count/value) | 0 | `2`, `7`, `0` |
| `founded_total` | integer | `scale` | `printed_agg_rate` | Total chitalishta founded (count/value) | 0 | `2`, `7`, `22` |
| `active_1939` | integer | `scale` | `printed_primary` | Active chitalishta in 1939 (count/value) | 0 | `0`, `18`, `238` |
| `active_1940` | integer | `scale` | `printed_primary` | Active chitalishta in 1940 (count/value) | 0 | `0`, `18`, `225` |
| `active_1941` | integer | `scale` | `printed_primary` | Active chitalishta in 1941 (count/value) | 0 | `1`, `17`, `208` |
| `stagnant_1939` | integer | `scale` | `printed_primary` | Stagnant/inactive chitalishta in 1939 (count/value) | 0 | `0`, `71`, `57` |
| `stagnant_1940` | integer | `scale` | `printed_primary` | Stagnant/inactive chitalishta in 1940 (count/value) | 0 | `0`, `4`, `90` |
| `stagnant_1941` | integer | `scale` | `printed_primary` | Stagnant/inactive chitalishta in 1941 (count/value) | 0 | `1`, `6`, `5` |
| `ceased_1939` | integer | `scale` | `printed_primary` | Ceased/closed chitalishta in 1939 (count/value) | 0 | `0`, `9`, `6` |
| `ceased_1940` | integer | `scale` | `printed_primary` | Ceased/closed chitalishta in 1940 (count/value) | 0 | `0`, `11`, `6` |
| `ceased_1941` | integer | `scale` | `printed_primary` | Ceased/closed chitalishta in 1941 (count/value) | 0 | `0`, `11`, `6` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p761` |

### 7.68. `03_regions/culture_02_cinemas_by_region_1939_1941.csv` (21 rows × 23 columns)
- **Matching SPSS file:** `exports/spss/03_cinemas_by_region_1939_1941.sav` — *Cinemas by Region and Urban/Rural (1939-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | Administrative-territorial system (okrug vs. oblast regime) | 0 | `oblast_1941_1942`, `national_total_pre_1941` |
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1941`, `1940`, `1939` |
| `residence` | string | `nominal` | `structural_key` | Place of residence (urban / rural / total) | 0 | `urban`, `rural`, `total` |
| `region_code` | string | `nominal` | `structural_key` | Standardized region code | 0 | `bitola`, `burgas`, `belomorie` |
| `region_bg` | string | `nominal` | `structural_key` | Region name (Bulgarian) | 0 | `Битоля`, `Бургас`, `Беломорие` |
| `region_en` | string | `nominal` | `structural_key` | Region name (English) | 0 | `Bitola`, `Burgas`, `Belomorie (Aegean Thrace)` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | Includes 1941-1942 WWII-administered territories (1=Yes, 0=No) | 0 | `1`, `0` |
| `own_private` | integer | `scale` | `printed_primary` | Cinemas owned by private enterprises (count/value) | 0 | `2`, `8`, `3` |
| `own_chitalishte` | integer | `scale` | `printed_primary` | Cinemas owned by chitalishta (community centers) | 0 | `0`, `4`, `1` |
| `own_society` | integer | `scale` | `printed_primary` | Cinemas owned by civic societies / associations (count/value) | 0 | `0`, `2`, `5` |
| `own_state_muni` | integer | `scale` | `printed_primary` | Cinemas owned by state or municipalities (count/value) | 0 | `0`, `1`, `3` |
| `cinemas_total` | integer | `scale` | `printed_agg_rate` | Total number of operating cinemas (count/value) | 0 | `2`, `14`, `5` |
| `days_le100` | integer | `scale` | `printed_primary` | Cinemas operating <=100 days per year | 0 | `0`, `4`, `2` |
| `days_101_200` | integer | `scale` | `printed_primary` | Cinemas operating 101-200 days per year | 0 | `1`, `0`, `4` |
| `days_201_300` | integer | `scale` | `printed_primary` | Cinemas operating 201-300 days per year | 0 | `0`, `4`, `5` |
| `days_301_365` | integer | `scale` | `printed_primary` | Cinemas operating 301-365 days per year | 0 | `1`, `10`, `0` |
| `total_work_days` | integer | `scale` | `printed_agg_rate` | Total cinema operating days per year | 0 | `470`, `4596`, `347` |
| `films_silent` | integer | `scale` | `printed_primary` | Silent films screened (count) | 0 | `0`, `2`, `4` |
| `films_sound` | integer | `scale` | `printed_primary` | Sound films screened (count) | 0 | `140`, `1235`, `110` |
| `films_total` | integer | `scale` | `printed_agg_rate` | Total films screened (silent + sound) | 0 | `140`, `1237`, `110` |
| `film_length_1000m` | integer | `scale` | `printed_primary` | Total length of screened films (1,000 meters) | 0 | `380`, `3228`, `287` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p770` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 20 | `ORIGINAL_1942_PRINT_QUIRK: films` |

### 7.69. `03_regions/oblasti_01_vital_stats_harmonized_1909_1941.csv` (22 rows × 19 columns)
- **Matching SPSS file:** `exports/spss/03_oblasti_vital_stats_1909_1941.sav` — *Oblasti Harmonized Vital Statistics (1909-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | Administrative-territorial system (okrug vs. oblast regime) | 0 | `oblast_1934_1940`, `oblast_1941_1942` |
| `region_code` | string | `nominal` | `structural_key` | Standardized region code | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| `region_bg` | string | `nominal` | `structural_key` | Region name (Bulgarian) | 0 | `Бургас`, `Враца`, `Пловдив` |
| `region_en` | string | `nominal` | `structural_key` | Region name (English) | 0 | `Burgas`, `Vratsa`, `Plovdiv` |
| `period` | string | `nominal` | `structural_key` | Statistical period (year or multi-year average) | 0 | `1909-1912`, `1933-1936`, `1941` |
| `period_midyear` | numeric | `scale` | `structural_key` | Curator-constructed plotting key (`structural-key`): exact arithmetic midpoint `(start_year + end_year) / 2`; exact printed span preserved in `period` | 0 | `1910.5`, `1934.5`, `1941` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | Includes 1941-1942 WWII-administered territories (1=Yes, 0=No) | 0 | `0` |
| `marriages_urban` | integer | `scale` | `printed_primary` | Annual urban marriages (count/value) | 0 | `737`, `519`, `890` |
| `marriages_rural` | integer | `scale` | `printed_primary` | Annual rural marriages (count/value) | 0 | `2284`, `3625`, `2611` |
| `marriages_total` | integer | `scale` | `printed_agg_rate` | Annual total marriages (count/value) | 0 | `3021`, `4144`, `3501` |
| `births_total` | integer | `scale` | `printed_agg_rate` | Annual total live births (count/value) | 0 | `14896`, `19248`, `23292` |
| `birth_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Crude birth rate (per 1,000 population) | 8 | `42.4`, `43.1`, `39.4` |
| `deaths_male` | integer | `scale` | `printed_primary` | Annual male deaths (count/value) | 0 | `5088`, `6018`, `5965` |
| `deaths_female` | integer | `scale` | `printed_primary` | Annual female deaths (count/value) | 0 | `4617`, `5537`, `5687` |
| `deaths_total` | integer | `scale` | `printed_agg_rate` | Annual total deaths (count/value) | 0 | `9705`, `11555`, `11652` |
| `death_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Crude death rate (per 1,000 population) | 8 | `27.6`, `21.0`, `26.0` |
| `natural_increase` | integer | `scale` | `printed_agg_rate` | Annual natural population increase (births minus deaths) | 0 | `5191`, `7693`, `11640` |
| `natural_increase_rate_calc` | numeric | `scale` | `curator_derived` | Natural increase rate (per 1,000 population) | 8 | `14.8`, `21.4`, `17.1` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p97_114_125` |

### 7.70. `03_regions/oblasti_02_health_elections_crime_1939_1941.csv` (8 rows × 21 columns)
- **Matching SPSS file:** `exports/spss/03_oblasti_health_elections_crime_1939_1941.sav` — *Oblasti Multi-Indicator Profile: Health, Elections, Crime (1939-*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | Administrative-territorial system (okrug vs. oblast regime) | 0 | `oblast_1934_1941` |
| `region_code` | string | `nominal` | `structural_key` | Standardized region code | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| `region_bg` | string | `nominal` | `structural_key` | Region name (Bulgarian) | 0 | `Бургас`, `Враца`, `Пловдив` |
| `region_en` | string | `nominal` | `structural_key` | Region name (English) | 0 | `Burgas`, `Vratsa`, `Plovdiv` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | Includes 1941-1942 WWII-administered territories (1=Yes, 0=No) | 0 | `0` |
| `towns_1934` | numeric | `scale` | `printed_primary` | Number of towns in oblast (1934 Census) | 1 | `14`, `9`, `16` |
| `villages_1934` | numeric | `scale` | `printed_primary` | Number of villages in oblast (1934 Census) | 1 | `457`, `449`, `662` |
| `doctors_1941` | numeric | `scale` | `printed_primary` | Licensed physicians (doctors) in 1941 | 1 | `214`, `221`, `363` |
| `dentists_1941` | numeric | `scale` | `printed_primary` | Licensed dentists in 1941 (count/value) | 1 | `71`, `57`, `153` |
| `feldshers_1941` | numeric | `scale` | `printed_primary` | Medical assistants (feldshers) in 1941 | 1 | `98`, `129`, `144` |
| `midwives_1941` | numeric | `scale` | `printed_primary` | Licensed midwives in 1941 (count/value) | 1 | `81`, `98`, `136` |
| `elec_1940_candidates` | numeric | `scale` | `printed_primary` | Candidates in 1939/40 National Assembly elections (count/value) | 1 | `57`, `69`, `75` |
| `elec_1940_elected` | numeric | `scale` | `printed_primary` | Elected deputies in 1939/40 National Assembly elections (count/value) | 1 | `14`, `19`, `26` |
| `elec_1940_voters` | numeric | `scale` | `printed_primary` | Actual voters casting ballots (1939/40 elections) | 1 | `181616`, `292353`, `251434` |
| `elec_1940_electorate` | numeric | `scale` | `printed_primary` | Registered electorate (1939/40 elections) | 1 | `272950`, `421602`, `379158` |
| `elec_1940_turnout_pct` | numeric | `scale` | `printed_agg_rate` | Voter turnout rate in 1939/40 elections (%) | 1 | `66.5`, `69.3`, `66.3` |
| `crimes_1941` | integer | `scale` | `printed_primary` | Total crimes adjudicated in 1941 (count/value) | 0 | `3370`, `3410`, `3059` |
| `convicted_1941` | integer | `scale` | `printed_primary` | Total persons convicted in 1941 (count/value) | 0 | `3483`, `3585`, `3053` |
| `crimes_avg_1937_1940` | integer | `scale` | `printed_agg_rate` | Annual average adjudicated crimes (1937-1940) | 0 | `5657`, `5371`, `5635` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1942_G34_p24_150_777_799` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 0 | `Ruse Oblast re-established in 19` |

### 7.71. `03_regions/oblasti_03_population_taxes_divorces_1926_1941.csv` (8 rows × 47 columns)
- **Matching SPSS file:** `exports/spss/03_oblasti_complete_profile_1926_1941.sav` — *Regional Bulgaria: 8 Oblasti Complete Profile (1926-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | Administrative-territorial system (okrug vs. oblast regime) | 0 | `oblast_1934_1941` |
| `region_code` | string | `nominal` | `structural_key` | Standardized region code | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| `region_bg` | string | `nominal` | `structural_key` | Region name (Bulgarian) | 0 | `Бургас`, `Враца`, `Пловдив` |
| `region_en` | string | `nominal` | `structural_key` | Region name (English) | 0 | `Burgas`, `Vratsa`, `Plovdiv` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | Includes 1941-1942 WWII-administered territories (1=Yes, 0=No) | 0 | `0` |
| `area_km2` | numeric | `scale` | `printed_primary` | Territory area (sq. km) | 1 | `13680.7`, `11142.7`, `15840.3` |
| `localities_1934` | numeric | `scale` | `printed_primary` | Total populated localities (1934 Census) | 1 | `472.0`, `456.0`, `678.0` |
| `pop_1934_male` | numeric | `scale` | `printed_primary` | Male population (1934 Census, final revised) | 1 | `283011.0`, `371473.0`, `400195.0` |
| `pop_1934_female` | numeric | `scale` | `printed_primary` | Female population (1934 Census, final revised) | 1 | `275112.0`, `369177.0`, `403525.0` |
| `pop_1934_total` | numeric | `scale` | `printed_agg_rate` | Total population (1934 Census, final revised) | 1 | `558123.0`, `740650.0`, `803720.0` |
| `pop_1926_total` | numeric | `scale` | `printed_agg_rate` | Total population (1926 Census) | 1 | `487572.0`, `676837.0`, `713409.0` |
| `density_1934_per_km2` | numeric | `scale` | `printed_agg_rate` | Population density in 1934 (persons per sq. km) | 1 | `40.8`, `66.5`, `50.7` |
| `density_1926_per_km2` | numeric | `scale` | `printed_agg_rate` | Population density in 1926 (persons per sq. km) | 1 | `35.6`, `60.7`, `45.0` |
| `pop_growth_1926_1934_pct` | numeric | `scale` | `printed_agg_rate` | Population growth rate 1926-1934 (%) | 1 | `14.47`, `9.43`, `12.66` |
| `doctors_1941` | numeric | `scale` | `printed_primary` | Licensed physicians (doctors) in 1941 | 1 | `214.0`, `221.0`, `363.0` |
| `dentists_1941` | numeric | `scale` | `printed_primary` | Licensed dentists in 1941 (count/value) | 1 | `71.0`, `57.0`, `153.0` |
| `feldshers_1941` | numeric | `scale` | `printed_primary` | Medical assistants (feldshers) in 1941 | 1 | `98.0`, `129.0`, `144.0` |
| `midwives_1941` | numeric | `scale` | `printed_primary` | Licensed midwives in 1941 (count/value) | 1 | `81.0`, `98.0`, `136.0` |
| `med_stations_doctor_1941` | integer | `scale` | `printed_primary` | Rural/regional medical stations led by a doctor (1941) | 0 | `59`, `92`, `87` |
| `med_stations_feldsher_1941` | integer | `scale` | `printed_primary` | Rural/regional medical stations led by a feldsher (1941) | 0 | `30`, `28`, `23` |
| `pharmacies_total_1941` | integer | `scale` | `printed_agg_rate` | Total pharmacies (state + municipal + private + temporary, 1941) | 0 | `37`, `45`, `74` |
| `drogueries_1941` | integer | `scale` | `printed_primary` | Private drogueries / medical supply shops (1941) | 0 | `5`, `1`, `8` |
| `divorces_1925_28_avg` | numeric | `scale` | `printed_agg_rate` | Orthodox divorces (annual average 1925-1928) | 1 | `127.0`, `242.0`, `115.0` |
| `divorces_1933_36_avg` | numeric | `scale` | `printed_agg_rate` | Orthodox divorces (annual average 1933-1936) | 1 | `145.0`, `236.0`, `149.0` |
| `divorces_1941` | integer | `scale` | `printed_primary` | Orthodox divorces in 1941 (count/value) | 0 | `141`, `278`, `127` |
| `divorces_1933_36_per_100k` | numeric | `scale` | `printed_agg_rate` | Orthodox divorces per 100,000 Orthodox inhabitants (1933-1936 avg) | 1 | `29.6`, `33.4`, `23.6` |
| `divorces_1933_36_per_1000mar` | numeric | `scale` | `printed_agg_rate` | Orthodox divorces per 1,000 new marriages (1933-1936 avg) | 1 | `32.2`, `38.8`, `27.1` |
| `turnover_tax_1940_1000lv` | numeric | `scale` | `printed_primary` | Turnover tax collections in 1940 (1,000 nominal leva) | 1 | `23435.0`, `8218.0`, `48486.0` |
| `turnover_tax_1941_1000lv` | numeric | `scale` | `printed_primary` | Turnover tax collections in 1941 (1,000 nominal leva) | 0 | `28077.0`, `10863.0`, `74538.0` |
| `patente_artisans_n_1940` | numeric | `scale` | `printed_primary` | Artisans taxed under patente in 1940 (count) | 1 | `9210.0`, `13166.0`, `17356.0` |
| `patente_libprof_n_1940` | numeric | `scale` | `printed_primary` | Liberal professionals taxed under patente in 1940 (count) | 1 | `697.0`, `775.0`, `1935.0` |
| `elec_1940_turnout_pct` | numeric | `scale` | `printed_agg_rate` | Voter turnout in 1939/40 National Assembly elections (%) | 1 | `66.5`, `69.3`, `66.3` |
| `crimes_1941` | integer | `scale` | `printed_primary` | Total crimes adjudicated in 1941 (count/value) | 0 | `3370`, `3410`, `3059` |
| `convicted_1941` | integer | `scale` | `printed_primary` | Total persons convicted in 1941 (count/value) | 0 | `3483`, `3585`, `3053` |
| `chitalishta_active_1940` | integer | `scale` | `printed_primary` | Active community centers (chitalishta) in 1940 | 0 | `243`, `327`, `279` |
| `chitalishta_active_1941` | integer | `scale` | `printed_primary` | Active community centers (chitalishta) in 1941 | 0 | `225`, `316`, `259` |
| `cinemas_1941` | integer | `scale` | `printed_primary` | Operating cinemas in 1941 (urban + rural) | 0 | `14`, `27`, `23` |
| `doctors_per_10k_pop` | numeric | `scale` | `printed_agg_rate` | Licensed physicians per 10,000 inhabitants (1934 pop base) | 1 | `3.83`, `2.98`, `4.52` |
| `dentists_per_10k_pop` | numeric | `scale` | `printed_agg_rate` | Licensed dentists per 10,000 inhabitants (1934 pop base) | 1 | `1.27`, `0.77`, `1.9` |
| `pharmacies_per_100k_pop` | numeric | `scale` | `printed_agg_rate` | Total pharmacies per 100,000 inhabitants (1934 pop base) | 1 | `6.63`, `6.08`, `9.21` |
| `turnover_tax_1940_lv_pc` | numeric | `scale` | `printed_agg_rate` | Commercial/industrial turnover tax per capita in 1940 (leva) | 1 | `41.99`, `11.1`, `60.33` |
| `libprof_per_10k_pop_1940` | numeric | `scale` | `printed_agg_rate` | Liberal professionals per 10,000 inhabitants in 1940 | 1 | `12.49`, `10.46`, `24.08` |
| `crimes_1941_per_100k_pop` | numeric | `scale` | `printed_agg_rate` | Adjudicated crimes in 1941 per 100,000 inhabitants (1934 pop base) | 1 | `603.8`, `460.4`, `380.6` |
| `chitalishta_1940_per_100k_pop` | numeric | `scale` | `printed_agg_rate` | Active chitalishta in 1940 per 100,000 inhabitants | 1 | `43.5`, `44.2`, `34.7` |
| `cinemas_1941_per_100k_pop` | numeric | `scale` | `printed_agg_rate` | Operating cinemas in 1941 per 100,000 inhabitants (1934 pop base) | 1 | `2.51`, `3.65`, `2.86` |
| `source_ref` | string | `nominal` | `structural_key` | Primary archival source citation | 0 | `1936_G28_p18-19 + 1942_G34_p106_` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote or methodological caveat | 0 | `Per-capita rates use final 1934 ` |

### 7.72. `03_regions/oblasti_04_taxes_panel_1937_1941.csv` (41 rows × 19 columns)
- **Verbatim primary source headings (`SG 1942`, pp. 667–668 / PDF pp. 689–690):** Table 5: *Данъкъ върху оборота — постѫпления по области* (*Impôt sur le chiffre d'affaires — recouvrements par régions administratives*); Table 6: *Патентъ, замѣнящъ данъкъ занятие — облогъ по области* (*Данъкъ отъ занаятчии* / *Данъкъ отъ свободни професии — общо*, `patente_libprof_taxpayers` = total of minimum + above-minimum patente taxpayers).
- **Matching SPSS file:** `exports/spss/03_oblasti_taxes_panel_1937_1941.sav` — *Regional Bulgaria: Oblasti Annual Tax Panel (1937-1941)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | Administrative-territorial system (okrug vs. oblast regime) | 0 | `oblast_1934_1940`, `oblast_1941_1942` |
| `region_code` | string | `nominal` | `structural_key` | Standardized region code | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| `region_bg` | string | `nominal` | `structural_key` | Region name (Bulgarian) | 0 | `Бургас`, `Враца`, `Пловдив` |
| `region_en` | string | `nominal` | `structural_key` | Region name (English) | 0 | `Burgas`, `Vratsa`, `Plovdiv` |
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1937`, `1938`, `1939` |
| `is_subregion_city` | integer | `nominal` | `structural_key` | Sub-regional city row flag (1=Sofia City only, 0=Full Oblast) | 0 | `0`, `1` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | Includes 1941-1942 WWII-administered territories (1=Yes, 0=No) | 0 | `0` |
| `turnover_general_taxpayers` | integer | `scale` | `printed_primary` | Turnover tax payers under general rules (count) | 0 | `239`, `321`, `309` |
| `turnover_general_1000lv` | integer | `scale` | `printed_primary` | Turnover tax under general rules (1,000 nominal leva) | 0 | `9843`, `11051`, `11342` |
| `turnover_special_taxpayers` | integer | `scale` | `printed_primary` | Turnover tax payers under special rules (count) | 0 | `967`, `1139`, `1072` |
| `turnover_special_1000lv` | integer | `scale` | `printed_primary` | Turnover tax under special rules (1,000 nominal leva) | 0 | `3056`, `6105`, `6170` |
| `turnover_total_taxpayers` | integer | `scale` | `printed_agg_rate` | Total turnover tax payers (count) | 0 | `1206`, `1460`, `1381` |
| `turnover_total_1000lv` | integer | `scale` | `printed_agg_rate` | Total turnover tax collections (1,000 nominal leva) | 0 | `12899`, `17156`, `17512` |
| `patente_artisans_taxpayers` | integer | `scale` | `printed_primary` | Artisans paying patente tax (count) | 0 | `9240`, `7854`, `8960` |
| `patente_artisans_1000lv` | integer | `scale` | `printed_primary` | Patente tax assessed on artisans (1,000 nominal leva) | 0 | `4623`, `4166`, `4610` |
| `patente_libprof_taxpayers` | integer | `scale` | `printed_primary` | Liberal professionals paying patente tax (count) | 0 | `670`, `608`, `643` |
| `patente_libprof_1000lv` | integer | `scale` | `printed_primary` | Patente tax assessed on liberal professions (1,000 nominal leva) | 0 | `1006`, `1055`, `1120` |
| `turnover_lv_per_capita_1934pop` | numeric | `scale` | `printed_agg_rate` | Turnover tax per capita in leva (using 1934 pop base; pre-1941) | 9 | `23.11`, `30.74`, `31.38` |
| `source_ref` | string | `nominal` | `structural_key` | Primary archival source citation | 0 | `1942_G34_p667_668` |

### 7.73. `03_regions/okruzi_01_population_density_1920_1926.csv` (16 rows × 13 columns)
- **Matching SPSS file:** `exports/spss/03_okruzi_population_1920_1926.sav` — *Okruzi Population and Density (1920-1926)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | Administrative-territorial system (okrug vs. oblast regime) | 0 | `okrug_1909_1933` |
| `region_code` | string | `nominal` | `structural_key` | Standardized region code | 0 | `OKR_BURGAS`, `OKR_VARNA`, `OKR_VIDIN` |
| `region_bg` | string | `nominal` | `structural_key` | Region name (Bulgarian) | 0 | `Бургас`, `Варна`, `Видин` |
| `region_en` | string | `nominal` | `structural_key` | Region name (English) | 0 | `Burgas`, `Varna`, `Vidin` |
| `area_km2` | numeric | `scale` | `printed_primary` | Administrative territory area (sq. km) | 0 | `13618.3`, `3809.7`, `4236.4` |
| `pop_1926_male` | integer | `scale` | `printed_primary` | Male population (1926 Census) | 0 | `245667`, `116291`, `138049` |
| `pop_1926_female` | integer | `scale` | `printed_primary` | Female population (1926 Census) | 0 | `239092`, `113830`, `138855` |
| `pop_1926_total` | integer | `scale` | `printed_agg_rate` | Total population (1926 Census) | 0 | `484759`, `230121`, `276904` |
| `pop_1920_total` | integer | `scale` | `printed_agg_rate` | Total population (1920 Census) | 0 | `432755`, `203137`, `249282` |
| `density_1926_per_km2` | numeric | `scale` | `printed_agg_rate` | Population density in 1926 (persons per sq. km) | 0 | `35.6`, `60.4`, `65.4` |
| `density_1920_per_km2` | numeric | `scale` | `printed_agg_rate` | Population density in 1920 (persons per sq. km) | 0 | `31.8`, `53.3`, `58.8` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | Includes 1941-1942 WWII-administered territories (1=Yes, 0=No) | 0 | `0` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1931_G23_p22-23` |

### 7.74. `03_regions/okruzi_02_vital_stats_1909_1928.csv` (43 rows × 20 columns)
- **Matching SPSS file:** `exports/spss/03_okruzi_vital_stats_1909_1928.sav` — *Okruzi Vital Statistics (1909-1928)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | Administrative-territorial system (okrug vs. oblast regime) | 0 | `okrug_1909_1933` |
| `region_code` | string | `nominal` | `structural_key` | Standardized region code | 0 | `OKR_BURGAS`, `OKR_VARNA`, `OKR_VIDIN` |
| `region_bg` | string | `nominal` | `structural_key` | Region name (Bulgarian) | 0 | `Бургас`, `Варна`, `Видин` |
| `region_en` | string | `nominal` | `structural_key` | Region name (English) | 0 | `Burgas`, `Varna`, `Vidin` |
| `period` | string | `nominal` | `structural_key` | Statistical period (year or multi-year average) | 0 | `1909-1912`, `1919-1922`, `1925-1928` |
| `period_midyear` | numeric | `scale` | `structural_key` | Curator-constructed plotting key (`structural-key`): exact arithmetic midpoint `(start_year + end_year) / 2`; exact printed span preserved in `period` | 0 | `1910.5`, `1920.5`, `1926.5` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | Includes 1941-1942 WWII-administered territories (1=Yes, 0=No) | 0 | `0` |
| `marriages_urban_avg` | integer | `scale` | `printed_agg_rate` | Annual average urban marriages (period avg) | 0 | `737`, `1561`, `1206` |
| `marriages_rural_avg` | integer | `scale` | `printed_agg_rate` | Annual average rural marriages (period avg) | 0 | `2284`, `4424`, `3924` |
| `marriages_total_avg` | integer | `scale` | `printed_agg_rate` | Annual average total marriages (period avg) | 0 | `3021`, `5985`, `5130` |
| `births_total_avg` | integer | `scale` | `printed_agg_rate` | Annual average live births (period avg) | 0 | `14896`, `18383`, `19690` |
| `birth_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Crude birth rate (per 1,000 population) | 0 | `42.4`, `42.9`, `40.6` |
| `deaths_male_avg` | integer | `scale` | `printed_agg_rate` | Annual average male deaths (period avg) | 0 | `5088`, `5668`, `5127` |
| `deaths_female_avg` | integer | `scale` | `printed_agg_rate` | Annual average female deaths (period avg) | 0 | `4617`, `5431`, `4704` |
| `deaths_total_avg` | integer | `scale` | `printed_agg_rate` | Annual average total deaths (period avg) | 0 | `9705`, `11099`, `9831` |
| `death_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Crude death rate (per 1,000 population) | 0 | `27.6`, `25.9`, `20.3` |
| `natural_increase_avg` | integer | `scale` | `printed_agg_rate` | Annual average natural increase (period avg) | 0 | `5191`, `7284`, `9859` |
| `natural_increase_rate_calc` | numeric | `scale` | `curator_derived` | Natural increase rate (per 1,000 population) | 0 | `14.8`, `17.0`, `20.3` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1931_G23_p60_73_91` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 42 | `ORIGINAL_1931_PRINT_QUIRK: Sofia` |

### 7.75. `03_regions/okruzi_03_socioeconomic_profile_1926_1930.csv` (16 rows × 45 columns)
- **Matching SPSS file:** `exports/spss/03_okruzi_socioeconomic_profile_1926_1930.sav` — *Regional Bulgaria: 16 Okruzi Socioeconomic Profile (1926-1930*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `admin_system` | string | `nominal` | `structural_key` | Administrative-territorial system (okrug vs. oblast regime) | 0 | `okrug_1909_1933` |
| `region_code` | string | `nominal` | `structural_key` | Standardized region code | 0 | `OKR_BURGAS`, `OKR_VARNA`, `OKR_VIDIN` |
| `region_bg` | string | `nominal` | `structural_key` | Region name (Bulgarian) | 0 | `Бургас`, `Варна`, `Видин` |
| `region_en` | string | `nominal` | `structural_key` | Region name (English) | 0 | `Burgas`, `Varna`, `Vidin` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | Includes 1941-1942 WWII-administered territories (1=Yes, 0=No) | 0 | `0` |
| `area_km2` | numeric | `scale` | `printed_primary` | Territory area (sq. km) | 0 | `13618.3`, `3809.7`, `4236.4` |
| `pop_1920_total` | integer | `scale` | `printed_agg_rate` | Total population (1920 Census) | 0 | `432755`, `203137`, `249282` |
| `pop_1926_total` | integer | `scale` | `printed_agg_rate` | Total population (1926 Census) | 0 | `484759`, `230121`, `276904` |
| `density_1926_per_km2` | numeric | `scale` | `printed_agg_rate` | Population density in 1926 (persons per sq. km) | 0 | `35.6`, `60.4`, `65.4` |
| `pop_growth_1920_1926_pct` | numeric | `scale` | `printed_agg_rate` | Population growth rate 1920-1926 (%) | 0 | `12.02`, `13.28`, `11.08` |
| `orthodox_pop_1926_urban` | integer | `scale` | `printed_primary` | Greek-Orthodox urban population (1926 Census) | 0 | `113012`, `52258`, `35185` |
| `orthodox_pop_1926_rural` | integer | `scale` | `printed_primary` | Greek-Orthodox rural population (1926 Census) | 0 | `314119`, `123395`, `231294` |
| `orthodox_pop_1926_total` | integer | `scale` | `printed_agg_rate` | Greek-Orthodox total population (1926 Census) | 0 | `427131`, `175653`, `266479` |
| `orthodox_share_of_pop_pct` | numeric | `scale` | `printed_agg_rate` | Greek-Orthodox share of total Okrug population in 1926 (%) | 0 | `88.11`, `76.33`, `96.24` |
| `orthodox_urban_pct_1926` | numeric | `scale` | `printed_agg_rate` | Urban share among Greek-Orthodox population in 1926 (%) | 0 | `26.46`, `29.75`, `13.2` |
| `birth_rate_1925_28` | numeric | `scale` | `printed_agg_rate` | Crude birth rate per 1,000 population (1925-1928 avg) | 0 | `40.6`, `36.1`, `32.8` |
| `death_rate_1925_28` | numeric | `scale` | `printed_agg_rate` | Crude death rate per 1,000 population (1925-1928 avg) | 0 | `20.3`, `19.1`, `16.6` |
| `nat_increase_rate_1925_28` | numeric | `scale` | `printed_agg_rate` | Natural population increase rate per 1,000 (1925-1928 avg) | 0 | `20.3`, `17.0`, `16.2` |
| `divorces_1925_28_avg` | integer | `scale` | `printed_agg_rate` | Orthodox divorces (annual average 1925-1928) | 0 | `127`, `72`, `147` |
| `divorces_1929` | integer | `scale` | `printed_primary` | Orthodox divorces in 1929 (count/value) | 0 | `123`, `101`, `106` |
| `divorces_1925_28_per_100k` | numeric | `scale` | `printed_agg_rate` | Orthodox divorces per 100,000 Orthodox inhabitants (1925-1928 avg) | 0 | `29.7`, `41.0`, `55.2` |
| `divorces_1925_28_per_1000mar` | numeric | `scale` | `printed_agg_rate` | Orthodox divorces per 1,000 new marriages (1925-1928 avg) | 0 | `24.7`, `29.7`, `51.4` |
| `farms_1926_n` | integer | `scale` | `printed_primary` | Total agricultural farms (1926 Census) | 0 | `65597`, `28126`, `37926` |
| `farms_area_1926_dca` | numeric | `scale` | `printed_primary` | Total agricultural land area exploited by farms (decares, 1926) | 0 | `5182716.9`, `1657201.2`, `2949200.5` |
| `avg_farm_size_1926_dca` | numeric | `scale` | `printed_agg_rate` | Average exploited land area per farm (decares, 1926) | 0 | `79.01`, `58.92`, `77.76` |
| `agr_workers_1926_total` | integer | `scale` | `printed_agg_rate` | Persons permanently occupied in agriculture (1926 Census) | 0 | `200920`, `87997`, `146739` |
| `agr_workers_pct_pop_1926` | numeric | `scale` | `printed_agg_rate` | Permanent agricultural workers as % of total population (1926) | 0 | `41.45`, `38.24`, `52.99` |
| `encouraged_factories_1930` | numeric | `scale` | `printed_primary` | Private state-encouraged industrial establishments (Dec 1930) | 3 | `111.0`, `67.0`, `60.0` |
| `factories_per_100k_pop` | numeric | `scale` | `printed_agg_rate` | State-encouraged factories per 100,000 inhabitants (1930) | 3 | `22.9`, `29.12`, `21.67` |
| `dept_rev_reg_1929_30_lv` | integer | `scale` | `printed_primary` | Departmental regular fiscal revenues 1929/30 (nominal leva) | 0 | `6631291`, `5886669`, `1963060` |
| `dept_rev_total_1929_30_lv` | integer | `scale` | `printed_agg_rate` | Departmental total fiscal revenues 1929/30 (nominal leva) | 0 | `14171120`, `10768542`, `4362916` |
| `dept_exp_total_1929_30_lv` | integer | `scale` | `printed_agg_rate` | Departmental total fiscal expenditures 1929/30 (nominal leva) | 0 | `14159099`, `10685943`, `4317588` |
| `dept_rev_lv_per_capita` | numeric | `scale` | `printed_agg_rate` | Departmental total fiscal revenue per capita 1929/30 (leva) | 0 | `29.23`, `46.8`, `15.76` |
| `chitalishta_active_1928` | integer | `scale` | `printed_primary` | Active chitalishta in 1928 (count/value) | 0 | `136`, `114`, `118` |
| `chitalishta_members_1928` | integer | `scale` | `printed_primary` | Members of active chitalishta in 1928 (count/value) | 0 | `6366`, `5050`, `5665` |
| `chitalishta_active_1929` | integer | `scale` | `printed_primary` | Active chitalishta in 1929 (count/value) | 0 | `188`, `124`, `138` |
| `chitalishta_members_1929` | integer | `scale` | `printed_primary` | Members of active chitalishta in 1929 (count/value) | 0 | `8497`, `5090`, `6530` |
| `chitalishta_members_per_1000_1929` | numeric | `scale` | `printed_agg_rate` | Chitalishta members per 1,000 inhabitants in 1929 | 0 | `17.53`, `22.12`, `23.58` |
| `crimes_1911` | numeric | `scale` | `printed_primary` | Total crimes committed in Okrug in 1911 (count/value) | 4 | `868.0`, `780.0`, `574.0` |
| `crimes_1927` | integer | `scale` | `printed_primary` | Total crimes committed in Okrug in 1927 (count/value) | 0 | `2282`, `1125`, `955` |
| `crimes_1928` | integer | `scale` | `printed_primary` | Total crimes committed in Okrug in 1928 (count/value) | 0 | `2309`, `1292`, `946` |
| `convicted_1928` | integer | `scale` | `printed_primary` | Total persons convicted for crimes in Okrug in 1928 (count/value) | 0 | `2621`, `1370`, `1007` |
| `crimes_1928_per_100k_pop` | numeric | `scale` | `printed_agg_rate` | Crimes in 1928 per 100,000 inhabitants (1926 pop base) | 0 | `476.3`, `561.4`, `341.6` |
| `source_ref` | string | `nominal` | `structural_key` | Primary archival source citation | 0 | `1931_G23_p22-23_70_73_91_125_238` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote or methodological caveat | 0 | `Encouraged factories 1930 combin` |

### 7.76. `03_regions/region_crosswalk_okruzi_to_oblasti.csv` (19 rows × 11 columns)
- **Matching SPSS file:** `exports/spss/03_region_crosswalk_okruzi_to_oblasti.sav` — *Administrative Crosswalk: 16 Okruzi to 7 Oblasti (1934 Reform)*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `okrug_code_pre1934` | string | `nominal` | `structural_key` | Pre-1934 Okrug administrative identifier code | 0 | `OKR_BURGAS`, `OKR_VIDIN`, `OKR_VRATSA` |
| `okrug_bg` | string | `nominal` | `structural_key` | Pre-1934 Okrug administrative name (Bulgarian archival) | 0 | `Бургас`, `Видин`, `Враца` |
| `okrug_en` | string | `nominal` | `structural_key` | Pre-1934 Okrug administrative name (English UNGEGN) | 0 | `Burgas Okrug`, `Vidin Okrug`, `Vratsa Okrug` |
| `oblast_code_1934_1940` | string | `nominal` | `structural_key` | Target 1934–1940 Oblast administrative code (7-Oblast system) | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| `oblast_bg_note` | string | `nominal` | `structural_key` | Target 1934 Oblast name & boundary note (Bulgarian) | 0 | `Бургас`, `Враца`, `Пловдив` |
| `oblast_en_note` | string | `nominal` | `structural_key` | Target 1934 Oblast name & boundary note (English) | 0 | `Burgas Oblast`, `Vratsa Oblast`, `Plovdiv Oblast` |
| `oblast_code_1941_1942` | string | `nominal` | `structural_key` | Target 1941–1942 Oblast administrative code (incl. WWII territories) | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| `mapping_type` | string | `nominal` | `structural_key` | Okrug-to-Oblast boundary mapping type (1-to-1 / split) | 0 | `exact_many_to_one`, `split_okrug`, `reestablished_1941` |
| `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | Includes 1941-1942 WWII-administered territories (1=Yes, 0=No) | 0 | `0`, `1` |
| `harmonization_note` | string | `nominal` | `structural_key` | Historical boundary harmonization note (1934 reform) | 0 | `All 12 okoliis transferred intac`, `All 4 okoliis (Belogradchik, Vid`, `All 5 okoliis merged into Vratsa` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1931_G23_p22-23 + 1942_G34_p22-2` |

### 7.77. `04_international/intl_01_vital_stats_41_countries_1935_1939.csv` (123 rows × 23 columns)
- **Matching SPSS file:** `exports/spss/04_intl_vital_stats_41_countries_1935_1939.sav` — *International Vital Statistics Benchmark (41 Countries, League o*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `region` | string | `nominal` | `structural_key` | World geographic region / continent | 0 | `Europe`, `Americas`, `Asia` |
| `country_code_iso3` | string | `nominal` | `structural_key` | ISO 3166-1 alpha-3 country code (historical extensions for UK parts) | 0 | `BEL`, `BGR`, `GBR_EW` |
| `country_bg` | string | `nominal` | `structural_key` | Country name (Bulgarian) | 0 | `Белгия`, `България`, `Англия и Уелс` |
| `country_en` | string | `nominal` | `structural_key` | Country name (English) | 0 | `Belgium`, `Bulgaria`, `England and Wales` |
| `year` | integer | `scale` | `structural_key` | Calendar year (count/value) | 0 | `1937`, `1938`, `1939` |
| `pop_midyear` | integer | `scale` | `structural_key` | Mid-year population (count/value) | 0 | `8346089`, `8373887`, `8391415` |
| `marriages` | numeric | `scale` | `printed_primary` | Total marriages (count/value) | 11 | `63435`, `61549`, `54871` |
| `marriage_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Crude marriage rate (per 1,000 population) | 11 | `7.6`, `7.34`, `6.42` |
| `divorces` | numeric | `scale` | `printed_primary` | Total divorces (count/value) | 55 | `3208`, `3501`, `3423` |
| `divorce_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Crude divorce rate (per 1,000 population) | 55 | `0.38`, `0.42`, `0.41` |
| `live_births` | integer | `scale` | `printed_primary` | Total live births (count/value) | 0 | `127506`, `132345`, `128758` |
| `birth_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Crude birth rate (per 1,000 population) | 0 | `15.3`, `15.8`, `24.3` |
| `illegitimate_births` | numeric | `scale` | `printed_primary` | Illegitimate live births (out-of-wedlock) | 51 | `3207`, `3317`, `3150` |
| `illegitimate_pct_births` | numeric | `scale` | `printed_agg_rate` | Illegitimate births share of all live births (%) | 51 | `2.5`, `2.6`, `2.4` |
| `deaths` | integer | `scale` | `printed_primary` | Total deaths (count/value) | 0 | `109140`, `109631`, `115586` |
| `death_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Crude death rate (per 1,000 population) | 0 | `13.1`, `13.8`, `13.6` |
| `infant_deaths_under_1` | numeric | `scale` | `printed_primary` | Infant deaths under age 1 (count/value) | 8 | `9461`, `9853`, `9457` |
| `infant_mort_per_100_births` | numeric | `scale` | `printed_agg_rate` | Infant mortality rate (deaths under age 1 per 100 live births) | 8 | `7.4`, `7.5`, `8.2` |
| `natural_increase` | integer | `scale` | `printed_agg_rate` | Annual natural population increase (births minus deaths) | 0 | `18366`, `22714`, `13172` |
| `natural_increase_per_1000` | numeric | `scale` | `printed_agg_rate` | Natural population increase rate (per 1,000 population) | 0 | `2.2`, `2.7`, `1.5` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 88 | `Fn.1: Divorces for Greek-Orthodo`, `Great Britain constituent unit`, `Fn.2: Excludes military deaths i` |
| `data_tier` | string | `nominal` | `structural_key` | Data provenance tier (primary vs. secondary_compiled) | 0 | `secondary_compiled (League of Na` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1941_G33_p830-833` |

### 7.78. `04_international/intl_02_life_expectancy_29_countries_1870_1937.csv` (66 rows × 12 columns)
- **Matching SPSS file:** `exports/spss/04_intl_life_expectancy_29_countries_1870_1937.sav` — *International Life Expectancy Benchmark (29 Countries, 1870-1937*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `country_code_iso3` | string | `nominal` | `structural_key` | ISO 3166-1 alpha-3 country code (historical extensions for UK parts) | 0 | `GBR_EW`, `GBR_SCT`, `IRL` |
| `country_bg` | string | `nominal` | `structural_key` | Country name (Bulgarian) | 0 | `Англия и Уелс`, `Шотландия`, `Независима Ирландия` |
| `country_en` | string | `nominal` | `structural_key` | Country name (English) | 0 | `England and Wales`, `Scotland`, `Ireland` |
| `era_slot` | string | `nominal` | `structural_key` | Historical era slot (late_19c, early_20c, interwar) | 0 | `late_19c`, `early_20c`, `interwar` |
| `period` | string | `nominal` | `structural_key` | Statistical period (year or multi-year average) | 0 | `1871-1880`, `1901-1910`, `1933-1935` |
| `period_midyear` | numeric | `scale` | `structural_key` | Curator-constructed plotting key (`structural-key`): exact arithmetic midpoint `(start_year + end_year) / 2`; exact printed span preserved in `period` | 0 | `1874.5`, `1906`, `1934` |
| `life_exp_male` | numeric | `scale` | `printed_primary` | Life expectancy at birth, male (years) | 0 | `41.35`, `48.53`, `59.65` |
| `life_exp_female` | numeric | `scale` | `printed_primary` | Life expectancy at birth, female (years) | 1 | `44.62`, `52.38`, `63.63` |
| `life_exp_both_approx` | numeric | `scale` | `printed_primary` | Approximate life expectancy at birth, both sexes avg (years) | 0 | `42.98`, `50.45`, `61.64` |
| `data_tier` | string | `nominal` | `structural_key` | Data provenance tier (primary vs. secondary_compiled) | 0 | `secondary_compiled (League of Na` |
| `source_ref` | string | `nominal` | `structural_key` | Exact primary source citation (Yearbook volume & printed page) | 0 | `1941_G33_p835` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote, scope caveat, or documented print quirk | 56 | `ORIGINAL_1941_PRINT_QUIRK: 1900-`, `ORIGINAL_1941_PRINT_QUIRK: 3rd p`, `Fn.1: 42.28 refers to both sexes` |

### 7.79. `04_international/intl_03_active_pop_sectors_1910_1934.csv` (57 rows × 19 columns)
- **Matching SPSS file:** `exports/spss/04_intl_active_pop_sectors_1910_1934.sav` — *International Benchmark: Active Population by Economic Sector (3*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `country_code_iso3` | string | `nominal` | `structural_key` | ISO 3166-1 alpha-3 country code | 0 | `BEL`, `BGR`, `GBR` |
| `country_bg` | string | `nominal` | `structural_key` | Country name (Bulgarian) | 0 | `Белгия (без Йопен-Малмеди)`, `България`, `Великобритания` |
| `country_en` | string | `nominal` | `structural_key` | Country name (English) | 0 | `Belgium`, `Bulgaria`, `Great Britain` |
| `census_year` | integer | `scale` | `structural_key` | Population census year (1910, 1920, 1926) | 0 | `1920`, `1930`, `1934` |
| `agriculture_1000` | numeric | `scale` | `printed_primary` | Active labor force in agriculture, forestry & fishing (thousands) | 0 | `617.5`, `641.5`, `2740.1` |
| `industry_1000` | numeric | `scale` | `printed_primary` | Active labor force in industry & mining (thousands) | 0 | `1567.9`, `1833.5`, `280.4` |
| `commerce_1000` | numeric | `scale` | `printed_primary` | Active labor force in commerce & communications (thousands) | 0 | `585.2`, `794.0`, `181.1` |
| `army_1000` | numeric | `scale` | `printed_primary` | Active personnel in army & navy (thousands) | 1 | `68.8`, `54.2`, `29.7` |
| `public_services_1000` | numeric | `scale` | `printed_primary` | Active labor force in public services & liberal professions (thousands) | 0 | `222.3`, `269.1`, `95.1` |
| `domestic_1000` | numeric | `scale` | `printed_primary` | Active labor force in domestic & personal service (thousands) | 2 | `143.5`, `158.0`, `82.6` |
| `pct_agriculture` | numeric | `scale` | `printed_agg_rate` | Share of active labor force in agriculture, forestry & fishing (%) | 5 | `19.3`, `17.1`, `79.8` |
| `pct_industry` | numeric | `scale` | `printed_agg_rate` | Share of active labor force in industry & mining (%) | 5 | `48.9`, `8.2`, `50.5` |
| `pct_commerce` | numeric | `scale` | `printed_agg_rate` | Share of active labor force in commerce & communications (%) | 5 | `18.3`, `21.2`, `3.4` |
| `pct_army` | numeric | `scale` | `printed_agg_rate` | Share of active labor force in army & navy (%) | 6 | `2.1`, `1.4`, `0.9` |
| `pct_public_services` | numeric | `scale` | `printed_agg_rate` | Share of active labor force in public services & liberal professions (%) | 5 | `6.9`, `7.2`, `2.8` |
| `pct_domestic` | numeric | `scale` | `printed_agg_rate` | Share of active labor force in domestic & personal service (%) | 7 | `4.5`, `4.2`, `2.4` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote or methodological caveat | 50 | `Excl. Eupen-Malmedy`, `Note 1: +87.0k (2.5%) unallocate`, `Excl. Memel` |
| `data_tier` | string | `nominal` | `structural_key` | Data provenance tier (primary vs. secondary_compiled) | 0 | `secondary_compiled (League of Na` |
| `source_ref` | string | `nominal` | `structural_key` | Primary archival source citation | 0 | `1941_G33_p829` |

### 7.80. `04_international/intl_04_radios_motor_vehicles_1936_1938.csv` (45 rows × 21 columns)
- **Matching SPSS file:** `exports/spss/04_intl_radios_motor_vehicles_1936_1938.sav` — *International Benchmark: Radios & Motor Vehicles (45 Countries,*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `region` | string | `nominal` | `structural_key` | World geographic region / continent | 0 | `Americas`, `Oceania`, `Europe` |
| `country_code_iso3` | string | `nominal` | `structural_key` | ISO 3166-1 alpha-3 country code | 0 | `ARG`, `AUS`, `AUT` |
| `country_bg` | string | `nominal` | `structural_key` | Country name (Bulgarian) | 0 | `Аржентина`, `Австралия`, `Австрия` |
| `country_en` | string | `nominal` | `structural_key` | Country name (English) | 0 | `Argentina`, `Australia`, `Austria` |
| `radios_1936` | numeric | `scale` | `printed_primary` | Licensed radio receivers in 1936 (count/value) | 5 | `950000.0`, `887015.0`, `593815.0` |
| `radios_1937` | numeric | `scale` | `printed_primary` | Licensed radio receivers in 1937 (count/value) | 6 | `1095000.0`, `1008595.0`, `619623.0` |
| `radios_1938` | numeric | `scale` | `printed_primary` | Licensed radio receivers in 1938 (count/value) | 11 | `1100000.0`, `1102000.0`, `1126000.0` |
| `radios_per_1000_pop` | numeric | `scale` | `printed_agg_rate` | Radio receivers per 1,000 inhabitants (1938, or latest 1936-37) | 5 | `91.0`, `161.0`, `92.0` |
| `automobiles_1937` | numeric | `scale` | `printed_primary` | Passenger automobiles & buses in 1937 (count/value) | 11 | `211994.0`, `518165.0`, `145114.0` |
| `trucks_1937` | numeric | `scale` | `printed_primary` | Trucks / commercial vehicles in 1937 (count/value) | 11 | `55763.0`, `231966.0`, `75259.0` |
| `vehicles_total_1937` | numeric | `scale` | `printed_agg_rate` | Total motor vehicles (excl. motorcycles) in 1937 | 11 | `267757.0`, `750131.0`, `220373.0` |
| `inhabitants_per_vehicle_1937` | numeric | `scale` | `printed_agg_rate` | Inhabitants per motor vehicle in 1937 | 11 | `45.0`, `13.0`, `38.0` |
| `automobiles_1938` | numeric | `scale` | `printed_primary` | Passenger automobiles & buses in 1938 (count/value) | 9 | `221396.0`, `578000.0`, `150681.0` |
| `trucks_1938` | numeric | `scale` | `printed_primary` | Trucks / commercial vehicles in 1938 (count/value) | 9 | `57871.0`, `221750.0`, `76226.0` |
| `vehicles_total_1938` | numeric | `scale` | `printed_agg_rate` | Total motor vehicles (excl. motorcycles) in 1938 | 8 | `279267.0`, `799750.0`, `226907.0` |
| `inhabitants_per_vehicle_1938` | numeric | `scale` | `printed_agg_rate` | Inhabitants per motor vehicle in 1938 | 8 | `46.0`, `9.0`, `37.0` |
| `vehicles_per_1000_pop_1938` | numeric | `scale` | `printed_agg_rate` | Motor vehicles per 1,000 inhabitants in 1938 (1000 / inhabitants_per_vehicle) | 8 | `21.74`, `111.11`, `27.03` |
| `motorcycles_1938` | numeric | `scale` | `printed_primary` | Motorcycles in 1938 (count/value) | 12 | `2000.0`, `80250.0`, `67946.0` |
| `data_tier` | string | `nominal` | `structural_key` | Data provenance tier (primary vs. secondary_compiled) | 0 | `secondary_compiled (League of Na` |
| `source_ref` | string | `nominal` | `structural_key` | Primary archival source citation | 0 | `1941_G33_p850_853` |
| `source_note` | string | `nominal` | `structural_key` | Archival footnote or methodological caveat | 37 | `per_1000 = 1937`, `1938 excl. Sudetenland`, `1938 incl. Austria & Sudetenland` |

### 7.81. `04_international/intl_05_foreign_trade_43_countries_1934_1940.csv` (43 rows × 22 columns)
- **Matching SPSS file:** `exports/spss/04_intl_foreign_trade_43_countries_1934_1940.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — intl_05_for*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `region` | string | `nominal` | `structural_key` | Region (category/text) (text/category) | 0 | `Europe`, `Americas`, `Asia` |
| `country_code_iso3` | string | `nominal` | `structural_key` | ISO 3166-1 alpha-3 country code | 0 | `BEL`, `BGR`, `GBR` |
| `country_bg` | string | `nominal` | `structural_key` | Country name (Bulgarian) | 0 | `Белгия и Люксембург`, `България`, `Великобритания и Северна Ирланди` |
| `country_en` | string | `nominal` | `structural_key` | Country name (English) | 0 | `Belgium and Luxembourg`, `Bulgaria`, `United Kingdom` |
| `currency_millions` | string | `nominal` | `structural_key` | Currency millions (category/text) | 0 | `Francs`, `Leva`, `GBP` |
| `imports_1934` | integer | `scale` | `printed_primary` | Imports 1934 (count/value) | 0 | `13703`, `2247`, `680` |
| `imports_1935` | integer | `scale` | `printed_primary` | Imports 1935 (count/value) | 0 | `17112`, `3009`, `701` |
| `imports_1936` | numeric | `scale` | `printed_primary` | Imports 1936 (count/value) | 1 | `21299`, `3181`, `787` |
| `imports_1937` | numeric | `scale` | `printed_primary` | Imports 1937 (count/value) | 1 | `27487`, `4986`, `953` |
| `imports_1938` | numeric | `scale` | `printed_primary` | Imports 1938 (count/value) | 2 | `22694`, `4934`, `859` |
| `imports_1939` | numeric | `scale` | `printed_primary` | Imports 1939 (count/value) | 10 | `19428`, `5197`, `840` |
| `imports_1940` | numeric | `scale` | `printed_primary` | Imports 1940 (count/value) | 15 | `7028`, `1074`, `47` |
| `exports_1934` | integer | `scale` | `printed_primary` | Exports 1934 (count/value) | 0 | `13540`, `2535`, `396` |
| `exports_1935` | integer | `scale` | `printed_primary` | Exports 1935 (count/value) | 0 | `15786`, `3253`, `426` |
| `exports_1936` | numeric | `scale` | `printed_primary` | Exports 1936 (count/value) | 1 | `19525`, `3910`, `441` |
| `exports_1937` | numeric | `scale` | `printed_primary` | Exports 1937 (count/value) | 1 | `25206`, `5019`, `521` |
| `exports_1938` | numeric | `scale` | `printed_primary` | Exports 1938 (count/value) | 2 | `21493`, `5578`, `471` |
| `exports_1939` | numeric | `scale` | `printed_primary` | Exports 1939 (count/value) | 12 | `21576`, `6065`, `439` |
| `exports_1940` | numeric | `scale` | `printed_primary` | Exports 1940 (count/value) | 16 | `7019`, `413`, `33` |
| `data_tier` | string | `nominal` | `structural_key` | Data tier classification (primary_national vs secondary_compiled) | 0 | `secondary_compiled (League of Na` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1941_p861_pdf881` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 38 | `Original 1941 print quirk: curre`, `Original 1941 print quirk: South` |

### 7.82. `04_international/intl_06_public_debt_39_countries_1938_1940.csv` (39 rows × 15 columns)
- **Matching SPSS file:** `exports/spss/04_intl_public_debt_39_countries_1938_1940.sav` — *Kingdom of Bulgaria Statistical Yearbooks v8.0.0 — intl_06_pub*
| Column | Type | Measure | Origin | Description | Missing | Examples |
|---|---|---|---|---|---:|---|
| `region` | string | `nominal` | `structural_key` | Region (category/text) (text/category) | 0 | `Europe`, `Americas`, `Asia` |
| `country_code_iso3` | string | `nominal` | `structural_key` | ISO 3166-1 alpha-3 country code | 0 | `BEL`, `BGR`, `GBR` |
| `country_bg` | string | `nominal` | `structural_key` | Country name (Bulgarian) | 0 | `Белгия`, `България`, `Великобритания` |
| `country_en` | string | `nominal` | `structural_key` | Country name (English) | 0 | `Belgium`, `Bulgaria`, `United Kingdom` |
| `currency_millions` | string | `nominal` | `structural_key` | Currency millions (category/text) | 0 | `Franc`, `Lev`, `GBP` |
| `reference_date` | string | `nominal` | `structural_key` | Reference date (category/text) | 0 | `1939-12-31`, `1940-03-31`, `1940-06-30` |
| `internal_consolidated_mln` | numeric | `scale` | `printed_primary` | Internal consolidated (millions) | 1 | `35888`, `5943`, `6410` |
| `internal_floating_mln` | numeric | `scale` | `printed_primary` | Internal floating (millions) | 3 | `4430`, `4230`, `1489` |
| `internal_total_mln` | numeric | `scale` | `printed_agg_rate` | Internal (metric tons)otal (millions) | 2 | `40318`, `10173`, `7899` |
| `external_total_mln` | numeric | `scale` | `printed_agg_rate` | External (metric tons)otal (millions) | 3 | `19000`, `12691`, `1032` |
| `debt_total_mln` | numeric | `scale` | `printed_agg_rate` | Debt (metric tons)otal (millions) | 5 | `59318`, `28864`, `8931` |
| `fiscal_year` | string | `nominal` | `structural_key` | Fiscal year (category/text) | 2 | `1940`, `1940/41`, `1939/40` |
| `data_tier` | string | `nominal` | `structural_key` | Data tier classification (primary_national vs secondary_compiled) | 0 | `secondary_compiled (League of Na` |
| `source_ref` | string | `nominal` | `structural_key` | Primary NSI Yearbook volume, printed page & PDF page reference | 0 | `SG_1941_p871_pdf891` |
| `source_note` | string | `nominal` | `structural_key` | Methodological note / original primary-source print quirk | 37 | `Original 1941 print quirk on p.8`, `Original prints '31.IV.1940' (30` |
