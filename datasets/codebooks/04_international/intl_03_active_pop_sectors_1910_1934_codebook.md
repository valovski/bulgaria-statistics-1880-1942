# Per-Table Diplomatic Codebook: `intl_03_active_pop_sectors_1910_1934.csv`

- **Primary CSV:** [`datasets/04_international/intl_03_active_pop_sectors_1910_1934.csv`](../../04_international/intl_03_active_pop_sectors_1910_1934.csv) (`57` rows × `19` columns)
- **Layer:** `04_international`
- **Printed Title (BG):** 6. Активно население по групи занятия
- **Printed Title (FR):** 6. Population active par groupes de professions
- **Source Volume / Pages:** 1941_G33_p829
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `country_code_iso3` | string | `nominal` | `structural_key` | — | — | ISO 3166-1 alpha-3 or sub-national country code | — | — | 0 | `BEL`, `BGR`, `GBR` |
| 2 | `country_bg` | string | `nominal` | `structural_key` | Държави | Pays | Country or territory name in Bulgarian | — | — | 0 | `Белгия (без Йопен-Малмеди)`, `България`, `Великобритания` |
| 3 | `country_en` | string | `nominal` | `structural_key` | — | — | Country or territory name in English | — | — | 0 | `Belgium (excl. Eupen-Malmedy...`, `Bulgaria`, `Great Britain` |
| 4 | `census_year` | integer | `scale` | `structural_key` | Години на преброяването | Années du recensement | Census year | — | — | 0 | `1920`, `1930`, `1934` |
| 5 | `agriculture_forestry_fishing_1000` | numeric | `scale` | `printed_primary` | абсолютни числа (въ хиляди) -> Земедѣлие, горско стопанство, риболовство | chiffres absolus (en milliers) -> Agriculture, sylviculture, pêche | Active population in agriculture, forestry, and fishing, in thousands | — | — | 0 | `617.5`, `641.5`, `2740.1` |
| 6 | `industry_mining_1000` | numeric | `scale` | `printed_primary` | абсолютни числа (въ хиляди) -> Индустрия, мини | chiffres absolus (en milliers) -> Industrie, mines | Active population in industry and mining, in thousands | — | — | 0 | `1567.9`, `1833.5`, `280.4` |
| 7 | `commerce_communications_1000` | numeric | `scale` | `printed_primary` | абсолютни числа (въ хиляди) -> Търговия, съобщения | chiffres absolus (en milliers) -> Commerce, communications | Active population in commerce and communications, in thousands | — | — | 0 | `585.2`, `794.0`, `181.1` |
| 8 | `army_navy_1000` | numeric | `scale` | `printed_primary` | абсолютни числа (въ хиляди) -> Армия, флота | chiffres absolus (en milliers) -> Armée, flotte | Active population in army and navy, in thousands | — | — | 1 | `68.8`, `54.2`, `29.7` |
| 9 | `public_services_liberal_prof_1000` | numeric | `scale` | `printed_primary` | абсолютни числа (въ хиляди) -> Други обществени служби, свободни професии | chiffres absolus (en milliers) -> Autres services publics, professions libérales | Active population in other public services and liberal professions, in thousands | — | — | 0 | `222.3`, `269.1`, `95.1` |
| 10 | `domestic_1000` | numeric | `scale` | `printed_primary` | абсолютни числа (въ хиляди) -> Домашна и лична прислуга | chiffres absolus (en milliers) -> Service domestique et personnel | Active population in domestic and personal service, in thousands | — | — | 2 | `143.5`, `158.0`, `82.6` |
| 11 | `pct_agriculture_forestry_fishing` | numeric | `scale` | `printed_agg_rate` | % -> Земедѣлие, горско стопанство, риболовство | % -> Agriculture, sylviculture, pêche | Percentage of active population in agriculture, forestry, and fishing | — | — | 5 | `19.3`, `17.1`, `79.8` |
| 12 | `pct_industry_mining` | numeric | `scale` | `printed_agg_rate` | % -> Индустрия, мини | % -> Industrie, mines | Percentage of active population in industry and mining | — | — | 5 | `48.9`, `8.2`, `50.5` |
| 13 | `pct_commerce_communications` | numeric | `scale` | `printed_agg_rate` | % -> Търговия, съобщения | % -> Commerce, communications | Percentage of active population in commerce and communications | — | — | 5 | `18.3`, `21.2`, `3.4` |
| 14 | `pct_army_navy` | numeric | `scale` | `printed_agg_rate` | % -> Армия, флота | % -> Armée, flotte | Percentage of active population in army and navy | — | — | 6 | `2.1`, `1.4`, `0.9` |
| 15 | `pct_public_services_liberal_prof` | numeric | `scale` | `printed_agg_rate` | % -> Други обществени служби, свободни професии | % -> Autres services publics, professions libérales | Percentage of active population in other public services and liberal professions | — | — | 5 | `6.9`, `7.2`, `2.8` |
| 16 | `pct_domestic` | numeric | `scale` | `printed_agg_rate` | % -> Домашна и лична прислуга | % -> Service domestique et personnel | Percentage of active population in domestic and personal service | — | — | 7 | `4.5`, `4.2`, `2.4` |
| 17 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | — | 50 | `Excl. Eupen-Malmedy`, `Note 1: +87.0k (2.5%) unallo...`, `Excl. Memel` |
| 18 | `data_tier` | string | `nominal` | `structural_key` | — | — | Source provenance and compilation tier label | — | — | 0 | `secondary_compiled (League o...` |
| 19 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | — | 0 | `1941_G33_p829` |
