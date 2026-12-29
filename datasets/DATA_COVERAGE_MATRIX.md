# Data Coverage Matrix — DOI #1: Statistical Yearbooks of the Kingdom of Bulgaria (`1880–1942`, `v8.0.0-alpha.2`)

Structured reference for **all 82 primary CSV tables** in the Kingdom of Bulgaria Statistical Yearbooks collection (`1880–1942`), organized into four unit-of-analysis layers: a 62-year National Master Panel (`62 × 245`) plus 35 annual thematic tables (`Layer 01`), 29 censuses and special surveys (`Layer 02`), 11 regional and urban tables covering 102 cities, 16 Okruzi, and 7/8 Oblasti (`Layer 03`), and 6 secondary League of Nations comparative tables (`Layer 04`). For the explicit registry of included and excluded sections across all 23 Yearbooks and the variable-level source map of all 245 Master Panel columns, see [`PROVENANCE_AND_EXCLUSIONS.md`](PROVENANCE_AND_EXCLUSIONS.md) and [`master_panel_provenance.csv`](master_panel_provenance.csv).

---

## Layer 01: National Time Series (`01_national_time_series/` — 36 CSV Files)
*Unit of analysis: **Bulgaria × Year** | Provenance tier: **Primary national (`primary_national`)** | SPSS: **Do NOT use `WEIGHT BY`***

| Domain (CESSDA) | File | Years Covered | Rows × Cols | Source | Key Caveats / Gaps |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **Master Panel** | `bulgaria_master_panel_1881_1942.csv` | **1881–1942** | **62 × 245** | Compiled from Layer 01 annual series | Includes `flag_territorial_change`; 1941–42 culture/comms/schools include WWII-administered territories (`flag=1`) |
| Demography | `tables/demography_01_population_1881_1942.csv` | **1881–1942** | 62 × 16 | `1942_Г34`, p. 21 | 6 territorial regimes (`97,985.1` → `110,842.0 km²`, excluding 1941–42 WWII territories) |
| Demography | `tables/demography_02_vital_stats_national_1890_1941.csv` | **1890–1941** | 45 × 30 | `1942_Г34`, pp. 92–93 | Marriages, births, deaths, natural increase (wartime spikes 1913, 1918) |
| Demography | `tables/demography_03_vital_stats_urban_rural_1913_1941.csv` | **1913–1941** | 58 × 15 | `1942_Г34`, p. 94 | Urban vs. Rural vital events and rates |
| Demography | `tables/demography_04_infant_mortality_1912_1941.csv` | **1912–1941** | 60 × 17 | `1942_Г34`, p. 128 | By sex and urban/rural; wartime gaps 1913–1917 |
| Demography | `tables/demography_05_suicides_1900_1941.csv` | **1900–1941** | 36 × 16 | `1942_Г34`, p. 817 | Completed suicides and attempts by sex |
| Demography | `tables/demography_06_divorces_orthodox_1926_1941.csv` | **1926–1941** | 16 × 9 | `1942_Г34`, p. 106 | **Orthodox Christian population only** (ecclesiastical courts) |
| Demography | `tables/demography_07_external_migration_1931_1941.csv` | **1931–1941** | 456 × 11 | `1942_Г34`, p. 136 | 11 countries × sex × annual 1937–41, 5-year averages and 12 months of 1941 |
| Public Health | `tables/health_01_public_health_1936_1941.csv` | **1936–1941** | 6 × 34 | `1942_Г34`, pp. 142, 143, 150 | Physicians, dentists, feldshers, midwives, TB beds, 8 acute infectious diseases (1939 feldshers print quirk `+10`) |
| Infrastructure | `tables/infra_01_transport_comms_1888_1941.csv` | **1888–1941** | 18 × 22 | `1942_Г34`, pp. 487, 502, 504, 506 | Railway km (`1888–1940`), posts, telephones, telegraphs, radio (`1941` incl. WWII territories, `flag=1`) |
| Economy | `tables/economy_01_wages_1895_1941.csv` | **1895–1941** | 47 × 10 | `1942_Г34`, p. 427 | **Nominal leva** (gold lev through 1912; paper lev after 1919) |
| Economy | `tables/economy_02_cost_of_living_1929_1941.csv` | **1929–1941** | 13 × 21 | `1942_Г34`, p. 587 | Cost-of-living indices (`1929=100` and `1939=100`) |
| Economy | `tables/economy_03_crop_yields_1896_1940.csv` | **1896–1940** | 41 × 28 | `1942_Г34`, p. 264 | Mean crop yields (**kg/ha**); winter/spring/combined wheat, rye, maslin, barley; rice `flag_rice_paddy_from_1935` |
| Economy | `tables/economy_04_consumption_1911_1940.csv` | **1911–1940** | 25 × 47 | `1942_Г34`, pp. 600–601 | Per-capita food and commodity consumption |
| Economy / State | `tables/economy_05_state_budget_1914_1941.csv` | **1914, 1936–1941** | 112 × 8 | `1942_Г34`, pp. 664–665 | State expenditure across 13 ministries (War 47.5% in 1941 vs. Education 8.6%) |
| Economy | `tables/economy_06_foreign_trade_1891_1941.csv` | **1891–1941** | 51 × 12 | `1942_Г34`, p. 513 | Imports/exports in **leva and Swiss francs** (inflation-robust series) |
| Economy | `tables/economy_06b_foreign_trade_partners_1937_1941.csv` | **1937–1941** | 70 × 9 | `1942_Г34`, pp. 514–515 | 12 major trading partners (Germany 71.5% imports / 70.5% exports in 1941) |
| Economy | `tables/economy_07_cooperatives_1938_1941.csv` | **1938–1941** | 28 × 9 | `1942_Г34`, p. 628 | 6 cooperative groups (`3,923` societies / `1.30M` members in 1941) |
| Economy / Finance | `tables/economy_08_bankruptcies_protests_1927_1941.csv` | **1927–1941** | 15 × 7 | `1942_Г34`, pp. 792–793 | Protested bills (`1927–1941`, peak 1930) and bankruptcies (`1934–1941`) |
| Economy / Finance | `tables/economy_09_exchange_rates_money_supply_1911_1941.csv` | **1911–1941** | 31 × 19 | `1942_Г34`, pp. 605–607 | BNB FX rates (CHF, USD, GBP, RM, FRF) and banknotes/coins in circulation |
| Economy / Prices | `tables/economy_10_wholesale_prices_rents_1914_1941.csv` | **1914, 1929–1941** | 14 × 39 | `1942_Г34`, pp. 585, 590–591 | Wholesale price indices, terms of trade and urban housing rents (`1` print quirk) |
| Economy / Energy | `tables/economy_11_coal_electricity_1896_1941.csv` | **1896–1941** | 46 × 27 | `1942_Г34`, pp. 154, 416–417 | Coal extraction (state/private) and electricity generation (`1` print quirk) |
| Labor | `tables/labor_01_strikes_1922_1936.csv` | **1922–1936** | 15 × 28 | `1931` pp. 252–253; `1935` pp. 180–181; `1942` | `1924 = 0`; **post-1936 = 0 due to state ban on strikes** |
| Labor | `tables/labor_02_work_accidents_1937_1941.csv` | **1937–1941** | 9 × 15 | `1942_Г34`, p. 441 | Industrial work accidents (with and without BDZ railways), lost wages, outcome |
| Labor | `tables/labor_03_industrial_wages_sex_age_1937_1941.csv` | **1937–1941** | 5 × 23 | `1942_Г34`, pp. 418, 420, 425–426 | Industrial wages disaggregated by sex and adult/minor age groups |
| State / Welfare | `tables/state_01_pensions_social_insurance_1926_1941.csv` | **1926–1941** | 16 × 41 | `1942_Г34`, pp. 718, 721 | State pensions and Public Insurance Fund (`FOO`) |
| State / Labor | `tables/state_02_compulsory_labor_service_1926_1939.csv` | **1926–1939** | 14 × 26 | `1942_Г34`, pp. 450–452 | Regular Compulsory Labor Service (*Trudova povinnost*, `1` print quirk) |
| Education | `tables/education_01_schools_1931_1942.csv` | **1931/32–1941/42** | 33 × 15 | `1942_Г34`, p. 729 | Schools, teachers, and pupils by educational level |
| Education (Hist.) | `tables/education_01b_schools_historical_1911_1931.csv` | **1911/12, 1920/21–1930/31** | 12 × 33 | `1931_Г23` p. 457 + `1935_Г27` p. 416 | Historical schools, regular teachers, and pupils back to 1911/12 (integrated in Master Panel) |
| Education | `tables/education_02_sofia_university_1931_1942.csv` | **1931/32–1941/42** | 132 × 14 | `1942_Г34`, p. 750 | 7 faculties × sex + prior occupation (`1941/42` provisional) |
| Culture and Media | `tables/culture_01_periodicals_press_1938_1941.csv` | **1938–1941** | 164 × 10 | `1942_Г34`, pp. 766–767 | Newspapers and journals by language, periodicity, 19 subjects, 8 Oblasti |
| Culture and Media | `tables/culture_02_books_1939_1941.csv` | **1939–1941** | 48 × 30 | `1942_Г34`, p. 768 | Book publications across 13 subjects (incl. Sociology) × translations and foreign languages |
| Culture and Media | `tables/culture_03_theaters_1937_1942.csv` | **1937/38–1941/42** | 33 × 25 | `1942_Г34`, p. 769 | Theaters by type (`1941/42` incl. WWII territories, `flag=1`) |
| Politics | `tables/politics_01_elections_1903_1940.csv` | **1903–1940** | 15 × 22 | `1942_Г34`, p. 776 | Registered voters, ballots cast, electoral turnout |
| Justice | `tables/justice_01_crime_1921_1941.csv` | **1921–1941** | 105 × 22 | `1942_Г34`, pp. 796–797 | Convictions by offense group and judicial lag |
| Justice | `tables/justice_02_prisons_1941.csv` | **31 Dec 1941** | 24 × 18 | `1942_Г34`, pp. 814–815 | 24 prisons (`N = 7,143`, incl. Skopje `flag=1`) by sentence type, sex, age |

---

## Layer 02: Censuses and Surveys (`02_censuses_and_surveys/` — 29 CSV Files)
*Unit of analysis: **Census / Social Category** | SPSS: **Apply `WEIGHT BY count.` on frequency crosstabs (see `README_SPSS.md`)** | Never merge directly into the annual panel.*

| Domain | File | Years | Rows × Cols | Source | Notes |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Censuses | `census_01_literacy_1910_1934.csv` | **1910–1934** | 60 × 7 | `1942_Г34`, p. 35 | Literacy × sex × urban/rural (incl. 1934 excluding ages 0–7) |
| Censuses (Ethnicity) | `census_01b_literacy_by_nationality_1910_1926.csv` | **1910, 1920, 1926** | 33 × 24 | `1936_Г28`, p. 30 | Literacy across **11 nationalities × sex × urban/rural** |
| Censuses | `census_02_ethnicity_religion_1887_1926.csv` | **1887–1926** | 100 × 12 | `1931_Г23`, pp. 32 and 34 | 7 religions (`1887–1926`) and 16 nationalities (`1910–1926`); omitted from Yearbooks after 1938 |
| Censuses | `census_03_age_urbanization_1880_1934.csv` | **1880–1934** | 90 × 15 | `1942_Г34`, pp. 20 and 42 | 10 urbanization censuses (`1880–1934`) and 5-year age pyramids (`1910–1934`) |
| Civil Society | `civil_society_01_unions_associations_1932_1933.csv` | **1932/1933** | 156 × 17 | `1934_Г26`, pp. 372–377 | Pre-19 May 1934 coup civic, professional, and trade unions (`1` print quirk) |
| Demography / Suicides | `demography_01_suicides_cause_residence_1941.csv` | **1941** | 156 × 7 | `1942_Г34`, p. 819 | Police-recorded probable causes × urban/rural × sex |
| Demography / Suicides | `demography_02_suicides_cause_marital_1941.csv` | **1941** | 208 × 7 | `1942_Г34`, p. 821 | Police-recorded probable causes × marital status × sex |
| Demography / Suicides | `demography_03_suicides_religion_nationality_1941.csv` | **1929–1941** | 20 × 19 | `1942_Г34`, p. 830 | Suicides by religion and state-classified nationality |
| Demography / Literacy | `demography_04_newlywed_literacy_1906_1941.csv` | **1906–1941** | 12 × 14 | `1942_Г34`, p. 104 | Newlywed literacy rates by sex and urban/rural |
| Land Inequality | `economy_01_land_inequality_farms_1934.csv` | **1934** | 32 × 12 | `1942_Г34`, p. 190 | `N = 884,869` farms × 16 size brackets × urban/rural (Land Gini = `0.4587`) |
| Debt Relief | `economy_02_debt_relief_profession_1934.csv` | **1934 / 1939** | 14 × 12 | `1942_Г34`, p. 626 | Amortization Fund (*Pogasitelna kasa*) debtor relief by profession |
| Foreign Capital | `economy_03_foreign_capital_joint_stock_1937_1941.csv` | **1937–1941** | 24 × 18 | `1942_Г34`, p. 647 | Foreign capital in joint-stock companies by source country |
| Public Debt | `economy_04_public_debt_schedule_1911_1942.csv` | **1911–1942** | 32 × 14 | `1942_Г34`, pp. 684–687 | External and internal public debt schedule |
| Social Stratification | `households_01_size_by_class_1934.csv` | **1934** | 451 × 8 | `1942_Г34`, p. 33 | `N = 1,284,993` households × economic branch × social class × size |
| Social Stratification | `households_02_children_by_class_1934.csv` | **1934** | 287 × 7 | `1942_Г34`, p. 33 | `N = 1,284,993` households × number of children `<15` |
| Social Stratification | `households_03_budgets_by_class_1927_1928.csv` | **1927–1928** | 1056 × 17 | `1931_Г23`, pp. 346–349 | 173 civil-servant vs. 93 worker households × 8 income groups × 54 items |
| Housing | `housing_01_buildings_1910_1934.csv` | **1910–1934** | 72 × 8 | `1942_Г34`, p. 456 | Buildings (`1.25M → 2.04M`) across 9 functional types × urban/rural |
| Culture / Class | `culture_01_radio_subscribers_class_1941.csv` | **1941** | 108 × 9 | `1942_Г34`, p. 504 | `N = 109,367` radio subscribers across 17 cities + rest × 6 social classes |
| Labor / Artisans | `labor_01_artisans_census_1936.csv` | **1936** | 26 × 8 | `1942_Г34`, pp. 72–73 | `N = 71,823` independent artisans by education and nationality × sex |
| Labor / Employees | `labor_02_private_employees_1936.csv` | **1936** | 140 × 10 | `1942_Г34`, pp. 90–91 | `N = 15,326` private-enterprise employees across 10 roles × education × sex |
| State / Civil Service | `labor_03_civil_servants_pension_census_1937.csv` | **1937** | 18 × 13 | `1942_Г34`, p. 79 | Civil servants pension census (`N = 138,126`) by salary bracket × education |
| Military | `military_01_army_gendarmerie_1930.csv` | **1930** | 12 × 9 | `1931_Г23`, p. 445 | Army, gendarmerie, and border guard staffing |
| State / Civil Service | `state_01_civil_service_ministries_1941_1942.csv` | **1941–1942** | 19 × 9 | `1942_Г34`, pp. 650–651 | Civil service headcount and payroll by ministry |
| Political Sociology | `politics_01_parliament_elite_1939_1940.csv` | **1939–1940** | 364 × 7 | `1942_Г34`, p. 779 | XXV National Assembly candidates and elected deputies |
| Political Sociology | `politics_02_parliament_elites_1899_1931.csv` | **1899–1931** | 882 × 8 | `1931_Г23`, pp. 452–454 | 14 National Assemblies (`X–XXIII ONS`) by party, occupation, education |
| Political Sociology | `politics_03_parliament_elites_harmonized_1899_1940.csv` | **1899–1940** | 16 × 12 | `1931` pp. 453–454 + `1942` p. 779 | Harmonized 16 National Assemblies (`X–XXV ONS`) |
| Criminology | `justice_01_convicted_occupation_1941.csv` | **1941** | 180 × 7 | `1942_Г34`, pp. 804–805 | Convicted persons by economic branch/occupation × offense × sex |
| Criminology | `justice_02_convicted_nationality_1941.csv` | **1941** | 96 × 7 | `1942_Г34`, p. 805 | Convicted persons by state-classified nationality |
| Criminology | `justice_03_convicted_recidivism_1941.csv` | **1941** | 12 × 9 | `1942_Г34`, p. 805 | Convicted persons by recidivism status × sex |

---

## Layer 03: Regional and Urban Data (`03_regions/` — 11 CSV Files)
*Unit of analysis: **City / Okrug (`pre-1934`) / Oblast (`1934–1942`) × Period/Year** | Standard: **IPUMS Geographic Harmonization / Eurostat NUTS***

| Domain | File | Years | Administrative System | Rows × Cols | Source |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Geographic Crosswalk** | `region_crosswalk_okruzi_to_oblasti.csv` | **1909–1942** | `okrug` → `oblast` (`1934` and `1941`) | 19 × 11 | `1931` pp. 22–23 + `1942` pp. 22–23 |
| Urban Population | `cities_01_urban_population_1887_1934.csv` | **1887–1934/41** | 102 Bulgarian cities (6 censuses) | 102 × 12 | `1942_Г34`, pp. 27–28 |
| Population (Okruzi) | `okruzi_01_population_density_1920_1926.csv` | **1920, 1926** | `okrug_1909_1933` (16 Okruzi) | 16 × 13 | `1931_Г23`, pp. 22–23 |
| Demography (Okruzi) | `okruzi_02_vital_stats_1909_1928.csv` | **1909–1928** (3 periods) | `okrug_1909_1933` (16 Okruzi) | 43 × 20 | `1931_Г23`, pp. 60, 73, 91 |
| Socioeconomic Profile (Okruzi) | `okruzi_03_socioeconomic_profile_1926_1930.csv` | **1926–1930** | `okrug_1909_1933` (16 Okruzi) | 16 × 45 | `1931_Г23`, pp. 22–23, 70, 125, 238, 440–441, 497, 499, 576–577 |
| Demography (Oblasti) | `oblasti_01_vital_stats_harmonized_1909_1941.csv` | **1909–1941** (32-yr harm.) | `oblast_1934_1940` / `1941_1942` (7/8 Oblasti) | 22 × 19 | `1942_Г34`, pp. 97, 114, 125 |
| Regional Profile (Oblasti) | `oblasti_02_health_elections_crime_1939_1941.csv` | **1934–1941** | `oblast_1934_1941` (7/8 Oblasti) | 8 × 21 | `1942_Г34`, pp. 24, 150, 777, 799 |
| Complete Profile (Oblasti) | `oblasti_03_population_taxes_divorces_1926_1941.csv` | **1926–1941** | `oblast_1934_1941` (7/8 Oblasti + per-capita) | 8 × 47 | `1936_Г28` pp. 18–19 + `1942_Г34` pp. 106, 142, 150, 667–668, 761, 770, 777, 799 |
| Annual Tax Panel (Oblasti) | `oblasti_04_taxes_panel_1937_1941.csv` | **1937–1941** (5 yrs) | `oblast_1934_1941` (+ Sofia City separate) | 41 × 19 | `1942_Г34`, pp. 667–668 |
| Culture (Oblasti) | `culture_01_chitalishta_by_region_1939_1941.csv` | **1939–1941** (founded `≤1870+`) | `oblast_1941_1942` (11 Oblasti, `flag_wwii`) | 28 × 31 | `1942_Г34`, p. 761 |
| Culture (Oblasti) | `culture_02_cinemas_by_region_1939_1941.csv` | **1939–1941** | `oblast_1941_1942` (11 Oblasti, `flag_wwii`) | 21 × 23 | `1942_Г34`, p. 770 |

---

## Layer 04: International Comparative Tables (`04_international/` — 6 CSV Files)
*Unit of analysis: **Country × Year/Period** | Provenance tier: **Secondary compiled (`secondary_compiled` — League of Nations via GDS `1941_Г33`)***

| Domain | File | Years | Scope | Rows × Cols | Source |
| :--- | :--- | :--- | :--- | :---: | :--- |
| Demography (Intl.) | `intl_01_vital_stats_41_countries_1935_1939.csv` | **1935–1939** (USSR: 1926–28) | **41 countries/territories** (5 continents) | 123 × 23 | `1941_Г33`, pp. 830–833 |
| Life Expectancy | `intl_02_life_expectancy_29_countries_1870_1937.csv` | **1870–1937** (3 eras) | **29 countries/regions** by sex | 66 × 12 | `1941_Г33`, p. 835 |
| Economic Sectors | `intl_03_active_pop_sectors_1910_1934.csv` | **1910–1934** | **31 countries** (Agriculture / Industry / Trade %) | 57 × 19 | `1941_Г33`, p. 829 |
| Modernization (Radio/Auto) | `intl_04_radios_motor_vehicles_1936_1938.csv` | **1936–1938** | **45 countries** (radios and motor vehicles per 1,000) | 45 × 21 | `1941_Г33`, pp. 850, 853 |
| Foreign Trade | `intl_05_foreign_trade_43_countries_1934_1940.csv` | **1934–1940** | **43 countries** (imports, exports, balance) | 43 × 22 | `1941_Г33`, p. 861 |
| Public Debt | `intl_06_public_debt_39_countries_1938_1940.csv` | **1938–1940** | **39 countries** (`1` print quirk) | 39 × 15 | `1941_Г33`, p. 871 |
