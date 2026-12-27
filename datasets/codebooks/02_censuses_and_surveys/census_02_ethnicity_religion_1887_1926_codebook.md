# Per-Table Diplomatic Codebook: `census_02_ethnicity_religion_1887_1926.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/census_02_ethnicity_religion_1887_1926.csv`](../../02_censuses_and_surveys/census_02_ethnicity_religion_1887_1926.csv) (`100` rows × `12` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 16. Разпредѣление на населението по вѣроизповѣдане споредъ извършенитѣ преброявания; 18. Разпредѣление на населението по народность споредъ тритѣ последни преброявания
- **Printed Title (FR):** 16. Répartition de la population par religion d'après les recensements généraux; 18. Répartition de la population par nationalité d'après les trois derniers recensements généraux
- **Source Volume / Pages:** 1931_G23_p32; 1931_G23_p34
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `census_year` | integer | `scale` | `structural_key` | Години на преброяванията (Табл. 16) / Година на преброяването (Табл. 18) | Années de recensements (Tabl. 16) / Années des recensements (Tabl. 18) | Census year | — | — | 0 | `1887`, `1892`, `1900` |
| 2 | `classification` | string | `nominal` | `structural_key` | Вѣроизповѣдание (Табл. 16) / Народность (Табл. 18) | Religion (Tabl. 16) / Nationalité ethnique (Tabl. 18) | Classification dimension: religion (Table 16) vs. ethnic nationality (Table 18) | — | — | 0 | `religion`, `nationality` |
| 3 | `category_code` | string | `nominal` | `structural_key` | Вѣроизповѣдание / Народность | Religion / Nationalité ethnique | Standardized code for religion or ethnic nationality category | — | — | 0 | `orthodox`, `muslim`, `catholic` |
| 4 | `category_bg` | string | `nominal` | `structural_key` | Вѣроизповѣдание (Табл. 16) / Народность (Табл. 18) | Religion / Nationalité ethnique | Religion or ethnic nationality category in Bulgarian (verbatim from stub) | — | — | 0 | `Източноправославно`, `Мохамеданско`, `Католическо` |
| 5 | `category_en` | string | `nominal` | `structural_key` | Вѣроизповѣдание / Народность | Religion / Nationalité ethnique | Religion or ethnic nationality category rendered in English | — | — | 0 | `Greek-Orthodox`, `Muslim`, `Catholic` |
| 6 | `urban` | integer | `scale` | `printed_primary` | Брой на жителитѣ: въ градоветѣ (Табл. 18) | Nombre des habitants: dans les villes (Tabl. 18) | Number of inhabitants in towns (Table 18 only; count) | — | — | 49 | `626154`, `769148`, `914074` |
| 7 | `rural` | integer | `scale` | `printed_primary` | Брой на жителитѣ: въ селата (Табл. 18) | Nombre des habitants: dans les villages (Tabl. 18) | Number of inhabitants in villages (Table 18 only; count) | — | — | 49 | `2871459`, `3178509`, `3541281` |
| 8 | `male` | integer | `scale` | `printed_primary` | Пол: м. (Табл. 16) / Брой на жителитѣ: мѫже (Табл. 18) | Sexe: h. (Tabl. 16) / Nombre des habitants: hommes (Tabl. 18) | Number of male inhabitants (count) | — | — | 0 | `1233195`, `1330131`, `1538945` |
| 9 | `female` | integer | `scale` | `printed_primary` | Пол: ж. (Табл. 16) / Брой на жителитѣ: жени (Табл. 18) | Sexe: f. (Tabl. 16) / Nombre des habitants: femmes (Tabl. 18) | Number of female inhabitants (count) | — | — | 0 | `1191176`, `1276655`, `1480351` |
| 10 | `total` | integer | `scale` | `printed_agg_rate` | Пол: вс. — брой (Табл. 16) / Брой на жителитѣ: всичко (Табл. 18) | Sexe: t. — nombre (Tabl. 16) / Nombre des habitants: total (Tabl. 18) | Total number of inhabitants (count) | — | — | 0 | `2424371`, `2606786`, `3019296` |
| 11 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference | — | — | 0 | `1931_G23_p32`, `1931_G23_p34` |
| 12 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on historical classification and footnotes | — | — | 47 | `In 1887 Armenian-Gregorians ...`, `State ethnic taxonomy of Kin...` |
