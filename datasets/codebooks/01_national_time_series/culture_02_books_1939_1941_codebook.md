# Per-Table Diplomatic Codebook: `culture_02_books_1939_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/culture_02_books_1939_1941.csv`](../../01_national_time_series/tables/culture_02_books_1939_1941.csv) (`48` rows × `30` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 5. Издадени книги по съдържание и езикъ
- **Printed Title (FR):** Livres édités, par matière et par langue
- **Source Volume / Pages:** 1942_G34_p768
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | — | 0 | `1939`, `1940`, `1941` |
| 2 | `subject_code` | string | `nominal` | `structural_key` | — | — | Standardized subject identifier | — | — | 0 | `general_biblio`, `philosophy_morals`, `religion_theology` |
| 3 | `is_subcategory` | integer | `nominal` | `structural_key` | Отъ тѣхъ | Dont | Indicator for indented sub-category ('Of which') | — | — | 0 | `0`, `1` |
| 4 | `subject_bg` | string | `nominal` | `structural_key` | Съдържание | Matière | Printed Bulgarian subject label | — | — | 0 | `Общи съчинения. Книжнина`, `Философия. Морал`, `Религия. Теология` |
| 5 | `subject_en` | string | `nominal` | `structural_key` | — | — | English translation of printed subject label | — | — | 0 | `General works. Bibliology`, `Philosophy. Morals`, `Religion. Theology` |
| 6 | `bg_original` | integer | `scale` | `printed_primary` | На български езикъ  /  оригинални | En langue bulgare  /  originaux | Books in Bulgarian language: original works | — | — | 0 | `536`, `541`, `359` |
| 7 | `bg_trans_en` | integer | `scale` | `structural_key` | На български езикъ  /  преведени отъ  /  английски | En langue bulgare  /  livres traduits  /  de l'anglais | Books in Bulgarian language: translated from English | — | — | 0 | `0`, `2`, `7` |
| 8 | `bg_trans_gr` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  гръцки | En langue bulgare  /  livres traduits  /  du grec | Books in Bulgarian language: translated from Greek | — | — | 0 | `0`, `1`, `3` |
| 9 | `bg_trans_it` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  италиански | En langue bulgare  /  livres traduits  /  de l'italien | Books in Bulgarian language: translated from Italian | — | — | 0 | `0`, `1`, `3` |
| 10 | `bg_trans_la` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  латински | En langue bulgare  /  livres traduits  /  du latin | Books in Bulgarian language: translated from Latin | — | — | 0 | `0`, `1`, `9` |
| 11 | `bg_trans_de` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  нѣмски | En langue bulgare  /  livres traduits  /  de l'allemand | Books in Bulgarian language: translated from German | — | — | 0 | `0`, `1`, `3` |
| 12 | `bg_trans_ru` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  руски | En langue bulgare  /  livres traduits  /  du russe | Books in Bulgarian language: translated from Russian | — | — | 0 | `1`, `0`, `2` |
| 13 | `bg_trans_sr` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  сръбски | En langue bulgare  /  livres traduits  /  du serbe | Books in Bulgarian language: translated from Serbian | — | — | 0 | `0`, `5`, `4` |
| 14 | `bg_trans_fr` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  френски | En langue bulgare  /  livres traduits  /  du français | Books in Bulgarian language: translated from French | — | — | 0 | `0`, `4`, `1` |
| 15 | `bg_trans_other` | integer | `scale` | `printed_primary` | На български езикъ  /  преведени отъ  /  други | En langue bulgare  /  livres traduits  /  autres | Books in Bulgarian language: translated from other languages | — | — | 0 | `0`, `1`, `2` |
| 16 | `bg_trans_total` | integer | `scale` | `printed_agg_rate` | На български езикъ  /  преведени отъ  /  всичко | En langue bulgare  /  livres traduits  /  total | Books in Bulgarian language: total translated | — | — | 0 | `1`, `0`, `10` |
| 17 | `bg_total` | integer | `scale` | `printed_agg_rate` | На български езикъ  /  общо | En langue bulgare  /  en général | Books in Bulgarian language: total (original and translated) | — | — | 0 | `537`, `541`, `360` |
| 18 | `fl_en` | integer | `scale` | `structural_key` | На чужди езици  /  английски | En langues étrangères  /  anglais | Books in foreign languages: English | — | — | 0 | `0`, `1`, `2` |
| 19 | `fl_am` | integer | `scale` | `printed_primary` | На чужди езици  /  арменски | En langues étrangères  /  arménien | Books in foreign languages: Armenian | — | — | 0 | `0`, `1`, `3` |
| 20 | `fl_it` | integer | `scale` | `printed_primary` | На чужди езици  /  италиански | En langues étrangères  /  italien | Books in foreign languages: Italian | — | — | 0 | `0`, `2`, `1` |
| 21 | `fl_de` | integer | `scale` | `printed_primary` | На чужди езици  /  нѣмски | En langues étrangères  /  allemand | Books in foreign languages: German | — | — | 0 | `3`, `5`, `8` |
| 22 | `fl_ru` | integer | `scale` | `printed_primary` | На чужди езици  /  руски | En langues étrangères  /  russe | Books in foreign languages: Russian | — | — | 0 | `0`, `1`, `5` |
| 23 | `fl_fr` | integer | `scale` | `printed_primary` | На чужди езици  /  френски | En langues étrangères  /  français | Books in foreign languages: French | — | — | 0 | `20`, `7`, `10` |
| 24 | `fl_tr` | integer | `scale` | `printed_primary` | На чужди езици  /  турски | En langues étrangères  /  turc | Books in foreign languages: Turkish | — | — | 0 | `0`, `2`, `1` |
| 25 | `fl_other` | integer | `scale` | `printed_primary` | На чужди езици  /  други | En langues étrangères  /  autres | Books in foreign languages: other | — | — | 0 | `0`, `6`, `1` |
| 26 | `fl_total` | integer | `scale` | `printed_agg_rate` | На чужди езици  /  всичко | En langues étrangères  /  total | Books in foreign languages: total | — | — | 0 | `23`, `15`, `22` |
| 27 | `bilingual` | integer | `scale` | `printed_primary` | 2 езика | 2 langues | Books in 2 languages | — | — | 0 | `0`, `8`, `20` |
| 28 | `grand_total` | integer | `scale` | `printed_agg_rate` | Общъ сборъ | Total général | Grand total of published books | — | — | 0 | `560`, `556`, `382` |
| 29 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `1942_G34_p768` |
| 30 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source | — | — | 48 | — |
