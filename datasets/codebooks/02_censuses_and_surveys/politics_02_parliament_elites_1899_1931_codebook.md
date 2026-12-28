# Per-Table Diplomatic Codebook: `politics_02_parliament_elites_1899_1931.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/politics_02_parliament_elites_1899_1931.csv`](../../02_censuses_and_surveys/politics_02_parliament_elites_1899_1931.csv) (`882` rows × `8` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 3. Народни представители по политически партии и групировки / 4. Народни представители по професия / 5. Народни представители по образование
- **Printed Title (FR):** 3. Députés d'après les partis et les groupements politiques / 4. Députés d'après la profession / 5. Députés d'après l'instruction
- **Source Volume / Pages:** SG_1931_p453_pdf480; SG_1931_p454_pdf481; SG_1931_p452_pdf479
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `assembly` | string | `nominal` | `structural_key` | Народни представители — отъ X–XXIII Обикн. нар. събрание | Députés — X–XXIII Assemblée nation. ordinaire | Ordinary National Assembly Roman numeral (X to XXIII) | — | — | 0 | `X`, `XI`, `XII` |
| 2 | `year` | integer | `scale` | `structural_key` | — (годинитѣ 1899, 1901, 1902 и т.н. не сѫ отпечатани въ заглавкитѣ на колонитѣ на стр. 452-454) | — (les années 1899, 1901, 1902 etc. ne sont pas imprimées dans les en-têtes des colonnes aux pp. 452-454) | Assembly election year assigned from external chronology (not printed in column headers on pp. 452-454) | — | — | 0 | `1899`, `1901`, `1902` |
| 3 | `dimension` | string | `nominal` | `structural_key` | Партии, къмъ които се числятъ народнитѣ прѣдставители / Професии / Образование | Partis auxquels sont attachés les députés / Professions / Instruction | Classification dimension (Party / Profession / Education) | — | — | 0 | `profession`, `education`, `party` |
| 4 | `category` | string | `nominal` | `structural_key` | Партии, къмъ които се числятъ народнитѣ прѣдставители / Професии / Образование | Partis auxquels sont attachés les députés / Professions / Instruction | Stub category under party, profession, or education | — | — | 0 | `farmers_landowners`, `industrialists_artisans`, `merchants_bankers` |
| 5 | `count` | integer | `scale` | `printed_primary` | а) Абсолютни числа | a) Nombres absolus | Absolute numbers of deputies | — | — | 0 | `17`, `35`, `42` |
| 6 | `assembly_total` | integer | `scale` | `printed_primary` | а) Абсолютни числа  /  Всичко (редъ въ края на таблицата) | a) Nombres absolus  /  Total (ligne au bas du tableau) | Total deputies in assembly (from bottom total row not shown in top header crops) | — | — | 0 | `169`, `167`, `189` |
| 7 | `share_pct` | numeric | `scale` | `printed_agg_rate` | б) Относителни числа | b) Nombres relatifs | Percentage share of assembly total (1 decimal; only section 'a) Absolute numbers' is visible in top crops) | — | Printed directly under b) Относителни числа in Tables 4-5 (SG 1931 pp. 453-454); derived as count / assembly_total * 100 for Table 3 (dimension="party", p. 452) which prints absolute numbers only. | 0 | `10.1`, `21.0`, `22.2` |
| 8 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `SG_1931_p453_pdf480`, `SG_1931_p454_pdf481`, `SG_1931_p452_pdf479` |
