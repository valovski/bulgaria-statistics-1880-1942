* ============================================================================.
* Ready-to-Run SPSS Syntax — Statistical Yearbooks of Bulgaria (v8.0.0)
* Demonstrates WEIGHT BY count, Chi-Square, Cramer's V, and National Correlations
* NOTE: Set SPSS working directory (CD) to datasets/exports/spss/ before running.
* ============================================================================.

* 1. Political Elite (1939/40 Parliament): Education x Candidate vs Elected.
GET FILE='02_parliament_elite_1939_1940.sav'.
WEIGHT BY count.
USE ALL.
COMPUTE filter_edu = (dimension = 'education').
FILTER BY filter_edu.
CROSSTABS
  /TABLES=category BY status
  /FORMAT=AVALUE TABLES
  /STATISTICS=CHISQ PHI
  /CELLS=COUNT COLUMN ROW ASRESID.
FILTER OFF.
WEIGHT OFF.

* 2. Convicted Persons (1941): Crime Group x Occupation (Penal Code vs Special Laws).
GET FILE='02_convicted_occupation_1941.sav'.
WEIGHT BY count.
CROSSTABS
  /TABLES=occupation BY crime_group BY law_type
  /STATISTICS=CHISQ PHI
  /CELLS=COUNT ROW COLUMN ASRESID.
WEIGHT OFF.

* 3. Durkheimian Suicides (1941): Probable Cause x Marital Status (by Outcome & Sex).
GET FILE='02_suicides_cause_marital_1941.sav'.
WEIGHT BY count.
CROSSTABS
  /TABLES=cause BY marital_status BY outcome BY sex
  /STATISTICS=CHISQ PHI
  /CELLS=COUNT ROW COLUMN.
WEIGHT OFF.

* 4. Households & Social Class (1934 Census): Class Position x Children <14.
GET FILE='02_households_children_by_class_1934.sav'.
WEIGHT BY count.
CROSSTABS
  /TABLES=occupational_status BY children_up_to_14
  /STATISTICS=CHISQ PHI
  /CELLS=COUNT ROW ASRESID.
WEIGHT OFF.

* 5. Literacy Transition (1910-1934 Censuses): Residence x Literacy Status by Year.
* CRITICAL: Filter age_scope = 'all_ages' so 1934 (which also has age_8plus) is NOT double-counted!
GET FILE='02_census_literacy_1910_1934.sav'.
WEIGHT BY count.
USE ALL.
COMPUTE filter_all_ages = (age_scope = 'all_ages').
FILTER BY filter_all_ages.
CROSSTABS
  /TABLES=residence BY literacy_status BY census_year
  /STATISTICS=CHISQ PHI
  /CELLS=COUNT ROW.
FILTER OFF.
WEIGHT OFF.

* 6. National Master Panel (1881-1942 — UNWEIGHTED!): Modernization & Demographic Transition.
GET FILE='01_bulgaria_master_panel_1881_1942.sav'.
CORRELATIONS
  /VARIABLES=live_birth_rate_per1000 death_rate_per1000 total_infant_mortality_per1000
             urban_pop_share_pct trade_exports_1000chf budget_war_pct_reg
  /PRINT=TWOTAIL NOSIG
  /MISSING=PAIRWISE.
