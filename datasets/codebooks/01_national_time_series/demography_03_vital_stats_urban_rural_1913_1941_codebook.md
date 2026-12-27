# Per-Table Diplomatic Codebook: `demography_03_vital_stats_urban_rural_1913_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/demography_03_vital_stats_urban_rural_1913_1941.csv`](../../01_national_time_series/tables/demography_03_vital_stats_urban_rural_1913_1941.csv) (`58` rows × `15` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 2. Женитби, раждания, умирания и естествено нарастване на населението въ градоветѣ и селата по години
- **Printed Title (FR):** Mariages, naissances, décès et accroissement naturel de la population dans les villes et les villages par années
- **Source Volume / Pages:** SG_1942_p94_pdf116
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | — | 0 | `1913`, `1914`, `1915` |
| 2 | `area_type` | string | `nominal` | `structural_key` | Въ градоветѣ; Въ селата | Dans les villes; Dans les villages | Area section: in towns/cities vs. in villages | — | — | 0 | `rural`, `urban` |
| 3 | `pop_mid` | integer | `scale` | `printed_primary` | Население къмъ срѣдата на годината | Population vers le milieu de l'année | Population toward the middle of the year | — | — | 0 | `3355900`, `838200`, `3406300` |
| 4 | `marriages` | integer | `scale` | `printed_primary` | Женитби  /  брой | Mariages  /  nombre | Marriages (number) | — | — | 0 | `19599`, `4153`, `43769` |
| 5 | `live_births` | integer | `scale` | `printed_primary` | Живородени  /  брой | Nés vivants  /  nombre | Live births (number) | — | — | 0 | `90004`, `17653`, `164974` |
| 6 | `deaths` | integer | `scale` | `printed_primary` | Умирания  /  брой | Décès  /  nombre | Deaths (number) | — | — | 0 | `96622`, `24878`, `71361` |
| 7 | `nat_increase` | integer | `scale` | `printed_agg_rate` | Естествено нарастване  /  брой | Accroissement naturel  /  nombre | Natural increase (number) | — | — | 0 | `-6618`, `-7225`, `93613` |
| 8 | `marriage_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Женитби  /  на 1000 жители | Mariages  /  pour 1000 habitants | Marriages per 1,000 inhabitants | — | — | 0 | `5.8`, `5.0`, `12.8` |
| 9 | `live_birth_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Живородени  /  на 1000 жители | Nés vivants  /  pour 1000 habitants | Live births per 1,000 inhabitants | — | — | 0 | `26.8`, `21.1`, `48.4` |
| 10 | `death_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Умирания  /  на 1000 жители | Décès  /  pour 1000 habitants | Deaths per 1,000 inhabitants | — | — | 0 | `28.8`, `29.7`, `20.9` |
| 11 | `nat_increase_rate_per1000` | numeric | `scale` | `printed_agg_rate` | Естествено нарастване  /  на 1000 жители | Accroissement naturel  /  pour 1000 habitants | Natural increase per 1,000 inhabitants | — | — | 0 | `-2.0`, `-8.6`, `27.5` |
| 12 | `area_type_code` | integer | `nominal` | `structural_key` | — | — | Curator numeric code for area_type | — | — | 0 | `2`, `1` |
| 13 | `flag_calendar_1916` | integer | `nominal` | `structural_key` | — | — | Flag for 1916 Gregorian calendar reform year | — | — | 0 | `0`, `1` |
| 14 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source | — | — | 56 | `Original 1942 print: urban (...` |
| 15 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `SG_1942_p94_pdf116` |
