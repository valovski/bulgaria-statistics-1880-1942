# Changelog and Researcher Diary: Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942)

All notable methodological revisions, archival discoveries, verification milestones, and schema updates for **DOI #1 (`10.5281/zenodo.24783494`)** are documented chronologically here, strictly separated from the conceptual methodology in [datasets/METHODOLOGY_EN.md](datasets/METHODOLOGY_EN.md) and [datasets/METHODOLOGY_BG.md](datasets/METHODOLOGY_BG.md).

---

## [v8.0.0-alpha.2] (2026-12-28)

### Category Value Dictionary (Gate D), Zero-Drift Literal Archival Label Fixes and Audit-Frame Sync (2026-12-30)
- **Visually Extracted Verbatim Category Dictionary (`datasets/category_value_dictionary.csv`, CI Gate D):** Visually audited rendered 180 DPI scans across all `18` English-only category tables (`304` distinct category values; `404` across all three DOIs), creating `datasets/category_value_dictionary.csv` with 1:1 verbatim BG/FR archival labels, literal EN translations, and source pages; upgraded `datasets/build_codebooks.py` to auto-embed table-specific dictionaries into every per-table codebook under `datasets/codebooks/`, added explicit dictionary cross-references on all `26` dictionary-covered `snake_case`/English category columns in `codebook_master.csv` and `datapackage.json`, and added CI Gate D in `datasets/audit_integrity.py` + `.github/workflows/verify.yml`.
- **Transparent Literal Archival Category Label Fixes (`16` editorial glosses eliminated — zero silent edits):** Replaced `16` English category labels/slugs across `6` tables where visual scan inspection identified invented or anachronistic wording, synced atomically across CSV, SPSS `.sav`, Excel `.xlsx`, `category_value_dictionary.csv`, and `cell_derivation_manifest.csv` (`65` `row_key`s): `civil_society_01` (`Physical education & sports unions` -> `Societies and unions for physical education`; `Proprietors & employers associations` -> `Societies and unions of proprietors`; `State & municipal civil servants unions` -> `Societies and unions of state employees and of employees at elective institutions`), `demography_01` & `demography_02` (`alcoholism` -> `drunkenness` matching printed *Пиянство / Ivrognerie*), `economy_04` (`Debt to State Funds (split Jun 1942)` -> `Debts to funds (split Jun 1942)`; `League of Nations Stabilization Loan 7.5% 1928` [3 tranches] -> `State Stabilization Loan 7.5% 1928`; `State Loan 4.75% 1909 (Russia)` -> `State Loan 4.75% 1909`), `politics_02` (`United_Peoples_Progressive` -> `Peoples_Progressive`; `former_teachers_officials` -> `temp_without_work_former_teachers_officials`), and `state_01` (`autonomous_banks_mines` -> `autonomous_institutions`; `State Coal Mines Pernik` -> `Pernik Mines`; `State-Controlled Funds (...)` expanded to include all 8 printed funds; `Temporary Wartime Pay & Family Supplements (All Ministries)` -> `Temporary percentage salary increase and supplementary family allowance (all ministries)`).
- **Exact Provenance and Audit-Frame Sync:** Synced `METHODOLOGY_EN/BG.md` exact substantive cell counts (`43,192` cells; `36,880` = `85.386%` verbatim printed; `6,312` = `14.614%` manifest-logged), upgraded `sample_blind_audit.py` with the unified hybrid-column cell-level fallback, and refreshed `datasets/audit/README.md` (`N_frame = 24,433`, `80/80` strata; pooled `59,689` across `132/132` tables).

### Blind-Audit Expansion (`n = 370 / DOI`), Exact Sampling Frame Publication and Metadata Purge (2026-12-30)
- **Stratified Blind-Audit Upgrade to `n = 370` (`1,110` pooled; `< 1%` two-sided 95% CI) and Exact Sampling Frame (`2026-12-30`):** Upgraded `datasets/audit/sample_blind_audit.py` to `n = 370` (`[99.01%, 100.00%]` two-sided 95% Clopper–Pearson CI per DOI, `[99.67%, 100.00%]` pooled at 0 errors) and published exact sampling-frame counts (`N_frame = 24,187` eligible printed cells across `80/80` primary tables; `57,291` pooled across `130` tables).
- **Codebook, `datapackage.json` and SPSS `.sav` Crop-Note Purge + Gate A Hardening (`2026-12-30`):** Cleaned `69` remaining internal crop-note strings in `codebook_master.csv` (adding verbatim printed `SG 1942 p. 265` French title for `economy_03`), synced `49` field descriptions in `datasets/datapackage.json` and `43` variable labels across `.sav` files, tightened Gate A in `datasets/audit_integrity.py`, fixed broken `LF` table row and added stripped thousands-separator rule in `METHODOLOGY_EN/BG.md`, and updated `verify_all.py` header version.

### Complete Column-Origin PDF Verification, Cell-Level Manifest, 4-Rule Derivation Charter and 3-Decimal Ratio Standardization (2026-12-29)
- **100% Verbatim Footnote and Column-Origin PDF Audit (`81/81` source tables, `875` printed columns):** Verified all archival footnotes against 250-400 DPI PDF scans (fixing `10` factual errors and adding `9` omitted footnotes), removed 100% of crop-note leaks across all 7 codebook fields, and caught `3` remaining hybrid `curator_derived` columns (`education_02`: `enrolled_total`, `graduated_total`; `demography_07`: `total`; `79/81` tables 100% clean).
- **4-Rule Derivation Charter and Non-Conforming Column Removal:** Dropped `intl_02::life_exp_both_approx` (unweighted `(M+F)/2` proxy) cleanly across CSV, `.sav`, `.xlsx`, Gapminder CSV/XLSX/DDF, `codebook_master.csv`, `datapackage.json`, and docs; reclassified `bulgaria_master_panel::terms_of_trade_export_import` (`D4 -> D2`).
- **Exact Cell-Level Manifest and Uniform 3-Decimal Derived Precision:** Added CI-verified `datasets/cell_derivation_manifest.csv` indexing all `5,752` derived cells (`13.395%` of `42,940` substantive cells; `37,188` = `86.605%` verbatim printed), standardized all derived floating-point ratios to `0.001` precision (`1,814` cells synced across CSV, `.sav`, `.xlsx`, and DDF), normalized all CSVs (incl. `catalog.csv` and `archive_toc_inventory.csv`) to UTF-8 without BOM + LF, unified `README.md` title with `.zenodo.json`/`CITATION.cff`, and added CI Gate C (`13,982` integrity checks, `0` errors).
- **Cross-DOI Metadata, Export and Documentation Standardization:** Refreshed all `82` `datapackage.json` resource `bytes`/`hash`/`rows` entries, stripped the human-labeled `Both Sexes Avg` column from flat Gapminder CSV/XLSX exports (`276` indicators), rewrote `README_BG.md` as an exact 1:1 7-section mirror of `README.md`, folded the 8 digitization standards and 4-rule derivation charter losslessly into `METHODOLOGY_EN/BG.md` Sections `3.4` and `4.3`, standardized EN headings to sentence case (`and` instead of `&`, prose `by`/`по`), updated `CITATION.cff` release date (`2026-12-29`), and added explicit authoritative-core vs. derivative-exports notices (`14,010` integrity checks, `0` errors).

### 100% Verbatim Header Backfill, Derivation Hardening, Source-Hallucination Audit and 1:1 Doc Unification (2026-12-28)
- **100.00% Verbatim Printed Header Coverage (`1,075/1,075` printed variables):** Completed direct visual inspection of all remaining below-crop `SG 1942` pages (`68` columns across `9` tables) plus Master Panel inheritance (`wpi_general_1914`, `rent_2room_12city_lv`), achieving `0` missing or placeholder BG/FR printed headers across all `82` tables.
- **Complete `curator_derived` Reclassification (`+11` source cols + `36` Master Panel cols):** Explicitly reclassified all `8` per-capita columns in `economy_04_consumption_1911_1940.csv` (`D2`), `economy_09::currency_total_dec_1000_lv` (`D1`), `health_01::tb_beds_total` (`D1`), `justice_01::pop_mid_total` (`D4`), and all derived Master Panel variables to `curator_derived` with exact formulas (100% excluded from `sample_blind_audit.py`); documented footnote-sourced `households_03::n_households` (incl. `SG 1931` p. 347 French misprint `180` vs. BG `173`), `economy_04::spirit_hl_local_fact` (`чистъ-рафине`), and `politics_02::share_pct` (Table 3) in `codebook_master.csv` and `ARCHIVAL_FOOTNOTES.md`.
- **Source-Citation and Hallucination Audit (`14,338/14,338` `source_ref` checks):** Verified every volume and page citation physically against all `23` PDFs on disk (`0` out-of-bounds); caught and replaced one erroneous cross-DOI reference (`NSI010001189` → `NSI010001058`) in `METHODOLOGY_EN/BG.md` and `CHANGELOG.md`.
- **1:1 Cross-DOI Documentation Unification:** Unified `README.md`, `README_BG.md`, `datasets/METHODOLOGY_EN.md`, and `datasets/METHODOLOGY_BG.md` across DOIs #1–#3 into an identical 10-section / 22-subsection (`1.1–10.2`) and 5-table architecture ready for curator prose editing; regenerated all `82` standalone codebooks, consolidated `CODEBOOK.md`, and refreshed pure-LF `SHA256SUMS.txt`.

### Verbatim Header Audit, Semantic-Drift Elimination and Standalone Codebooks (2026-12-27)
- **100% Visual Printed-Header Audit (Google Gemini Hydrogen, Dec 2026):** Audited rendered header crops for all **`81` primary source tables** (`1,430` source columns) in DOI1 as part of the pooled `135`-table (`2,768`-column) archive-wide visual check (pre-fix drift in DOI1: **`71/1,430` columns = `4.97%`** across `21/81` tables = `25.9%`; pooled 3-DOI drift: `148/2,768` = `5.35%`).
- **Literal Schema and Translation Fidelity:** Applied **`71` literal `snake_case` column renames** in DOI1 (`142` across all 3 DOIs) and fixed `*_en` label-row semantic drift (`413` rows across `17` tables archive-wide, restoring omitted clauses and stripping unprinted modern/editorial glosses), synced atomically across CSV, SPSS `.sav`, Excel `.xlsx`, `datapackage.json`, Gapminder/OWID/DDF exports, and verification scripts.
- **Verbatim Codebook Architecture and 4-Class Derivation Policy (D1–D4):** Created Single Source of Truth `datasets/codebook_master.csv` (`1,675` variables), `datasets/build_codebooks.py`, and `82` standalone per-table codebooks under `datasets/codebooks/` with verbatim BG/FR printed headers, strictly literal EN labels, zero-semantic-imputation `Official Source Definition` (`—` unless printed in the NSI volume), and complete D1–D4 classification + formulas for all **`68` `curator_derived` variables** (`D1=11, D2=44, D3=7, D4=6`). Eliminated `100%` of auto-generated placeholder stubs.
- **Zero-Leak Blind-Audit Sampler and CI Guards:** Upgraded `datasets/audit/sample_blind_audit.py` to read `datasets/codebook_master.csv` directly (**0.00% derived/structural leaks**, covering **`80/80`** eligible tables) and added permanent Guards #9–#10 in `datasets/audit_integrity.py` enforcing 1:1 CSV–codebook parity, D1–D4 formulas, zero auto-stubs, and AI-disclosure hygiene.
- **Cross-Repository Consistency Sweep (2026-12-27):** Eliminated every remaining pre-rename column reference across `CODEBOOK.md` Section 5 (now auto-generated by `build_codebooks.py`), `datasets/exports/spss/run_sociological_analyses.sps`, `datasets/exports/excel/README_EXCEL_R_PYTHON.md`, `datasets/METHODOLOGY_EN.md`, `datasets/audit/README.md`, `datasets/codebook_master.csv` derivation formulas, `economy_01_wages_1895_1941.csv/.sav/.xlsx` `source_note`, and `6` regional/international Gapminder DDF indicators; fixed `economy_06b_foreign_trade_partners_1937_1941.csv` in `CROSS_DOI_GUIDE.md` and synchronized `n = 150 / DOI (450 pooled)` and `v8.0.0-alpha.2` across all docs. Restored Stages 11–13 (`v5.0–v7.1.0`), `audit_02–07` (`55/55` blocks), `v7.2.0`, and `v8.0.0` (`2026-12-14`) into this file from `datasets/METHODOLOGY_BG.md`.

### Pre-Audit Hardening, Sampler Calibration, SPSS/DDF and Bilingual Docs (2026-12-27)
- **Initial curator blind visual audit (`73 / 73` verified in DOI #1):** Curator manual review of the first 73 cells from the initial `n = 300` sample confirmed **`73 / 73` (`100.00%`) verbatim numeric accuracy (`0` transcription errors)** while surfacing four methodological/tooling refinements resolved immediately across all three companion DOIs:
  1. **Zero-leak blind-audit sampler (`datasets/audit/sample_blind_audit.py`):** Hardened column exclusions to strictly sample **Type 1 (`printed_primary`)** cells (with Type 2 fallback *only* for rate-only tables), excluding all Type 3 curator-derived (`*_calc`, `trade_balance`, `surplus_deficit`, `enp`) and Type 4 structural/dimension keys (`period_midyear`, `children_up_to_14`, `hh_size`, `year_end`, `lower_leva`, `upper_leva`, brackets, flags, codes) as well as prefix-named printed rates (`pct_*`, `rate_*`, `avg_*`, `mean_*`, `*_per100*`, `*_per1000*`, `*_pc`). Fixed all-row numeric detection (replacing 25-row preview scan) and added `stratum_N` and `stratum_n` columns for exact Horvitz–Thompson design weighting alongside Clopper–Pearson 95% CIs.
  2. **Sample-size calibration (`n = 150 / DOI`, `450` pooled across 3-DOI archive):** Bankier (1988) $\sqrt{N_h}$ disproportionate stratified probability allocation (`seed = 2026`) covering `100%` of eligible primary tables (`80/80` DOI #1, `22,904` eligible cells; `26/26` DOI #2, `22,259` cells; `26/26` DOI #3, `15,685` cells; `60,848` pooled), yielding exact conservative 95% Clopper–Pearson CIs of `[97.57%, 100.00%]` per DOI and `[99.18%, 100.00%]` pooled at `0` errors.
  3. **Zero implicit derivations and unified temporal indexing:** Adopted the explicit 4-type provenance taxonomy (`printed_primary`, `printed_agg_rate`, `curator_derived`, `structural_key`). Recomputed `period_midyear` in `oblasti_01` (`14/22` rows), `okruzi_02` (`43/43`), and `intl_02` (`41/66`) from inconsistent floor/ceiling integers to exact arithmetic midpoint floats `(start_year + end_year) / 2` (matching DOI #3 `demography_02`); synced `.sav`, `.xlsx`, `datapackage.json` (`integer` → `number`), and `CODEBOOK.md`. Locked explicit domain-standard split-year rules (zero silent bridging).
  4. **Label and vocabulary fidelity:** Aligned `demography_03_suicides_religion_nationality_1941.csv` `residence` (`other_towns` → `other_cities`, matching sister table `demography_01`); restored verbatim `role_bg` (`Учители (частни)` → `Учители`) in `labor_02_private_employees_1936.csv` and documented exact verbatim BG/FR source headings for `labor_02` (`SG 1942 pp. 86–91`, Section D), `households_02` (`SG 1942 p. 33`, `services_health`), and `oblasti_04` (`SG 1942 pp. 667–668`) in `CODEBOOK.md`.
  5. **Documentation separation and language architecture:** Moved this chronological Changelog and Researcher Diary out of `datasets/METHODOLOGY_BG.md` into standalone English `CHANGELOG.md`; renamed `datasets/METHODOLOGY_BG.md` → ASCII `datasets/METHODOLOGY_BG.md` alongside `datasets/METHODOLOGY_EN.md` and added root `README_BG.md` for Bulgarian discoverability/SEO; extracted `datasets/ARCHIVAL_FOOTNOTES.md` out of `METHODOLOGY_EN.md`; translated `datasets/DATA_COVERAGE_MATRIX.md` to English; standardized `nsi_id` note in `archive_toc_inventory.csv/.json` to English; added explicit 4-type `Origin` provenance tags across all `1,675` variable rows in `CODEBOOK.md` and permanent `Origin` + ASCII-code checks in `audit_integrity.py`; added Cross-DOI Temporal Indexing and Join Rules to `CROSS_DOI_GUIDE.md`; updated `datasets/audit/README.md` (`n = 150 / DOI`, `450` pooled).
  6. **SPSS and Gapminder best-practices fixes:** Restored/widened UTF-8 string widths across all `82` `.sav` files (`0` truncation anywhere, verified 1:1 against CSVs), fixed `area_type_code` (`nominal` + Value Labels) in `01_vital_stats_urban_rural_1913_1941.sav` and added Value Labels to `children_code` and `hh_size_code`; converted all `13` mismatched `--by--country--year.csv` DDF files in `ddf_bulgaria_national/` to `--by--geo--time.csv` (`geo,time`, syncing DDF `datapackage.json`), and removed the dead 1-point `Registered radio subscribers (end of 1941)` indicator from the animated Gapminder series.
- **Verification:** `verify_all.py` (`3,400` checks, `0` errors) · `audit_integrity.py` (`0` errors incl. 100% `Origin` coverage and ASCII-code guard) · `82/82` `.sav` exact CSV parity · LF `SHA256SUMS.txt` refreshed.

---

## [v8.0.0-alpha] (2026-12-21) – 2026-12-22
- Published alpha pre-release (`10.5281/zenodo.25500134`, Concept DOI `10.5281/zenodo.24783494`) and wired all three companion DOIs into the `bulgaria-statistics` Zenodo Community (`https://zenodo.org/communities/bulgaria-statistics`).
- Completed complete visual preface, methodological appendix (`SG 1942 pp. 833–867`), and table/cell-level footnote audit across all `23/23` Yearbooks and `81/81` source CSVs (`150` unique cited printed pages), reconciled the `education_01b` seam (`SG 1931` vs `SG 1935`), enforced the 1941 territorial-denominator guard, enforced LF line endings via `.gitattributes`, aligned APA 7th citations and ORCID/ROR metadata, and passed `3,400` deterministic + `4,643` integrity checks (`0` errors).

---

## [v8.0.0-pre] (2026-12-14)
*(Expansion to 82 Tables, Audit License Hygiene, `1912_Г04` Visual TOC Audit and Cross-DOI Reconciliation)*
- **Thematic expansion (`+18` new primary CSVs → `82` total CSVs):**
  - Layer 01 (`+6` tables; Master Panel expanded to `62 × 245` variables): exchange rates and money supply (`1911–1941`), wholesale prices and rents (`1914–1941`), coal and electricity (`1896–1941`), industrial wages by sex and age (`1937–1941`), state pensions and social insurance (`1926–1941`), compulsory labor service (`1926–1939`).
  - Layer 02 (`+9` tables): `156` named trade-union, professional and cultural associations prior to the post-May 1934 ban (`1932–1933`), suicides by religion and nationality (`1941`), newlywed literacy (`1906–1941`), debtor relief by profession (`1934`), foreign capital in joint-stock companies (`1937–1941`), public debt schedule (`1911–1942`), 1937 civil servants pension census (`N = 138,126`), ministry civil-service staffing (`1941–1942`), and army/gendarmerie (`1930`).
  - Layer 03 (`+1` table): **`102` Bulgarian cities across 6 censuses (`1887–1934`)** + Southern Dobruja (`1941`).
  - Layer 04 (`+2` tables): international foreign trade (`43` countries, `1934–1940`) and public debt (`39` countries, `1938–1940`).
- **Licensing hygiene (`datasets/audit/`):** Removed offline HTML files containing embedded NSI page scans (`audit_01..07.html`) from the repository so zero third-party images are redistributed under `CC BY 4.0`, replacing them with a pure-text audit protocol (`datasets/audit/README.md`) linking directly to `statlib.nsi.bg`.
- **Visual TOC audit of `1912_Г04` (`SG_1912_1915.pdf`):** Visually inspected rendered pages (pp. 7–13) of the sole volume without an OCR text layer, confirming standard Yearbook structure with no missed unique tables.
- **Exports, verification and cross-DOI reconciliation:** All `82` SPSS `.sav` files equipped with DDI labels and `scale`/`nominal` levels; Gapminder DDF reached `279` indicators; `verify_all.py` reached `3,400` checks (`0` errors, `13` documented original print quirks). Cross-DOI verification against DOI #2 (`1880–1944`) confirmed exact 1934 population agreement (`6,077,939 ± 0`), independently proved the `-50` original print typo in 1934 households (`1942_Г34 p. 33`), and documented the preliminary (`1931_Г23`: `734,191` farms) vs. final (`NSI010001058`: `750,613` farms) 1926 agricultural census totals.

---

## [v7.2.0] (2026-12-09)
*(Explicit Provenance, Selection and Exclusion Registry)*
- Added full corpus selection/exclusion registry (`datasets/PROVENANCE_AND_EXCLUSIONS.md`) covering all 17 CESSDA domains and `11,461` entries in `archive_toc_inventory.csv`, explicitly documenting omitted technical/departmental sections and missing scan pages in original NSI PDFs.
- Added machine-readable `datasets/master_panel_provenance.csv` (`218` rows; 1:1 per Master Panel variable: source CSV, volume and pages, formula for derived variables, scope, exact missing years, and reason for every gap).
- Expanded `datasets/verify_all.py` (`2,508 / 2,508` checks, `0` errors) to enforce 1:1 parity between `master_panel_provenance.csv` and `bulgaria_master_panel_1881_1942.csv`; updated `datapackage.json`, `CITATION.cff`, `SHA256SUMS.txt`, and GitHub Actions CI.

---

## [v7.0.0 – v7.1.0] (2026-12-02)

### Curator Manual Visual Audits (`audit_02` through `audit_07`; `55 / 55` Total Blocks Verified)
- **`audit_02_socioecon_crime.html` (Part 2, `8 / 8` blocks OK):** Verified `M2-A1..A3`, `M2-B1..B2`, `M2-C1..C2`, `M2-D1` (`100%` match); on `M2-B1`/`M2-B2` (`1942_Г34 p. 264`), the curator read all 11 spring-wheat yields (`1925/26–1935/36`: `666, 878, 794, 549, 681, 807, 854, 859, 488, 789, 850`) directly from the scan, matching `wheat_spring_kgha` `11 / 11` to the digit.
- **`audit_03_crosstabs.html` (Part 3, `4 / 4` blocks OK):** Verified `M3-A1`, `M3-B1`, `M3-C1`, `M3-D1` (`100%` match).
- **`audit_04_culture_labor_intl.html` (Block 04, `9 / 9` blocks OK):** Verified household budgets, strikes, migration, Sofia University, culture, and international review (`100%` match).
- **`audit_05_national_extended.html` (Block 05, `9 / 9` blocks OK):** Verified censuses, public health, state budget, foreign trade, modernization, and surveys (`100%` match).
- **`audit_06_regional_regions.html` (Block 06, `5 / 5` blocks OK):** Verified 16 Okruzi (`1909–1928`), 7/8 Oblasti (`1909–1941`), and geographic crosswalk (`100%` match).
- **`audit_07_v7_enrichment.html` (Block 07, `v7.0–v7.1.0`, `9 / 9` blocks OK):** Verified oblast population denominators, 1937–1941 tax panel, divorces/pharmacies, 16-okrug socioeconomic profile, international modernization, 1911–1931 historical education, and 1910–1926 literacy by nationality (`100%` match).
- **Cumulative early targeted curator review:** `55 / 55` critical archival blocks (`100%`) verified across `audit_01`–`audit_07`.

### Stage 13; Multi-Layer Enrichment, Historical Education and Literacy by Nationality (`v7.0.0` and `v7.1.0`)
- **Layer 03 Oblasti (`1926–1941`, `+2` tables):** Added `oblasti_03_population_taxes_divorces_1926_1941.csv` (`8 × 47`, combining `1936_Г28 pp. 18–19` census denominators `6,090,215` / `5,478,741` with `1942_Г34` divorces, health/pharmacies, taxes, elections, crime, chitalishta, cinemas; 8 per-capita indicators strictly for the 7 pre-1941 oblasti, leaving `OBL_RUSE` `NA` to protect denominator integrity) and `oblasti_04_taxes_panel_1937_1941.csv` (`41 × 19`, continuous 5-year turnover and patente tax panel incl. Sofia City). Fixed 3 transcription slips at 360 DPI (`1942_Г34 p. 667` Stara Zagora 1938 and Sofia City 1938 `67,253→67,263`; `p. 668` Stara Zagora 1940 artisans `12,500→12,900`).
- **Layer 03 16 Okruzi (`1926–1930`, `+1` table):** Added `okruzi_03_socioeconomic_profile_1926_1930.csv` (`16 × 45`, `1931_Г23` pp. 70, 125, 238, 440–441, 497, 499, 576–577: Orthodox urban share, 1926 farms `734,191` / `44,699,870.2` dca [fixed Petrich `1,050,258.5→1,060,258.5`], 1930 encouraged factories `1,264`, okrug budgets, chitalishta members, and crime).
- **Layer 04 International (`1941_Г33`, `+2` tables):** Added `intl_03_active_pop_sectors_1910_1934.csv` (`31` countries, p. 829) and `intl_04_radios_motor_vehicles_1936_1938.csv` (`45` countries, pp. 850, 853).
- **Layer 01 Master Panel (`62 × 218`):** Added 19 denominator-safe indicators (real trade in CHF per capita, military-to-education budget ratio, health/rail/communications per capita strictly masked to `NA` in 1941 where WWII territories enter numerators).
- **`v7.1.0` addition:** Added `education_01b_schools_historical_1911_1931.csv` (`1931_Г23 p. 457` + `1935_Г27 p. 416`), `census_01b_literacy_by_nationality_1910_1926.csv` (`1936_Г28 p. 30`, 11 nationalities × sex × urban/rural), and English `datasets/METHODOLOGY_EN.md`; documented the `*_calc` vs `*_printed` rule (`wage_ordinary_worker_idx1929` `1933`: printed typo `96.3` vs exact `66.3`, using `*_calc` in Master Panel/SPSS/Gapminder so real wages stay uncorrupted). Reached `64` CSVs, `43` `.sav` files, `6` Gapminder DDF packages, and `2,287 / 2,287` checks (`0` errors).

---

## [v6.0.0] (2026-12-02)
*(Stage 12; Regional Layer: 16 Okruzi `1909–1928`, 7/8 Oblasti `1909–1941` and IPUMS Geographic Crosswalk)*
- Built `datasets/03_regions/` (`7` CSVs) governed by mandatory `admin_system` tags and zero artificial boundary interpolation: `okruzi_01_population_density_1920_1926.csv` (`1931_Г23 pp. 22–23`), `okruzi_02_vital_stats_1909_1928.csv` (`1931_Г23 pp. 60, 73, 91`, documenting Sofia Okrug `1909–1912` print quirk `26.9‰` vs `20.9‰`), `oblasti_01_vital_stats_harmonized_1909_1941.csv` (`1942_Г34 pp. 97, 114, 125`), `oblasti_02_health_elections_crime_1939_1941.csv` (`1942_Г34 pp. 24, 150, 777, 799`), and `region_crosswalk_okruzi_to_oblasti.csv` (`19` rows bridging 16 pre-1934 Okruzi to 7/8 Oblasti + 3 WWII administrative oblasti, flagging `OKR_PETRICH` as `split_okrug`).
- Reached `57` primary CSVs, `36` `.sav` files, `5` Gapminder packs, and `1,931 / 1,931` checks in `verify_all.py` (`0` errors).

---

## [v5.0.0] (2026-12-02)
*(Stage 11; Full National Expansion: Censuses, Inequality, Health, Infrastructure, Trade and Finance)*
- Visually extracted `+17` primary CSVs from the 11,461-entry French TOC index (excluding purely technical meteorology/epizootic/timetable tables):
  - **Layer 02 (`8` tables):** `census_01_literacy_1910_1934.csv`, `census_02_ethnicity_religion_1887_1926.csv` (restored from `1931_Г23 pp. 32, 34` since national ethnic/religious census tables disappear from Yearbooks after 1938), `census_03_age_urbanization_1880_1934.csv`, `economy_01_land_inequality_farms_1934.csv` (`N = 884,869` farms, `43,684,291.5` dca, land Gini `0.4587`), `labor_01_artisans_census_1936.csv`, `labor_02_private_employees_1936.csv`, `housing_01_buildings_1910_1934.csv`, `culture_01_radio_subscribers_class_1941.csv`.
  - **Layer 01 (`9` tables; Master Panel expanded to `62 × 199`):** `health_01_public_health_1936_1941.csv`, `infra_01_transport_comms_1888_1941.csv`, `economy_06_foreign_trade_1891_1941.csv` (both nominal leva and Swiss francs `*_1000_chf`), `economy_06b_foreign_trade_partners_1937_1941.csv` (Germany reaching `71.5%` of imports and `70.5%` of exports in 1941), `economy_05_state_budget_1914_1941.csv` (War Ministry `47.5%` vs Education `8.6%` in 1941), `economy_07_cooperatives_1938_1941.csv`, `economy_08_bankruptcies_protests_1927_1941.csv`, `labor_02_work_accidents_1937_1941.csv`, `justice_02_prisons_1941.csv`.
- **Corrected 4 transcription slips at 350–360 DPI:** `census_01` 1910 rural literate men (`743,815→743,845`), `census_02` 1920 urban Romanians (`2,035→2,036`), `economy_01` 10–20 dca rural farms (`101,133→104,133`), `economy_06` 1936 exports (`3,910,392→3,910,382`).
- **Documented 2 original print quirks:** `1942_Г34 p. 150` (`1939` feldshers sum `1,180` vs printed `1,190`), `1942_Г34 p. 513` (`1910` trade total `306,409` vs printed `305,409`).

---

## [v4.0.0] (2026-12-02)
*(Stage 10; French `Table des matières`, Completion of 14/14 Domains and 4-Layer Architecture)*
- Rebuilt `archive_toc_inventory` from the cleaner French `Table des matières` (**11,461 entries**, reducing `"Other"` classification from `34.1%` to `2.6%`).
- Completed remaining 7 archival themes (1927–28 household budgets, 1922–36 strikes, 1931–41 migration, 1931–42 Sofia University, press, books, chitalishta/theaters/cinemas, and League of Nations comparative tables from `1941_Г33` pp. 830–835 after confirming pages 833–894 are missing in the NSI scan of `1942_Г34`).
- Corrected 5 transcription details at 350–360 DPI and documented 5 authentic print quirks (`1931_Г23` p. 346 budgets; `1942_Г34` pp. 767, 769, 770; `1941_Г33` pp. 830–835).
- Reorganized all datasets into the unified four-layer architecture (`01_national_time_series`, `02_censuses_and_surveys`, `03_regions`, `04_international`) with a zero-dependency `verify_all.py`.

---

## [v3.0.0 – v3.1.0] (2026-12-02)
*(Stages 7–9; Wave 3: 1934–1941 Cross-Tabulations, TOC Index, Parliamentary Elites `1899–1940` and Divorces `1926–1941`)*
- Visually extracted 1934 household cross-tabulations (`N = 1,284,993`, documented print quirk `336` vs. `386`), XXV National Assembly elites, 1941 convicted persons (`N = 24,423`), 1941 suicides (`N = 881`), 14 National Assemblies (`X–XXIII ONS`, `1931_Г23` pp. 452–454), harmonized 42-year parliamentary panel (`X–XXV ONS`), and Orthodox divorces `1926–1941` (`1942_Г34` p. 106).
- Built initial `archive_toc_inventory.csv/.json` across the 22 OCR volumes.

---

## [v2.0.0] (2026-12-02)
*(Stages 5–6; Wave 2: Economy, Consumption, Elections, Education, Crime and FAIR/Frictionless)*
- Visually extracted 9 pages from Vol. XXXIV (`wages`, `cost_of_living`, `crop_yields`, `consumption`, `elections`, `education`, `crime_stats`); corrected 4 initial slips at 350 DPI and documented 3 authentic print quirks (`1933` wage index `96.3` vs. `66.3`; `1937` Miscellaneous index `85.8` vs. `80.6`; `1928` crime `20,271` vs. `20,221`).
- Standardized official NSI Digital Library URLs (`statlib.nsi.bg/bg` and `nsi.bg`), generated initial `datapackage.json` and `SHA256SUMS.txt`.

---

## [v1.0.0] (2026-12-01)

### Stages 3–4; Nullable Integer Cleanup and Initial Curator Spot-Check (`audit_01`, `11 / 11` Blocks)
- Removed trailing `.0` formatting from nullable integer columns (`Int64`).
- Curator visually verified `11 / 11` critical archival blocks (`A1–A4`, `B1–B3`, `C1–C2`, `D1–D2`), confirming the `1941–1942` demographic territorial scope (`110,842.0 km²`, including Southern Dobruja and excluding territories temporarily administered during WWII).

### Stage 2; First Extraction Wave: Demography, Infant Mortality and Suicides (`1881–1942`)
- Visually transcribed from 200–350 DPI renders of 6 pages in Vol. XXXIV (`1942_Г34`):
  1. `01_population_1881_1942.csv` (62 rows, p. 21 / PDF p. 43)
  2. `02_vital_stats_national_1890_1941.csv` (45 rows, pp. 92–93 / PDF pp. 114–115)
  3. `03_vital_stats_urban_rural_1913_1941.csv` (58 rows, p. 94 / PDF p. 116)
  4. `04_infant_mortality_1912_1941.csv` (60 rows, p. 128 / PDF p. 150)
  5. `05_suicides_1900_1941.csv` (36 rows, p. 817 / PDF p. 839)
  6. Initial `00_master_panel_1881_1942.csv` (`62 rows × 69 variables`)
- **Detected and corrected 3 initial transcription slips via 350 DPI zoom verification:** Table 5 `1940` `suic_att_rate_male_per1M` (`191` → `194`); Table 2 `1921` `live_births_total` (`195,942` → `196,942`); Table 3 `1919` urban `live_births` (`24,025` → `24,026`).
- **Documented 4 authentic print quirks in the original 1942 printing:** Table 1 `1885` p. 21 (`pop_mid_male` `1,529,800` and `pop_mid_female` `1,588,300` transposed in print); Table 2 `1939` p. 93 (`stillbirth_rate_female_per1000` printed `11.8` vs. `11.6`); Table 3 `1921` p. 94 (`urban + rural = 4,897,300` vs. national `4,897,000`, `+300` rounding); Table 5 `1912` p. 817 (total rate per 1,000,000 left blank in print; computed `46`).
- **Verification result:** `1,934` arithmetic and cross-table checks; `0` errors.

### Stage 1; Cataloging the 23-Volume Corpus (`1909–1942`)
- Audited all 22 existing archival folders plus the newly added `God1925.pdf` volume.
- Standardized all 23 local volume directories chronologically (`YYYY_ГXX_Статистически_годишник`), integrated Vol. XVII (`1925`) with generated bibliographic metadata matching the title page and Table of Contents.
- Built unified volume catalogs `catalog.csv` (UTF-8) and `catalog.json` covering all 23 volumes (`15,582` PDF pages, `2,251.47 MB`).
- Confirmed that Vol. IV (`1912_Г04`, `SG_1912_1915.pdf`) is the only volume without an embedded OCR text layer; located 62 pages of multi-decade retrospective time series (`1881–1942`) in Vol. XXXIV (`1942_Г34`).
