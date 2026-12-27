# Per-Table Diplomatic Codebook: `okruzi_02_vital_stats_1909_1928.csv`

- **Primary CSV:** [`datasets/03_regions/okruzi_02_vital_stats_1909_1928.csv`](../../03_regions/okruzi_02_vital_stats_1909_1928.csv) (`43` rows × `20` columns)
- **Layer:** `03_regions`
- **Printed Title (BG):** 3. Женитби по окрѫзи и периоди (p.60); 2. Раждания по окрѫзи и периоди (p.73); 2. Умирания по окрѫзи и периоди (p.91)
- **Printed Title (FR):** 3. Mariages par départements et par périodes (p.60); 2. Naissances par départements et par périodes (p.73); 2. Décès par départements et par périodes (p.91)
- **Source Volume / Pages:** 1931_G23_p60_73_91
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `admin_system` | string | `nominal` | `structural_key` | — | — | Administrative system classification identifier | — | — | 0 | `okrug_1909_1933` |
| 2 | `region_code` | string | `nominal` | `structural_key` | — | — | Standardized region identifier code | — | — | 0 | `OKR_BURGAS`, `OKR_VARNA`, `OKR_VIDIN` |
| 3 | `region_bg` | string | `nominal` | `structural_key` | — | — | Region name in Bulgarian | — | — | 0 | `Бургас`, `Варна`, `Видин` |
| 4 | `region_en` | string | `nominal` | `structural_key` | — | — | Region name in English | — | — | 0 | `Burgas`, `Varna`, `Vidin` |
| 5 | `period` | string | `nominal` | `structural_key` | Периоди*) | Périodes*) | Multi-year periods | — | "1) Територията на отдѣлнитѣ окрѫзи е споредъ преброяванията, извършени въ срѣдата на означенитѣ периоди. — 1) Le territoire des différents départements est d'après les recensements effectués au milieu des périodes indiquées." (SG 1931 p.60) | 0 | `1909-1912`, `1919-1922`, `1925-1928` |
| 6 | `period_midyear` | numeric | `scale` | `structural_key` | — | — | Midpoint year of multi-year period | — | — | 0 | `1910.5`, `1920.5`, `1926.5` |
| 7 | `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Binary indicator for inclusion of WWII-annexed territories | — | — | 0 | `0` |
| 8 | `marriages_urban_avg` | integer | `scale` | `printed_agg_rate` | Срѣденъ годишенъ брой -> въ градоветѣ (p.60) | Nombre moyen annuel -> dans les villes (p.60) | Marriages, annual average number in cities | — | — | 0 | `737`, `1561`, `1206` |
| 9 | `marriages_rural_avg` | integer | `scale` | `printed_agg_rate` | Срѣденъ годишенъ брой -> въ селата (p.60) | Nombre moyen annuel -> dans les villages (p.60) | Marriages, annual average number in villages | — | — | 0 | `2284`, `4424`, `3924` |
| 10 | `marriages_total_avg` | integer | `scale` | `printed_agg_rate` | Срѣденъ годишенъ брой -> всичко (p.60) | Nombre moyen annuel -> total (p.60) | Marriages, annual average number, total | — | — | 0 | `3021`, `5985`, `5130` |
| 11 | `births_total_avg` | integer | `scale` | `printed_agg_rate` | Срѣденъ годишенъ брой на роденитѣ деца (p.73) | Nombre moyen annuel des enfants nés (p.73) | Annual average number of children born | — | — | 0 | `14896`, `18383`, `19690` |
| 12 | `birth_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | Раждания на 1,000 -> отъ цѣлото население (p.73) | Naissances pour 1,000 -> de la population totale (p.73) | Births per 1,000 of the total population | — | — | 0 | `42.4`, `42.9`, `40.6` |
| 13 | `deaths_male_avg` | integer | `scale` | `printed_agg_rate` | Срѣденъ годиш. брой на умрѣлитѣ презъ периодитъ -> мѫже (p.91) | Nombre moyen annuel des décédés pend. les périodes -> hommes (p.91) | Annual average number of deceased during the periods, males | — | — | 0 | `5088`, `5668`, `5127` |
| 14 | `deaths_female_avg` | integer | `scale` | `printed_agg_rate` | Срѣденъ годиш. брой на умрѣлитѣ презъ периодитъ -> жени (p.91) | Nombre moyen annuel des décédés pend. les périodes -> femmes (p.91) | Annual average number of deceased during the periods, females | — | — | 0 | `4617`, `5431`, `4704` |
| 15 | `deaths_total_avg` | integer | `scale` | `printed_agg_rate` | Срѣденъ годиш. брой на умрѣлитѣ презъ периодитъ -> изобщо (p.91) | Nombre moyen annuel des décédés pend. les périodes -> en génér. (p.91) | Annual average number of deceased during the periods, total | — | — | 0 | `9705`, `11099`, `9831` |
| 16 | `death_rate_per_1000` | numeric | `scale` | `printed_agg_rate` | На 1,000 жители -> изобщо (p.91) | Pour 1,000 habitants -> en génér. (p.91) | Deaths per 1,000 inhabitants, total | — | — | 0 | `27.6`, `25.9`, `20.3` |
| 17 | `natural_increase_avg` | integer | `scale` | `curator_derived` | — | — | Annual average natural increase (births_total_avg minus deaths_total_avg) | **D1:** births_total_avg - deaths_total_avg | — | 0 | `5191`, `7284`, `9859` |
| 18 | `natural_increase_rate_calc` | numeric | `scale` | `curator_derived` | — | — | Natural increase rate per 1,000 (birth_rate_per_1000 minus death_rate_per_1000) | **D3:** live_birth_rate_per1000 - death_rate_per1000 | — | 0 | `14.8`, `17.0`, `20.3` |
| 19 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | — | 0 | `1931_G23_p60_73_91` |
| 20 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | — | 42 | `ORIGINAL_1931_PRINT_QUIRK: S...` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`natural_increase_avg` (`D1`):** births_total_avg - deaths_total_avg
- **`natural_increase_rate_calc` (`D3`):** live_birth_rate_per1000 - death_rate_per1000
