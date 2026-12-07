<div align="center">

# Statistical yearbooks of the Kingdom of Bulgaria (1880–1942): Regional, national and international datasets

*Structured, verified historical statistical series digitized from 23 volumes (15,582 pages) of the official Statistical Yearbooks of the Kingdom of Bulgaria (`1909–1942`).*

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24783495.svg)](https://doi.org/10.5281/zenodo.24783495)
[![ORCID](https://img.shields.io/badge/ORCID-0009--0000--6215--0707-A6CE39?logo=orcid&logoColor=white)](https://orcid.org/0009-0000-6215-0707)
[![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-2b6cb0.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Verify Datasets](https://github.com/valovski/bulgaria-statistics-1880-1942/actions/workflows/verify.yml/badge.svg)](https://github.com/valovski/bulgaria-statistics-1880-1942/actions/workflows/verify.yml)
[![Data Package](https://img.shields.io/badge/Tables-64%20CSVs%20%7C%2043%20SPSS%20%7C%206%20DDF-4a5568.svg)](datasets/DATA_COVERAGE_MATRIX.md)

[Overview](#overview) · [Pipeline](#verification-pipeline) · [Data Layers](#four-layer-data-architecture) · [Empirical Highlights](#empirical-highlights) · [Quick Start](#quick-start) · [Safeguards](#key-methodological-safeguards) · [Citation](#citation--license) · [Български](#резюме-на-български)

</div>

---

## Overview

| Temporal Span | Canonical Tables | Master Panel | Software Exports | Automated Checks | Curator Checks | Raw OCR for Numbers |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1880–1942** | **64 CSVs** | **62 yrs × 218 vars** | **43 SPSS · 6 DDF · 4 Excel** | **2,287** (`0` errors) | **55 / 55 blocks** | **0%** |

This repository accompanies the archival Zenodo release (**[`v7.1.0`](https://doi.org/10.5281/zenodo.24783495)**; Concept DOI `10.5281/zenodo.24783494`) of historical statistical data extracted from the complete 23-volume series *Статистически годишник на Българското царство / Annuaire statistique du Royaume de Bulgarie* (Vols. I–XXXIV, 1909–1942), originally published by the General Directorate of Statistics in Sofia and preserved by the National Statistical Institute of Bulgaria (NSI).

> [!NOTE]
> **Original NSI archival PDFs are not redistributed** in this repository. Full bibliographic metadata, NSI library IDs, and official portal links for all 23 volumes are preserved in [`catalog.csv`](catalog.csv) (22 volumes at [`statlib.nsi.bg/bg`](https://statlib.nsi.bg/bg) and Vol. XVII 1925 at [`nsi.bg`](https://www.nsi.bg/publications/statisticheski-godishnik-1925-godina-2192)).

---

## Verification Pipeline

Embedded OCR fails systematically on pre-1945 Bulgarian orthography (`ѣ`, `ѫ`, `ъ`) and dense numerical grids. **Zero numerical values in this collection were extracted via raw OCR.**

```mermaid
flowchart LR
    A["23 NSI Yearbooks<br/>1909–1942 (15,582 pp)"] --> B["240–360 DPI Renders<br/>AI-Assisted Visual<br/>Transcription (0% OCR)"]
    B --> C["Deterministic Verification<br/>verify_all.py<br/>2,287 Checks (0 Errors)"]
    C --> D["350–360 DPI Crops &<br/>Curator Manual Check<br/>55 / 55 Blocks"]
    D --> E["FAIR Multi-Format Release<br/>64 CSVs · 43 SPSS .sav<br/>6 Gapminder DDF · 4 Excel"]
```

Eight confirmed printer discrepancies in the original 1931–1942 Yearbooks are preserved as printed under the **Diplomatic Transcription Standard** and documented in [`datasets/CODEBOOK.md`](datasets/CODEBOOK.md) and [`datasets/METHODOLOGY_EN.md`](datasets/METHODOLOGY_EN.md).

---

## Four-Layer Data Architecture

All **64 canonical CSV tables** are organized strictly by **unit of analysis** and **data tier** (ICPSR / CESSDA / Harvard Dataverse conventions):

| Layer | Directory | Unit of Analysis | Tables | Scope & Contents |
| :---: | :--- | :--- | :---: | :--- |
| **01** | [`datasets/01_national_time_series/`](datasets/01_national_time_series/) | `Bulgaria × Year` (`primary_national`) | **30** | Unified **62 × 218** national panel (`1881–1942`) + 29 domain tables: population (6 territorial regimes), vital rates, infant mortality, suicides, Orthodox divorces, external migration, health, transport/comms, wages (nominal & real), cost of living, crop yields, consumption, state budgets, foreign trade (leva & Swiss francs), trade partners, cooperatives, bankruptcies, strikes, work accidents, education (`1912`, `1921–1942`), Sofia University, press, books, theaters, elections, crime, prisons. |
| **02** | [`datasets/02_structural_crosstabs_surveys/`](datasets/02_structural_crosstabs_surveys/) | `Subgroup / Census Cell` | **20** | Historical censuses (`1880–1934`), literacy by sex/residence (`1910–1934`) & by 11 nationalities (`1910–1926`), ethnicity & religion (`1887–1926`), 1934 farm-size distribution (`N = 884,869`; Land Gini `0.4587`), household stratification (`1934`), household budgets (`1927–1928`), artisans & private employees (`1936`), housing (`1910–1934`), radio subscribers by class (`1941`), parliamentary elites (`1899–1940`), convicted persons & suicides by cause (`1941`). |
| **03** | [`datasets/03_subnational_regions/`](datasets/03_subnational_regions/) | `Okrug / Oblast × Period` (`primary_subnational`) | **10** | 16 pre-1934 Okruzi (`1909–1930`) & 7/8 post-1934 Oblasti (`1909–1941`): final 1934/1926 population denominators, 5-year annual turnover & patente tax panel (`1937–1941`, incl. Sofia City separately), socioeconomic profiles, per-capita health/culture/crime rates, and an IPUMS-style crosswalk (`region_crosswalk_okruzi_to_oblasti.csv`). |
| **04** | [`datasets/04_international_context/`](datasets/04_international_context/) | `Country × Year/Period` (`secondary_compiled`) | **4** | League of Nations comparative tables reproduced in `1941_Г33`: vital statistics across 41 countries (`1935–1939`), life expectancy across 29 countries (`1870–1937`), active population by economic sector across 31 countries (`1910–1934`), and radios & motor vehicles per 1,000 across 45 countries (`1936–1938`). |

### Software-Ready Exports & Verification Artifacts

| Package | Directory | Contents | Guide |
| :--- | :--- | :--- | :--- |
| **IBM SPSS** | [`datasets/exports/spss/`](datasets/exports/spss/) | `43` native UTF-8 `.sav` files (`884/884` DDI variable labels, value labels) + `run_sociological_analyses.sps` | [`README_SPSS.md`](datasets/exports/spss/README_SPSS.md) |
| **Gapminder** | [`datasets/exports/gapminder/`](datasets/exports/gapminder/) | `6` native DDF folders (`ddfSchema` + full descriptions, `272` indicators) + `6` flat `.xlsx`/`.csv` mirrors | [`README_GAPMINDER.md`](datasets/exports/gapminder/README_GAPMINDER.md) |
| **Excel / R / Python** | [`datasets/exports/excel/`](datasets/exports/excel/) | `4` multi-sheet `.xlsx` workbooks covering all `64` CSVs + `load_datasets.R` & `load_datasets.py` | [`README_EXCEL_R_PYTHON.md`](datasets/exports/excel/README_EXCEL_R_PYTHON.md) |
| **Manual Verification** | [`datasets/audit/`](datasets/audit/) | `7` self-contained offline HTML workbooks (`audit_01..07.html`) pairing page scans with extracted grids | [`METHODOLOGY_EN.md`](datasets/METHODOLOGY_EN.md) |
| **Archival Indexes** | Root directory | `catalog.csv` (23 volumes) & `archive_toc_inventory.csv` (11,461 French TOC entries, 2.6% unclassified) | [`МЕТОДОЛОГИЯ.md`](МЕТОДОЛОГИЯ.md) |

---

## Empirical Highlights

Selected verifiable patterns directly reproducible from the package:

- **Agrarian Structure (`1934`):** Across `N = 884,869` private agricultural holdings (`43.68 million dca`), the calculated **Land Gini coefficient is `0.4587`** (`economy_01_land_inequality_farms_1934.csv`).
- **Subnational Center–Periphery Gap (`1934–1941`, 7 Oblasti):** Commercial turnover tax per capita correlates at **`r = +0.990`** with physicians per 10,000 inhabitants; in `1940`, turnover tax per capita reaches `180.7` leva in Sofia Oblast (`84%` in Sofia City alone) vs. `11.1` leva in Vratsa Oblast (`oblasti_03` & `oblasti_04`).
- **Geopolitical Realignment & Militarization (`1937–1941`):** Germany's share of Bulgarian imports rises to **`71.5%`** (exports `70.5%`) in `1941` (`economy_06b`), while Ministry of War expenditures reach **`47.5%`** of the state budget vs. **`8.6%`** for Education (`economy_05`).
- **Intersectional Literacy (`1910–1926`):** Disaggregated across **11 nationalities × sex × urban/rural** (`1,453,410 → 2,622,093` literate inhabitants; `census_01b_literacy_by_nationality_1910_1926.csv`).
- **International Modernization Benchmark (`1935–1939`, 41 Countries):** Radios per 1,000 inhabitants correlate at **`r = -0.829`** with infant mortality (`intl_01` & `intl_04`); Bulgaria's active population is `79.8%` agricultural vs. `6.6%` in the United Kingdom (`intl_03`).

---

## Quick Start

<details open>
<summary><strong>Python (Pandas & Zero-Dependency Verification)</strong></summary>

```python
import pandas as pd

# Load the 62-year × 218-variable national panel
master = pd.read_csv(
    "datasets/01_national_time_series/bulgaria_master_panel_1881_1942.csv",
    encoding="utf-8-sig",
)

# Load the 7/8 Oblasti socioeconomic & per-capita profile
oblasti = pd.read_csv(
    "datasets/03_subnational_regions/oblasti_03_population_taxes_divorces_1926_1941.csv",
    encoding="utf-8-sig",
)
```

Verify all 64 canonical CSVs locally with standard Python 3 (zero external dependencies):

```bash
python datasets/verify_all.py
```

</details>

<details>
<summary><strong>R (Tidyverse)</strong></summary>

```r
library(readr)

master <- read_csv(
  "datasets/01_national_time_series/bulgaria_master_panel_1881_1942.csv",
  locale = locale(encoding = "UTF-8")
)

# Example weighted contingency table (1934 household size by social class)
hh <- read_csv(
  "datasets/02_structural_crosstabs_surveys/households_01_size_by_class_1934.csv",
  locale = locale(encoding = "UTF-8")
)
chisq.test(xtabs(count ~ class_position + hh_size, data = hh))
```

Or run the starter loader [`datasets/exports/excel/load_datasets.R`](datasets/exports/excel/load_datasets.R).

</details>

<details>
<summary><strong>IBM SPSS Statistics (.sav & .sps)</strong></summary>

Open any of the **43 `.sav` files** in [`datasets/exports/spss/`](datasets/exports/spss/) directly (all 884 variables carry full DDI labels and value labels), or run [`run_sociological_analyses.sps`](datasets/exports/spss/run_sociological_analyses.sps):

```spss
* Frequency contingency tables (prefix 02_) require WEIGHT BY:
GET FILE='datasets/exports/spss/02_households_size_by_class_1934.sav'.
WEIGHT BY count.
CROSSTABS /TABLES=class_position BY hh_size /STATISTICS=CHISQ PHI.
WEIGHT OFF.
```

</details>

<details>
<summary><strong>Gapminder Tools Offline (Native DDF Folders)</strong></summary>

1. Open **Gapminder Tools Offline** → **Charts → New chart → Your own data → DDF folder**.
2. Select any of the **6 native DDF folders** inside [`datasets/exports/gapminder/ddf_with_descriptions/`](datasets/exports/gapminder/ddf_with_descriptions/) (full descriptions, NSI source references, and `World Region` color groupings included).

</details>

---

## Key Methodological Safeguards

> [!IMPORTANT]
> **Denominator Hygiene (`1941–1942`) & SPSS Weighting:**
> 1. Within `1942_Г34`, demographic tables cover `110,842 km²` (`flag_includes_wwii_territories=0`), whereas 1941–1942 cultural, postal/telephone, school, and prison tables include WWII newly administered territories (`flag_includes_wwii_territories=1`). Derived per-capita ratios in the Master Panel are intentionally masked to `NA` where numerator and denominator scopes diverge.
> 2. In SPSS, apply `WEIGHT BY count.` **only** to Layer 02 frequency crosstabs (`02_` prefix) — never to Layer 01, 03, or 04 panels — and filter single slices on multi-slice files (e.g., `age_scope = 'all_ages'` on `02_census_literacy_1910_1934.sav`).

Full documentation:
- **Codebook & Print Quirks:** [`datasets/CODEBOOK.md`](datasets/CODEBOOK.md)
- **Methodology & Epistemology (EN):** [`datasets/METHODOLOGY_EN.md`](datasets/METHODOLOGY_EN.md)
- **Data Coverage Matrix (64 tables):** [`datasets/DATA_COVERAGE_MATRIX.md`](datasets/DATA_COVERAGE_MATRIX.md)
- **Frictionless Metadata & SHA-256 Manifest:** [`datasets/datapackage.json`](datasets/datapackage.json) · [`datasets/SHA256SUMS.txt`](datasets/SHA256SUMS.txt)

---

## Citation & License

Licensed under **[Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE)**. Original primary historical statistics (`1909–1942`) by the General Directorate of Statistics of the Kingdom of Bulgaria are in the public domain.

**APA 7th Edition:**
> Valovski, V. (2026). *Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942)* (Version 7.1.0) [Dataset]. Zenodo. https://doi.org/10.5281/zenodo.24783495

**BibTeX:**
```bibtex
@dataset{valovski_2026_bulgaria_yearbooks_1880_1942,
  author       = {Valovski, Vladimir},
  title        = {{Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880--1942)}},
  version      = {7.1.0},
  year         = {2026},
  month        = dec,
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.24783495},
  url          = {https://doi.org/10.5281/zenodo.24783495},
  license      = {CC-BY-4.0}
}
```

*(Or use GitHub's **"Cite this repository"** button powered by [`CITATION.cff`](CITATION.cff).)*

---

<details>
<summary><h3 id="резюме-на-български" style="display:inline">Резюме на български (Summary in Bulgarian)</h3></summary>

Колекцията предоставя структурирани и проверени исторически данни от 23-томната поредица **„Статистически годишник на Българското царство“** (`1909–1942 г.`, `15 582 стр.`, Дигитална библиотека на НСИ — [`statlib.nsi.bg/bg`](https://statlib.nsi.bg/bg)).

- **Обхват:** **64 канонични CSV таблици** в 4 слоя — национални времеви редове (`1881–1942`, обобщен панел `62 × 218`), преброявания и кростаблици (`1880–1941`), регионални данни (`16 окръга` и `7/8 области` с географски crosswalk) и международен контекст (`Общество на народите` чрез том `1941`).
- **Готови формати:** **43 SPSS `.sav` файла** (`884/884` DDI етикети) + `.sps` синтаксис, **6 Gapminder DDF/Excel пакета** (`272` индикатора), **4 Excel книги**, R и Python скриптове.
- **Проверка и прозрачност:** Нито една числова стойност не е извлечена чрез суров OCR. Всички таблици преминават през **`2 287` автоматични проверки (`verify_all.py`: `0` грешки)** и ръчна проверка от автора по **`55 / 55` блока** спрямо оригиналните сканирания (`datasets/audit/`). Пълната методология на български е в [`МЕТОДОЛОГИЯ.md`](МЕТОДОЛОГИЯ.md), а матрицата на покритието — в [`datasets/DATA_COVERAGE_MATRIX.md`](datasets/DATA_COVERAGE_MATRIX.md).

</details>
