# Per-Table Diplomatic Codebook: `economy_03_foreign_capital_joint_stock_1937_1941.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/economy_03_foreign_capital_joint_stock_1937_1941.csv`](../../02_censuses_and_surveys/economy_03_foreign_capital_joint_stock_1937_1941.csv) (`24` rows × `18` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 6. Акционерни дружества съ преобладаващъ чуждестраненъ капиталъ въ края на 1941 година по стопанска дейность и държави
- **Printed Title (FR):** 6. Sociétés par actions avec un capital étranger prédominant à la fin de 1941 par activité économique et par pays
- **Source Volume / Pages:** SG_1942_p647_pdf669
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | 1941 (отъ заглавието) / 1941..1937 (въ реда 'Всичко') | 1941 (du titre) / 1941..1937 (dans la ligne 'Total') | Year (1941 for country breakdown; 1937–1941 for totals) | — | — | 0 | `1941`, `1940`, `1939` |
| 2 | `record_type` | string | `nominal` | `structural_key` | — | — | Row type (foreign country, total foreign capital, or total Bulgarian capital) | — | — | 0 | `foreign_country`, `foreign_total`, `bulgarian_total` |
| 3 | `origin_country` | string | `nominal` | `structural_key` | Държави | Pays | Country of capital origin (or total row label) | — | — | 0 | `United Kingdom`, `Belgium`, `Bohemia and Moravia` |
| 4 | `credit_foundation_mln_lv` | numeric | `scale` | `printed_primary` | Кредитни: основенъ (милиони лева) | De crédit: de fondation (millions de leva) | Credit companies: foundation/charter capital (million leva) | — | — | 0 | `0.0`, `10.0`, `40.0` |
| 5 | `credit_paid_mln_lv` | numeric | `scale` | `printed_primary` | Кредитни: внесенъ (милиони лева) | De crédit: versé (millions de leva) | Credit companies: paid-in capital (million leva) | — | — | 0 | `0.0`, `10.0`, `40.0` |
| 6 | `insurance_foundation_mln_lv` | numeric | `scale` | `printed_primary` | Застрахователни: основенъ (милиони лева) | D'assurances: de fondation (millions de leva) | Insurance companies: foundation/charter capital (million leva) | — | — | 0 | `2.0`, `0.0`, `3.0` |
| 7 | `insurance_paid_mln_lv` | numeric | `scale` | `printed_primary` | Застрахователни: внесенъ (милиони лева) | D'assurances: versé (millions de leva) | Insurance companies: paid-in capital (million leva) | — | — | 0 | `2.0`, `0.0`, `3.0` |
| 8 | `industrial_foundation_mln_lv` | numeric | `scale` | `printed_primary` | Индустриални: основенъ (милиони лева) | Industrielles: de fondation (millions de leva) | Industrial companies: foundation/charter capital (million leva) | — | — | 0 | `20.4`, `50.7`, `83.4` |
| 9 | `industrial_paid_mln_lv` | numeric | `scale` | `printed_primary` | Индустриални: внесенъ (милиони лева) | Industrielles: versé (millions de leva) | Industrial companies: paid-in capital (million leva) | — | — | 0 | `20.4`, `50.7`, `82.4` |
| 10 | `commercial_foundation_mln_lv` | numeric | `scale` | `printed_primary` | Търговски: основенъ (милиони лева) | Commerciales: de fondation (millions de leva) | Commercial companies: foundation/charter capital (million leva) | — | — | 0 | `0.5`, `2.0`, `0.4` |
| 11 | `commercial_paid_mln_lv` | numeric | `scale` | `printed_primary` | Търговски: внесенъ (милиони лева) | Commerciales: versé (millions de leva) | Commercial companies: paid-in capital (million leva) | — | — | 0 | `0.5`, `2.0`, `0.4` |
| 12 | `transport_foundation_mln_lv` | numeric | `scale` | `printed_primary` | Превозни: основенъ (милиони лева) | De transport: de fondation (millions de leva) | Transport companies: foundation/charter capital (million leva) | — | — | 0 | `0.0`, `16.9`, `6.0` |
| 13 | `transport_paid_mln_lv` | numeric | `scale` | `printed_primary` | Превозни: внесенъ (милиони лева) | De transport: versé (millions de leva) | Transport companies: paid-in capital (million leva) | — | — | 0 | `0.0`, `15.7`, `6.0` |
| 14 | `total_foundation_mln_lv` | numeric | `scale` | `printed_agg_rate` | Всичко: основенъ (милиони лева) | Total: de fondation (millions de leva) | Total across sectors: foundation/charter capital (million leva) | — | — | 0 | `22.9`, `62.7`, `123.8` |
| 15 | `total_paid_mln_lv` | numeric | `scale` | `printed_agg_rate` | Всичко: внесенъ (милиони лева) | Total: versé (millions de leva) | Total across sectors: paid-in capital (million leva) | — | — | 0 | `22.9`, `62.7`, `122.8` |
| 16 | `share_of_foreign_paid_pct` | numeric | `scale` | `printed_agg_rate` | Всичко: % | Total: % | Percentage share of total foreign paid-in capital (percent) | — | — | 9 | `1.9`, `5.1`, `10.1` |
| 17 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on >50% foreign capital definition | — | — | 0 | `Predominant (>50%) foreign v...` |
| 18 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | — | 0 | `SG_1942_p647_pdf669` |
