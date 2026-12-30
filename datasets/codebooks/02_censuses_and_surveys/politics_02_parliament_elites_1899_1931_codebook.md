# Per-Table Codebook: `politics_02_parliament_elites_1899_1931.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/politics_02_parliament_elites_1899_1931.csv`](../../02_censuses_and_surveys/politics_02_parliament_elites_1899_1931.csv) (`882` rows × `8` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 3. Народни представители по политически партии и групировки / 4. Народни представители по професия / 5. Народни представители по образование
- **Printed Title (FR):** 3. Députés d'après les partis et les groupements politiques / 4. Députés d'après la profession / 5. Députés d'après l'instruction
- **Source Volume / Pages:** SG_1931_p453_pdf480; SG_1931_p454_pdf481; SG_1931_p452_pdf479
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Archival Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) and Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `assembly` | string | `nominal` | `structural_key` | Народни представители — отъ X–XXIII Обикн. нар. събрание | Députés — X–XXIII Assemblée nation. ordinaire | Ordinary National Assembly Roman numeral (X to XXIII) | — | — | 0 | `X`, `XI`, `XII` |
| 2 | `year` | integer | `scale` | `structural_key` | — (годинитѣ 1899, 1901, 1902 и т.н. не сѫ отпечатани въ заглавкитѣ на колонитѣ на стр. 452-454) | — (les années 1899, 1901, 1902 etc. ne sont pas imprimées dans les en-têtes des colonnes aux pp. 452-454) | Assembly election year assigned from external chronology (not printed in column headers on pp. 452-454) | — | — | 0 | `1899`, `1901`, `1902` |
| 3 | `dimension` | string | `nominal` | `structural_key` | Партии, къмъ които се числятъ народнитѣ прѣдставители / Професии / Образование | Partis auxquels sont attachés les députés / Professions / Instruction | Classification dimension (Party / Profession / Education) | — | — | 0 | `profession`, `education`, `party` |
| 4 | `category` | string | `nominal` | `structural_key` | Партии, къмъ които се числятъ народнитѣ прѣдставители / Професии / Образование | Partis auxquels sont attachés les députés / Professions / Instruction | Stub category under party, profession, or education | — | — | 0 | `farmers_landowners`, `industrialists_artisans`, `merchants_bankers` |
| 5 | `count` | integer | `scale` | `printed_primary` | а) Абсолютни числа | a) Nombres absolus | Absolute numbers of deputies | — | — | 0 | `17`, `35`, `42` |
| 6 | `assembly_total` | integer | `scale` | `printed_primary` | а) Абсолютни числа  /  Всичко (редъ въ края на таблицата) | a) Nombres absolus  /  Total (ligne au bas du tableau) | Total deputies in assembly (printed bottom total row on SG 1931 pp. 452–454) | — | — | 0 | `169`, `167`, `189` |
| 7 | `share_pct` | numeric | `scale` | `curator_derived` | б) Относителни числа | b) Nombres relatifs | Percentage share of assembly total (1 decimal, printed section b) Относителни числа) | **D2:** round(100 * count / assembly_total, 3) for dimension='party' (SG 1931 p.452 prints counts only); verbatim printed under b) Относителни числа for profession and education (pp.453-454) | Printed directly under b) Относителни числа in Tables 4-5 (SG 1931 pp. 453-454); derived as count / assembly_total * 100 for Table 3 (dimension="party", p. 452) which prints absolute numbers only. | 0 | `10.1`, `21.0`, `22.2` |
| 8 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `SG_1931_p453_pdf480`, `SG_1931_p454_pdf481`, `SG_1931_p452_pdf479` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`share_pct` (`D2`):** round(100 * count / assembly_total, 3) for dimension='party' (SG 1931 p.452 prints counts only); verbatim printed under b) Относителни числа for profession and education (pp.453-454)


## Category Value Dictionary (Verbatim Archival BG / FR -> EN)

Every English-only category slug in this table maps 1:1 to its visually verified printed archival label in [`category_value_dictionary.csv`](../../category_value_dictionary.csv):

| Column | Dimension | CSV Value | Verbatim Printed BG | Verbatim Printed FR | Literal EN Translation | Source Page | Archival Note |
|---|---|---|---|---|---|---|---|
| `category` | `education` | `autodidact` | Самоуци | Autodidactes | Self-taught / autodidacts | SG 1931 p. 454 | — |
| `category` | `education` | `gymnasium_completed` | Гимназиално — завършено | Gymnasiale — achevée | Gymnasium (academic secondary) — completed | SG 1931 p. 454 | — |
| `category` | `education` | `gymnasium_incomplete` | Гимназиално — незавършено | Gymnasiale — inachevée | Gymnasium (academic secondary) — incomplete | SG 1931 p. 454 | — |
| `category` | `education` | `higher_law_completed` | Висше юридическо — завършено | Supérieure juridique — achevée | Higher legal (law) — completed | SG 1931 p. 454 | — |
| `category` | `education` | `higher_law_incomplete` | Висше юридическо — незавършено | Supérieure juridique — inachevée | Higher legal (law) — incomplete | SG 1931 p. 454 | — |
| `category` | `education` | `higher_other_completed` | Висше друго — завършено | Supérieure autre — achevée | Higher other — completed | SG 1931 p. 454 | — |
| `category` | `education` | `higher_other_incomplete` | Висше друго — незавършено | Supérieure autre — inachevée | Higher other — incomplete | SG 1931 p. 454 | — |
| `category` | `education` | `other_secondary_completed` | Друго срѣдно — завършено | Autre moyenne — achevée | Other secondary — completed | SG 1931 p. 454 | — |
| `category` | `education` | `other_secondary_incomplete` | Друго срѣдно — незавършено | Autre moyenne — inachevée | Other secondary — incomplete | SG 1931 p. 454 | — |
| `category` | `education` | `primary` | Първоначално | Primaire | Primary | SG 1931 p. 454 | — |
| `category` | `education` | `progymnasium_completed` | Прогимназиално — завършено | Progymnasiale — achevée | Progymnasium (lower secondary) — completed | SG 1931 p. 454 | — |
| `category` | `education` | `progymnasium_incomplete` | Прогимназиално — незавършено | Progymnasiale — inachevée | Progymnasium (lower secondary) — incomplete | SG 1931 p. 454 | — |
| `category` | `education` | `undeclared` | Непоказано | Non déclarée | Not stated / undeclared | SG 1931 p. 454 | — |
| `category` | `party` | `Artisan_Groups` | Занаятч. профес. просвѣт. политич. ядра | Groupements professionnels et politiques des artisans | Artisan professional, educational, and political nuclei/groups | SG 1931 p. 452 | — |
| `category` | `party` | `BZNS_Agrarian_Union` | Български земл. нар. съюзъ | Union nationale agraire bulgare | Bulgarian Agrarian National Union | SG 1931 p. 452 | — |
| `category` | `party` | `BZNS_Stara_Zagora_Dragiev` | Български земедѣл. народенъ съюзъ: Стара Загора (Драгиевъ) | Union nationale agraire bulgare: Stara Zagora (Draguieff) | Bulgarian Agrarian National Union: Stara Zagora (Dragiev) | SG 1931 p. 452 | — |
| `category` | `party` | `BZNS_Tomov` | Български земедѣл. народенъ съюзъ: Томовъ | Union nationale agraire bulgare: Tomoff | Bulgarian Agrarian National Union: Tomov | SG 1931 p. 452 | — |
| `category` | `party` | `BZNS_Vrabcha` | Български земедѣл. народенъ съюзъ: „Врабча“ | Union nationale agraire bulgare: „Vrabtcha“ | Bulgarian Agrarian National Union: "Vrabcha" | SG 1931 p. 452 | — |
| `category` | `party` | `Civic_List_Macedonian_Group` | Общогражданска листа (македонска група) | Liste des citoyens (groupe macédonien) | General civic list (Macedonian group) | SG 1931 p. 452 | — |
| `category` | `party` | `Conservatives` | Консерватори | Conservateurs | Conservatives | SG 1931 p. 452 | — |
| `category` | `party` | `Democratic` | Демократическа | Parti Démocratique | Democratic Party | SG 1931 p. 452 | — |
| `category` | `party` | `Democratic_Alliance_Sgovor` | Демократически сговоръ | Entente démocratique | Democratic Alliance (Entente) | SG 1931 p. 452 | — |
| `category` | `party` | `Democratic_Republican` | Демократич. и републиканска | Démocratique et républicain | Democratic and Republican | SG 1931 p. 452 | — |
| `category` | `party` | `Independent_Democrats` | Независими демократи | Démocrates indépendants | Independent Democrats | SG 1931 p. 452 | — |
| `category` | `party` | `Independent_Liberals` | Независими либерали | Libéraux indépendants | Independent Liberals | SG 1931 p. 452 | — |
| `category` | `party` | `Independents` | Независими | Indépendants | Independents | SG 1931 p. 452 | — |
| `category` | `party` | `Liberal_Constitutionalists` | Либерали-конституционаласти | Libéraux constitutionalistes | Liberal-Constitutionalists | SG 1931 p. 452 | — |
| `category` | `party` | `Liberal_Radoslavov` | Либерална (Радослав.) | Parti libéral (Radoslavoff) | Liberal (Radoslavov) | SG 1931 p. 452 | — |
| `category` | `party` | `Liberal_Unified` | Слѣта либерална партия | Parti libéral unifié | Merged / Unified Liberal Party | SG 1931 p. 452 | — |
| `category` | `party` | `National_Liberal` | Националъ-либерална | National-libéral | National-Liberal | SG 1931 p. 452 | — |
| `category` | `party` | `National_Liberal_Kyorchev_Petrov` | Нац.-либерална: Кьорчевъ (Петровъ) | National-libéral: Keurtcheff (Pétroff) | National-Liberal: Kyorchev (Petrov) | SG 1931 p. 452 | — |
| `category` | `party` | `National_Liberal_Smilov` | Нац.-либерална: Смиловъ | National-libéral: Smiloff | National-Liberal: Smilov | SG 1931 p. 452 | — |
| `category` | `party` | `Old_Liberal` | Стара-либерална | Parti Vieux-libéral | Old-Liberal | SG 1931 p. 452 | — |
| `category` | `party` | `People_Liberal` | Народно-либерална | National libéral | People's Liberal (BG) / National Liberal (FR) | SG 1931 p. 452 | — |
| `category` | `party` | `People_Liberal_Genadiev` | Народно-либерална: Генадиевъ | National-libéral: Guénadieff | People's Liberal: Genadiev | SG 1931 p. 452 | — |
| `category` | `party` | `People_Liberal_Petkov` | Народно-либерална: Петковъ | National-libéral: Petcoff | People's Liberal: Petkov | SG 1931 p. 452 | — |
| `category` | `party` | `People_Liberal_Stambolov` | Народно либер. Стамболова | National-libéral (Stamboloff) | People's Liberal (Stambolov) | SG 1931 p. 452 | — |
| `category` | `party` | `Peoples_Party_Narodna` | Народна | Parti populiste | People's Party (Narodna) | SG 1931 p. 452 | — |
| `category` | `party` | `Progressive_Liberal` | Прогресивно либерална | Progressif-libéral | Progressive Liberal | SG 1931 p. 452 | — |
| `category` | `party` | `Radical_Democratic` | Радикалъ-демократическа | Radical-démocratique | Radical-Democratic | SG 1931 p. 452 | — |
| `category` | `party` | `Reformers` | Реформатори | Réformateurs | Reformers | SG 1931 p. 452 | — |
| `category` | `party` | `Russophiles` | Русофили | Russophiles | Russophiles | SG 1931 p. 452 | — |
| `category` | `party` | `Social_Democratic` | Социалъ-демократическа | Social-démocratique | Social-Democratic | SG 1931 p. 452 | — |
| `category` | `party` | `Tsankovists_Unionists` | Цанковисти-съединисти | Tsancovistes-unionistes | Tsankovists-Unionists | SG 1931 p. 452 | — |
| `category` | `party` | `Turkish_Group` | Турска група | Groupe turc | Turkish group | SG 1931 p. 452 | — |
| `category` | `party` | `Undeclared` | Непоказани | Non déterminés | Not stated / undetermined | SG 1931 p. 452 | — |
| `category` | `party` | `Unionists` | Съединисти | Unionistes | Unionists | SG 1931 p. 452 | — |
| `category` | `party` | `United_Peoples_Progressive` | Народно-прогресивна | Parti Populiste-progressif | People's-Progressive Party | SG 1931 p. 452 | CSV slug adds 'United_' (reflecting the 1920 merger name), whereas the printed label is 'Народно-прогресивна — Parti Populiste-progressif' |
| `category` | `party` | `United_Workers_Social_Democratic` | Обединена работнич. социалъ-демократическа | Social-démocrate unifié | United Workers' Social-Democratic | SG 1931 p. 452 | — |
| `category` | `party` | `Unspecified_Liberals` | Неопредѣлени либерали | Libéraux indéterminés | Unspecified / undetermined liberals | SG 1931 p. 452 | — |
| `category` | `party` | `Workers_Communist_Party` | Работническа (комунистич.) | Parti Ouvrier (communistes) | Workers' (Communist) Party | SG 1931 p. 452 | — |
| `category` | `party` | `Young_Democrats` | Млади демократи | Jeunes démocrates | Young Democrats | SG 1931 p. 452 | — |
| `category` | `party` | `Young_Liberal_Tonchev` | Младо-либерална (Тончевъ) | Parti Jeune-libéral (Tontcheff) | Young-Liberal (Tonchev) | SG 1931 p. 452 | — |
| `category` | `profession` | `farmers_landowners` | Земледѣлци и селски стопани | Agriculteurs et propriétaires fonciers | Farmers and rural landowners | SG 1931 p. 453 | — |
| `category` | `profession` | `former_teachers_officials` | Лица временно безъ работа (бивши учители и чиновници) | Personnes temporairement sans travail (anciens professeurs et employés) | Persons temporarily without work (former teachers and officials) | SG 1931 p. 453 | CSV slug 'former_teachers_officials' omits 'persons temporarily without work' (Лица временно безъ работа) |
| `category` | `profession` | `industrialists_artisans` | Индустриалци и занаятчии | Industriels et artisans | Industrialists and artisans | SG 1931 p. 453 | — |
| `category` | `profession` | `lawyers_petition_writers` | Свободни професии: адвокати и прошенописци | Professions libres: avocats et composit. de pétitions | Free professions: lawyers and petition writers | SG 1931 p. 453 | — |
| `category` | `profession` | `merchants_bankers` | Търговци и банкери | Commerçants et banquiers | Merchants and bankers | SG 1931 p. 453 | — |
| `category` | `profession` | `other_free_professions` | Свободни професии: други | Professions libres: autres | Free professions: other | SG 1931 p. 453 | — |
| `category` | `profession` | `physicians_pharmacists` | Свободни професии: лѣкари и аптекари | Professions libres: médecins et pharmaciens | Free professions: physicians and pharmacists | SG 1931 p. 453 | — |
| `category` | `profession` | `rentiers_pensioners` | Рентиери и пенсионери | Rentiers et pensionnaires | Rentiers and pensioners | SG 1931 p. 453 | — |
| `category` | `profession` | `undeclared` | Непоказана | Profession non déclarée | Profession not stated / undeclared | SG 1931 p. 453 | — |
| `category` | `profession` | `writers_journalists` | Свободни професии: писатели и журналисти | Professions libres: écrivains et journalistes | Free professions: writers and journalists | SG 1931 p. 453 | — |