# Per-Table Diplomatic Codebook: `culture_01_chitalishta_by_region_1939_1941.csv`

- **Primary CSV:** [`datasets/03_regions/culture_01_chitalishta_by_region_1939_1941.csv`](../../03_regions/culture_01_chitalishta_by_region_1939_1941.csv) (`28` rows × `31` columns)
- **Layer:** `03_regions`
- **Printed Title (BG):** 8. Читалища по години на основаване и състояние
- **Printed Title (FR):** Salles de lecture par années de fondation et situation
- **Source Volume / Pages:** 1942_G34_p761
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `admin_system` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative system metadata (1941-1942 oblasts) | — | — | 0 | `oblast_1941_1942` |
| 2 | `ethnicity_type` | string | `nominal` | `structural_key` | Видове читалища (Български и т.н.) | Espèces de salles de lecture (Bulgares etc.) | Kinds of reading rooms (section header: Bulgarian, Armenian, Jewish, etc.) | — | — | 0 | `bulgarian`, `armenian`, `jewish` |
| 3 | `region_code` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative region identifier | — | — | 0 | `bitola`, `burgas`, `belomorie` |
| 4 | `region_bg` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative regions (Bulgarian name) | — | — | 0 | `Битоля`, `Бургас`, `Беломорие` |
| 5 | `region_en` | string | `nominal` | `structural_key` | Области | Régions administratives | Administrative regions (English rendering) | — | — | 0 | `Bitola`, `Burgas`, `Belomorie (Aegean Thrace)` |
| 6 | `residence` | string | `nominal` | `structural_key` | Мѣстонамиране (гр / с) | Siège (vl / vg) | Seat/location (town / village) | — | — | 0 | `urban`, `rural` |
| 7 | `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Curator flag indicating inclusion of WWII-administered territories (e.g., Bitola, Belomorie) | — | — | 0 | `1`, `0` |
| 8 | `founded_pre1870` | integer | `scale` | `printed_primary` | Основани — до 1870 вкл. | Fondées — jusqu'en 1870 inclus | Founded — up to 1870 inclusive | — | — | 0 | `0`, `3`, `1` |
| 9 | `founded_1871_1880` | integer | `scale` | `printed_primary` | Основани — 1871—1880 | Fondées — 1871—1880 | Founded — 1871-1880 | — | — | 0 | `0`, `1`, `7` |
| 10 | `founded_1881_1890` | integer | `scale` | `printed_primary` | Основани — 1881—1890 | Fondées — 1881—1890 | Founded — 1881-1890 | — | — | 0 | `0`, `1`, `3` |
| 11 | `founded_1891_1900` | integer | `scale` | `printed_primary` | Основани — 1891—1900 | Fondées — 1891—1900 | Founded — 1891-1900 | — | — | 0 | `0`, `3`, `5` |
| 12 | `founded_1901_1905` | integer | `scale` | `printed_primary` | Основани — 1901—1905 | Fondées — 1901—1905 | Founded — 1901-1905 | — | — | 0 | `0`, `1`, `10` |
| 13 | `founded_1906_1910` | integer | `scale` | `printed_primary` | Основани — 1906—1910 | Fondées — 1906—1910 | Founded — 1906-1910 | — | — | 0 | `0`, `12`, `14` |
| 14 | `founded_1911_1915` | integer | `scale` | `printed_primary` | Основани — 1911—1915 | Fondées — 1911—1915 | Founded — 1911-1915 | — | — | 0 | `0`, `3`, `2` |
| 15 | `founded_1916_1920` | integer | `scale` | `printed_primary` | Основани — 1916—1920 | Fondées — 1916—1920 | Founded — 1916-1920 | — | — | 0 | `0`, `3`, `7` |
| 16 | `founded_1921_1925` | integer | `scale` | `printed_primary` | Основани — 1921—1925 | Fondées — 1921—1925 | Founded — 1921-1925 | — | — | 0 | `0`, `2`, `11` |
| 17 | `founded_1926_1930` | integer | `scale` | `printed_primary` | Основани — 1926—1930 | Fondées — 1926—1930 | Founded — 1926-1930 | — | — | 0 | `0`, `1`, `214` |
| 18 | `founded_1931_1935` | integer | `scale` | `printed_primary` | Основани — 1931—1935 | Fondées — 1931—1935 | Founded — 1931-1935 | — | — | 0 | `0`, `34`, `24` |
| 19 | `founded_1936_1940` | integer | `scale` | `printed_primary` | Основани — 1936—1940 | Fondées — 1936—1940 | Founded — 1936-1940 | — | — | 0 | `0`, `8`, `41` |
| 20 | `founded_1941` | integer | `scale` | `printed_primary` | Основани — 1941 | Fondées — 1941 | Founded — 1941 | — | — | 0 | `2`, `7`, `0` |
| 21 | `founded_total` | integer | `scale` | `printed_primary` | Основани — всичко | Fondées — total | Founded — total | — | — | 0 | `2`, `7`, `22` |
| 22 | `active_1939` | integer | `scale` | `printed_primary` | Действували — 1939 | En activité — 1939 | Active — 1939 | — | — | 0 | `0`, `18`, `238` |
| 23 | `active_1940` | integer | `scale` | `printed_primary` | Действували — 1940 | En activité — 1940 | Active — 1940 | — | — | 0 | `0`, `18`, `225` |
| 24 | `active_1941` | integer | `scale` | `printed_primary` | Действували — 1941 | En activité — 1941 | Active — 1941 | — | — | 0 | `1`, `17`, `208` |
| 25 | `stagnant_1939` | integer | `scale` | `printed_primary` | Въ организация и застой — 1939 | En état d'organisation et en stagnation — 1939 | In organization and stagnation — 1939 | — | — | 0 | `0`, `71`, `57` |
| 26 | `stagnant_1940` | integer | `scale` | `printed_primary` | Въ организация и застой — 1940 | En état d'organisation et en stagnation — 1940 | In organization and stagnation — 1940 | — | — | 0 | `0`, `4`, `90` |
| 27 | `stagnant_1941` | integer | `scale` | `printed_primary` | Въ организация и застой — 1941 | En état d'organisation et en stagnation — 1941 | In organization and stagnation — 1941 | — | — | 0 | `1`, `6`, `5` |
| 28 | `ceased_1939` | integer | `scale` | `printed_primary` | Престанали да действуватъ и слѣти — 1939 | Ayant cessé de fonctionner et fusionnées — 1939 | Having ceased to function and merged — 1939 | — | — | 0 | `0`, `9`, `6` |
| 29 | `ceased_1940` | integer | `scale` | `printed_primary` | Престанали да действуватъ и слѣти — 1940 | Ayant cessé de fonctionner et fusionnées — 1940 | Having ceased to function and merged — 1940 | — | — | 0 | `0`, `11`, `6` |
| 30 | `ceased_1941` | integer | `scale` | `printed_primary` | Престанали да действуватъ и слѣти — 1941 | Ayant cessé de fonctionner et fusionnées — 1941 | Having ceased to function and merged — 1941 | — | — | 0 | `0`, `11`, `6` |
| 31 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `1942_G34_p761` |
