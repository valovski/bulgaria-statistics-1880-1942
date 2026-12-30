# Per-Table Codebook: `bulgaria_master_panel_1881_1942.csv`

- **Primary CSV:** [`datasets/01_national_time_series/bulgaria_master_panel_1881_1942.csv`](../../01_national_time_series/bulgaria_master_panel_1881_1942.csv) (`62` rows × `245` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** Обобщен национален панел на Царство България (1881–1942)
- **Printed Title (FR):** Panel national synthétique du Royaume de Bulgarie (1881–1942)
- **Source Volume / Pages:** Synthesized from Layer 01 national tables (see master_panel_provenance.csv)
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Archival Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) and Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | 1938; 1939; 1940; 1941 | 1938; 1939; 1940; 1941 | Year (unpivoted from 1938–1941 column groups) | — | — | 0 | `1881`, `1882`, `1883` |
| 2 | `is_census_start` | integer | `nominal` | `structural_key` | * | * | Indicator derived from '*' marker on census-start years | — | — | 0 | `0`, `1` |
| 3 | `area_km2` | numeric | `scale` | `printed_primary` | Повърхнина кв. клм. | Superficie klm. carrés | Area in square kilometers | — | — | 0 | `97985.1`, `96345.5`, `111836.9` |
| 4 | `pop_start_male` | integer | `scale` | `printed_primary` | Къмъ началото на годината  /  мѫже | Vers le début de l'année  /  hommes | Population toward the beginning of the year: male | — | — | 0 | `1454000`, `1482500`, `1511800` |
| 5 | `pop_start_female` | integer | `scale` | `printed_primary` | Къмъ началото на годината  /  жени | Vers le début de l'année  /  femmes | Population toward the beginning of the year: female | — | — | 0 | `1398600`, `1426400`, `1455000` |
| 6 | `pop_start_total` | integer | `scale` | `printed_agg_rate` | Къмъ началото на годината  /  общо | Vers le début de l'année  /  total | Population toward the beginning of the year: total | — | — | 0 | `2852600`, `2908900`, `2966800` |
| 7 | `pop_mid_male` | numeric | `scale` | `printed_primary` | Къмъ срѣдата на годината  /  мѫже | Vers le milieu de l'année  /  hommes | Population toward the middle of the year: male | — | — | 1 | `1468300.0`, `1497100.0`, `1526750.0` |
| 8 | `pop_mid_female` | numeric | `scale` | `printed_primary` | Къмъ срѣдата на годината  /  жени | Vers le milieu de l'année  /  femmes | Population toward the middle of the year: female | — | — | 1 | `1412500.0`, `1440700.0`, `1469650.0` |
| 9 | `pop_mid_total` | numeric | `scale` | `curator_derived` | Къмъ срѣдата на годината  /  общо | Vers le milieu de l'année  /  total | Population toward the middle of the year: total | **D4:** Joined mid-year total population denominator from demography_01_population_1881_1942.csv (not printed on SG 1942 pp. 796-797) | — | 1 | `2880800.0`, `2937800.0`, `2996400.0` |
| 10 | `density_start_per_km2` | numeric | `scale` | `printed_agg_rate` | Гѫстота на населението къмъ началото на годината | Densité de la population au début de l'année | Population density at the beginning of the year (per sq. km) | — | — | 0 | `29.1`, `29.7`, `30.3` |
| 11 | `territory_regime` | string | `nominal` | `structural_key` | — | — | Curator territorial regime label | — | — | 0 | `1881-1885_Principality_Easte...`, `1886-1913_PostUnification_96...`, `1914-1915_PostBucharest_1118...` |
| 12 | `territory_code` | integer | `nominal` | `structural_key` | — | — | Curator territorial regime numeric code | — | — | 0 | `1`, `2`, `3` |
| 13 | `flag_calendar_1916` | integer | `nominal` | `structural_key` | — | — | Flag for 1916 Gregorian calendar reform year | — | — | 0 | `0`, `1` |
| 14 | `flag_war_period` | integer | `nominal` | `structural_key` | — | — | Flag for war period rows | — | — | 0 | `0`, `1` |
| 15 | `pop_mid_vital_scope` | numeric | `scale` | `printed_primary` | Население къмъ срѣдата на годината | Population vers le milieu de l'année | Population toward the middle of the year | — | — | 17 | `3231600.0`, `3603000.0`, `3658900.0` |
| 16 | `marriages` | numeric | `scale` | `printed_primary` | Женитби | Mariages | Marriages (number) | — | — | 17 | `29423.0`, `28232.0`, `32077.0` |
| 17 | `live_births_male` | numeric | `scale` | `printed_primary` | Раждания  /  Живородени  /  м | Naissances  /  Nés vivants  /  h | Live births: male | — | — | 17 | `58990.0`, `73103.0`, `76844.0` |
| 18 | `live_births_female` | numeric | `scale` | `printed_primary` | Раждания  /  Живородени  /  ж | Naissances  /  Nés vivants  /  f | Live births: female | — | — | 17 | `53782.0`, `67943.0`, `71328.0` |
| 19 | `live_births_total` | numeric | `scale` | `printed_agg_rate` | Раждания  /  Живородени  /  об | Naissances  /  Nés vivants  /  t | Live births: total | — | — | 17 | `112772.0`, `141046.0`, `148172.0` |
| 20 | `stillbirths_male` | numeric | `scale` | `printed_primary` | Раждания  /  Мъртвородени  /  м | Naissances  /  Mort-nés  /  h | Stillbirths: male | — | — | 17 | `191.0`, `499.0`, `508.0` |
| 21 | `stillbirths_female` | numeric | `scale` | `printed_primary` | Раждания  /  Мъртвородени  /  ж | Naissances  /  Mort-nés  /  f | Stillbirths: female | — | — | 17 | `174.0`, `391.0`, `326.0` |
| 22 | `stillbirths_total` | numeric | `scale` | `printed_agg_rate` | Раждания  /  Мъртвородени  /  об | Naissances  /  Mort-nés  /  t | Stillbirths: total | — | — | 17 | `365.0`, `890.0`, `834.0` |
| 23 | `deaths_male` | numeric | `scale` | `printed_primary` | Умирания  /  м | Décès  /  h | Deaths: male | — | — | 17 | `35515.0`, `42769.0`, `46498.0` |
| 24 | `deaths_female` | numeric | `scale` | `printed_primary` | Умирания  /  ж | Décès  /  f | Deaths: female | — | — | 17 | `32339.0`, `39956.0`, `43826.0` |
| 25 | `deaths_total` | numeric | `scale` | `printed_agg_rate` | Умирания  /  об | Décès  /  t | Deaths: total | — | — | 17 | `67854.0`, `82725.0`, `90324.0` |
| 26 | `nat_increase_male` | numeric | `scale` | `printed_agg_rate` | Естествено нарастване  /  м | Accroissement naturel  /  h | Natural increase: male | — | — | 17 | `23475.0`, `30334.0`, `30346.0` |
| 27 | `nat_increase_female` | numeric | `scale` | `printed_agg_rate` | Естествено нарастване  /  ж | Accroissement naturel  /  f | Natural increase: female | — | — | 17 | `21443.0`, `27987.0`, `27502.0` |
| 28 | `nat_increase_total` | numeric | `scale` | `printed_agg_rate` | Естествено нарастване  /  об | Accroissement naturel  /  t | Natural increase: total | — | — | 17 | `44918.0`, `58321.0`, `57848.0` |
| 29 | `marriage_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  женитби | Proportion pour mille habitants  /  mariages | Marriages per 1,000 inhabitants | — | — | 17 | `9.1`, `7.8`, `8.8` |
| 30 | `live_birth_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  живородени | Proportion pour mille habitants  /  nés vivants | Live births per 1,000 inhabitants | — | — | 17 | `34.9`, `39.2`, `40.5` |
| 31 | `death_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  умирания | Proportion pour mille habitants  /  décès | Deaths per 1,000 inhabitants | — | — | 17 | `21.0`, `23.0`, `24.7` |
| 32 | `nat_increase_rate_per1000` | numeric | `scale` | `printed_agg_rate` | На хиляда жители  /  естествено нарастване | Proportion pour mille habitants  /  accroissement naturel | Natural increase per 1,000 inhabitants | — | — | 17 | `13.9`, `16.2`, `15.8` |
| 33 | `sex_ratio_live_m_per1000f` | numeric | `scale` | `printed_agg_rate` | Момчета на 1000 момичета  /  между живороденитѣ | Proportion des garçons pour 1000 filles  /  parmi les enfants nés vivants | Boys per 1,000 girls among live births | — | — | 17 | `1097.0`, `1076.0`, `1077.0` |
| 34 | `sex_ratio_still_m_per1000f` | numeric | `scale` | `printed_agg_rate` | Момчета на 1000 момичета  /  между мъртвороденитѣ | Proportion des garçons pour 1000 filles  /  parmi les mort-nés | Boys per 1,000 girls among stillbirths | — | — | 17 | `1098.0`, `1276.0`, `1558.0` |
| 35 | `sex_ratio_deaths_m_per1000f` | numeric | `scale` | `printed_agg_rate` | Умрѣли мѫже на 1000 умрѣли жени | Hommes décédés pour 1000 femmes décédées | Deceased men per 1,000 deceased women | — | — | 17 | `1098.0`, `1070.0`, `1061.0` |
| 36 | `stillbirth_rate_male_per1000` | numeric | `scale` | `printed_agg_rate` | Мъртвородени на 1000 раждания  /  момчета | Proportion des mort-nés pour 1000 naissances  /  garçons | Stillbirths per 1,000 births: boys | — | — | 17 | `3.2`, `6.8`, `6.6` |
| 37 | `stillbirth_rate_female_per1000` | numeric | `scale` | `printed_agg_rate` | Мъртвородени на 1000 раждания  /  момичета | Proportion des mort-nés pour 1000 naissances  /  filles | Stillbirths per 1,000 births: girls | — | — | 17 | `3.2`, `5.7`, `4.6` |
| 38 | `stillbirth_rate_total_per1000` | numeric | `scale` | `printed_agg_rate` | Мъртвородени на 1000 раждания  /  общо | Proportion des mort-nés pour 1000 naissances  /  total | Stillbirths per 1,000 births: total | — | — | 17 | `3.2`, `6.3`, `5.6` |
| 39 | `flag_war_registration_scope` | numeric | `nominal` | `structural_key` | — | — | Flag for war-period registration scope | — | — | 17 | `0.0`, `1.0` |
| 40 | `urban_pop_mid` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban pop mid | — | — | 33 | `838200.0`, `827500.0`, `840200.0` |
| 41 | `urban_birth_rate_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban birth rate per1000 | — | — | 33 | `21.1`, `31.4`, `30.5` |
| 42 | `urban_death_rate_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban death rate per1000 | — | — | 33 | `29.7`, `19.8`, `20.6` |
| 43 | `urban_nat_increase_rate_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban nat increase rate per1000 | — | — | 33 | `-8.6`, `11.6`, `9.9` |
| 44 | `rural_pop_mid` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Rural pop mid | — | — | 33 | `3355900.0`, `3406300.0`, `3433700.0` |
| 45 | `rural_birth_rate_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Rural birth rate per1000 | — | — | 33 | `26.8`, `48.4`, `42.6` |
| 46 | `rural_death_rate_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Rural death rate per1000 | — | — | 33 | `28.8`, `20.9`, `19.7` |
| 47 | `rural_nat_increase_rate_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Rural nat increase rate per1000 | — | — | 33 | `-2.0`, `27.5`, `22.9` |
| 48 | `legit_rate_under1y_per1000` | numeric | `scale` | `printed_agg_rate` | Законни  /  Умрѣли на възрасть до 1 год.  /  на 1000 родени | Légitimes  /  Décédés à l'âge jusqu'à 1 an  /  pour 1000 nés | Legitimate infants deceased up to 1 year per 1,000 births | — | — | 42 | `133.1`, `164.4`, `149.5` |
| 49 | `illegit_rate_under1y_per1000` | numeric | `scale` | `printed_agg_rate` | Незаконни  /  Умрѣли на възрасть до 1 година на 1000 родени | Illégitimes  /  Enfants décédés à l'âge de moins de 1 an pour 1000 enfants nés | Illegitimate infants deceased at age under 1 year per 1,000 births | — | — | 42 | `134.6`, `200.2`, `196.5` |
| 50 | `total_infant_deaths_under1y` | numeric | `scale` | `curator_derived` | — | — | Curator-computed sum of legitimate and illegitimate deaths under age 1 year | **D1:** legit_deaths_under1y + illegit_deaths_under1y | — | 42 | `24589.0`, `31702.0`, `31074.0` |
| 51 | `total_infant_mortality_per1000` | numeric | `scale` | `curator_derived` | — | — | Curator-computed total infant deaths under 1 year per 1,000 total live births | **D2:** 1000 * total_infant_deaths_under1y / total_live_births | — | 42 | `133.13`, `164.79`, `150.03` |
| 52 | `illegit_birth_share_pct` | numeric | `scale` | `curator_derived` | — | — | Curator-computed percentage share of illegitimate births in total live births | **D2:** 100 * illegit_live_births / total_live_births | — | 42 | `0.61`, `1.09`, `1.17` |
| 53 | `urban_infant_mortality_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban infant mortality per1000 | — | — | 42 | `146.81`, `158.74`, `152.51` |
| 54 | `rural_infant_mortality_per1000` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Rural infant mortality per1000 | — | — | 42 | `130.85`, `165.9`, `149.58` |
| 55 | `suicides_male` | numeric | `scale` | `printed_primary` | Самоубийства  /  м | Suicides  /  h | Suicides: male | — | — | 29 | `94.0`, `101.0`, `126.0` |
| 56 | `suicides_female` | numeric | `scale` | `printed_primary` | Самоубийства  /  ж | Suicides  /  f | Suicides: female | — | — | 29 | `31.0`, `35.0`, `36.0` |
| 57 | `suicides_total` | numeric | `scale` | `printed_agg_rate` | Самоубийства  /  общо | Suicides  /  total | Suicides: total | — | — | 26 | `125.0`, `136.0`, `162.0` |
| 58 | `attempts_male` | numeric | `scale` | `printed_primary` | Опити за самоубийство  /  м | Tentatives de suicide  /  h | Suicide attempts: male | — | — | 29 | `9.0`, `6.0`, `16.0` |
| 59 | `attempts_female` | numeric | `scale` | `printed_primary` | Опити за самоубийство  /  ж | Tentatives de suicide  /  f | Suicide attempts: female | — | — | 29 | `2.0`, `0.0`, `6.0` |
| 60 | `attempts_total` | numeric | `scale` | `printed_agg_rate` | Опити за самоубийство  /  общо | Tentatives de suicide  /  total | Suicide attempts: total | — | — | 26 | `11.0`, `6.0`, `18.0` |
| 61 | `suic_and_att_male` | numeric | `scale` | `printed_agg_rate` | Общо  /  м | Total  /  h | Total suicides and attempts: male | — | — | 29 | `103.0`, `107.0`, `142.0` |
| 62 | `suic_and_att_female` | numeric | `scale` | `printed_agg_rate` | Общо  /  ж | Total  /  f | Total suicides and attempts: female | — | — | 29 | `33.0`, `35.0`, `38.0` |
| 63 | `suic_and_att_total` | numeric | `scale` | `printed_agg_rate` | Общо  /  общо | Total  /  total | Total suicides and attempts: total | — | — | 26 | `136.0`, `142.0`, `180.0` |
| 64 | `suic_att_rate_male_per1M` | numeric | `scale` | `printed_agg_rate` | Самоубийства и опити за самоубийство на 1000000 жители  /  м | Suicides et tentatives de suicide pour 1000000 habitants  /  h | Suicides and suicide attempts per 1,000,000 inhabitants: male | — | — | 29 | `54.0`, `56.0`, `73.0` |
| 65 | `suic_att_rate_female_per1M` | numeric | `scale` | `printed_agg_rate` | Самоубийства и опити за самоубийство на 1000000 жители  /  ж | Suicides et tentatives de suicide pour 1000000 habitants  /  f | Suicides and suicide attempts per 1,000,000 inhabitants: female | — | — | 29 | `18.0`, `19.0`, `20.0` |
| 66 | `suic_att_rate_total_per1M` | numeric | `scale` | `printed_agg_rate` | Самоубийства и опити за самоубийство на 1000000 жители  /  общо | Suicides et tentatives de suicide pour 1000000 habitants  /  total | Suicides and suicide attempts per 1,000,000 inhabitants: total | — | — | 27 | `37.0`, `38.0`, `47.0` |
| 67 | `flag_attempts_reporting_shift_1926` | numeric | `nominal` | `structural_key` | — | — | Flag for 1926 shift in suicide attempts reporting | — | — | 26 | `0.0`, `1.0` |
| 68 | `urban_pop_share_pct` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban pop share pct | **D2:** urban_pop_mid / (urban_pop_mid + rural_pop_mid) * 100 | — | 33 | `19.99`, `19.55`, `19.66` |
| 69 | `completed_suicide_rate_per1M` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Completed suicide rate per1m | — | — | 26 | `33.6`, `36.1`, `42.3` |
| 70 | `wage_ordinary_worker_leva` | numeric | `scale` | `printed_primary` | Обикновенъ работникъ  /  лева | Ouvrier manoeuvre  /  leva | Daily wage of an ordinary worker / unskilled laborer (leva) | — | — | 15 | `1.78`, `1.7`, `1.73` |
| 71 | `wage_mason_leva` | numeric | `scale` | `printed_primary` | Зидарь  /  лева | Maçon  /  leva | Daily wage of a mason (leva) | — | — | 15 | `2.91`, `2.81`, `2.68` |
| 72 | `wage_ordinary_worker_idx1929_calc` | numeric | `scale` | `curator_derived` | — | — | Curator-recalculated wage index of an ordinary worker (1929 = 100) | **D3:** 100 * wage_ordinary_worker_leva / wage_ordinary_worker_leva[1929] (recalculated counterpart verifying printed index) | — | 15 | `2.9`, `2.8`, `2.4` |
| 73 | `wage_mason_idx1929_printed` | numeric | `scale` | `printed_agg_rate` | Зидарь  /  индекси 1929=100 | Maçon  /  indices 1929=100 | Wage index of a mason (1929 = 100, printed) | — | — | 15 | `2.6`, `2.5`, `2.4` |
| 74 | `skill_premium_mason_to_worker` | numeric | `scale` | `curator_derived` | — | — | Curator-computed ratio of mason daily wage to ordinary worker daily wage | **D2:** wage_mason_leva / wage_ordinary_worker_leva | — | 15 | `1.635`, `1.653`, `1.624` |
| 75 | `flag_currency_regime` | numeric | `nominal` | `structural_key` | — | — | Flag for currency regime period | — | — | 15 | `1.0`, `2.0`, `3.0` |
| 76 | `col_food_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Храна | 1929 = 100  /  Vivres | Cost-of-living index, food (1929 = 100) | — | — | 49 | `100.0`, `81.5`, `64.0` |
| 77 | `col_total_1908_12` | numeric | `scale` | `printed_agg_rate` | 1908–1912 = 100  /  Общо | 1908–1912 = 100  /  Total | Cost-of-living index, total (1908–1912 = 100) | — | — | 49 | `3281.0`, `3001.0`, `2621.0` |
| 78 | `col_total_1914` | numeric | `scale` | `printed_agg_rate` | 1914 = 100  /  Общо | 1914 = 100  /  Total | Cost-of-living index, total (1914 = 100) | — | — | 49 | `2941.0`, `2690.0`, `2349.0` |
| 79 | `col_total_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Общо | 1929 = 100  /  Total | Cost-of-living index, total (1929 = 100) | — | — | 49 | `100.0`, `91.5`, `79.9` |
| 80 | `real_wage_worker_idx1929` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Real wage worker idx1929 | **D2:** wage_ordinary_worker_idx1929_calc / col_total_1929 * 100 (uses calculated 66.3 for 1933, not inverted-digit print typo 96.3) | — | 49 | `100.0`, `98.8`, `100.8` |
| 81 | `real_wage_mason_idx1929` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Real wage mason idx1929 | **D2:** wage_mason_idx1929_printed / col_total_1929 * 100 | — | 49 | `100.0`, `100.3`, `100.4` |
| 82 | `wheat_primary_kgha` | numeric | `scale` | `curator_derived` | — | — | Primary wheat yield per hectare coalescing combined wheat (1896/97–1898/99, 1936/37–1939/40) and winter wheat (1902/03–1935/36) (kg/ha) | **D4:** wheat_combined_kgha for 1896/97-1898/99 and 1936/37-1939/40 where NSI printed a single combined column; wheat_winter_kgha for 1902/03-1935/36 where NSI split winter/spring wheat | — | 21 | `896.0`, `1182.0`, `713.0` |
| 83 | `maize_kgha` | numeric | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  царевица  /  килограми | Céréales (grain)  /  maïs | Yield per hectare, maize (kg/ha) | — | — | 21 | `1991.0`, `1939.0`, `1163.0` |
| 84 | `oats_kgha` | numeric | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  овесъ  /  килограми | Céréales (grain)  /  avoine | Yield per hectare, oats (kg/ha) | — | — | 21 | `898.0`, `1105.0`, `613.0` |
| 85 | `tobacco_kgha` | numeric | `scale` | `printed_agg_rate` | Индустриални растения  /  тютюнъ  /  килограми | tabac | Yield per hectare, tobacco (kg/ha) | — | — | 21 | `737.0`, `987.0`, `775.0` |
| 86 | `sugar_beet_kgha` | numeric | `scale` | `printed_agg_rate` | Индустриални растения  /  захарно цвекло  /  килограми | betteraves à sucre | Yield per hectare, sugar beet (kg/ha) | — | — | 22 | `12784.0`, `18777.0`, `12379.0` |
| 87 | `sunflower_kgha` | numeric | `scale` | `printed_agg_rate` | Индустриални растения  /  слънчогледъ  /  килограми | tournesol | Yield per hectare, sunflower (kg/ha) | — | — | 41 | `644.0`, `635.0`, `720.0` |
| 88 | `salt_kg_pc` | numeric | `scale` | `curator_derived` | — | — | Salt consumption per capita (kg) | **D2:** salt_cons_tons * 1000 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601) | — | 37 | `11.86`, `15.63`, `18.17` |
| 89 | `tobacco_mfg_kg_pc` | numeric | `scale` | `curator_derived` | — | — | Manufactured tobacco consumption per capita (kg) | **D2:** tobacco_mfg_cons_tons * 1000 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601) | — | 37 | `0.616`, `0.444`, `0.411` |
| 90 | `sugar_kg_pc` | numeric | `scale` | `curator_derived` | — | — | Sugar consumption per capita (kg) | **D2:** sugar_cons_tons * 1000 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601) | — | 37 | `4.41`, `2.35`, `3.22` |
| 91 | `wine_L_pc` | numeric | `scale` | `curator_derived` | — | — | Wine consumption per capita (liters) | **D2:** wine_cons_hl * 100 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601) | — | 37 | `12.62`, `12.44`, `12.26` |
| 92 | `rakia_L_pc` | numeric | `scale` | `curator_derived` | — | — | Rakia consumption per capita (liters) | **D2:** rakia_cons_hl * 100 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601) | — | 37 | `1.43`, `1.52`, `1.57` |
| 93 | `beer_L_pc` | numeric | `scale` | `curator_derived` | — | — | Beer consumption per capita (liters) | **D2:** beer_cons_hl * 100 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601) | — | 37 | `4.59`, `1.66`, `0.25` |
| 94 | `wheat_rye_maslin_kg_pc` | numeric | `scale` | `curator_derived` | — | — | Wheat, rye and maslin remainder for sowing/consumption per capita (kg) | **D2:** wheat_rye_maslin_cons_tons * 1000 / pop_mid_total (numerator is Остатъкъ за посѣвъ и консумация — includes sowing; not printed per capita in SG 1942 pp. 600-601) | — | 37 | `292.1`, `173.4`, `138.4` |
| 95 | `maize_kg_pc` | numeric | `scale` | `curator_derived` | — | — | Maize remainder for sowing/consumption per capita (kg) | **D2:** maize_cons_tons * 1000 / pop_mid_total (numerator is Остатъкъ за посѣвъ и консумация — includes sowing; not printed per capita in SG 1942 pp. 600-601) | — | 37 | `96.8`, `79.7`, `39.2` |
| 96 | `crime_office_conv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime office conv | — | — | 41 | `126.0`, `187.0`, `224.0` |
| 97 | `crime_persons_conv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime persons conv | — | — | 41 | `2888.0`, `3072.0`, `3968.0` |
| 98 | `crime_property_conv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime property conv | — | — | 41 | `7607.0`, `8272.0`, `9951.0` |
| 99 | `crime_state_conv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime state conv | — | — | 41 | `471.0`, `518.0`, `846.0` |
| 100 | `crime_total_conv` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime total conv | — | — | 41 | `11092.0`, `12049.0`, `14989.0` |
| 101 | `crime_office_conv_per100k` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime office conv per100k | — | — | 41 | `2.57`, `3.74`, `4.39` |
| 102 | `crime_persons_conv_per100k` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime persons conv per100k | — | — | 41 | `58.97`, `61.46`, `77.79` |
| 103 | `crime_property_conv_per100k` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime property conv per100k | — | — | 41 | `155.34`, `165.51`, `195.08` |
| 104 | `crime_state_conv_per100k` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime state conv per100k | — | — | 41 | `9.62`, `10.36`, `16.58` |
| 105 | `crime_total_conv_per100k` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime total conv per100k | — | — | 41 | `226.51`, `241.08`, `293.84` |
| 106 | `crime_total_perp` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime total perp | — | — | 41 | `14790.0`, `15814.0`, `15103.0` |
| 107 | `crime_total_perp_per100k` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Crime total perp per100k | — | — | 41 | `302.02`, `316.41`, `296.07` |
| 108 | `flag_right_censored_perp` | numeric | `nominal` | `structural_key` | — | — | Curator flag for right-censored perpetration-year counts | — | — | 41 | `0.0`, `1.0` |
| 109 | `flag_post_1934_special_laws` | numeric | `nominal` | `structural_key` | — | — | Curator flag for post-1934 special laws series break | — | — | 41 | `0.0`, `1.0` |
| 110 | `edu_schools_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Edu schools total | — | — | 39 | `5378.0`, `6334.0`, `7085.0` |
| 111 | `edu_students_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Edu students total | — | — | 39 | `568629.0`, `702894.0`, `746329.0` |
| 112 | `edu_teachers_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Edu teachers total | — | — | 39 | `14592.0`, `19843.0`, `21919.0` |
| 113 | `edu_university_students` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Edu university students | — | — | 39 | `2380.0`, `5487.0`, `3509.0` |
| 114 | `edu_students_per_teacher` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Edu students per teacher | **D2:** edu_students_total / edu_teachers_total | — | 39 | `38.97`, `35.42`, `34.05` |
| 115 | `election_turnout_total_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Election turnout total pct | — | — | 50 | `41.2`, `50.2`, `47.4` |
| 116 | `election_turnout_urban_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Election turnout urban pct | — | — | 50 | `43.7`, `46.4`, `38.7` |
| 117 | `election_turnout_rural_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Election turnout rural pct | — | — | 50 | `40.4`, `51.3`, `49.7` |
| 118 | `election_electors_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Election electors total | — | — | 50 | `839605.0`, `931633.0`, `844909.0` |
| 119 | `divorces_urban` | numeric | `scale` | `printed_primary` | Въ градоветѣ | Dans les villes | Divorces in towns/cities (number) | — | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 46 | `561.0`, `516.0`, `524.0` |
| 120 | `divorces_rural` | numeric | `scale` | `printed_primary` | Въ селата | Dans les villages | Divorces in villages (number) | — | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 46 | `851.0`, `823.0`, `763.0` |
| 121 | `divorces_total` | numeric | `scale` | `printed_agg_rate` | Общо | Ensemble | Total divorces (number) | — | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 46 | `1412.0`, `1339.0`, `1287.0` |
| 122 | `divorces_urban_per1000mar` | numeric | `scale` | `printed_agg_rate` | На 1000 женитби  /  Въ градоветѣ | Pour 1000 nouveaux mariages  /  Dans les villes | Divorces in towns/cities per 1,000 marriages (FR: new marriages) | — | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 46 | `70.4`, `69.5`, `65.6` |
| 123 | `divorces_rural_per1000mar` | numeric | `scale` | `printed_agg_rate` | На 1000 женитби  /  Въ селата | Pour 1000 nouveaux mariages  /  Dans les villages | Divorces in villages per 1,000 marriages (FR: new marriages) | — | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 46 | `22.8`, `23.1`, `19.7` |
| 124 | `divorces_total_per1000mar` | numeric | `scale` | `printed_agg_rate` | На 1000 женитби  /  Общо | Pour 1000 nouveaux mariages  /  Ensemble | Total divorces per 1,000 marriages (FR: new marriages) | — | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 46 | `31.1`, `27.5`, `29.1` |
| 125 | `labor_strikes_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Labor strikes n | — | — | 47 | `190.0`, `59.0`, `0.0` |
| 126 | `labor_strike_estab_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Labor strike estab n | — | — | 47 | `190.0`, `59.0`, `0.0` |
| 127 | `labor_strike_days_cal` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Labor strike days cal | — | — | 47 | `3504.0`, `720.0`, `0.0` |
| 128 | `labor_strikers_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Labor strikers n | — | — | 47 | `15361.0`, `2640.0`, `0.0` |
| 129 | `labor_strikes_full_succ` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Labor strikes full succ | — | — | 47 | `27.0`, `14.0`, `0.0` |
| 130 | `labor_strikes_part_succ` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Labor strikes part succ | — | — | 47 | `100.0`, `15.0`, `0.0` |
| 131 | `labor_strikes_failure` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Labor strikes failure | — | — | 47 | `63.0`, `30.0`, `0.0` |
| 132 | `mig_emigrants_m` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Mig emigrants m | — | — | 57 | `12323.0`, `13209.0`, `20798.0` |
| 133 | `mig_emigrants_f` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Mig emigrants f | — | — | 57 | `8093.0`, `8540.0`, `8323.0` |
| 134 | `mig_emigrants_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Mig emigrants total | — | — | 57 | `20416.0`, `21749.0`, `29121.0` |
| 135 | `mig_immigrants_m` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Mig immigrants m | — | — | 57 | `1153.0`, `1114.0`, `769.0` |
| 136 | `mig_immigrants_f` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Mig immigrants f | — | — | 57 | `470.0`, `547.0`, `322.0` |
| 137 | `mig_immigrants_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Mig immigrants total | — | — | 57 | `1623.0`, `1661.0`, `1091.0` |
| 138 | `mig_net_balance` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Mig net balance | — | — | 57 | `-18793.0`, `-20088.0`, `-28030.0` |
| 139 | `uni_sofia_enr_m` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia enr m | — | — | 51 | `4258.0`, `5159.0`, `5415.0` |
| 140 | `uni_sofia_enr_f` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia enr f | — | — | 51 | `1850.0`, `2045.0`, `2087.0` |
| 141 | `uni_sofia_enr_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia enr total | — | — | 51 | `6108.0`, `7204.0`, `7502.0` |
| 142 | `uni_sofia_grad_m` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia grad m | — | — | 51 | `457.0`, `523.0`, `546.0` |
| 143 | `uni_sofia_grad_f` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia grad f | — | — | 51 | `170.0`, `174.0`, `188.0` |
| 144 | `uni_sofia_grad_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia grad total | — | — | 51 | `627.0`, `697.0`, `734.0` |
| 145 | `uni_sofia_female_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia female pct | — | — | 51 | `30.29`, `28.39`, `27.82` |
| 146 | `cult_newspapers_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult newspapers n | — | — | 58 | `531.0`, `513.0`, `522.0` |
| 147 | `cult_magazines_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult magazines n | — | — | 58 | `381.0`, `393.0`, `404.0` |
| 148 | `cult_periodicals_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult periodicals total | — | — | 58 | `912.0`, `906.0`, `926.0` |
| 149 | `cult_books_bg_orig` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult books bg orig | — | — | 59 | `2786.0`, `2659.0`, `2323.0` |
| 150 | `cult_books_bg_trans` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult books bg trans | — | — | 59 | `382.0`, `368.0`, `417.0` |
| 151 | `cult_books_foreign` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult books foreign | — | — | 59 | `145.0`, `66.0`, `104.0` |
| 152 | `cult_books_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult books total | — | — | 59 | `3329.0`, `3122.0`, `2894.0` |
| 153 | `cult_books_sociology` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult books sociology | — | — | 59 | `325.0`, `304.0`, `257.0` |
| 154 | `cult_theater_attendance` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult theater attendance | — | — | 57 | `1339370.0`, `1456996.0`, `1520609.0` |
| 155 | `cult_theater_perfs` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult theater perfs | — | — | 57 | `3624.0`, `4017.0`, `4030.0` |
| 156 | `cult_theater_rev_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult theater rev 1000lv | — | — | 57 | `19681.0`, `18877.0`, `20848.0` |
| 157 | `cult_cinemas_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult cinemas n | — | — | 59 | `155.0`, `160.0`, `197.0` |
| 158 | `cult_cinema_films_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cult cinema films n | — | — | 59 | `10524.0`, `11883.0`, `13703.0` |
| 159 | `census_urban_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Census urban pct | — | — | 54 | `18.8`, `19.7`, `19.8` |
| 160 | `census_literacy_pct_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Census literacy pct total | — | — | 58 | `33.51`, `44.46`, `47.86` |
| 161 | `census_literacy_pct_female` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Census literacy pct female | — | — | 58 | `20.4`, `33.18`, `37.2` |
| 162 | `census_orthodox_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Census orthodox pct | — | — | 55 | `76.86`, `78.74`, `80.64` |
| 163 | `census_bulgarian_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Census bulgarian pct | — | — | 59 | `80.64`, `81.45`, `81.32` |
| 164 | `health_doctors_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health doctors n | — | — | 56 | `2809.0`, `2945.0`, `3098.0` |
| 165 | `health_dentists_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health dentists n | — | — | 56 | `1042.0`, `1105.0`, `1163.0` |
| 166 | `health_feldshers_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health feldshers n | — | — | 56 | `1241.0`, `1247.0`, `1193.0` |
| 167 | `health_midwives_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health midwives n | — | — | 56 | `877.0`, `937.0`, `925.0` |
| 168 | `health_tb_beds_n` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health tb beds n | **D1:** Sum of the 5 printed tuberculosis bed columns on SG 1942 p. 142 Table 2 (state + private pulmonary sanatoria + targeted TB sanatoria + hospital TB wards + climatic stations) | — | 57 | `2377.0`, `2479.0`, `2471.0` |
| 169 | `health_contag_cases` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health contag cases | — | — | 56 | `35070.0`, `36458.0`, `27013.0` |
| 170 | `health_contag_deaths` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health contag deaths | — | — | 56 | `2082.0`, `2072.0`, `1830.0` |
| 171 | `infra_rail_km` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra rail km | — | — | 45 | `693.04`, `1934.166`, `2337.925` |
| 172 | `infra_post_stations` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra post stations | — | — | 50 | `374.0`, `575.0`, `576.0` |
| 173 | `infra_letters_1000` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra letters 1000 | — | — | 50 | `26401.0`, `16431.0`, `14422.0` |
| 174 | `infra_tel_subscribers` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra tel subscribers | — | — | 49 | `17212.0`, `17373.0`, `17598.0` |
| 175 | `infra_telegrams_1000` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra telegrams 1000 | — | — | 50 | `1794.0`, `2421.0`, `2109.0` |
| 176 | `infra_radio_rev_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra radio rev 1000lv | — | — | 56 | `6748.0`, `12170.0`, `15280.0` |
| 177 | `infra_radio_subs_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra radio subs n | — | — | 61 | `109367.0` |
| 178 | `trade_imports_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade imports 1000lv | — | — | 11 | `81348.0`, `77303.0`, `90868.0` |
| 179 | `trade_exports_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade exports 1000lv | — | — | 11 | `71065.0`, `74640.0`, `91464.0` |
| 180 | `trade_imports_1000chf` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade imports 1000chf | — | — | 11 | `81348.0`, `77303.0`, `90868.0` |
| 181 | `trade_exports_1000chf` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade exports 1000chf | — | — | 11 | `71065.0`, `74640.0`, `91464.0` |
| 182 | `trade_balance_1000lv` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade balance 1000lv | **D2:** Revenue/exports minus expenditure/imports | — | 11 | `-10283.0`, `-2663.0`, `596.0` |
| 183 | `trade_exp_per_100_imp` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade exp per 100 imp | — | — | 11 | `87.4`, `96.6`, `100.7` |
| 184 | `trade_germany_imp_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade germany imp pct | — | — | 57 | `58.2`, `52.0`, `65.5` |
| 185 | `trade_germany_exp_pct` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade germany exp pct | — | — | 57 | `47.1`, `58.9`, `67.8` |
| 186 | `budget_exp_total_1000lv` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget exp total 1000lv | — | — | 55 | `260715.0`, `6273967.0`, `7170977.0` |
| 187 | `budget_exp_war_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget exp war 1000lv | — | — | 55 | `53646.0`, `1584345.0`, `2143337.0` |
| 188 | `budget_exp_edu_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget exp edu 1000lv | — | — | 55 | `26220.0`, `849387.0`, `878501.0` |
| 189 | `budget_exp_debt_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget exp debt 1000lv | — | — | 55 | `57370.0`, `1951935.0`, `2104507.0` |
| 190 | `budget_exp_interior_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget exp interior 1000lv | — | — | 55 | `14110.0`, `457334.0`, `508592.0` |
| 191 | `budget_war_pct_reg` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget war pct reg | — | — | 55 | `26.04`, `25.79`, `30.26` |
| 192 | `budget_edu_pct_reg` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget edu pct reg | — | — | 55 | `12.73`, `13.83`, `12.4` |
| 193 | `coop_total_n` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Coop total n | — | — | 58 | `3306.0`, `3502.0`, `3734.0` |
| 194 | `coop_members_total` | numeric | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Coop members total | — | — | 58 | `924672.0`, `995805.0`, `1052325.0` |
| 195 | `fin_protested_bills_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Fin protested bills n | — | — | 47 | `188845.0`, `199599.0`, `247528.0` |
| 196 | `fin_protested_1000lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Fin protested 1000lv | — | — | 47 | `1585034.0`, `1431896.0`, `2123416.0` |
| 197 | `fin_bankruptcies_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Fin bankruptcies n | — | — | 54 | `22.0`, `16.0`, `20.0` |
| 198 | `accidents_work_n` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Accidents work n | — | — | 57 | `5880.0`, `7069.0`, `6994.0` |
| 199 | `accidents_work_fatal` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Accidents work fatal | — | — | 57 | `146.0`, `154.0`, `147.0` |
| 200 | `trade_imports_chf_pc` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade imports chf pc | **D2:** (trade_imports_1000chf * 1000) / pop_mid_total | — | 12 | `24.93`, `23.46`, `27.24` |
| 201 | `trade_exports_chf_pc` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade exports chf pc | **D2:** (trade_exports_1000chf * 1000) / pop_mid_total | — | 12 | `21.78`, `22.65`, `27.41` |
| 202 | `trade_total_chf_pc` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade total chf pc | **D2:** ((trade_imports_1000chf + trade_exports_1000chf) * 1000) / pop_mid_total | — | 12 | `46.71`, `46.12`, `54.65` |
| 203 | `trade_balance_1000chf` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Trade balance 1000chf | **D2:** Revenue/exports minus expenditure/imports | — | 11 | `-10283.0`, `-2663.0`, `596.0` |
| 204 | `budget_war_to_edu_ratio` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Budget war to edu ratio | **D2:** budget_exp_war_1000lv / budget_exp_edu_1000lv | — | 55 | `2.05`, `1.87`, `2.44` |
| 205 | `health_doctors_per_10k` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health doctors per 10k | **D2:** (health_doctors_n / pop_mid_total) * 10000 | — | 56 | `4.56`, `4.74`, `4.95` |
| 206 | `health_dentists_per_10k` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health dentists per 10k | **D2:** (health_dentists_n / pop_mid_total) * 10000 | — | 56 | `1.69`, `1.78`, `1.86` |
| 207 | `health_midwives_per_10k` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health midwives per 10k | **D2:** (health_midwives_n / pop_mid_total) * 10000 | — | 56 | `1.43`, `1.51`, `1.48` |
| 208 | `health_tb_beds_per_100k` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Health tb beds per 100k | **D2:** (health_tb_beds_n / pop_mid_total) * 100000 (1941 not reported) | — | 57 | `38.62`, `39.94`, `39.52` |
| 209 | `infra_rail_km_per_1000km2` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra rail km per 1000km2 | **D2:** (infra_rail_km / area_km2) * 1000 (pre-1941 scope only) | — | 45 | `7.19`, `20.08`, `22.67` |
| 210 | `infra_rail_km_per_100k_pop` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra rail km per 100k pop | **D2:** (infra_rail_km / pop_mid_total) * 100000 (pre-1941 scope only) | — | 45 | `21.86`, `44.27`, `43.11` |
| 211 | `infra_tel_per_10k_pop` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra tel per 10k pop | **D2:** (infra_tel_subscribers / pop_mid_total) * 10000; masked to NA in 1941 (WWII territories mismatch) | — | 50 | `30.41`, `30.3`, `31.3` |
| 212 | `infra_letters_pc` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Infra letters pc | **D2:** (infra_letters_1000 * 1000) / pop_mid_total; masked to NA in 1941 (WWII territories mismatch) | — | 51 | `6.04`, `2.83`, `2.45` |
| 213 | `coop_members_pct_pop` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Coop members pct pop | **D2:** (coop_members_total / pop_mid_total) * 100 | — | 58 | `14.79`, `15.83`, `16.62` |
| 214 | `edu_students_per_1000_pop` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Edu students per 1000 pop | **D2:** (edu_students_total / pop_mid_total) * 1000; masked to NA in 1941-1942 (WWII territories mismatch) | — | 41 | `128.3`, `143.5`, `149.3` |
| 215 | `uni_sofia_grad_female_pct` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Uni sofia grad female pct | **D2:** (uni_sofia_grad_f / uni_sofia_grad_total) * 100 | — | 51 | `27.1`, `25.0`, `25.6` |
| 216 | `urban_to_rural_birth_ratio` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban to rural birth ratio | **D2:** urban_birth_rate_per1000 / rural_birth_rate_per1000 | — | 33 | `0.787`, `0.649`, `0.716` |
| 217 | `urban_to_rural_imr_ratio` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Urban to rural imr ratio | **D2:** urban_infant_mortality_per1000 / rural_infant_mortality_per1000 | — | 42 | `1.122`, `0.957`, `1.02` |
| 218 | `money_banknotes_dec_1000lv` | integer | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Money banknotes dec 1000lv | — | — | 36 | `110788`, `1492768`, `2298619` |
| 219 | `money_coins_dec_1000lv` | integer | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Money coins dec 1000lv | — | — | 48 | `136434`, `150735`, `233153` |
| 220 | `money_currency_total_dec_1000lv` | integer | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Money currency total dec 1000lv | **D1:** Total currency in circulation on Dec 31 = banknotes + coins (thousand leva) | — | 48 | `4309451`, `3759378`, `3528667` |
| 221 | `fx_chf_100_lv` | numeric | `scale` | `printed_agg_rate` | Швейцария — 100 франка | Suisse — 100 francs | BNB average selling exchange rate (devises): Switzerland, 100 francs (leva) | — | — | 31 | `100.4`, `100.6`, `103.5` |
| 222 | `fx_usd_1_lv` | numeric | `scale` | `printed_agg_rate` | Съединени-щати — 1 доларъ | Etats-Unis — 1 dollar | BNB average selling exchange rate (devises): United States, 1 dollar (leva) | — | — | 33 | `5.4`, `5.7`, `6.8` |
| 223 | `fx_gbp_1_lv` | numeric | `scale` | `printed_agg_rate` | Англия — 1 лира | Angleterre — 1 livre sterling | BNB average selling exchange rate (devises): England, 1 pound sterling (leva) | — | — | 31 | `25.4`, `26.2`, `27.9` |
| 224 | `fx_rm_100_lv` | numeric | `scale` | `printed_agg_rate` | Германия — 100 зл. марки / reichsmarks | Allemagne — 100 reichsmarks | BNB average selling exchange rate (devises): Germany, 100 gold marks / reichsmarks (leva) | — | — | 31 | `123.9`, `127.9`, `136.3` |
| 225 | `fx_frf_100_lv` | numeric | `scale` | `printed_agg_rate` | Франция — 100 франка | France — 100 francs | BNB average selling exchange rate (devises): France, 100 francs (leva) | — | — | 31 | `100.4`, `100.5`, `103.5` |
| 226 | `wpi_general_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100 -> Общъ индексъ | 1914 = 100 -> Indice général | Wholesale price index by commodity group (1914 = 100): general index | — | — | 49 | `3304`, `2682`, `2211` |
| 227 | `wpi_export_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на едро -> Търговско гледище -> износни стоки (1934/35 = 100.0) | Prix de gros -> Point de vue du commerce -> marchandises d'exportation (1934/35 = 100.0) | Wholesale prices (commerce point of view): export goods, 1934/35 = 100.0 | — | — | 49 | `243.8`, `176.1`, `150.0` |
| 228 | `wpi_import_1934_35` | numeric | `scale` | `printed_agg_rate` | Цени на едро -> Търговско гледище -> вносни стоки (1934/35 = 100.0) | Prix de gros -> Point de vue du commerce -> marchandises d'importation (1934/35 = 100.0) | Wholesale prices (commerce point of view): import goods, 1934/35 = 100.0 | — | — | 49 | `137.1`, `124.9`, `106.5` |
| 229 | `terms_of_trade_export_import` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Terms of trade export import | **D2:** 100 * wpi_export_goods / wpi_import_goods (Rule 4 standardized 3-decimal ratio; mirrors economy_10_wholesale_prices_rents_1914_1941.csv) | — | 49 | `177.8`, `141.0`, `140.8` |
| 230 | `rent_2room_12city_lv` | integer | `scale` | `printed_primary` | Две стаи и кухня -> Общо въ 12-тѣ града -> срѣденъ наемъ (лева) | Deux chambres et une cuisine -> Ensemble des 12 villes -> loyer moyen (leva) | 2-room dwelling rent — 12-city average (leva) | — | — | 52 | `43`, `1040`, `792` |
| 231 | `coal_grand_total_t` | integer | `scale` | `printed_primary` | Общо -> тона | Total général -> tonnes | Gross coal production: grand total (tonnes) | — | — | 18 | `76953`, `80645`, `104886` |
| 232 | `elec_prod_total_1000kwh` | integer | `scale` | `printed_primary` | Производство отъ електроцентрали* -> всичко -> въ хиляди киловатчаса | Production des centrales électriques* -> total -> en milliers de kilowattheures | Production from power stations: total (thousand kWh) | — | — | 53 | `128454`, `138104`, `140350` |
| 233 | `elec_capacity_kw` | integer | `scale` | `printed_primary` | Мощность на електропроизводителнитѣ машини въ всички електроцентрали -> к. в. | Puissance des machines productrices d'électricité dans toutes les centrales électriques -> k. w. | Capacity of electricity-producing machines in all power stations (kW) | — | — | 53 | `87170`, `99785`, `101718` |
| 234 | `ind_wage_male_lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Ind wage male lv | — | — | 57 | `52.8`, `54.24`, `56.56` |
| 235 | `ind_wage_female_lv` | numeric | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Ind wage female lv | — | — | 57 | `38.96`, `42.24`, `42.88` |
| 236 | `ind_wage_female_to_male_pct` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Ind wage female to male pct | **D2:** Female-to-male industrial daily wage ratio (%) | — | 57 | `73.79`, `77.88`, `75.81` |
| 237 | `welfare_ret_pensions_n` | integer | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Welfare ret pensions n | — | — | 47 | `27291`, `32837`, `36666` |
| 238 | `welfare_state_pensions_n` | integer | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Welfare state pensions n | — | — | 47 | `102755`, `100994`, `105198` |
| 239 | `welfare_socins_rev_1000lv` | integer | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Welfare socins rev 1000lv | — | — | 47 | `67999`, `68529`, `93962` |
| 240 | `welfare_socins_exp_1000lv` | integer | `scale` | `printed_primary` | — (Master Panel synthesis) | — (Master Panel synthesis) | Welfare socins exp 1000lv | — | — | 47 | `40815`, `54257`, `66592` |
| 241 | `cls_conscripts_total` | integer | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cls conscripts total | — | — | 51 | `16320`, `16440`, `16605` |
| 242 | `cls_workdays_state_total` | integer | `scale` | `printed_agg_rate` | — (Master Panel synthesis) | — (Master Panel synthesis) | Cls workdays state total | — | — | 52 | `1541736`, `1615157`, `1822284` |
| 243 | `money_banknotes_per_capita_lv` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Money banknotes per capita lv | **D2:** Derived: banknotes_dec_1000_lv * 1000 / pop_mid_total (leva per capita) | — | 37 | `25.36`, `295.52`, `450.67` |
| 244 | `coal_kg_per_capita` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Coal kg per capita | **D2:** Derived: coal_grand_total_t * 1000 / pop_mid_total (kg coal per capita) | — | 18 | `22.02`, `22.73`, `29.11` |
| 245 | `elec_kwh_per_capita` | numeric | `scale` | `curator_derived` | — (Master Panel synthesis) | — (Master Panel synthesis) | Elec kwh per capita | **D2:** Derived: elec_prod_total_1000kwh * 1000 / pop_mid_total (kWh per capita) | — | 53 | `21.55`, `22.87`, `23.0` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`pop_mid_total` (`D4`):** Joined mid-year total population denominator from demography_01_population_1881_1942.csv (not printed on SG 1942 pp. 796-797)
- **`total_infant_deaths_under1y` (`D1`):** legit_deaths_under1y + illegit_deaths_under1y
- **`total_infant_mortality_per1000` (`D2`):** 1000 * total_infant_deaths_under1y / total_live_births
- **`illegit_birth_share_pct` (`D2`):** 100 * illegit_live_births / total_live_births
- **`urban_pop_share_pct` (`D2`):** urban_pop_mid / (urban_pop_mid + rural_pop_mid) * 100
- **`wage_ordinary_worker_idx1929_calc` (`D3`):** 100 * wage_ordinary_worker_leva / wage_ordinary_worker_leva[1929] (recalculated counterpart verifying printed index)
- **`skill_premium_mason_to_worker` (`D2`):** wage_mason_leva / wage_ordinary_worker_leva
- **`real_wage_worker_idx1929` (`D2`):** wage_ordinary_worker_idx1929_calc / col_total_1929 * 100 (uses calculated 66.3 for 1933, not inverted-digit print typo 96.3)
- **`real_wage_mason_idx1929` (`D2`):** wage_mason_idx1929_printed / col_total_1929 * 100
- **`wheat_primary_kgha` (`D4`):** wheat_combined_kgha for 1896/97-1898/99 and 1936/37-1939/40 where NSI printed a single combined column; wheat_winter_kgha for 1902/03-1935/36 where NSI split winter/spring wheat
- **`salt_kg_pc` (`D2`):** salt_cons_tons * 1000 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)
- **`tobacco_mfg_kg_pc` (`D2`):** tobacco_mfg_cons_tons * 1000 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)
- **`sugar_kg_pc` (`D2`):** sugar_cons_tons * 1000 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)
- **`wine_L_pc` (`D2`):** wine_cons_hl * 100 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)
- **`rakia_L_pc` (`D2`):** rakia_cons_hl * 100 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)
- **`beer_L_pc` (`D2`):** beer_cons_hl * 100 / pop_mid_total (not printed per capita in SG 1942 pp. 600-601)
- **`wheat_rye_maslin_kg_pc` (`D2`):** wheat_rye_maslin_cons_tons * 1000 / pop_mid_total (numerator is Остатъкъ за посѣвъ и консумация — includes sowing; not printed per capita in SG 1942 pp. 600-601)
- **`maize_kg_pc` (`D2`):** maize_cons_tons * 1000 / pop_mid_total (numerator is Остатъкъ за посѣвъ и консумация — includes sowing; not printed per capita in SG 1942 pp. 600-601)
- **`edu_students_per_teacher` (`D2`):** edu_students_total / edu_teachers_total
- **`health_tb_beds_n` (`D1`):** Sum of the 5 printed tuberculosis bed columns on SG 1942 p. 142 Table 2 (state + private pulmonary sanatoria + targeted TB sanatoria + hospital TB wards + climatic stations)
- **`trade_balance_1000lv` (`D2`):** Revenue/exports minus expenditure/imports
- **`trade_imports_chf_pc` (`D2`):** (trade_imports_1000chf * 1000) / pop_mid_total
- **`trade_exports_chf_pc` (`D2`):** (trade_exports_1000chf * 1000) / pop_mid_total
- **`trade_total_chf_pc` (`D2`):** ((trade_imports_1000chf + trade_exports_1000chf) * 1000) / pop_mid_total
- **`trade_balance_1000chf` (`D2`):** Revenue/exports minus expenditure/imports
- **`budget_war_to_edu_ratio` (`D2`):** budget_exp_war_1000lv / budget_exp_edu_1000lv
- **`health_doctors_per_10k` (`D2`):** (health_doctors_n / pop_mid_total) * 10000
- **`health_dentists_per_10k` (`D2`):** (health_dentists_n / pop_mid_total) * 10000
- **`health_midwives_per_10k` (`D2`):** (health_midwives_n / pop_mid_total) * 10000
- **`health_tb_beds_per_100k` (`D2`):** (health_tb_beds_n / pop_mid_total) * 100000 (1941 not reported)
- **`infra_rail_km_per_1000km2` (`D2`):** (infra_rail_km / area_km2) * 1000 (pre-1941 scope only)
- **`infra_rail_km_per_100k_pop` (`D2`):** (infra_rail_km / pop_mid_total) * 100000 (pre-1941 scope only)
- **`infra_tel_per_10k_pop` (`D2`):** (infra_tel_subscribers / pop_mid_total) * 10000; masked to NA in 1941 (WWII territories mismatch)
- **`infra_letters_pc` (`D2`):** (infra_letters_1000 * 1000) / pop_mid_total; masked to NA in 1941 (WWII territories mismatch)
- **`coop_members_pct_pop` (`D2`):** (coop_members_total / pop_mid_total) * 100
- **`edu_students_per_1000_pop` (`D2`):** (edu_students_total / pop_mid_total) * 1000; masked to NA in 1941-1942 (WWII territories mismatch)
- **`uni_sofia_grad_female_pct` (`D2`):** (uni_sofia_grad_f / uni_sofia_grad_total) * 100
- **`urban_to_rural_birth_ratio` (`D2`):** urban_birth_rate_per1000 / rural_birth_rate_per1000
- **`urban_to_rural_imr_ratio` (`D2`):** urban_infant_mortality_per1000 / rural_infant_mortality_per1000
- **`money_currency_total_dec_1000lv` (`D1`):** Total currency in circulation on Dec 31 = banknotes + coins (thousand leva)
- **`terms_of_trade_export_import` (`D2`):** 100 * wpi_export_goods / wpi_import_goods (Rule 4 standardized 3-decimal ratio; mirrors economy_10_wholesale_prices_rents_1914_1941.csv)
- **`ind_wage_female_to_male_pct` (`D2`):** Female-to-male industrial daily wage ratio (%)
- **`money_banknotes_per_capita_lv` (`D2`):** Derived: banknotes_dec_1000_lv * 1000 / pop_mid_total (leva per capita)
- **`coal_kg_per_capita` (`D2`):** Derived: coal_grand_total_t * 1000 / pop_mid_total (kg coal per capita)
- **`elec_kwh_per_capita` (`D2`):** Derived: elec_prod_total_1000kwh * 1000 / pop_mid_total (kWh per capita)
