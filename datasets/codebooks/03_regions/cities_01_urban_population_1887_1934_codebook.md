# Per-Table Diplomatic Codebook: `cities_01_urban_population_1887_1934.csv`

- **Primary CSV:** [`datasets/03_regions/cities_01_urban_population_1887_1934.csv`](../../03_regions/cities_01_urban_population_1887_1934.csv) (`102` rows × `12` columns)
- **Layer:** `03_regions`
- **Printed Title (BG):** 9. Нарастване на населението на градоветѣ 1887 — 1934
- **Printed Title (FR):** Accroissement de la population des villes 1887 — 1934
- **Source Volume / Pages:** SG_1942_p27-28_pdf49-50
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `city_bg` | string | `nominal` | `structural_key` | Градове | Villes | Towns (Bulgarian name) | — | — | 0 | `Айтос`, `Асеновград`, `Ахтопол` |
| 2 | `city_fr` | string | `nominal` | `structural_key` | Градове | Villes | Towns (French name) | — | — | 0 | `Aïtos`, `Assénovgrade`, `Ahtopol` |
| 3 | `pop_1887` | integer | `scale` | `printed_primary` | Налично население — 1887 | Population présente (de fait) — 1887 | De facto (present) population — 1887 | — | — | 19 | `3539`, `12191`, `4272` |
| 4 | `pop_1900` | integer | `scale` | `printed_primary` | Налично население — 1900 | Population présente (de fait) — 1900 | De facto (present) population — 1900 | — | — | 19 | `4589`, `14054`, `5860` |
| 5 | `pop_1910` | integer | `scale` | `printed_primary` | Налично население — 1910 | Population présente (de fait) — 1910 | De facto (present) population — 1910 | — | — | 19 | `5168`, `12969`, `6616` |
| 6 | `pop_1920` | integer | `scale` | `printed_primary` | Налично население — 1920 | Population présente (de fait) — 1920 | De facto (present) population — 1920 | — | — | 5 | `7089`, `13990`, `771` |
| 7 | `pop_1926` | integer | `scale` | `printed_primary` | Налично население — 1926 | Population présente (de fait) — 1926 | De facto (present) population — 1926 | — | — | 5 | `8480`, `17287`, `874` |
| 8 | `pop_1934_or_1941` | integer | `scale` | `printed_primary` | Налично население — 1934 * | Population présente (de fait) — 1934 * | De facto (present) population — 1934* (footnote * for 1941 South Dobrudzha census) | — | — | 0 | `8680`, `17773`, `972` |
| 9 | `growth_pct_1900_1910` | numeric | `scale` | `printed_agg_rate` | Презъ периода въ % — 1900—1910 | Pendant la période en % — 1900—1910 | Change during the period in % — 1900-1910 | — | — | 19 | `12.6`, `-7.7`, `12.9` |
| 10 | `growth_pct_1920_1934` | numeric | `scale` | `printed_agg_rate` | Презъ периода въ % — 1920—1934 * | Pendant la période en % — 1920—1934 * | Change during the period in % — 1920-1934* | — | — | 5 | `22.4`, `27.0`, `26.1` |
| 11 | `source_note` | string | `nominal` | `structural_key` | — | — | Editorial/source note | — | — | 97 | `1934 column reports South Do...` |
| 12 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `SG_1942_p27-28_pdf49-50` |
