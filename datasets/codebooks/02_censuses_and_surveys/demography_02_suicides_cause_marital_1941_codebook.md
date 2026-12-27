# Per-Table Diplomatic Codebook: `demography_02_suicides_cause_marital_1941.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/demography_02_suicides_cause_marital_1941.csv`](../../02_censuses_and_surveys/demography_02_suicides_cause_marital_1941.csv) (`208` rows × `7` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 5. Самоубийства и опити за самоубийство презъ 1941 година по вѣроятни причини, мѣстожителство и семейно положение
- **Printed Title (FR):** 5. Suicides et tentatives de suicide en 1941 d'après les causes probables et le lieu de résidence, par état civil
- **Source Volume / Pages:** SG_1942_p821_pdf843
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | 1941 (отъ заглавието) | 1941 (du titre) | Year (1941) | — | — | 0 | `1941` |
| 2 | `outcome` | string | `nominal` | `structural_key` | Самоубийства / Опити | Suicides / Tentatives | Outcome: suicides vs. attempts | — | — | 0 | `suicide`, `attempt` |
| 3 | `sex` | string | `nominal` | `structural_key` | Мѫже / Жени | Hommes / Femmes | Sex: men vs. women | — | — | 0 | `male`, `female` |
| 4 | `cause` | string | `nominal` | `structural_key` | Вѣроятни причини на самоубийствата | Causes probables des suicides | Probable cause of suicide or attempt (stub category) | — | — | 0 | `mental_disorder`, `physical_illness`, `love_jealousy` |
| 5 | `marital_status` | string | `nominal` | `structural_key` | неженени (неомѫжени) / женени (омѫжени) / овдовѣли / разведени | célibataires / mariés (mariées) / veufs (veuves) / divorcés (divorcées) | Marital status (unpivoted column header) | — | — | 0 | `single`, `married`, `widowed` |
| 6 | `count` | integer | `scale` | `printed_primary` | брой (клетки по семейно положение) | nombre (cellules par état civil) | Number of suicides or attempts (count) | — | — | 0 | `25`, `56`, `14` |
| 7 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | — | 0 | `SG_1942_p821_pdf843` |
