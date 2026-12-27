# Per-Table Diplomatic Codebook: `justice_03_convicted_recidivism_1941.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/justice_03_convicted_recidivism_1941.csv`](../../02_censuses_and_surveys/justice_03_convicted_recidivism_1941.csv) (`12` rows × `9` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 5. Осждени лица презъ 1941 година по занятия и народность
- **Printed Title (FR):** Individus condamnés en 1941 par professions et par nationalité
- **Source Volume / Pages:** SG_1942_p805_pdf827
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | презъ 1941 година | en 1941 | Year (1941, from table title) | — | — | 0 | `1941` |
| 2 | `sex` | string | `nominal` | `structural_key` | Мѫже / Жени | Hommes / Femmes | Men / Women (printed section dividers) | — | — | 0 | `male`, `female` |
| 3 | `law_type` | string | `nominal` | `structural_key` | По Наказателния законъ / По нарочнитѣ закони | D'après le code pénal / D'après les lois spéciales | According to the penal code / According to the special laws | — | — | 0 | `penal_code`, `special_laws` |
| 4 | `crime_group` | string | `nominal` | `structural_key` | Групи престѫпления | Groupes de crimes et délits | Groups of crimes and offences | — | — | 0 | `state`, `persons`, `property` |
| 5 | `total_convicted` | integer | `scale` | `printed_primary` | Всичко | Total | Total (all convicted persons) | — | — | 0 | `1352`, `5452`, `10979` |
| 6 | `general_crime_convicted` | integer | `scale` | `printed_primary` | Лица осѫдени за престѫпления отъ общъ характеръ — Всичко | Individus condamnés pour crimes et délits de caractère général — Total | Persons convicted for crimes and offences of general character — Total | — | — | 0 | `1338`, `1648`, `10870` |
| 7 | `recidivists` | integer | `scale` | `printed_primary` | Лица осѫдени за престѫпления отъ общъ характеръ — отъ тѣхъ съ предишни осѫждания: всичко | Individus condamnés pour crimes et délits de caractère général — dont avec condamnations antérieures: total | Persons convicted for crimes of general character — of whom with previous convictions: total | — | — | 0 | `335`, `434`, `3324` |
| 8 | `recidivism_pct` | numeric | `scale` | `printed_agg_rate` | Лица осѫдени за престѫпления отъ общъ характеръ — отъ тѣхъ съ предишни осѫждания: % | Individus condamnés pour crimes et délits de caractère général — dont avec condamnations antérieures: % | Persons convicted for crimes of general character — of whom with previous convictions: % | — | — | 0 | `25.0`, `26.3`, `30.6` |
| 9 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `SG_1942_p805_pdf827` |
