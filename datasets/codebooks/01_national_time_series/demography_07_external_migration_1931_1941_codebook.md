# Per-Table Diplomatic Codebook: `demography_07_external_migration_1931_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/demography_07_external_migration_1931_1941.csv`](../../01_national_time_series/tables/demography_07_external_migration_1931_1941.csv) (`456` rows × `11` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** Е. Външни преселвания — 1. Емигранти и имигранти презъ 1941 година по месеци, материци и държави
- **Printed Title (FR):** Migrations extérieures — 1. Emigrants et immigrants en 1941 par mois et pays, suivant les continents
- **Source Volume / Pages:** 1942_G34_p136
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `flow_type` | string | `nominal` | `structural_key` | Емигранти; (Имигранти) | Emigrants; (Immigrants) | Migration flow section: emigrants or immigrants | — | — | 0 | `emigrants`, `immigrants` |
| 2 | `period_type` | string | `nominal` | `structural_key` | — | — | Curator indicator for period granularity (monthly_1941, annual, five_year_avg) | — | — | 0 | `monthly_1941`, `annual`, `five_year_avg` |
| 3 | `period` | string | `nominal` | `structural_key` | Месеци / Години / Срѣдно 1936–1940 | Mois / Années / Moyenne 1936–1940 | Month, year, or 1936–1940 average period | — | — | 0 | `1941-01`, `1941-02`, `1941-03` |
| 4 | `destination_origin` | string | `nominal` | `structural_key` | — | — | Standardized destination or origin country/continent code | — | — | 0 | `germany`, `greece`, `european_turkey` |
| 5 | `destination_origin_bg` | string | `nominal` | `structural_key` | Германия; Гърция; Европейска Турция; ... | Allemagne; Grèce; Turquie d'Europe; ... | Printed Bulgarian country or continent column header | — | — | 0 | `Германия`, `Гърция`, `Европейска Турция` |
| 6 | `destination_origin_en` | string | `nominal` | `structural_key` | — | — | English translation of printed country or continent header | — | — | 0 | `Germany`, `Greece`, `European Turkey` |
| 7 | `male` | integer | `scale` | `printed_primary` | м | h | Migrants: male | — | — | 0 | `304`, `0`, `121` |
| 8 | `female` | integer | `scale` | `printed_primary` | ж | f | Migrants: female | — | — | 0 | `4`, `0`, `101` |
| 9 | `total` | integer | `scale` | `printed_agg_rate` | Всичко об (брой) | Total t (nm.) | Migrants: total | — | — | 0 | `308`, `0`, `222` |
| 10 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `1942_G34_p136` |
| 11 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator note on territorial/country scope changes | — | — | 304 | `1940-1941 include Austria an...`, `1940-1941 Slovakia only; ear...`, `Up to March 1941 Yugoslavia;...` |
