# Per-Table Diplomatic Codebook: `economy_05_state_budget_1914_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/economy_05_state_budget_1914_1941.csv`](../../01_national_time_series/tables/economy_05_state_budget_1914_1941.csv) (`112` rows × `9` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 3. Разходи на държавата по сключени бюджети (редовни и извънредни) и министерства
- **Printed Title (FR):** Dépenses de l'Etat par exercices budgets clôturés (ordinaires et extraordinaires) et par ministères
- **Source Volume / Pages:** 1942_G34_p664-665
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | 1914; 1936; 1937; 1938; 1939; 1940; 1941 | 1914; 1936; 1937; 1938; 1939; 1940; 1941 | Budget year (unpivoted from 1914, 1936–1941 columns) | — | — | 0 | `1914`, `1936`, `1937` |
| 2 | `budget_section` | string | `nominal` | `structural_key` | — | — | Budget section classification (regular ministry, regular subtotal, extraordinary) | — | — | 0 | `regular_ministry`, `subtotal_regular`, `extraordinary` |
| 3 | `ministry_code` | string | `nominal` | `structural_key` | — | — | Standardized ministry identifier | — | — | 0 | `supreme_gov`, `public_debt`, `audit_office` |
| 4 | `ministry_bg` | string | `nominal` | `structural_key` | Министерства | Ministères | Printed Bulgarian ministry or budget item name | — | — | 0 | `Върховно правителство`, `Дирекция на държавните дълго...`, `Върховна и областни сметни п...` |
| 5 | `ministry_en` | string | `nominal` | `structural_key` | — | — | English translation of ministry name | — | — | 0 | `Supreme government`, `Public Debt Directorate`, `Audit Office` |
| 6 | `paid_1000_lv` | integer | `scale` | `printed_primary` | платени суми  /  хиляди лева | sommes payées  /  milliers de leva | Sums paid (1,000 leva) | — | — | 0 | `4567`, `57370`, `355` |
| 7 | `pct_of_regular` | numeric | `scale` | `curator_derived` | — | — | Curator-computed percentage share of regular budget expenditure | **D2:** 100 * expenditure_1000_leva / regular_budget_total_1000_leva | — | 0 | `2.22`, `27.85`, `0.17` |
| 8 | `flag_currency_regime` | integer | `nominal` | `structural_key` | — | — | Flag for currency regime period | — | — | 0 | `1`, `3` |
| 9 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `1942_G34_p664-665` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`pct_of_regular` (`D2`):** 100 * expenditure_1000_leva / regular_budget_total_1000_leva
