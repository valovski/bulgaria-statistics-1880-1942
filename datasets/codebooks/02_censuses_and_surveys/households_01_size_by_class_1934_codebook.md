# Per-Table Diplomatic Codebook: `households_01_size_by_class_1934.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/households_01_size_by_class_1934.csv`](../../02_censuses_and_surveys/households_01_size_by_class_1934.csv) (`451` rows × `8` columns)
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
| 4 | `hh_size` | string | `nominal` | `structural_key` | Домакинства съ членове: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 и повече | Ménages ayant des membres: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 et plus | Number of members in household (1 to 11 and more) | — | — | 0 | `1`, `2`, `3` |
| 5 | `hh_size_code` | integer | `nominal` | `structural_key` | Домакинства съ членове: 1..11 и повече | Ménages ayant des membres: 1..11 et plus | Household member count bracket code | — | — | 0 | `1`, `2`, `3` |
| 6 | `count` | integer | `scale` | `printed_primary` | брой (клетки въ 'Домакинства съ членове') | nombre (cellules sous 'Ménages ayant des membres') | Number of ordinary households (count) | — | — | 0 | `8510`, `42860`, `86920` |
| 7 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on print typos | — | — | 450 | `Original 1942 print typo: pr...` |
| 8 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | — | 0 | `SG_1942_p33_pdf55` |
