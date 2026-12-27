# Per-Table Diplomatic Codebook: `culture_01_periodicals_press_1938_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/culture_01_periodicals_press_1938_1941.csv`](../../01_national_time_series/tables/culture_01_periodicals_press_1938_1941.csv) (`164` rows × `10` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 3. Периодични издания по съдържание и цена (и таблици 2 и 4)
- **Printed Title (FR):** Publications périodiques par matière et prix (avec tableaux 2 et 4)
- **Source Volume / Pages:** 1942_G34_p766-767
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | 1938; 1939; 1940; 1941 | 1938; 1939; 1940; 1941 | Year (unpivoted from 1938–1941 column groups) | — | — | 0 | `1938`, `1939`, `1940` |
| 2 | `dimension` | string | `nominal` | `structural_key` | — | — | Classification dimension grouping sub-tables (language, periodicity, subject, price) | — | — | 0 | `language`, `periodicity`, `subject` |
| 3 | `category_code` | string | `nominal` | `structural_key` | — | — | Standardized row category identifier | — | — | 0 | `bulgarian`, `foreign`, `daily` |
| 4 | `category_bg` | string | `nominal` | `structural_key` | Съдържание; Цена (По съдържание; По цена) | Matières; Prix (Par matière; Par prix) | Printed Bulgarian row category label (subject, price, language, or periodicity) | — | — | 0 | `На български език`, `На чужди езици`, `Всекидневно или 6 пъти седми...` |
| 5 | `category_en` | string | `nominal` | `structural_key` | — | — | English translation of printed row category | — | — | 0 | `In Bulgarian`, `In foreign languages`, `Daily or 6 times/week` |
| 6 | `newspapers` | integer | `scale` | `printed_primary` | Вестници | Journaux | Number of newspapers | — | — | 0 | `515`, `496`, `511` |
| 7 | `magazines` | integer | `scale` | `printed_primary` | Списания | Revues | Number of magazines / reviews | — | — | 0 | `357`, `376`, `387` |
| 8 | `total` | integer | `scale` | `printed_agg_rate` | Всичко | Total | Total number of periodical publications | — | — | 0 | `872`, `898`, `811` |
| 9 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `1942_G34_p766-767` |
| 10 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source print quirks | — | — | 154 | `ORIGINAL_1942_PRINT_QUIRK: T...` |
