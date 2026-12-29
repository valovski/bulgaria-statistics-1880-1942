# Gapminder Tools Offline — User Guide — DOI #1 (`v8.0.0-alpha.2`, 8 Datasets · 276 Indicators)

> **Derivative visualization export notice:** All files in this directory are secondary, visualization-ready exports derived from the authoritative primary CSV tables in `datasets/`. For exact verbatim archival values, cell-level derivation provenance, and source page citations, always reference the primary CSVs, `datasets/codebook_master.csv`, and `datasets/cell_derivation_manifest.csv`.

> **Temporal Honesty Policy:** Static cross-sectional values are **never** back-filled or cloned onto earlier years. Longitudinal packages contain strictly time-varying observations for each exact year/period, while multi-indicator regional cross-sections are provided as explicit single-year bubble matrices with the exact measurement year embedded in every indicator name.

Every dataset in this folder is provided in **two ready-to-load formats**:

---

## 1. Native DDF Folders with Full Descriptions (Recommended): `ddf_with_descriptions/`

Select **Charts → New chart → Your own data → DDF folder** and choose one of these **8 official Gapminder DDF packages**:

### National and International Longitudinal Packages
1. `ddf_bulgaria_national/` — **Bulgaria National (`1881–1942`, 219 indicators):** demography, real Swiss-franc trade per capita, FX/money supply, wholesale prices, coal/electricity, welfare/pensions, compulsory labor service, health, infrastructure, education, crime, and culture.
2. `ddf_international_41_countries/` — **41 Countries Modernization and Demography (`1926–1939`, 16 indicators + `World Region` color):** all 16 indicators genuinely overlap on `1935–1939`.
3. `ddf_international_life_expectancy/` — **29 Countries Life Expectancy (`1870–1937`, 3 indicators):** dedicated comparative longevity trajectories (male, female, combined).

### Regional Longitudinal Packages (Strictly Time-Varying — Zero Back-Filling)
4. `ddf_regions_16_okruzi_vital/` — **16 Okruzi Vital Rates (`1909–1928`, 4 indicators across 3 eras):** birth, death, natural increase rates and marriages.
5. `ddf_regions_oblasti_vital/` — **7/8 Oblasti Vital Rates (`1909–1941`, 4 indicators across 3 eras):** GDS-harmonized vital rates.
6. `ddf_regions_oblasti_taxes_annual/` — **8 Oblasti Annual Taxes Panel (`1937–1941`, 7 indicators):** consecutive annual turnover and patente tax series.

### Regional Cross-Sectional Bubble Matrices (Explicit Single-Year Snapshots — 100% Mixable)
7. `ddf_regions_16_okruzi_profile/` — **16 Okruzi Interwar Profile (`1926–1930`, 13 indicators, `year = 1926`):** 100% mixable scatter/bubble matrix (population, density, growth, Orthodox urban %, vital rates, farms, agrarian labor, encouraged factories, departmental budgets, chitalishta, divorces, crime).
8. `ddf_regions_oblasti_profile/` — **8 Oblasti Late-Interwar Profile (`1934–1941`, 13 indicators, `year = 1940`):** 100% mixable scatter/bubble matrix (population, density, growth, turnover tax/cap, doctors/10k, dentists/10k, pharmacies/100k, liberal professions, 1939/40 turnout, divorces, crime, chitalishta, cinemas).

---

## 2. Single-File Flat Exports and Indicator Dictionary

All **8 flat `.xlsx` files** (and plain UTF-8 LF no-BOM `.csv` mirrors in `csv/`) follow Gapminder's **"Time goes down"** layout. Full catalog in [`GAPMINDER_INDICATOR_DESCRIPTIONS.xlsx`](./GAPMINDER_INDICATOR_DESCRIPTIONS.xlsx) (`276` indicators).
