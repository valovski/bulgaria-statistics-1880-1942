# Per-Table Diplomatic Codebook: `okruzi_01_population_density_1920_1926.csv`

- **Primary CSV:** [`datasets/03_regions/okruzi_01_population_density_1920_1926.csv`](../../03_regions/okruzi_01_population_density_1920_1926.csv) (`16` rows × `13` columns)
- **Layer:** `03_regions`
- **Printed Title (BG):** 9. Територия и население на околиитѣ и окрѫзитѣ споредъ преброяването на 31 декемврий 1926 година
- **Printed Title (FR):** 9. Superficie territoriale et population des arrondissements et départements d'après le recensement du 31 décembre 1926
- **Source Volume / Pages:** 1931_G23_p22-23
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `admin_system` | string | `nominal` | `structural_key` | — | — | Administrative system classification identifier | — | — | 0 | `okrug_1909_1933` |
| 2 | `region_code` | string | `nominal` | `structural_key` | — | — | Standardized region identifier code | — | — | 0 | `OKR_BURGAS`, `OKR_VARNA`, `OKR_VIDIN` |
| 3 | `region_bg` | string | `nominal` | `structural_key` | — | — | Region name in Bulgarian | — | — | 0 | `Бургас`, `Варна`, `Видин` |
| 4 | `region_en` | string | `nominal` | `structural_key` | — | — | Region name in English | — | — | 0 | `Burgas`, `Varna`, `Vidin` |
| 5 | `area_km2` | numeric | `scale` | `printed_primary` | Повърхнина въ квадратни километри | Superficie en kilomètres carrés | Surface area in square kilometres | — | — | 0 | `13618.3`, `3809.7`, `4236.4` |
| 6 | `pop_1926_male` | integer | `scale` | `printed_primary` | Налично население -> споредъ преброяването на 31.XII.1926 -> мѫже | Population présente (de fait) -> d'après le recens. du 31. XII. 1926 -> hommes | Present (de facto) population, 31.XII.1926 census, males | — | — | 0 | `245667`, `116291`, `138049` |
| 7 | `pop_1926_female` | integer | `scale` | `printed_primary` | Налично население -> споредъ преброяването на 31.XII.1926 -> жени | Population présente (de fait) -> d'après le recens. du 31. XII. 1926 -> femmes | Present (de facto) population, 31.XII.1926 census, females | — | — | 0 | `239092`, `113830`, `138855` |
| 8 | `pop_1926_total` | integer | `scale` | `printed_primary` | Налично население -> споредъ преброяването на 31.XII.1926 -> всичко | Population présente (de fait) -> d'après le recens. du 31. XII. 1926 -> total | Present (de facto) population, 31.XII.1926 census, total | — | — | 0 | `484759`, `230121`, `276904` |
| 9 | `pop_1920_total` | integer | `scale` | `printed_primary` | Налично население -> споредъ преброяването на 1920 год. | Population présente (de fait) -> d'après le recens. 1920 | Present (de facto) population, 1920 census, total | — | — | 0 | `432755`, `203137`, `249282` |
| 10 | `density_1926_per_km2` | numeric | `scale` | `printed_agg_rate` | Гѫстота на населението на квадр. километъръ -> 1926 | Densité de la population par kilomètre carré -> 1926 | Population density per square kilometre, 1926 | — | — | 0 | `35.6`, `60.4`, `65.4` |
| 11 | `density_1920_per_km2` | numeric | `scale` | `printed_agg_rate` | Гѫстота на населението на квадр. километъръ -> 1920 | Densité de la population par kilomètre carré -> 1920 | Population density per square kilometre, 1920 | — | — | 0 | `31.8`, `53.3`, `58.8` |
| 12 | `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Binary indicator for inclusion of WWII-annexed territories | — | — | 0 | `0` |
| 13 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | — | 0 | `1931_G23_p22-23` |
