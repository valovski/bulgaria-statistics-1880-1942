# Per-Table Diplomatic Codebook: `justice_02_convicted_nationality_1941.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/justice_02_convicted_nationality_1941.csv`](../../02_censuses_and_surveys/justice_02_convicted_nationality_1941.csv) (`96` rows × `7` columns)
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
| 5 | `nationality` | string | `nominal` | `structural_key` | Народность | Nationalité | Nationality | — | — | 0 | `Bulgarians`, `Turks`, `Greeks` |
| 6 | `count` | integer | `scale` | `printed_primary` | Осждени лица (по народность) | Individus condamnés (par nationalité) | Number of convicted persons by nationality | — | — | 0 | `1246`, `67`, `1` |
| 7 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `SG_1942_p805_pdf827` |
