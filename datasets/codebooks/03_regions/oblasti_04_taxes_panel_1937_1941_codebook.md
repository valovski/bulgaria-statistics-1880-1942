# Per-Table Diplomatic Codebook: `oblasti_04_taxes_panel_1937_1941.csv`

- **Primary CSV:** [`datasets/03_regions/oblasti_04_taxes_panel_1937_1941.csv`](../../03_regions/oblasti_04_taxes_panel_1937_1941.csv) (`41` rows × `19` columns)
- **Layer:** `03_regions`
- **Printed Title (BG):** 5. Данъкъ върху оборота — постѫпления по области (p.667); 6. Патентъ, замѣнящъ данъкъ занятие — облогъ по области (p.668)
- **Printed Title (FR):** 5. Impôt sur le chiffre d'affaires — recouvrements par régions administratives (p.667); 6. [Impôt de patente — imposition par régions administratives, titre fr. coupé sur p.668]
- **Source Volume / Pages:** 1942_G34_p667_668
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `admin_system` | string | `nominal` | `structural_key` | — | — | Administrative system classification identifier | — | — | 0 | `oblast_1934_1940`, `oblast_1941_1942` |
| 2 | `region_code` | string | `nominal` | `structural_key` | — | — | Standardized region identifier code | — | — | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| 3 | `region_bg` | string | `nominal` | `structural_key` | — | — | Region name in Bulgarian | — | — | 0 | `Бургас`, `Враца`, `Пловдив` |
| 4 | `region_en` | string | `nominal` | `structural_key` | — | — | Region name in English | — | — | 0 | `Burgas`, `Vratsa`, `Plovdiv` |
| 5 | `year` | integer | `scale` | `structural_key` | [Години колона без надпис] | [Colonne d'années sans en-tête] | Year | — | — | 0 | `1937`, `1938`, `1939` |
| 6 | `is_subregion_city` | integer | `nominal` | `structural_key` | — | — | Binary indicator for urban sub-region row | — | — | 0 | `0`, `1` |
| 7 | `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Binary indicator for inclusion of WWII-annexed territories | — | — | 0 | `0` |
| 8 | `turnover_general_taxpayers` | integer | `scale` | `printed_primary` | По общитѣ правила -> Общо -> данъкоплатци | D'après les règles générales -> Total -> contribuables | Turnover tax under general rules, total taxpayers | — | — | 0 | `239`, `321`, `309` |
| 9 | `turnover_tax_general_1000lv` | integer | `scale` | `printed_primary` | По общитѣ правила -> Общо -> данъкъ 1000 лв. | D'après les règles générales -> Total -> impôt 1000 lv. | Turnover tax collections under general rules, total tax in thousand leva | — | — | 0 | `9843`, `11051`, `11342` |
| 10 | `turnover_special_taxpayers` | integer | `scale` | `printed_primary` | По особенитѣ правила -> Общо -> данъкоплатци | D'après les règles spéciales -> Total -> contribuables | Turnover tax under special rules, total taxpayers | — | — | 0 | `967`, `1139`, `1072` |
| 11 | `turnover_tax_special_1000lv` | integer | `scale` | `printed_primary` | По особенитѣ правила -> Общо -> данъкъ 1000 лв. | D'après les règles spéciales -> Total -> impôt 1000 lv. | Turnover tax collections under special rules, total tax in thousand leva | — | — | 0 | `3056`, `6105`, `6170` |
| 12 | `turnover_total_taxpayers` | integer | `scale` | `printed_primary` | Всичко -> данъкоплатци | Total -> contribuables | Turnover tax, total taxpayers | — | — | 0 | `1206`, `1460`, `1381` |
| 13 | `turnover_tax_total_1000lv` | integer | `scale` | `printed_primary` | Всичко -> данъкъ 1000 лв. | Total -> impôt 1000 lv. | Turnover tax collections, total tax in thousand leva | — | — | 0 | `12899`, `17156`, `17512` |
| 14 | `patente_artisans_taxpayers` | integer | `scale` | `printed_primary` | Данъкъ отъ занаятчии -> общо -> данъкоплатци | Impôt d'artisans -> total -> contribuables | Patente tax from artisans, total taxpayers | — | — | 0 | `9240`, `7854`, `8960` |
| 15 | `patente_artisans_1000lv` | integer | `scale` | `printed_primary` | Данъкъ отъ занаятчии -> общо -> данъкъ 1000 лв. | Impôt d'artisans -> total -> impôt 1000 lv. | Patente tax from artisans, total assessed tax in thousand leva | — | — | 0 | `4623`, `4166`, `4610` |
| 16 | `patente_libprof_taxpayers` | integer | `scale` | `printed_primary` | Данъкъ отъ свободни професии -> общо -> данъкоплатци | Impôt de professions libres -> total -> contribuables | Patente tax from liberal professions, total taxpayers | — | — | 0 | `670`, `608`, `643` |
| 17 | `patente_libprof_1000lv` | integer | `scale` | `printed_primary` | Данъкъ отъ свободни професии -> общо -> данъкъ 1000 лв. | Impôt de professions libres -> total -> impôt 1000 lv. | Patente tax from liberal professions, total assessed tax in thousand leva | — | — | 0 | `1006`, `1055`, `1120` |
| 18 | `turnover_lv_per_capita_1934pop` | numeric | `scale` | `curator_derived` | — | — | Total turnover tax collections in leva per capita of 1934 census population | **D2:** 1000 * turnover_tax_total_1000lv / pop_1934_total | — | 9 | `23.11`, `30.74`, `31.38` |
| 19 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | — | 0 | `1942_G34_p667_668` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`turnover_lv_per_capita_1934pop` (`D2`):** 1000 * turnover_tax_total_1000lv / pop_1934_total
