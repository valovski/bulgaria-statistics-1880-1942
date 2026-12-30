# Statistical Datasets from the Yearbooks of the Kingdom of Bulgaria (1880–1942)

**Version:** `8.0.0-alpha` (National, Censuses and Surveys, Regional and International Data Package — AI-Assisted Alpha Pre-Release)  
**Standards:** DDI-Codebook 2.5 · Frictionless Data Package 1.0 · FAIR Principles · Datasheets for Datasets (Gebru et al., 2021) · IPUMS Geographic Harmonization / Eurostat NUTS · CESSDA-ELSST · Gapminder DDF · ISO 8601 · ISO 3166-1 alpha-3 · SHA-256  
**Verification:** `3,400 / 3,400` deterministic Python arithmetic, structural and provenance checks passed (`0` errors; `13` documented original primary-source print quirks preserved faithfully).

> **ALPHA PRE-RELEASE NOTICE (`v8.0.0-alpha.2` — AI-ASSISTED / UNAUDITED):** Tables were visually transcribed with AI assistance (`0%` raw OCR for numeric cells) and passed `3,400` deterministic checks (`verify_all.py`) and `4,643` integrity checks (`audit_integrity.py`) with `0` errors, alongside a full `23/23` Yearbook preface and `81/81` source-CSV footnote audit. Prose documentation is AI-drafted; the curator's independent stratified blind visual audit (`n = 370` / DOI (`1,110` pooled), `seed = 2026`, Clopper–Pearson 95% CI) and manual line-by-line rewrite have **not yet been completed** ahead of frozen `v8.0.0`.

---

## 1. Unified 4-Layer Architecture (By Unit of Analysis and Data Tier)

This collection follows international social-science data archiving standards (ICPSR / CESSDA / Clio Infra / Harvard Dataverse) by organizing all **82 primary CSV tables** strictly by **Unit of Analysis** and **Data Tier**:

```text
datasets/
├── README.md                          ← Overview, Datasheet for Datasets, Citation (APA 7th & BibTeX)
├── METHODOLOGY_EN.md                  ← English Methodology, Epistemology, QA & Cross-DOI Guide
├── PROVENANCE_AND_EXCLUSIONS.md       ← Explicit 23-volume & 17-domain selection/exclusion registry + 82-table provenance
├── master_panel_provenance.csv        ← Machine-readable 245-variable lineage, formulas & exact missing-year map
├── DATA_COVERAGE_MATRIX.md            ← Complete 82-table map: indicators × years × gaps × verification status
├── CODEBOOK.md                        ← Unified DDI-Codebook 2.5 reference (all 245 Master vars + 82 CSV schemas + quirks)
├── CITATION.cff                       ← Machine-readable citation metadata (GitHub / Zenodo)
├── datapackage.json                   ← Frictionless Data Package v8.0.0 (all 82 primary CSV schemas & hashes)
├── SHA256SUMS.txt                     ← Cryptographic SHA-256 integrity manifest for every file
├── verify_all.py                      ← Zero-dependency Python 3 verifier (run: python datasets/verify_all.py)
│
├── 01_national_time_series/           ← Unit: Bulgaria × Year (primary_national; 36 CSVs)
│   ├── bulgaria_master_panel_1881_1942.csv   (62 years × 245 variables — macro, FX, WPI, coal/elec, welfare, education, CHF trade/pc)
│   └── tables/                        (35 domain-named source tables)
│
├── 02_censuses_and_surveys/   ← Unit: Census / Social Subgroup Cell (29 CSVs; use SPSS WEIGHT BY where applicable)
│   └── (1880–1934 censuses; 1934 Land Gini=0.4587; 1934 debt relief; 1937 civil servants N=138,126; 156 pre-1934 unions; budgets; elites; crime; suicides)
│
├── 03_regions/            ← Unit: Okrug (pre-1934) / Oblast (1934–1942) / City × Period/Year (11 CSVs)
│   ├── region_crosswalk_okruzi_to_oblasti.csv (IPUMS-style bridge mapping all 16 Okruzi -> 7/8 Oblasti + 3 WWII Oblasti)
│   └── (102 Bulgarian cities 1887–1934; 16 Okruzi socioeconomic profile; 7/8 Oblasti final 1934 pop + 5-yr annual tax panel 1937–41 + per-capita profiles)
│
├── 04_international/          ← Unit: Country × Year/Period (secondary_compiled — League of Nations; 6 CSVs)
│   └── (41 countries vital stats; 29 life expectancy; 31 economic sectors; 45 radios/vehicles; 43 foreign trade; 39 public debt)
│
├── exports/                           ← Software-ready packages with dedicated usage guides
│   ├── spss/                          (61 native .sav files with DDI labels & scale/nominal measures + .sps syntax + README_SPSS.md)
│   ├── gapminder/                     (6 clean .xlsx + csv/ + 8 official DDF folders [276 indicators] + README_GAPMINDER.md)
│   └── excel/                         (4 multi-sheet .xlsx workbooks covering all 82 CSVs + load_datasets.R + load_datasets.py)
│
└── audit/                             ← Pure-text verification protocol & blind-audit registry (zero redistributed NSI scan images)
```

See [DATA_COVERAGE_MATRIX.md](DATA_COVERAGE_MATRIX.md) for the exact years, row counts, gaps, and verification status of every file.

---

## 2. Provenance and Official Primary Sources

All primary archival PDFs originate from official **National Statistical Institute of the Republic of Bulgaria (NSI)** portals:
1. **22 volumes (1909–1924, 1926–1942):** NSI Digital Library — `https://statlib.nsi.bg/bg` (catalog metadata preserved in `../catalog.csv`).
2. **1925 volume (Vol. XVII):** NSI Publications Portal — `https://www.nsi.bg/publications/statisticheski-godishnik-1925-godina-2192` (Direct PDF: `https://www.nsi.bg/file/17371/God1925.pdf`).

**Archival Source PDF Defects Documented:**
- `1912_Г04_Статистически_годишник/SG_1912_1915.pdf` has no embedded OCR text layer; its bilingual Table of Contents (pp. 7–13) was visually audited from rendered PNGs, confirming standard Yearbook sections retrospectively covered by `1931_Г23` and `1942_Г34`.
- `1942_Г34_Статистически_годишник/SG_6_1941_1942_OCR_BW.pdf` is missing scanned printed pages `833–894` (*Aperçu international*); international benchmarks were therefore extracted from the complete `1941_Г33` volume (pp. 829–871).
- National ethnicity and religion census tables were removed from the Yearbooks after 1938; the complete 1887–1926 series was therefore extracted from `1931_Г23` (pp. 32 and 34) and `1936_Г28` (p. 30).

---

## 3. Datasheet for Datasets (Gebru et al., 2021 Summary)

- **Zero Raw OCR for Numbers:** Embedded Cyrillic OCR fails on pre-1945 Bulgarian orthography (`ѣ`, `ѫ`, `ъ`) and numerical grids. **Zero numerical values were extracted via OCR.** All 82 CSVs were visually transcribed from 240–400 DPI renders using an AI-assisted multimodal vision workflow (December 2026), checked via deterministic Python arithmetic and provenance assertions (`verify_all.py` — `3,400` checks, `0` errors), and resolved with 350–400 DPI crops on every mismatch (`13` confirmed original print quirks preserved verbatim). Earlier `v7` manual verification (`55/55` blocks) is documented in `METHODOLOGY_BG.md`, and a seeded (`seed = 2026`, `n = 370` / DOI (`1,110` pooled)) blind visual audit across all 82 CSVs is scheduled before freezing `v8.0.0` (no third-party NSI scan images are redistributed in `audit/`).
- **Epistemological and Methodological Safeguards:**
  1. **State Categories as Social Constructions (Desrosières / Hacking):** "Orthodox divorces," "convicted by nationality," "non-Bulgarian / ethnic-minority (`инородни`) chitalishta," and "probable suicide causes" reflect administrative/police taxonomies of the Kingdom of Bulgaria.
  2. **Political Regimes and Censorship:** Zero strikes after 1936 reflect the post-1934 authoritarian ban on strikes; removal of national ethnicity/religion tables after 1938 reflects pre-WWII state policy; `civil_society_01_unions_associations_1932_1933.csv` captures the final official snapshot before independent associations were dissolved after May 19, 1934.
  3. **Boundary Discontinuities and MAUP:** National borders shifted across six official territorial regimes (`1881–1885`, `1886–1913`, `1914–1915`, `1916–1919`, `1920–1940`, `1941–1942`; `territory_code = 1..6`). Inside `1942_Г34`, demographic tables cover `110,842 km²` (`flag_includes_wwii_territories=0`), whereas chitalishta (`1941`), cinemas (`1941`), theaters (`1941/42`), posts/telephones (`1941`), and prisons (`1941`, Skopje) include WWII newly administered territories (`flag_includes_wwii_territories=1`). Derived per-capita ratios in the Master Panel are explicitly masked to empty (`NA`) in `1941` where scopes diverge.
  4. **Nominal vs. Real Currency:** Wages, budgets, and trade in leva are **nominal** (~26–27× post-WWI depreciation vs. pre-1912 gold lev). Use `economy_06_foreign_trade_1891_1941.csv` Swiss Franc columns (`*_1000_chf` / `trade_*_chf_pc`), `economy_09_exchange_rates_money_supply_1911_1941.csv`, or deflate with `economy_02_cost_of_living_1929_1941.csv` / `economy_10_wholesale_prices_rents_1914_1941.csv`.
  5. **Ecological Fallacy (Robinson, 1950):** All data are administrative aggregates or group means, not individual microdata.

---

## 4. Citation (APA 7th Edition and BibTeX)

**APA 7th Edition:**
> Valovski, V. (2026). *Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942)* (Version 8.0.0) [Data set]. Digitized from the General Directorate of Statistics of the Kingdom of Bulgaria (*Annuaire statistique du Royaume de Bulgarie*, 1909–1942; NSI Digital Library `https://statlib.nsi.bg/bg` and `https://www.nsi.bg/publications/statisticheski-godishnik-1925-godina-2192`). Zenodo. https://doi.org/10.5281/zenodo.24783494

**BibTeX:**
```bibtex
@dataset{valovski_2026_bulgaria_yearbooks_1880_1942,
  author       = {Valovski, Vladimir},
  title        = {{Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880--1942)}},
  version      = {8.0.0},
  year         = {2026},
  month        = dec,
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.24783494},
  url          = {https://doi.org/10.5281/zenodo.24783494},
  note         = {Digitized from the General Directorate of Statistics of the Kingdom of Bulgaria (1909--1942). 82 primary CSV tables, 245-variable Master Panel & provenance registry, 82 SPSS .sav files + .sps syntax, 8 Gapminder Excel/CSV + DDF sets (276 indicators), 4 Excel workbooks + R/Python loaders; 0\% raw OCR for numbers; 3,400 deterministic verification checks, 0 errors.},
  license      = {CC-BY-4.0}
}
```
