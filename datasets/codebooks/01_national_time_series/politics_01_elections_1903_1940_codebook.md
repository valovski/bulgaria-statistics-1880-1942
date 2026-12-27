# Per-Table Diplomatic Codebook: `politics_01_elections_1903_1940.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/politics_01_elections_1903_1940.csv`](../../01_national_time_series/tables/politics_01_elections_1903_1940.csv) (`15` rows × `22` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 1. Гласували лица и избиратели по изборни години
- **Printed Title (FR):** 1. Votants et électeurs par années électorales
- **Source Volume / Pages:** SG_1942_p776_pdf798
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `election_date` | string | `nominal` | `structural_key` | Дата на изборитѣ | Date des élections | Date of elections | — | — | 0 | `19.X.1903`, `25.V.1908`, `5.VI.1911` |
| 2 | `year` | integer | `scale` | `structural_key` | — | — | Election year | — | — | 0 | `1903`, `1908`, `1911` |
| 3 | `assembly` | string | `nominal` | `structural_key` | Народни събрания | Assemblées nationales | National Assemblies | — | — | 0 | `XIII`, `XIV`, `V Grand` |
| 4 | `deputies` | integer | `scale` | `printed_primary` | Народни представители | Députés | Deputies (number) | — | — | 0 | `189`, `203`, `426` |
| 5 | `voters_urban` | integer | `scale` | `printed_primary` | Гласували лица -> въ градскитѣ общини | Votants -> des communes urbaines | Persons who voted — in urban communes (number) | — | — | 0 | `81875`, `96097`, `100589` |
| 6 | `voters_rural` | integer | `scale` | `printed_primary` | Гласували лица -> въ селскитѣ общини | Votants -> des communes rurales | Persons who voted — in rural communes (number) | — | — | 0 | `263807`, `371510`, `456193` |
| 7 | `voters_total` | integer | `scale` | `printed_primary` | Гласували лица -> всичко | Votants -> total | Persons who voted — total (number) | — | — | 0 | `345682`, `467607`, `556782` |
| 8 | `electors_urban` | integer | `scale` | `printed_primary` | Избиратели -> въ градскитѣ общини | Electeurs -> des communes urbaines | Electors — in urban communes (number) | — | — | 0 | `187235`, `207302`, `222768` |
| 9 | `electors_rural` | integer | `scale` | `printed_primary` | Избиратели -> въ селскитѣ общини | Electeurs -> des communes rurales | Electors — in rural communes (number) | — | — | 0 | `652370`, `724331`, `808042` |
| 10 | `electors_total` | integer | `scale` | `printed_primary` | Избиратели -> всичко | Electeurs -> total | Electors — total (number) | — | — | 0 | `839605`, `931633`, `1030810` |
| 11 | `sections` | integer | `scale` | `printed_primary` | Избирателни секции | Sections électorales | Electoral sections (number) | — | — | 0 | `374`, `399`, `2252` |
| 12 | `pop_urban` | integer | `scale` | `printed_primary` | Население -> въ градскитѣ общини | Population -> des communes urbaines | Population — in urban communes (number) | — | — | 0 | `780440`, `822998`, `883728` |
| 13 | `pop_rural` | integer | `scale` | `printed_primary` | Население -> въ селскитѣ общини | Population -> des communes rurales | Population — in rural communes (number) | — | — | 0 | `3081810`, `3341439`, `3500731` |
| 14 | `pop_total` | integer | `scale` | `printed_primary` | Население -> всичко | Population -> total | Population — total (number) | — | — | 0 | `3862250`, `4164437`, `4384459` |
| 15 | `electors_per_deputy` | integer | `scale` | `printed_agg_rate` | Избиратели срѣдно на единъ народенъ представитель | Electeurs en moyenne par député | Electors on average per deputy | — | — | 0 | `4442`, `4589`, `2420` |
| 16 | `turnout_urban_pct` | numeric | `scale` | `printed_agg_rate` | Гласували на 100 избиратели voir a) -> въ градскитѣ общини | Votants sur 100 électeurs -> des communes urbaines | Voters per 100 electors — in urban communes | — | — | 0 | `43.7`, `46.4`, `45.2` |
| 17 | `turnout_rural_pct` | numeric | `scale` | `printed_agg_rate` | Гласували на 100 избиратели voir a) -> въ селскитѣ общини | Votants sur 100 électeurs -> des communes rurales | Voters per 100 electors — in rural communes | — | — | 0 | `40.4`, `51.3`, `56.5` |
| 18 | `turnout_total_pct` | numeric | `scale` | `printed_agg_rate` | Гласували на 100 избиратели voir a) -> общо | Votants sur 100 électeurs -> total | Voters per 100 electors — total | — | — | 0 | `41.2`, `50.2`, `54.0` |
| 19 | `pop_per_section` | integer | `scale` | `printed_agg_rate` | На 1 избирателна секция b) -> жители | Par section électorale -> habitants | Inhabitants per 1 electoral section | — | — | 0 | `10327`, `10437`, `1947` |
| 20 | `electors_per_section` | integer | `scale` | `printed_agg_rate` | На 1 избирателна секция b) -> избиратели | Par section électorale -> électeurs | Electors per 1 electoral section | — | — | 0 | `2245`, `2335`, `458` |
| 21 | `flag_women_suffrage_partial` | integer | `nominal` | `structural_key` | — | — | Curator flag for elections with partial women's suffrage | — | — | 0 | `0`, `1` |
| 22 | `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | — | 0 | `SG_1942_p776_pdf798` |
