# Per-Table Codebook: `economy_03_foreign_capital_joint_stock_1937_1941.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/economy_03_foreign_capital_joint_stock_1937_1941.csv`](../../02_censuses_and_surveys/economy_03_foreign_capital_joint_stock_1937_1941.csv) (`24` rows × `18` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 6. Акционерни дружества съ преобладаващъ чуждестраненъ капиталъ въ края на 1941 година по стопанска дейность и държави
- **Printed Title (FR):** 6. Sociétés par actions avec un capital étranger prédominant à la fin de 1941 par activité économique et par pays
- **Source Volume / Pages:** SG_1942_p647_pdf669
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Archival Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) and Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | 1941 (отъ заглавието) / 1941..1937 (въ реда 'Всичко') | 1941 (du titre) / 1941..1937 (dans la ligne 'Total') | Year (1941 for country breakdown; 1937–1941 for totals) | — | — | 0 | `1941`, `1940`, `1939` |
| 2 | `record_type` | string | `nominal` | `structural_key` | — | — | Row type (foreign country, total foreign capital, or total Bulgarian capital) | — | — | 0 | `foreign_country`, `foreign_total`, `bulgarian_total` |
| 3 | `origin_country` | string | `nominal` | `structural_key` | Държави | Pays | Country of capital origin (or total row label) | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `United Kingdom`, `Belgium`, `Bohemia and Moravia` |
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


## Category Value Dictionary (Verbatim Archival BG / FR -> EN)

Every English-only category slug in this table maps 1:1 to its visually verified printed archival label in [`category_value_dictionary.csv`](../../category_value_dictionary.csv):

| Column | Dimension | CSV Value | Verbatim Printed BG | Verbatim Printed FR | Literal EN Translation | Source Page | Archival Note |
|---|---|---|---|---|---|---|---|
| `origin_country` | — | `All Foreign` | Всичко чуждъ капиталъ | Total du capital étranger | Total foreign capital | SG 1942 p. 647 | — |
| `origin_country` | — | `Belgium` | Белгия | Belgique | Belgium | SG 1942 p. 647 | — |
| `origin_country` | — | `Bohemia and Moravia` | Бохемия и Моравия | Bohême et Moravie | Bohemia and Moravia | SG 1942 p. 647 | — |
| `origin_country` | — | `Bulgaria` | Всичко български капиталъ | Total du capital bulgare | Total Bulgarian capital | SG 1942 p. 647 | Printed row is 'Total Bulgarian capital' ('Всичко български капиталъ'), whereas CSV encodes it as origin_country 'Bulgaria'. |
| `origin_country` | — | `France` | Франция | France | France | SG 1942 p. 647 | — |
| `origin_country` | — | `Germany` | Германия | Allemagne | Germany | SG 1942 p. 647 | — |
| `origin_country` | — | `Hungary` | Унгария | Hongrie | Hungary | SG 1942 p. 647 | — |
| `origin_country` | — | `Italy` | Италия | Italie | Italy | SG 1942 p. 647 | — |
| `origin_country` | — | `Netherlands` | Холандия | Hollande | Holland | SG 1942 p. 647 | Printed label is 'Холандия' / 'Hollande' (Holland), whereas CSV uses 'Netherlands'. |
| `origin_country` | — | `Romania` | Ромъния | Roumanie | Romania | SG 1942 p. 647 | — |
| `origin_country` | — | `Serbia` | Сърбия | Serbie | Serbia | SG 1942 p. 647 | — |
| `origin_country` | — | `Spain` | Испания | Espagne | Spain | SG 1942 p. 647 | — |
| `origin_country` | — | `Sweden` | Швеция | Suède | Sweden | SG 1942 p. 647 | — |
| `origin_country` | — | `Switzerland` | Швейцария | Suisse | Switzerland | SG 1942 p. 647 | — |
| `origin_country` | — | `United Kingdom` | Англия | Angleterre | England | SG 1942 p. 647 | Printed label is 'Англия' / 'Angleterre' (England), whereas CSV uses 'United Kingdom'. |
| `origin_country` | — | `United States` | С. А. Щати | Etats-Unis | U. S. States (United States) | SG 1942 p. 647 | — |