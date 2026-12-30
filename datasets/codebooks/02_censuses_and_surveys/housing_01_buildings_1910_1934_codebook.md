# Per-Table Codebook: `housing_01_buildings_1910_1934.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/housing_01_buildings_1910_1934.csv`](../../02_censuses_and_surveys/housing_01_buildings_1910_1934.csv) (`72` rows × `8` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 1. Сгради въ Царството по начинъ на използуването
- **Printed Title (FR):** Bâtiments dans le Royaume d'après le mode d'utilisation
- **Source Volume / Pages:** 1942_G34_p456
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Archival Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) and Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `census_year` | integer | `scale` | `structural_key` | 1910 / 1920 / 1926 / 1934 | 1910 / 1920 / 1926 / 1934 | Year (1910, 1920, 1926, 1934 column spanners) | — | — | 0 | `1910`, `1920`, `1926` |
| 2 | `usage_group` | string | `nominal` | `structural_key` | Само за живѣене / За живѣене и за други цели | Pour habitation seulement / Pour habitation et autres buts | Mode of use group identifier (for dwelling only / for dwelling and other purposes / non-dwelling) | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `dwelling_only`, `mixed_dwelling_other`, `non_dwelling_only` |
| 3 | `building_type` | string | `nominal` | `structural_key` | Категории сгради | Catégories de bâtiments | Categories of buildings (slug) | — | See datasets/category_value_dictionary.csv and the per-table codebook for the 1:1 verbatim printed BG/FR to EN category dictionary. | 0 | `ordinary_houses`, `collective_dwellings`, `public_admin` |
| 4 | `type_bg` | string | `nominal` | `structural_key` | Категории сгради | Catégories de bâtiments | Categories of buildings (Bulgarian stub label) | — | — | 0 | `Обикновени къщи`, `Други сгради за живеене (хот...`, `Учреждения и сгради за общес...` |
| 5 | `type_en` | string | `nominal` | `structural_key` | Категории сгради | Catégories de bâtiments | Categories of buildings (English rendering) | — | — | 0 | `Ordinary houses`, `Other residential buildings ...`, `Public administration buildi...` |
| 6 | `residence` | string | `nominal` | `structural_key` | Въ градоветѣ / Въ селата | Dans les villes / Dans les villages | In towns / In villages (urban/rural column subheader) | — | — | 0 | `urban`, `rural` |
| 7 | `count` | integer | `scale` | `printed_primary` | Въ градоветѣ / Въ селата (число сгради) | Dans les villes / Dans les villages (nombre de bâtiments) | Number of buildings in towns / in villages | — | — | 0 | `117656`, `356327`, `147246` |
| 8 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `1942_G34_p456` |


## Category Value Dictionary (Verbatim Archival BG / FR -> EN)

Every English-only category slug in this table maps 1:1 to its visually verified printed archival label in [`category_value_dictionary.csv`](../../category_value_dictionary.csv):

| Column | Dimension | CSV Value | Verbatim Printed BG | Verbatim Printed FR | Literal EN Translation | Source Page | Archival Note |
|---|---|---|---|---|---|---|---|
| `building_type` | — | `agricultural_mixed` | Селско-стопански сгради | Bâtiments d'économie rurale | Agricultural buildings (under for dwelling and other purposes) | SG 1942 p. 456 | — |
| `building_type` | — | `agricultural_only` | Селско-стопански сгради | Bâtiments d'économie rurale | Agricultural buildings (under for other purposes only) | SG 1942 p. 456 | — |
| `building_type` | — | `collective_dwellings` | Други сгради за живѣене (хотели, ханища, болници, приюти, манастири, казарми и затвори) | Autres bâtiments servant d'habitation (hôtels, auberges, hôpitaux, asiles, monastères, casernes et prisons) | Other buildings for habitation (hotels, inns, hospitals, asylums, monasteries, barracks, and prisons) | SG 1942 p. 456 | — |
| `building_type` | — | `industrial_commercial_mixed` | Промишлени и търговски сгради | Bâtiments industriels et commerciaux | Industrial and commercial buildings (under for dwelling and other purposes) | SG 1942 p. 456 | — |
| `building_type` | — | `industrial_commercial_only` | Промишлени и търговски сгради | Bâtiments industriels et commerciaux | Industrial and commercial buildings (under for other purposes only) | SG 1942 p. 456 | — |
| `building_type` | — | `ordinary_houses` | Обикновени кѫщи | Maisons ordinaires | Ordinary houses | SG 1942 p. 456 | — |
| `building_type` | — | `other_mixed` | Други и смѣсени | Autres et mixtes | Other and mixed (under for dwelling and other purposes) | SG 1942 p. 456 | — |
| `building_type` | — | `other_non_dwelling` | Други и смѣсени | Autres et mixtes | Other and mixed (under for other purposes only) | SG 1942 p. 456 | CSV slug 'other_non_dwelling' omits 'and mixed' (Други и смѣсени / Autres et mixtes) under 'For other purposes only' |
| `building_type` | — | `public_admin` | Учреждения и сгради за обществено ползуване | Administrations et bâtiments pour usage public | Institutions and buildings for public use | SG 1942 p. 456 | — |
| `usage_group` | — | `dwelling_only` | Само за живѣене | Pour habitation seulement | For dwelling only | SG 1942 p. 456 | — |
| `usage_group` | — | `mixed_dwelling_other` | За живѣене и за други цели | Pour habitation et autres buts | For dwelling and other purposes | SG 1942 p. 456 | — |
| `usage_group` | — | `non_dwelling_only` | Само за други цели | Pour d'autres buts seulement | For other purposes only | SG 1942 p. 456 | — |