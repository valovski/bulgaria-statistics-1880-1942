# Methodology, Epistemology & Quality Assurance (`METHODOLOGY_EN.md`, v8.0.0)

> **Documentation Status & AI-Assistance Disclosure:** Portions of this technical documentation and variable notes were drafted with AI assistance (December 2026) and are undergoing final line-by-line historical review by the curator ahead of the frozen `v8.0.0` Zenodo release and data paper submission.

This document summarizes the archival provenance, digitization protocol, quality-assurance pipeline, and methodological and epistemological considerations for the **Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942)** (`82` primary CSV tables). For the explicit volume/domain selection & exclusion registry and 245-variable lineage table, see [`PROVENANCE_AND_EXCLUSIONS.md`](PROVENANCE_AND_EXCLUSIONS.md) and [`master_panel_provenance.csv`](master_panel_provenance.csv); for the complete chronological research log in Bulgarian, see `../МЕТОДОЛОГИЯ.md`.

---

## 1. Archival Provenance & Source Integrity
All numerical tables originate from the official 23-volume corpus of the *Statistical Yearbooks of the Kingdom of Bulgaria* (*Статистически годишник на Българското царство / Annuaire statistique du Royaume de Bulgarie*, Vols. I–XXXIV, 1909–1942; 15,582 digitized pages), published by the General Directorate of Statistics (GSB) in Sofia:
- **22 volumes (1909–1924, 1926–1942):** National Statistical Institute (NSI) Digital Library — `https://statlib.nsi.bg/bg` (exact catalog IDs preserved in `../catalog.csv`).
- **1925 volume (Vol. XVII):** NSI Publications Portal — `https://www.nsi.bg/publications/statisticheski-godishnik-1925-godina-2192` (direct PDF: `https://www.nsi.bg/file/17371/God1925.pdf`).

**Documented Defects in Official Source PDFs:**
1. `1912_Г04` (`SG_1912_1915.pdf`) contains no embedded OCR layer.
2. `1942_Г34` (`SG_6_1941_1942_OCR_BW.pdf`) is missing scanned printed pages `833–894` (*Aperçu international*); international benchmarks (`04_international/`) were therefore extracted from the complete `1941_Г33` volume (pp. 829–853).
3. National ethnicity and religion census tables were removed from the Yearbooks after 1938; the complete `1887–1926` series and `1910–1926` literacy-by-nationality series were therefore extracted from `1931_Г23` (pp. 32, 34) and `1936_Г28` (p. 30).

---

## 2. Four-Stage Verification Pipeline (0% Raw OCR for Numbers)
Embedded OCR fails systematically on pre-1945 Bulgarian orthography (`ѣ`, `ѫ`, `ъ`) and dense numerical grids. Accordingly, **zero numerical values in `datasets/` were extracted via OCR**. Every table passed four stages:
1. **Scope & LLM-Assisted Table Selection Transparency:** Given the 15,582-page scale of the 23-volume corpus, table selection followed an explicit thematic triage of the complete catalog (`../catalog.csv`, `../archive_toc_inventory.csv`, and section-level reviews of `1909–1942`) prioritizing broad utility for quantitative sociology, historical demography, and economic history. An LLM assisted in screening tables of contents to identify high-utility gaps, with final inclusion/exclusion decisions reviewed and validated by the curator. Consequently, this release is a **curated core research collection** (`82` CSVs) rather than an exhaustive digitization of every administrative ledger; excluded technical sections remain indexed in `../catalog.csv` and `PROVENANCE_AND_EXCLUSIONS.md`.
2. **High-Resolution Visual Transcription:** Primary PDF pages were rendered at 240–400 DPI and visually transcribed using an AI-assisted multimodal vision workflow (Google Antigravity / Gemini multimodal vision models, executed in December 2026; disclosed transparently in accordance with COPE / ICMJE / *Nature* scientific transparency guidelines). *(French-column OCR from the bilingual `Table des matières` was used exclusively for the non-numerical root finding aid `../archive_toc_inventory.csv`.)*
3. **Deterministic Mathematical Verification (`verify_all.py`):** Every primary CSV and the 245-variable provenance table is validated by a zero-dependency Python 3 script executing **`3,400` independent arithmetic, horizontal/vertical sum, growth-rate, cross-table, denominator-hygiene, and provenance checks** (`0` errors).
4. **350–400 DPI Targeted Zoom Resolution & Seeded Blind Visual Audit (`datasets/audit/`):** Every discrepancy flagged by checksums was re-inspected on high-resolution crops (confirmed transcription slips corrected; `13` confirmed original GSB printer typos preserved faithfully as `[QUIRK]`). Prior to the frozen `v8.0.0` Zenodo minting, a seeded (`seed = 2026`) stratified blind sample of `n = 300` **independent, non-summing transcribed cells** is audited manually by the curator against local 350 DPI renders, reporting exact sample size, cell-level exact-match accuracy + Clopper–Pearson 95% CI, and error profile in `datasets/audit/` as pure text/CSV (no third-party NSI scan images are redistributed under CC BY 4.0).
5. **Missing-Value & Zero Standardization Rule:** Across all formats (CSV, Excel, SPSS `.sav`, R, Python), original printed **`—` (em-dash)** = true zero (`0`), whereas **`.` / `...` / blank cells** = missing / unavailable (`""` in CSV, true blank `None` in Excel, `SYSMIS` in SPSS keeping the row intact, `NA`/`NaN` in R/Python).

---

## 3. International Standards Implemented
- **Architecture by Unit of Analysis & Data Tier (ICPSR / CESSDA / Harvard Dataverse):**
  - `01_national_time_series/` — `Bulgaria × Year` (`primary_national`; 36 CSVs incl. the 62-year × 245-variable Master Panel).
  - `02_censuses_and_surveys/` — `Subgroup Cell` (29 census/survey/institutional tables; requires `WEIGHT BY` in SPSS where cell frequencies are stored, with explicit slice-filter rules in `exports/spss/README_SPSS.md`).
  - `03_regions/` — `Okrug (pre-1934) / Oblast (1934–1942) / City × Period/Year` (11 CSVs incl. 102 cities 1887–1934; **IPUMS Geographic Harmonization / Eurostat NUTS History** via `admin_system` + machine-readable `region_crosswalk_okruzi_to_oblasti.csv`).
  - `04_international/` — `Country × Year/Period` (6 CSVs; explicitly tagged `secondary_compiled` League of Nations data reproduced via GSB `1941_Г33`).
- **Metadata & FAIR Interoperability:** **Frictionless Data Package 1.0** (`datapackage.json`), **DDI-Codebook 2.5** (`CODEBOOK.md` + 245 Master Panel DDI variable/value labels across 82 SPSS `.sav` files), **Gapminder DDF** (8 native DDF folders with official `ddfSchema` and full descriptions), **Datasheets for Datasets** (Gebru et al., 2021), **CESSDA-ELSST**, **ISO 8601**, **ISO 3166-1 alpha-3**, `CITATION.cff`, and cryptographic **SHA-256** (`SHA256SUMS.txt`).
- **Rights & Third-Party Attribution:** The curator's **CC BY 4.0** license applies solely to the curated CSVs, schemas, code, and documentation; official NSI publications (`statlib.nsi.bg`, Bulgarian Copyright Act Art. 4 / Public Domain) are cited as primary sources and no raw NSI page scans are redistributed in `v8.0.0`.

---

## 4. Diplomatic Transcription Standard (`*_printed` vs. `*_calc` & Original Print Quirks)
Following the **ICPSR / IPUMS / Clio Infra Diplomatic Transcription Standard**, authentic printer/typesetter arithmetic discrepancies in the original 1931–1942 Yearbooks are **never silently altered** in primary CSVs. Instead, all 13 confirmed quirks (e.g., 1934 households p. 33 `336` vs. `386`; 1927–28 civil servants budgets p. 346 `33,875` vs. `38,875`; 1942 health p. 150 feldshers `1,180` vs. `1,190`; 1941 British India p. 833 `+200`; 1942 WPI 1940 `84.8` vs. `76.3`; 1934 civil society p. 375 `+10 lv`; 1941 Bulgaria intl debt `28,864` vs. `22,864`) are preserved **as printed** and explicitly documented in `source_note`, `CODEBOOK.md`, and `verify_all.py`. Researchers wishing to run sensitivity checks should apply adjustments programmatically in their own analysis scripts.

**Explicit Analytical Rule — Which Value Enters Derived Indicators & Correlations (`*_calc` vs. `*_printed`):**
- Across all 82 primary CSVs, there is **exactly one** paired `*_printed` vs. `*_calc` variable: **`wage_worker_idx1929`** in `01_national_time_series/tables/economy_01_wages_1895_1941.csv`, where the 1942 Yearbook clearly printed an inverted metal-type `6` for `1933` (`96.3` instead of `40.16 / 60.57 × 100 = 66.3`; all other 46 years match `0.0` exactly).
- **`bulgaria_master_panel_1881_1942.csv`, SPSS, and Gapminder exclusively include `wage_worker_idx1929_calc` (`66.3`)** and compute `real_wage_worker_idx1929` for `1933` using `66.3 / 68.2 × 100 = 97.2` (avoiding a spurious `+44%` spike to `141.2` in correlations). *(The only other `*_calc` columns in the package have no printed counterpart in the original tables and are purely derived indicators.)*
- All remaining **13 documented `[QUIRK]` values** enter analyses **as printed** (note that the 1937 `col_misc_1929 = 85.8` typo affects only the Miscellaneous sub-index; the headline `col_total_1929 = 58.1` used to deflate real wages is unaffected).

---

## 5. Methodological & Epistemological Notes
Users of this dataset collection should account for the following methodological and epistemological considerations:
1. **Statistical Categories as State Constructions (Desrosières, 1998; Hacking, 1990):** Official classifications (*"Orthodox divorces"*, *"non-Bulgarian / ethnic-minority (`инородни`) chitalishta"*, *"convicted by nationality"*, *"probable causes of suicide"*) reflect ecclesiastical, police, and administrative taxonomies of the Kingdom of Bulgaria rather than neutral clinical or sociological measurements.
2. **Political Regimes & Structural Censorship:** Zero recorded labor strikes after 1936 (`labor_01_strikes_1922_1936.csv`) reflect the post-1934 authoritarian ban on strikes rather than industrial harmony; the disappearance of national ethnicity/religion census tables after 1938 reflects pre-WWII state policy.
3. **Territorial Discontinuities & Denominator Hygiene (MAUP):** National borders shifted across six official territorial regimes between 1881 and 1942 (`97,985.1 → 96,345.5 → 111,836.9 → 114,424.5 → 103,146.2 → 110,842.0 km²`; `territory_code = 1..6`). Within the single volume `1942_Г34`, demographic tables cover `110,842 km²` (`flag_includes_wwii_territories=0`), whereas 1941–1942 cultural, postal/telephone, and prison tables include WWII newly administered territories (`flag_includes_wwii_territories=1`). All derived per-capita series in this collection enforce matched denominators (leaving `NA` for 1941 where scopes diverge, and for Ruse Oblast pre-1941).
4. **Nominal vs. Real Monetary Series:** Wages, budgets, and nominal leva trade series span four monetary regimes (pre-1912 Gold Lev, ~26–27× WWI/post-WWI depreciation, 1928 stabilization, and 1940–42 wartime inflation). For inflation-free longitudinal trade analysis (`1891–1941`), always use the official **Swiss Franc (`*_1000chf` / `*_chf_pc`)** columns.
5. **Missingness Semantics:** `0` denotes a verified zero count; empty cells (`NA` / SPSS `SYSMIS`) denote uncollected, wartime-interrupted (`1913–1918`), or structurally inapplicable values and must never be imputed as zero.
6. **Ecological Fallacy (Robinson, 1950):** All tables report administrative aggregates or group means, not individual microdata; aggregate correlations cannot establish individual-level causality.

---

## 6. Cross-DOI Reconciliation with Companion Monograph Archive (`1880–1944`)

This Yearbook archive (DOI #1) is paired with the companion archive of primary NSI monographs, micro-censuses, and thematic surveys ([`valovski/bulgaria-statistics-monographs-1880-1944`](https://github.com/valovski/bulgaria-statistics-monographs-1880-1944), DOI #2). Where historical domains overlap between retrospective Yearbooks and primary monographs, cross-repository reconciliation confirms high fidelity and documents authentic NSI vintage revisions:

| Overlapping Domain | DOI #1 (Statistical Yearbooks) | DOI #2 (Primary Monographs) | Reconciliation Result |
| :--- | :--- | :--- | :--- |
| **1934 Census Total Population** | `6,077,939` (`3,053,893` M / `3,024,046` F; `census_03_age_urbanization_1880_1934.csv`) | `6,077,939` (`3,053,893` M / `3,024,046` F; `census_01_1934_religion_language_education.csv`) | **Exact match (`±0`)** to the single person. |
| **1934 Households Total** | `1,284,943` (`households_01_size_by_class_1934.csv`, `1942_Г34` p. 33) | `1,284,993` (`365,059` Urban + `919,934` Rural; `census_03_households_religion_marital_1934.csv`) | **Exact `-50` difference** independently confirming the documented `1942_Г34` p. 33 original print typo (`336` vs. `386`). |
| **1926 Farms (16 Okruzi)** | `734,191` farms, `44,699,870.2` dca (`okruzi_03_socioeconomic_profile_1926_1930.csv`, `1931_Г23` **preliminary** 1926 census vintage) | `750,613` farms, `42,910,815.6` dca (`economy_01_farms_machinery_16_okruzi_1926.csv`, **definitive** 1935 monograph `NSI010001189`) | Authentic **preliminary vs. final NSI vintage revision** (`+16,422` farms in final monograph); use DOI #2 for definitive 1926 agrarian totals. |
| **1891–1905 Foreign Trade** | Rounded to `1,000` gold leva (`economy_06_foreign_trade_1891_1941.csv`; e.g., 1895 imports `69,020k`) | Exact single gold leva by 19 bilateral partners (`economy_01_trade_partners_1886_1905.csv`; 1895 imports `69,020,295`) | **Exact match** to the rounded thousand leva across overlapping years (`1891–1905`). |
| **1908–1923 Parliamentary Elections** | Aggregate electorate, turnout & seats (`politics_01_elections_1903_1940.csv`) | Party-level national votes/seats (`1908–1923`) & Okrug × party tallies (`1914–1923`) | **Complementary granularity** (macro turnout in DOI #1; partisan fragmentation / ENP in DOI #2). |

### Transliteration Standard (Bulgarian Cyrillic to Latin)
All English-language geographic, administrative, and institutional transliterations (`*_en` columns, variable names, and documentation) follow the official **Bulgarian Law on Transliteration (2009) — Streamlined System (*Обтекаема система*)**, endorsed internationally by **UNGEGN Resolution X/6 (2012)** and **BGN/PCGN (2013)** (e.g., *Vratsa*, *Tarnovo*, *Shumen*, *Kyustendil*, *Kardzhali*, *Pazardzhik*, *Strumitsa*, *Gyumyurdzhina*, *okrug*, *oblast*, *chitalishta*). Original Bulgarian Cyrillic strings (`*_bg`)—and verbatim archival French spellings (`*_fr`) where printed in the bilingual NSI originals—are preserved alongside the standardized English columns without alteration.

### Archival Source Footnotes & Definition Breaks (Verified Against Primary NSI Pages)
Key methodological footnotes printed at the bottom of the original Kingdom of Bulgaria Statistical Yearbook tables that affect cross-year interpretation:
- **1887 Religion (`census_02_ethnicity_religion_1887_1926.csv`, SG 1931 p. 34):** Armenian-Gregorians were pooled into `"Other"` in the 1887 census and broken out separately from 1892 onward.
- **State Budget Ministries (`economy_05_state_budget_1914_1941.csv`, SG 1942 pp. 664–665):** Through 1938 inclusive, the Railway School was budgeted under Railways (transferred to Ministry of War in 1939), and Temporary Compulsory Labor Service & the State Automobile Garage were included through 1938.
- **Foreign Trade Partners (`economy_06b_foreign_trade_partners_1937_1941.csv`, SG 1942 pp. 514–515):** 1937–1938 figures refer to pre-partition Czechoslovakia; 1937–1940 refer to pre-partition Yugoslavia; 1940–1941 Germany includes Austria and the Protectorate of Bohemia and Moravia (also applies to `demography_07_external_migration_1931_1941.csv`, SG 1942 p. 136).
- **School Classifications (`education_01` & `education_01b`, SG 1931/1935/1942):** Pedagogical schools' full classes IV–VIII are included through 1932/33 (closed thereafter); under the Law of 11 July 1921, incomplete gymnasiums were temporarily designated *real schools* (`реални училища`) in 1922/23–1923/24; Higher Education includes the Academy of Fine Arts and Military Academy.
- **Medical Personnel (`oblasti_02_health_elections_crime_1939_1941.csv`, SG 1942 p. 150):** Physician counts include non-practicing personnel; nurses cover diplomaed nurses only (excluding non-diplomaed *Samaritan* nurses).
- **Pensions (`state_01_pensions_social_insurance_1926_1941.csv`, SG 1942 p. 718):** Data strictly cover pre-1941 Kingdom borders; former civil-invalid and state-invalid pensions were renamed *invalidity pensions*; 1941 monetary totals exclude the temporary wartime supplement (`105,238,608` leva civil; `11,185,884` leva state).
- **Industrial Wages & Civil Society (`labor_03_industrial_wages_sex_age_1937_1941.csv`, SG 1942 p. 418; `civil_society_01_unions_associations_1932_1933.csv`, SG 1934 p. 372):** Industrial wage returns cover reporting establishments (non-exhaustive sample); civil-society association counts cover only societies and unions that filed returns with the General Directorate of Statistics.
- **Theaters (`culture_03_theaters_1937_1942.csv`, SG 1942 p. 769):** Administrative/technical staff of the National Opera and National Theater are reported jointly; 1941/42 covers Unified Bulgaria (including WWII-administered territories).
