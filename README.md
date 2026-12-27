# Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942): Regional, National and International Datasets

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24783494.svg)](https://doi.org/10.5281/zenodo.24783494)
[![Verify Datasets](https://github.com/valovski/bulgaria-statistics-1880-1942/actions/workflows/verify.yml/badge.svg)](https://github.com/valovski/bulgaria-statistics-1880-1942/actions/workflows/verify.yml)
[![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)

> **[Българска версия / Bulgarian Overview (`README_BG.md`)](README_BG.md)** · **[Пълна методология на български (`METHODOLOGY_BG.md`)](datasets/METHODOLOGY_BG.md)**

> **ALPHA PRE-RELEASE NOTICE (`v8.0.0-alpha.2` — AI-ASSISTED / UNAUDITED):** All 82 primary CSVs were extracted via an AI-assisted multimodal vision workflow (primary visual transcription & engineering: Google Gemini Neon, High thinking level — initially designated Gemini 4 Neon, Dec 2026; 135-table visual printed-header & semantic-drift audit: Google Gemini Hydrogen, Dec 2026; full AI transparency matrix in `datasets/METHODOLOGY_EN.md`) (`0%` raw OCR for numeric cells) and passed `3,400` deterministic arithmetic/structural checks (`verify_all.py`) and `6,300+` integrity checks (`audit_integrity.py`) with `0` errors, alongside an exhaustive front/back preface and table/cell-level footnote audit across all 23 Yearbooks (`81/81` source CSVs). However, **prose documentation is AI-drafted and the curator's independent stratified blind visual audit (`seed = 2026`, `n = 150` / DOI (`450` pooled), Clopper–Pearson 95% CI) and manual line-by-line review/rewrite have NOT yet been completed.** Published transparently as a versioned Alpha pre-release (`v8.0.0-alpha.2`) to supersede earlier versions lacking full archival methodology/footnote notes, ahead of the manually audited `v8.0.0` release.

This repository contains structured statistical datasets digitized from the 23-volume corpus of the *Statistical Yearbooks of the Kingdom of Bulgaria* (*Статистически годишник на Българското царство / Annuaire statistique du Royaume de Bulgarie*, Vols. I–XXXIV, 1909–1942; 15,582 pages), originally published by the General Directorate of Statistics in Sofia and preserved by the National Statistical Institute of Bulgaria (NSI).

Archived releases are deposited on Zenodo under Concept DOI https://doi.org/10.5281/zenodo.24783494 (always resolves to the latest version). Original NSI archival PDFs and scanned page images are **not** redistributed here; bibliographic metadata and official NSI source URLs for all 23 volumes are recorded in [`catalog.csv`](catalog.csv) ([NSI Digital Library](https://statlib.nsi.bg/bg) and [Vol. XVII, 1925](https://www.nsi.bg/publications/statisticheski-godishnik-1925-godina-2192)). Companion censuses & thematic publications archive: [`valovski/bulgaria-statistics-censuses-surveys-1880-1944`](https://github.com/valovski/bulgaria-statistics-censuses-surveys-1880-1944), Concept DOI [`10.5281/zenodo.25501203`](https://doi.org/10.5281/zenodo.25501203).

## Structure

All **82 primary CSV tables** (`UTF-8` with BOM) are organized by unit of analysis into four directories inside `datasets/`:

- [`datasets/01_national_time_series/`](datasets/01_national_time_series/) — **36 CSVs:** a 62-year × 245-variable National Master Panel (`1881–1942`) and 35 source tables (population across six territorial regimes, vital statistics, infant mortality, suicides, Orthodox divorces, migration, public health, transport and communications, wages, industrial wages by sex/age, cost of living, wholesale prices & rents, exchange rates & money supply, coal & electricity, crop yields, consumption, state budgets, pensions & social insurance, compulsory labor service, foreign trade in leva and Swiss francs, trade partners, cooperatives, bankruptcies, labor strikes, work accidents, education `1912` & `1921–1942`, Sofia University, press, books, theaters, elections, crime, and prisons).
- [`datasets/02_censuses_and_surveys/`](datasets/02_censuses_and_surveys/) — **29 CSVs:** historical censuses (`1880–1934`), literacy by sex and residence (`1910–1934`) and by 11 nationalities (`1910–1926`), ethnicity and religion (`1887–1926`), newlywed literacy (`1906–1941`), 1934 farm-size distribution (`N = 884,869`), 1934 debt relief by profession, foreign capital in joint-stock companies (`1937–1941`), public debt schedule (`1911–1942`), household stratification (`1934`), household budgets (`1927–1928`), artisans and private-sector employees (`1936`), 1937 Civil Servants Pension Census (`N = 138,126`), ministry civil service (`1941–1942`), pre-1934 civil society associations (`156` unions/societies, `1932–1933`), 1930 Army & Gendarmerie staffing, buildings (`1910–1934`), radio subscribers by social class (`1941`), parliamentary elites (`1899–1940`), convicted persons (`1941`), and suicides by cause/marital status/religion (`1941`).
- [`datasets/03_regions/`](datasets/03_regions/) — **11 CSVs:** 102 Bulgarian cities across 6 censuses (`1887–1934`), pre-1934 Okruzi (`16` regions, `1909–1930`), post-1934 Oblasti (`7/8` regions, `1909–1941`, including 1934/1926 population, a 1937–1941 annual tax panel, and per-capita profiles), and an administrative crosswalk (`region_crosswalk_okruzi_to_oblasti.csv`).
- [`datasets/04_international/`](datasets/04_international/) — **6 CSVs** (`secondary_compiled`): League of Nations comparative tables reproduced in the 1941 Yearbook (vital statistics for 41 countries, life expectancy for 29 countries, active population by economic sector for 31 countries, radios and motor vehicles per 1,000 for 45 countries, foreign trade for 43 countries, and public debt for 39 countries).

Ready-to-use exports are in [`datasets/exports/`](datasets/exports/):
- **SPSS:** 82 `.sav` files (native DDI variable labels & `scale`/`nominal` measurement levels) and `.sps` syntax ([`README_SPSS.md`](datasets/exports/spss/README_SPSS.md)).
- **Gapminder:** 8 native DDF folders (`279` indicators with descriptions) and flat `.xlsx`/`.csv` files ([`README_GAPMINDER.md`](datasets/exports/gapminder/README_GAPMINDER.md)).
- **Excel, R and Python:** 4 multi-sheet `.xlsx` workbooks covering all 82 tables plus starter loaders `load_datasets.R` and `load_datasets.py` ([`README_EXCEL_R_PYTHON.md`](datasets/exports/excel/README_EXCEL_R_PYTHON.md)).

## Documentation

- [`datasets/PROVENANCE_AND_EXCLUSIONS.md`](datasets/PROVENANCE_AND_EXCLUSIONS.md) and [`datasets/master_panel_provenance.csv`](datasets/master_panel_provenance.csv) — explicit selection/exclusion registry across all 23 volumes (`11,461` indexed TOC entries + visual TOC audit of `1912_Г04`), exact source pages for all 82 CSVs, and variable-level source/formula/gap map for all 245 Master Panel columns.
- [`datasets/CODEBOOK.md`](datasets/CODEBOOK.md) (compiled via [`datasets/build_codebooks.py`](datasets/build_codebooks.py) from [`datasets/codebook_master.csv`](datasets/codebook_master.csv) alongside standalone per-table codebooks in `datasets/codebooks/`) — variable dictionary for all 245 Master Panel columns, schemas for all 82 CSVs, missing-value & zero rules, flag definitions, and documented original print discrepancies.
- [`datasets/METHODOLOGY_EN.md`](datasets/METHODOLOGY_EN.md) — digitization workflow, verification protocol, cross-DOI reconciliation, and methodological notes (English).
- [`datasets/METHODOLOGY_BG.md`](datasets/METHODOLOGY_BG.md) — full-length Bulgarian methodology companion ([`README_BG.md`](README_BG.md) for Bulgarian overview).
- [`CHANGELOG.md`](CHANGELOG.md) — chronological changelog and researcher diary (English).
- [`datasets/ARCHIVAL_FOOTNOTES.md`](datasets/ARCHIVAL_FOOTNOTES.md) — verbatim archival footnotes, definition breaks, and printed errata.
- [`datasets/DATA_COVERAGE_MATRIX.md`](datasets/DATA_COVERAGE_MATRIX.md) — table-by-table coverage map with source volumes, printed pages, and gaps (English).
- [`datasets/datapackage.json`](datasets/datapackage.json) and [`datasets/SHA256SUMS.txt`](datasets/SHA256SUMS.txt) — Frictionless Data Package metadata and SHA-256 checksums.

## Verification and Notes

No numerical values were extracted using raw OCR. All 82 tables were visually transcribed from 240–400 DPI page renders using an AI-assisted multimodal vision workflow (primary visual transcription & engineering: Google Gemini Neon, High thinking level — initially designated Gemini 4 Neon, Dec 2026; 135-table visual printed-header & semantic-drift audit: Google Gemini Hydrogen, Dec 2026; full AI transparency matrix in `datasets/METHODOLOGY_EN.md`) (December 2026), validated with [`datasets/verify_all.py`](datasets/verify_all.py) (**`3,400` arithmetic, structural, and provenance checks, `0` errors**), and documented in the pure-text provenance & audit protocol in [`datasets/audit/README.md`](datasets/audit/README.md) (no third-party NSI scan images are redistributed under CC BY 4.0). Thirteen confirmed typographical/arithmetic errors in the original 1931–1942 printings are preserved verbatim as printed and documented in `CODEBOOK.md`.

To run the verifier locally (Python 3 standard library only):

```bash
python datasets/verify_all.py
```

Three practical notes before analysis:
1. **Territorial scopes in `1942_Г34`:** Demographic tables cover `110,842 km²` (`flag_includes_wwii_territories = 0`), while 1941–1942 cultural, postal/telephone, school, and prison tables include territories administered during WWII (`flag_includes_wwii_territories = 1`). Derived per-capita ratios in the national panel are left empty (`NA`) where scopes diverge.
2. **Missingness vs. true zeros:** Original printed `—` (em-dash) is encoded as `0`; printed `.`/`...`/blank cells are encoded as `""` (CSV), true blank `None` (Excel), `SYSMIS` keeping the row intact (SPSS), and `NA`/`NaN` (R/Python).
3. **SPSS weighting & slice filtering:** Frequency crosstabs (`02_` prefix) require `WEIGHT BY count.` (and slice filtering on multi-slice files such as `02_census_literacy_1910_1934.sav`, where `age_scope = 'all_ages'` prevents double-counting 1934); Layer 01, 03, and 04 files should not be weighted.

## Citation and License

Curated datasets, schemas, code, and documentation are licensed under [CC BY 4.0](LICENSE). Primary official statistics (`1909–1942`) published by the General Directorate of Statistics of the Kingdom of Bulgaria are official public-domain publications (Bulgarian Copyright Act Art. 4; `https://statlib.nsi.bg/bg`). Machine-readable citation metadata is provided in [`CITATION.cff`](CITATION.cff).

> Valovski, V. (2026). *Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942)* (8.0.0-alpha.2) [Data set]. Zenodo. https://doi.org/10.5281/zenodo.24783494  
> **Zenodo Community (all 3 collections):** https://zenodo.org/communities/bulgaria-statistics

---

### Резюме на български

> **Алфа предварително издание (`v8.0.0-alpha.2` — с AI помощ / неодитирано ръчно):** Числовите таблици са извлечени визуално с помощта на AI (`0%` суров OCR за числа), преминали са `3 400` детерминистични и `6 300+` проверки за цялост (`0` грешки) и пълен одит на предговорите, приложението „Методологични бележки“ и бележките под линия по всички `81/81` изходни CSV таблици. Текстовата документация е чернова с AI помощ, а независимият стратифициран сляп визуален одит от автора (`n = 150` / DOI (`450` pooled), `seed = 2026`) и ръчната редакция предстоят преди финалната версия `v8.0.0`.

Колекцията съдържа структурирани данни от 23-томната поредица „Статистически годишник на Българското царство“ (`1909–1942 г.`, `15 582 стр.`, Дигитална библиотека на НСИ). Включва **82 основни `.csv` таблици** в четири слоя (национални времеви редове `1881–1942 г.` и главен панел с `245` променливи, преброявания и изследвания, регионални и градски данни за `102` града, `16` окръга и `7/8` области, и международни таблици), регистър на извлеченото, пропуснатото и произхода на всяка променлива ([`datasets/PROVENANCE_AND_EXCLUSIONS.md`](datasets/PROVENANCE_AND_EXCLUSIONS.md) и [`datasets/master_panel_provenance.csv`](datasets/master_panel_provenance.csv)), готови експорти за SPSS (`82` `.sav` файла), Gapminder (`8` DDF/Excel пакета, `279` индикатора), Excel (`4` книги), R и Python, както и методологична документация ([`README_BG.md`](README_BG.md), [`datasets/METHODOLOGY_BG.md`](datasets/METHODOLOGY_BG.md) и [`datasets/METHODOLOGY_EN.md`](datasets/METHODOLOGY_EN.md)). Числовите стойности не са извличани чрез OCR; всички таблици преминават през **`3 400` автоматични проверки (`0` грешки)**, а одитната процедура без преразпространение на чужди сканове е описана в [`datasets/audit/README.md`](datasets/audit/README.md).

---

### Cross-DOI Companion Guide (`1880–1991`)
See [`CROSS_DOI_GUIDE.md`](CROSS_DOI_GUIDE.md) for the domain-by-domain table mapping across all three companion repositories (`DOI #1` Yearbooks `1880–1942`, `DOI #2` Censuses & Surveys `1880–1944`, and `DOI #3` PRB `1943–1991`) and key regime/currency/boundary bridging rules.
