# Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24783494.svg)](https://doi.org/10.5281/zenodo.24783494) [![Verify Datasets](https://github.com/valovski/bulgaria-statistics-1880-1942/actions/workflows/verify.yml/badge.svg)](https://github.com/valovski/bulgaria-statistics-1880-1942/actions/workflows/verify.yml) [![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-lightgrey.svg)](LICENSE)

> **[Българска версия / Bulgarian Overview (`README_BG.md`)](README_BG.md)** · **[Пълна методология на български (`METHODOLOGY_BG.md`)](datasets/METHODOLOGY_BG.md)**

> **ALPHA PRE-RELEASE NOTICE (`v8.0.0-alpha.2`; AI-ASSISTED / UNAUDITED):** All `82` primary CSV tables (`23` Statistical Yearbook volumes, `15,582` pages) were visually transcribed (**0% raw OCR for numeric cells, table headers, category labels, or archival footnotes** — with literal English translation anchored to verbatim printed Bulgarian/French headers specifically to prevent semantic drift) via an AI-assisted multimodal vision workflow (primary visual transcription and engineering: **Google Gemini Neon**, `High` thinking level; initially designated `Gemini 4 Neon`, Dec 2026; visual printed-header and semantic-drift audit: **Google Gemini Hydrogen**, Dec 2026; full AI transparency matrix in [`datasets/METHODOLOGY_EN.md`](datasets/METHODOLOGY_EN.md)) and passed **`3,400` deterministic arithmetic/structural checks (`verify_all.py`, `0` errors)** plus **`14,010` cross-artifact integrity checks (`audit_integrity.py`, `0` errors)**, alongside a complete front/back preface and table/cell-level footnote audit across all 23 Yearbooks (`81/81` source CSVs). However, **prose documentation is AI-drafted and the curator's independent stratified blind visual audit (`n = 370` / DOI [`1,110` pooled across DOIs #1–#3], `seed = 2026`, exact Clopper–Pearson 95% CI + Horvitz–Thompson weighting) and manual line-by-line review/rewrite have NOT yet been completed.** Published transparently as a versioned Alpha pre-release (`v8.0.0-alpha.2`): researchers using this pre-release should cite this exact version and cross-check critical values against the cited primary NSI pages ahead of the frozen, manually audited `v8.0.0` release.

This repository contains structured, machine-readable statistical datasets digitized from the complete 23-volume corpus of the *Statistical Yearbooks of the Kingdom of Bulgaria* (*Статистически годишник на Българското царство / Annuaire statistique du Royaume de Bulgarie*, Vols. I–XXXIV, `1909–1942`; `15,582` pages), originally published by the General Directorate of Statistics in Sofia and preserved by the National Statistical Institute of Bulgaria (NSI). Original NSI archival PDFs and scanned page images are **not** redistributed here; bibliographic metadata and official NSI source URLs for all 23 volumes are recorded in [`catalog.csv`](catalog.csv) / [`catalog.json`](catalog.json) ([NSI Digital Library](https://statlib.nsi.bg/bg) and [Vol. XVII, 1925](https://www.nsi.bg/publications/statisticheski-godishnik-1925-godina-2192)).

**Curator:** Vladimir Valovski, Sofia University "St. Kliment Ohridski" ([ORCID: 0009-0000-6215-0707](https://orcid.org/0009-0000-6215-0707))

---

## 1. Collection at a glance

| Metric | Value |
| :--- | :--- |
| **Time Span** | `1880–1942` (Principality and Kingdom of Bulgaria, across six territorial regimes) |
| **Primary CSV Tables** | **82** UTF-8 (no BOM, LF) CSVs across **4 Unit-of-Analysis layers** |
| **Total Structured Data** | **7,310** data rows · **108,722** cells · **1,674** documented variables |
| **Primary Source Volumes** | **23** official Statistical Yearbooks (`1909–1942`, `15,582` pages) indexed in [`catalog.csv`](catalog.csv) / [`catalog.json`](catalog.json) |
| **Deterministic Verification** | **`3,400`** arithmetic/structural checks ([`verify_all.py`](datasets/verify_all.py)) + **`14,010`** integrity checks ([`audit_integrity.py`](datasets/audit_integrity.py)): **`0` errors** |
| **Confirmed Source Quirks** | **13** original 1931–1942 NSI typographical/addition errors preserved verbatim and documented |
| **Distribution Formats** | Primary CSV · 4 multi-sheet Excel `.xlsx` · 82 DDI-labeled SPSS `.sav` · 8 Gapminder DDF/flat packages (`276` indicators) · Frictionless [`datapackage.json`](datapackage.json) |
| **Release Version and DOI** | **`v8.0.0-alpha.2`** · Concept DOI [`10.5281/zenodo.24783494`](https://doi.org/10.5281/zenodo.24783494) |
| **License** | **CC BY 4.0** (curated datasets, schemas, scripts and docs; original NSI volumes remain public domain under Bulgarian Copyright Act Art. 4) |

---

## 2. Companion collections (`1880–1991`)

To preserve strict institutional and methodological separation across political-economic regimes (avoiding silent splicing of Kingdom gold/paper leva into socialist leva or MPS Net Material Product into SNA GDP), the 111-year statistical archive is distributed as three companion repositories in Zenodo Community [`bulgaria-statistics`](https://zenodo.org/communities/bulgaria-statistics):

| Collection | Time Span | Archival Scope | GitHub Repository | Concept DOI |
| :--- | :--- | :--- | :--- | :--- |
| **DOI #1 *(this repository)*** | `1880–1942` | Statistical Yearbooks of the Kingdom of Bulgaria (`23` vols., `82` CSVs) | [`valovski/bulgaria-statistics-1880-1942`](https://github.com/valovski/bulgaria-statistics-1880-1942) | [`10.5281/zenodo.24783494`](https://doi.org/10.5281/zenodo.24783494) |
| **DOI #2** | `1880–1944` | Censuses, Special Surveys and Thematic Publications (`61` vols., `27` CSVs) | [`valovski/bulgaria-statistics-censuses-surveys-1880-1944`](https://github.com/valovski/bulgaria-statistics-censuses-surveys-1880-1944) | [`10.5281/zenodo.25501203`](https://doi.org/10.5281/zenodo.25501203) |
| **DOI #3** | `1943–1991` | People's Republic of Bulgaria Statistical Collection (`83` vols., `28` CSVs) | [`valovski/bulgaria-statistics-prb-1943-1991`](https://github.com/valovski/bulgaria-statistics-prb-1943-1991) | [`10.5281/zenodo.25501525`](https://doi.org/10.5281/zenodo.25501525) |

See [`CROSS_DOI_GUIDE.md`](CROSS_DOI_GUIDE.md) for the domain-by-domain table mapping across all three repositories and explicit regime, currency, and boundary bridging rules.

---

## 3. Repository structure (by unit of analysis)

All **82 primary CSV tables** are strictly separated by **Unit of Analysis** into four layers inside `datasets/`:

| Layer | Directory | Tables | Unit of Analysis | Core Domains |
| :---: | :--- | :---: | :--- | :--- |
| **01** | [`datasets/01_national_time_series/`](datasets/01_national_time_series/) | **36** | `Bulgaria × Year` | 62-year by 245-variable Master Panel (`bulgaria_master_panel_1881_1942.csv`, 1:1 provenance in [`master_panel_provenance.csv`](datasets/master_panel_provenance.csv)) + 35 annual series: population, vital stats, infant mortality, suicides, divorces, migration, health, transport/comms, wages, cost of living, wholesale prices and rents, FX and money supply, coal and electricity, crops, consumption, budgets, pensions, labor service, foreign trade (leva and CHF), cooperatives, bankruptcies, strikes, accidents, education, Sofia University, press, books, theaters, elections, crime and prisons |
| **02** | [`datasets/02_censuses_and_surveys/`](datasets/02_censuses_and_surveys/) | **29** | `Subgroup Cell / Survey` | Historical censuses (`1880–1934`), literacy by sex/residence and 11 nationalities, ethnicity and religion (`1887–1926`), newlywed literacy, 1934 farm-size distribution (`N = 884,869`), debt relief, foreign capital, public debt (`1911–1942`), household stratification (`1934`) and budgets (`1927–1928`), artisans and private employees (`1936`), 1937 Civil Servants Pension Census (`N = 138,126`), ministries (`1941–1942`), civil society (`1932–1933`), 1930 Army/Gendarmerie, buildings, radio subscribers, parliamentary elites (`1899–1940`), convicted persons and suicides (`1941`) |
| **03** | [`datasets/03_regions/`](datasets/03_regions/) | **11** | `Okrug / Oblast / City × Period` | `102` Bulgarian cities across 6 censuses (`1887–1934`), pre-1934 Okruzi (`16` regions, `1909–1930`), post-1934 Oblasti (`7/8` regions, `1909–1941`, incl. `1937–1941` annual tax panel and per-capita profiles), and [`region_crosswalk_okruzi_to_oblasti.csv`](datasets/03_regions/region_crosswalk_okruzi_to_oblasti.csv) |
| **04** | [`datasets/04_international/`](datasets/04_international/) | **6** | `Country × Year/Period` | `secondary_compiled` League of Nations comparative tables reproduced in `1941_Г33`: vital stats (`41` countries), life expectancy (`29`), active population by sector (`31`), radios and vehicles (`45`), foreign trade (`43`), and public debt (`39`) |

<details>
<summary>Complete Table Index and Coverage Matrix (82 primary CSVs)</summary>

Because DOI #1 spans **82 individual CSV tables**, the complete table-by-table inventory (exact filenames, row/column counts, time spans, and primary Yearbook page citations) is maintained in [`datasets/DATA_COVERAGE_MATRIX.md`](datasets/DATA_COVERAGE_MATRIX.md) and [`datasets/CODEBOOK.md`](datasets/CODEBOOK.md), with 1:1 Master Panel variable lineage in [`datasets/master_panel_provenance.csv`](datasets/master_panel_provenance.csv).

</details>

---

## 4. Distribution formats and quick start

> **Authoritative core vs. derivative exports:** The primary UTF-8 CSV tables in `datasets/`, together with `codebook_master.csv`, `cell_derivation_manifest.csv`, and `datapackage.json`, constitute the authoritative archival release. The SPSS (`.sav`), Excel (`.xlsx`), and OWID/Gapminder packages below are convenience derivative exports compiled from those primary CSVs for ready-to-use analysis and visualization.

Ready-to-use distribution packages are located in [`datasets/exports/`](datasets/exports/):
- **SPSS:** `82` `.sav` files (native DDI variable labels and `scale`/`nominal` measurement levels) and `.sps` syntax ([`README_SPSS.md`](datasets/exports/spss/README_SPSS.md)).
- **Excel, R and Python:** `4` multi-sheet `.xlsx` workbooks covering all 82 tables plus starter loaders [`load_datasets.R`](load_datasets.R) and [`load_datasets.py`](load_datasets.py) ([`README_EXCEL_R_PYTHON.md`](datasets/exports/excel/README_EXCEL_R_PYTHON.md)).
- **Gapminder:** `8` native DDF folders (`276` indicators with descriptions) and flat `.xlsx`/`.csv` files ([`README_GAPMINDER.md`](datasets/exports/gapminder/README_GAPMINDER.md)).
- **Frictionless Data Package and Checksums:** [`datapackage.json`](datapackage.json) and [`SHA256SUMS.txt`](SHA256SUMS.txt).

**CLI Verification (Python 3 standard library only):**
```bash
python datasets/verify_all.py
python datasets/audit_integrity.py
python datasets/audit/sample_blind_audit.py
```

**Python:**
```python
import pandas as pd
master = pd.read_csv(
    "datasets/01_national_time_series/bulgaria_master_panel_1881_1942.csv",
    encoding="utf-8",
)
# Or run the full starter loader: python load_datasets.py
```

**R:**
```r
source("load_datasets.R")
```

---

## 5. Documentation and verbatim codebooks

| Document | Purpose | Link |
| :--- | :--- | :--- |
| **Verbatim Codebooks** | 1:1 variable dictionary with verbatim printed BG/FR headers, literal EN labels, `Origin` tags and `D1–D4` derivation formulas (`build_codebooks.py` from `codebook_master.csv` + `82` standalone per-table codebooks in `datasets/codebooks/`) | [`datasets/CODEBOOK.md`](datasets/CODEBOOK.md) · [`codebook_master.csv`](datasets/codebook_master.csv) · [`cell_derivation_manifest.csv`](datasets/cell_derivation_manifest.csv); `datasets/category_value_dictionary.csv` (304 visually verified 1:1 verbatim BG/FR to EN mappings for all compact `snake_case` and English category values across 18 tables, CI Gate D); permanent **CI Gate E** blocks anachronistic/ideological English modernization |
| **Methodology (EN and BG)** | Full archival provenance, digitization/verification protocol, official NSI definitions, seam audits, epistemology, CARE ethics and 2026 AI disclosure matrix | [`datasets/METHODOLOGY_EN.md`](datasets/METHODOLOGY_EN.md) · [`datasets/METHODOLOGY_BG.md`](datasets/METHODOLOGY_BG.md) |
| **Provenance, Coverage and Footnotes** | Volume/table inclusion and exclusion registry (`11,461` TOC entries), Master Panel lineage, coverage matrix and table/cell-level archival footnotes | [`PROVENANCE_AND_EXCLUSIONS.md`](datasets/PROVENANCE_AND_EXCLUSIONS.md) · [`DATA_COVERAGE_MATRIX.md`](datasets/DATA_COVERAGE_MATRIX.md) · [`ARCHIVAL_FOOTNOTES.md`](datasets/ARCHIVAL_FOOTNOTES.md) |
| **Blind Visual Audit Protocol** | Reproducible stratified random audit (`seed = 2026`, `n = 370 / DOI`, Clopper–Pearson 95% CI + Horvitz–Thompson weighting; zero NSI scans redistributed) | [`datasets/audit/README.md`](datasets/audit/README.md) |
| **Cross-DOI Guide and Changelog** | 111-year cross-repository table mapping (`1880–1991`), bridging rules and chronological version history | [`CROSS_DOI_GUIDE.md`](CROSS_DOI_GUIDE.md) · [`CHANGELOG.md`](CHANGELOG.md) |

---

## 6. Key analytical and archival notes

1. **Territorial scopes in `1942_Г34`:** Demographic tables cover `110,842 km²` (`flag_includes_wwii_territories = 0`), while 1941–1942 cultural, postal/telephone, school, and prison tables include territories administered during WWII (`flag_includes_wwii_territories = 1`). Derived per-capita ratios in the national panel are left empty (`NA`) where scopes diverge.
2. **Missingness vs. true zeros:** Original printed `—` (zero/absent phenomenon) is encoded as `0` where representing a true zero count and as an empty cell (`""`) where structurally inapplicable; `.` / `...` (unavailable/not applicable) are always encoded as empty cells (`""` in CSV, blank `None` in Excel, `SYSMIS` in SPSS, `NA`/`NaN` in R/Python).`/`...`/blank cells are encoded as `""` (CSV), true blank `None` (Excel), `SYSMIS` keeping the row intact (SPSS), and `NA`/`NaN` (R/Python).
3. **SPSS weighting and slice filtering:** Frequency crosstabs (`02_` prefix) require `WEIGHT BY count.` (and slice filtering on multi-slice files such as `02_census_literacy_1910_1934.sav`, where `age_scope = 'all_ages'` prevents double-counting 1934): Layer 01, 03, and 04 files should not be weighted.
4. **Confirmed original NSI print quirks:** Thirteen confirmed typographical/arithmetic errors in the original 1931–1942 printings are preserved verbatim as printed and documented in [`datasets/CODEBOOK.md`](datasets/CODEBOOK.md) and [`datasets/ARCHIVAL_FOOTNOTES.md`](datasets/ARCHIVAL_FOOTNOTES.md).

---

## 7. Citation and license

Curated datasets, schemas, code, and documentation are licensed under [CC BY 4.0](LICENSE). Primary official statistics (`1909–1942`) published by the General Directorate of Statistics of the Kingdom of Bulgaria are official public-domain publications (Bulgarian Copyright Act Art. 4; `https://statlib.nsi.bg/bg`). Zero third-party NSI scan images are redistributed. Machine-readable citation metadata is provided in [`CITATION.cff`](CITATION.cff).

> Valovski, V. (2026). *Regional, National and International Datasets from the Statistical Yearbooks of the Kingdom of Bulgaria (1880–1942)* (8.0.0-alpha.2) [Data set]. Zenodo. https://doi.org/10.5281/zenodo.24783494  
> **Zenodo Community (all 3 collections):** https://zenodo.org/communities/bulgaria-statistics
