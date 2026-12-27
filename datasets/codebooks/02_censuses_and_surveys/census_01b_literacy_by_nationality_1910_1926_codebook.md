# Per-Table Diplomatic Codebook: `census_01b_literacy_by_nationality_1910_1926.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/census_01b_literacy_by_nationality_1910_1926.csv`](../../02_censuses_and_surveys/census_01b_literacy_by_nationality_1910_1926.csv) (`33` rows × `24` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 20. Грамотното население по народность
- **Printed Title (FR):** 20. Population lettrée par nationalité
- **Source Volume / Pages:** 1936_G28_p30
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `census_year` | integer | `scale` | `structural_key` | Години на преброяванията | Années de recensements | Census year | — | — | 0 | `1910`, `1920`, `1926` |
| 2 | `nationality_code` | string | `nominal` | `structural_key` | Народность | Nationalité ethnique | Standardized code for ethnic nationality | — | — | 0 | `bulgarians`, `pomaks`, `turks` |
| 3 | `nationality_bg` | string | `nominal` | `structural_key` | Народность | Nationalité ethnique | Ethnic nationality in Bulgarian (verbatim from stub) | — | — | 0 | `Българи`, `Българи-мохамедани`, `Турци` |
| 4 | `nationality_en` | string | `nominal` | `structural_key` | Народность | Nationalité ethnique | Ethnic nationality rendered in English | — | — | 0 | `Bulgarians`, `Bulgarian-Muslims (Pomaks)`, `Turks` |
| 5 | `literate_urban_total` | integer | `scale` | `printed_agg_rate` | Въ градоветѣ: всичко — брой | Dans les villes: total — nombre | Literate population in towns: total (count) | — | — | 0 | `381856`, `527580`, `627917` |
| 6 | `literate_urban_male` | integer | `scale` | `printed_primary` | Въ градоветѣ: само мѫже — брой | Dans les villes: Dont hommes — nombre | Literate population in towns: of which males (count) | — | — | 0 | `231031`, `303255`, `355105` |
| 7 | `literate_urban_female` | integer | `scale` | `curator_derived` | — (не е отпечатано; изчислено като всичко минус мѫже) | — (non imprimé; calculé comme total moins hommes) | Literate population in towns: females, derived as urban total minus urban males (count) | **D1:** literate_urban_total - literate_urban_male (exact exhaustive archival margin reconstruction) | — | 0 | `150825`, `224325`, `272812` |
| 8 | `literate_rural_total` | integer | `scale` | `printed_agg_rate` | Въ селата: всичко — брой | Dans les villages: total — nombre | Literate population in villages: total (count) | — | — | 0 | `956193`, `1481794`, `1794151` |
| 9 | `literate_rural_male` | integer | `scale` | `printed_primary` | Въ селата: само мѫже — брой | Dans les villages: Dont hommes — nombre | Literate population in villages: of which males (count) | — | — | 0 | `707463`, `948603`, `1111492` |
| 10 | `literate_rural_female` | integer | `scale` | `curator_derived` | — (не е отпечатано; изчислено като всичко минус мѫже) | — (non imprimé; calculé comme total moins hommes) | Literate population in villages: females, derived as rural total minus rural males (count) | **D1:** literate_rural_total - literate_rural_male (exact exhaustive archival margin reconstruction) | — | 0 | `248730`, `533191`, `682659` |
| 11 | `literate_total` | integer | `scale` | `printed_agg_rate` | Общо: всичко — брой | En général: total — nombre | Total literate population (general): total (count) | — | — | 0 | `1338049`, `2009374`, `2422068` |
| 12 | `literate_male` | integer | `scale` | `printed_primary` | Общо: само мѫже — брой | En général: Dont hommes — nombre | Total literate population (general): of which males (count) | — | — | 0 | `938494`, `1251858`, `1466597` |
| 13 | `literate_female` | integer | `scale` | `curator_derived` | — (не е отпечатано; изчислено като всичко минус мѫже) | — (non imprimé; calculé comme total moins hommes) | Total literate population (general): females, derived as total minus males (count) | **D1:** literate_total - literate_male (exact exhaustive archival margin reconstruction) | — | 0 | `399555`, `757516`, `955471` |
| 14 | `pct_literate_urban_male` | numeric | `scale` | `printed_agg_rate` | Въ градоветѣ: мѫже — на 100 съответно | Dans les villes: hommes — pour 100 respectivement | Literate males in towns per 100 respective males (percent) | — | — | 0 | `71.2`, `76.9`, `76.5` |
| 15 | `pct_literate_urban_female` | numeric | `scale` | `printed_agg_rate` | Въ градоветѣ: жени — на 100 съответно | Dans les villes: femmes — pour 100 respectivement | Literate females in towns per 100 respective females (percent) | — | — | 0 | `50.0`, `59.9`, `60.6` |
| 16 | `pct_literate_urban_total` | numeric | `scale` | `printed_agg_rate` | Въ градоветѣ: общо — на 100 съответно | Dans les villes: en général — pour 100 respectivement | Literate population in towns in general per 100 respective population (percent) | — | — | 0 | `61.0`, `68.6`, `68.7` |
| 17 | `pct_literate_rural_male` | numeric | `scale` | `printed_agg_rate` | Въ селата: мѫже — на 100 съответно | Dans les villages: hommes — pour 100 respectivement | Literate males in villages per 100 respective males (percent) | — | — | 0 | `48.8`, `60.3`, `63.2` |
| 18 | `pct_literate_rural_female` | numeric | `scale` | `printed_agg_rate` | Въ селата: жени — на 100 съответно | Dans les villages: femmes — pour 100 respectivement | Literate females in villages per 100 respective females (percent) | — | — | 0 | `17.5`, `33.2`, `38.3` |
| 19 | `pct_literate_rural_total` | numeric | `scale` | `printed_agg_rate` | Въ селата: общо — на 100 съответно | Dans les villages: en général — pour 100 respectivement | Literate population in villages in general per 100 respective population (percent) | — | — | 0 | `33.3`, `46.6`, `50.7` |
| 20 | `pct_literate_male` | numeric | `scale` | `printed_agg_rate` | Общо: мѫже — на 100 съответно | En général: hommes — pour 100 respectivement | Literate males in general per 100 respective males (percent) | — | — | 0 | `52.9`, `63.6`, `65.9` |
| 21 | `pct_literate_female` | numeric | `scale` | `printed_agg_rate` | Общо: жени — на 100 съответно | En général: femmes — pour 100 respectivement | Literate females in general per 100 respective females (percent) | — | — | 0 | `23.2`, `38.3`, `42.8` |
| 22 | `pct_literate_total` | numeric | `scale` | `printed_agg_rate` | Общо: общо — на 100 съответно | En général: en général — pour 100 respectivement | Literate population in general per 100 respective population (percent) | — | — | 0 | `38.3`, `50.9`, `54.4` |
| 23 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference | — | — | 0 | `1936_G28_p30` |
| 24 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on denominator and taxonomy | — | — | 0 | `All-ages denominator; ethnic...` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`literate_urban_female` (`D1`):** literate_urban_total - literate_urban_male (exact exhaustive archival margin reconstruction)
- **`literate_rural_female` (`D1`):** literate_rural_total - literate_rural_male (exact exhaustive archival margin reconstruction)
- **`literate_female` (`D1`):** literate_total - literate_male (exact exhaustive archival margin reconstruction)
