# Per-Table Diplomatic Codebook: `economy_02_cost_of_living_1929_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/economy_02_cost_of_living_1929_1941.csv`](../../01_national_time_series/tables/economy_02_cost_of_living_1929_1941.csv) (`13` rows × `21` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 4. Индексъ за издръжката на живота по години
- **Printed Title (FR):** Indice du coût de la vie par années
- **Source Volume / Pages:** SG_1942_p587_pdf609
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | — | 0 | `1929`, `1930`, `1931` |
| 2 | `col_food_1908_12` | integer | `scale` | `printed_agg_rate` | 1908–1912 = 100  /  Храна | 1908–1912 = 100  /  Vivres | Cost-of-living index, food (1908–1912 = 100) | — | — | 0 | `3367`, `2745`, `2153` |
| 3 | `col_heat_light_1908_12` | integer | `scale` | `printed_agg_rate` | 1908–1912 = 100  /  Отопление и освѣтление | 1908–1912 = 100  /  Chauffage et éclairage | Cost-of-living index, heating and lighting (1908–1912 = 100) | — | — | 0 | `2962`, `2627`, `2418` |
| 4 | `col_cloth_1908_12` | integer | `scale` | `printed_agg_rate` | 1908–1912 = 100  /  Облѣкло | 1908–1912 = 100  /  Habillement | Cost-of-living index, clothing (1908–1912 = 100) | — | — | 0 | `3420`, `3286`, `3030` |
| 5 | `col_rent_1908_12` | integer | `scale` | `printed_agg_rate` | 1908–1912 = 100  /  Наемъ | 1908–1912 = 100  /  Loyer | Cost-of-living index, rent (1908–1912 = 100) | — | — | 0 | `3132`, `3140`, `2881` |
| 6 | `col_misc_1908_12` | integer | `scale` | `printed_agg_rate` | 1908–1912 = 100  /  Разни | 1908–1912 = 100  /  Divers | Cost-of-living index, miscellaneous (1908–1912 = 100) | — | — | 0 | `3049`, `2927`, `2925` |
| 7 | `col_total_1908_12` | integer | `scale` | `printed_agg_rate` | 1908–1912 = 100  /  Общо | 1908–1912 = 100  /  Total | Cost-of-living index, total (1908–1912 = 100) | — | — | 0 | `3281`, `3001`, `2621` |
| 8 | `col_food_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100  /  Храна | 1914 = 100  /  Vivres | Cost-of-living index, food (1914 = 100) | — | — | 0 | `2992`, `2439`, `1913` |
| 9 | `col_heat_light_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100  /  Отопление и освѣтление | 1914 = 100  /  Chauffage et éclairage | Cost-of-living index, heating and lighting (1914 = 100) | — | — | 0 | `2570`, `2280`, `2098` |
| 10 | `col_cloth_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100  /  Облѣкло | 1914 = 100  /  Habillement | Cost-of-living index, clothing (1914 = 100) | — | — | 0 | `3213`, `3087`, `2846` |
| 11 | `col_rent_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100  /  Наемъ | 1914 = 100  /  Loyer | Cost-of-living index, rent (1914 = 100) | — | — | 0 | `2789`, `2797`, `2566` |
| 12 | `col_misc_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100  /  Разни | 1914 = 100  /  Divers | Cost-of-living index, miscellaneous (1914 = 100) | — | — | 0 | `2376`, `2281`, `2280` |
| 13 | `col_total_1914` | integer | `scale` | `printed_agg_rate` | 1914 = 100  /  Общо | 1914 = 100  /  Total | Cost-of-living index, total (1914 = 100) | — | — | 0 | `2941`, `2690`, `2349` |
| 14 | `col_food_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Храна | 1929 = 100  /  Vivres | Cost-of-living index, food (1929 = 100) | — | — | 0 | `100.0`, `81.5`, `64.0` |
| 15 | `col_heat_light_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Отопление и освѣтление | 1929 = 100  /  Chauffage et éclairage | Cost-of-living index, heating and lighting (1929 = 100) | — | — | 0 | `100.0`, `88.7`, `81.6` |
| 16 | `col_cloth_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Облѣкло | 1929 = 100  /  Habillement | Cost-of-living index, clothing (1929 = 100) | — | — | 0 | `100.0`, `96.1`, `88.6` |
| 17 | `col_rent_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Наемъ | 1929 = 100  /  Loyer | Cost-of-living index, rent (1929 = 100) | — | — | 0 | `100.0`, `100.3`, `92.0` |
| 18 | `col_misc_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Разни | 1929 = 100  /  Divers | Cost-of-living index, miscellaneous (1929 = 100) | — | — | 0 | `100.0`, `96.0`, `95.9` |
| 19 | `col_total_1929` | numeric | `scale` | `printed_agg_rate` | 1929 = 100  /  Общо | 1929 = 100  /  Total | Cost-of-living index, total (1929 = 100) | — | — | 0 | `100.0`, `91.5`, `79.9` |
| 20 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source print discrepancy | — | — | 12 | `Original 1942 print discrepa...` |
| 21 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `SG_1942_p587_pdf609` |
