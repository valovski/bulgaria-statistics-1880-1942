# Per-Table Diplomatic Codebook: `region_crosswalk_okruzi_to_oblasti.csv`

- **Primary CSV:** [`datasets/03_regions/region_crosswalk_okruzi_to_oblasti.csv`](../../03_regions/region_crosswalk_okruzi_to_oblasti.csv) (`19` rows × `11` columns)
- **Layer:** `03_regions`
- **Printed Title (BG):** 9. Територия и население на околиитѣ и окрѫзитѣ споредъ преброяването на 31 декемврий 1926 година (SG 1931 p.22-23); 4. Общини и населени мѣста на 31 декемврий 1941 по околии и области (SG 1942 p.22-23)
- **Printed Title (FR):** 9. Superficie territoriale et population des arrondissements et départements d'après le recensement du 31 décembre 1926 (SG 1931 p.22-23); 4. Communes et localités au 31 décembre 1941, par arrondissements et régions administratives (SG 1942 p.22-23)
- **Source Volume / Pages:** 1931_G23_p22-23 + 1942_G34_p22-23
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `okrug_code_pre1934` | string | `nominal` | `structural_key` | — | — | Standardized pre-1934 okrug (department) code | — | — | 0 | `OKR_BURGAS`, `OKR_VIDIN`, `OKR_VRATSA` |
| 2 | `okrug_bg` | string | `nominal` | `structural_key` | Околии и окрѫзи -> Окрѫгъ (SG 1931 p.22-23) | Arrondissements et départements -> Départ. (SG 1931 p.22-23) | Pre-1934 okrug (department) name in Bulgarian | — | — | 0 | `Бургас`, `Видин`, `Враца` |
| 3 | `okrug_en` | string | `nominal` | `structural_key` | Околии и окрѫзи -> Окрѫгъ (SG 1931 p.22-23) | Arrondissements et départements -> Départ. (SG 1931 p.22-23) | Pre-1934 okrug (department) name in English | — | — | 0 | `Burgas Okrug`, `Vidin Okrug`, `Vratsa Okrug` |
| 4 | `oblast_code_1934_1940` | string | `nominal` | `structural_key` | — | — | Standardized 1934–1940 oblast (region) code | — | — | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| 5 | `oblast_bg_note` | string | `nominal` | `structural_key` | Околии — Области -> Область (SG 1942 p.22-23) | Arrondissements — Régions -> Région (SG 1942 p.22-23) | Corresponding 1934–1940 oblast name note in Bulgarian | — | — | 0 | `Бургас`, `Враца`, `Пловдив` |
| 6 | `oblast_en_note` | string | `nominal` | `structural_key` | Околии — Области -> Область (SG 1942 p.22-23) | Arrondissements — Régions -> Région (SG 1942 p.22-23) | Corresponding 1934–1940 oblast name note in English | — | — | 0 | `Burgas Oblast`, `Vratsa Oblast`, `Plovdiv Oblast` |
| 7 | `oblast_code_1941_1942` | string | `nominal` | `structural_key` | — | — | Standardized 1941–1942 oblast (region) code | — | — | 0 | `OBL_BURGAS`, `OBL_VRATSA`, `OBL_PLOVDIV` |
| 8 | `mapping_type` | string | `nominal` | `structural_key` | — | — | Crosswalk territorial correspondence classification | — | — | 0 | `exact_many_to_one`, `split_okrug`, `reestablished_1941` |
| 9 | `flag_includes_wwii_territories` | integer | `nominal` | `structural_key` | — | — | Binary indicator for inclusion of WWII-annexed territories | — | — | 0 | `0`, `1` |
| 10 | `harmonization_note` | string | `nominal` | `structural_key` | — | — | Okolii-level territorial harmonization note | — | — | 0 | `All 12 okoliis transferred i...`, `All 4 okoliis (Belogradchik,...`, `All 5 okoliis merged into Vr...` |
| 11 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | — | 0 | `1931_G23_p22-23 + 1942_G34_p...` |
