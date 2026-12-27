# Per-Table Diplomatic Codebook: `intl_05_foreign_trade_43_countries_1934_1940.csv`

- **Primary CSV:** [`datasets/04_international/intl_05_foreign_trade_43_countries_1934_1940.csv`](../../04_international/intl_05_foreign_trade_43_countries_1934_1940.csv) (`43` rows × `22` columns)
- **Layer:** `04_international`
- **Printed Title (BG):** 27. Външна търговия
- **Printed Title (FR):** 27. Commerce extérieur
- **Source Volume / Pages:** SG_1941_p861_pdf881
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `region` | string | `nominal` | `structural_key` | — | — | Geographic macro-region name in English | — | — | 0 | `Europe`, `Americas`, `Asia` |
| 2 | `country_code_iso3` | string | `nominal` | `structural_key` | — | — | ISO 3166-1 alpha-3 or sub-national country code | — | — | 0 | `BEL`, `BGR`, `GBR` |
| 3 | `country_bg` | string | `nominal` | `structural_key` | Държави | Pays | Country or territory name in Bulgarian | — | — | 0 | `Белгия и Люксембург`, `България`, `Великобритания и Северна Ирл...` |
| 4 | `country_en` | string | `nominal` | `structural_key` | — | — | Country or territory name in English | — | — | 0 | `Belgium and Luxembourg`, `Bulgaria`, `United Kingdom` |
| 5 | `currency_millions` | string | `nominal` | `structural_key` | Видъ на монетата | Espèce de la monnaie | Currency unit (values expressed in millions) | — | — | 0 | `Francs`, `Leva`, `GBP` |
| 6 | `imports_1934` | integer | `scale` | `printed_primary` | Вносъ -> 1934 -> въ милиони | Importations -> 1934 -> en millions | Imports in 1934, in millions of currency units | — | — | 0 | `13703`, `2247`, `680` |
| 7 | `imports_1935` | integer | `scale` | `printed_primary` | Вносъ -> 1935 -> въ милиони | Importations -> 1935 -> en millions | Imports in 1935, in millions of currency units | — | — | 0 | `17112`, `3009`, `701` |
| 8 | `imports_1936` | integer | `scale` | `printed_primary` | Вносъ -> 1936 -> въ милиони | Importations -> 1936 -> en millions | Imports in 1936, in millions of currency units | — | — | 1 | `21299`, `3181`, `787` |
| 9 | `imports_1937` | integer | `scale` | `printed_primary` | Вносъ -> 1937 -> въ милиони | Importations -> 1937 -> en millions | Imports in 1937, in millions of currency units | — | — | 1 | `27487`, `4986`, `953` |
| 10 | `imports_1938` | integer | `scale` | `printed_primary` | Вносъ -> 1938 -> въ милиони | Importations -> 1938 -> en millions | Imports in 1938, in millions of currency units | — | — | 2 | `22694`, `4934`, `859` |
| 11 | `imports_1939` | integer | `scale` | `printed_primary` | Вносъ -> 1939 -> въ милиони | Importations -> 1939 -> en millions | Imports in 1939, in millions of currency units | — | — | 10 | `19428`, `5197`, `840` |
| 12 | `imports_1940` | integer | `scale` | `printed_primary` | Вносъ -> 1940 -> въ милиони | Importations -> 1940 -> en millions | Imports in 1940, in millions of currency units | — | — | 15 | `7028`, `1074`, `47` |
| 13 | `exports_1934` | integer | `scale` | `printed_primary` | Износъ -> 1934 -> въ милиони | Exportations -> 1934 -> en millions | Exports in 1934, in millions of currency units | — | — | 0 | `13540`, `2535`, `396` |
| 14 | `exports_1935` | integer | `scale` | `printed_primary` | Износъ -> 1935 -> въ милиони | Exportations -> 1935 -> en millions | Exports in 1935, in millions of currency units | — | — | 0 | `15786`, `3253`, `426` |
| 15 | `exports_1936` | integer | `scale` | `printed_primary` | Износъ -> 1936 -> въ милиони | Exportations -> 1936 -> en millions | Exports in 1936, in millions of currency units | — | — | 1 | `19525`, `3910`, `441` |
| 16 | `exports_1937` | integer | `scale` | `printed_primary` | Износъ -> 1937 -> въ милиони | Exportations -> 1937 -> en millions | Exports in 1937, in millions of currency units | — | — | 1 | `25206`, `5019`, `521` |
| 17 | `exports_1938` | integer | `scale` | `printed_primary` | Износъ -> 1938 -> въ милиони | Exportations -> 1938 -> en millions | Exports in 1938, in millions of currency units | — | — | 2 | `21493`, `5578`, `471` |
| 18 | `exports_1939` | integer | `scale` | `printed_primary` | Износъ -> 1939 -> въ милиони | Exportations -> 1939 -> en millions | Exports in 1939, in millions of currency units | — | — | 12 | `21576`, `6065`, `439` |
| 19 | `exports_1940` | integer | `scale` | `printed_primary` | Износъ -> 1940 -> въ милиони | Exportations -> 1940 -> en millions | Exports in 1940, in millions of currency units | — | — | 16 | `7019`, `413`, `33` |
| 20 | `data_tier` | string | `nominal` | `structural_key` | — | — | Source provenance and compilation tier label | — | — | 0 | `secondary_compiled (League o...` |
| 21 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | — | 0 | `SG_1941_p861_pdf881` |
| 22 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | — | 38 | `Original 1941 print quirk: c...`, `Original 1941 print quirk: S...` |
