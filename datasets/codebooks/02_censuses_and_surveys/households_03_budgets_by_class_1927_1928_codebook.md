# Per-Table Diplomatic Codebook: `households_03_budgets_by_class_1927_1928.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/households_03_budgets_by_class_1927_1928.csv`](../../02_censuses_and_surveys/households_03_budgets_by_class_1927_1928.csv) (`1056` rows × `17` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 1. Приходъ и разходъ, по пера на бюджета, на 173 чиновнически и 93 работнически домакинства, разпредѣлени въ групи споредъ голѣмината на годишния имъ приходъ презъ времето отъ 1. VI. 1927 до 31. V. 1928 г.
- **Printed Title (FR):** 1. Revenus et dépenses, par chapitres du budget, de 173 ménages de fonctionnaires et 93 ménages d'ouvriers, répartis en groupes d'après l'importance de leurs revenus annuels pour la période du 1. VI. 1927 au 31. V. 1928
- **Source Volume / Pages:** 1931_G23_p346-347; 1931_G23_p348-349
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `survey_period` | string | `nominal` | `structural_key` | презъ времето отъ 1. VI. 1927 до 31. V. 1928 г. | pour la période du 1. VI. 1927 au 31. V. 1928 | Survey period (1 June 1927 to 31 May 1928, from table title) | — | — | 0 | `1927-06-01/1928-05-31` |
| 2 | `social_group` | string | `nominal` | `structural_key` | a) 173 чиновнически домакинства *) / b) 93 работнически домакинства *) | a) 173 ménages de fonctionnaires *) / b) 93 ménages d'ouvriers *) | Household social group identifier (civil servants' households / workers' households) | — | — | 0 | `civil_servants_173`, `workers_93` |
| 3 | `social_group_bg` | string | `nominal` | `structural_key` | a) 173 чиновнически домакинства *) / b) 93 работнически домакинства *) | a) 173 ménages de fonctionnaires *) / b) 93 ménages d'ouvriers *) | 173 civil servants' households / 93 workers' households (Bulgarian subheading) | — | — | 0 | `Чиновнически домакинства (n=...`, `Работнически домакинства (n=...` |
| 4 | `social_group_en` | string | `nominal` | `structural_key` | a) 173 чиновнически домакинства *) / b) 93 работнически домакинства *) | a) 173 ménages de fonctionnaires *) / b) 93 ménages d'ouvriers *) | 173 civil servants' households / 93 workers' households (English rendering) | — | — | 0 | `Civil servants' households (...`, `Workers' households (n=93)` |
| 5 | `income_bracket` | string | `nominal` | `structural_key` | Домакинства, чийто годишенъ приходъ е лв. | Ménages dont le revenu annuel est de lévas | Households whose annual income is (leva, bracket identifier) | — | — | 0 | `under_36000`, `36000_48000`, `48000_60000` |
| 6 | `income_bracket_bg` | string | `nominal` | `structural_key` | Домакинства, чийто годишенъ приходъ е лв.: по-малко отъ 36,000; 36,000—48,000; 48,000—60,000; 60,000—72,000; 72,000—84,000; 84,000—96,000; повече отъ 96,000 | Ménages dont le revenu annuel est de lévas: moins de 36,000; 36,000—48,000; 48,000—60,000; 60,000—72,000; 72,000—84,000; 84,000—96,000; plus de 96,000 | Households whose annual income is in leva (Bulgarian bracket header) | — | — | 0 | `По-малко от 36 000 лв.`, `36 000–48 000 лв.`, `48 000–60 000 лв.` |
| 7 | `income_bracket_en` | string | `nominal` | `structural_key` | Домакинства, чийто годишенъ приходъ е лв. | Ménages dont le revenu annuel est de lévas | Households whose annual income is in leva (English rendering of bracket header) | — | — | 0 | `Under 36,000 leva`, `36,000–48,000 leva`, `48,000–60,000 leva` |
| 8 | `n_households` | integer | `scale` | `printed_primary` | — (не е отпечатано въ заглавката; отъ бележка под линия) | — (non imprimé dans l'en-tête; d'après note en bas de page) | Number of households in income bracket (from footnote on pp. 346-349, not in column header crop) | — | — | 0 | `26`, `31`, `24` |
| 9 | `budget_side` | string | `nominal` | `structural_key` | Приходъ отъ: (и Разходъ) | Revenus de: (et Dépenses) | Budget side: Income from / Expenditure | — | — | 0 | `income`, `expenditure` |
| 10 | `item_type` | string | `nominal` | `curator_derived` | — (структура на редоветѣ въ Пера на бюджета: редовни, Всичко редовни приходи, извънредни) | — (structure des lignes dans Chapitres du budget: ordinaires, Total des revenus ordin., extraordinaires) | Curator classification of budget stub row (regular item, printed regular subtotal, extraordinary item) | **D4:** Curator row-hierarchy classifier distinguishing regular budget items, printed subtotals, and grand totals for double-count prevention. | — | 0 | `regular`, `subtotal_regular`, `extraordinary` |
| 11 | `item_code` | string | `nominal` | `structural_key` | Пера на бюджета | Chapitres du budget | Budget item identifier (slug for printed stub chapter) | — | — | 0 | `inc_main_occ_head`, `inc_sec_occ_head`, `inc_main_occ_spouse` |
| 12 | `item_label_bg` | string | `nominal` | `structural_key` | Пера на бюджета | Chapitres du budget | Chapters of the budget (Bulgarian stub label) | — | — | 0 | `Главно занятие на домакина`, `Допълнително занятие на дома...`, `Главно занятие на съпругата` |
| 13 | `item_label_en` | string | `nominal` | `structural_key` | Пера на бюджета | Chapitres du budget | Chapters of the budget (English rendering) | — | — | 0 | `Main occupation of household...`, `Secondary occupation of hous...`, `Main occupation of spouse` |
| 14 | `avg_per_household_lv` | integer | `scale` | `printed_primary` | a) Срѣдно на домакинство (лв.) | a) Moyenne par ménage (lévas) | Average per household (leva) | — | — | 0 | `26876`, `52`, `112` |
| 15 | `pct_of_total_calc` | numeric | `scale` | `curator_derived` | — (изчислено до 2 знака; въ d) е отпечатано закръглено: На сто отъ общия прих. или разходъ) | — (calculé à 2 décimales; en d) est imprimé arrondi: Pour cent des rev. ou des dépenses totales) | Calculated percentage of total income or expenditure (2 decimals; panel d prints 1-decimal rounded percentages) | **D3:** 100 * item_leva / total_leva (exact 2-decimal verification counterpart alongside printed rounded %) | — | 0 | `77.89`, `0.15`, `0.32` |
| 16 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `1931_G23_p346-347`, `1931_G23_p348-349` |
| 17 | `source_note` | string | `nominal` | `structural_key` | — | — | Editorial/source note on printed table quirks | — | — | 922 | `French footnote p.347 mispri...`, `ORIGINAL_1931_PRINT_QUIRK: p...` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`item_type` (`D4`):** Curator row-hierarchy classifier distinguishing regular budget items, printed subtotals, and grand totals for double-count prevention.
- **`pct_of_total_calc` (`D3`):** 100 * item_leva / total_leva (exact 2-decimal verification counterpart alongside printed rounded %)
