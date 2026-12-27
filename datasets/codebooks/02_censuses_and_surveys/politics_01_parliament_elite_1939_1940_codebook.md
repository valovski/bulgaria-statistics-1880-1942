# Per-Table Diplomatic Codebook: `politics_01_parliament_elite_1939_1940.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/politics_01_parliament_elite_1939_1940.csv`](../../02_censuses_and_surveys/politics_01_parliament_elite_1939_1940.csv) (`364` rows × `7` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 6. Законодателни избори 1939/40 — лица, кандидати и избрани за народни представители по възрасть и образование — по области
- **Printed Title (FR):** Elections législatives 1939/40 — candidats pour députés et députés élus d'après l'âge et l'instruction, par régions administratives
- **Source Volume / Pages:** SG_1942_p779_pdf801
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `election_year` | string | `nominal` | `structural_key` | 1939/40 | 1939/40 | Legislative elections 1939/40 | — | — | 0 | `1939/40` |
| 2 | `dimension` | string | `nominal` | `structural_key` | Възрасть / Образование (и Занятие отъ Таблица 7 на стр. 779-780) | Age / Instruction (et Profession du Tableau 7, pp. 779-780) | Age / Instruction (and Occupation from Table 7 continuing past p. 779) | — | — | 0 | `age`, `education`, `occupation` |
| 3 | `category` | string | `nominal` | `structural_key` | Възрасть / Образование | Age / Instruction | Stub category under Age or Instruction | — | — | 0 | `30-34`, `35-39`, `40-44` |
| 4 | `status` | string | `nominal` | `structural_key` | Кандидати / Избрани | Candidats / Elus | Candidates / Elected | — | — | 0 | `candidate`, `elected` |
| 5 | `region` | string | `nominal` | `structural_key` | Бургасъ / Вратца / Пловдивъ / Плѣвенъ / София / Ст.-Загора / Шуменъ / Всичко / XXIV О. Н. С. | Bourgas / Vratza / Plovdiv / Pléven / Sofia / St.-Zagora / Choumen / Total / XXIV A. N. Ordinaire | Administrative region column header | — | — | 0 | `Bourgas`, `Vratsa`, `Plovdiv` |
| 6 | `count` | integer | `scale` | `printed_primary` | Лица, кандидати и избрани за народни представители | Candidats pour députés et députés élus | Number of candidates / elected deputies | — | — | 0 | `7`, `5`, `6` |
| 7 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `SG_1942_p779_pdf801` |
