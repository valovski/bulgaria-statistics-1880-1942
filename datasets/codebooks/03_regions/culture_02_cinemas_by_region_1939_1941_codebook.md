# Per-Table Diplomatic Codebook: `culture_02_cinemas_by_region_1939_1941.csv`

- **Primary CSV:** [`datasets/03_regions/culture_02_cinemas_by_region_1939_1941.csv`](../../03_regions/culture_02_cinemas_by_region_1939_1941.csv) (`21` rows × `23` columns)
- **Layer:** `03_regions`
- **Printed Title (BG):** 2. Кинотеатри презъ 1941 година по области
- **Printed Title (FR):** — (не е отпечатано на стр. 770)
- **Source Volume / Pages:** 1942_G34_p770
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `admin_system` | string | `nominal` | `structural_key` | Области | — | Administrative system metadata (1941-1942 oblasts / national total pre-1941) | — | — | 0 | `oblast_1941_1942`, `national_total_pre_1941` |
| 2 | `year` | integer | `scale` | `structural_key` | презъ 1941 година (отъ заглавието; 1939-1940 отъ общитѣ редове извънъ изрѣзката) | — | Year (1941 from title; 1939-1940 from lower comparative rows) | — | — | 0 | `1941`, `1940`, `1939` |
| 3 | `residence` | string | `nominal` | `structural_key` | Въ градоветѣ (и въ селата / общо) | — | In towns / in villages / total (section header) | — | — | 0 | `urban`, `rural`, `total` |
| 4 | `region_code` | string | `nominal` | `structural_key` | Области | — | Administrative region identifier | — | — | 0 | `bitola`, `burgas`, `belomorie` |
| 5 | `region_bg` | string | `nominal` | `structural_key` | Области | — | Regions (Bulgarian name) | — | — | 0 | `Битоля`, `Бургас`, `Беломорие` |
| 6 | `region_en` | string | `nominal` | `structural_key` | Области | — | Regions (English rendering) | — | — | 0 | `Bitola`, `Burgas`, `Belomorie (Aegean Thrace)` |
| 7 | `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Curator flag indicating inclusion of WWII-administered territories | — | — | 0 | `1`, `0` |
| 8 | `own_private` | integer | `scale` | `printed_primary` | Притежание — частни | Appartenance — à des particuliers | Ownership — private (belonging to individuals) | — | — | 0 | `2`, `8`, `3` |
| 9 | `own_chitalishte` | integer | `scale` | `printed_primary` | Притежание — читалищни | Appartenance — à des salles de lecture | Ownership — reading-room (chitalishte) | — | — | 0 | `0`, `4`, `1` |
| 10 | `own_society` | integer | `scale` | `printed_primary` | Притежание — дружествени | Appartenance — à des sociétés | Ownership — belonging to societies/associations | — | — | 0 | `0`, `2`, `5` |
| 11 | `own_state_muni` | integer | `scale` | `printed_primary` | Притежание — държавни и общински | Appartenance — de l'Etat et des communes | Ownership — state and municipal | — | — | 0 | `0`, `1`, `3` |
| 12 | `cinemas_total` | integer | `scale` | `printed_primary` | Притежание — всичко | Appartenance — total | Ownership — total cinemas | — | — | 0 | `2`, `14`, `5` |
| 13 | `days_le100` | integer | `scale` | `printed_primary` | Кинотеатри работили — до 100 дни | Cinémathéâtres ayant fonctionné — jusqu'à 100 jours | Cinemas having operated — up to 100 days | — | — | 0 | `0`, `4`, `2` |
| 14 | `days_101_200` | integer | `scale` | `printed_primary` | Кинотеатри работили — отъ 101 до 200 дни | Cinémathéâtres ayant fonctionné — de 101 à 200 jours | Cinemas having operated — from 101 to 200 days | — | — | 0 | `1`, `0`, `4` |
| 15 | `days_201_300` | integer | `scale` | `printed_primary` | Кинотеатри работили — отъ 201 до 300 дни | Cinémathéâtres ayant fonctionné — de 201 à 300 jours | Cinemas having operated — from 201 to 300 days | — | — | 0 | `0`, `4`, `5` |
| 16 | `days_301_365` | integer | `scale` | `printed_primary` | Кинотеатри работили — отъ 301 до 365 дни | Cinémathéâtres ayant fonctionné — de 301 à 365 jours | Cinemas having operated — from 301 to 365 days | — | — | 0 | `1`, `10`, `0` |
| 17 | `total_work_days` | integer | `scale` | `printed_primary` | Всичко работни дни | Total des journées de travail | Total working days | — | — | 0 | `470`, `4596`, `347` |
| 18 | `films_silent` | integer | `scale` | `printed_primary` | Представени филми — нѣми | Films projetés — muets | Films screened — silent | — | — | 0 | `0`, `2`, `4` |
| 19 | `films_sound` | integer | `scale` | `printed_primary` | Представени филми — тонфилми | Films projetés — sonores | Films screened — sound films | — | — | 0 | `140`, `1235`, `110` |
| 20 | `films_total` | integer | `scale` | `printed_primary` | Представени филми — всичко | Films projetés — total | Films screened — total | — | — | 0 | `140`, `1237`, `110` |
| 21 | `film_length_1000m` | integer | `scale` | `printed_primary` | Обща дължина на представенитѣ филми — 1000 метри | Longueur totale des films projetés — 1000 mètres | Total length of films screened — 1,000 metres | — | — | 0 | `380`, `3228`, `287` |
| 22 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `1942_G34_p770` |
| 23 | `source_note` | string | `nominal` | `structural_key` | — | — | Editorial/source note | — | — | 20 | `ORIGINAL_1942_PRINT_QUIRK: f...` |
