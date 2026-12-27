# Per-Table Diplomatic Codebook: `demography_02_vital_stats_national_1890_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/demography_02_vital_stats_national_1890_1941.csv`](../../01_national_time_series/tables/demography_02_vital_stats_national_1890_1941.csv) (`45` rows × `30` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 1. Женитби, раждания, умирания и естествено нарастване на населението по години
- **Printed Title (FR):** Mariages, naissances, décès et accroissement naturel de la population par années
- **Source Volume / Pages:** SG_1942_p92-93_pdf114-115
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | Години / Периоди | Années / Périodes | Year / period | — | — | 0 | `1890`, `1898`, `1899` |
| 2 | `pop_mid_vital_scope` | integer | `scale` | `printed_primary` | Население къмъ срѣдата на годината | Population vers le milieu de l'année | Population toward the middle of the year | — | — | 0 | `3231600`, `3603000`, `3658900` |
| 3 | `marriages` | integer | `scale` | `printed_primary` | Женитби | Mariages | Marriages (number) | — | — | 0 | `29423`, `28232`, `32077` |
| 4 | `live_births_male` | integer | `scale` | `printed_primary` | Раждания  /  Живородени  /  м | Naissances  /  Nés vivants  /  h | Live births: male | — | — | 0 | `58990`, `73103`, `76844` |
| 5 | `live_births_female` | integer | `scale` | `printed_primary` | Раждания  /  Живородени  /  ж | Naissances  /  Nés vivants  /  f | Live births: female | — | — | 0 | `53782`, `67943`, `71328` |
| 6 | `live_births_total` | integer | `scale` | `printed_agg_rate` | Раждания  /  Живородени  /  об | Naissances  /  Nés vivants  /  t | Live births: total | — | — | 0 | `112772`, `141046`, `148172` |
| 7 | `stillbirths_male` | integer | `scale` | `printed_primary` | Раждания  /  Мъртвородени  /  м | Naissances  /  Mort-nés  /  h | Stillbirths: male | — | — | 0 | `191`, `499`, `508` |
| 8 | `stillbirths_female` | integer | `scale` | `printed_primary` | Раждания  /  Мъртвородени  /  ж | Naissances  /  Mort-nés  /  f | Stillbirths: female | — | — | 0 | `174`, `391`, `326` |
| 9 | `stillbirths_total` | integer | `scale` | `printed_agg_rate` | Раждания  /  Мъртвородени  /  об | Naissances  /  Mort-nés  /  t | Stillbirths: total | — | — | 0 | `365`, `890`, `834` |
| 10 | `deaths_male` | integer | `scale` | `printed_primary` | Умирания  /  м | Décès  /  h | Deaths: male | — | — | 0 | `35515`, `42769`, `46498` |
| 11 | `deaths_female` | integer | `scale` | `printed_primary` | Умирания  /  ж | Décès  /  f | Deaths: female | — | — | 0 | `32339`, `39956`, `43826` |
| 12 | `deaths_total` | integer | `scale` | `printed_agg_rate` | Умирания  /  об | Décès  /  t | Deaths: total | — | — | 0 | `67854`, `82725`, `90324` |
| 13 | `nat_increase_male` | integer | `scale` | `printed_agg_rate` | Естествено нарастване  /  м | Accroissement naturel  /  h | Natural increase: male | — | — | 0 | `23475`, `30334`, `30346` |
| 14 | `nat_increase_female` | integer | `scale` | `printed_agg_rate` | Естествено нарастване  /  ж | Accroissement naturel  /  f | Natural increase: female | — | — | 0 | `21443`, `27987`, `27502` |
| 15 | `nat_increase_total` | integer | `scale` | `printed_agg_rate` | Естествено нарастване  /  об | Accroissement naturel  /  t | Natural increase: total | — | — | 0 | `44918`, `58321`, `57848` |
| 16 | `marriage_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  женитби | Proportion pour mille habitants  /  mariages | Marriages per 1,000 inhabitants | — | — | 0 | `9.1`, `7.8`, `8.8` |
| 17 | `live_birth_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  живородени | Proportion pour mille habitants  /  nés vivants | Live births per 1,000 inhabitants | — | — | 0 | `34.9`, `39.2`, `40.5` |
| 18 | `death_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  умирания | Proportion pour mille habitants  /  décès | Deaths per 1,000 inhabitants | — | — | 0 | `21.0`, `23.0`, `24.7` |
| 19 | `nat_increase_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  естествено нарастване | Proportion pour mille habitants  /  accroissement naturel | Natural increase per 1,000 inhabitants | — | — | 0 | `13.9`, `16.2`, `15.8` |
| 20 | `sex_ratio_live_m_per1000f` | integer | `scale` | `printed_agg_rate` | Момчета на 1000 момичета  /  между живороденитѣ | Proportion des garçons pour 1000 filles  /  parmi les enfants nés vivants | Boys per 1,000 girls among live births | — | — | 0 | `1097`, `1076`, `1077` |
| 21 | `sex_ratio_still_m_per1000f` | integer | `scale` | `printed_agg_rate` | Момчета на 1000 момичета  /  между мъртвороденитѣ | Proportion des garçons pour 1000 filles  /  parmi les mort-nés | Boys per 1,000 girls among stillbirths | — | — | 0 | `1098`, `1276`, `1558` |
| 22 | `sex_ratio_deaths_m_per1000f` | integer | `scale` | `printed_agg_rate` | Умрѣли мѫже на 1000 умрѣли жени | Hommes décédés pour 1000 femmes décédées | Deceased men per 1,000 deceased women | — | — | 0 | `1098`, `1070`, `1061` |
| 23 | `stillbirth_rate_male_per1000` | numeric | `scale` | `printed_agg_rate` | Мъртвородени на 1000 раждания  /  момчета | Proportion des mort-nés pour 1000 naissances  /  garçons | Stillbirths per 1,000 births: boys | — | — | 0 | `3.2`, `6.8`, `6.6` |
| 24 | `stillbirth_rate_female_per1000` | numeric | `scale` | `printed_agg_rate` | Мъртвородени на 1000 раждания  /  момичета | Proportion des mort-nés pour 1000 naissances  /  filles | Stillbirths per 1,000 births: girls | — | — | 0 | `3.2`, `5.7`, `4.6` |
| 25 | `stillbirth_rate_total_per1000` | numeric | `scale` | `printed_agg_rate` | Мъртвородени на 1000 раждания  /  общо | Proportion des mort-nés pour 1000 naissances  /  total | Stillbirths per 1,000 births: total | — | — | 0 | `3.2`, `6.3`, `5.6` |
| 26 | `territory_regime` | string | `nominal` | `structural_key` | — | — | Curator territorial regime label | — | — | 0 | `1886-1913_PostUnification_96...`, `1914-1915_PostBucharest_1118...`, `1916-1919_WWI_114425km2` |
| 27 | `flag_calendar_1916` | integer | `nominal` | `structural_key` | — | — | Flag for 1916 Gregorian calendar reform year | — | — | 0 | `0`, `1` |
| 28 | `flag_war_registration_scope` | integer | `nominal` | `structural_key` | — | — | Flag for war-period registration scope | — | — | 0 | `0`, `1` |
| 29 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source | — | — | 37 | `pop_mid_vital_scope reflects...`, `Original 1942 print gives st...` |
| 30 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `SG_1942_p92-93_pdf114-115` |
