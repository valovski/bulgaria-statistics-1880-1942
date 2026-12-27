# Per-Table Diplomatic Codebook: `oblasti_01_vital_stats_harmonized_1909_1941.csv`

- **Primary CSV:** [`datasets/03_regions/oblasti_01_vital_stats_harmonized_1909_1941.csv`](../../03_regions/oblasti_01_vital_stats_harmonized_1909_1941.csv) (`22` rows × `19` columns)
- **Layer:** `03_regions`
- **Printed Title (BG):** 2. Женитби по области (стр. 97) / 5. Раждания по области (стр. 114) / 2. Умирания по области (стр. 125)
- **Printed Title (FR):** 2. Mariages par régions administratives (p. 97) / 5. Naissances par régions administratives (p. 114) / 2. Décès par régions administratives (p. 125)
- **Source Volume / Pages:** 1942_G34_p97_114_125
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `admin_system` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative system metadata | — | — | 0 | `oblast_1934_1940`, `oblast_1941_1942` |
| 2 | `region_code` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative region identifier | — | — | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| 3 | `region_bg` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative regions (Bulgarian name) | — | — | 0 | `Бургас`, `Враца`, `Пловдив` |
| 4 | `region_en` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative regions (English rendering) | — | — | 0 | `Burgas`, `Vratsa`, `Plovdiv` |
| 5 | `period` | string | `nominal` | `structural_key` | 1909—1912 / 1933—1936 / 1941 | 1909—1912 / 1933—1936 / 1941 | Period column spanner (1909-1912, 1933-1936, 1941) | — | — | 0 | `1909-1912`, `1933-1936`, `1941` |
| 6 | `period_midyear` | numeric | `scale` | `structural_key` | — | — | Calculated midpoint year of period | — | — | 0 | `1910.5`, `1934.5`, `1941` |
| 7 | `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Curator flag indicating inclusion of WWII-administered territories | — | — | 0 | `0` |
| 8 | `marriages_urban` | integer | `scale` | `printed_primary` | Женитби — брой (Срѣдно годишно за 1909-1912, 1933-1936; 1941) — въ градоветѣ | Mariages — nombre (Moyennes annuelles pour 1909-1912, 1933-1936; 1941) — villes | Marriages — number (annual average for 1909-1912 and 1933-1936; 1941) — in towns | — | — | 0 | `737`, `519`, `890` |
| 9 | `marriages_rural` | integer | `scale` | `printed_primary` | Женитби — брой (Срѣдно годишно за 1909-1912, 1933-1936; 1941) — въ селата | Mariages — nombre (Moyennes annuelles pour 1909-1912, 1933-1936; 1941) — villages | Marriages — number (annual average for 1909-1912 and 1933-1936; 1941) — in villages | — | — | 0 | `2284`, `3625`, `2611` |
| 10 | `marriages_total` | integer | `scale` | `printed_primary` | Женитби — брой (Срѣдно годишно за 1909-1912, 1933-1936; 1941) — общо | Mariages — nombre (Moyennes annuelles pour 1909-1912, 1933-1936; 1941) — total | Marriages — number (annual average for 1909-1912 and 1933-1936; 1941) — total | — | — | 0 | `3021`, `4144`, `3501` |
| 11 | `births_total` | integer | `scale` | `printed_primary` | Раждания — брой (Срѣдно годишно за 1909-1912, 1933-1936; 1941) | Naissances — nombre (Moyennes annuelles pour 1909-1912, 1933-1936; 1941) | Births — number (annual average for 1909-1912 and 1933-1936; 1941) | — | — | 0 | `14896`, `19248`, `23292` |
| 12 | `birth_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Раждания — Срѣдно годишно — на 1000 жители | Naissances — Moyennes annuelles — pour 1000 habitants | Births — annual average — per 1,000 inhabitants (printed for 1909-1912 and 1933-1936) | — | — | 8 | `42.4`, `43.1`, `39.4` |
| 13 | `deaths_male` | integer | `scale` | `printed_primary` | Умирания — брой (Срѣдно годишно за 1909-1912, 1933-1936; 1941) — м | Décès — nombre (Moyennes annuelles pour 1909-1912, 1933-1936; 1941) — h | Deaths — number (annual average for 1909-1912 and 1933-1936; 1941) — male | — | — | 0 | `5088`, `6018`, `5965` |
| 14 | `deaths_female` | integer | `scale` | `printed_primary` | Умирания — брой (Срѣдно годишно за 1909-1912, 1933-1936; 1941) — ж | Décès — nombre (Moyennes annuelles pour 1909-1912, 1933-1936; 1941) — f | Deaths — number (annual average for 1909-1912 and 1933-1936; 1941) — female | — | — | 0 | `4617`, `5537`, `5687` |
| 15 | `deaths_total` | integer | `scale` | `printed_primary` | Умирания — брой (Срѣдно годишно за 1909-1912, 1933-1936; 1941) — об | Décès — nombre (Moyennes annuelles pour 1909-1912, 1933-1936; 1941) — t | Deaths — number (annual average for 1909-1912 and 1933-1936; 1941) — total | — | — | 0 | `9705`, `11555`, `11652` |
| 16 | `death_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Умирания — Срѣдно годишно — на 1000 жители съответно — об | Décès — Moyennes annuelles — pour 1000 habitants respectivement — t | Deaths — annual average — per 1,000 inhabitants respectively — total (printed for 1909-1912 and 1933-1936) | — | — | 8 | `27.6`, `21.0`, `26.0` |
| 17 | `natural_increase_calc` | integer | `scale` | `curator_derived` | — (не е отпечатано на стр. 97, 114 или 125; изчислено като Раждания minus Умирания) | — (non imprimé aux pp. 97, 114 ou 125; calculé comme Naissances moins Décès) | Calculated natural increase (births_total minus deaths_total; not printed on pp. 97, 114, or 125) | **D3:** births_total - deaths_total | — | 0 | `5191`, `7693`, `11640` |
| 18 | `natural_increase_rate_calc` | numeric | `scale` | `curator_derived` | — (не е отпечатано на стр. 97, 114 или 125; изчислено като разлика между раждаемость и смъртность на 1000 жители) | — (non imprimé aux pp. 97, 114 ou 125; calculé comme différence entre taux de natalité et de mortalité pour 1000 hab.) | Calculated natural increase rate per 1,000 inhabitants (birth_rate_per_1000 minus death_rate_per_1000; not printed on pp. 97, 114, or 125) | **D3:** live_birth_rate_per1000 - death_rate_per1000 | — | 8 | `14.8`, `21.4`, `17.1` |
| 19 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `1942_G34_p97_114_125` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`natural_increase_calc` (`D3`):** births_total - deaths_total
- **`natural_increase_rate_calc` (`D3`):** live_birth_rate_per1000 - death_rate_per1000
