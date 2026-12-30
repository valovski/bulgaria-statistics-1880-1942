# Per-Table Codebook: `justice_01_crime_1921_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/justice_01_crime_1921_1941.csv`](../../01_national_time_series/tables/justice_01_crime_1921_1941.csv) (`105` rows × `22` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 1. Престѫпления по групи и години на извършване и осѫждане
- **Printed Title (FR):** 1. Crimes et délits par groupes et par années de perpétration et de condamnation
- **Source Volume / Pages:** SG_1942_p796-797_pdf818-819
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Archival Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) and Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | — | 0 | `1921`, `1922`, `1923` |
| 2 | `crime_group` | string | `nominal` | `structural_key` | Общо по Наказателния законъ и по нарочнитѣ закони / Престѫпления противъ ... | Total général d'après le code pénal et les lois spéciales / Crimes et délits contre ... | Crime and misdemeanor group | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `state`, `persons`, `property` |
| 3 | `crimes_by_perp_year` | integer | `scale` | `printed_primary` | Престѫпления съ влѣзли въ законна сила присѫди -> споредъ времеизвършване на престѫпленията | Crimes et délits avec des jugements entrés en vigueur -> d'après le temps de la perpétration des crimes | Crimes and misdemeanors with judgments entered into force, by time of perpetration (number) | — | — | 0 | `892`, `1232`, `1235` |
| 4 | `crimes_by_conv_year` | integer | `scale` | `printed_primary` | Престѫпления съ влѣзли въ законна сила присѫди -> споредъ времето, когато присѫдитѣ сѫ влѣзли въ законна сила | Crimes et délits avec des jugements entrés en vigueur -> d'après le temps où les jugements sont entrés en vigueur | Crimes and misdemeanors with judgments entered into force, by time judgments entered into force (number) | — | — | 0 | `471`, `518`, `846` |
| 5 | `lag0_same_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ сѫщата година | Dont perpétrés -> pendant la même année | Of those, perpetrated during the same year (number) | — | — | 0 | `136`, `98`, `126` |
| 6 | `lag1_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 1 | Dont perpétrés -> pendant les années précédentes -> 1 | Of those, perpetrated 1 preceding year earlier (number) | — | — | 0 | `157`, `238`, `331` |
| 7 | `lag2_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 2 | Dont perpétrés -> pendant les années précédentes -> 2 | Of those, perpetrated 2 preceding years earlier (number) | — | — | 0 | `60`, `73`, `169` |
| 8 | `lag3_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 3 | Dont perpétrés -> pendant les années précédentes -> 3 | Of those, perpetrated 3 preceding years earlier (number) | — | — | 50 | `108`, `94`, `106` |
| 9 | `lag4_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 4 | Dont perpétrés -> pendant les années précédentes -> 4 | Of those, perpetrated 4 preceding years earlier (number) | — | — | 50 | `84`, `108`, `50` |
| 10 | `lag5_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 5 | Dont perpétrés -> pendant les années précédentes -> 5 | Of those, perpetrated 5 preceding years earlier (number) | — | — | 50 | `63`, `100`, `68` |
| 11 | `lag6_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 6 | Dont perpétrés -> pendant les années précédentes -> 6 | Of those, perpetrated 6 preceding years earlier (number) | — | — | 50 | `68`, `69`, `67` |
| 12 | `lag7_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 7 | Dont perpétrés -> pendant les années précédentes -> 7 | Of those, perpetrated 7 preceding years earlier (number) | — | — | 50 | `41`, `62`, `42` |
| 13 | `lag8_yr` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> презъ предшествуващитѣ години -> 8 | Dont perpétrés -> pendant les années précédentes -> 8 | Of those, perpetrated 8 preceding years earlier (number) | — | — | 50 | `39`, `54`, `41` |
| 14 | `lag_other_yrs` | integer | `scale` | `printed_primary` | Отъ тѣхъ извършени -> други години | Dont perpétrés -> autres années | Of those, perpetrated in other years (number) | — | — | 0 | `118`, `109`, `220` |
| 15 | `attempts` | integer | `scale` | `printed_primary` | Опити за престѫпления | Tentatives faites en vue de perpétrer des crimes et délits | Attempts made to perpetrate crimes and misdemeanors (number) | — | — | 0 | `5`, `7`, `10` |
| 16 | `pop_mid_total` | integer | `scale` | `curator_derived` | — [not printed on pp.796-797] | — [not printed on pp.796-797] | Mid-year total population denominator (joined from demography_01) | **D4:** Joined mid-year total population denominator from demography_01_population_1881_1942.csv (not printed on SG 1942 pp. 796-797) | — | 0 | `4897000`, `4998000`, `5101100` |
| 17 | `conv_rate_per100k` | numeric | `scale` | `curator_derived` | — | — | Curator-derived crimes by judgment year per 100,000 mid-year population | **D2:** 100000 * crimes_by_judgment_year / pop_mid_total | — | 0 | `9.62`, `10.36`, `16.58` |
| 18 | `perp_rate_per100k` | numeric | `scale` | `curator_derived` | — | — | Curator-derived crimes by perpetration year per 100,000 mid-year population | **D2:** 100000 * crimes_by_perpetration_year / pop_mid_total | — | 0 | `18.22`, `24.65`, `24.21` |
| 19 | `flag_right_censored_perp` | integer | `nominal` | `structural_key` | — | — | Curator flag for right-censored perpetration-year counts | — | — | 0 | `0`, `1` |
| 20 | `flag_post_1934_special_laws` | integer | `nominal` | `structural_key` | — | — | Curator flag for post-1934 special laws series break | — | — | 0 | `0`, `1` |
| 21 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator source note | — | — | 104 | `Original 1942 print discrepa...` |
| 22 | `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | — | 0 | `SG_1942_p796-797_pdf818-819` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`pop_mid_total` (`D4`):** Joined mid-year total population denominator from demography_01_population_1881_1942.csv (not printed on SG 1942 pp. 796-797)
- **`conv_rate_per100k` (`D2`):** 100000 * crimes_by_judgment_year / pop_mid_total
- **`perp_rate_per100k` (`D2`):** 100000 * crimes_by_perpetration_year / pop_mid_total


## Category Value Dictionary (Verbatim Archival BG / FR -> EN)

Every English-only category slug in this table maps 1:1 to its visually verified printed archival label in [`category_value_dictionary.csv`](../../category_value_dictionary.csv):

| Column | Dimension | CSV Value | Verbatim Printed BG | Verbatim Printed FR | Literal EN Translation | Source Page | Archival Note |
|---|---|---|---|---|---|---|---|
| `crime_group` | — | `office` | Престѫпления по служба | Crimes et délits commis dans l'exercice d'une fonction | Crimes and offenses committed in office (in the exercise of a function) | SG 1942 p. 797 | — |
| `crime_group` | — | `persons` | Престѫпления противъ личностьта | Crimes et délits contre les personnes | Crimes and offenses against the person | SG 1942 p. 796 | — |
| `crime_group` | — | `property` | Престѫпления противъ имота | Crimes et délits contre les biens | Crimes and offenses against property | SG 1942 p. 796 | — |
| `crime_group` | — | `state` | Престѫпления противъ държавата, обществения редъ и религията | Crimes et délits contre l'Etat, l'ordre public et la religion | Crimes and offenses against the state, public order and religion | SG 1942 p. 796 | CSV slug 'state' omits 'public order and religion' from the full printed category. |
| `crime_group` | — | `total` | Общо по Наказателния законъ и по нарочнитѣ закони | Total général d'après le code pénal et les lois spéciales | General total under the Penal Code and special laws | SG 1942 pp. 796-797 | — |