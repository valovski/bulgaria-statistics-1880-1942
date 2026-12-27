# Per-Table Diplomatic Codebook: `economy_02_debt_relief_profession_1934.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/economy_02_debt_relief_profession_1934.csv`](../../02_censuses_and_surveys/economy_02_debt_relief_profession_1934.csv) (`14` rows × `12` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 3. Длъжници по занятие и задълженията имъ къмъ 7. VIII. 1934
- **Printed Title (FR):** 3. Débiteurs par profession et leurs dettes en date du 7. VIII. 1934
- **Source Volume / Pages:** SG_1942_p626_pdf648
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `filing_wave` | string | `nominal` | `structural_key` | а) Решени дѣла по молбитѣ подадени въ срока отъ 7. VIII. — 7. XII. 1934 / б) 1. V. — 1. IX. 1939 | а) Procès résolus sur les requêtes présentées dans le délai du 7. VIII. — 7. XII. 1934 / б) 1. V. — 1. IX. 1939 | Filing period wave for resolved cases (1934 deadline vs. 1939 deadline) | — | — | 0 | `1934_wave`, `1939_wave` |
| 2 | `oblast` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative region (oblast) | — | — | 0 | `Burgas`, `Vratsa`, `Plovdiv` |
| 3 | `farmers_debtors_n` | integer | `scale` | `printed_primary` | Земедѣлци: брой | Agriculteurs: nom. | Farmers/agriculturists: number of debtors (count) | — | — | 0 | `19401`, `30154`, `17963` |
| 4 | `farmers_debt_1000_lv` | integer | `scale` | `printed_primary` | Земедѣлци: 1000 лв. | Agriculteurs: lv. | Farmers/agriculturists: debt (thousand leva) | — | — | 0 | `539260`, `724271`, `405644` |
| 5 | `artisans_debtors_n` | integer | `scale` | `printed_primary` | Занаятчии: брой | Artisans: nom. | Artisans: number of debtors (count) | — | — | 0 | `901`, `1153`, `1346` |
| 6 | `artisans_debt_1000_lv` | integer | `scale` | `printed_primary` | Занаятчии: 1000 лв. | Artisans: lv. | Artisans: debt (thousand leva) | — | — | 0 | `32220`, `40946`, `37620` |
| 7 | `merchants_debtors_n` | integer | `scale` | `printed_primary` | Търговци: брой | Commerçants: nom. | Merchants: number of debtors (count) | — | — | 0 | `325`, `429`, `504` |
| 8 | `merchants_debt_1000_lv` | integer | `scale` | `printed_primary` | Търговци: 1000 лв. | Commerçants: lv. | Merchants: debt (thousand leva) | — | — | 0 | `24392`, `50925`, `48864` |
| 9 | `total_debtors_n` | integer | `scale` | `printed_agg_rate` | Общо: брой | Total: nom. | Total number of debtors (count) | — | — | 0 | `20627`, `31736`, `19813` |
| 10 | `total_debt_1000_lv` | integer | `scale` | `printed_agg_rate` | Общо: 1000 лв. | Total: lv. | Total debt (thousand leva) | — | — | 0 | `595872`, `816142`, `492128` |
| 11 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on statutory reference date | — | — | 0 | `Debt stock as of 7.VIII.1934...` |
| 12 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | — | 0 | `SG_1942_p626_pdf648` |
