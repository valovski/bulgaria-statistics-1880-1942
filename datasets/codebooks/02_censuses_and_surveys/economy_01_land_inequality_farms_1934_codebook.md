# Per-Table Diplomatic Codebook: `economy_01_land_inequality_farms_1934.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/economy_01_land_inequality_farms_1934.csv`](../../02_censuses_and_surveys/economy_01_land_inequality_farms_1934.csv) (`32` rows × `12` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 2. Частни земедѣлски стопанства по размѣръ и видъ
- **Printed Title (FR):** 2. Exploitations agricoles privées d'après l'étendue et l'espèce
- **Source Volume / Pages:** 1942_G34_p190
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `census_year` | integer | `scale` | `structural_key` | 1934 (отъ реда 'Всичко 1934') | 1934 (de la ligne 'Всичко 1934') | Census year (1934) | — | — | 0 | `1934` |
| 2 | `residence` | string | `nominal` | `structural_key` | Въ градоветѣ / [Въ селата] | [Dans les villes / Dans les villages] | Residence section: in towns vs. in villages | — | — | 0 | `urban`, `rural` |
| 3 | `size_bracket` | string | `nominal` | `structural_key` | Групи стопанства по размѣръ на стопанисваната земя (отъ . . . декари включително, до . . . декари) | — | Standardized code for farm size bracket by operated land (dca) | — | — | 0 | `le_10`, `10_20`, `20_30` |
| 4 | `size_bg` | string | `nominal` | `structural_key` | Групи стопанства по размѣръ на стопанисваната земя | — | Farm size bracket in Bulgarian (verbatim) | — | — | 0 | `До 10 дка`, `10–20 дка`, `20–30 дка` |
| 5 | `size_en` | string | `nominal` | `structural_key` | Групи стопанства по размѣръ на стопанисваната земя | — | Farm size bracket rendered in English | — | — | 0 | `Up to 10 dca (<=1 ha)`, `10–20 dca (1–2 ha)`, `20–30 dca (2–3 ha)` |
| 6 | `farms_n` | integer | `scale` | `printed_primary` | Всичко стопанисвана земя: стопанства | Total des terres exploitées: exploitations | Total operated land: private agricultural holdings/farms (count) | — | — | 0 | `42224`, `77403`, `15657` |
| 7 | `parcels_n` | integer | `scale` | `printed_primary` | Всичко стопанисвана земя: парчета | Total des terres exploitées: parcelles | Total operated land: parcels (count) | — | — | 0 | `85171`, `273951`, `70561` |
| 8 | `avg_parcels_per_farm` | numeric | `scale` | `curator_derived` | — (не е отпечатано; изчислено като парчета / стопанства) | — (non imprimé; calculé comme parcelles / exploitations) | Average parcels per holding, derived as parcels_n / farms_n (ratio) | **D2:** parcels_n / farms_n | — | 0 | `2.02`, `3.54`, `4.51` |
| 9 | `total_area_dca` | numeric | `scale` | `printed_primary` | Всичко стопанисвана земя: декари | Total des terres exploitées: décares | Total operated land area (decares) | — | — | 0 | `171878.0`, `412211.1`, `218620.0` |
| 10 | `cultivated_area_dca` | numeric | `scale` | `printed_agg_rate` | Обработвана земя: всичко — декари | всичко — total: décares | Cultivated land: total area (decares) | — | — | 0 | `160063.6`, `379823.2`, `200659.4` |
| 11 | `avg_area_dca_per_farm` | numeric | `scale` | `curator_derived` | — (не е отпечатано; изчислено като декари / стопанства) | — (non imprimé; calculé comme décares / exploitations) | Average operated area in decares per holding, derived as total_area_dca / farms_n (decares) | **D2:** total_area_dca / farms_n | — | 0 | `4.07`, `5.33`, `13.96` |
| 12 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference | — | — | 0 | `1942_G34_p190` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`avg_parcels_per_farm` (`D2`):** parcels_n / farms_n
- **`avg_area_dca_per_farm` (`D2`):** total_area_dca / farms_n
