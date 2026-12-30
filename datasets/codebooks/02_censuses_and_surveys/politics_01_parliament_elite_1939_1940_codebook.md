# Per-Table Codebook: `politics_01_parliament_elite_1939_1940.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/politics_01_parliament_elite_1939_1940.csv`](../../02_censuses_and_surveys/politics_01_parliament_elite_1939_1940.csv) (`364` rows × `7` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 6. Законодателни избори 1939/40 — лица, кандидати и избрани за народни представители по възрасть и образование — по области
- **Printed Title (FR):** Elections législatives 1939/40 — candidats pour députés et députés élus d'après l'âge et l'instruction, par régions administratives
- **Source Volume / Pages:** SG_1942_p779_pdf801
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Archival Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) and Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `election_year` | string | `nominal` | `structural_key` | 1939/40 | 1939/40 | Legislative elections 1939/40 | — | — | 0 | `1939/40` |
| 2 | `dimension` | string | `nominal` | `structural_key` | Възрасть / Образование (и Занятие отъ Таблица 7 на стр. 779-780) | Age / Instruction (et Profession du Tableau 7, pp. 779-780) | Age / Instruction (and Occupation from Table 7 continuing past p. 779) | — | — | 0 | `age`, `education`, `occupation` |
| 3 | `category` | string | `nominal` | `structural_key` | Възрасть / Образование | Age / Instruction | Stub category under Age or Instruction | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `30-34`, `35-39`, `40-44` |
| 4 | `status` | string | `nominal` | `structural_key` | Кандидати / Избрани | Candidats / Elus | Candidates / Elected | — | — | 0 | `candidate`, `elected` |
| 5 | `region` | string | `nominal` | `structural_key` | Бургасъ / Вратца / Пловдивъ / Плѣвенъ / София / Ст.-Загора / Шуменъ / Всичко / XXIV О. Н. С. | Bourgas / Vratza / Plovdiv / Pléven / Sofia / St.-Zagora / Choumen / Total / XXIV A. N. Ordinaire | Administrative region column header | — | — | 0 | `Bourgas`, `Vratsa`, `Plovdiv` |
| 6 | `count` | integer | `scale` | `printed_primary` | Лица, кандидати и избрани за народни представители | Candidats pour députés et députés élus | Number of candidates / elected deputies | — | — | 0 | `7`, `5`, `6` |
| 7 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `SG_1942_p779_pdf801` |


## Category Value Dictionary (Verbatim Archival BG / FR -> EN)

Every English-only category slug in this table maps 1:1 to its visually verified printed archival label in [`category_value_dictionary.csv`](../../category_value_dictionary.csv):

| Column | Dimension | CSV Value | Verbatim Printed BG | Verbatim Printed FR | Literal EN Translation | Source Page | Archival Note |
|---|---|---|---|---|---|---|---|
| `category` | `age` | `30-34` | 30—34 | 30—34 | 30–34 | SG 1942 p. 779 | — |
| `category` | `age` | `35-39` | 35—39 | 35—39 | 35–39 | SG 1942 p. 779 | — |
| `category` | `age` | `40-44` | 40—44 | 40—44 | 40–44 | SG 1942 p. 779 | — |
| `category` | `age` | `45-49` | 45—49 | 45—49 | 45–49 | SG 1942 p. 779 | — |
| `category` | `age` | `50-54` | 50—54 | 50—54 | 50–54 | SG 1942 p. 779 | — |
| `category` | `age` | `55-59` | 55—59 | 55—59 | 55–59 | SG 1942 p. 779 | — |
| `category` | `age` | `60-64` | 60—64 | 60—64 | 60–64 | SG 1942 p. 779 | — |
| `category` | `age` | `65-69` | 65—69 | 65—69 | 65–69 | SG 1942 p. 779 | — |
| `category` | `age` | `70+` | 70 и повече | 70 et plus | 70 and over | SG 1942 p. 779 | — |
| `category` | `education` | `primary_completed` | Първоначално — з | Primaire — a | Primary — completed | SG 1942 p. 779 | — |
| `category` | `education` | `progymnasium_completed` | Прогимназиално — з | Progymnasiale — a | Progymnasium (lower secondary) — completed | SG 1942 p. 779 | — |
| `category` | `education` | `progymnasium_incomplete` | Прогимназиално — н | Progymnasiale — i | Progymnasium (lower secondary) — incomplete | SG 1942 p. 779 | — |
| `category` | `education` | `secondary_completed` | Срѣдно — з | Secondaire — a | Secondary — completed | SG 1942 p. 779 | — |
| `category` | `education` | `secondary_incomplete` | Срѣдно — н | Secondaire — i | Secondary — incomplete | SG 1942 p. 779 | — |
| `category` | `education` | `semi_higher_completed` | Полувисше — з | Instruction supérieure incomplète — a | Semi-higher (BG) / incomplete higher education (FR) — completed | SG 1942 p. 779 | BG prints 'Полувисше — з' ('semi-higher completed') whereas FR prints 'Instruction supérieure incomplète — a' ('incomplete higher education — completed') |
| `category` | `education` | `university_completed` | Висше — з | Instruction supérieure complète — a | Higher education (BG) / complete higher education (FR) — completed | SG 1942 p. 779 | — |
| `category` | `education` | `university_incomplete` | Висше — н | Instruction supérieure complète — i | Higher education (BG) / complete higher education (FR) — incomplete | SG 1942 p. 779 | — |
| `category` | `occupation` | `agriculture` | Земедѣлие, животновъдство | Agriculture, élevage | Agriculture, livestock breeding | SG 1942 p. 779 | — |
| `category` | `occupation` | `commerce_credit` | Търговия, кредитъ, застраховки | Commerce, crédit, assurances | Commerce, credit, insurance | SG 1942 p. 779 | — |
| `category` | `occupation` | `domestic_services` | Домашни и лични услуги | Services domestiques et personnels | Domestic and personal services | SG 1942 p. 779 | — |
| `category` | `occupation` | `health_medicine` | Здравеопазване, лѣчение | Hygiène, soins médicaux | Healthcare, medical treatment | SG 1942 p. 779 | — |
| `category` | `occupation` | `manufacturing` | Преработка на материали | Transformation de matériaux | Processing of materials | SG 1942 p. 779 | — |
| `category` | `occupation` | `mining` | Мини | Mines | Mines | SG 1942 p. 779 | — |
| `category` | `occupation` | `pensioners_rentiers` | Пенсионери и рентиери | Retraités et rentiers | Pensioners and rentiers | SG 1942 p. 779 | — |
| `category` | `occupation` | `science_public_law` | Научна и обществена дейность и адвокати | Activité scientifique et publique et avocats | Scientific and public activity and lawyers | SG 1942 p. 779 | — |
| `category` | `occupation` | `transport` | Преносъ, съобщения | Transport, communications | Transport, communications | SG 1942 p. 779 | — |