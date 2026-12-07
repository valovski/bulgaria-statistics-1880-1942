"""
Statistical Yearbooks of the Kingdom of Bulgaria (1909-1942) - Python Quick Loader
Run from the repository root. Requires: pandas (optional: pyreadstat for .sav labels).
"""
from pathlib import Path
import pandas as pd

DATASETS = Path("datasets")

# 1. Master National Panel (62 years x 218 variables)
master = pd.read_csv(
    DATASETS / "01_national_time_series" / "bulgaria_master_panel_1881_1942.csv",
    encoding="utf-8-sig",
)

# 2. Subnational Regional Layer + IPUMS Crosswalk
crosswalk = pd.read_csv(
    DATASETS / "03_subnational_regions" / "region_crosswalk_okruzi_to_oblasti.csv",
    encoding="utf-8-sig",
)
okruzi_vital = pd.read_csv(
    DATASETS / "03_subnational_regions" / "okruzi_02_vital_stats_1909_1928.csv",
    encoding="utf-8-sig",
)
oblasti_vital = pd.read_csv(
    DATASETS / "03_subnational_regions" / "oblasti_01_vital_stats_harmonized_1909_1941.csv",
    encoding="utf-8-sig",
)

# 3. International Context (41 countries, secondary League of Nations data)
intl_41 = pd.read_csv(
    DATASETS / "04_international_context" / "intl_01_vital_stats_41_countries_1935_1939.csv",
    encoding="utf-8-sig",
)

# 4. Example Crosstab (1934 Households by Class) - weight by `count`
hh_1934 = pd.read_csv(
    DATASETS / "02_structural_crosstabs_surveys" / "households_01_size_by_class_1934.csv",
    encoding="utf-8-sig",
)
ct = hh_1934.pivot_table(index="class_position", columns="hh_size", values="count", aggfunc="sum", fill_value=0)

print(f"Master panel: {master.shape[0]} years x {master.shape[1]} variables")
print(f"International 41 countries: {len(intl_41)} rows")
print(f"1934 Households contingency table shape: {ct.shape}")
