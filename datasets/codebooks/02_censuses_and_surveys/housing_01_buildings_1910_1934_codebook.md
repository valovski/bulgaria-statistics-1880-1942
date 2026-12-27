# Per-Table Diplomatic Codebook: `housing_01_buildings_1910_1934.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/housing_01_buildings_1910_1934.csv`](../../02_censuses_and_surveys/housing_01_buildings_1910_1934.csv) (`72` rows × `8` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 1. Сгради въ Царството по начинъ на използуването
- **Printed Title (FR):** Bâtiments dans le Royaume d'après le mode d'utilisation
- **Source Volume / Pages:** 1942_G34_p456
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `census_year` | integer | `scale` | `structural_key` | 1910 / 1920 / 1926 / 1934 | 1910 / 1920 / 1926 / 1934 | Year (1910, 1920, 1926, 1934 column spanners) | — | — | 0 | `1910`, `1920`, `1926` |
| 2 | `usage_group` | string | `nominal` | `structural_key` | Само за живѣене / За живѣене и за други цели | Pour habitation seulement / Pour habitation et autres buts | Mode of use group identifier (for dwelling only / for dwelling and other purposes / non-dwelling) | — | — | 0 | `dwelling_only`, `mixed_dwelling_other`, `non_dwelling_only` |
| 3 | `building_type` | string | `nominal` | `structural_key` | Категории сгради | Catégories de bâtiments | Categories of buildings (slug) | — | — | 0 | `ordinary_houses`, `collective_dwellings`, `public_admin` |
| 4 | `type_bg` | string | `nominal` | `structural_key` | Категории сгради | Catégories de bâtiments | Categories of buildings (Bulgarian stub label) | — | — | 0 | `Обикновени къщи`, `Други сгради за живеене (хот...`, `Учреждения и сгради за общес...` |
| 5 | `type_en` | string | `nominal` | `structural_key` | Категории сгради | Catégories de bâtiments | Categories of buildings (English rendering) | — | — | 0 | `Ordinary houses`, `Other residential buildings ...`, `Public administration buildi...` |
| 6 | `residence` | string | `nominal` | `structural_key` | Въ градоветѣ / Въ селата | Dans les villes / Dans les villages | In towns / In villages (urban/rural column subheader) | — | — | 0 | `urban`, `rural` |
| 7 | `count` | integer | `scale` | `printed_primary` | Въ градоветѣ / Въ селата (число сгради) | Dans les villes / Dans les villages (nombre de bâtiments) | Number of buildings in towns / in villages | — | — | 0 | `117656`, `356327`, `147246` |
| 8 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `1942_G34_p456` |
