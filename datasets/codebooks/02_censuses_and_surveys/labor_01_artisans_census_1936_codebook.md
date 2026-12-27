# Per-Table Diplomatic Codebook: `labor_01_artisans_census_1936.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/labor_01_artisans_census_1936.csv`](../../02_censuses_and_surveys/labor_01_artisans_census_1936.csv) (`26` rows × `8` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 2. Занаятчии по занаятъ и народность — (Продължение и край)
- **Printed Title (FR):** Artisans par profession et par nationalité (Suite et fin)
- **Source Volume / Pages:** 1942_G34_p72-73
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `census_date` | string | `nominal` | `structural_key` | — (не се вижда на изрѣзкитѣ отъ стр. 72-73) | — (non visible sur les extraits des pp. 72-73) | Census date (1936-09-15; not printed on pp. 72-73 header crops) | — | — | 0 | `1936-09-15` |
| 2 | `dimension` | string | `nominal` | `structural_key` | Народность (на стр. 72-73; 'образование' не е на стр. 72-73) | Nationalité (pp. 72-73; 'instruction' n'est pas aux pp. 72-73) | Classification dimension (nationality visible on pp. 72-73; education from uncropped preceding table/page) | — | — | 0 | `education`, `nationality` |
| 3 | `category_code` | string | `nominal` | `structural_key` | Българи / Турци / Цигани / Арменци / Евреи / Други и непоказани (на стр. 72-73; образование не е на стр. 72-73) | Bulgares / Turcs / Tzigans / Arméniens / Juifs / Autres et non déclarés (pp. 72-73; instruction non visible) | Category identifier (nationality columns on pp. 72-73; education levels from uncropped page) | — | — | 0 | `primary_incomplete`, `primary_complete`, `secondary_incomplete` |
| 4 | `category_bg` | string | `nominal` | `structural_key` | Българи / Турци / Цигани / Арменци / Евреи / Други и непоказани (на стр. 72-73) | Bulgares / Turcs / Tzigans / Arméniens / Juifs / Autres et non déclarés (pp. 72-73) | Category label in Bulgarian (nationality headers on pp. 72-73; education categories from uncropped page) | — | — | 0 | `Основно незавършено`, `Основно завършено`, `Средно незавършено` |
| 5 | `category_en` | string | `nominal` | `structural_key` | Българи / Турци / Цигани / Арменци / Евреи / Други и непоказани (на стр. 72-73) | Bulgares / Turcs / Tzigans / Arméniens / Juifs / Autres et non déclarés (pp. 72-73) | Category label in English (nationality headers on pp. 72-73; education categories from uncropped page) | — | — | 0 | `Primary incomplete`, `Primary complete`, `Secondary incomplete` |
| 6 | `sex` | string | `nominal` | `structural_key` | м / ж | h / f | Male / Female (m / f) | — | — | 0 | `male`, `female` |
| 7 | `count` | integer | `scale` | `printed_primary` | Занаятчии (м / ж) | Artisans (h / f) | Number of artisans by sex (summary totals; education rows from uncropped page) | — | — | 0 | `51317`, `1882`, `9858` |
| 8 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `1942_G34_p72-73` |
