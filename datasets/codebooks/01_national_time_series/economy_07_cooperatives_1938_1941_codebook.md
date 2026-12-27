# Per-Table Diplomatic Codebook: `economy_07_cooperatives_1938_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/economy_07_cooperatives_1938_1941.csv`](../../01_national_time_series/tables/economy_07_cooperatives_1938_1941.csv) (`28` rows × `9` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 1. Действували сдружения и брой на членоветѣ имъ по групи и видове
- **Printed Title (FR):** 1. Sociétés coopératives en activité et nombre de leurs membres par groupes et par espèces
- **Source Volume / Pages:** 1942_G34_p628
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | 1938 / 1939 / 1940 / 1941* | 1938 / 1939 / 1940 / 1941* | Year (printed as column headers in source table) | — | — | 0 | `1938`, `1939`, `1940` |
| 2 | `group_code` | string | `nominal` | `structural_key` | — | — | Curator short identifier for cooperative group | — | — | 0 | `production`, `commerce`, `credit` |
| 3 | `group_bg` | string | `nominal` | `structural_key` | Групи и видове сдружения | Groupes et espèces de coopératives | Groups and types of cooperatives (Bulgarian) | — | — | 0 | `В областта на производството`, `В областта на търговията`, `В областта на кредита (земед...` |
| 4 | `group_en` | string | `nominal` | `structural_key` | Групи и видове сдружения | Groupes et espèces de coopératives | Groups and types of cooperatives (English) | — | — | 0 | `Production cooperatives`, `Commerce / Consumer cooperat...`, `Credit cooperatives (agricul...` |
| 5 | `cooperatives_n` | integer | `scale` | `printed_primary` | Сдружения | Coopératives | Active cooperatives (number) | — | — | 0 | `633`, `285`, `2286` |
| 6 | `members_n` | integer | `scale` | `printed_primary` | Членове (лични и колективни) | Membres (individuels et collectifs) | Members (individual and collective, number) | — | — | 0 | `172236`, `111942`, `473755` |
| 7 | `flag_preliminary` | integer | `nominal` | `structural_key` | 1941* | 1941* | Curator flag for preliminary 1941 figures marked with asterisk | — | — | 0 | `0`, `1` |
| 8 | `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | — | 0 | `1942_G34_p628` |
| 9 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator source note | — | — | 27 | `1941 insurance jump reflects...` |
