# Per-Table Diplomatic Codebook: `state_01_civil_service_ministries_1941_1942.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/state_01_civil_service_ministries_1941_1942.csv`](../../02_censuses_and_surveys/state_01_civil_service_ministries_1941_1942.csv) (`19` rows × `9` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 1. Държавни служители, кредити и платени суми за заплати и други възнаграждения
- **Printed Title (FR):** Fonctionnaires et employés de l'Etat, crédits et sommes payées pour les appointements et autres gratifications
- **Source Volume / Pages:** SG_1942_p650-651_pdf672-673
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `budget_category` | string | `nominal` | `structural_key` | Министерства / Дирекции / Фондове (раздѣли въ таблицата) | Ministères / Directions / Fonds (sections du tableau) | Budget section (state budget, autonomous railways, autonomous funds) | — | — | 0 | `state_budget`, `autonomous_railways`, `autonomous_funds` |
| 2 | `institution_en` | string | `nominal` | `structural_key` | Министерства / Дирекции / Фондове | Ministères / Directions / Fonds | Ministries / Directorates / Funds (English rendering) | — | — | 0 | `Supreme Government (Court, P...`, `General Directorate of Publi...`, `High & Regional Audit Courts...` |
| 3 | `staff_1941` | integer | `scale` | `printed_primary` | 1941 — Служители — брой | 1941 — Fonctionnaires et employés — nom. | 1941 — Civil servants and employees — number | — | — | 1 | `180`, `170`, `563` |
| 4 | `credits_1941_1000_lv` | integer | `scale` | `printed_primary` | 1941 — Всичко за заплати безъ процентното намаление — кредити — 1000 лв. | 1941 — Total des crédits pour appointements, sans la diminution en pour cent — crédits — 1000 lv. | 1941 — Total for salaries excluding the percentage reduction — credits — 1,000 leva | — | — | 0 | `27468`, `6520`, `25412` |
| 5 | `paid_1941_1000_lv` | integer | `scale` | `printed_primary` | 1941 — Всичко за заплати безъ процентното намаление — платени суми — 1000 лв. | 1941 — Total des crédits pour appointements, sans la diminution en pour cent — sommes payées — 1000 lv. | 1941 — Total for salaries excluding the percentage reduction — sums paid — 1,000 leva | — | — | 1 | `30483`, `6950`, `26744` |
| 6 | `staff_1942` | integer | `scale` | `printed_primary` | 1942 — Служители — брой | 1942 — Fonctionnaires et employés — nom. | 1942 — Civil servants and employees — number | — | — | 1 | `261`, `134`, `573` |
| 7 | `credits_1942_net_1000_lv` | integer | `scale` | `printed_primary` | 1942 — хиляди лева — Всичко кредити за заплати безъ процентното намаление | 1942 — milliers de leva — Total des crédits prévus pour appointements sans la diminution en pour cent | 1942 — Total credits foreseen for salaries without [net of] the percentage reduction — thousand leva | — | — | 0 | `35325`, `5705`, `26564` |
| 8 | `source_note` | string | `nominal` | `structural_key` | — | — | Editorial/source note | — | — | 18 | `Paid 1941 wartime supplement...` |
| 9 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `SG_1942_p650-651_pdf672-673` |
