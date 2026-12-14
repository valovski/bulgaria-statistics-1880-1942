# Unified DDI-Codebook 2.5 Reference (`CODEBOOK.md`, v8.0.0)

> **Documentation Status & AI-Assistance Disclosure:** Detailed per-table variable descriptions in this file were initially drafted with AI assistance (December 2026) and are undergoing line-by-line manual historical verification by the curator ahead of the final `v8.0.0` Zenodo release and data paper submission. All numerical tables are verified deterministically via `verify_all.py` (`3,401` checks, `0` errors).

This codebook documents the global data standards, missing-value semantics, analytical/geographic flags, all **246 Master Panel variables** (auto-synced with SPSS `.sav` DDI labels; variable-level source pages, formulas, and missing-year maps in [`master_panel_provenance.csv`](master_panel_provenance.csv) and [`PROVENANCE_AND_EXCLUSIONS.md`](PROVENANCE_AND_EXCLUSIONS.md)), the exact schema index of all **82 canonical CSV tables**, and all **13 documented original primary-source print quirks**.

*(Complete machine-readable column types, byte sizes, and SHA-256 hashes of all 82 CSVs are stored in `datapackage.json`. For software guides see `exports/spss/README_SPSS.md`, `exports/gapminder/README_GAPMINDER.md` + `GAPMINDER_INDICATOR_DESCRIPTIONS.xlsx`, and `exports/excel/README_EXCEL_R_PYTHON.md`.)*

---

## 1. Global Standards & Missingness Semantics
- **Encoding & Syntax:** Canonical CSVs use UTF-8 with BOM (`utf-8-sig`), RFC 4180 CSV, lowercase ASCII `snake_case` variable names. *(Gapminder CSVs use plain UTF-8 without BOM and human-readable headers for strict Vizabi/Gapminder Tools Offline compatibility.)*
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
| `admin_system` | `okrug_1909_1933` / `oblast_1934_1940` / `oblast_1934_1941` / `oblast_1941_1942` / `national_total_pre_1941` | Mandatory geographic regime key on all `03_subnational_regions/` tables. Use `region_crosswalk_okruzi_to_oblasti.csv` for longitudinal harmonization across May 1934. |
| `data_tier` | `secondary_compiled (League of Nations via GSB 1941)` | Explicitly tags all secondary League of Nations international benchmark tables in `04_international_context/` (separating them from primary Bulgarian GSB statistics in Layers 01–03). |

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

## 4. Complete Master Panel Variable Dictionary (`bulgaria_master_panel_1881_1942.csv`, 62 × 246)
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
| 177 | `infra_radio_subs_n` | Registered radio subscribers (end of 1941) | 1941–1941 (n=1) |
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
| 200 | `trade_imports_chf_pc` | Foreign trade imports per capita (Swiss francs, real/inflation-free) | 1891–1941 (n=51) |
| 201 | `trade_exports_chf_pc` | Foreign trade exports per capita (Swiss francs, real/inflation-free) | 1891–1941 (n=51) |
| 202 | `trade_total_chf_pc` | Total foreign trade turnover per capita (Swiss francs, real/inflation-free) | 1891–1941 (n=51) |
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
| 213 | `infra_radio_per_10k_pop` | Licensed radio subscribers per 10,000 inhabitants (pre-1941 scope; deliberately `NA` in 1941 because `infra_radio_subs_n` = `109,367` includes WWII newly administered territories — denominator hygiene; see `intl_04_radios_motor_vehicles_1936_1938.csv` for Bulgaria `1938` = `7/1,000` and `culture_01_radio_subscribers_class_1941.csv` for 1941 breakdown) | n=0 *(masked by design)* |
| 214 | `coop_members_pct_pop` | Cooperative society members as % of total population | 1938–1941 (n=4) |
| 215 | `edu_students_per_1000_pop` | Total school students per 1,000 inhabitants (pre-1941 scope) | 1912–1940 (n=21) |
| 216 | `uni_sofia_grad_female_pct` | Female share among Sofia University graduates (%) | 1932–1942 (n=11) |
| 217 | `urban_to_rural_birth_ratio` | Ratio of urban to rural crude birth rate | 1913–1941 (n=29) |
| 218 | `urban_to_rural_imr_ratio` | Ratio of urban to rural infant mortality rate | 1912–1941 (n=20) |
| 219 | `money_banknotes_dec_1000lv` | Banknotes in circulation on Dec 31 (thousand leva) | 1911, 1917–1941 (n=26) |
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
| 231 | `rent_2room_12city_lv` | 12-city mean monthly rent for 2 rooms + kitchen (leva) | 1914, 1929, 1934–1941 (n=10) |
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
| 244 | `money_banknotes_per_capita_lv` | Derived: banknotes_dec_1000_lv × 1000 / pop_mid_total (leva per capita) | 1911, 1917–1941 (n=26) |
| 245 | `coal_kg_per_capita` | Derived: coal_grand_total_t × 1000 / pop_mid_total (kg coal per capita) | 1896–1939 (n=44) |
| 246 | `elec_kwh_per_capita` | Derived: elec_prod_total_1000kwh × 1000 / pop_mid_total (kWh per capita) | 1933–1941 (n=9) |

---

## 5. Exact File & Schema Index of All 82 Canonical CSVs (Auto-Verified)
| # | Path | Rows × Cols | Exact Columns |
| :-: | :--- | :---: | :--- |
| 1 | `01_national_time_series/bulgaria_master_panel_1881_1942.csv` | 62 × 246 | `year`, `is_census_start`, `area_km2`, `pop_start_male`, `pop_start_female`, `pop_start_total`, `pop_mid_male`, `pop_mid_female`, `pop_mid_total`, `density_start_per_km2`, … *(+236 more; see `datapackage.json`)* |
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
| 16 | `01_national_time_series/tables/economy_05_state_budget_1914_1941.csv` | 112 × 8 | `year`, `budget_section`, `ministry_code`, `ministry_bg`, `ministry_en`, `paid_1000_lv`, `pct_of_regular`, `source_ref` |
| 17 | `01_national_time_series/tables/economy_06_foreign_trade_1891_1941.csv` | 51 × 12 | `year`, `imports_tonnes`, `imports_1000_lv`, `imports_1000_chf`, `exports_tonnes`, `exports_1000_lv`, `exports_1000_chf`, `total_trade_1000_lv`, `trade_balance_1000_lv`, `exports_per_100_imports`, … *(+2 more; see `datapackage.json`)* |
| 18 | `01_national_time_series/tables/economy_06b_foreign_trade_partners_1937_1941.csv` | 70 × 9 | `year`, `partner_code`, `partner_bg`, `partner_en`, `imports_1000_lv`, `imports_pct`, `exports_1000_lv`, `exports_pct`, `source_ref` |
| 19 | `01_national_time_series/tables/economy_07_cooperatives_1938_1941.csv` | 28 × 9 | `year`, `group_code`, `group_bg`, `group_en`, `cooperatives_n`, `members_n`, `flag_preliminary`, `source_ref`, `source_note` |
| 20 | `01_national_time_series/tables/economy_08_bankruptcies_protests_1927_1941.csv` | 15 × 7 | `year`, `protested_bills_n`, `protested_bills_1000_lv`, `bankruptcies_declared`, `bankruptcies_concluded`, `source_ref`, `source_note` |
| 21 | `01_national_time_series/tables/economy_09_exchange_rates_money_supply_1911_1941.csv` | 31 × 19 | `year`, `banknotes_dec_1000_lv`, `coins_dec_1000_lv`, `currency_total_dec_1000_lv`, `fx_gbp_1_lv`, `fx_bel_100_lv`, `fx_rm_100_lv`, `fx_grd_100_lv`, `fx_itl_100_lv`, `fx_ron_100_lv`, … *(+9 more; see `datapackage.json`)* |
| 22 | `01_national_time_series/tables/economy_10_wholesale_prices_rents_1914_1941.csv` | 14 × 39 | `year`, `wpi_plant_food_1914`, `wpi_animal_food_1914`, `wpi_textiles_1914`, `wpi_building_1914`, `wpi_fuel_1914`, `wpi_misc_1914`, `wpi_general_1914`, `wpi_plant_food_1929`, `wpi_animal_food_1929`, … *(+29 more; see `datapackage.json`)* |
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
| 37 | `02_structural_crosstabs_surveys/census_01_literacy_1910_1934.csv` | 60 × 7 | `census_year`, `age_scope`, `residence`, `literacy_status`, `sex`, `count`, `source_ref` |
| 38 | `02_structural_crosstabs_surveys/census_01b_literacy_by_nationality_1910_1926.csv` | 33 × 24 | `census_year`, `nationality_code`, `nationality_bg`, `nationality_en`, `literate_urban_total`, `literate_urban_male`, `literate_urban_female`, `literate_rural_total`, `literate_rural_male`, `literate_rural_female`, … *(+14 more; see `datapackage.json`)* |
| 39 | `02_structural_crosstabs_surveys/census_02_ethnicity_religion_1887_1926.csv` | 100 × 12 | `census_year`, `classification`, `category_code`, `category_bg`, `category_en`, `urban`, `rural`, `male`, `female`, `total`, … *(+2 more; see `datapackage.json`)* |
| 40 | `02_structural_crosstabs_surveys/census_03_age_urbanization_1880_1934.csv` | 90 × 15 | `census_year`, `section`, `category_code`, `scope_note`, `urban_male`, `urban_female`, `urban_total`, `rural_male`, `rural_female`, `rural_total`, … *(+5 more; see `datapackage.json`)* |
| 41 | `02_structural_crosstabs_surveys/civil_society_01_unions_associations_1932_1933.csv` | 156 × 17 | `category_code`, `category_en`, `item_no`, `organization_bg`, `organization_fr`, `reporting_year`, `local_branches_n`, `members_n`, `revenue_lv`, `expenditure_lv`, … *(+7 more; see `datapackage.json`)* |
| 42 | `02_structural_crosstabs_surveys/culture_01_radio_subscribers_class_1941.csv` | 108 × 9 | `year`, `city_code`, `city_bg`, `city_en`, `social_class`, `social_class_bg`, `social_class_en`, `count`, `source_ref` |
| 43 | `02_structural_crosstabs_surveys/demography_01_suicides_cause_residence_1941.csv` | 156 × 7 | `year`, `residence`, `outcome`, `sex`, `cause`, `count`, `source_ref` |
| 44 | `02_structural_crosstabs_surveys/demography_02_suicides_cause_marital_1941.csv` | 208 × 7 | `year`, `outcome`, `sex`, `cause`, `marital_status`, `count`, `source_ref` |
| 45 | `02_structural_crosstabs_surveys/demography_03_suicides_religion_nationality_1941.csv` | 20 × 19 | `period`, `residence`, `outcome`, `sex`, `nat_bulgarians`, `nat_turks`, `nat_roma`, `nat_jews`, `nat_other`, `total_by_nationality`, … *(+9 more; see `datapackage.json`)* |
| 46 | `02_structural_crosstabs_surveys/demography_04_newlywed_literacy_1906_1941.csv` | 12 × 14 | `period`, `residence`, `newlyweds_male`, `newlyweds_female`, `newlyweds_total`, `literate_male`, `literate_female`, `literate_total`, `literacy_pct_male`, `literacy_pct_female`, … *(+4 more; see `datapackage.json`)* |
| 47 | `02_structural_crosstabs_surveys/economy_01_land_inequality_farms_1934.csv` | 32 × 12 | `census_year`, `residence`, `size_bracket`, `size_bg`, `size_en`, `farms_n`, `parcels_n`, `avg_parcels_per_farm`, `total_area_dca`, `cultivated_area_dca`, … *(+2 more; see `datapackage.json`)* |
| 48 | `02_structural_crosstabs_surveys/economy_02_debt_relief_profession_1934.csv` | 14 × 12 | `filing_wave`, `oblast`, `farmers_debtors_n`, `farmers_debt_1000_lv`, `artisans_debtors_n`, `artisans_debt_1000_lv`, `merchants_debtors_n`, `merchants_debt_1000_lv`, `total_debtors_n`, `total_debt_1000_lv`, … *(+2 more; see `datapackage.json`)* |
| 49 | `02_structural_crosstabs_surveys/economy_03_foreign_capital_joint_stock_1937_1941.csv` | 24 × 18 | `year`, `record_type`, `origin_country`, `credit_subscribed_mln_lv`, `credit_paid_mln_lv`, `insurance_subscribed_mln_lv`, `insurance_paid_mln_lv`, `industrial_subscribed_mln_lv`, `industrial_paid_mln_lv`, `commercial_subscribed_mln_lv`, … *(+8 more; see `datapackage.json`)* |
| 50 | `02_structural_crosstabs_surveys/economy_04_public_debt_schedule_1911_1942.csv` | 32 × 14 | `debt_class`, `loan_name`, `currency`, `nominal_original_1000`, `balance_1911_jan1_1000`, `balance_1939_jan1_1000`, `balance_1940_jan1_1000`, `balance_1941_jan1_1000`, `balance_1942_jan1_1000`, `balance_1942_jun30_orig_1000`, … *(+4 more; see `datapackage.json`)* |
| 51 | `02_structural_crosstabs_surveys/households_01_size_by_class_1934.csv` | 451 × 8 | `year`, `sector`, `class_position`, `hh_size`, `hh_size_code`, `count`, `source_note`, `source_ref` |
| 52 | `02_structural_crosstabs_surveys/households_02_children_by_class_1934.csv` | 287 × 7 | `year`, `sector`, `class_position`, `children_under14`, `children_code`, `count`, `source_ref` |
| 53 | `02_structural_crosstabs_surveys/households_03_budgets_by_class_1927_1928.csv` | 1056 × 17 | `survey_period`, `social_group`, `social_group_bg`, `social_group_en`, `income_bracket`, `income_bracket_bg`, `income_bracket_en`, `n_households`, `budget_side`, `item_type`, … *(+7 more; see `datapackage.json`)* |
| 54 | `02_structural_crosstabs_surveys/housing_01_buildings_1910_1934.csv` | 72 × 8 | `census_year`, `usage_group`, `building_type`, `type_bg`, `type_en`, `residence`, `count`, `source_ref` |
| 55 | `02_structural_crosstabs_surveys/justice_01_convicted_occupation_1941.csv` | 180 × 7 | `year`, `sex`, `law_type`, `crime_group`, `occupation`, `count`, `source_ref` |
| 56 | `02_structural_crosstabs_surveys/justice_02_convicted_nationality_1941.csv` | 96 × 7 | `year`, `sex`, `law_type`, `crime_group`, `nationality`, `count`, `source_ref` |
| 57 | `02_structural_crosstabs_surveys/justice_03_convicted_recidivism_1941.csv` | 12 × 9 | `year`, `sex`, `law_type`, `crime_group`, `total_convicted`, `general_crime_convicted`, `recidivists`, `recidivism_pct`, `source_ref` |
| 58 | `02_structural_crosstabs_surveys/labor_01_artisans_census_1936.csv` | 26 × 8 | `census_date`, `dimension`, `category_code`, `category_bg`, `category_en`, `sex`, `count`, `source_ref` |
| 59 | `02_structural_crosstabs_surveys/labor_02_private_employees_1936.csv` | 140 × 10 | `census_date`, `role_code`, `role_bg`, `role_en`, `education_code`, `education_bg`, `education_en`, `sex`, `count`, `source_ref` |
| 60 | `02_structural_crosstabs_surveys/labor_03_civil_servants_pension_census_1937.csv` | 18 × 13 | `sex`, `monthly_salary_bracket_lv`, `edu_primary_incomplete`, `edu_primary_complete`, `edu_secondary_incomplete`, `edu_secondary_complete`, `edu_higher_incomplete`, `edu_higher_complete`, `edu_illiterate`, `edu_self_taught`, … *(+3 more; see `datapackage.json`)* |
| 61 | `02_structural_crosstabs_surveys/military_01_army_gendarmerie_1930.csv` | 12 × 9 | `branch`, `unit_type`, `officers`, `ncos`, `volunteers`, `personnel_total_calc`, `horses`, `source_note`, `source_ref` |
| 62 | `02_structural_crosstabs_surveys/politics_01_parliament_elite_1939_1940.csv` | 364 × 7 | `election_year`, `dimension`, `category`, `status`, `region`, `count`, `source_ref` |
| 63 | `02_structural_crosstabs_surveys/politics_02_parliament_elites_1899_1931.csv` | 882 × 8 | `assembly`, `year`, `dimension`, `category`, `count`, `assembly_total`, `share_pct`, `source_ref` |
| 64 | `02_structural_crosstabs_surveys/politics_03_parliament_elites_harmonized_1899_1940.csv` | 16 × 12 | `assembly`, `year`, `deputies_total`, `farmers_n`, `farmers_pct`, `lawyers_n`, `lawyers_pct`, `university_completed_n`, `university_completed_pct`, `primary_only_n`, … *(+2 more; see `datapackage.json`)* |
| 65 | `02_structural_crosstabs_surveys/state_01_civil_service_ministries_1941_1942.csv` | 19 × 9 | `budget_category`, `institution_en`, `staff_1941`, `credits_1941_1000_lv`, `paid_1941_1000_lv`, `staff_1942`, `credits_1942_net_1000_lv`, `source_note`, `source_ref` |
| 66 | `03_subnational_regions/cities_01_urban_population_1887_1934.csv` | 102 × 12 | `city_bg`, `city_fr`, `pop_1887`, `pop_1900`, `pop_1910`, `pop_1920`, `pop_1926`, `pop_1934_or_1941`, `growth_pct_1900_1910`, `growth_pct_1920_1934`, … *(+2 more; see `datapackage.json`)* |
| 67 | `03_subnational_regions/culture_01_chitalishta_by_region_1939_1941.csv` | 28 × 31 | `admin_system`, `ethnicity_type`, `region_code`, `region_bg`, `region_en`, `residence`, `flag_includes_wwii_territories`, `founded_pre1870`, `founded_1871_1880`, `founded_1881_1890`, … *(+21 more; see `datapackage.json`)* |
| 68 | `03_subnational_regions/culture_02_cinemas_by_region_1939_1941.csv` | 21 × 23 | `admin_system`, `year`, `residence`, `region_code`, `region_bg`, `region_en`, `flag_includes_wwii_territories`, `own_private`, `own_chitalishte`, `own_society`, … *(+13 more; see `datapackage.json`)* |
| 69 | `03_subnational_regions/oblasti_01_vital_stats_harmonized_1909_1941.csv` | 22 × 19 | `admin_system`, `region_code`, `region_bg`, `region_en`, `period`, `period_midyear`, `flag_includes_wwii_territories`, `marriages_urban`, `marriages_rural`, `marriages_total`, … *(+9 more; see `datapackage.json`)* |
| 70 | `03_subnational_regions/oblasti_02_health_elections_crime_1939_1941.csv` | 8 × 21 | `admin_system`, `region_code`, `region_bg`, `region_en`, `flag_includes_wwii_territories`, `towns_1934`, `villages_1934`, `doctors_1941`, `dentists_1941`, `feldshers_1941`, … *(+11 more; see `datapackage.json`)* |
| 71 | `03_subnational_regions/oblasti_03_population_taxes_divorces_1926_1941.csv` | 8 × 47 | `admin_system`, `region_code`, `region_bg`, `region_en`, `flag_includes_wwii_territories`, `area_km2`, `localities_1934`, `pop_1934_male`, `pop_1934_female`, `pop_1934_total`, … *(+37 more; see `datapackage.json`)* |
| 72 | `03_subnational_regions/oblasti_04_taxes_panel_1937_1941.csv` | 41 × 19 | `admin_system`, `region_code`, `region_bg`, `region_en`, `year`, `is_subregion_city`, `flag_includes_wwii_territories`, `turnover_general_taxpayers`, `turnover_general_1000lv`, `turnover_special_taxpayers`, … *(+9 more; see `datapackage.json`)* |
| 73 | `03_subnational_regions/okruzi_01_population_density_1920_1926.csv` | 16 × 13 | `admin_system`, `region_code`, `region_bg`, `region_en`, `area_km2`, `pop_1926_male`, `pop_1926_female`, `pop_1926_total`, `pop_1920_total`, `density_1926_per_km2`, … *(+3 more; see `datapackage.json`)* |
| 74 | `03_subnational_regions/okruzi_02_vital_stats_1909_1928.csv` | 43 × 20 | `admin_system`, `region_code`, `region_bg`, `region_en`, `period`, `period_midyear`, `flag_includes_wwii_territories`, `marriages_urban_avg`, `marriages_rural_avg`, `marriages_total_avg`, … *(+10 more; see `datapackage.json`)* |
| 75 | `03_subnational_regions/okruzi_03_socioeconomic_profile_1926_1930.csv` | 16 × 45 | `admin_system`, `region_code`, `region_bg`, `region_en`, `flag_includes_wwii_territories`, `area_km2`, `pop_1920_total`, `pop_1926_total`, `density_1926_per_km2`, `pop_growth_1920_1926_pct`, … *(+35 more; see `datapackage.json`)* |
| 76 | `03_subnational_regions/region_crosswalk_okruzi_to_oblasti.csv` | 19 × 11 | `okrug_code_pre1934`, `okrug_bg`, `okrug_en`, `oblast_code_1934_1940`, `oblast_bg_note`, `oblast_en_note`, `oblast_code_1941_1942`, `mapping_type`, `flag_includes_wwii_territories`, `harmonization_note`, … *(+1 more; see `datapackage.json`)* |
| 77 | `04_international_context/intl_01_vital_stats_41_countries_1935_1939.csv` | 123 × 23 | `region`, `country_code_iso3`, `country_bg`, `country_en`, `year`, `pop_midyear`, `marriages`, `marriage_rate_per_1000`, `divorces`, `divorce_rate_per_1000`, … *(+13 more; see `datapackage.json`)* |
| 78 | `04_international_context/intl_02_life_expectancy_29_countries_1870_1937.csv` | 66 × 12 | `country_code_iso3`, `country_bg`, `country_en`, `era_slot`, `period`, `period_midyear`, `life_exp_male`, `life_exp_female`, `life_exp_both_approx`, `data_tier`, … *(+2 more; see `datapackage.json`)* |
| 79 | `04_international_context/intl_03_active_pop_sectors_1910_1934.csv` | 57 × 19 | `country_code_iso3`, `country_bg`, `country_en`, `census_year`, `agriculture_1000`, `industry_1000`, `commerce_1000`, `army_1000`, `public_services_1000`, `domestic_1000`, … *(+9 more; see `datapackage.json`)* |
| 80 | `04_international_context/intl_04_radios_motor_vehicles_1936_1938.csv` | 45 × 21 | `region`, `country_code_iso3`, `country_bg`, `country_en`, `radios_1936`, `radios_1937`, `radios_1938`, `radios_per_1000_pop`, `automobiles_1937`, `trucks_1937`, … *(+11 more; see `datapackage.json`)* |
| 81 | `04_international_context/intl_05_foreign_trade_43_countries_1934_1940.csv` | 43 × 22 | `region`, `country_code_iso3`, `country_bg`, `country_en`, `currency_millions`, `imports_1934`, `imports_1935`, `imports_1936`, `imports_1937`, `imports_1938`, … *(+12 more; see `datapackage.json`)* |
| 82 | `04_international_context/intl_06_public_debt_39_countries_1938_1940.csv` | 39 × 15 | `region`, `country_code_iso3`, `country_bg`, `country_en`, `currency_millions`, `reference_date`, `internal_consolidated_mln`, `internal_floating_mln`, `internal_total_mln`, `external_total_mln`, … *(+5 more; see `datapackage.json`)* |
---

## 6. License, Citation & Extraction/Verification Protocol

- **License:** **Creative Commons Attribution 4.0 International (`CC-BY-4.0`)** (`https://creativecommons.org/licenses/by/4.0/`). Free to reuse, adapt, and redistribute with attribution to both the dataset curator and the original primary source (General Directorate of Statistics of the Kingdom of Bulgaria / NSI Digital Library `https://statlib.nsi.bg/bg` & `https://www.nsi.bg/publications/statisticheski-godishnik-1925-godina-2192`).
- **How to Cite:** See machine-readable [`CITATION.cff`](CITATION.cff) and formatted APA 7th / BibTeX entries in [`README.md`](README.md).
  > Valovski, V. (2026). *Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942)* (Version 8.0.0) [Data set]. Digitized from the General Directorate of Statistics of the Kingdom of Bulgaria (NSI Digital Library). Zenodo. `https://doi.org/10.5281/zenodo.24783494`
- **Data Extraction & Verification Protocol (0% Raw OCR for Numbers):** Embedded OCR fails systematically on pre-1945 Bulgarian orthography (`ѣ`, `ѫ`, `ъ`) and dense numeric grids. **Zero numerical values were extracted via OCR.** Every table was visually transcribed from 240–400 DPI renders of official NSI PDFs using an AI-assisted vision workflow, validated via **`3,401` deterministic Python arithmetic, row/column checksum, denominator-hygiene, and provenance assertions (`verify_all.py`, `0` errors)**, resolved at 350–400 DPI zooms on every discrepancy, and scheduled for curator stratified visual audit (`n = 300` independent non-summing cells, `seed = 2026`, Clopper–Pearson 95% CI) prior to `v8.0.0` Zenodo minting. Full methodology, exclusion registry, and epistemological notes are documented in [`METHODOLOGY_EN.md`](METHODOLOGY_EN.md), [`PROVENANCE_AND_EXCLUSIONS.md`](PROVENANCE_AND_EXCLUSIONS.md), and `../МЕТОДОЛОГИЯ.md`.

---

## `v8.0.0` Expansion Registry (18 Canonical CSVs · 28 New Master Panel Variables · 5 Additional Documented Print Quirks)

- **Layer 01 (`6` new national annual tables + `28` new columns in `bulgaria_master_panel_1881_1942.csv`, now `62 × 246`):**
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
