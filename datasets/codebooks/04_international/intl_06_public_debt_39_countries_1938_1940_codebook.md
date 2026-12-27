# Per-Table Diplomatic Codebook: `intl_06_public_debt_39_countries_1938_1940.csv`

- **Primary CSV:** [`datasets/04_international/intl_06_public_debt_39_countries_1938_1940.csv`](../../04_international/intl_06_public_debt_39_countries_1938_1940.csv) (`39` rows × `15` columns)
- **Layer:** `04_international`
- **Printed Title (BG):** 32. Вѫтрешни и външни дългове (въ милиони на съответната монетна единица)
- **Printed Title (FR):** 32. Dettes intérieures et extérieures (en millions de l'unité monétaire correspondante)
- **Source Volume / Pages:** SG_1941_p871_pdf891
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `region` | string | `nominal` | `structural_key` | — | — | Geographic macro-region name in English | — | — | 0 | `Europe`, `Americas`, `Asia` |
| 2 | `country_code_iso3` | string | `nominal` | `structural_key` | — | — | ISO 3166-1 alpha-3 or sub-national country code | — | — | 0 | `BEL`, `BGR`, `GBR` |
| 3 | `country_bg` | string | `nominal` | `structural_key` | Държави | Pays | Country name in Bulgarian | — | — | 0 | `Белгия`, `България`, `Великобритания` |
| 4 | `country_en` | string | `nominal` | `structural_key` | — | — | Country or territory name in English | — | — | 0 | `Belgium`, `Bulgaria`, `United Kingdom` |
| 5 | `currency_millions` | string | `nominal` | `structural_key` | Монетна единица | Unité monétaire | Monetary unit (values in millions) | — | "(въ милиони на съответната монетна единица — en millions de l'unité monétaire correspondante)" (SG 1941 p.871) | 0 | `Franc`, `Lev`, `GBP` |
| 6 | `reference_date` | string | `nominal` | `structural_key` | Положение на | Situation au | Reference date (situation as of) | — | — | 0 | `1939-12-31`, `1940-03-31`, `1940-06-30` |
| 7 | `internal_consolidated_mln` | integer | `scale` | `printed_primary` | Вѫтрешни дългове -> консолидирани | Dettes intérieures -> consolidées | Internal debt, consolidated, in millions of monetary unit | — | — | 1 | `35888`, `5943`, `6410` |
| 8 | `internal_floating_mln` | integer | `scale` | `printed_primary` | Вѫтрешни дългове -> лѣтящи | Dettes intérieures -> flottantes | Internal debt, floating, in millions of monetary unit | — | — | 3 | `4430`, `4230`, `1489` |
| 9 | `internal_total_mln` | integer | `scale` | `printed_primary` | Вѫтрешни дългове -> всичко | Dettes intérieures -> total | Internal debt, total, in millions of monetary unit | — | — | 2 | `40318`, `10173`, `7899` |
| 10 | `external_total_mln` | integer | `scale` | `printed_primary` | Външни дългове | Dettes extérieures | External debt, total, in millions of monetary unit | — | — | 3 | `19000`, `12691`, `1032` |
| 11 | `debt_total_mln` | integer | `scale` | `printed_primary` | Общо | Dette total | Total public debt, in millions of monetary unit | — | — | 5 | `59318`, `22864`, `8931` |
| 12 | `fiscal_year` | string | `nominal` | `structural_key` | Финансова година | Année financière | Financial (fiscal) year | — | — | 2 | `1940`, `1940/41`, `1939/40` |
| 13 | `data_tier` | string | `nominal` | `structural_key` | — | — | Source provenance and compilation tier label | — | — | 0 | `secondary_compiled (League o...` |
| 14 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | — | 0 | `SG_1941_p871_pdf891` |
| 15 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | — | 37 | `Corrected per official SG 19...`, `Original prints '31.IV.1940'...` |
