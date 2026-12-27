# Per-Table Diplomatic Codebook: `education_01_schools_1931_1942.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/education_01_schools_1931_1942.csv`](../../01_national_time_series/tables/education_01_schools_1931_1942.csv) (`33` rows × `15` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 1. Учебни заведения по години — заведения, преподаватели и ученици
- **Printed Title (FR):** 1. Etablissements d'enseignement par années — établissements, corps enseignant et élèves
- **Source Volume / Pages:** SG_1942_p729_pdf751
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `school_year` | string | `nominal` | `structural_key` | Години | Années | School year | — | — | 0 | `1931/32`, `1932/33`, `1933/34` |
| 2 | `year` | integer | `scale` | `structural_key` | — | — | Ending calendar year of school year | — | — | 0 | `1932`, `1933`, `1934` |
| 3 | `metric` | string | `nominal` | `structural_key` | Учебни заведения / [Преподаватели / Ученици] | Etablissements d'enseignement / [Corps enseignant / Elèves] | Table section indicator (establishments, teachers, students) | — | — | 0 | `schools`, `teachers`, `students` |
| 4 | `kindergarten` | integer | `scale` | `printed_primary` | Детски училища -> абсолютни числа | Ecoles enfantines -> chiffres absolus | Infant schools / kindergartens (absolute number) | — | — | 0 | `151`, `158`, `163` |
| 5 | `primary` | integer | `scale` | `printed_primary` | Първоначални училища -> абсолютни числа | Ecoles primaires -> chiffres absolus | Primary schools (absolute number) | — | — | 0 | `5452`, `5508`, `5486` |
| 6 | `progymnasium` | integer | `scale` | `printed_primary` | Прогимназии -> абсолютни числа | Progymnases -> chiffres absolus | Progymnasia (absolute number) | — | — | 0 | `1723`, `1945`, `1959` |
| 7 | `gymnasium` | integer | `scale` | `printed_primary` | Непълни и пълни гимназии* -> абсолютни числа | Gymnases incomplets et complets -> chiffres absolus | Incomplete and complete gymnasia (absolute number) | — | — | 0 | `117`, `119`, `100` |
| 8 | `special` | integer | `scale` | `printed_primary` | Специални училища -> абсолютни числа | Etablissements d'enseignement spécial -> chiffres absolus | Special schools / special educational establishments (absolute number) | — | — | 0 | `11`, `12`, `10` |
| 9 | `vocational` | integer | `scale` | `printed_primary` | Професионални училища -> абсолютни числа | Etablissements d'enseignement professionnel -> chiffres absolus | Vocational schools / professional educational establishments (absolute number) | — | — | 0 | `315`, `322`, `324` |
| 10 | `semi_higher` | integer | `scale` | `printed_primary` | Полувисши училища voir a) -> абсолютни числа | Etablissements d'enseignement supérieur incomplet -> chiffres absolus | Semi-higher / incomplete higher educational establishments (absolute number) | — | — | 0 | `4`, `3`, `5` |
| 11 | `higher` | integer | `scale` | `printed_primary` | Висши училища voir b) -> абсолютни числа | Etablissements d'enseignement supérieur complet -> chiffres absolus | Higher / complete higher educational establishments (absolute number) | — | — | 0 | `7`, `6`, `493` |
| 12 | `institutes_physical_infirmities` | integer | `scale` | `printed_primary` | Институти за деца съ физически недостатъци -> абсолютни числа | Instituts pour enfants ayant des infirmités physiques -> chiffres absolus | Institutes for children with physical infirmities (absolute number) | — | — | 0 | `4`, `5`, `40` |
| 13 | `total` | integer | `scale` | `printed_primary` | Всичко -> абсолютни числа | Total -> chiffres absolus | Total (absolute number) | — | — | 0 | `7784`, `8076`, `8074` |
| 14 | `flag_preliminary_1941_42` | integer | `nominal` | `structural_key` | — | — | Curator preliminary data flag for 1941/42 | — | — | 0 | `0`, `1` |
| 15 | `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | — | 0 | `SG_1942_p729_pdf751` |
