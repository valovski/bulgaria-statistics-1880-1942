# Per-Table Diplomatic Codebook: `demography_06_divorces_orthodox_1926_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/demography_06_divorces_orthodox_1926_1941.csv`](../../01_national_time_series/tables/demography_06_divorces_orthodox_1926_1941.csv) (`16` rows × `9` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** В. Бракоразводи — 1. Бракоразводи по години
- **Printed Title (FR):** Divorces — 1. Divorces par années
- **Source Volume / Pages:** SG_1942_p106_pdf128
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | 1926–1941 | 1926–1941 | Year (unpivoted from 1926–1941 columns) | — | — | 0 | `1926`, `1927`, `1928` |
| 2 | `divorces_urban` | integer | `scale` | `printed_primary` | Въ градоветѣ | Dans les villes | Divorces in towns/cities (number) | — | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 0 | `561`, `516`, `524` |
| 3 | `divorces_rural` | integer | `scale` | `printed_primary` | Въ селата | Dans les villages | Divorces in villages (number) | — | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 0 | `851`, `823`, `763` |
| 4 | `divorces_total` | integer | `scale` | `printed_agg_rate` | Общо | Ensemble | Total divorces (number) | — | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 0 | `1412`, `1339`, `1287` |
| 5 | `divorces_urban_per1000mar` | numeric | `scale` | `printed_agg_rate` | На 1000 женитби  /  Въ градоветѣ | Pour 1000 nouveaux mariages  /  Dans les villes | Divorces in towns/cities per 1,000 marriages (FR: new marriages) | — | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 0 | `70.4`, `69.5`, `65.6` |
| 6 | `divorces_rural_per1000mar` | numeric | `scale` | `printed_agg_rate` | На 1000 женитби  /  Въ селата | Pour 1000 nouveaux mariages  /  Dans les villages | Divorces in villages per 1,000 marriages (FR: new marriages) | — | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 0 | `22.8`, `23.1`, `19.7` |
| 7 | `divorces_total_per1000mar` | numeric | `scale` | `printed_agg_rate` | На 1000 женитби  /  Общо | Pour 1000 nouveaux mariages  /  Ensemble | Total divorces per 1,000 marriages (FR: new marriages) | — | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 0 | `31.1`, `27.5`, `29.1` |
| 8 | `scope_note` | string | `nominal` | `structural_key` | (Само за населението отъ източно-православно вѣроисповѣдание) | (Seulement pour la population de religion gréco-orthodoxe) | Printed religious scope restriction note | — | SG 1942 p. 106 (PDF 128): (Само за населението отъ източно-православно вѣроизповѣдание — Seulement pour la population de religion gréco-orthodoxe) | 0 | `Eastern Orthodox population ...` |
| 9 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `SG_1942_p106_pdf128` |
