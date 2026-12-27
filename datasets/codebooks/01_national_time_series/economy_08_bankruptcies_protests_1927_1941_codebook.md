# Per-Table Diplomatic Codebook: `economy_08_bankruptcies_protests_1927_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/economy_08_bankruptcies_protests_1927_1941.csv`](../../01_national_time_series/tables/economy_08_bankruptcies_protests_1927_1941.csv) (`15` rows × `7` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 1. Протестирани полици (p.792); 3. Несъстоятелности по изходъ и сждилища (p.793)
- **Printed Title (FR):** 1. Traites protestées (p.792); 3. Faillites par tribunaux, d'après l'issue des fillites (p.793)
- **Source Volume / Pages:** 1942_G34_p792-793
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | — | 0 | `1927`, `1928`, `1929` |
| 2 | `protested_bills_n` | integer | `scale` | `printed_primary` | Всичко -> Брой | Total -> Nombre | Protested bills — annual total (number) | — | — | 0 | `188845`, `199599`, `247528` |
| 3 | `protested_bills_1000_lv` | integer | `scale` | `printed_primary` | Всичко -> Хиляди лева | Total -> Milliers de leva | Protested bills — annual total (thousand leva) | — | — | 0 | `1585034`, `1431896`, `2123416` |
| 4 | `bankruptcies_declared` | integer | `scale` | `printed_primary` | Обявени | Déclarées | Bankruptcies declared (number) | — | — | 7 | `22`, `16`, `20` |
| 5 | `bankruptcies_concluded` | integer | `scale` | `printed_primary` | Сключени -> всичко | Conclues -> total | Bankruptcies concluded — total (number) | — | — | 7 | `46`, `33`, `56` |
| 6 | `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | — | 0 | `1942_G34_p792-793` |
| 7 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator source note | — | — | 14 | `Protested bills 1941 cover o...` |
