# Per-Table Diplomatic Codebook: `economy_01_wages_1895_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/economy_01_wages_1895_1941.csv`](../../01_national_time_series/tables/economy_01_wages_1895_1941.csv) (`47` rows × `10` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 2. Надници на обикновенъ работникъ и на зидарь
- **Printed Title (FR):** Salaire d'un ouvrier manoeuvre et d'un maçon
- **Source Volume / Pages:** SG_1942_p427_pdf449
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | — | 0 | `1895`, `1896`, `1897` |
| 2 | `wage_ordinary_worker_leva` | numeric | `scale` | `printed_primary` | Обикновенъ работникъ  /  лева | Ouvrier manoeuvre  /  leva | Daily wage of an ordinary worker / unskilled laborer (leva) | — | — | 0 | `1.78`, `1.7`, `1.73` |
| 3 | `wage_mason_leva` | numeric | `scale` | `printed_primary` | Зидарь  /  лева | Maçon  /  leva | Daily wage of a mason (leva) | — | — | 0 | `2.91`, `2.81`, `2.68` |
| 4 | `wage_ordinary_worker_idx1929_printed` | numeric | `scale` | `printed_agg_rate` | Обикновенъ работникъ  /  индекси 1929=100 | Ouvrier manoeuvre  /  indices 1929=100 | Wage index of an ordinary worker / unskilled laborer (1929 = 100, printed) | — | — | 0 | `2.9`, `2.8`, `2.4` |
| 5 | `wage_mason_idx1929_printed` | numeric | `scale` | `printed_agg_rate` | Зидарь  /  индекси 1929=100 | Maçon  /  indices 1929=100 | Wage index of a mason (1929 = 100, printed) | — | — | 0 | `2.6`, `2.5`, `2.4` |
| 6 | `wage_ordinary_worker_idx1929_calc` | numeric | `scale` | `curator_derived` | — | — | Curator-recalculated wage index of an ordinary worker (1929 = 100) | **D3:** 100 * wage_ordinary_worker_leva / wage_ordinary_worker_leva[1929] (recalculated counterpart verifying printed index) | — | 0 | `2.9`, `2.8`, `2.4` |
| 7 | `skill_premium_mason_to_worker` | numeric | `scale` | `curator_derived` | — | — | Curator-computed ratio of mason daily wage to ordinary worker daily wage | **D2:** wage_mason_leva / wage_ordinary_worker_leva | — | 0 | `1.635`, `1.653`, `1.624` |
| 8 | `flag_currency_regime` | integer | `nominal` | `structural_key` | — | — | Flag for currency regime period | — | — | 0 | `1`, `2`, `3` |
| 9 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source print typo | — | — | 46 | `Original 1942 print typo: wa...` |
| 10 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `SG_1942_p427_pdf449` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`wage_ordinary_worker_idx1929_calc` (`D3`):** 100 * wage_ordinary_worker_leva / wage_ordinary_worker_leva[1929] (recalculated counterpart verifying printed index)
- **`skill_premium_mason_to_worker` (`D2`):** wage_mason_leva / wage_ordinary_worker_leva
