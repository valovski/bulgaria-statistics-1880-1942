# Per-Table Codebook: `demography_02_suicides_cause_marital_1941.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/demography_02_suicides_cause_marital_1941.csv`](../../02_censuses_and_surveys/demography_02_suicides_cause_marital_1941.csv) (`208` rows × `7` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 5. Самоубийства и опити за самоубийство презъ 1941 година по вѣроятни причини, мѣстожителство и семейно положение
- **Printed Title (FR):** 5. Suicides et tentatives de suicide en 1941 d'après les causes probables et le lieu de résidence, par état civil
- **Source Volume / Pages:** SG_1942_p821_pdf843
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Archival Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) and Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | 1941 (отъ заглавието) | 1941 (du titre) | Year (1941) | — | — | 0 | `1941` |
| 2 | `outcome` | string | `nominal` | `structural_key` | Самоубийства / Опити | Suicides / Tentatives | Outcome: suicides vs. attempts | — | — | 0 | `suicide`, `attempt` |
| 3 | `sex` | string | `nominal` | `structural_key` | Мѫже / Жени | Hommes / Femmes | Sex: men vs. women | — | — | 0 | `male`, `female` |
| 4 | `cause` | string | `nominal` | `structural_key` | Вѣроятни причини на самоубийствата | Causes probables des suicides | Probable cause of suicide or attempt (stub category) | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `mental_disorder`, `physical_illness`, `love_jealousy` |
| 5 | `marital_status` | string | `nominal` | `structural_key` | неженени (неомѫжени) / женени (омѫжени) / овдовѣли / разведени | célibataires / mariés (mariées) / veufs (veuves) / divorcés (divorcées) | Marital status (unpivoted column header) | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `single`, `married`, `widowed` |
| 6 | `count` | integer | `scale` | `printed_primary` | брой (клетки по семейно положение) | nombre (cellules par état civil) | Number of suicides or attempts (count) | — | — | 0 | `25`, `56`, `14` |
| 7 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | — | 0 | `SG_1942_p821_pdf843` |


## Category Value Dictionary (Verbatim Archival BG / FR -> EN)

Every English-only category slug in this table maps 1:1 to its visually verified printed archival label in [`category_value_dictionary.csv`](../../category_value_dictionary.csv):

| Column | Dimension | CSV Value | Verbatim Printed BG | Verbatim Printed FR | Literal EN Translation | Source Page | Archival Note |
|---|---|---|---|---|---|---|---|
| `cause` | — | `drunkenness` | Пиянство | Ivrognerie | Drunkenness | SG 1942 p. 821 | — |
| `cause` | — | `family_discord` | Семейни неприятности и раздори | Désagréments et discordes de famille | Family troubles and discords | SG 1942 p. 821 | — |
| `cause` | — | `financial_ruin` | Разорение | Perte de fortune | Ruin (loss of fortune) | SG 1942 p. 821 | — |
| `cause` | — | `grief_offense` | Скръбь и обида | Chagrin et outrage | Grief and offense | SG 1942 p. 821 | — |
| `cause` | — | `love_jealousy` | Любовь и ревность | Amour et jalousie | Love and jealousy | SG 1942 p. 821 | — |
| `cause` | — | `mental_disorder` | Душевни и нервни разстройства | Troubles mentaux et nerveux | Mental and nervous disorders | SG 1942 p. 821 | — |
| `cause` | — | `other` | Други | Autres causes | Other causes | SG 1942 p. 821 | — |
| `cause` | — | `physical_illness` | Физически болести и страдания | Maladies et souffrances physiques | Physical illnesses and sufferings | SG 1942 p. 821 | — |
| `cause` | — | `poverty_misery` | Мизерия | Misère | Misery (destitution) | SG 1942 p. 821 | — |
| `cause` | — | `remorse_shame_fear` | Разкаяние, срамъ и страхъ отъ наказание | Repentir, honte et peur de punition | Remorse, shame and fear of punishment | SG 1942 p. 821 | CSV slug 'remorse_shame_fear' omits 'of punishment' ('отъ наказание'). |
| `cause` | — | `undeclared` | Непоказани причини | Causes non déclarées | Undeclared causes | SG 1942 p. 821 | — |
| `cause` | — | `unemployment` | Безработица | Chômage | Unemployment | SG 1942 p. 821 | — |
| `cause` | — | `weariness_of_life` | Умора и отвращение отъ живота | Fatigue et dégoût de la vie | Fatigue and disgust with life | SG 1942 p. 821 | — |
| `marital_status` | — | `divorced` | разведени | divorcés / divorcées | divorced | SG 1942 p. 821 | — |
| `marital_status` | — | `married` | женени / омѫжени | mariés / mariées | married (men) / married (women) | SG 1942 p. 821 | — |
| `marital_status` | — | `single` | неженени / неомѫжени | célibataires | unmarried (men) / unmarried (women) | SG 1942 p. 821 | — |
| `marital_status` | — | `widowed` | овдовѣли | veufs / veuves | widowed | SG 1942 p. 821 | — |