# Per-Table Diplomatic Codebook: `households_02_children_by_class_1934.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/households_02_children_by_class_1934.csv`](../../02_censuses_and_surveys/households_02_children_by_class_1934.csv) (`287` rows × `7` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 13. Обикновени домакинства споредъ занятието на главата на домакинството и брой на членоветѣ; сѫщо по брой на децата
- **Printed Title (FR):** 13. Ménages ordinaires d'après la profession du chef de ménage et le nombre de leurs membres; idem d'après le nombre des enfants
- **Source Volume / Pages:** SG_1942_p33_pdf55
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | 1934 (преброяване) | 1934 (recensement) | Census year (1934) | — | — | 0 | `1934` |
| 2 | `sector` | string | `nominal` | `structural_key` | Области на стопанска дейность | Domaines d'activité économique | Domain of economic activity of household head | — | — | 0 | `agriculture`, `mining`, `manufacturing` |
| 3 | `occupational_status` | string | `nominal` | `structural_key` | Положение въ занятието | Situation dans la profession | Status/position in occupation of household head | — | — | 0 | `independent`, `helper`, `employee` |
| 4 | `children_up_to_14` | string | `nominal` | `structural_key` | Съ деца до 14 години: 0, 1, 2, 3, 4, 5, 6 и повече | Avec enfants jusqu'à 14 ans: 0, 1, 2, 3, 4, 5, 6 et plus | Number of children up to 14 years (0 to 6 and more) | — | — | 0 | `0`, `1`, `2` |
| 5 | `children_code` | integer | `nominal` | `structural_key` | Съ деца до 14 години: 0..6 и повече | Avec enfants jusqu'à 14 ans: 0..6 et plus | Children count bracket code | — | — | 0 | `0`, `1`, `2` |
| 6 | `count` | integer | `scale` | `printed_primary` | брой (клетки въ 'Съ деца до 14 години') | nombre (cellules sous 'Avec enfants jusqu'à 14 ans') | Number of ordinary households (count) | — | — | 0 | `125062`, `170852`, `196256` |
| 7 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | — | 0 | `SG_1942_p33_pdf55` |
