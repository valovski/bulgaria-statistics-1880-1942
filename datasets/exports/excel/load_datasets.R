# ==============================================================================
# Statistical Yearbooks of the Kingdom of Bulgaria (1909-1942) - R Quick Loader
# ==============================================================================
# Run from the repository root ("Статистически годишници/").
# Required packages: install.packages(c("readr", "dplyr", "haven"))

library(readr)
library(dplyr)
library(haven)

# 1. Load Master National Panel (1881-1942, 62 years x 218 variables)
# Option A: From canonical CSV (UTF-8)
master_csv <- read_csv(
  "datasets/01_national_time_series/bulgaria_master_panel_1881_1942.csv",
  locale = locale(encoding = "UTF-8"),
  show_col_types = FALSE
)

# Option B: From SPSS .sav (preserves ALL 199 DDI variable & value labels!)
master_spss <- read_sav(
  "datasets/exports/spss/01_bulgaria_master_panel_1881_1942.sav"
)

# 2. Load Subnational Regional Layer + IPUMS Okruzi-to-Oblasti Crosswalk
crosswalk <- read_csv(
  "datasets/03_subnational_regions/region_crosswalk_okruzi_to_oblasti.csv",
  locale = locale(encoding = "UTF-8"),
  show_col_types = FALSE
)
okruzi_vital <- read_csv(
  "datasets/03_subnational_regions/okruzi_02_vital_stats_1909_1928.csv",
  locale = locale(encoding = "UTF-8"),
  show_col_types = FALSE
)
oblasti_vital <- read_csv(
  "datasets/03_subnational_regions/oblasti_01_vital_stats_harmonized_1909_1941.csv",
  locale = locale(encoding = "UTF-8"),
  show_col_types = FALSE
)

# 3. Load International Context (41 countries, secondary League of Nations data)
intl_41 <- read_csv(
  "datasets/04_international_context/intl_01_vital_stats_41_countries_1935_1939.csv",
  locale = locale(encoding = "UTF-8"),
  show_col_types = FALSE
)

# 4. Example Chi-Square test on Aggregated Crosstab (1934 Households by Class)
# CRITICAL: Layer 02 crosstabs store cell counts -> always use xtabs(count ~ ...)
hh_1934 <- read_csv(
  "datasets/02_structural_crosstabs_surveys/households_01_size_by_class_1934.csv",
  locale = locale(encoding = "UTF-8"),
  show_col_types = FALSE
)
tab_hh <- xtabs(count ~ class_position + hh_size, data = hh_1934)
print(chisq.test(tab_hh))

cat("Loaded successfully! Master panel:", nrow(master_csv), "years x", ncol(master_csv), "variables.\n")
