# Per-Table Diplomatic Codebook: `labor_02_private_employees_1936.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/labor_02_private_employees_1936.csv`](../../02_censuses_and_surveys/labor_02_private_employees_1936.csv) (`140` rows × `10` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 4. Служащи по възрасть и видъ на службата
- **Printed Title (FR):** Employés par âge, d'après l'espèce de l'emploi
- **Source Volume / Pages:** 1942_G34_p90-91
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `census_date` | string | `nominal` | `structural_key` | — (не е отпечатано на изрѣзкитѣ отъ стр. 90-91) | — (non imprimé sur les extraits des pp. 90-91) | Census date (1936-06-01; not visible on pp. 90-91 header crops) | — | — | 0 | `1936-06-01` |
| 2 | `role_code` | string | `nominal` | `structural_key` | видъ на службата: Общи служби / Служби присѫщи на заведението | l'espèce de l'emploi: Emplois généraux / Emplois inhérents à l'établissement | Kind of employment identifier (role subcolumn slug) | — | — | 0 | `office_managers`, `office_clerks`, `traveling_sales` |
| 3 | `role_bg` | string | `nominal` | `structural_key` | Канцеларски персоналъ (Ръководители / Изпълнители); Пѫтуващи служители; Хора на изкуството; Аптекари; Други заети въ здравеопазване и лѣчение; Учители; Други заети въ наука и образование; Други специални служби (Ръководители / Изпълнители) | Personnel de bureau (Dirigeants / Exécutants); Commis-voyageurs; Personnes s'occupant d'art; Pharmaciens; Autres personnes occupées à l'hygiène et aux soins médicaux; Instituteurs; Autres personnes occupées à la science et à l'instruction; Autres emplois spéciaux (Dirigeants / Exécutants) | Kind of employment column header (Bulgarian) | — | — | 0 | `Канцеларски персонал — Ръков...`, `Канцеларски персонал — Изпъл...`, `Пътуващи служители` |
| 4 | `role_en` | string | `nominal` | `structural_key` | видъ на службата | l'espèce de l'emploi | Kind of employment column header (English rendering) | — | — | 0 | `Office managers`, `Office clerks / staff`, `Traveling salesmen / agents` |
| 5 | `education_code` | string | `nominal` | `structural_key` | — (стр. 90-91 показватъ 'Възрасть въ навършени години', а не образование) | — (pp. 90-91 montrent 'Age en années révolues', non l'instruction) | Education level identifier (from uncropped education-by-role table; attached pp. 90-91 crops show age instead of education) | — | — | 0 | `primary_incomplete`, `primary_complete`, `secondary_incomplete` |
| 6 | `education_bg` | string | `nominal` | `structural_key` | — (стр. 90-91 показватъ 'Възрасть въ навършени години', а не образование) | — (pp. 90-91 montrent 'Age en années révolues', non l'instruction) | Education level in Bulgarian (from uncropped education-by-role table; pp. 90-91 crops show age) | — | — | 0 | `Основно незавършено`, `Основно завършено`, `Средно незавършено` |
| 7 | `education_en` | string | `nominal` | `structural_key` | — (стр. 90-91 показватъ 'Възрасть въ навършени години', а не образование) | — (pp. 90-91 montrent 'Age en années révolues', non l'instruction) | Education level in English (from uncropped education-by-role table; pp. 90-91 crops show age) | — | — | 0 | `Primary incomplete`, `Primary complete`, `Secondary incomplete` |
| 8 | `sex` | string | `nominal` | `structural_key` | м / ж | h / f | Male / Female (m / f) | — | — | 0 | `male`, `female` |
| 9 | `count` | integer | `scale` | `printed_primary` | Служащи (м / ж) | Employés (h / f) | Number of employees by role, education (uncropped table), and sex | — | — | 0 | `38`, `0`, `98` |
| 10 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `1942_G34_p90-91` |
