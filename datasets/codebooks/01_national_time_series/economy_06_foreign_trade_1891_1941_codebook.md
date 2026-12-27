# Per-Table Diplomatic Codebook: `economy_06_foreign_trade_1891_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/economy_06_foreign_trade_1891_1941.csv`](../../01_national_time_series/tables/economy_06_foreign_trade_1891_1941.csv) (`51` rows × `13` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 1. Външната търговия на България по години
- **Printed Title (FR):** Commerce extérieur de la Bulgarie par années
- **Source Volume / Pages:** 1942_G34_p513
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | — | 0 | `1891`, `1892`, `1893` |
| 2 | `imports_tonnes` | integer | `scale` | `printed_primary` | Вносъ  /  Количество  /  тона | Importations  /  Quantité  /  tonnes | Imports: quantity (tonnes) | — | — | 0 | `179547`, `173622`, `218449` |
| 3 | `imports_1000_lv` | integer | `scale` | `printed_primary` | Вносъ  /  Стойность  /  1000 лв. | Importations  /  Valeur  /  1000 lv. | Imports: value (1,000 leva) | — | — | 0 | `81348`, `77303`, `90868` |
| 4 | `imports_1000_chf` | integer | `scale` | `printed_primary` | Вносъ  /  Стойность  /  1000 шв. фр. | Importations  /  Valeur  /  1000 francs suisses | Imports: value (1,000 Swiss francs) | — | — | 0 | `81348`, `77303`, `90868` |
| 5 | `exports_tonnes` | integer | `scale` | `printed_primary` | Износъ  /  Количество  /  тона | Exportations  /  Quantité  /  tonnes | Exports: quantity (tonnes) | — | — | 0 | `515534`, `545303`, `809724` |
| 6 | `exports_1000_lv` | integer | `scale` | `printed_primary` | Износъ  /  Стойность  /  1000 лв. | Exportations  /  Valeur  /  1000 vl. | Exports: value (1,000 leva) | — | — | 0 | `71065`, `74640`, `91464` |
| 7 | `exports_1000_chf` | integer | `scale` | `printed_primary` | Износъ  /  Стойность  /  1000 шв. фр. | Exportations  /  Valeur  /  1000 francs suisses | Exports: value (1,000 Swiss francs) | — | — | 0 | `71065`, `74640`, `91464` |
| 8 | `total_trade_1000_lv` | integer | `scale` | `printed_agg_rate` | Общо  /  Стойность  /  1000 лв. | Total  /  Valeur  /  1000 lv. | Total trade value (1,000 leva) | — | — | 0 | `152413`, `151943`, `182332` |
| 9 | `trade_balance_1000_lv` | integer | `scale` | `curator_derived` | Превесъ  /  1000 лв. | Balance du commerce  /  1000 lv. | Trade balance (1,000 leva) | **D2:** Revenue/exports minus expenditure/imports | — | 0 | `-10283`, `-2663`, `596` |
| 10 | `exports_per_100_imports` | numeric | `scale` | `printed_agg_rate` | Износъ на 100 лв. вносъ | Exportations pour 100 leva d'importations | Exports per 100 leva of imports | — | — | 0 | `87.4`, `96.6`, `100.7` |
| 11 | `flag_currency_regime` | integer | `nominal` | `structural_key` | — | — | Flag for currency regime period | — | — | 0 | `1`, `2`, `3` |
| 12 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `1942_G34_p513` |
| 13 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on currency regime and print quirks | — | — | 29 | `Pre-1913 gold lev parity (1 ...`, `Pre-1913 gold lev; ORIGINAL_...` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`trade_balance_1000_lv` (`D2`):** Revenue/exports minus expenditure/imports
