# Per-Table Diplomatic Codebook: `culture_01_radio_subscribers_class_1941.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/culture_01_radio_subscribers_class_1941.csv`](../../02_censuses_and_surveys/culture_01_radio_subscribers_class_1941.csv) (`108` rows × `9` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 5. Радиоапарати и радиоабонати въ края на 1941 година
- **Printed Title (FR):** 5. Appareils de radio et abonnés au radio à la fin de 1941
- **Source Volume / Pages:** 1942_G34_p504
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | 1941 (отъ заглавието) | 1941 (du titre) | Year (end of 1941) | — | — | 0 | `1941` |
| 2 | `city_code` | string | `nominal` | `structural_key` | Градове | Villes | Standardized city code | — | — | 0 | `sofia`, `plovdiv`, `varna` |
| 3 | `city_bg` | string | `nominal` | `structural_key` | Градове | Villes | City name in Bulgarian (verbatim) | — | — | 0 | `София`, `Пловдив`, `Варна` |
| 4 | `city_en` | string | `nominal` | `structural_key` | Градове | Villes | City name in English/French transliteration | — | — | 0 | `Sofia`, `Plovdiv`, `Varna` |
| 5 | `subscriber_category` | string | `nominal` | `structural_key` | Абонати: Чиновници / Търговци / Занаятчии / Земедѣлци / Общ. заведения / Други | Abonnés: Fonctionnaires / Commerçants / Artisans / Agriculteurs / Locaux publics / Autres | Subscriber category code | — | — | 0 | `civil_servants`, `merchants`, `artisans` |
| 6 | `subscriber_category_bg` | string | `nominal` | `structural_key` | Абонати: Чиновници / Търговци / Занаятчии / Земедѣлци / Общ. заведения / Други | Abonnés: Fonctionnaires / Commerçants / Artisans / Agriculteurs / Locaux publics / Autres | Subscriber category in Bulgarian (verbatim) | — | — | 0 | `Чиновници`, `Търговци`, `Занаятчии` |
| 7 | `subscriber_category_en` | string | `nominal` | `structural_key` | Абонати: Чиновници / Търговци / Занаятчии / Земедѣлци / Общ. заведения / Други | Abonnés: Fonctionnaires / Commerçants / Artisans / Agriculteurs / Locaux publics / Autres | Subscriber category rendered in English | — | — | 0 | `Civil servants`, `Merchants`, `Artisans` |
| 8 | `count` | integer | `scale` | `printed_primary` | Абонати | Abonnés | Number of radio subscribers (count) | — | — | 0 | `12274`, `6418`, `2757` |
| 9 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference | — | — | 0 | `1942_G34_p504` |
