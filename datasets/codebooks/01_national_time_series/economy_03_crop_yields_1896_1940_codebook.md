# Per-Table Diplomatic Codebook: `economy_03_crop_yields_1896_1940.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/economy_03_crop_yields_1896_1940.csv`](../../01_national_time_series/tables/economy_03_crop_yields_1896_1940.csv) (`41` rows × `28` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 4. Добивъ отъ хектаръ по култури и години
- **Printed Title (FR):** — (French title on facing p. 265, not in p. 264 crop)
- **Source Volume / Pages:** SG_1942_p264_pdf286
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `ag_year` | string | `nominal` | `structural_key` | Земедѣлски години | Années agricoles | Agricultural year (e.g. 1896/97) | — | — | 0 | `1896/97`, `1897/98`, `1898/99` |
| 2 | `year` | integer | `scale` | `structural_key` | — | — | Harvest calendar year extracted from agricultural year | — | — | 0 | `1897`, `1898`, `1899` |
| 3 | `wheat_winter_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  пшеница  /  зимна  /  килограми | Céréales (grain)  /  froment  /  d'hiver | Yield per hectare, winter wheat (kg/ha) | — | — | 7 | `1217`, `1267`, `986` |
| 4 | `wheat_spring_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  пшеница  /  пролѣтна  /  килограми | Céréales (grain)  /  froment  /  de printemps | Yield per hectare, spring wheat (kg/ha) | — | — | 7 | `972`, `1086`, `713` |
| 5 | `wheat_combined_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно) / пшеница (обща колона, 1896/97–1898/99 и 1936/37–1939/40) / килограми на хектаръ | Céréales (grains) / froment (colonne unique, 1896/97–1898/99 et 1936/37–1939/40) / kilogrammes par hectare | Yield per hectare, wheat combined across winter and spring columns in 1896/97–1898/99 (kg/ha) | — | — | 34 | `896`, `1182`, `713` |
| 6 | `rye_winter_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  ръжь  /  зимна  /  килограми | Céréales (grain)  /  seigle  /  d'hiver | Yield per hectare, winter rye (kg/ha) | — | — | 7 | `1186`, `1155`, `1052` |
| 7 | `rye_spring_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  ръжь  /  пролѣтна  /  килограми | Céréales (grain)  /  seigle  /  de printemps | Yield per hectare, spring rye (kg/ha) | — | — | 7 | `885`, `859`, `798` |
| 8 | `rye_combined_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно) / ръжь (обща колона, 1896/97–1898/99 и 1936/37–1939/40) / килограми на хектаръ | Céréales (grains) / seigle (colonne unique, 1896/97–1898/99 et 1936/37–1939/40) / kilogrammes par hectare | Yield per hectare, rye combined across winter and spring columns in 1896/97–1898/99 (kg/ha) | — | — | 34 | `960`, `984`, `799` |
| 9 | `maslin_winter_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  смѣсь  /  зимна  /  килограми | Céréales (grain)  /  méteil  /  d'hiver | Yield per hectare, winter maslin (kg/ha) | — | — | 7 | `1341`, `1308`, `1106` |
| 10 | `maslin_spring_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  смѣсь  /  пролѣтна  /  килограми | Céréales (grain)  /  méteil  /  de printemps | Yield per hectare, spring maslin (kg/ha) | — | — | 7 | `1303`, `1010`, `763` |
| 11 | `maslin_combined_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно) / смѣсь (обща колона, 1896/97–1898/99 и 1936/37–1939/40) / килограми на хектаръ | Céréales (grains) / méteil (colonne unique, 1896/97–1898/99 et 1936/37–1939/40) / kilogrammes par hectare | Yield per hectare, maslin combined across winter and spring columns in 1896/97–1898/99 (kg/ha) | — | — | 34 | `964`, `1260`, `1131` |
| 12 | `barley_winter_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  ечемикъ  /  зименъ  /  килограми | Céréales (grain)  /  orge  /  d'hiver | Yield per hectare, winter barley (kg/ha) | — | — | 7 | `1324`, `1374`, `1195` |
| 13 | `barley_spring_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  ечемикъ  /  пролѣтенъ  /  килограми | Céréales (grain)  /  orge  /  de printemps | Yield per hectare, spring barley (kg/ha) | — | — | 7 | `1071`, `981`, `875` |
| 14 | `barley_combined_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно) / ечемикъ (обща колона, 1896/97–1898/99 и 1936/37–1939/40) / килограми на хектаръ | Céréales (grains) / orge (colonne unique, 1896/97–1898/99 et 1936/37–1939/40) / kilogrammes par hectare | Yield per hectare, barley combined across winter and spring columns in 1896/97–1898/99 (kg/ha) | — | — | 34 | `1313`, `1316`, `677` |
| 15 | `oats_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  овесъ  /  килограми | Céréales (grain)  /  avoine | Yield per hectare, oats (kg/ha) | — | — | 0 | `898`, `1105`, `613` |
| 16 | `millet_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  просо  /  килограми | Céréales (grain)  /  millet | Yield per hectare, millet (kg/ha) | — | — | 0 | `1684`, `1343`, `662` |
| 17 | `maize_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  царевица  /  килограми | Céréales (grain)  /  maïs | Yield per hectare, maize (kg/ha) | — | — | 0 | `1991`, `1939`, `1163` |
| 18 | `rice_kgha` | integer | `scale` | `printed_agg_rate` | Зърнени храни (зърно)  /  1) оризъ  /  килограми | Céréales (grain)  /  riz | Yield per hectare, rice (kg/ha) | — | — | 0 | `959`, `1058`, `1392` |
| 19 | `tobacco_kgha` | integer | `scale` | `printed_agg_rate` | Индустриални растения  /  тютюнъ  /  килограми | tabac | Yield per hectare, tobacco (kg/ha) | — | — | 0 | `737`, `987`, `775` |
| 20 | `sugar_beet_kgha` | integer | `scale` | `printed_agg_rate` | Индустриални растения  /  захарно цвекло  /  килограми | betteraves à sucre | Yield per hectare, sugar beet (kg/ha) | — | — | 1 | `12784`, `18777`, `12379` |
| 21 | `sunflower_kgha` | integer | `scale` | `printed_agg_rate` | Индустриални растения  /  слънчогледъ  /  килограми | tournesol | Yield per hectare, sunflower (kg/ha) | — | — | 20 | `644`, `635`, `720` |
| 22 | `rapeseed_kgha` | integer | `scale` | `printed_agg_rate` | Индустриални растения  /  рѣпица  /  килограми | colza | Yield per hectare, rapeseed (kg/ha) | — | — | 0 | `544`, `248`, `413` |
| 23 | `cotton_seed_kgha` | integer | `scale` | `printed_agg_rate` | Индустриални растения  /  памукъ, засѣтъ отдѣлно  /  семе  /  килограми | coton ensemencé séparément  /  graines | Yield per hectare, cotton sown separately: seed (kg/ha) | — | — | 26 | `442`, `368`, `338` |
| 24 | `cotton_fiber_kgha` | integer | `scale` | `printed_agg_rate` | Индустриални растения  /  памукъ, засѣтъ отдѣлно  /  влакна  /  килограми | coton ensemencé séparément  /  filasses | Yield per hectare, cotton sown separately: fiber (kg/ha) | — | — | 0 | `107`, `171`, `238` |
| 25 | `wheat_primary_kgha` | integer | `scale` | `curator_derived` | — | — | Curator-derived primary wheat yield per hectare coalescing combined (1896–1899) and winter wheat series (kg/ha) | **D4:** wheat_combined_kgha for 1896/97-1898/99 & 1936/37-1939/40 where NSI printed a single combined column; wheat_winter_kgha for 1902/03-1935/36 where NSI split winter/spring wheat | — | 0 | `896`, `1182`, `713` |
| 26 | `flag_rice_paddy_from_1935` | integer | `nominal` | `structural_key` | — | — | Flag for 1935+ rice measurement shift from clean rice to paddy (per footnote 1) | — | — | 0 | `0`, `1` |
| 27 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on footnote 1 | — | — | 40 | `Footnote 1: Rice yield measu...` |
| 28 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `SG_1942_p264_pdf286` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`wheat_primary_kgha` (`D4`):** wheat_combined_kgha for 1896/97-1898/99 & 1936/37-1939/40 where NSI printed a single combined column; wheat_winter_kgha for 1902/03-1935/36 where NSI split winter/spring wheat
