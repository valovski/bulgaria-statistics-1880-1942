# IBM SPSS Statistics; User Guide and Variable Specification; DOI #1 (`v8.0.0-alpha.2`, 82 `.sav` Files)

All **82 `.sav` files** in this directory are native UTF-8 IBM SPSS datasets built and read-back verified 1:1 against all `82` primary CSV tables via `pyreadstat` (`36` Layer 01 national time series incl. the Master National Panel `62 × 245`, `29` Layer 02 censuses and surveys, `11` Layer 03 regional and urban tables incl. `102` cities and the Okruzi→Oblasti crosswalk, and `6` Layer 04 international tables).

---

## 1. Variable Naming, DDI Labels, Types and `SYSMIS` Guarantees

- **Exact 1:1 Variable-Name and String Parity (Zero Truncation):** Every column across all `82` `.sav` files preserves its exact primary CSV variable name (`0` truncated columns) and full UTF-8 string width, synchronized directly from [`../../codebook_master.csv`](../../codebook_master.csv).
- **DDI Variable Labels and Measurement Levels:** Every variable carries its literal English DDI label (including all `245` Master Panel variable labels) and native SPSS measurement level (`scale` for numeric counts/rates/amounts; `nominal` for codes, flags, and text).
- **Missingness Semantics (`SYSMIS`, All Rows Preserved):** Original GDS/NSI printed `—` (em-dash) = true numeric `0`; printed `.` / `...` / blank / uncollected category = SPSS System-Missing (`SYSMIS`) for numeric columns and `""` for string columns (rows are never dropped; missing values are never zero-filled).
- **Analytical Rule (`*_calc` vs. `*_printed` and Original Print Quirks):** `01_bulgaria_master_panel_1881_1942.sav` uses `wage_ordinary_worker_idx1929_calc` (`66.3` in `1933`); NOT the original `1942` inverted-digit typo (`96.3`, preserved separately in `01_wages_1895_1941.sav`); so `real_wage_worker_idx1929` (`97.2` in `1933`) is free of artificial outliers. All other `13` documented primary-source print quirks (`[QUIRK]`) are preserved verbatim as printed per the Verbatim Transcription Standard (see [`../../METHODOLOGY_EN.md`](../../METHODOLOGY_EN.md) Section 3 and [`../../CODEBOOK.md`](../../CODEBOOK.md)).

---

## 2. Unweighted vs. Weighted Files and Multi-Panel Filter Rules

Because this collection separates datasets by **Unit of Analysis**, always check the weighting and filter rules below before running `SUM`, `FREQUENCIES`, `CROSSTABS`, or `CHI-SQUARE`.

### Group 1; Unweighted Datasets (Prefixes `01_`, `03_`, `04_`; 53 `.sav` files; Do NOT use `WEIGHT BY`)
Each row is one observation (a calendar year, a region-year/period, a city, a prison, or a country-year). **Do not apply `WEIGHT BY`.**

**Layer 01; National Time Series (`01_`; 36 files):**
- **Master National Panel:** `01_bulgaria_master_panel_1881_1942.sav` (`62 × 245`); merges all core annual indicators for `CORRELATIONS`, `REGRESSION`, and `TSPLOT`.
- **35 Standalone Annual Tables:** `01_bankruptcies_protests_1927_1941.sav`, `01_books_by_subject_language_1939_1941.sav`, `01_consumption_1911_1940.sav`, `01_cooperatives_1938_1941.sav`, `01_cost_of_living_1929_1941.sav`, `01_crop_yields_1896_1940.sav`, `01_divorces_orthodox_1926_1941.sav`, `01_economy_coal_electricity_1896_1941.sav`, `01_economy_exchange_rates_money_supply_1911_1941.sav`, `01_economy_wholesale_prices_rents_1914_1941.sav`, `01_elections_1903_1940.sav`, `01_external_migration_1931_1941.sav`, `01_foreign_trade_1891_1941.sav` (incl. inflation-free `*_1000chf`), `01_foreign_trade_partners_1937_1941.sav`, `01_infant_mortality_1912_1941.sav`, `01_justice_crime_1921_1941.sav`, `01_labor_industrial_wages_sex_age_1937_1941.sav`, `01_labor_strikes_1922_1936.sav`, `01_periodicals_press_1938_1941.sav`, `01_population_1881_1942.sav`, `01_prisons_1941.sav`, `01_public_health_1936_1941.sav`, `01_schools_1931_1942.sav`, `01_schools_historical_1911_1931.sav`, `01_sofia_university_1931_1942.sav`, `01_state_budget_1914_1941.sav`, `01_state_compulsory_labor_service_1926_1939.sav`, `01_state_pensions_social_insurance_1926_1941.sav`, `01_suicides_1900_1941.sav`, `01_theaters_1937_1942.sav`, `01_transport_comms_1888_1941.sav`, `01_vital_stats_national_1890_1941.sav`, `01_vital_stats_urban_rural_1913_1941.sav`, `01_wages_1895_1941.sav`, `01_work_accidents_1937_1941.sav`.

**Layer 03; Regions and Urban (`03_`; 11 files; IPUMS/Eurostat NUTS harmonized via `admin_system`):**
- `03_cities_urban_population_1887_1934.sav` (`102` Bulgarian cities across 6 censuses), `03_okruzi_population_1920_1926.sav`, `03_okruzi_vital_stats_1909_1928.sav`, `03_okruzi_socioeconomic_profile_1926_1930.sav`, `03_oblasti_vital_stats_1909_1941.sav`, `03_oblasti_health_elections_crime_1939_1941.sav`, `03_oblasti_complete_profile_1926_1941.sav`, `03_oblasti_taxes_panel_1937_1941.sav`, `03_chitalishta_by_region_1939_1941.sav`, `03_cinemas_by_region_1939_1941.sav`, `03_region_crosswalk_okruzi_to_oblasti.sav` (administrative crosswalk).

**Layer 04; International (`04_`; 6 files; `secondary_compiled` League of Nations via `1941_Г33`):**
- `04_intl_vital_stats_41_countries_1935_1939.sav`, `04_intl_life_expectancy_29_countries_1870_1937.sav`, `04_intl_active_pop_sectors_1910_1934.sav`, `04_intl_radios_motor_vehicles_1936_1938.sav`, `04_intl_foreign_trade_43_countries_1934_1940.sav`, `04_intl_public_debt_39_countries_1938_1940.sav`.

### Group 2; Aggregated Contingency Tables and Surveys (`02_` prefix; 29 `.sav` files)
For frequency contingency tables, each row represents a cell in an official cross-tabulation with a frequency column (`count`, `seats_or_count`, `farms_n`, etc.). **Before running `CROSSTABS`, Chi-Square (`CHISQ`), Cramér's V (`PHI`), or `FREQUENCIES`, weight cases appropriately:**

- **Frequency Crosstabs (REQUIRE `WEIGHT BY`):**
  `02_census_literacy_1910_1934.sav` (`WEIGHT BY count.`), `02_census_ethnicity_religion_1887_1926.sav`, `02_census_age_urbanization_1880_1934.sav` (`WEIGHT BY count.`), `02_households_size_by_class_1934.sav` (`WEIGHT BY count.`), `02_households_children_by_class_1934.sav` (`WEIGHT BY count.`), `02_artisans_census_1936.sav`, `02_private_employees_1936.sav` (`WEIGHT BY count.`), `02_buildings_1910_1934.sav` (`WEIGHT BY count.`), `02_radio_subscribers_class_1941.sav` (`WEIGHT BY count.`), `02_parliament_elites_1899_1931.sav` (`WEIGHT BY seats_or_count.`), `02_parliament_elite_1939_1940.sav` (`WEIGHT BY count.`), `02_parliament_elites_harmonized_1899_1940.sav` (`WEIGHT BY count.`), `02_convicted_occupation_1941.sav` (`WEIGHT BY count.`), `02_convicted_nationality_1941.sav` (`WEIGHT BY count.`), `02_suicides_cause_marital_1941.sav` (`WEIGHT BY count.`), `02_suicides_cause_residence_1941.sav` (`WEIGHT BY count.`), `02_suicides_religion_nationality_1941.sav` (`WEIGHT BY count.`).
- **Grouped Distributions, Institutional Ledgers and Rate Tables (Analyze directly or weight only by explicit denominator):**
  `02_census_literacy_nationality_1910_1926.sav`, `02_newlywed_literacy_1906_1941.sav`, `02_civil_servants_pension_census_1937.sav`, `02_civil_service_ministries_1941_1942.sav`, `02_civil_society_unions_associations_1932_1933.sav` (`156` named organizations; do NOT use `WEIGHT BY`), `02_debt_relief_profession_1934.sav`, `02_foreign_capital_joint_stock_1937_1941.sav`, `02_military_army_gendarmerie_1930.sav`, `02_public_debt_schedule_1911_1942.sav`, `02_household_budgets_by_class_1927_1928.sav` (average leva per household; filter `budget_side` and `item_type`; weight by `n_households` only when averaging across brackets), `02_land_inequality_farms_1934.sav` (`16` farm-size brackets, `N = 884,869`, Land Gini `0.4587`), `02_convicted_recidivism_1941.sav`.
- **MANDATORY Multi-Slice Filter Rules (Prevent Double-Counting):**
  - `02_census_literacy_1910_1934.sav`: Filter `age_scope = 'all_ages'` (otherwise `1934`, which also includes `age_8plus`, is counted twice).
  - `02_artisans_census_1936.sav`: Filter `dimension = 'education'` OR `dimension = 'nationality'`.
  - `02_parliament_elite_1939_1940.sav` and `02_parliament_elites_1899_1931.sav`: Filter one `dimension` (`education`, `occupation`, `age`, `party`, etc.).
  - `02_census_ethnicity_religion_1887_1926.sav`: Filter `classification = 'religion'` OR `'nationality'` (uses `total`/`urban`/`rural`/`male`/`female` columns rather than `count`).

---

## 3. Ready-to-Run SPSS Syntax Examples

Open and run [`run_sociological_analyses.sps`](run_sociological_analyses.sps) (adjusting file paths to this folder), or run directly:

```spss
* Example: Social class vs. household size (1934 Census, N = 1,284,487 households).
GET FILE='02_households_size_by_class_1934.sav'.
WEIGHT BY count.
CROSSTABS
  /TABLES=occupational_status BY hh_size
  /FORMAT=AVALUE TABLES
  /STATISTICS=CHISQ PHI
  /CELLS=COUNT ROW COLUMN RESID.
WEIGHT OFF.
```
