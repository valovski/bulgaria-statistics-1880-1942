# Per-Table Diplomatic Codebook: `labor_02_work_accidents_1937_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/labor_02_work_accidents_1937_1941.csv`](../../01_national_time_series/tables/labor_02_work_accidents_1937_1941.csv) (`9` rows × `15` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 1. Злополуки презъ 1941 година по естество, изгубени надници, изходъ и стопанска дейность на заведенията
- **Printed Title (FR):** 1. Accidents du travail en 1941 d'après la nature et les suites des accidents, les journées de travail perdues et l'activité économique des établissements
- **Source Volume / Pages:** 1942_G34_p441
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | — [from annual table titles] | — [from annual table titles] | Year | — | — | 0 | `1937`, `1938`, `1939` |
| 2 | `includes_state_railways` | integer | `scale` | `structural_key` | — | — | Curator indicator for whether State Railways are included | — | — | 0 | `0`, `1` |
| 3 | `accidents_total` | integer | `scale` | `printed_primary` | Всичко злополуки | Total des accidents | Total accidents (number) | — | — | 0 | `5880`, `7069`, `7644` |
| 4 | `nature_death` | integer | `scale` | `printed_primary` | Естество на злополукитѣ -> смърть -> случаи | Nature des accidents -> mort -> cas | Nature of accidents: death (cases) | — | — | 0 | `105`, `99`, `106` |
| 5 | `nature_severe_injury` | integer | `scale` | `printed_primary` | Естество на злополукитѣ -> тежко нараняване -> случаи | Nature des accidents -> blessure légère [print swap with blessure grave] -> cas | Nature of accidents: severe injury (cases; French label swapped in 1942 print) | — | — | 0 | `517`, `713`, `752` |
| 6 | `nature_light_injury` | integer | `scale` | `printed_primary` | Естество на злополукитѣ -> леко нараняване -> случаи | Nature des accidents -> blessure grave [print swap with blessure légère] -> cas | Nature of accidents: light injury (cases; French label swapped in 1942 print) | — | — | 0 | `5257`, `6250`, `6779` |
| 7 | `nature_illness` | integer | `scale` | `printed_primary` | Естество на злополукитѣ -> заболяване -> случаи | Nature des accidents -> maladies -> cas | Nature of accidents: illness (cases) | — | — | 0 | `1`, `7`, `2` |
| 8 | `lost_work_days` | integer | `scale` | `printed_primary` | Изгубени надници -> дни -> брой | Journées de travail perdues -> jours -> nombre | Lost work-days — days (number) | — | — | 0 | `84947`, `108940`, `117960` |
| 9 | `lost_wages_lv` | integer | `scale` | `printed_primary` | Изгубени надници -> сума -> лева | Journées de travail perdues -> somme -> leva | Lost daily wages — amount (leva) | — | — | 0 | `3995127`, `5443495`, `6094048` |
| 10 | `outcome_death` | integer | `scale` | `printed_primary` | Изходъ на злополукитѣ -> смърть -> случаи | Suites des accidents -> mort -> cas | Outcome of accidents: death (cases) | — | — | 0 | `146`, `154`, `162` |
| 11 | `outcome_full_incapacity` | integer | `scale` | `printed_primary` | Изходъ на злополукитѣ -> пълна неработоспособность -> случаи | Suites des accidents -> complète incapacité de travail -> cas | Outcome of accidents: complete incapacity to work (cases) | — | — | 0 | `9`, `4`, `6` |
| 12 | `outcome_partial_incapacity` | integer | `scale` | `printed_primary` | Изходъ на злополукитѣ -> полуработоспособность -> случаи | Suites des accidents -> demi-capacité de travail -> cas | Outcome of accidents: half work capacity / partial incapacity (cases) | — | — | 0 | `69`, `129`, `136` |
| 13 | `outcome_full_recovery` | integer | `scale` | `printed_primary` | Изходъ на злополукитѣ -> възстановена пълна работоспособность -> случаи | Suites des accidents -> capacité complète de travail -> cas | Outcome of accidents: restored full work capacity (cases) | — | — | 0 | `5656`, `6782`, `7342` |
| 14 | `outcome_unspecified` | integer | `scale` | `printed_primary` | Изходъ на злополукитѣ -> непоказано -> случаи | Suites des accidents -> non déclaré -> cas | Outcome of accidents: not declared (cases) | — | — | 0 | `0`, `49` |
| 15 | `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | — | 0 | `1942_G34_p441` |
