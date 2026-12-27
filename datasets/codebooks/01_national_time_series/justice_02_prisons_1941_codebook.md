# Per-Table Diplomatic Codebook: `justice_02_prisons_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/justice_02_prisons_1941.csv`](../../01_national_time_series/tables/justice_02_prisons_1941.csv) (`24` rows × `18` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 4. Затворени и задържани лица въ затворитѣ на 31. XII. 1941 споредъ наложенитѣ имъ наказания
- **Printed Title (FR):** 4. Individus emprisonnés et détenus dans les prisons au 31. XII. 1941 d'après les peines infligées
- **Source Volume / Pages:** 1942_G34_p814-815
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `snapshot_date` | string | `nominal` | `structural_key` | на 31. XII. 1941 | au 31. XII. 1941 | Snapshot date (31 December 1941) | — | — | 0 | `1941-12-31` |
| 2 | `prison_code` | string | `nominal` | `structural_key` | — | — | Curator identifier for prison city | — | — | 0 | `burgas`, `varna`, `vidin` |
| 3 | `prison_bg` | string | `nominal` | `structural_key` | Затвори въ градоветѣ | Prisons | Prisons in cities (Bulgarian) | — | — | 0 | `Бургас`, `Варна`, `Видин` |
| 4 | `prison_en` | string | `nominal` | `structural_key` | Затвори въ градоветѣ | Prisons | Prisons in cities (English) | — | — | 0 | `Burgas`, `Varna`, `Vidin` |
| 5 | `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Curator flag for prisons in WWII-annexed territories | — | — | 0 | `0`, `1` |
| 6 | `remand_total` | integer | `scale` | `printed_primary` | Подъ сѫдъ и следствие -> Общо | Sous inculpation et instruction -> Ensemble | Under trial and investigation — total (number) | — | — | 0 | `74`, `88`, `54` |
| 7 | `convicted_hard_labor` | integer | `scale` | `printed_primary` | Окончателно осѫдени -> Строгъ тъмниченъ затворъ -> Общо | Définitivement condamnés -> Travaux forcés -> Ensemble | Definitively sentenced: hard labor / rigorous imprisonment — total (number) | — | — | 0 | `102`, `128`, `109` |
| 8 | `convicted_reclusion` | integer | `scale` | `printed_primary` | Окончателно осѫдени -> Тъмниченъ затворъ -> Общо | Définitivement condamnés -> Réclusion -> Total | Definitively sentenced: reclusion — total (number) | — | — | 0 | `142`, `78`, `39` |
| 9 | `convicted_imprisonment` | integer | `scale` | `printed_primary` | Окончателно осѫдени -> Запиране -> Общо | Définitivement condamnés -> Emprisonnement -> Total | Definitively sentenced: detention / imprisonment — total (number) | — | — | 0 | `10`, `2`, `0` |
| 10 | `convicted_male` | integer | `scale` | `printed_primary` | Окончателно осѫдени -> Всичко -> м | Définitivement condamnés -> Total -> h | Definitively sentenced: total male (number) | — | — | 0 | `254`, `201`, `138` |
| 11 | `convicted_female` | integer | `scale` | `printed_primary` | Окончателно осѫдени -> Всичко -> ж | Définitivement condamnés -> Total -> f | Definitively sentenced: total female (number) | — | — | 0 | `0`, `7`, `10` |
| 12 | `convicted_total` | integer | `scale` | `printed_primary` | Окончателно осѫдени -> Всичко -> об | Définitivement condamnés -> Total -> t | Definitively sentenced: total (number) | — | — | 0 | `254`, `208`, `148` |
| 13 | `all_male_adult` | integer | `scale` | `printed_primary` | Всичко -> Пълнолѣтни -> м | Total -> Majeurs d'âge -> h | Total prisoners: male adults (number) | — | — | 0 | `314`, `283`, `187` |
| 14 | `all_male_minor` | integer | `scale` | `printed_primary` | Всичко -> Непълнолѣтни -> м | Total -> Mineurs d'âge -> h | Total prisoners: male minors (number) | — | — | 0 | `14`, `3`, `0` |
| 15 | `all_female_adult` | integer | `scale` | `printed_primary` | Всичко -> Пълнолѣтни -> ж | Total -> Majeurs d'âge -> f | Total prisoners: female adults (number) | — | — | 0 | `0`, `9`, `15` |
| 16 | `all_female_minor` | integer | `scale` | `printed_primary` | Всичко -> Непълнолѣтни -> ж | Total -> Mineurs d'âge -> f | Total prisoners: female minors (number) | — | — | 0 | `0`, `1`, `3` |
| 17 | `grand_total` | integer | `scale` | `printed_primary` | Всичко -> Общо | Total -> Total | Total prisoners — grand total (number) | — | — | 0 | `328`, `296`, `202` |
| 18 | `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | — | 0 | `1942_G34_p814-815` |
