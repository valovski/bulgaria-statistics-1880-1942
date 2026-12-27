# Per-Table Diplomatic Codebook: `economy_06b_foreign_trade_partners_1937_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/economy_06b_foreign_trade_partners_1937_1941.csv`](../../01_national_time_series/tables/economy_06b_foreign_trade_partners_1937_1941.csv) (`70` rows × `9` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 2. Вносъ и износъ по държави
- **Printed Title (FR):** Importations et exportations par pays
- **Source Volume / Pages:** 1942_G34_p514-515
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | 1937; 1938; 1939; 1940; 1941 | 1937; 1938; 1939; 1940; 1941 | Year (unpivoted from 1937–1941 columns) | — | — | 0 | `1937`, `1938`, `1939` |
| 2 | `partner_code` | string | `nominal` | `structural_key` | — | — | Standardized trading partner country code | — | — | 0 | `DEU_AUT`, `CSK_BM`, `ITA` |
| 3 | `partner_bg` | string | `nominal` | `structural_key` | Държави | Pays | Printed Bulgarian trading partner country name | — | — | 0 | `Германия вкл. Австрия`, `Бохемия и Моравия / Чехослов...`, `Италия` |
| 4 | `partner_en` | string | `nominal` | `structural_key` | — | — | English translation of trading partner country name | — | — | 0 | `Germany incl. Austria`, `Bohemia-Moravia (Czechoslova...`, `Italy` |
| 5 | `imports_1000_lv` | integer | `scale` | `printed_primary` | Вносъ  /  хиляди лева | Importations  /  milliers de leva | Imports value (1,000 leva) | — | — | 0 | `2901227`, `249354`, `246875` |
| 6 | `imports_pct` | numeric | `scale` | `printed_agg_rate` | Вносъ  /  % отъ стойностьта | Importations  /  % de la valeur | Imports share (% of total value) | — | — | 0 | `58.2`, `5.0`, `4.7` |
| 7 | `exports_1000_lv` | integer | `scale` | `printed_primary` | Износъ  /  хиляди лева | Exportations  /  milliers de leva | Exports value (1,000 leva) | — | — | 0 | `2364681`, `278968`, `210785` |
| 8 | `exports_pct` | numeric | `scale` | `printed_agg_rate` | Износъ  /  % отъ стойностьта | Exportations  /  % de la valeur | Exports share (% of total value) | — | — | 0 | `47.1`, `5.6`, `4.2` |
| 9 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `1942_G34_p514-515` |
