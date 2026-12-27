# Per-Table Diplomatic Codebook: `labor_03_civil_servants_pension_census_1937.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/labor_03_civil_servants_pension_census_1937.csv`](../../02_censuses_and_surveys/labor_03_civil_servants_pension_census_1937.csv) (`18` rows × `13` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 2. Участвуващи лица въ фонда по образование и размѣръ на заплатата
- **Printed Title (FR):** Personnes participant au fonds par instruction, d'après le montant du traitement
- **Source Volume / Pages:** SG_1942_p79_pdf101
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `sex` | string | `nominal` | `structural_key` | Мѫже (и Жени) | Hommes (et Femmes) | Men / Women (section header) | — | — | 0 | `male`, `female` |
| 2 | `monthly_salary_bracket_lv` | string | `nominal` | `structural_key` | Месечна заплата (лева) | Traitement mensuel (leva) | Monthly salary (leva, bracket stub) | — | — | 0 | `up_to_1000`, `1001_1500`, `1501_2000` |
| 3 | `edu_primary_incomplete` | integer | `scale` | `printed_primary` | Образование — основно — незавършено | Instruction — primaire — Inachevée | Education — primary — incomplete | — | — | 0 | `7451`, `18202`, `11059` |
| 4 | `edu_primary_complete` | integer | `scale` | `printed_primary` | Образование — основно — завършено | Instruction — primaire — achevée | Education — primary — complete | — | — | 0 | `1058`, `6190`, `5878` |
| 5 | `edu_secondary_incomplete` | integer | `scale` | `printed_primary` | Образование — срѣдно — незавършено | Instruction — secondaire — Inachevée | Education — secondary — incomplete | — | — | 0 | `287`, `1917`, `4883` |
| 6 | `edu_secondary_complete` | integer | `scale` | `printed_primary` | Образование — срѣдно — завършено | Instruction — secondaire — achevée | Education — secondary — complete | — | — | 0 | `240`, `558`, `5060` |
| 7 | `edu_higher_incomplete` | integer | `scale` | `printed_primary` | Образование — висше — незавършено | Instruction — supérieure — Inachevée | Education — higher — incomplete | — | — | 0 | `15`, `42`, `234` |
| 8 | `edu_higher_complete` | integer | `scale` | `printed_primary` | Образование — висше — завършено | Instruction — supérieure — achevée | Education — higher — complete | — | — | 0 | `19`, `114`, `359` |
| 9 | `edu_illiterate` | integer | `scale` | `printed_primary` | неграмотни | illettrés | Illiterate | — | — | 0 | `116`, `282`, `82` |
| 10 | `edu_self_taught` | integer | `scale` | `printed_primary` | самоуци | autodidactes | Self-taught | — | — | 0 | `38`, `64`, `37` |
| 11 | `total_fund_participants` | integer | `scale` | `printed_primary` | Всичко (Участвуващи лица въ фонда) | Total (Personnes participant au fonds) | Total (persons participating in the fund) | — | — | 0 | `9224`, `27369`, `27592` |
| 12 | `source_note` | string | `nominal` | `structural_key` | — | — | Editorial/source note | — | — | 16 | `1937 State Pension Fund Cens...` |
| 13 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `SG_1942_p79_pdf101` |
