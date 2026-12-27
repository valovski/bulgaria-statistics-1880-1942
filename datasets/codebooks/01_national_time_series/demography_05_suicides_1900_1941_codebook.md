# Per-Table Diplomatic Codebook: `demography_05_suicides_1900_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/demography_05_suicides_1900_1941.csv`](../../01_national_time_series/tables/demography_05_suicides_1900_1941.csv) (`36` rows × `16` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 1. Самоубийства и опити за самоубийство по години
- **Printed Title (FR):** Suicides et tentatives de suicide par années
- **Source Volume / Pages:** SG_1942_p817_pdf839
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | — | 0 | `1900`, `1901`, `1902` |
| 2 | `suicides_male` | integer | `scale` | `printed_primary` | Самоубийства  /  м | Suicides  /  h | Suicides: male | — | — | 3 | `94`, `101`, `126` |
| 3 | `suicides_female` | integer | `scale` | `printed_primary` | Самоубийства  /  ж | Suicides  /  f | Suicides: female | — | — | 3 | `31`, `35`, `36` |
| 4 | `suicides_total` | integer | `scale` | `printed_agg_rate` | Самоубийства  /  общо | Suicides  /  total | Suicides: total | — | — | 0 | `125`, `136`, `162` |
| 5 | `attempts_male` | integer | `scale` | `printed_primary` | Опити за самоубийство  /  м | Tentatives de suicide  /  h | Suicide attempts: male | — | — | 3 | `9`, `6`, `16` |
| 6 | `attempts_female` | integer | `scale` | `printed_primary` | Опити за самоубийство  /  ж | Tentatives de suicide  /  f | Suicide attempts: female | — | — | 3 | `2`, `0`, `6` |
| 7 | `attempts_total` | integer | `scale` | `printed_agg_rate` | Опити за самоубийство  /  общо | Tentatives de suicide  /  total | Suicide attempts: total | — | — | 0 | `11`, `6`, `18` |
| 8 | `suic_and_att_male` | integer | `scale` | `printed_agg_rate` | Общо  /  м | Total  /  h | Total suicides and attempts: male | — | — | 3 | `103`, `107`, `142` |
| 9 | `suic_and_att_female` | integer | `scale` | `printed_agg_rate` | Общо  /  ж | Total  /  f | Total suicides and attempts: female | — | — | 3 | `33`, `35`, `38` |
| 10 | `suic_and_att_total` | integer | `scale` | `printed_agg_rate` | Общо  /  общо | Total  /  total | Total suicides and attempts: total | — | — | 0 | `136`, `142`, `180` |
| 11 | `suic_att_rate_male_per1M` | integer | `scale` | `printed_agg_rate` | Самоубийства и опити за самоубийство на 1000000 жители  /  м | Suicides et tentatives de suicide pour 1000000 habitants  /  h | Suicides and suicide attempts per 1,000,000 inhabitants: male | — | — | 3 | `54`, `56`, `73` |
| 12 | `suic_att_rate_female_per1M` | integer | `scale` | `printed_agg_rate` | Самоубийства и опити за самоубийство на 1000000 жители  /  ж | Suicides et tentatives de suicide pour 1000000 habitants  /  f | Suicides and suicide attempts per 1,000,000 inhabitants: female | — | — | 3 | `18`, `19`, `20` |
| 13 | `suic_att_rate_total_per1M` | integer | `scale` | `printed_agg_rate` | Самоубийства и опити за самоубийство на 1000000 жители  /  общо | Suicides et tentatives de suicide pour 1000000 habitants  /  total | Suicides and suicide attempts per 1,000,000 inhabitants: total | — | — | 1 | `37`, `38`, `47` |
| 14 | `flag_attempts_reporting_shift_1926` | integer | `nominal` | `structural_key` | — | — | Flag for 1926 shift in suicide attempts reporting | — | — | 0 | `0`, `1` |
| 15 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on source | — | — | 30 | `First digit of suic_att_rate...`, `suic_att_rate_total_per1M bl...`, `Sex breakdown unavailable (m...` |
| 16 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `SG_1942_p817_pdf839` |
