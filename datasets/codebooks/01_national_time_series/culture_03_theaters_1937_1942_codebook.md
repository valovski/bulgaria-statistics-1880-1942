# Per-Table Codebook: `culture_03_theaters_1937_1942.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/culture_03_theaters_1937_1942.csv`](../../01_national_time_series/tables/culture_03_theaters_1937_1942.csv) (`33` rows × `25` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** C. Театри и кинотеатри — 1. Театри
- **Printed Title (FR):** Théâtres et cinémathéques — 1. Théâtres
- **Source Volume / Pages:** 1942_G34_p769
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Archival Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) and Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `season` | string | `nominal` | `structural_key` | Години | Années | Theatrical season / years (e.g. 1937/38) | — | — | 0 | `1937/38`, `1938/39`, `1939/40` |
| 2 | `year_end` | integer | `scale` | `structural_key` | — | — | Ending calendar year extracted from season | — | — | 0 | `1938`, `1939`, `1940` |
| 3 | `ownership` | string | `nominal` | `structural_key` | Държавни; Областни; ... | De l'Etat; Régionaux; ... | Theater ownership group (state, regional, municipal) | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `state`, `regional`, `municipal` |
| 4 | `theater_type` | string | `nominal` | `structural_key` | Народна опера; Народенъ театъръ; Други драматични театри; ... | Opéra national; Théâtre national; Autres théâtres dramatiques; ... | Theater institution / type subheader | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `national_opera`, `national_theater`, `other_drama` |
| 5 | `theaters_n` | integer | `scale` | `printed_primary` | Брой на театритѣ | Nombre des théâtres | Number of theaters | — | — | 0 | `1`, `4`, `3` |
| 6 | `seats` | integer | `scale` | `printed_primary` | Мѣста | Places | Number of seats / places | — | — | 10 | `1126`, `1171`, `2465` |
| 7 | `attendance` | integer | `scale` | `printed_primary` | Посѣщения | Fréquentations | Number of visits / attendances | — | — | 0 | `129032`, `114295`, `133232` |
| 8 | `perf_daytime` | integer | `scale` | `printed_primary` | Представления  /  дневни | Spectacles  /  de jours | Daytime performances | — | — | 0 | `30`, `24`, `35` |
| 9 | `perf_evening` | integer | `scale` | `printed_primary` | Представления  /  вечерни | Spectacles  /  de soirs | Evening performances | — | — | 0 | `153`, `144`, `135` |
| 10 | `perf_total` | integer | `scale` | `printed_agg_rate` | Представления  /  всичко | Spectacles  /  total | Total performances | — | — | 0 | `183`, `168`, `170` |
| 11 | `new_plays_bg` | integer | `scale` | `printed_primary` | Представени нови пиеси  /  български | Pièces nouvelles représentées  /  bulgares | New plays performed: Bulgarian | — | — | 0 | `1`, `0`, `2` |
| 12 | `new_plays_trans` | integer | `scale` | `printed_primary` | Представени нови пиеси  /  преводни | Pièces nouvelles représentées  /  de traduction | New plays performed: translated | — | — | 0 | `5`, `7`, `3` |
| 13 | `new_plays_total` | integer | `scale` | `printed_agg_rate` | Представени нови пиеси  /  всичко | Pièces nouvelles représentées  /  total | New plays performed: total | — | — | 0 | `6`, `7`, `4` |
| 14 | `staff_art_m` | integer | `scale` | `printed_primary` | Персоналъ *  /  артистиченъ  /  м | Personnel *  /  artistique  /  m | Artistic personnel: male | — | — | 0 | `108`, `118`, `121` |
| 15 | `staff_art_f` | integer | `scale` | `printed_primary` | Персоналъ *  /  артистиченъ  /  ж | Personnel *  /  artistique  /  f | Artistic personnel: female | — | — | 0 | `64`, `66`, `69` |
| 16 | `staff_adm_m` | integer | `scale` | `printed_primary` | Персоналъ *  /  административенъ  /  м | Personnel *  /  administratif  /  m | Administrative personnel: male | — | — | 0 | `0`, `2`, `10` |
| 17 | `staff_adm_f` | integer | `scale` | `printed_primary` | Персоналъ *  /  административенъ  /  ж | Personnel *  /  administratif  /  f | Administrative personnel: female | — | — | 0 | `0`, `4`, `5` |
| 18 | `staff_tech_m` | integer | `scale` | `printed_primary` | Персоналъ *  /  технически  /  м | Personnel *  /  technique  /  m | Technical personnel: male | — | — | 0 | `0`, `83`, `85` |
| 19 | `staff_tech_f` | integer | `scale` | `printed_primary` | Персоналъ *  /  технически  /  ж | Personnel *  /  technique  /  f | Technical personnel: female | — | — | 0 | `0`, `11`, `12` |
| 20 | `staff_low_m` | integer | `scale` | `printed_primary` | Персоналъ *  /  низшъ  /  м | Personnel *  /  inférieur  /  m | Lower/subordinate personnel: male | — | — | 0 | `0`, `6`, `9` |
| 21 | `staff_low_f` | integer | `scale` | `printed_primary` | Персоналъ *  /  низшъ  /  ж | Personnel *  /  inférieur  /  f | Lower/subordinate personnel: female | — | — | 0 | `0`, `14`, `15` |
| 22 | `revenue_1000_lv` | integer | `scale` | `printed_agg_rate` | Приходъ  /  всичко  /  1000 лв. | Recettes  /  total  /  1000 lv. | Total revenue (1,000 leva) | — | — | 0 | `2861`, `2973`, `3437` |
| 23 | `avg_rev_per_perf_1000_lv` | integer | `scale` | `printed_agg_rate` | Приходъ  /  срѣдно на представление  /  1000 лв. | Recettes  /  moyenne par spectacle  /  1000 lv. | Average revenue per performance (1,000 leva) | — | — | 0 | `16`, `18`, `20` |
| 24 | `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | ** | ** | Flag derived from '**' marker on 1941/42 row | — | — | 0 | `0`, `1` |
| 25 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `1942_G34_p769` |


## Category Value Dictionary (Verbatim Archival BG / FR -> EN)

Every English-only category slug in this table maps 1:1 to its visually verified printed archival label in [`category_value_dictionary.csv`](../../category_value_dictionary.csv):

| Column | Dimension | CSV Value | Verbatim Printed BG | Verbatim Printed FR | Literal EN Translation | Source Page | Archival Note |
|---|---|---|---|---|---|---|---|
| `ownership` | — | `municipal` | Общински | Municipaux | Municipal | SG 1942 p. 769 | — |
| `ownership` | — | `private` | Частни | Privés | Private | SG 1942 p. 769 | — |
| `ownership` | — | `regional` | Областни | Régionaux | Oblast (regional) | SG 1942 p. 769 | — |
| `ownership` | — | `state` | Държавни | De l'Etat | State | SG 1942 p. 769 | — |
| `theater_type` | — | `drama` | Драматични театри | Théâtres dramatiques | Drama theaters | SG 1942 p. 769 | — |
| `theater_type` | — | `national_opera` | Народна опера | Opéra national | National opera | SG 1942 p. 769 | — |
| `theater_type` | — | `national_theater` | Народенъ театъръ | Théâtre national | National theater | SG 1942 p. 769 | — |
| `theater_type` | — | `opera` | Оперни театри | Théâtres d'opéra | Opera theaters | SG 1942 p. 769 | — |
| `theater_type` | — | `operetta` | Оперетни театри | Théâtres d'opérettes | Operetta theaters | SG 1942 p. 769 | — |
| `theater_type` | — | `other_drama` | Други драматични театри | Autres théâtres dramatiques | Other drama theaters | SG 1942 p. 769 | — |