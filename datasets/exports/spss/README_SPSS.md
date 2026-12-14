# IBM SPSS Statistics — User Guide (`v8.0.0`, `.sav` & `.sps`)

All **61 `.sav` files** in this directory are native UTF-8 IBM SPSS datasets verified via `pyreadstat` with full DDI variable labels and native SPSS measurement levels (`scale` / `nominal`), including the updated **Master National Panel (`62 × 246`, all 246 DDI variable labels)** plus **100% of Layer 02 (`29/29`)**, **100% of Layer 03 data tables (`10/10`, incl. 102 cities 1887–1934)**, **100% of Layer 04 (`6/6`, incl. foreign trade & sovereign debt)**, and **16 Layer 01 national time series**.

> **Why `61` `.sav` files for `82` canonical CSVs?** Every single canonical CSV is represented: the `20` flat single-theme annual Layer-01 source CSVs (population, vital rates, infant mortality, suicides, divorces, wages, cost of living, crop yields, consumption, trade partners, bankruptcies, schools, public health, transport/comms, work accidents, elections, press, theaters, etc.) are already merged directly into `01_bulgaria_master_panel_1881_1942.sav`, while `region_crosswalk_okruzi_to_oblasti.csv` is a geographic lookup reference (`61 + 20 + 1 = 82`). All standalone, multi-dimensional, structural, subnational, and international tables have dedicated `.sav` files.

## Analytical Rule: `*_calc` vs. `*_printed` & Original Print Quirks
- **`01_bulgaria_master_panel_1881_1942.sav`** uses **`wage_worker_idx1929_calc` (`66.3` in 1933)** — NOT the original 1942 inverted-digit typo (`96.3`, preserved separately in `economy_01_wages_1895_1941.csv`) — so `real_wage_worker_idx1929` (`97.2` in 1933) and all SPSS correlations/regressions are free of artificial outliers.
- All other **13 documented primary-source print quirks (`[QUIRK]`)** are preserved **as printed** per the Diplomatic Transcription Standard and flagged in `source_note` (see `../../METHODOLOGY_EN.md` Section 4 and `../../CODEBOOK.md`).

## Important Rule: Weighted vs. Unweighted Files

Because this collection separates datasets by **Unit of Analysis**, the two groups require different handling in SPSS:

### Group 1 — Unweighted Datasets (Prefixes `01_`, `03_`, `04_` — 32 `.sav` files)
Each row is one observation (a calendar year, a region-year/period, a city, a prison, or a country-year). **Do not apply `WEIGHT BY`.**

**National Time Series (`01_` — 16 files):**
- `01_bulgaria_master_panel_1881_1942.sav` — **Master National Panel (62 years × 246 variables)** merging all annual indicators (demography, health/10k, modernization/infra, economy, FX/money supply, wholesale prices/terms of trade, coal/electricity, trade in leva & CHF/pc, state budget + war/edu ratio, pensions/social insurance, compulsory labor service, strikes, work accidents, education 1912 & 1921–42, culture, elections, crime). Use for `CORRELATIONS`, `REGRESSION`, `TSPLOT`.
- `01_economy_coal_electricity_1896_1941.sav` — Coal extraction (state/private) & electric power generation (`1896–1941`).
- `01_economy_exchange_rates_money_supply_1911_1941.sav` — BNB exchange rates (Swiss Franc, Gold Lev, USD, GBP, RM), gold reserves & banknotes in circulation (`1911–1941`).
- `01_economy_wholesale_prices_rents_1914_1941.sav` — Wholesale price indices by commodity group, domestic vs. export/import terms of trade & Sofia rents (`1914–1941`).
- `01_foreign_trade_1891_1941.sav` — Foreign trade in nominal leva **and Swiss Francs (`*_1000_chf`)** for inflation-free WWI/interwar comparison.
- `01_state_budget_1914_1941.sav` — State budget revenues & expenditures by ministry (War vs. Education vs. Public Debt).
- `01_state_compulsory_labor_service_1926_1939.sav` — Compulsory Labor Service (*Трудова повинност*) conscripts, workdays & construction output (`1926–1939`).
- `01_state_pensions_social_insurance_1926_1941.sav` — State pension funds & Social Insurance Fund (*Обществени осигуровки*) revenues, expenditures & beneficiaries (`1926–1941`).
- `01_cooperatives_1938_1941.sav` — Cooperative societies, membership & capital by type.
- `01_labor_industrial_wages_sex_age_1937_1941.sav` — Industrial hourly/daily wages disaggregated by industry branch, sex & age group (`1937–1941`).
- `01_labor_strikes_1922_1936.sav` — Annual labor strikes, participants, days lost & outcomes.
- `01_external_migration_1931_1941.sav` — Emigrants & immigrants by country & sex (incl. 1941 monthly).
- `01_sofia_university_1931_1942.sav` — Enrolled & graduated students by faculty & sex.
- `01_books_by_subject_language_1939_1941.sav` — Published books by subject (incl. Sociology) & language.
- `01_justice_crime_1921_1941.sav` — Annual crimes by category & judicial lag.
- `01_prisons_1941.sav` — Prison population & movement across 22 prisons (incl. `flag_includes_wwii_territories` for Skopje).

**Subnational Regional & Urban Layer (`03_` — 10 files; IPUMS/Eurostat NUTS harmonized via `admin_system`):**
- `03_cities_urban_population_1887_1934.sav` — **102 Bulgarian cities across 6 censuses (`1887–1934`)** with exact city populations & intercensal urban growth.
- `03_okruzi_population_1920_1926.sav` — 16 Okruzi area, population, sex ratio, urbanization & density (`1920` & `1926`).
- `03_okruzi_vital_stats_1909_1928.sav` — 16 Okruzi vital rates across 3 eras (`1909–1912`, `1919–1922`, `1925–1928`).
- `03_okruzi_socioeconomic_profile_1926_1930.sav` — 16 Okruzi socioeconomic profile (farms, industry, budgets, chitalishta, crime + per-capita rates).
- `03_oblasti_vital_stats_1909_1941.sav` — 7/8 Oblasti GSB-harmonized 32-year vital-stats panel (`1909–1912`, `1933–1936`, `1941`).
- `03_oblasti_health_elections_crime_1939_1941.sav` — 8 Oblasti doctors/dentists/feldshers/midwives, 1939/40 elections & 1941 crime.
- `03_oblasti_complete_profile_1926_1941.sav` — 8 Oblasti final 1934/1926 population, area, taxes, divorces, pharmacies + 8 per-capita indicators.
- `03_oblasti_taxes_panel_1937_1941.sav` — 5-year annual Turnover & Patente tax panel by Oblast + Sofia City separately (`1937–1941`).
- `03_chitalishta_by_region_1939_1941.sav` — Community centers by administrative region (`oblast`) & urban/rural (`flag_includes_wwii_territories` for `1941`).
- `03_cinemas_by_region_1939_1941.sav` — Cinemas by region & urban/rural (`flag_includes_wwii_territories` for `1941`).

**International Comparative Context (`04_` — 6 files; `secondary_compiled` League of Nations via `1941_Г33`):**
- `04_intl_vital_stats_41_countries_1935_1939.sav` — International demographic benchmark (41 countries × 1935–1939).
- `04_intl_life_expectancy_29_countries_1870_1937.sav` — International life expectancy benchmark (29 countries, 3 eras).
- `04_intl_active_pop_sectors_1910_1934.sav` — Active population by economic sector (Agr/Ind/Com %) across 31 countries.
- `04_intl_radios_motor_vehicles_1936_1938.sav` — Radios per 1,000 & motor vehicles per 1,000 across 45 countries.
- `04_intl_foreign_trade_43_countries_1934_1940.sav` — International imports & exports across 43 countries (`1934–1940`).
- `04_intl_public_debt_39_countries_1938_1940.sav` — International domestic & foreign public debt across 39 countries (`1938–1940`).

---

### Group 2 — Aggregated Contingency Tables & Surveys (`02_` prefix — 29 `.sav` files)
For frequency contingency tables, each row represents a cell in an official cross-tabulation with a frequency column (`count`, `seats_or_count`, `farms_count`, etc.). **Before running `CROSSTABS`, Chi-Square (`CHISQ`), Cramér's V (`PHI`), or `FREQUENCIES`, you MUST weight cases:**

```spss
* Example: Social class vs. household size (1934 Census, N = 1,284,487 households).
GET FILE='02_households_size_by_class_1934.sav'.
WEIGHT BY count.
CROSSTABS
  /TABLES=class_position BY hh_size
  /FORMAT=AVALUE TABLES
  /STATISTICS=CHISQ PHI
  /CELLS=COUNT ROW COLUMN RESID.
WEIGHT OFF.
```

**Frequency Crosstabs (REQUIRE `WEIGHT BY`):**
- `02_census_literacy_1910_1934.sav` (`WEIGHT BY count.`) — Literacy by urban/rural & sex (`1910`, `1920`, `1926`, `1934`).
- `02_census_literacy_nationality_1910_1926.sav` — Literacy rates & counts by 11 nationalities × sex × urban/rural (`1910`, `1920`, `1926`, `1936_Г28` p. 30). Analyze directly (or weight by `literate_total` / `pop_total`).
- `02_census_ethnicity_religion_1887_1926.sav` (`WEIGHT BY count.`) — Mother tongue / nationality & religion (`1887–1926`, `1931_Г23`).
- `02_census_age_urbanization_1880_1934.sav` (`WEIGHT BY count.`) — Age structure & urban/rural population (`1880–1934`).
- `02_households_size_by_class_1934.sav` (`WEIGHT BY count.`) — 1934 household size × social class.
- `02_households_children_by_class_1934.sav` (`WEIGHT BY count.`) — 1934 children under 15 × social class.
- `02_artisans_census_1936.sav` (`WEIGHT BY count.` or analyze establishments/workers) — 1936 Census of Artisans by trade & status.
- `02_private_employees_1936.sav` (`WEIGHT BY count.`) — 1936 Private-sector employees by sector, sex & wage bracket.
- `02_buildings_1910_1934.sav` (`WEIGHT BY count.`) — Residential & non-residential buildings (`1910–1934`).
- `02_radio_subscribers_class_1941.sav` (`WEIGHT BY count.`) — Radio subscribers by social class & urban/rural (`1941`).
- `02_parliament_elites_1899_1931.sav` (`WEIGHT BY seats_or_count.`) — National Assembly deputies (`1899–1931`).
- `02_parliament_elite_1939_1940.sav` (`WEIGHT BY count.`) — 25th Ordinary National Assembly deputies (`1939–1940`).
- `02_parliament_elites_harmonized_1899_1940.sav` (`WEIGHT BY count.`) — Harmonized parliamentary elite composition (`1899–1940`).
- `02_convicted_occupation_1941.sav` (`WEIGHT BY count.`) — Convicted persons by occupation & crime type (`1941`).
- `02_convicted_nationality_1941.sav` (`WEIGHT BY count.`) — Convicted persons by nationality/religion (`1941`).
- `02_suicides_cause_marital_1941.sav` (`WEIGHT BY count.`) — Suicides by probable cause & marital status (`1941`).
- `02_suicides_cause_residence_1941.sav` (`WEIGHT BY count.`) — Suicides by probable cause & urban/rural residence (`1941`).
- `02_suicides_religion_nationality_1941.sav` (`WEIGHT BY count.`) — Suicides by religion & nationality (`1941`).
- `02_newlywed_literacy_1906_1941.sav` — Newlywed bride & groom literacy counts & percentages (`1906–1941`; analyze rates directly or weight by marriage counts).
- `02_civil_servants_pension_census_1937.sav` — 1937 Civil Servants Pension Census by ministry, sex, education & salary bracket.
- `02_civil_service_ministries_1941_1942.sav` — State civil service positions & budget allocations by ministry (`1941–1942`).
- `02_civil_society_unions_associations_1932_1933.sav` — **156 named trade unions, professional, cultural, refugee & sports associations** (`1932/33`, pre-May 1934 coup; analyze each organization directly without `WEIGHT BY`).
- `02_debt_relief_profession_1934.sav` — 1934 Great Depression Debt Relief Law (*Закон за облекчение на длъжниците*) debtors & relieved sums by profession.
- `02_foreign_capital_joint_stock_1937_1941.sav` — Foreign capital participation in Bulgarian joint-stock companies by country of origin & sector (`1937–1941`).
- `02_military_army_gendarmerie_1930.sav` — 1930 Army, Gendarmerie & Border Guard staffing (last pre-discontinuation Yearbook table).
- `02_public_debt_schedule_1911_1942.sav` — Consolidated & floating state public debt schedule (`1911–1942`).

**Exceptions & Multi-Slice Filter Rules inside `02_` (Prevent Double-Counting):**
1. **Multi-slice files — filter one slice before `WEIGHT BY count.` + `CROSSTABS`:**
   - `02_census_literacy_1910_1934.sav`: Filter `age_scope = 'all_ages'` (otherwise `1934`, which also includes `age_8plus`, is counted twice).
   - `02_artisans_census_1936.sav`: Filter `dimension = 'education'` OR `dimension = 'nationality'`.
   - `02_parliament_elite_1939_1940.sav` & `02_parliament_elites_1899_1931.sav`: Filter one `dimension` (`education`, `occupation`, `age`, `party`, etc.).
   - `02_census_ethnicity_religion_1887_1926.sav`: Filter `classification = 'religion'` OR `'nationality'` (uses `total`/`urban`/`rural`/`male`/`female` columns rather than `count`).
2. **Non-frequency summary tables (do not weight by rates/averages):**
   - `02_household_budgets_by_class_1927_1928.sav` — Stores **average leva per household** (`avg_per_household_lv`). Filter by `budget_side` and `item_type` (`group_total` vs. `sub_item` vs. `grand_total`); only use `WEIGHT BY n_households.` when averaging across brackets.
   - `02_land_inequality_farms_1934.sav` — Stores **16 farm-size brackets** (`N = 884,869` farms; **Land Gini = 0.4587**) with `farms_n` and `total_area_dca`. Analyze directly as a grouped distribution.
   - `02_convicted_recidivism_1941.sav` — Stores `total_convicted`, `general_crime_convicted`, `recidivists`, and `recidivism_pct` by sex × law type × crime group. Analyze directly (or weight by `recidivists` / `total_convicted`).

## Ready-to-Run SPSS Syntax
Open and run `run_sociological_analyses.sps` (adjusting file paths to this folder) to reproduce Chi-Square & Cramér's V tests for household stratification (1934), parliamentary elites (1899–1940), crime by occupation/nationality/recidivism (1941), and suicide patterns by probable cause, marital status & urban/rural residence (1941).
