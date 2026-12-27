# Per-Table Diplomatic Codebook: `census_03_age_urbanization_1880_1934.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/census_03_age_urbanization_1880_1934.csv`](../../02_censuses_and_surveys/census_03_age_urbanization_1880_1934.csv) (`90` rows × `15` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 1. Население на България споредъ преброяванията; 21. Население по възрасть
- **Printed Title (FR):** 1. Population de la Bulgarie d'après les recensements; [Tabl. 21 FR title not printed on p. 42]
- **Source Volume / Pages:** 1942_G34_p20; 1942_G34_p42
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `census_year` | integer | `scale` | `structural_key` | Години (Табл. 1) / 1910, 1920, 1926, 1934 (Табл. 21) | Années (Tabl. 1) / 1910, 1920, 1926, 1934 (Tabl. 21) | Census year | — | — | 0 | `1880`, `1884`, `1887` |
| 2 | `section` | string | `nominal` | `structural_key` | — | — | Table section identifier (urbanization Table 1 vs. age pyramid Table 21) | — | — | 0 | `urbanization`, `age_pyramid` |
| 3 | `category_code` | string | `nominal` | `structural_key` | Възрасть въ навършени години (Табл. 21) | — (non imprimé sur p. 42) | Age in completed years bracket code (Table 21) or summary marker (Table 1) | — | — | 0 | `urban_rural_summary`, `00_04`, `05_09` |
| 4 | `scope_note` | string | `nominal` | `structural_key` | — | — | Curator territorial scope note for early censuses (1880, 1884) | — | — | 0 | `Northern Bulgaria (Principal...`, `Eastern Rumelia only`, `Unified Principality of Bulg...` |
| 5 | `urban_male` | integer | `scale` | `printed_primary` | Въ градоветѣ: мѫже (Табл. 1) | Dans les villes: hommes (Tabl. 1) | Males in towns (count) | — | — | 80 | `179490`, `112280`, `307310` |
| 6 | `urban_female` | integer | `scale` | `printed_primary` | Въ градоветѣ: жени (Табл. 1) | Dans les villes: femmes (Tabl. 1) | Females in towns (count) | — | — | 80 | `156612`, `111825`, `286237` |
| 7 | `urban_total` | integer | `scale` | `printed_agg_rate` | Въ градоветѣ: общо (Табл. 1) | Dans les villes: total (Tabl. 1) | Total population in towns (count) | — | — | 80 | `336102`, `224105`, `593547` |
| 8 | `rural_male` | integer | `scale` | `printed_primary` | Въ селата: мѫже (Табл. 1) | Dans les villages: hommes (Tabl. 1) | Males in villages (count) | — | — | 80 | `848313`, `364182`, `1298079` |
| 9 | `rural_female` | integer | `scale` | `printed_primary` | Въ селата: жени (Табл. 1) | Dans les villages: femmes (Tabl. 1) | Females in villages (count) | — | — | 80 | `823504`, `354393`, `1262749` |
| 10 | `rural_total` | integer | `scale` | `printed_agg_rate` | Въ селата: общо (Табл. 1) | Dans les villages: total (Tabl. 1) | Total population in villages (count) | — | — | 80 | `1671817`, `718575`, `2560828` |
| 11 | `male_total` | integer | `scale` | `printed_agg_rate` | Общо: мѫже (Табл. 1) / Абсолютенъ брой: м (Табл. 21) | Total: hommes (Tabl. 1) / Nombre absolu: h (Tabl. 21) | Total males (count) | — | — | 0 | `1027803`, `476462`, `1605389` |
| 12 | `female_total` | integer | `scale` | `printed_agg_rate` | Общо: жени (Табл. 1) / Абсолютенъ брой: ж (Табл. 21) | Total: femmes (Tabl. 1) / Nombre absolu: f (Tabl. 21) | Total females (count) | — | — | 0 | `980116`, `466218`, `1548986` |
| 13 | `grand_total` | integer | `scale` | `printed_agg_rate` | Общо: общо (Табл. 1) / Абсолютенъ брой: об (Табл. 21) | Total: total (Tabl. 1) / Nombre absolu: t (Tabl. 21) | Grand total population (count) | — | — | 0 | `2007919`, `942680`, `3154375` |
| 14 | `urban_pct` | numeric | `scale` | `printed_agg_rate` | % градско население (Табл. 1) | Proportion de la population urbaine (Tabl. 1) | Proportion of urban population (percent) | — | — | 80 | `16.7`, `23.8`, `18.8` |
| 15 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference | — | — | 0 | `1942_G34_p20`, `1942_G34_p42` |
