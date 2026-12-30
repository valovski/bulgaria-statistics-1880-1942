# Per-Table Codebook: `military_01_army_gendarmerie_1930.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/military_01_army_gendarmerie_1930.csv`](../../02_censuses_and_surveys/military_01_army_gendarmerie_1930.csv) (`12` rows × `9` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** Войската, жандармерията и граничната стража къмъ 31 декемврий 1930 год.*)
- **Printed Title (FR):** L'armée, la gendarmerie et la garde frontière vers le 31 décembre 1930*)
- **Source Volume / Pages:** SG_1931_p445_pdf482
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Archival Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) and Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `branch` | string | `nominal` | `structural_key` | I. Войска (и Жандармерия / Гранична стража) | I. Armée (et Gendarmerie / Garde frontière) | Armed service branch (Army, Gendarmerie, Border Guard) | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `Army`, `Gendarmerie`, `Border Guard` |
| 2 | `unit_type` | string | `nominal` | `structural_key` | Части | Espèces d'armes | Units / Types of arms | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `Royal Suite`, `Ministry of War`, `Military School` |
| 3 | `officers` | integer | `scale` | `printed_primary` | Офицери | Officiers | Officers | — | — | 0 | `4`, `58`, `35` |
| 4 | `ncos` | integer | `scale` | `printed_primary` | Подофицери | Sous-officiers | Non-commissioned officers | — | — | 0 | `0`, `65`, `836` |
| 5 | `volunteers` | integer | `scale` | `printed_primary` | Доброволци | Volontaires | Volunteers | — | — | 0 | `0`, `300`, `11335` |
| 6 | `personnel_total_calc` | integer | `scale` | `curator_derived` | — (не е отпечатано; сума отъ Офицери + Подофицери + Доброволци) | — (non imprimé; somme de Officiers + Sous-officiers + Volontaires) | Calculated sum of officers, non-commissioned officers, and volunteers (no total column printed on scan) | **D3:** officers + ncos + volunteers (exact additive verification counterpart) | — | 0 | `4`, `58`, `400` |
| 7 | `horses` | integer | `scale` | `printed_primary` | Коне | Chevaux | Horses | — | — | 0 | `0`, `20`, `145` |
| 8 | `source_note` | string | `nominal` | `structural_key` | — | — | Editorial/source note | — | — | 0 | `Treaty of Neuilly (Art. 66) ...` |
| 9 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `SG_1931_p445_pdf482` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`personnel_total_calc` (`D3`):** officers + ncos + volunteers (exact additive verification counterpart)


## Category Value Dictionary (Verbatim Archival BG / FR -> EN)

Every English-only category slug in this table maps 1:1 to its visually verified printed archival label in [`category_value_dictionary.csv`](../../category_value_dictionary.csv):

| Column | Dimension | CSV Value | Verbatim Printed BG | Verbatim Printed FR | Literal EN Translation | Source Page | Archival Note |
|---|---|---|---|---|---|---|---|
| `branch` | — | `Army` | I. Войска | Armée | Army | SG 1931 p. 445 | — |
| `branch` | — | `Border Guard` | III. Гранична стража | Garde frontière | Border guard | SG 1931 p. 445 | — |
| `branch` | — | `Gendarmerie` | II. Жандармерия | Gendarmerie | Gendarmerie | SG 1931 p. 445 | — |
| `unit_type` | — | `1 State Military Repair and Arms Factory` | 1 държавна фабрика за поправки и фабрикация на военни материали | 1 fabrique d'Etat pour fabrication et réparation des matériaux de l'armée | 1 state factory for repair and manufacture of military materiel | SG 1931 p. 445 | — |
| `unit_type` | — | `16 Regional Foot Gendarmeries` | 16 пехотни окрѫжни жандармерии | 16 gendarmeries départementales à pied | 16 foot district gendarmeries | SG 1931 p. 445 | — |
| `unit_type` | — | `3 Army Cavalry Regiments` | 3 армейски конни полкове | 3 régiments de cavalerie | 3 army cavalry regiments | SG 1931 p. 445 | — |
| `unit_type` | — | `3 Pioneer and 2 Cyclist Battalions` | 3 пионерни и 2 колоездачни дружини | 3 bataillons pionniers et 2 bataillons vélocipédistes | 3 pioneer and 2 cyclist battalions | SG 1931 p. 445 | — |
| `unit_type` | — | `7 Mounted Gendarmerie Groups` | 7 жандармерийски конни групи | 7 groupes de gendarmerie à cheval | 7 mounted gendarmerie groups | SG 1931 p. 445 | — |
| `unit_type` | — | `8 Artillery Detachments and 5 Fortresses` | 8 артилерийски отдѣления и 5 укрепени пунктове | 8 groupes d'artillerie et 5 places fortes | 8 artillery detachments and 5 fortified points / strongholds | SG 1931 p. 445 | — |
| `unit_type` | — | `8 Border Sectors` | 8 гранични сектори | 8 secteurs | 8 border sectors | SG 1931 p. 445 | — |
| `unit_type` | — | `8 Infantry Regiments` | 8 пехотни полкове | 8 régiments d'infanterie | 8 infantry regiments | SG 1931 p. 445 | — |
| `unit_type` | — | `Gendarmerie General Staff` | Щабъ на жандармерията | Etat-major de la gendarmerie | Staff (Headquarters) of the Gendarmerie | SG 1931 p. 445 | — |
| `unit_type` | — | `Military School` | Военно училище | Ecole militaire | Military School | SG 1931 p. 445 | — |
| `unit_type` | — | `Ministry of War` | Министерство на войната | Ministère de la guerre | Ministry of War | SG 1931 p. 445 | — |
| `unit_type` | — | `Royal Suite` | Свита на Н. В. Царя | Suite de sa Majesté le Roi | Suite of His Majesty the Tsar/King | SG 1931 p. 445 | — |