# Per-Table Codebook: `justice_02_convicted_nationality_1941.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/justice_02_convicted_nationality_1941.csv`](../../02_censuses_and_surveys/justice_02_convicted_nationality_1941.csv) (`96` rows × `7` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 5. Осждени лица презъ 1941 година по занятия и народность
- **Printed Title (FR):** Individus condamnés en 1941 par professions et par nationalité
- **Source Volume / Pages:** SG_1942_p805_pdf827
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Archival Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) and Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | презъ 1941 година | en 1941 | Year (1941, from table title) | — | — | 0 | `1941` |
| 2 | `sex` | string | `nominal` | `structural_key` | Мѫже / Жени | Hommes / Femmes | Men / Women (printed section dividers) | — | — | 0 | `male`, `female` |
| 3 | `law_type` | string | `nominal` | `structural_key` | По Наказателния законъ / По нарочнитѣ закони | D'après le code pénal / D'après les lois spéciales | According to the penal code / According to the special laws | — | — | 0 | `penal_code`, `special_laws` |
| 4 | `crime_group` | string | `nominal` | `structural_key` | Групи престѫпления | Groupes de crimes et délits | Groups of crimes and offences | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `state`, `persons`, `property` |
| 5 | `nationality` | string | `nominal` | `structural_key` | Народность | Nationalité | Nationality | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `Bulgarians`, `Turks`, `Greeks` |
| 6 | `count` | integer | `scale` | `printed_primary` | Осждени лица (по народность) | Individus condamnés (par nationalité) | Number of convicted persons by nationality | — | — | 0 | `1246`, `67`, `1` |
| 7 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `SG_1942_p805_pdf827` |


## Category Value Dictionary (Verbatim Archival BG / FR -> EN)

Every English-only category slug in this table maps 1:1 to its visually verified printed archival label in [`category_value_dictionary.csv`](../../category_value_dictionary.csv):

| Column | Dimension | CSV Value | Verbatim Printed BG | Verbatim Printed FR | Literal EN Translation | Source Page | Archival Note |
|---|---|---|---|---|---|---|---|
| `crime_group` | — | `office` | По служба | Dans l'exercice d'une fonction | In official duty / in the exercise of an office | SG 1942 pp. 804–805 | — |
| `crime_group` | — | `persons` | Противъ личностьта | Contre les personnes | Against persons | SG 1942 pp. 804–805 | — |
| `crime_group` | — | `property` | Противъ имота | Contre les biens | Against property | SG 1942 pp. 804–805 | — |
| `crime_group` | — | `state` | Противъ държавата, обществения редъ и религията | Contre l'Etat, l'ordre public et la religion | Against the state, public order, and religion | SG 1942 pp. 804–805 | CSV slug 'state' omits 'public order, and religion' |
| `nationality` | — | `Armenians` | Арменци | Arméniens | Armenians | SG 1942 p. 805 | — |
| `nationality` | — | `Bulgarians` | Българи | Bulgares | Bulgarians | SG 1942 p. 805 | — |
| `nationality` | — | `Greeks` | Гърци | Grecs | Greeks | SG 1942 p. 805 | — |
| `nationality` | — | `Jews` | Евреи | Juifs | Jews | SG 1942 p. 805 | — |
| `nationality` | — | `Other_undeclared` | Други и непоказани | Autres et non déclarés | Other and not stated | SG 1942 p. 805 | — |
| `nationality` | — | `Roma` | Цигани | Tzigans | Gypsies (historical term; Roma) | SG 1942 p. 805 | Modernized ethnonym: historical printed label is 'Цигани / Tzigans' ('Gypsies'), rendered in CSV as 'Roma' |
| `nationality` | — | `Romanians` | Ромъни | Roumains | Romanians | SG 1942 p. 805 | — |
| `nationality` | — | `Turks` | Турци | Turcs | Turks | SG 1942 p. 805 | — |