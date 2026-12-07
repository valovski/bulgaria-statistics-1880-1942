# Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24783495.svg)](https://doi.org/10.5281/zenodo.24783495)
[![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Verification](https://img.shields.io/badge/verify__all.py-2%2C287%20checks%20%7C%200%20errors-brightgreen.svg)](datasets/verify_all.py)

Structured, verified historical statistical datasets digitized from the 23-volume corpus of the *Statistical Yearbooks of the Kingdom of Bulgaria* (*Статистически годишник на Българското царство / Annuaire statistique du Royaume de Bulgarie*, Vols. I–XXXIV, 1909–1942; 15,582 pages), originally published by the General Directorate of Statistics in Sofia and preserved by the National Statistical Institute of Bulgaria (NSI).

**Archived Zenodo Release (v7.1.0):** https://doi.org/10.5281/zenodo.24783495 *(All versions Concept DOI: `10.5281/zenodo.24783494`)*

---

## Repository Structure

| Path | Contents |
| :--- | :--- |
| [`datasets/01_national_time_series/`](datasets/01_national_time_series/) | Unified 62-year × 218-variable national panel (`1881–1942`) + 29 domain tables (`30` CSVs) |
| [`datasets/02_structural_crosstabs_surveys/`](datasets/02_structural_crosstabs_surveys/) | Censuses (`1880–1934`), literacy by 11 nationalities (`1910–1926`), 1934 land Gini (`0.4587`), household stratification & budgets, artisans/employees, elites, crime, suicides (`20` CSVs) |
| [`datasets/03_subnational_regions/`](datasets/03_subnational_regions/) | 16 Okruzi (`1909–1930`), 7/8 Oblasti (`1909–1941`), 5-year annual tax panel (`1937–1941`), per-capita profiles & IPUMS-style crosswalk (`10` CSVs) |
| [`datasets/04_international_context/`](datasets/04_international_context/) | League of Nations comparative benchmarks via `1941_Г33`: 41 countries vital stats, 29 countries life expectancy, 31 countries economic sectors, 45 countries radios & motor vehicles (`4` CSVs, `secondary_compiled`) |
| [`datasets/exports/spss/`](datasets/exports/spss/) | `43` native `.sav` files (`884/884` DDI variable labels) + `.sps` syntax + [`README_SPSS.md`](datasets/exports/spss/README_SPSS.md) |
| [`datasets/exports/gapminder/`](datasets/exports/gapminder/) | `6` flat `.xlsx`/`.csv` sets + `6` native Gapminder DDF folders (`272` documented indicators) + [`README_GAPMINDER.md`](datasets/exports/gapminder/README_GAPMINDER.md) |
| [`datasets/exports/excel/`](datasets/exports/excel/) | `4` multi-sheet Excel workbooks covering all `64` CSVs + [`load_datasets.R`](datasets/exports/excel/load_datasets.R) + [`load_datasets.py`](datasets/exports/excel/load_datasets.py) |
| [`datasets/audit/`](datasets/audit/) | `7` offline HTML verification files (`audit_01..07.html`, `55/55` blocks verified by curator against embedded page scans) |
| [`catalog.csv`](catalog.csv) & [`archive_toc_inventory.csv`](archive_toc_inventory.csv) | Complete 23-volume archival catalog (with official NSI provenance URLs) & 11,461-entry French `Table des matières` finding aid |

---

## Key Documentation
- **Overview & Datasheet:** [`datasets/README.md`](datasets/README.md)
- **Codebook (DDI 2.5 — all 218 Master variables & 64 CSV schemas):** [`datasets/CODEBOOK.md`](datasets/CODEBOOK.md)
- **Methodology & Epistemological Notes (English):** [`datasets/METHODOLOGY_EN.md`](datasets/METHODOLOGY_EN.md)
- **Методология и дневник на обработката (Български):** [`МЕТОДОЛОГИЯ.md`](МЕТОДОЛОГИЯ.md)
- **Data Coverage Matrix (64 tables × years × pages):** [`datasets/DATA_COVERAGE_MATRIX.md`](datasets/DATA_COVERAGE_MATRIX.md)
- **Frictionless Data Package & Checksums:** [`datasets/datapackage.json`](datasets/datapackage.json) · [`datasets/SHA256SUMS.txt`](datasets/SHA256SUMS.txt)

---

## Verification & Reproducibility

Zero numerical values were extracted via raw OCR. All 64 canonical CSVs were visually transcribed from 240–360 DPI renders using an AI-assisted vision workflow, validated deterministically, and manually verified by the curator across `55 / 55` verification blocks.

Run the zero-dependency Python 3 verifier from the repository root:

```bash
python datasets/verify_all.py
```

Expected output: **`2,287` independent checks executed, `0` errors** (`8` confirmed original primary-source print quirks preserved faithfully under the Diplomatic Transcription Standard).

---

## Official Primary Sources (NSI Bulgaria)
Original archival PDFs are **not redistributed** in this repository. All 23 volumes are publicly available from the National Statistical Institute of Bulgaria:
- **22 volumes (1909–1924, 1926–1942):** NSI Digital Library — https://statlib.nsi.bg/bg
- **1925 volume (Vol. XVII):** NSI Publications Portal — https://www.nsi.bg/publications/statisticheski-godishnik-1925-godina-2192

---

## Citation & License

Licensed under **Creative Commons Attribution 4.0 International (CC-BY-4.0)**. Original primary statistics (1909–1942) by the General Directorate of Statistics of the Kingdom of Bulgaria are in the public domain.

> Valovski, V. (2026). *Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942)* (Version 7.1.0) [Dataset]. Zenodo. https://doi.org/10.5281/zenodo.24783495

Machine-readable citation metadata is provided in [`CITATION.cff`](CITATION.cff) (use GitHub's **"Cite this repository"** button).
