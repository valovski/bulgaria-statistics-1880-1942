# Changelog & Researcher Diary — Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942)

All notable methodological revisions, archival discoveries, verification milestones, and schema updates for **DOI #1 (`10.5281/zenodo.24783494`)** are documented chronologically here, strictly separated from the conceptual methodology in [datasets/METHODOLOGY_EN.md](datasets/METHODOLOGY_EN.md) and [datasets/METHODOLOGY_BG.md](datasets/METHODOLOGY_BG.md).

---

## [v8.0.0-alpha.2] — 2026-12-27

### Diplomatic Header Audit, Semantic-Drift Elimination & Standalone Codebooks (2026-12-27)
- **100% Visual Printed-Header Audit (Google Gemini Hydrogen, Dec 2026):** Audited rendered header crops for all **`81` primary source tables** (`1,430` source columns) in DOI1 as part of the pooled `135`-table (`2,768`-column) archive-wide visual check (pre-fix drift in DOI1: **`71/1,430` columns = `4.97%`** across `21/81` tables = `25.9%`; pooled 3-DOI drift: `148/2,768` = `5.35%`).
- **Literal Schema & Translation Fidelity:** Applied **`71` literal `snake_case` column renames** in DOI1 (`142` across all 3 DOIs) and fixed `*_en` label-row semantic drift (`413` rows across `17` tables archive-wide, restoring omitted clauses and stripping unprinted modern/editorial glosses), synced atomically across CSV, SPSS `.sav`, Excel `.xlsx`, `datapackage.json`, Gapminder/OWID/DDF exports, and verification scripts.
- **Diplomatic Codebook Architecture & 4-Class Derivation Policy (D1–D4):** Created Single Source of Truth `datasets/codebook_master.csv` (`1,675` variables), `datasets/build_codebooks.py`, and `82` standalone per-table codebooks under `datasets/codebooks/`` with verbatim BG/FR printed headers, strictly literal EN labels, zero-semantic-imputation `Official Source Definition` (`—` unless printed in the NSI volume), and exhaustive D1–D4 classification + formulas for all **`68` `curator_derived` variables** (`D1=11, D2=44, D3=7, D4=6`). Eliminated `100%` of auto-generated placeholder stubs.
- **Zero-Leak Blind-Audit Sampler & CI Guards:** Upgraded `datasets/audit/sample_blind_audit.py` to read `datasets/codebook_master.csv` directly (**0.00% derived/structural leaks**, covering **`80/80`** eligible tables) and added permanent Guards #9–#10 in `datasets/audit_integrity.py` enforcing 1:1 CSV–codebook parity, D1–D4 formulas, zero auto-stubs, and AI-disclosure hygiene.

- **Initial curator blind visual audit (`73 / 73` verified in DOI #1):** Curator manual review of the first 73 cells from the initial `n = 300` sample confirmed **`73 / 73` (`100.00%`) verbatim numeric accuracy (`0` transcription errors)** while surfacing four methodological/tooling refinements resolved immediately across all three companion DOIs:
  1. **Zero-leak blind-audit sampler (`datasets/audit/sample_blind_audit.py`):** Hardened column exclusions to strictly sample **Type 1 (`printed_primary`)** cells (with Type 2 fallback *only* for rate-only tables), excluding all Type 3 curator-derived (`*_calc`, `trade_balance`, `surplus_deficit`, `enp`) and Type 4 structural/dimension keys (`period_midyear`, `children_under14`, `hh_size`, `year_end`, `lower_leva`, `upper_leva`, brackets, flags, codes) as well as prefix-named printed rates (`pct_*`, `rate_*`, `avg_*`, `mean_*`, `*_per100*`, `*_per1000*`, `*_pc`). Fixed all-row numeric detection (replacing 25-row preview scan) and added `stratum_N` and `stratum_n` columns for exact Horvitz–Thompson design weighting alongside Clopper–Pearson 95% CIs.
  2. **Sample-size calibration (`n = 150 / DOI`, `450` pooled across 3-DOI archive):** Bankier (1988) $\sqrt{N_h}$ disproportionate stratified probability allocation (`seed = 2026`) covering `100%` of eligible primary tables (`80/80` DOI #1, `22,904` eligible cells; `26/26` DOI #2, `22,259` cells; `26/26` DOI #3, `15,685` cells; `60,848` pooled), yielding exact conservative 95% Clopper–Pearson CIs of `[97.57%, 100.00%]` per DOI and `[99.18%, 100.00%]` pooled at `0` errors.
  3. **Zero implicit derivations & unified temporal indexing:** Adopted the explicit 4-type provenance taxonomy (`printed_primary`, `printed_agg_rate`, `curator_derived`, `structural_key`). Recomputed `period_midyear` in `oblasti_01` (`14/22` rows), `okruzi_02` (`43/43`), and `intl_02` (`41/66`) from inconsistent floor/ceiling integers to exact arithmetic midpoint floats `(start_year + end_year) / 2` (matching DOI #3 `demography_02`); synced `.sav`, `.xlsx`, `datapackage.json` (`integer` → `number`), and `CODEBOOK.md`. Locked explicit domain-standard split-year rules (zero silent bridging).
  4. **Label & vocabulary fidelity:** Aligned `demography_03_suicides_religion_nationality_1941.csv` `residence` (`other_towns` → `other_cities`, matching sister table `demography_01`); restored verbatim `role_bg` (`Учители (частни)` → `Учители`) in `labor_02_private_employees_1936.csv` and documented exact verbatim BG/FR source headings for `labor_02` (`SG 1942 pp. 86–91`, Section D), `households_02` (`SG 1942 p. 33`, `services_health`), and `oblasti_04` (`SG 1942 pp. 667–668`) in `CODEBOOK.md`.
  5. **Documentation separation & language architecture:** Moved this chronological Changelog & Researcher Diary out of `datasets/METHODOLOGY_BG.md` into standalone English `CHANGELOG.md`; renamed `datasets/METHODOLOGY_BG.md` → ASCII `datasets/METHODOLOGY_BG.md` alongside `datasets/METHODOLOGY_EN.md` and added root `README_BG.md` for Bulgarian discoverability/SEO; extracted `datasets/ARCHIVAL_FOOTNOTES.md` out of `METHODOLOGY_EN.md`; translated `datasets/DATA_COVERAGE_MATRIX.md` to English; standardized `nsi_id` note in `archive_toc_inventory.csv/.json` to English; added explicit 4-type `Origin` provenance tags across all `1,675` variable rows in `CODEBOOK.md` and permanent `Origin` + ASCII-code checks in `audit_integrity.py`; added Cross-DOI Temporal Indexing & Join Rules to `CROSS_DOI_GUIDE.md`; updated `datasets/audit/README.md` (`n = 150 / DOI`, `450` pooled).
  6. **SPSS & Gapminder best-practices fixes:** Restored/widened UTF-8 string widths across all `82` `.sav` files (`0` truncation anywhere, verified 1:1 against CSVs), fixed `area_type_code` (`nominal` + Value Labels) in `01_vital_stats_urban_rural_1913_1941.sav` and added Value Labels to `children_code` and `hh_size_code`; converted all `13` mismatched `--by--country--year.csv` DDF files in `ddf_bulgaria_national/` to `--by--geo--time.csv` (`geo,time`, syncing DDF `datapackage.json`), and removed the dead 1-point `Registered radio subscribers (end of 1941)` indicator from the animated Gapminder series.
- **Verification:** `verify_all.py` (`3,400` checks, `0` errors) · `audit_integrity.py` (`0` errors incl. 100% `Origin` coverage and ASCII-code guard) · `82/82` `.sav` exact CSV parity · LF `SHA256SUMS.txt` refreshed.

---

## [v8.0.0-alpha] — 2026-12-21 / 2026-12-22
- Published alpha pre-release (`10.5281/zenodo.25500134`, Concept DOI `10.5281/zenodo.24783494`) and wired all three companion DOIs into the `bulgaria-statistics` Zenodo Community (`https://zenodo.org/communities/bulgaria-statistics`).
- Expanded collection to `82` primary CSVs (`245` Master Panel variables), completed 23-volume preface/appendix/errata/footnote audits (`81/81` source CSVs), added 1941 territorial-denominator guard, aligned `education_01b` seam, enforced LF line endings via `.gitattributes`, aligned APA 7th citations & ORCID/ROR metadata, and passed `3,400` deterministic + `4,643` integrity checks (`0` errors).

---

## Historical Build Diary (`v1.0.0` – `v4.0.0`, December 2026)

### 2026-12-01 (Stage 1 — Cataloging the 23-Volume Corpus `1909–1942`)
- Audited all 22 existing archival folders plus the newly added `God1925.pdf` volume.
- Standardized all 23 local volume directories chronologically (`YYYY_ГXX_Статистически_годишник`), integrated Vol. XVII (`1925`) with generated bibliographic metadata matching the title page and Table of Contents.
- Built unified volume catalogs `catalog.csv` (UTF-8) and `catalog.json` covering all 23 volumes (`15,582` PDF pages, `2,251.47 MB`).
- Confirmed that Vol. IV (`1912_Г04`, `SG_1912_1915.pdf`) is the only volume without an embedded OCR text layer; located 62 pages of multi-decade retrospective time series (`1881–1942`) in Vol. XXXIV (`1942_Г34`).

### 2026-12-01 (Stage 2 — First Extraction Wave: Demography, Infant Mortality & Suicides `1881–1942`)
- Visually transcribed from 200–350 DPI renders of 6 pages in Vol. XXXIV (`1942_Г34`):
  1. `01_population_1881_1942.csv` (62 rows, p. 21 / PDF p. 43)
  2. `02_vital_stats_national_1890_1941.csv` (45 rows, pp. 92–93 / PDF pp. 114–115)
  3. `03_vital_stats_urban_rural_1913_1941.csv` (58 rows, p. 94 / PDF p. 116)
  4. `04_infant_mortality_1912_1941.csv` (60 rows, p. 128 / PDF p. 150)
  5. `05_suicides_1900_1941.csv` (36 rows, p. 817 / PDF p. 839)
  6. Initial `00_master_panel_1881_1942.csv` (`62 rows × 69 variables`)
- **Detected and corrected 3 initial transcription slips via 350 DPI zoom verification:** Table 5 `1940` `suic_att_rate_male_per1M` (`191` → `194`); Table 2 `1921` `live_births_total` (`195,942` → `196,942`); Table 3 `1919` urban `live_births` (`24,025` → `24,026`).
- **Documented 4 authentic print quirks in the original 1942 printing:** Table 1 `1885` p. 21 (`pop_mid_male` `1,529,800` and `pop_mid_female` `1,588,300` transposed in print); Table 2 `1939` p. 93 (`stillbirth_rate_female_per1000` printed `11.8` vs. `11.6`); Table 3 `1921` p. 94 (`urban + rural = 4,897,300` vs. national `4,897,000`, `+300` rounding); Table 5 `1912` p. 817 (total rate per 1,000,000 left blank in print; computed `46`).
- **Verification result:** `1,934` arithmetic and cross-table checks — `0` errors.

### 2026-12-01 (Stages 3–4 — Nullable Integer Cleanup & Initial Curator Spot-Check)
- Removed trailing `.0` formatting from nullable integer columns (`Int64`).
- Curator visually verified `11 / 11` critical archival blocks (`A1–A4`, `B1–B3`, `C1–C2`, `D1–D2`), confirming the `1941–1942` demographic territorial scope (`110,842.0 km²`, including Southern Dobruja and excluding territories temporarily administered during WWII).

### 2026-12-02 (Stages 5–6 — Wave 2: Economy, Consumption, Elections, Education, Crime & FAIR/Frictionless)
- Visually extracted 9 pages from Vol. XXXIV (`wages`, `cost_of_living`, `crop_yields`, `consumption`, `elections`, `education`, `crime_stats`); corrected 4 initial slips at 350 DPI and documented 3 authentic print quirks (`1933` wage index `96.3` vs. `66.3`; `1937` Miscellaneous index `85.8` vs. `80.6`; `1928` crime `20,271` vs. `20,221`).
- Standardized official NSI Digital Library URLs (`statlib.nsi.bg/bg` and `nsi.bg`), generated initial `datapackage.json` and `SHA256SUMS.txt`.

### 2026-12-02 (Stages 7–9 — Wave 3: 1934–1941 Cross-Tabulations, TOC Index, Parliamentary Elites `1899–1940` & Divorces `1926–1941`)
- Visually extracted 1934 household cross-tabulations (`N = 1,284,993`, documented print quirk `336` vs. `386`), XXV National Assembly elites, 1941 convicted persons (`N = 24,423`), 1941 suicides (`N = 881`), 14 National Assemblies (`X–XXIII ONS`, `1931_Г23` pp. 452–454), harmonized 42-year parliamentary panel (`X–XXV ONS`), and Orthodox divorces `1926–1941` (`1942_Г34` p. 106).
- Built initial `archive_toc_inventory.csv/.json` across the 22 OCR volumes.

### 2026-12-02 (Stage 10 — French `Table des matières`, Completion of 14/14 Domains & `v4.0.0` Layer Reorganization)
- Rebuilt `archive_toc_inventory` from the cleaner French `Table des matières` (**11,461 entries**, reducing `"Other"` classification from `34.1%` to `2.6%`).
- Completed remaining 7 archival themes (1927–28 household budgets, 1922–36 strikes, 1931–41 migration, 1931–42 Sofia University, press, books, chitalishta/theaters/cinemas, and League of Nations comparative tables from `1941_Г33` pp. 830–835 after confirming pages 833–894 are missing in the NSI scan of `1942_Г34`).
- Corrected 5 transcription details at 350–360 DPI and documented 5 authentic print quirks (`1931_Г23` p. 346 budgets; `1942_Г34` pp. 767, 769, 770; `1941_Г33` pp. 830–835).
- Reorganized all datasets into the unified four-layer architecture (`01_national_time_series`, `02_censuses_and_surveys`, `03_regions`, `04_international`) with a zero-dependency `verify_all.py`.
