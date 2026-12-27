# Per-Table Diplomatic Codebook: `demography_01_suicides_cause_residence_1941.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/demography_01_suicides_cause_residence_1941.csv`](../../02_censuses_and_surveys/demography_01_suicides_cause_residence_1941.csv) (`156` rows × `7` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 3. Самоубийства и опити за самоубийство презъ 1941 година по вѣроятни причини
- **Printed Title (FR):** 3. Suicides et tentatives de suicide en 1941 d'après les causes probables
- **Source Volume / Pages:** SG_1942_p819_pdf841
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | 1941 (отъ заглавието) | 1941 (du titre) | Year (1941) | — | — | 0 | `1941` |
| 2 | `residence` | string | `nominal` | `structural_key` | Мѣстожителство на самоубилитѣ се: София / Другитѣ градове / Селата | Lieu de résidence des suicidés: Sofia / Autres villes / Villages | Place of residence of suicides: Sofia, other cities, or villages | — | — | 0 | `sofia`, `other_cities`, `villages` |
| 3 | `outcome` | string | `nominal` | `structural_key` | самоубийства / опити | suicides / tentatives | Outcome: suicides vs. attempts | — | — | 0 | `suicide`, `attempt` |
| 4 | `sex` | string | `nominal` | `structural_key` | м / ж | h / f | Sex: male (h) vs. female (f) | — | — | 0 | `male`, `female` |
| 5 | `cause` | string | `nominal` | `structural_key` | Душевно и нервно разстройство / Физически болести и страдания / Любовь и ревность / Семейни неразбории и раздори / Разкаяние, срамъ и страхъ отъ наказание / Умора и отвращение отъ живота / Скърбь и обида / Мизерия / Разорение / Безработица / Пиянство / Други / Непоказани | Troubles mentaux et nerveux / Maladies et souffrances physiques / Amour et jalousie / Désagréments et discordes de famille / Repentir, honte et peur de punition / Fatigue et dégoût de la vie / Chagrin et outrage (atteinte à l'amour propre) / Misère / Perte de fortune / Chômage / Ivrognerie / Autres / Non déclarées | Probable cause of suicide or attempt (unpivoted column header) | — | — | 0 | `mental_disorder`, `physical_illness`, `love_jealousy` |
| 6 | `count` | integer | `scale` | `printed_primary` | брой (клетки по причини и полъ) | nombre (cellules par causes et sexe) | Number of suicides or attempts (count) | — | — | 0 | `9`, `1`, `2` |
| 7 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | — | 0 | `SG_1942_p819_pdf841` |
