# CSV, Excel, R, Python and Frictionless Data Guide — DOI #1 (`v8.0.0-alpha.2`)

This guide specifies file formats, encodings, missing-value semantics, Excel workbook layout, and reproducible loading workflows for `bulgaria-statistics-1880-1942` (DOI #1, `1880–1942`, `82` primary CSV tables).

---

## 1. Primary CSV Format (`datasets/0*/*.csv`, 82 files)

- **Encoding and Line Endings:** **UTF-8 with BOM (`utf-8-sig`)**, RFC 4180 comma-separated, Unix LF (`\n`) line endings — so Bulgarian Cyrillic displays properly when double-clicked on modern Excel (Office 365 / 2019+).
- **Variable Names:** Lowercase ASCII `snake_case`, 100% identical across CSV, Excel headers, `datapackage.json`, `codebook_master.csv`, and all `82` SPSS `.sav` files (`0` truncated columns).
- **Missingness and Zero Semantics:** `0` = verified true zero (original GDS/NSI printed `—`); `""` (empty cell) = missing, wartime-interrupted (`1913–1918`), or structurally inapplicable (original printed `.`, `...`, or blank).

---

## 2. Pre-Formatted Microsoft Excel Workbooks (`.xlsx`, 4 Workbooks)

Open the pre-formatted multi-sheet `.xlsx` workbooks directly in this folder:

| Layer | Excel Workbook | Contents |
| :--- | :--- | :--- |
| **Layer 01** | `01_bulgaria_national_time_series_1881_1942.xlsx` | Master Panel (`62 × 245`) + 35 source tables (`36` sheets) |
| **Layer 02** | `02_bulgaria_censuses_and_surveys_1880_1941.xlsx` | `29` censuses, civil society `1932–33`, civil servants `1937`, debt relief `1934`, foreign capital, public debt, army `1930`, budgets and surveys |
| **Layer 03** | `03_bulgaria_regions_1909_1942.xlsx` | IPUMS Okruzi→Oblasti crosswalk + `102` cities `1887–1934` + `9` regional datasets (`11` sheets) |
| **Layer 04** | `04_international_1870_1939.xlsx` | `6` League of Nations comparative tables (`41`-country vital stats, `29`-country life expectancy, `31`-country sectors, `45`-country radios/vehicles, `43`-country trade, `39`-country debt) |

- Missing values are stored as genuine empty Excel cells (`None`), never `"NA"` text or `0`. If older Excel shows garbled Cyrillic on raw CSVs, use **Data → From Text/CSV → File Origin: `65001: Unicode (UTF-8)` → Delimiter: Comma**.

---

## 3. Python (`load_datasets.py`, Pandas and `pyreadstat`)

Run the starter script [`load_datasets.py`](../../../load_datasets.py) from the repository root, or load directly:

```python
import pandas as pd

master = pd.read_csv(
    "datasets/01_national_time_series/bulgaria_master_panel_1881_1942.csv",
    encoding="utf-8-sig",
)
intl = pd.read_csv(
    "datasets/04_international/intl_01_vital_stats_41_countries_1935_1939.csv",
    encoding="utf-8-sig",
)
```

---

## 4. R (`load_datasets.R`, Tidyverse and `haven`)

Run the starter script [`load_datasets.R`](../../../load_datasets.R) from the repository root, or load directly:

```r
library(readr)
library(dplyr)

# Master National Panel (1881-1942)
master <- read_csv("datasets/01_national_time_series/bulgaria_master_panel_1881_1942.csv",
                   locale = locale(encoding = "UTF-8"))

# International Benchmark (41 countries)
intl <- read_csv("datasets/04_international/intl_01_vital_stats_41_countries_1935_1939.csv",
                 locale = locale(encoding = "UTF-8"))

# Crosstabs (use xtabs with frequency count)
hh <- read_csv("datasets/02_censuses_and_surveys/households_01_size_by_class_1934.csv",
               locale = locale(encoding = "UTF-8"))
chisq.test(xtabs(count ~ occupational_status + hh_size, data = hh))
```

---

## 5. Frictionless Data Package (`datapackage.json`), Verification and Checksums (`SHA256SUMS.txt`)

- [`../../../datapackage.json`](../../../datapackage.json) follows **Frictionless Data Package 1.0**, declaring exact field types, `missingValues: [""]`, exact byte sizes, SHA-256 hashes, CC BY 4.0 license, and creator ORCID for all `82` primary CSVs.
- [`../../../SHA256SUMS.txt`](../../../SHA256SUMS.txt) provides Unix-LF cryptographic SHA-256 checksums for all distributed data and metadata artifacts.
- From the repository root (Python 3 standard library only):
```bash
python datasets/verify_all.py
python datasets/audit_integrity.py
```
