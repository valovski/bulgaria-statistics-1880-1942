# Per-Table Diplomatic Codebook: `census_01_literacy_1910_1934.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/census_01_literacy_1910_1934.csv`](../../02_censuses_and_surveys/census_01_literacy_1910_1934.csv) (`60` rows × `7` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 15. Население по грамотность
- **Printed Title (FR):** 15. Population par degré d'instruction
- **Source Volume / Pages:** 1942_G34_p35
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `census_year` | integer | `scale` | `structural_key` | 1910 / 1920 / 1926 / 1934 | 1910 / 1920 / 1926 / 1934 | Census year (column super-header) | — | — | 0 | `1910`, `1920`, `1926` |
| 2 | `age_scope` | string | `nominal` | `structural_key` | Цѣлото население / Безъ децата 0—7 години | Population totale / Non compris les enfants de 0—7 ans | Age scope: total population vs. excluding children aged 0–7 years | — | — | 0 | `all_ages`, `age_8plus` |
| 3 | `residence` | string | `nominal` | `structural_key` | Въ градоветѣ / Въ селата | Dans les villes / Dans les villages | Residence section: in towns (urban) vs. in villages (rural) | — | — | 0 | `urban`, `rural` |
| 4 | `literacy_status` | string | `nominal` | `structural_key` | Грамотность: Грамотни / Неграмотни / Непоказани | Degré d'instruction: Lettrés / Illettrés / Non déclarés | Degree of instruction: literate, illiterate, or not declared | — | — | 0 | `literate`, `illiterate`, `unspecified` |
| 5 | `sex` | string | `nominal` | `structural_key` | м / ж | h / f | Sex: male (h) vs. female (f) | — | — | 0 | `male`, `female` |
| 6 | `count` | integer | `scale` | `printed_primary` | Абсолютенъ брой | Nombre absolu | Absolute number of persons | — | — | 0 | `274933`, `177652`, `151813` |
| 7 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference | — | — | 0 | `1942_G34_p35` |
