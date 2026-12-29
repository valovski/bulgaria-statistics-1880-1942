# Per-Table Diplomatic Codebook: `oblasti_02_health_elections_crime_1939_1941.csv`

- **Primary CSV:** [`datasets/03_regions/oblasti_02_health_elections_crime_1939_1941.csv`](../../03_regions/oblasti_02_health_elections_crime_1939_1941.csv) (`8` rows × `21` columns)
- **Layer:** `03_regions`
- **Printed Title (BG):** 5. Агломерация на населението по области (SG 1942 p.24); 7. Лѣчебни и профилактични заведения и институти презъ 1940 година (p.150); 3. Законодателни избори 1939/40 — гласували лица и избиратели въ градоветѣ и селата — по области (p.777); 3. Престѫпления и осѫдени лица презъ 1941 година по области, гдето сѫ извършени престѫпленията (p.799)
- **Printed Title (FR):** 5. Agglomération de la population par régions (p.24); 7. [Établissements médicaux 1940 — titre fr. absent] (p.150); 3. Elections législatives 1939/40 — votants et électeurs dans les villes et les villages, par régions administratives (p.777); 3. Crimes et délits et individus condamnés en 1941 d'après les régions administratives où ont été commis les crimes et délits (p.799)
- **Source Volume / Pages:** 1942_G34_p24_150_777_799
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `admin_system` | string | `nominal` | `structural_key` | — | — | Administrative system classification identifier | — | — | 0 | `oblast_1934_1941` |
| 2 | `region_code` | string | `nominal` | `structural_key` | — | — | Standardized region identifier code | — | — | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| 3 | `region_bg` | string | `nominal` | `structural_key` | — | — | Region name in Bulgarian | — | — | 0 | `Бургас`, `Враца`, `Пловдив` |
| 4 | `region_en` | string | `nominal` | `structural_key` | — | — | Region name in English | — | — | 0 | `Burgas`, `Vratsa`, `Plovdiv` |
| 5 | `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Binary indicator for inclusion of WWII-annexed territories | — | — | 0 | `0` |
| 6 | `towns_1934` | integer | `scale` | `printed_primary` | Градове -> Всичко (p.24) | Villes -> Total (p.24) | Towns, total number of localities (31.XII.1934, 1940 administrative division) | — | — | 1 | `14`, `9`, `16` |
| 7 | `villages_1934` | integer | `scale` | `printed_primary` | Села [-> Всичко] (p.24) | Villages [-> Total] (p.24) | Villages, total number of localities (31.XII.1934, 1940 administrative division) | — | — | 1 | `457`, `449`, `662` |
| 8 | `doctors_1941` | integer | `scale` | `printed_primary` | Медицински лѣкари -> всичко (Табл. 8, p.150) | Médecins -> total (Tabl. 8, p.150) | Medical doctors in 1941 (from adjacent Health section table; not shown on p.150 crop) | — | — | 1 | `214`, `221`, `363` |
| 9 | `dentists_1941` | integer | `scale` | `printed_primary` | Зѫболѣкари (Табл. 8, p.150) | Dentistes (Tabl. 8, p.150) | Dentists in 1941 (from adjacent Health section table; not shown on p.150 crop) | — | — | 1 | `71`, `57`, `153` |
| 10 | `feldshers_1941` | integer | `scale` | `printed_primary` | Медицински фелдшери -> всичко (Табл. 8, p.150) | Aides-médecins -> total (Tabl. 8, p.150) | Feldshers (medical assistants) in 1941 (from adjacent Health section table; not shown on p.150 crop) | — | — | 1 | `98`, `129`, `144` |
| 11 | `midwives_1941` | integer | `scale` | `printed_primary` | Акушерки -> всичко (Табл. 8, p.150) | Sages-femmes -> total (Tabl. 8, p.150) | Midwives in 1941 (from adjacent Health section table; not shown on p.150 crop) | — | — | 1 | `81`, `98`, `136` |
| 12 | `elec_1940_candidates` | integer | `scale` | `printed_primary` | Народни представители -> кандидати (p.777) | Députés -> candidats (p.777) | Deputies, candidates | — | — | 1 | `57`, `69`, `75` |
| 13 | `elec_1940_elected` | integer | `scale` | `printed_primary` | Народни представители -> отъ тѣхъ избрани (p.777) | Députés -> dont élus (p.777) | Deputies, of which elected | — | — | 1 | `14`, `19`, `26` |
| 14 | `elec_1940_voters` | integer | `scale` | `printed_primary` | Гласували лица [общо] (p.777) | Votants [total] (p.777) | Persons who voted, total (cities and villages) | — | — | 1 | `181616`, `292353`, `251434` |
| 15 | `elec_1940_electorate` | integer | `scale` | `printed_primary` | Избиратели [общо] (p.777) | Electeurs [total] (p.777) | Registered electors, total (cities and villages) | — | — | 1 | `272950`, `421602`, `379158` |
| 16 | `elec_1940_turnout_pct` | numeric | `scale` | `printed_agg_rate` | Гласували на 100 избиратели [общо] (p.777) | Proportion des votants pour 100 électeurs [total] (p.777) | Proportion of voters per 100 electors, total | — | — | 1 | `66.5`, `69.3`, `66.3` |
| 17 | `crimes_1941` | integer | `scale` | `printed_primary` | Престѫпления [Всичко] (p.799) | Crimes et délits [Total] (p.799) | Crimes and offenses (Penal Code and special laws combined), 1941 | — | — | 0 | `3370`, `3410`, `3059` |
| 18 | `convicted_1941` | integer | `scale` | `printed_primary` | Осѫдени лица [Всичко] (p.799) | Individus condamnés [Total] (p.799) | Convicted persons (Penal Code and special laws combined), 1941 | — | — | 0 | `3483`, `3585`, `3053` |
| 19 | `crimes_avg_1937_1940` | integer | `scale` | `printed_agg_rate` | Престѫпления -> Срѣдно годишно 1937–1940 (p.799) | Crimes et délits -> Moyenne annuelle 1937–1940 (p.799) | Crimes and offenses, 1937–1940 annual average (not shown on p.799 header crop) | — | — | 0 | `5657`, `5371`, `5635` |
| 20 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | — | 0 | `1942_G34_p24_150_777_799` |
| 21 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | — | 0 | `Ruse Oblast re-established i...` |
