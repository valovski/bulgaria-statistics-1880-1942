# Per-Table Codebook: `households_02_children_by_class_1934.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/households_02_children_by_class_1934.csv`](../../02_censuses_and_surveys/households_02_children_by_class_1934.csv) (`287` rows × `7` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 13. Обикновени домакинства споредъ занятието на главата на домакинството и брой на членоветѣ; сѫщо по брой на децата
- **Printed Title (FR):** 13. Ménages ordinaires d'après la profession du chef de ménage et le nombre de leurs membres; idem d'après le nombre des enfants
- **Source Volume / Pages:** SG_1942_p33_pdf55
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Archival Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) and Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | 1934 (преброяване) | 1934 (recensement) | Census year (1934) | — | — | 0 | `1934` |
| 2 | `sector` | string | `nominal` | `structural_key` | Области на стопанска дейность | Domaines d'activité économique | Domain of economic activity of household head | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `agriculture`, `mining`, `manufacturing` |
| 3 | `occupational_status` | string | `nominal` | `structural_key` | Положение въ занятието | Situation dans la profession | Status/position in occupation of household head | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `independent`, `helper`, `employee` |
| 4 | `children_up_to_14` | string | `nominal` | `structural_key` | Съ деца до 14 години: 0, 1, 2, 3, 4, 5, 6 и повече | Avec enfants jusqu'à 14 ans: 0, 1, 2, 3, 4, 5, 6 et plus | Number of children up to 14 years (0 to 6 and more) | — | — | 0 | `0`, `1`, `2` |
| 5 | `children_code` | integer | `nominal` | `structural_key` | Съ деца до 14 години: 0..6 и повече | Avec enfants jusqu'à 14 ans: 0..6 et plus | Children count bracket code | — | — | 0 | `0`, `1`, `2` |
| 6 | `count` | integer | `scale` | `printed_primary` | брой (клетки въ 'Съ деца до 14 години') | nombre (cellules sous 'Avec enfants jusqu'à 14 ans') | Number of ordinary households (count) | — | — | 0 | `125062`, `170852`, `196256` |
| 7 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | — | 0 | `SG_1942_p33_pdf55` |


## Category Value Dictionary (Verbatim Archival BG / FR -> EN)

Every English-only category slug in this table maps 1:1 to its visually verified printed archival label in [`category_value_dictionary.csv`](../../category_value_dictionary.csv):

| Column | Dimension | CSV Value | Verbatim Printed BG | Verbatim Printed FR | Literal EN Translation | Source Page | Archival Note |
|---|---|---|---|---|---|---|---|
| `occupational_status` | — | `employee` | служащи (сл) | employés (e) | employees / salaried staff | SG 1942 p. 33 | — |
| `occupational_status` | — | `helper` | помощници (п) | aides (a) | helpers / assistants | SG 1942 p. 33 | — |
| `occupational_status` | — | `inactive` | неактивни (н) | personnes inactives (in) | inactive persons | SG 1942 p. 33 | — |
| `occupational_status` | — | `independent` | самостоятелни (с) | indépendants (i) | self-employed / independent | SG 1942 p. 33 | — |
| `occupational_status` | — | `unknown` | непоказано (?) | non indiqué (?) | not stated / undeclared | SG 1942 p. 33 | — |
| `occupational_status` | — | `worker` | работници (р) | ouvriers (o) | workers / manual laborers | SG 1942 p. 33 | — |
| `sector` | — | `agriculture` | Земедѣлие, лесовъдство, ловъ, риболовъ | Agriculture, syviculture, pêche, chasse | Agriculture, forestry, hunting, fishing | SG 1942 p. 33 | — |
| `sector` | — | `commerce` | Търговия, кредитъ, застраховки | Commerce, crédit, assurances | Commerce, credit, insurance | SG 1942 p. 33 | — |
| `sector` | — | `manufacturing` | Преработка на материали | Transformation de matériaux | Processing of materials | SG 1942 p. 33 | — |
| `sector` | — | `mining` | Мини, кариери, солници | Mines, carrières, salines | Mines, quarries, saltworks | SG 1942 p. 33 | — |
| `sector` | — | `public_admin` | Обществено устройство | Organisation publique | Public organization / administration | SG 1942 p. 33 | — |
| `sector` | — | `science_edu_rel` | Наука, образование, религия | Science, instruction, religion | Science, education, religion | SG 1942 p. 33 | — |
| `sector` | — | `services_health` | Домашни и лични услуги; изкуство, развлѣчения, спортъ; здравеопазване, лѣчение | Services domestiques et personnels; art, divertissement, sport, hygiène et soins médicaux | Domestic and personal services; art, entertainment, sport; healthcare, medical treatment | SG 1942 p. 33 | CSV slug 'services_health' omits art, entertainment, and sport which are included in the printed category |
| `sector` | — | `transport` | Преносъ, съобщения | Transport, communications | Transport, communications | SG 1942 p. 33 | — |
| `sector` | — | `unspecified_rentier` | Неточно опредѣлени; лица безъ занятие, издържани отъ имущества, учреждения, дружества и фондации | Professions inexactement déterminées; personnes sans profession, entretenues par des biens, établissements, sociétés et fondations | Imprecisely defined; persons without occupation supported by property, institutions, societies, and foundations | SG 1942 p. 33 | CSV slug 'unspecified_rentier' simplifies a broader category that also includes persons supported by institutions, societies, and foundations |