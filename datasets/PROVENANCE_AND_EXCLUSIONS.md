# Provenance, Selection & Exclusion Registry (`PROVENANCE_AND_EXCLUSIONS.md`, v8.0.0)

> **Selection Criteria & AI-Assisted Triage Disclosure:** Table selection followed a curated thematic triage of the complete 23-volume catalog (`../catalog.csv`, `../archive_toc_inventory.csv`, and section-level reviews across `1909–1942`) prioritizing high-utility variables for quantitative sociology, historical demography, and economic history. An LLM assisted in screening tables of contents to identify high-value gaps, with final inclusion/exclusion decisions reviewed by the curator. This registry documents all inclusions and exclusions explicitly so researchers can locate any omitted administrative tables directly in the NSI Digital Library.

This registry documents explicitly **(1) which volumes and pages of the 23-volume archival corpus were extracted**, **(2) which sections and volumes were deliberately excluded and why**, **(3) which gaps originate in the primary NSI PDFs themselves**, and **(4) the exact source or derivation formula of all 82 canonical CSV tables and all 246 Master Panel variables** (paired with the machine-readable table [`master_panel_provenance.csv`](master_panel_provenance.csv)).

---

## 1. Archival Corpus Coverage — All 23 Volumes (`1909–1942`)

Following the **Latest-Vintage Principle** (*Maddison Project / OECD / Clio Infra*), longitudinal series were extracted from the latest revised retrospective publication (`1942_Г34` as primary backbone), supplemented by earlier volumes only where tables were discontinued, reorganized, censored, or missing from the scanned 1942 PDF. Thus **6 volumes** serve as direct numerical sources, while the other **17 earlier volumes** are superseded retrospectively (their full bibliographic metadata and NSI URLs remain preserved in `../catalog.csv`).

| # | Volume Folder | Data Years | PDF Pages | Extraction Status | Direct CSVs | Role / Reason |
| :-: | :--- | :--- | ---: | :--- | :-: | :--- |
| 1 | `1909_Г01_Статистически_годишник` | 1908 | 557 | Cataloged only (superseded) | 0 | Earlier vintage; annual national and regional series superseded retrospectively by revised tables in `1931_Г23`–`1942_Г34`. |
| 2 | `1910_Г02_Статистически_годишник` | 1909 | 612 | Cataloged only (superseded) | 0 | Earlier vintage; annual national and regional series superseded retrospectively by revised tables in `1931_Г23`–`1942_Г34`. |
| 3 | `1911_Г03_Статистически_годишник` | 1910-1911 | 627 | Cataloged only (superseded) | 0 | Earlier vintage; annual national and regional series superseded retrospectively by revised tables in `1931_Г23`–`1942_Г34`. |
| 4 | `1912_Г04_Статистически_годишник` | 1911-1912 | 570 | Cataloged only (superseded; TOC visually verified) | 0 | No embedded OCR text layer; bilingual TOC (pp. 7–13) visually verified directly from rendered PNGs — standard Yearbook structure whose retrospective series are covered via `1931_Г23` and `1942_Г34`. |
| 5 | `1913-1922_Г05-14_Статистически_годишник` | 1913-1922 | 817 | Cataloged only (superseded) | 0 | Earlier vintage; annual national and regional series superseded retrospectively by revised tables in `1931_Г23`–`1942_Г34`. |
| 6 | `1923-1924_Г15-16_Статистически_годишник` | 1923-1924 | 695 | Cataloged only (superseded) | 0 | Earlier vintage; annual national and regional series superseded retrospectively by revised tables in `1931_Г23`–`1942_Г34`. |
| 7 | `1925_Г17_Статистически_годишник` | 1925 | 587 | Cataloged only (superseded) | 0 | Cataloged from NSI Publications Portal (`God1925.pdf`); annual series superseded retrospectively by `1931_Г23`, `1935_Г27`, and `1942_Г34`. |
| 8 | `1926_Г18_Статистически_годишник` | 1926 | 631 | Cataloged only (superseded) | 0 | Earlier vintage; annual national and regional series superseded retrospectively by revised tables in `1931_Г23`–`1942_Г34`. |
| 9 | `1927_Г19_Статистически_годишник` | 1927 | 569 | Cataloged only (superseded) | 0 | Earlier vintage; annual national and regional series superseded retrospectively by revised tables in `1931_Г23`–`1942_Г34`. |
| 10 | `1928_Г20_Статистически_годишник` | 1928 | 531 | Cataloged only (superseded) | 0 | Earlier vintage; annual national and regional series superseded retrospectively by revised tables in `1931_Г23`–`1942_Г34`. |
| 11 | `1929-1930_Г21-22_Статистически_годишник` | 1929-1930 | 531 | Cataloged only (superseded) | 0 | Earlier vintage; annual national and regional series superseded retrospectively by revised tables in `1931_Г23`–`1942_Г34`. |
| 12 | `1931_Г23_Статистически_годишник` | 1930 | 686 | **Extracted directly** | 9 | Complete pre-1934 16-Okruzi tables, 1887–1926 ethnicity/religion (pp. 32, 34), 1927–28 household budgets (pp. 346–349), 1899–1931 parliamentary elites (pp. 452–454), 1930 Army/Gendarmerie/Border Guard staffing (p. 445, discontinued after 1931), 1911/12–1929/30 education (p. 457), and 1922–1925 strikes (pp. 252–253). |
| 13 | `1932_Г24_Статистически_годишник` | 1931 | 633 | Cataloged only (superseded) | 0 | Earlier vintage; annual national and regional series superseded retrospectively by revised tables in `1931_Г23`–`1942_Г34`. |
| 14 | `1933_Г25_Статистически_годишник` | 1932 | 643 | Cataloged only (superseded) | 0 | Earlier vintage; annual national and regional series superseded retrospectively by revised tables in `1931_Г23`–`1942_Г34`. |
| 15 | `1934_Г26_Статистически_годишник` | 1933 | 489 | **Extracted directly** | 1 | 156 named trade unions, professional, cultural, refugee & sports associations (`1932/1933`, pp. 372–377) — last survey published before the May 19, 1934 coup banned independent associations. |
| 16 | `1935_Г27_Статистически_годишник` | 1934 | 567 | **Extracted directly** | 0 | Revised 1925/26–1930/31 historical education series (p. 416) and 1926–1931 labor strikes (pp. 180–181). |
| 17 | `1936_Г28_Статистически_годишник` | 1935 | 643 | **Extracted directly** | 0 | Final revised 1934/1926 Oblast census population & area (pp. 18–19) and 1910–1926 literacy by 11 nationalities (p. 30). |
| 18 | `1937_Г29_Статистически_годишник` | 1936 | 719 | Cataloged only (superseded) | 0 | Earlier vintage; annual national and regional series superseded retrospectively by revised tables in `1931_Г23`–`1942_Г34`. |
| 19 | `1938_Г30_Статистически_годишник` | 1937 | 875 | Cataloged only (superseded) | 0 | Earlier vintage; annual national and regional series superseded retrospectively by revised tables in `1931_Г23`–`1942_Г34`. |
| 20 | `1939_Г31_Статистически_годишник` | 1938 | 881 | Cataloged only (superseded) | 0 | Earlier vintage; annual national and regional series superseded retrospectively by revised tables in `1931_Г23`–`1942_Г34`. |
| 21 | `1940_Г32_Статистически_годишник` | 1939 | 903 | Cataloged only (superseded) | 0 | Earlier vintage; annual national and regional series superseded retrospectively by revised tables in `1931_Г23`–`1942_Г34`. |
| 22 | `1941_Г33_Статистически_годишник` | 1940 | 927 | **Extracted directly** | 0 | Complete *Aperçu international* (pp. 829–853), replacing scanned pages missing from `1942_Г34`. |
| 23 | `1942_Г34_Статистически_годишник` | 1941 | 889 | **Extracted directly** | 22 | Primary retrospective backbone (`1880–1942` national series, 1934–1941 crosstabs, 7/8 Oblasti); note scanned pp. 833–894 missing. |

---

## 2. Selection & Exclusion Registry by Archival Domain (`11,461` TOC Entries)

The archival finding aid `../archive_toc_inventory.csv` indexes all **11,461** table-of-contents entries across the 22 OCR volumes (extracted from the bilingual French `Table des matières`). The table below records explicitly what was included and what was deliberately excluded in each domain:

| CESSDA Domain | TOC Entries | Included in This Release (82 CSVs) | Deliberately Excluded (Out of Scope / Redundant) |
| :--- | ---: | :--- | :--- |
| **Demography & Vital** | 2,212 | National population (`1881–1942`), national & urban/rural vital rates (`1890–1941`), infant mortality (`1912–1941`), suicides (`1900–1941` & `1941` causes), Orthodox divorces (`1926–1941`), external migration (`1931–1941`), censuses (`1880–1934`, literacy incl. 11 nationalities, ethnicity/religion `1887–1926`, age/urbanization, 1934 households), 16 Okruzi & 7/8 Oblasti vital stats and populations. | Detailed single-year tables by okoliya (district), monthly marriage/birth breakdowns for pre-1941 years, single-year causes of death by detailed medical code, and redundant earlier-vintage printings superseded by `1942_Г34`. |
| **Finance & Credit** | 1,908 | State budget revenues & expenditures by ministry (`1914`, `1936–1941`), cooperatives (`1938–1941`), protested bills & bankruptcies (`1927–1941`), 16-Okruzi departmental budgets (`1929/30`), and 5-year Oblasti Turnover & Patente tax panel (`1937–1941`). | Individual balance sheets of BNB, BZKBank, private/popular banks, municipal budgets by town, detailed excise/stamp-duty tariff schedules, and public debt bond-by-bond tables. |
| **Agriculture & Forestry** | 1,154 | National crop yields (`1896–1940`, winter/spring/combined), 1934 private farm-size distribution (`N = 884,869`, Land Gini `0.4587`), and 16-Okruzi agrarian structure (`1926`: farms, area, permanent agrarian labor). | Detailed crop acreage/production by okoliya, livestock counts by age/sex/breed, veterinary epizootics, forestry timber yields, sericulture/apiculture, and hunting statistics. |
| **Industry & Labor** | 993 | Daily wages of unskilled workers & masons (`1895–1941`), labor strikes (`1922–1936`), work accidents (`1937–1941`), 1936 artisans census, 1936 private-sector employees census, and 16-Okruzi encouraged factories (`1929`). | Detailed factory output by individual industrial branch/commodity, mining production by individual mine, electric power plant technical capacity, and monthly labor-exchange placement tables. |
| **Transport & Comms** | 988 | National railways (`1888–1940`), postal stations & letters, telegrams, telephone subscribers (`1929–1941`), and radio broadcasting revenues/subscribers (`1936–1941`). | Station-by-station railway passenger/freight traffic, Danube & Black Sea port shipping manifests by flag/tonnage, road construction by kilometer, and individual post-office logs. |
| **Education** | 975 | National schools, teachers & students (`1911/12` & `1920/21–1941/42`) and Sofia University enrolled & graduated students by faculty & sex (`1931/32–1941/42`). | Detailed breakdowns by individual vocational/foreign/minority school types, municipal school budgets, exam pass rates by subject, and okoliya-level school counts. |
| **Culture & Media** | 676 | Periodicals & press (`1938–1941`), book publishing by subject & language (`1939–1941`), theaters (`1937/38–1941/42`), radio subscribers by social class & city (`1941`), regional chitalishta & cinemas (`1939–1941`), and 16-Okruzi chitalishta (`1928–1929`). | Individual library book-loan breakdowns, museum visitor logs, and municipal theater inventories. |
| **Geography & Climate** | 434 | Official state territorial areas (`1881–1942`) and subnational Okruzi/Oblasti surface areas (`km²`). | All meteorological, hydrological, and geophysical series (monthly temperature, precipitation, barometric pressure, wind, river levels, earthquakes) — excluded as physical-science data outside socioeconomic scope. |
| **Justice & Crime** | 423 | National crimes by category & judicial lag (`1921–1941`), 1941 prisons (`24` institutions), 1941 convicted persons by occupation, nationality & recidivism, 16-Okruzi crimes (`1911/1927/1928`), and 8-Oblasti crimes (`1941`). | Civil litigation caseloads, notary deeds, individual Penal Code article counts, appellate/cassation procedural backlogs, and okoliya-level court rosters. |
| **Prices & Consumption** | 319 | Cost-of-living indices across 6 groups & 3 base periods (`1929–1941`), per-capita consumption of 9 staple commodities (`1911–1940`), and 1927–1928 household budgets (`173` civil-servant vs. `93` worker households). | Retail market prices of individual foodstuffs by town and month, wholesale commodity price quotations by exchange. |
| **Other / Miscellaneous** | 303 | Relevant items reclassified and extracted under their substantive domains above. | Administrative errata, preface notes, table-of-contents fragments, and miscellaneous regulatory appendices. |
| **Trade** | 264 | Annual foreign trade (`1891–1941`) in nominal leva and Swiss francs, and 12 main trading partners (`1937–1941`). | Commodity-by-country customs schedules (hundreds of tariff lines by weight and value) and customs-house-by-customs-house traffic. |
| **Health** | 218 | National medical personnel, TB beds & 8 contagious diseases (`1936–1941`), and 8-Oblasti physicians, dentists, feldshers, midwives & pharmacies (`1941`). | Individual hospital bed utilization by town, spa/mineral-bath visitor counts, and pharmacy stock inspections. |
| **Politics & Elections** | 205 | National legislative elections (`1903–1940`), parliamentary elites (`1899–1940`, 16 National Assemblies), and 8-Oblasti `1939/40` election turnout. | Municipal/local council election tallies, precinct-level vote counts by candidate, and parliamentary session calendars. |
| **Housing & Urban** | 188 | Residential and non-residential buildings by type & urban/rural (`1910–1934`). | Building-permit tables by individual municipality, construction material sub-tables, and urban water/sewerage engineering logs. |
| **Military & Admin** | 120 | Administrative-territorial structure (`16` Okruzi → `7/8` Oblasti crosswalk, locality counts). | Military conscription/recruitment physical examinations, administrative personnel rosters, and municipal boundary-change decrees. |
| **International Review** | 80 | 41-country vital statistics (`1935–1939`), 29-country life expectancy (`1870–1937`), 31-country active population by economic sector (`1910–1934`), and 45-country radios & motor vehicles (`1936–1938`) from `1941_Г33`. | International agricultural output by crop, industrial production indices, gold/currency reserves, and foreign trade tables reproduced from League of Nations yearbooks. |
| **Unindexed (No OCR; visually audited)** | 1 | Historical school counts for `1911/12` were extracted from the revised retrospective table in `1931_Г23` (p. 457). | `1912_Г04` (`SG_1912_1915.pdf`) has no embedded OCR text layer and therefore could not be auto-indexed in `archive_toc_inventory.csv`; its full bilingual TOC (pp. 7–13) was visually audited from rendered PNGs, confirming standard Yearbook sections whose substantive annual series are covered retrospectively in `1931_Г23` and `1942_Г34`. |

---

## 3. Gaps Originating in Primary Sources or Archival PDFs

The following omissions are **not** transcription oversights; they reflect physical gaps in the scanned NSI PDFs, historical reporting interruptions, state censorship, or intentional denominator-hygiene masking:
1. **Missing scanned pages in `1942_Г34` (`SG_6_1941_1942_OCR_BW.pdf`):** Printed pages `833–894` (*Aperçu international*) are absent from the NSI digital scan. International benchmarks were therefore extracted from the complete `1941_Г33` volume (pp. 829–853).
2. **Discontinuation of national ethnicity & religion tables after 1938:** Post-1938 Yearbooks omit national ethnic and confessional census tables (retaining only Sofia City in `1942_Г34`). Complete national series (`1887–1926`) were recovered from `1931_Г23` (pp. 32, 34) and `1936_Г28` (p. 30).
3. **No literacy by 16 Okruzi in `1931_Г23`:** The 1931 Yearbook does not publish literacy rates disaggregated by the 16 pre-1934 Okruzi; instead, `census_01b_literacy_by_nationality_1910_1926.csv` (`1936_Г28`, p. 30) provides national literacy by 11 nationalities × sex × urban/rural.
4. **No OCR layer in `1912_Г04` (`SG_1912_1915.pdf`):** Marked `Unindexed (No OCR)` in `archive_toc_inventory.csv`, and its complete bilingual Table of Contents (PDF pp. 7–13) was subsequently visually audited from rendered PNGs to verify zero unique unextracted tables (numerical transcription across the entire repository uses 0% OCR).
5. **Wartime statistical interruptions (`1913–1918` / `1913–1922`):** Balkan Wars and WWI disrupt vital statistics (`1913–1918`), infant mortality (`1913–1922`), suicides (`1913–1918`), consumption (`1912–1919`), and historical education (`1913–1920`). Left strictly empty (`NA`), never interpolated or zero-filled.
6. **Encouraged factories in New Territories (`1931_Г23`, p. 238):** `Mastanli`, `Pashmakli`, and `Petrich` Okruzi are printed bracketed as a single combined total (`12` factories, `121` workers). Individual rows are left `NA` and the combined total is recorded in `source_note`.
7. **Intentional denominator-hygiene masking (`1941` & pre-1941 Ruse Oblast):** Derived per-capita infrastructure/education ratios in `bulgaria_master_panel_1881_1942.csv` (`infra_tel_per_10k_pop`, `infra_letters_pc`, `infra_radio_per_10k_pop`, `edu_students_per_1000_pop`) are masked to `NA` in `1941` where counts include WWII newly administered territories (`flag_includes_wwii_territories=1`) while population covers `110,842 km²` (`flag=0`). Likewise, `OBL_RUSE` is masked to `NA` for 1934-based per-capita rates in `oblasti_03`.

---

## 4. Exact Source Provenance of All 82 Canonical CSV Tables

Auto-verified directly from the row-level `source_ref` column in every canonical CSV:

| # | Canonical CSV Path | Rows × Cols | Exact Source Reference (`source_ref`: Volume, Printed p., PDF p.) |
| :-: | :--- | :---: | :--- |
| 1 | `01_national_time_series/bulgaria_master_panel_1881_1942.csv` | 62 × 246 | Merged from 33 Layer-01/02/03 source tables (exact 246-column map in `master_panel_provenance.csv`) |
| 2 | `01_national_time_series/tables/culture_01_periodicals_press_1938_1941.csv` | 164 × 10 | `1942_G34_p766-767` |
| 3 | `01_national_time_series/tables/culture_02_books_1939_1941.csv` | 48 × 30 | `1942_G34_p768` |
| 4 | `01_national_time_series/tables/culture_03_theaters_1937_1942.csv` | 33 × 25 | `1942_G34_p769` |
| 5 | `01_national_time_series/tables/demography_01_population_1881_1942.csv` | 62 × 16 | `SG_1942_p21_pdf43` |
| 6 | `01_national_time_series/tables/demography_02_vital_stats_national_1890_1941.csv` | 45 × 30 | `SG_1942_p92-93_pdf114-115` |
| 7 | `01_national_time_series/tables/demography_03_vital_stats_urban_rural_1913_1941.csv` | 58 × 15 | `SG_1942_p94_pdf116` |
| 8 | `01_national_time_series/tables/demography_04_infant_mortality_1912_1941.csv` | 60 × 17 | `SG_1942_p128_pdf150` |
| 9 | `01_national_time_series/tables/demography_05_suicides_1900_1941.csv` | 36 × 16 | `SG_1942_p817_pdf839` |
| 10 | `01_national_time_series/tables/demography_06_divorces_orthodox_1926_1941.csv` | 16 × 9 | `SG_1942_p106_pdf128` |
| 11 | `01_national_time_series/tables/demography_07_external_migration_1931_1941.csv` | 456 × 11 | `1942_G34_p136` |
| 12 | `01_national_time_series/tables/economy_01_wages_1895_1941.csv` | 47 × 10 | `SG_1942_p427_pdf449` |
| 13 | `01_national_time_series/tables/economy_02_cost_of_living_1929_1941.csv` | 13 × 21 | `SG_1942_p587_pdf609` |
| 14 | `01_national_time_series/tables/economy_03_crop_yields_1896_1940.csv` | 41 × 28 | `SG_1942_p264_pdf286` |
| 15 | `01_national_time_series/tables/economy_04_consumption_1911_1940.csv` | 25 × 47 | `SG_1942_p600-601_pdf622-623` |
| 16 | `01_national_time_series/tables/economy_05_state_budget_1914_1941.csv` | 112 × 8 | `1942_G34_p664-665` |
| 17 | `01_national_time_series/tables/economy_06_foreign_trade_1891_1941.csv` | 51 × 12 | `1942_G34_p513` |
| 18 | `01_national_time_series/tables/economy_06b_foreign_trade_partners_1937_1941.csv` | 70 × 9 | `1942_G34_p514-515` |
| 19 | `01_national_time_series/tables/economy_07_cooperatives_1938_1941.csv` | 28 × 9 | `1942_G34_p628` |
| 20 | `01_national_time_series/tables/economy_08_bankruptcies_protests_1927_1941.csv` | 15 × 7 | `1942_G34_p792-793` |
| 21 | `01_national_time_series/tables/education_01_schools_1931_1942.csv` | 33 × 15 | `SG_1942_p729_pdf751` |
| 22 | `01_national_time_series/tables/education_01b_schools_historical_1911_1931.csv` | 12 × 33 | `1931_G23_p457`; `1935_G27_p416` |
| 23 | `01_national_time_series/tables/education_02_sofia_university_1931_1942.csv` | 132 × 14 | `1942_G34_p750` |
| 24 | `01_national_time_series/tables/health_01_public_health_1936_1941.csv` | 6 × 34 | `1942_G34_p142_143_150` |
| 25 | `01_national_time_series/tables/infra_01_transport_comms_1888_1941.csv` | 18 × 22 | `1942_G34_p487_502_504_506` |
| 26 | `01_national_time_series/tables/justice_01_crime_1921_1941.csv` | 105 × 22 | `SG_1942_p796-797_pdf818-819` |
| 27 | `01_national_time_series/tables/justice_02_prisons_1941.csv` | 24 × 18 | `1942_G34_p814-815` |
| 28 | `01_national_time_series/tables/labor_01_strikes_1922_1936.csv` | 15 × 28 | `1931_G23_p252-253`; `1931_G23_p252_fn18`; `1935_G27_p180-181`; `1942_G34_p436-437` |
| 29 | `01_national_time_series/tables/labor_02_work_accidents_1937_1941.csv` | 9 × 15 | `1942_G34_p441` |
| 30 | `01_national_time_series/tables/politics_01_elections_1903_1940.csv` | 15 × 22 | `SG_1942_p776_pdf798` |
| 31 | `02_structural_crosstabs_surveys/census_01_literacy_1910_1934.csv` | 60 × 7 | `1942_G34_p35` |
| 32 | `02_structural_crosstabs_surveys/census_01b_literacy_by_nationality_1910_1926.csv` | 33 × 24 | `1936_G28_p30` |
| 33 | `02_structural_crosstabs_surveys/census_02_ethnicity_religion_1887_1926.csv` | 100 × 12 | `1931_G23_p32`; `1931_G23_p34` |
| 34 | `02_structural_crosstabs_surveys/census_03_age_urbanization_1880_1934.csv` | 90 × 15 | `1942_G34_p20`; `1942_G34_p42` |
| 35 | `02_structural_crosstabs_surveys/culture_01_radio_subscribers_class_1941.csv` | 108 × 9 | `1942_G34_p504` |
| 36 | `02_structural_crosstabs_surveys/demography_01_suicides_cause_residence_1941.csv` | 156 × 7 | `SG_1942_p819_pdf841` |
| 37 | `02_structural_crosstabs_surveys/demography_02_suicides_cause_marital_1941.csv` | 208 × 7 | `SG_1942_p821_pdf843` |
| 38 | `02_structural_crosstabs_surveys/economy_01_land_inequality_farms_1934.csv` | 32 × 12 | `1942_G34_p190` |
| 39 | `02_structural_crosstabs_surveys/households_01_size_by_class_1934.csv` | 451 × 8 | `SG_1942_p33_pdf55` |
| 40 | `02_structural_crosstabs_surveys/households_02_children_by_class_1934.csv` | 287 × 7 | `SG_1942_p33_pdf55` |
| 41 | `02_structural_crosstabs_surveys/households_03_budgets_by_class_1927_1928.csv` | 1056 × 17 | `1931_G23_p346-347`; `1931_G23_p348-349` |
| 42 | `02_structural_crosstabs_surveys/housing_01_buildings_1910_1934.csv` | 72 × 8 | `1942_G34_p456` |
| 43 | `02_structural_crosstabs_surveys/justice_01_convicted_occupation_1941.csv` | 180 × 7 | `SG_1942_p804-805_pdf826-827` |
| 44 | `02_structural_crosstabs_surveys/justice_02_convicted_nationality_1941.csv` | 96 × 7 | `SG_1942_p805_pdf827` |
| 45 | `02_structural_crosstabs_surveys/justice_03_convicted_recidivism_1941.csv` | 12 × 9 | `SG_1942_p805_pdf827` |
| 46 | `02_structural_crosstabs_surveys/labor_01_artisans_census_1936.csv` | 26 × 8 | `1942_G34_p72-73` |
| 47 | `02_structural_crosstabs_surveys/labor_02_private_employees_1936.csv` | 140 × 10 | `1942_G34_p90-91` |
| 48 | `02_structural_crosstabs_surveys/politics_01_parliament_elite_1939_1940.csv` | 364 × 7 | `SG_1942_p779_pdf801` |
| 49 | `02_structural_crosstabs_surveys/politics_02_parliament_elites_1899_1931.csv` | 882 × 8 | `SG_1931_p452_pdf479`; `SG_1931_p453_pdf480`; `SG_1931_p454_pdf481` |
| 50 | `02_structural_crosstabs_surveys/politics_03_parliament_elites_harmonized_1899_1940.csv` | 16 × 12 | `SG_1931_p453-454`; `SG_1942_p779` |
| 51 | `03_subnational_regions/culture_01_chitalishta_by_region_1939_1941.csv` | 28 × 31 | `1942_G34_p761` |
| 52 | `03_subnational_regions/culture_02_cinemas_by_region_1939_1941.csv` | 21 × 23 | `1942_G34_p770` |
| 53 | `03_subnational_regions/oblasti_01_vital_stats_harmonized_1909_1941.csv` | 22 × 19 | `1942_G34_p97_114_125` |
| 54 | `03_subnational_regions/oblasti_02_health_elections_crime_1939_1941.csv` | 8 × 21 | `1942_G34_p24_150_777_799` |
| 55 | `03_subnational_regions/oblasti_03_population_taxes_divorces_1926_1941.csv` | 8 × 47 | `1936_G28_p18-19 + 1942_G34_p106_142_150_667_668_761_770_777_799` |
| 56 | `03_subnational_regions/oblasti_04_taxes_panel_1937_1941.csv` | 41 × 19 | `1942_G34_p667_668` |
| 57 | `03_subnational_regions/okruzi_01_population_density_1920_1926.csv` | 16 × 13 | `1931_G23_p22-23` |
| 58 | `03_subnational_regions/okruzi_02_vital_stats_1909_1928.csv` | 43 × 20 | `1931_G23_p60_73_91` |
| 59 | `03_subnational_regions/okruzi_03_socioeconomic_profile_1926_1930.csv` | 16 × 45 | `1931_G23_p22-23_70_73_91_125_238_440-441_497_499_576-577` |
| 60 | `03_subnational_regions/region_crosswalk_okruzi_to_oblasti.csv` | 19 × 11 | `1931_G23_p22-23 + 1942_G34_p22-23` |
| 61 | `04_international_context/intl_01_vital_stats_41_countries_1935_1939.csv` | 123 × 23 | `1941_G33_p830-833` |
| 62 | `04_international_context/intl_02_life_expectancy_29_countries_1870_1937.csv` | 66 × 12 | `1941_G33_p835` |
| 63 | `04_international_context/intl_03_active_pop_sectors_1910_1934.csv` | 57 × 19 | `1941_G33_p829` |
| 64 | `04_international_context/intl_04_radios_motor_vehicles_1936_1938.csv` | 45 × 21 | `1941_G33_p850_853` |
| 65 | `01_national_time_series/tables/economy_09_exchange_rates_money_supply_1911_1941.csv` | 31 × 19 | `SG_1942_p605-607_pdf627-629` |
| 66 | `01_national_time_series/tables/economy_10_wholesale_prices_rents_1914_1941.csv` | 14 × 39 | `SG_1942_p585_590-591_pdf607_612-613` |
| 67 | `01_national_time_series/tables/economy_11_coal_electricity_1896_1941.csv` | 46 × 27 | `SG_1942_p154_416-417_pdf176_438-439` |
| 68 | `01_national_time_series/tables/labor_03_industrial_wages_sex_age_1937_1941.csv` | 5 × 23 | `SG_1942_p418_420_425-426_pdf440_442_447-448` |
| 69 | `01_national_time_series/tables/state_01_pensions_social_insurance_1926_1941.csv` | 16 × 41 | `SG_1942_p718_721_pdf740_743` |
| 70 | `01_national_time_series/tables/state_02_compulsory_labor_service_1926_1939.csv` | 14 × 26 | `SG_1942_p450-452_pdf472-474` |
| 71 | `02_structural_crosstabs_surveys/civil_society_01_unions_associations_1932_1933.csv` | 156 × 17 | `SG_1934_p372-377_pdf394-399` |
| 72 | `02_structural_crosstabs_surveys/demography_03_suicides_religion_nationality_1941.csv` | 20 × 19 | `SG_1942_p830_pdf852` |
| 73 | `02_structural_crosstabs_surveys/demography_04_newlywed_literacy_1906_1941.csv` | 12 × 14 | `SG_1942_p104_pdf126` |
| 74 | `02_structural_crosstabs_surveys/economy_02_debt_relief_profession_1934.csv` | 14 × 12 | `SG_1942_p626_pdf648` |
| 75 | `02_structural_crosstabs_surveys/economy_03_foreign_capital_joint_stock_1937_1941.csv` | 24 × 18 | `SG_1942_p647_pdf669` |
| 76 | `02_structural_crosstabs_surveys/economy_04_public_debt_schedule_1911_1942.csv` | 32 × 14 | `SG_1942_p684-687_pdf706-709` |
| 77 | `02_structural_crosstabs_surveys/labor_03_civil_servants_pension_census_1937.csv` | 18 × 13 | `SG_1942_p79_pdf101` |
| 78 | `02_structural_crosstabs_surveys/military_01_army_gendarmerie_1930.csv` | 12 × 9 | `SG_1931_p445_pdf482` |
| 79 | `02_structural_crosstabs_surveys/state_01_civil_service_ministries_1941_1942.csv` | 19 × 9 | `SG_1942_p650-651_pdf672-673` |
| 80 | `03_subnational_regions/cities_01_urban_population_1887_1934.csv` | 102 × 12 | `SG_1942_p27-28_pdf49-50` |
| 81 | `04_international_context/intl_05_foreign_trade_43_countries_1934_1940.csv` | 43 × 22 | `SG_1941_p861_pdf881` |
| 82 | `04_international_context/intl_06_public_debt_39_countries_1938_1940.csv` | 39 × 15 | `SG_1941_p871_pdf891` |

---

## 5. Variable-Level Provenance of the National Master Panel (`246` Variables)

Every single one of the **246 columns** in `01_national_time_series/bulgaria_master_panel_1881_1942.csv` is documented individually in [`master_panel_provenance.csv`](master_panel_provenance.csv) with its `source_type`, exact `source_csv`, `source_volume_pages`, `derivation_or_notes` (exact mathematical formula for derived indicators), `year_min`, `year_max`, `n_non_missing`, **`missing_years_within_span`**, and `gap_reason`:

- **Direct table columns (`direct_table`):** `142` variables (plus `1` `primary_key` = `year`)
- **Pivoted/reshaped from canonical tables (`pivoted_from_table`):** `67` variables
- **Derived indicators with explicit formula (`derived_formula` / `derived_within_table` / `derived_cross_table`):** `29` variables
- **Analytical/regime flags (`analytical_flag`):** `7` variables

---

## 6. Резюме на български

Този регистър документира изрично **(1) кои точно томове и страници от 23-томния архив (1909–1942 г.) са извлечени**, **(2) кои тематични раздели са съзнателно пропуснати и защо**, **(3) кои празнини идват от самите оригинални издания или сканирания на НСИ**, и **(4) точния произход и липсващите години на всяка от 82-те CSV таблици и 246-те променливи в обобщения национален панел** (вж. таблицата [`master_panel_provenance.csv`](master_panel_provenance.csv)).

- **Ползвани томове:** 6 тома (`1942_Г34`, `1941_Г33`, `1936_Г28`, `1935_Г27`, `1934_Г26` [за предпревратните граждански организации 1932/33], `1931_Г23`) по принципа на последната ревизирана публикация; останалите 17 по-ранни тома са каталогизирани в `../catalog.csv`, без да се дублират по-стари неревизирани версии.
- **Съзнателно пропуснати раздели:** метеорология и хидрология (`434` записа), ветеринарна статистика и скотовъдство по околии, баланси на отделни банки и общински заеми, детайлни митнически позиции по стоки, трафик по отделни гари и пристанища, военен набор и дребни околийски/ведомствени разбивки.
- **Празнини от оригиналите:** липсващи сканирани стр. `833–894` в том `1942` (заменени с том `1941`); отпаднали национални таблици за народност и вероизповедание след `1938` (възстановени от `1931` и `1936`); липсващ OCR слой в том `1912`; военни прекъсвания (`1913–1918`); и умишлено маскиране до `NA` през `1941 г.` при показатели на глава, където числителят включва новоприсъединените територии, а знаменателят е за `110 842 km²`.
