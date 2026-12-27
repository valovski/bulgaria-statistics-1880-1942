# Per-Table Diplomatic Codebook: `intl_01_vital_stats_41_countries_1935_1939.csv`

- **Primary CSV:** [`datasets/04_international/intl_01_vital_stats_41_countries_1935_1939.csv`](../../04_international/intl_01_vital_stats_41_countries_1935_1939.csv) (`123` rows × `23` columns)
- **Layer:** `04_international`
- **Printed Title (BG):** 7. Движение на населението
- **Printed Title (FR):** 7. Mouvement de la population
- **Source Volume / Pages:** 1941_G33_p830-833
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `region` | string | `nominal` | `structural_key` | — | — | Geographic macro-region name in English | — | — | 0 | `Europe`, `Americas`, `Asia` |
| 2 | `country_code_iso3` | string | `nominal` | `structural_key` | — | — | ISO 3166-1 alpha-3 or sub-national country code | — | — | 0 | `BEL`, `BGR`, `GBR_EW` |
| 3 | `country_bg` | string | `nominal` | `structural_key` | Държави | Pays | Country or territory name in Bulgarian | — | — | 0 | `Белгия`, `България`, `Англия и Уелс` |
| 4 | `country_en` | string | `nominal` | `structural_key` | — | — | Country or territory name in English | — | — | 0 | `Belgium`, `Bulgaria`, `England and Wales` |
| 5 | `year` | integer | `scale` | `structural_key` | Години | Années | Calendar year | — | — | 0 | `1937`, `1938`, `1939` |
| 6 | `pop_midyear` | integer | `scale` | `structural_key` | Население изчислено къмъ срѣдата на годината | Population calculée vers le milieu de l'année | Population estimated towards mid-year | — | — | 0 | `8346089`, `8373887`, `8391415` |
| 7 | `marriages` | integer | `scale` | `printed_primary` | Женитби -> общъ брой | Mariages -> nombre total | Marriages, total number | — | — | 11 | `63435`, `61549`, `54871` |
| 8 | `marriage_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Женитби -> на 1000 жители | Mariages -> pour 1000 habitants | Marriages per 1,000 inhabitants | — | — | 11 | `7.6`, `7.34`, `6.42` |
| 9 | `divorces` | integer | `scale` | `printed_primary` | Бракоразводи -> общъ брой | Divorces -> nombre total | Divorces, total number | — | — | 55 | `3208`, `3501`, `3423` |
| 10 | `divorce_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Бракоразводи -> на 1000 жители | Divorces -> pour 1000 habitants | Divorces per 1,000 inhabitants | — | — | 55 | `0.38`, `0.42`, `0.41` |
| 11 | `live_births` | integer | `scale` | `printed_primary` | Живородени -> общъ брой | Nés vivants -> nombre total | Live births, total number | — | — | 0 | `127506`, `132345`, `128758` |
| 12 | `birth_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Живородени -> на 1000 жители | Nés vivants -> pour 1000 habitants | Live births per 1,000 inhabitants | — | — | 0 | `15.3`, `15.8`, `24.3` |
| 13 | `illegitimate_births` | integer | `scale` | `printed_primary` | Незаконородени -> общъ брой | Illégitimes -> nombre total | Illegitimate births, total number | — | — | 51 | `3207`, `3317`, `3150` |
| 14 | `illegitimate_pct_births` | numeric | `scale` | `printed_agg_rate` | Незаконородени -> на 100 живородени | Illégitimes -> pour 100 nés vivants | Illegitimate births per 100 live births | — | — | 51 | `2.5`, `2.6`, `2.4` |
| 15 | `deaths` | integer | `scale` | `printed_primary` | Умирания (безъ мъртвороденитѣ) -> общъ брой | Décès (non compris les mort-nés) -> nombre total | Deaths (excluding stillbirths), total number | — | "безъ мъртвороденитѣ — non compris les mort-nés" (SG 1941 p.831, 833) | 0 | `109140`, `109631`, `115586` |
| 16 | `death_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Умирания (безъ мъртвороденитѣ) -> на 1000 жители | Décès (non compris les mort-nés) -> pour 1000 habitants | Deaths (excluding stillbirths) per 1,000 inhabitants | — | "безъ мъртвороденитѣ — non compris les mort-nés" (SG 1941 p.831, 833) | 0 | `13.1`, `13.8`, `13.6` |
| 17 | `infant_deaths_under_1` | integer | `scale` | `printed_primary` | Умирания на деца до 1 годишна възрасть -> общъ брой | Décès de la première année -> nombre total | Deaths of children under 1 year of age, total number | — | — | 8 | `9461`, `9853`, `9457` |
| 18 | `infant_mort_per_100_births` | numeric | `scale` | `printed_agg_rate` | Умирания на деца до 1 годишна възрасть -> на 100 живородени | Décès de la première année -> pour 100 nés vivants | Deaths of children under 1 year of age per 100 live births | — | — | 8 | `7.4`, `7.5`, `8.2` |
| 19 | `natural_increase` | integer | `scale` | `printed_primary` | Естествено нарастване -> общъ брой | Accroissement naturel -> nombre total | Natural increase, total number | — | — | 0 | `18366`, `22714`, `13172` |
| 20 | `natural_increase_per_1000` | numeric | `scale` | `printed_agg_rate` | Естествено нарастване -> на 1000 жители | Accroissement naturel -> pour 1000 habitants | Natural increase per 1,000 inhabitants | — | — | 0 | `2.2`, `2.7`, `1.5` |
| 21 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | — | 88 | `Fn.1: Divorces for Greek-Ort...`, `Great Britain constituent un...`, `Fn.2: Excludes military deat...` |
| 22 | `data_tier` | string | `nominal` | `structural_key` | — | — | Source provenance and compilation tier label | — | — | 0 | `secondary_compiled (League o...` |
| 23 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | — | 0 | `1941_G33_p830-833` |
