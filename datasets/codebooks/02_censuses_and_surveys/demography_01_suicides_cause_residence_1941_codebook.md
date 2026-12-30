# Per-Table Codebook: `demography_01_suicides_cause_residence_1941.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/demography_01_suicides_cause_residence_1941.csv`](../../02_censuses_and_surveys/demography_01_suicides_cause_residence_1941.csv) (`156` rows × `7` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 3. Самоубийства и опити за самоубийство презъ 1941 година по вѣроятни причини
- **Printed Title (FR):** 3. Suicides et tentatives de suicide en 1941 d'après les causes probables
- **Source Volume / Pages:** SG_1942_p819_pdf841
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Archival Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) and Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | 1941 (отъ заглавието) | 1941 (du titre) | Year (1941) | — | — | 0 | `1941` |
| 2 | `residence` | string | `nominal` | `structural_key` | Мѣстожителство на самоубилитѣ се: София / Другитѣ градове / Селата | Lieu de résidence des suicidés: Sofia / Autres villes / Villages | Place of residence of suicides: Sofia, other cities, or villages | — | — | 0 | `sofia`, `other_cities`, `villages` |
| 3 | `outcome` | string | `nominal` | `structural_key` | самоубийства / опити | suicides / tentatives | Outcome: suicides vs. attempts | — | — | 0 | `suicide`, `attempt` |
| 4 | `sex` | string | `nominal` | `structural_key` | м / ж | h / f | Sex: male (h) vs. female (f) | — | — | 0 | `male`, `female` |
| 5 | `cause` | string | `nominal` | `structural_key` | Душевно и нервно разстройство / Физически болести и страдания / Любовь и ревность / Семейни неразбории и раздори / Разкаяние, срамъ и страхъ отъ наказание / Умора и отвращение отъ живота / Скърбь и обида / Мизерия / Разорение / Безработица / Пиянство / Други / Непоказани | Troubles mentaux et nerveux / Maladies et souffrances physiques / Amour et jalousie / Désagréments et discordes de famille / Repentir, honte et peur de punition / Fatigue et dégoût de la vie / Chagrin et outrage (atteinte à l'amour propre) / Misère / Perte de fortune / Chômage / Ivrognerie / Autres / Non déclarées | Probable cause of suicide or attempt (unpivoted column header) | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `mental_disorder`, `physical_illness`, `love_jealousy` |
| 6 | `count` | integer | `scale` | `printed_primary` | брой (клетки по причини и полъ) | nombre (cellules par causes et sexe) | Number of suicides or attempts (count) | — | — | 0 | `9`, `1`, `2` |
| 7 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | — | 0 | `SG_1942_p819_pdf841` |


## Category Value Dictionary (Verbatim Archival BG / FR -> EN)

Every English-only category slug in this table maps 1:1 to its visually verified printed archival label in [`category_value_dictionary.csv`](../../category_value_dictionary.csv):

| Column | Dimension | CSV Value | Verbatim Printed BG | Verbatim Printed FR | Literal EN Translation | Source Page | Archival Note |
|---|---|---|---|---|---|---|---|
| `cause` | — | `drunkenness` | Пиянство | Ivrognerie | Drunkenness | SG 1942 p. 819 | — |
| `cause` | — | `family_discord` | Семейни раздори | Désagréments et discordes de femille | Family discords | SG 1942 p. 819 | — |
| `cause` | — | `financial_ruin` | Разорение | Perte de fortune | Ruin (loss of fortune) | SG 1942 p. 819 | — |
| `cause` | — | `grief_offense` | Скръбь и обида | Chagrin et outrage (atteinte à l'amour propre) | Grief and offense (affront to self-respect) | SG 1942 p. 819 | — |
| `cause` | — | `love_jealousy` | Любовь и ревность | Amour et jalousie | Love and jealousy | SG 1942 p. 819 | — |
| `cause` | — | `mental_disorder` | Душевно и нервно разстройство | Troubles mentaux et nerveux | Mental and nervous disorder | SG 1942 p. 819 | — |
| `cause` | — | `other` | Други | Autres | Other | SG 1942 p. 819 | — |
| `cause` | — | `physical_illness` | Физически болести и страдания | Maladies et souffrances physiques | Physical illnesses and sufferings | SG 1942 p. 819 | — |
| `cause` | — | `poverty_misery` | Мизерия | Misère | Misery (destitution) | SG 1942 p. 819 | — |
| `cause` | — | `remorse_shame_fear` | Разкаяние, срамъ и страхъ отъ наказание | Repentir, honte et peur de punition | Remorse, shame and fear of punishment | SG 1942 p. 819 | CSV slug 'remorse_shame_fear' omits 'of punishment' ('отъ наказание'). |
| `cause` | — | `undeclared` | Непоказани | Non déclarées | Undeclared | SG 1942 p. 819 | — |
| `cause` | — | `unemployment` | Безработица | Chômage | Unemployment | SG 1942 p. 819 | — |
| `cause` | — | `weariness_of_life` | Умора и отвращение отъ живота | Fatigue et dégoût de la vie | Fatigue and disgust with life | SG 1942 p. 819 | — |