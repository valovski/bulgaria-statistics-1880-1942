# Statistical yearbooks of the Kingdom of Bulgaria (1880–1942): Regional, national and international datasets

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24783494.svg)](https://doi.org/10.5281/zenodo.24783494)
[![Verify Datasets](https://github.com/valovski/bulgaria-statistics-1880-1942/actions/workflows/verify.yml/badge.svg)](https://github.com/valovski/bulgaria-statistics-1880-1942/actions/workflows/verify.yml)
[![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)

This repository contains structured historical statistical datasets digitized from the 23-volume corpus of the *Statistical Yearbooks of the Kingdom of Bulgaria* (*Статистически годишник на Българското царство / Annuaire statistique du Royaume de Bulgarie*, Vols. I–XXXIV, 1909–1942; 15,582 pages), originally published by the General Directorate of Statistics in Sofia and preserved by the National Statistical Institute of Bulgaria (NSI).

The archived release (`v7.2.0`) is deposited on Zenodo under Concept DOI https://doi.org/10.5281/zenodo.24783494 (always resolves to the latest version; `v7.1.0` archive: `10.5281/zenodo.24783495`). Original NSI archival PDFs are not redistributed here; bibliographic metadata and official NSI source URLs for all 23 volumes are recorded in [`catalog.csv`](catalog.csv) ([NSI Digital Library](https://statlib.nsi.bg/bg) and [Vol. XVII, 1925](https://www.nsi.bg/publications/statisticheski-godishnik-1925-godina-2192)).

## Structure

All 64 canonical CSV tables (`UTF-8` with BOM) are organized by unit of analysis into four directories inside `datasets/`:

- [`datasets/01_national_time_series/`](datasets/01_national_time_series/) — 30 CSVs: a 62-year × 218-variable national panel (`1881–1942`) and 29 source tables (population across six territorial regimes, vital statistics, infant mortality, suicides, Orthodox divorces, migration, public health, transport and communications, wages, cost of living, crop yields, consumption, state budgets, foreign trade in leva and Swiss francs, trade partners, cooperatives, bankruptcies, labor strikes, work accidents, education `1912` & `1921–1942`, Sofia University, press, books, theaters, elections, crime, and prisons).
- [`datasets/02_structural_crosstabs_surveys/`](datasets/02_structural_crosstabs_surveys/) — 20 CSVs: historical censuses (`1880–1934`), literacy by sex and residence (`1910–1934`) and by 11 nationalities (`1910–1926`), ethnicity and religion (`1887–1926`), 1934 farm-size distribution (`N = 884,869`), household stratification (`1934`), household budgets (`1927–1928`), artisans and private-sector employees (`1936`), buildings (`1910–1934`), radio subscribers by social class (`1941`), parliamentary elites (`1899–1940`), convicted persons (`1941`), and suicides by probable cause (`1941`).
- [`datasets/03_subnational_regions/`](datasets/03_subnational_regions/) — 10 CSVs: pre-1934 Okruzi (`16` regions, `1909–1930`), post-1934 Oblasti (`7/8` regions, `1909–1941`, including 1934/1926 population, a 1937–1941 annual tax panel, and per-capita profiles), and an administrative crosswalk (`region_crosswalk_okruzi_to_oblasti.csv`).
- [`datasets/04_international_context/`](datasets/04_international_context/) — 4 CSVs (`secondary_compiled`): League of Nations comparative tables reproduced in the 1941 Yearbook (vital statistics for 41 countries, life expectancy for 29 countries, active population by economic sector for 31 countries, and radios and motor vehicles per 1,000 for 45 countries).

Ready-to-use exports are in [`datasets/exports/`](datasets/exports/):
- **SPSS:** 43 `.sav` files (`884` labeled variables) and `.sps` syntax ([`README_SPSS.md`](datasets/exports/spss/README_SPSS.md)).
- **Gapminder:** 6 native DDF folders (`272` indicators with descriptions) and flat `.xlsx`/`.csv` files ([`README_GAPMINDER.md`](datasets/exports/gapminder/README_GAPMINDER.md)).
- **Excel, R and Python:** 4 multi-sheet `.xlsx` workbooks covering all 64 tables plus starter loaders `load_datasets.R` and `load_datasets.py` ([`README_EXCEL_R_PYTHON.md`](datasets/exports/excel/README_EXCEL_R_PYTHON.md)).

## Documentation

- [`datasets/PROVENANCE_AND_EXCLUSIONS.md`](datasets/PROVENANCE_AND_EXCLUSIONS.md) and [`datasets/master_panel_provenance.csv`](datasets/master_panel_provenance.csv) — explicit selection/exclusion registry across all 23 volumes (`11,461` TOC entries), exact source pages for all 64 CSVs, and variable-level source/formula/gap map for all 218 Master Panel columns.
- [`datasets/CODEBOOK.md`](datasets/CODEBOOK.md) — variable dictionary for the 218 Master Panel columns, schemas for all 64 CSVs, flag definitions, and documented original print discrepancies.
- [`datasets/METHODOLOGY_EN.md`](datasets/METHODOLOGY_EN.md) — digitization workflow, verification protocol, and methodological notes (English).
- [`МЕТОДОЛОГИЯ.md`](МЕТОДОЛОГИЯ.md) — full chronological processing log and methodological notes (Bulgarian).
- [`datasets/DATA_COVERAGE_MATRIX.md`](datasets/DATA_COVERAGE_MATRIX.md) — table-by-table coverage map with source volumes, printed pages, and gaps (Bulgarian).
- [`datasets/datapackage.json`](datasets/datapackage.json) and [`datasets/SHA256SUMS.txt`](datasets/SHA256SUMS.txt) — Frictionless Data Package metadata and SHA-256 checksums.

## Verification and Notes

No numerical values were extracted using raw OCR. All 64 tables were transcribed visually from 240–360 DPI page renders using an AI-assisted workflow, checked with [`datasets/verify_all.py`](datasets/verify_all.py) (`2,508` arithmetic, structural, and provenance checks, `0` errors), and spot-checked manually against embedded original page scans in [`datasets/audit/`](datasets/audit/) (`55 / 55` blocks). Eight confirmed typographical/arithmetic errors in the original 1931–1942 printings are retained as printed and documented in `CODEBOOK.md`.

To run the verifier locally (Python 3 standard library only):

```bash
python datasets/verify_all.py
```

Two practical notes before analysis:
1. In `1942_Г34`, demographic tables cover `110,842 km²` (`flag_includes_wwii_territories = 0`), while 1941–1942 cultural, postal/telephone, school, and prison tables include territories administered during WWII (`flag_includes_wwii_territories = 1`). Derived per-capita ratios in the national panel are left as `NA` where scopes diverge.
2. In SPSS, frequency crosstabs (`02_` prefix) require `WEIGHT BY count.` (and slice filtering on multi-slice files such as `02_census_literacy_1910_1934.sav`, where `age_scope = 'all_ages'` prevents double-counting 1934); Layer 01, 03, and 04 files should not be weighted.

## Citation and License

Licensed under [CC BY 4.0](LICENSE). Primary historical statistics (`1909–1942`) by the General Directorate of Statistics of the Kingdom of Bulgaria are in the public domain. Citation metadata is provided in [`CITATION.cff`](CITATION.cff).

> Valovski, V. (2026). *Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942)* (Version 7.2.0) [Dataset]. Zenodo. https://doi.org/10.5281/zenodo.24783494

---

### Резюме на български

Колекцията съдържа структурирани данни от 23-томната поредица „Статистически годишник на Българското царство“ (`1909–1942 г.`, `15 582 стр.`, Дигитална библиотека на НСИ). Включва 64 `.csv` таблици в четири слоя (национални времеви редове `1881–1942 г.`, преброявания и кростаблици, регионални данни за 16 окръга и 7/8 области, и международен контекст), регистър на извлеченото, пропуснатото и произхода на всяка променлива ([`datasets/PROVENANCE_AND_EXCLUSIONS.md`](datasets/PROVENANCE_AND_EXCLUSIONS.md) и [`datasets/master_panel_provenance.csv`](datasets/master_panel_provenance.csv)), готови експорти за SPSS (`43` `.sav` файла), Gapminder (`6` DDF/Excel пакета), Excel, R и Python, както и методологична документация ([`МЕТОДОЛОГИЯ.md`](МЕТОДОЛОГИЯ.md) и [`datasets/METHODOLOGY_EN.md`](datasets/METHODOLOGY_EN.md)). Числовите стойности не са извличани чрез OCR; всички таблици преминават през `2 508` автоматични проверки (`0` грешки), а критичните блокове са проверени ръчно от автора (`datasets/audit/`).
