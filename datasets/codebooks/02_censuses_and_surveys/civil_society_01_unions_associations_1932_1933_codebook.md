# Per-Table Codebook: `civil_society_01_unions_associations_1932_1933.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/civil_society_01_unions_associations_1932_1933.csv`](../../02_censuses_and_surveys/civil_society_01_unions_associations_1932_1933.csv) (`156` rows × `17` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 1. Брой, съставъ и финансово състояние на професионалнитѣ, културно-просвѣтни и други дружества и съюзи
- **Printed Title (FR):** 1. Nombre, composition et état financier des unions et sociétés professionnelles, de haute culture et autres
- **Source Volume / Pages:** SG_1934_p372-377_pdf394-399
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Archival Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) and Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `category_code` | string | `nominal` | `structural_key` | I, II, III, IV (заглавия на отдѣлитѣ) | I, II, III, IV (titres des sections) | Roman numeral section code of union/society group | — | — | 0 | `I`, `II`, `III` |
| 2 | `category_en` | string | `nominal` | `structural_key` | I–IV. Съюзи / Дружества и съюзи... | I–IV. Unions / Sociétés et unions... | English label of union/society section heading | — | — | 0 | `Private-sector workers & emp...`, `State & municipal civil serv...`, `Liberal professions societie...` |
| 3 | `item_no` | integer | `scale` | `structural_key` | 1, 2, 3... (пореденъ номеръ) | 1, 2, 3... (numéro d'ordre) | Printed item sequence number within section | — | — | 0 | `1`, `2`, `3` |
| 4 | `organization_bg` | string | `nominal` | `structural_key` | Видове дружества и съюзи | Espèces de sociétés et unions | Kinds/names of societies and unions in Bulgarian (verbatim) | — | — | 0 | `Свободен общ работнически си...`, `Автомобилно-шофьорски съюз`, `Съюз на текстилните техници ...` |
| 5 | `organization_fr` | string | `nominal` | `structural_key` | Видове дружества и съюзи | Espèces de sociétés et unions | Kinds/names of societies and unions in French (verbatim) | — | — | 0 | `Union des syndicats libres d...`, `Union des chauffeurs d'autom...`, `Union des techniciens de l'i...` |
| 6 | `reporting_year` | string | `nominal` | `structural_key` | Отчетни години | Années de comptes-rendus | Reporting years (years of financial statements) | — | — | 0 | `1932/1933`, `1933`, `1932/33` |
| 7 | `organizations_n` | integer | `scale` | `printed_primary` | Съставъ: Организации ¹) — брой | Composition: Organisations ¹) — nombre | Composition: organizations (count) | — | SG 1934 p. 372 (PDF p. 394) footnote 1): "Поставеното въ тази колона тире (—) означава, че дружеството или съюза нѣматъ отдѣлни клонове или секции, а членоветѣ сѫ записани направо въ централното управление — Le tiret (—) de cette colonne désigne que la société ou l'union ne possèdent pas de succursales ou sections à part, tandis que les membres sont inscrits directement dans l'administration centrale." | 1 | `42`, `32`, `7` |
| 8 | `members_n` | integer | `scale` | `printed_primary` | Съставъ: Членове — брой | Composition: Membres — nombre | Composition: members (count) | — | — | 2 | `2542`, `4191`, `218` |
| 9 | `revenue_lv` | integer | `scale` | `printed_primary` | Приходъ²) — лева | Recettes²) — lévas | Receipts (leva) | — | SG 1934 p. 372 (PDF p. 394) footnote 2): "Приходо-разходътъ е само за централнитѣ управления — Les recettes-dépenses ne sont que pour les administrations centrales." | 0 | `85279`, `236487`, `20524` |
| 10 | `expenditure_lv` | integer | `scale` | `printed_primary` | Разходъ²) — лева | Dépenses²) — lévas | Expenditures (leva) | — | SG 1934 p. 372 (PDF p. 394) footnote 2): "Приходо-разходътъ е само за централнитѣ управления — Les recettes-dépenses ne sont que pour les administrations centrales." | 0 | `77933`, `222391`, `20036` |
| 11 | `surplus_deficit_lv` | integer | `scale` | `curator_derived` | Излишъкъ или дефицитъ (—) — лева | Excédent ou déficit — lévas | Surplus or deficit (—) (leva) | **D2:** Revenue/exports minus expenditure/imports | — | 0 | `7346`, `14096`, `488` |
| 12 | `funds_available_means_lv` | integer | `scale` | `printed_primary` | Фондове и др. налични срѣдства — лева | Fonds et autres moyens effectifs — lévas | Funds and other effective/available means (leva) | — | — | 0 | `0`, `1143682`, `378858` |
| 13 | `movable_assets_lv` | integer | `scale` | `printed_primary` | Имоти: Движими — лева | Biens: Meubles — lévas | Property: movable assets (leva) | — | — | 0 | `6000`, `41633`, `0` |
| 14 | `real_estate_lv` | integer | `scale` | `printed_primary` | Имоти: Недвижими — лева | Biens: Immeubles — lévas | Property: immovable/real estate assets (leva) | — | — | 0 | `0`, `4564449`, `1050000` |
| 15 | `debts_lv` | integer | `scale` | `printed_primary` | Дългове — лева | Dettes — lévas | Debts (leva) | — | — | 0 | `0`, `53228`, `222764` |
| 16 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on source print quirks/typos | — | — | 153 | `Original prints '1632/1933' ...`, `Original 1934 print quirk: r...`, `Original prints '1932/1932' ...` |
| 17 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | — | 0 | `SG_1934_p372-377_pdf394-399` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`surplus_deficit_lv` (`D2`):** Revenue/exports minus expenditure/imports


## Category Value Dictionary (Verbatim Archival BG / FR -> EN)

Every English-only category slug in this table maps 1:1 to its visually verified printed archival label in [`category_value_dictionary.csv`](../../category_value_dictionary.csv):

| Column | Dimension | CSV Value | Verbatim Printed BG | Verbatim Printed FR | Literal EN Translation | Source Page | Archival Note |
|---|---|---|---|---|---|---|---|
| `category_en` | — | `Cultural, educational & philanthropic societies` | Културно-просвѣтни и благотворителни дружества и съюзи | Sociétés et unions de haute culture et de bienfaisance | Cultural-educational and charitable societies and unions | SG 1934 p. 374 | — |
| `category_en` | — | `Liberal professions societies & unions` | Дружества и съюзи на упражняващи свободни професии | Sociétés et unions des personnes exerçant des professions libres | Societies and unions of practitioners of free professions | SG 1934 p. 373 | — |
| `category_en` | — | `Miscellaneous societies & unions` | Разни дружества и съюзи | Diverses sociétés et unions | Various societies and unions | SG 1934 p. 377 | — |
| `category_en` | — | `Physical education & sports unions` | Дружества и съюзи за физическо възпитание | Sociétés et unions d'éducation physique | Societies and unions for physical education | SG 1934 p. 377 | CSV adds '& sports' (printed heading says 'physical education' only) and omits 'societies'. |
| `category_en` | — | `Private-sector workers & employees unions` | Съюзи на работници и служители въ частни предприятия | Unions des ouvriers et employés des entreprises privées | Unions of workers and employees in private enterprises | SG 1934 p. 372 | — |
| `category_en` | — | `Proprietors & employers associations` | Дружества и съюзи на собственици | Sociétés et unions de propriétaires | Societies and unions of proprietors | SG 1934 p. 374 | CSV adds '& employers' (printed heading is 'Societies and unions of proprietors' only). |
| `category_en` | — | `State & municipal civil servants unions` | Дружества и съюзи на държавни служители и на служители при изборни учреждения | Sociétés et unions des fonctionnaires et employés de l'Etat et des administrations électorales | Societies and unions of state employees and of employees at elective institutions | SG 1934 p. 372 | Printed heading specifies 'employees at elective institutions' (broader than 'municipal civil servants') and includes both societies and unions. |