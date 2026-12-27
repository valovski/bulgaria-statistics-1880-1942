# Per-Table Diplomatic Codebook: `demography_01_population_1881_1942.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/demography_01_population_1881_1942.csv`](../../01_national_time_series/tables/demography_01_population_1881_1942.csv) (`62` rows × `16` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 3. Население на България, изчислено къмъ началото и срѣдата на всѣка година
- **Printed Title (FR):** Population de la Bulgarie calculée vers le début et le milieu de chaque année
- **Source Volume / Pages:** SG_1942_p21_pdf43
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | — | 0 | `1881`, `1882`, `1883` |
| 2 | `is_census_start` | integer | `nominal` | `structural_key` | * | * | Indicator derived from '*' marker on census-start years | — | — | 0 | `0`, `1` |
| 3 | `area_km2` | numeric | `scale` | `printed_primary` | Повърхнина кв. клм. | Superficie klm. carrés | Area in square kilometers | — | — | 0 | `97985.1`, `96345.5`, `111836.9` |
| 4 | `pop_start_male` | integer | `scale` | `printed_primary` | Къмъ началото на годината  /  мѫже | Vers le début de l'année  /  hommes | Population toward the beginning of the year: male | — | — | 0 | `1454000`, `1482500`, `1511800` |
| 5 | `pop_start_female` | integer | `scale` | `printed_primary` | Къмъ началото на годината  /  жени | Vers le début de l'année  /  femmes | Population toward the beginning of the year: female | — | — | 0 | `1398600`, `1426400`, `1455000` |
| 6 | `pop_start_total` | integer | `scale` | `printed_agg_rate` | Къмъ началото на годината  /  общо | Vers le début de l'année  /  total | Population toward the beginning of the year: total | — | — | 0 | `2852600`, `2908900`, `2966800` |
| 7 | `pop_mid_male` | integer | `scale` | `printed_primary` | Къмъ срѣдата на годината  /  мѫже | Vers le milieu de l'année  /  hommes | Population toward the middle of the year: male | — | — | 1 | `1468300`, `1497100`, `1526750` |
| 8 | `pop_mid_female` | integer | `scale` | `printed_primary` | Къмъ срѣдата на годината  /  жени | Vers le milieu de l'année  /  femmes | Population toward the middle of the year: female | — | — | 1 | `1412500`, `1440700`, `1469650` |
| 9 | `pop_mid_total` | integer | `scale` | `printed_agg_rate` | Къмъ срѣдата на годината  /  общо | Vers le milieu de l'année  /  total | Population toward the middle of the year: total | — | — | 1 | `2880800`, `2937800`, `2996400` |
| 10 | `density_start_per_km2` | numeric | `scale` | `printed_agg_rate` | Гѫстота на населението къмъ началото на годината | Densité de la population au début de l'année | Population density at the beginning of the year (per sq. km) | — | — | 0 | `29.1`, `29.7`, `30.3` |
| 11 | `territory_regime` | string | `nominal` | `structural_key` | — | — | Curator territorial regime label | — | — | 0 | `1881-1885_Principality_Easte...`, `1886-1913_PostUnification_96...`, `1914-1915_PostBucharest_1118...` |
| 12 | `territory_code` | integer | `nominal` | `structural_key` | — | — | Curator territorial regime numeric code | — | — | 0 | `1`, `2`, `3` |
| 13 | `flag_calendar_1916` | integer | `nominal` | `structural_key` | — | — | Flag for 1916 Gregorian calendar reform year | — | — | 0 | `0`, `1` |
| 14 | `flag_war_period` | integer | `nominal` | `structural_key` | — | — | Flag for war period rows | — | — | 0 | `0`, `1` |
| 15 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source | — | — | 59 | `Original 1942 print likely t...`, `Includes Southern Dobrudja (...` |
| 16 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `SG_1942_p21_pdf43` |
