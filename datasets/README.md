# Historical Statistical Datasets of the Kingdom of Bulgaria (1880–1942)

**Version:** `7.2.0` (Unified National, Structural, Subnational & International Data Package)  
**Standards:** DDI-Codebook 2.5 · Frictionless Data Package 1.0 · FAIR Principles · Datasheets for Datasets (Gebru et al., 2021) · IPUMS Geographic Harmonization / Eurostat NUTS · CESSDA-ELSST · Gapminder DDF · ISO 8601 · ISO 3166-1 alpha-3 · SHA-256  
**Verification:** `2,508 / 2,508` deterministic Python arithmetic, structural & provenance checks passed (`0` errors; `8` documented original primary-source print quirks preserved faithfully).

---

## 1. Unified 4-Layer Architecture (By Unit of Analysis & Data Tier)

This collection follows international social-science data archiving standards (ICPSR / CESSDA / Clio Infra / Harvard Dataverse) by organizing all **64 canonical CSV tables** strictly by **Unit of Analysis** and **Data Tier**:

```text
datasets/
├── README.md                          ← Overview, Datasheet for Datasets, Citation (APA 7th & BibTeX)
├── METHODOLOGY_EN.md                  ← English Methodology, Epistemology & QA Guide (for Zenodo / Dataverse)
├── PROVENANCE_AND_EXCLUSIONS.md       ← Explicit 23-volume & 17-domain selection/exclusion registry + 64-table provenance
├── master_panel_provenance.csv        ← Machine-readable 218-variable lineage, formulas & exact missing-year map
├── DATA_COVERAGE_MATRIX.md            ← Complete 64-table map: indicators × years × gaps × verification status
├── CODEBOOK.md                        ← Unified DDI-Codebook 2.5 reference (all 218 Master vars + 64 CSV schemas + quirks)
├── CITATION.cff                       ← Machine-readable citation metadata (GitHub / Zenodo)
├── datapackage.json                   ← Frictionless Data Package v7.2.0 (all 64 canonical CSV schemas & hashes)
├── SHA256SUMS.txt                     ← Cryptographic SHA-256 integrity manifest for every file
├── verify_all.py                      ← Zero-dependency Python 3 verifier (run: python datasets/verify_all.py)
│
├── 01_national_time_series/           ← Unit: Bulgaria × Year (primary_national; 30 CSVs)
│   ├── bulgaria_master_panel_1881_1942.csv   (62 years × 218 variables — incl. education 1912/1921–42, CHF trade/pc, health/10k)
│   └── tables/                        (29 domain-named source tables)
│
├── 02_structural_crosstabs_surveys/   ← Unit: Census / Social Subgroup Cell (20 CSVs; use SPSS WEIGHT BY)
│   └── (1880–1934 censuses incl. literacy by nationality 1910–26; 1934 Land Gini=0.4587; households; budgets; artisans/employees; elites, crime, suicides)
│
├── 03_subnational_regions/            ← Unit: Okrug (pre-1934) / Oblast (1934–1942) × Period/Year (10 CSVs)
│   ├── region_crosswalk_okruzi_to_oblasti.csv (IPUMS-style bridge mapping all 16 Okruzi -> 7/8 Oblasti + 3 WWII Oblasti)
│   └── (16 Okruzi socioeconomic profile; 7/8 Oblasti final 1934 pop + 5-yr annual tax panel 1937–41 + per-capita doctors/pharmacies/crime/culture)
│
├── 04_international_context/          ← Unit: Country × Year/Period (secondary_compiled — League of Nations; 4 CSVs)
│   └── (41 countries vital stats; 29 countries life expectancy; 31 countries economic sectors Agr/Ind/Com %; 45 countries radios/1000 & motor vehicles/1000)
│
├── exports/                           ← Software-ready packages with dedicated usage guides
│   ├── spss/                          (43 native .sav files [884/884 DDI labels] + .sps syntax + README_SPSS.md)
│   ├── gapminder/                     (6 clean .xlsx + csv/ + 6 official DDF folders with full descriptions + README_GAPMINDER.md)
│   └── excel/                         (4 multi-sheet .xlsx workbooks covering all 64 CSVs + load_datasets.R + load_datasets.py)
│
└── audit/                             ← 7 offline HTML verification files (audit_01..audit_07) with embedded page scans
```

See [DATA_COVERAGE_MATRIX.md](DATA_COVERAGE_MATRIX.md) for the exact years, row counts, gaps, and verification status of every file.

---

## 2. Provenance & Official Primary Sources

All primary archival PDFs originate from official **National Statistical Institute of the Republic of Bulgaria (NSI)** portals:
1. **22 volumes (1909–1924, 1926–1942):** NSI Digital Library — `https://statlib.nsi.bg/bg` (catalog metadata preserved in each volume's `Метаданни.txt`).
2. **1925 volume (Vol. XVII):** NSI Publications Portal — `https://www.nsi.bg/publications/statisticheski-godishnik-1925-godina-2192` (Direct PDF: `https://www.nsi.bg/file/17371/God1925.pdf`).

**Archival Source PDF Defects Documented:**
- `1912_Г04_Статистически_годишник/SG_1912_1915.pdf` has no embedded OCR text layer.
- `1942_Г34_Статистически_годишник/SG_6_1941_1942_OCR_BW.pdf` is missing scanned printed pages `833–894` (*Aperçu international*); international benchmarks were therefore extracted from the complete `1941_Г33` volume (pp. 829–835, 850, 853).
- National ethnicity and religion census tables were removed from the Yearbooks after 1938; the complete 1887–1926 series was therefore extracted from `1931_Г23` (pp. 32 & 34) and `1936_Г28` (p. 30).

---

## 3. Datasheet for Datasets (Gebru et al., 2021 Summary)

- **Zero Raw OCR for Numbers:** Embedded Cyrillic OCR fails on pre-1945 Bulgarian orthography (`ѣ`, `ѫ`, `ъ`) and numerical grids. **Zero numerical values were extracted via OCR.** All 64 CSVs were visually transcribed from 240–360 DPI renders using AI-assisted vision, checked via deterministic Python arithmetic and provenance assertions (`verify_all.py` — `2,508` checks, `0` errors), resolved with 350–360 DPI crops on every mismatch, and manually verified by the curator across 7 offline HTML verification files (`audit/audit_01..07.html`, `55 / 55` blocks). *(French-column OCR from `Table des matières` was used solely for the root archival finding aid `archive_toc_inventory.csv`, dropping `"Other"` from 34.1% to 2.6%.)*
- **Epistemological & Methodological Safeguards:**
  1. **State Categories as Social Constructions (Desrosières / Hacking):** "Orthodox divorces," "convicted by nationality," "non-Bulgarian / ethnic-minority (`инородни`) chitalishta," and "probable suicide causes" reflect administrative/police taxonomies of the Kingdom of Bulgaria.
  2. **Political Regimes & Censorship:** Zero strikes after 1936 reflect the post-1934 authoritarian ban on strikes; removal of national ethnicity/religion tables after 1938 reflects pre-WWII state policy.
  3. **Boundary Discontinuities & MAUP:** National borders shifted across six official territorial regimes (`1881–1885`, `1886–1913`, `1914–1915`, `1916–1919`, `1920–1940`, `1941–1942`; `territory_code = 1..6`). Inside `1942_Г34`, demographic tables cover `110,842 km²` (`flag_includes_wwii_territories=0`), whereas chitalishta (`1941`), cinemas (`1941`), theaters (`1941/42`), posts/telephones (`1941`), and prisons (`1941`, Skopje) include WWII newly administered territories (`flag_includes_wwii_territories=1`). Derived per-capita infrastructure ratios in the Master Panel are explicitly masked to `NA` in `1941` to prevent numerator/denominator territorial mismatch. Subnational shifts (16 Okruzi → 7/8 Oblasti in May 1934/1941) are handled via `admin_system` + `region_crosswalk_okruzi_to_oblasti.csv`.
  4. **Nominal vs. Real Currency:** Wages, budgets, and trade in leva are **nominal** (~26–27× post-WWI depreciation vs. pre-1912 gold lev). Use `economy_06_foreign_trade_1891_1941.csv` Swiss Franc columns (`*_1000_chf` / `trade_*_chf_pc`) or deflate with `economy_02_cost_of_living_1929_1941.csv` for inflation-free comparisons.
  5. **Ecological Fallacy (Robinson, 1950):** All data are administrative aggregates or group means, not individual microdata.

---

## 4. Citation (APA 7th Edition & BibTeX)

**APA 7th Edition:**
> Valovski, V. (2026). *Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942)* (Version 7.2.0) [Data set]. Digitized from the General Directorate of Statistics of the Kingdom of Bulgaria (*Annuaire statistique du Royaume de Bulgarie*, 1909–1942; NSI Digital Library `https://statlib.nsi.bg/bg` and `https://www.nsi.bg/publications/statisticheski-godishnik-1925-godina-2192`). Zenodo. https://doi.org/10.5281/zenodo.24783494

**BibTeX:**
```bibtex
@dataset{valovski_2026_bulgaria_yearbooks_1880_1942,
  author       = {Valovski, Vladimir},
  title        = {{Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880--1942)}},
  version      = {7.2.0},
  year         = {2026},
  month        = dec,
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.24783494},
  url          = {https://doi.org/10.5281/zenodo.24783494},
  note         = {Digitized from the General Directorate of Statistics of the Kingdom of Bulgaria (1909--1942). 64 canonical CSV tables, 218-variable provenance registry, 43 SPSS .sav files + .sps syntax, 6 Gapminder Excel/CSV + DDF sets, 4 Excel workbooks + R/Python loaders; 0\% raw OCR for numbers; 2,508 deterministic verification checks, 0 errors.},
  license      = {CC-BY-4.0}
}
```
