# Excel, R, and Python — Quick-Start Loading Guide

## Microsoft Excel (`v8.0.0` — all 82 canonical CSVs)
- **Recommended:** Open the pre-formatted multi-sheet `.xlsx` workbooks directly in this folder:
  - `01_bulgaria_national_time_series_1881_1942.xlsx` (Master Panel 62 × 246 + 35 source tables = 36 sheets)
  - `02_bulgaria_structural_crosstabs_1880_1941.xlsx` (29 censuses, civil society 1932–33, civil servants 1937, debt relief 1934, foreign capital, public debt, army 1930, budgets & surveys)
  - `03_bulgaria_subnational_regions_1909_1942.xlsx` (IPUMS Okruzi→Oblasti crosswalk + 102 cities 1887–1934 + 9 regional datasets = 11 sheets)
  - `04_international_context_1870_1939.xlsx` (41-country vital stats, 29-country life expectancy, 31-country economic sectors, 45-country radios/vehicles, 43-country foreign trade & 39-country public debt = 6 sheets)
- **Opening raw `.csv` files in Excel:** All CSV files use **UTF-8 with BOM (`utf-8-sig`)** so Bulgarian Cyrillic displays properly when double-clicked on modern Excel (Office 365 / 2019+). If older Excel shows garbled Cyrillic, use **Data → From Text/CSV → File Origin: `65001: Unicode (UTF-8)` → Delimiter: Comma**.

## R (Tidyverse + `haven` for SPSS `.sav` labels)
Run the ready-to-use starter script [`load_datasets.R`](./load_datasets.R) from the repository root, or load directly:
```r
library(readr)
library(dplyr)

# Master National Panel (1881-1942)
master <- read_csv("datasets/01_national_time_series/bulgaria_master_panel_1881_1942.csv",
                   locale = locale(encoding = "UTF-8"))

# International Benchmark (41 countries)
intl <- read_csv("datasets/04_international_context/intl_01_vital_stats_41_countries_1935_1939.csv",
                 locale = locale(encoding = "UTF-8"))

# Crosstabs (use xtabs with frequency count)
hh <- read_csv("datasets/02_structural_crosstabs_surveys/households_01_size_by_class_1934.csv",
               locale = locale(encoding = "UTF-8"))
chisq.test(xtabs(count ~ class_position + hh_size, data = hh))
```

## Python (Pandas)
Run the ready-to-use starter script [`load_datasets.py`](./load_datasets.py) from the repository root, or load directly:
```python
import pandas as pd

master = pd.read_csv(
    "datasets/01_national_time_series/bulgaria_master_panel_1881_1942.csv",
    encoding="utf-8-sig"
)

intl = pd.read_csv(
    "datasets/04_international_context/intl_01_vital_stats_41_countries_1935_1939.csv",
    encoding="utf-8-sig"
)
```

## Reproducible Verification (Zero Dependencies)
From the repository root, run with standard Python 3 (stdlib only):
```bash
python datasets/verify_all.py
```
