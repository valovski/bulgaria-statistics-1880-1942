# Per-Table Diplomatic Codebook: `intl_02_life_expectancy_29_countries_1870_1937.csv`

- **Primary CSV:** [`datasets/04_international/intl_02_life_expectancy_29_countries_1870_1937.csv`](../../04_international/intl_02_life_expectancy_29_countries_1870_1937.csv) (`66` rows × `12` columns)
- **Layer:** `04_international`
- **Printed Title (BG):** 9. Срѣдна продължителность на живота
- **Printed Title (FR):** 9. Vie moyenne
- **Source Volume / Pages:** 1941_G33_p835
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `country_code_iso3` | string | `nominal` | `structural_key` | — | — | ISO 3166-1 alpha-3 or sub-national country code | — | — | 0 | `GBR_EW`, `GBR_SCT`, `IRL` |
| 2 | `country_bg` | string | `nominal` | `structural_key` | Държави | Pays | Country or territory name in Bulgarian | — | — | 0 | `Англия и Уелс`, `Шотландия`, `Независима Ирландия` |
| 3 | `country_en` | string | `nominal` | `structural_key` | — | — | Country or territory name in English | — | — | 0 | `England and Wales`, `Scotland`, `Ireland` |
| 4 | `era_slot` | string | `nominal` | `structural_key` | — | — | Historical period slot identifier | — | — | 0 | `late_19c`, `early_20c`, `interwar` |
| 5 | `period` | string | `nominal` | `structural_key` | Периоди | Périodes | Observation period | — | — | 0 | `1871-1880`, `1901-1910`, `1933-1935` |
| 6 | `period_midyear` | numeric | `scale` | `structural_key` | — | — | Midpoint year of observation period | — | — | 0 | `1875.5`, `1905.5`, `1934` |
| 7 | `life_exp_male` | numeric | `scale` | `printed_agg_rate` | Срѣдна продължителность -> мѫже | Durée moyenne -> hommes | Average duration of life (life expectancy), males | — | — | 0 | `41.35`, `48.53`, `59.65` |
| 8 | `life_exp_female` | numeric | `scale` | `printed_agg_rate` | Срѣдна продължителность -> жени | Durée moyenne -> femmes | Average duration of life (life expectancy), females | — | — | 1 | `44.62`, `52.38`, `63.63` |
| 9 | `life_exp_both_approx` | numeric | `scale` | `curator_derived` | — | — | Approximate arithmetic mean of male and female life expectancy | **D4:** (life_exp_male + life_exp_female) / 2 (unweighted arithmetic mean of printed sex-specific life expectancies) | — | 0 | `42.98`, `50.45`, `61.64` |
| 10 | `data_tier` | string | `nominal` | `structural_key` | — | — | Source provenance and compilation tier label | — | — | 0 | `secondary_compiled (League o...` |
| 11 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | — | 0 | `1941_G33_p835` |
| 12 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | — | 56 | `ORIGINAL_1941_PRINT_QUIRK: 1...`, `ORIGINAL_1941_PRINT_QUIRK: 3...`, `Fn.1: 42.28 refers to both s...` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`life_exp_both_approx` (`D4`):** (life_exp_male + life_exp_female) / 2 (unweighted arithmetic mean of printed sex-specific life expectancies)
