# Per-Table Codebook: `justice_01_convicted_occupation_1941.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/justice_01_convicted_occupation_1941.csv`](../../02_censuses_and_surveys/justice_01_convicted_occupation_1941.csv) (`180` rows × `7` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 5. Осждени лица презъ 1941 година по занятия и народность
- **Printed Title (FR):** Individus condamnés en 1941 par professions et par nationalité
- **Source Volume / Pages:** SG_1942_p804-805_pdf826-827
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Archival Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) and Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | презъ 1941 година | en 1941 | Year (1941, from table title) | — | — | 0 | `1941` |
| 2 | `sex` | string | `nominal` | `structural_key` | Мѫже / Жени | Hommes / Femmes | Men / Women (printed section dividers) | — | — | 0 | `male`, `female` |
| 3 | `law_type` | string | `nominal` | `structural_key` | По Наказателния законъ / По нарочнитѣ закони | D'après le code pénal / D'après les lois spéciales | According to the penal code / According to the special laws | — | — | 0 | `penal_code`, `special_laws` |
| 4 | `crime_group` | string | `nominal` | `structural_key` | Групи престѫпления | Groupes de crimes et délits | Groups of crimes and offences | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `state`, `persons`, `property` |
| 5 | `occupation` | string | `nominal` | `structural_key` | Области на стопанска дейность | Domaines d'activité économique | Domains of economic activity (table title: by occupations/professions) | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `agriculture`, `mining`, `manufacturing` |
| 6 | `count` | integer | `scale` | `printed_primary` | Осждени лица (по области на стопанска дейность) | Individus condamnés (par domaines d'activité économique) | Number of convicted persons by domain of economic activity | — | — | 0 | `1032`, `1`, `118` |
| 7 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `SG_1942_p804-805_pdf826-827` |


## Category Value Dictionary (Verbatim Archival BG / FR -> EN)

Every English-only category slug in this table maps 1:1 to its visually verified printed archival label in [`category_value_dictionary.csv`](../../category_value_dictionary.csv):

| Column | Dimension | CSV Value | Verbatim Printed BG | Verbatim Printed FR | Literal EN Translation | Source Page | Archival Note |
|---|---|---|---|---|---|---|---|
| `crime_group` | — | `office` | По служба | Dans l'exercice d'une fonction | In official duty / in the exercise of an office | SG 1942 pp. 804–805 | — |
| `crime_group` | — | `persons` | Противъ личностьта | Contre les personnes | Against persons | SG 1942 pp. 804–805 | — |
| `crime_group` | — | `property` | Противъ имота | Contre les biens | Against property | SG 1942 pp. 804–805 | — |
| `crime_group` | — | `state` | Противъ държавата, обществения редъ и религията | Contre l'Etat, l'ordre public et la religion | Against the state, public order, and religion | SG 1942 pp. 804–805 | CSV slug 'state' omits 'public order, and religion' |
| `occupation` | — | `agriculture` | Земедѣлие | Agriculture | Agriculture | SG 1942 p. 804 | — |
| `occupation` | — | `commerce_credit` | Търговия, кредитъ и застраховка | Commerce, crédit et assurances | Commerce, credit, and insurance | SG 1942 p. 804 | — |
| `occupation` | — | `domestic_services` | Домашни и лични услуги | Services domestiques et personnels | Domestic and personal services | SG 1942 p. 804 | — |
| `occupation` | — | `entertainment_sport` | Развлѣчение и спортъ | Divertissement et sport | Entertainment and sport | SG 1942 p. 804 | — |
| `occupation` | — | `health_medicine` | Здравеопазване и лѣчение | Hygiène et soins médicaux | Healthcare and medical treatment | SG 1942 p. 804 | — |
| `occupation` | — | `institution_supported` | Лица, издържани отъ учреждения, дружества и фондации | Personnes entretenues par des établissements, fondations et sociétés | Persons supported by institutions, societies, and foundations | SG 1942 p. 805 | — |
| `occupation` | — | `manufacturing` | Преработка на материали | Transformation de matériaux | Processing of materials | SG 1942 p. 804 | — |
| `occupation` | — | `military_police` | Подофицери, войници, стражари и трудоваци | Sous-officiers, soldats, agents de police et prestataires | Non-commissioned officers, soldiers, policemen, and labor-service conscripts | SG 1942 p. 804 | CSV slug 'military_police' omits labor-service conscripts (трудоваци / prestataires) and refers specifically to NCOs/soldiers/policemen |
| `occupation` | — | `mining` | Мини, кариери и солници | Mines, carrières et salines | Mines, quarries, and saltworks | SG 1942 p. 804 | — |
| `occupation` | — | `pensioners_rentiers` | Пенсионери и рентиери | Retraités et rentiers | Pensioners and rentiers | SG 1942 p. 804 | — |
| `occupation` | — | `public_admin` | Обществено устройство | Administration publique | Public organization / administration | SG 1942 p. 804 | — |
| `occupation` | — | `science_art_edu` | Наука, изкуство, религия и образование | Science, art, religion et instruction | Science, art, religion, and education | SG 1942 p. 804 | CSV slug 'science_art_edu' omits religion |
| `occupation` | — | `transport` | Преносъ и съобщения | Transport et communications | Transport and communications | SG 1942 p. 804 | — |
| `occupation` | — | `undeclared` | Непоказани | Non déclarés | Not stated / undeclared | SG 1942 p. 805 | — |
| `occupation` | — | `unskilled_laborers` | Общи работници | Ouvriers non qualifiés | General / unskilled laborers | SG 1942 p. 804 | — |