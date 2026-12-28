# Per-Table Diplomatic Codebook: `education_02_sofia_university_1931_1942.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/education_02_sofia_university_1931_1942.csv`](../../01_national_time_series/tables/education_02_sofia_university_1931_1942.csv) (`132` rows × `14` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 2. Софийски университетъ — студенти
- **Printed Title (FR):** 2. Université de Sofia — étudiants
- **Source Volume / Pages:** 1942_G34_p750
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `academic_year` | string | `nominal` | `structural_key` | 1931/32 ... 1941/42* | 1931/32 ... 1941/42* | Academic year (printed as column headers) | — | — | 0 | `1931/32`, `1932/33`, `1933/34` |
| 2 | `year_end` | integer | `scale` | `structural_key` | — | — | Ending calendar year of academic year | — | — | 0 | `1932`, `1933`, `1934` |
| 3 | `section` | string | `nominal` | `structural_key` | Записани (за дветѣ полугодия) по факултети / [prior occupation section below crop] | Etudiants inscrits pour les deux semestres, par facultés / [prior occupation section below crop] | Table grouping section (by faculty or prior occupation) | — | — | 0 | `by_faculty`, `prior_occupation` |
| 4 | `category_code` | string | `nominal` | `structural_key` | — | — | Curator code for faculty or prior occupation category | — | — | 0 | `hist_phil`, `phys_math`, `law` |
| 5 | `category_bg` | string | `nominal` | `structural_key` | Студенти | Etudiants | Faculty or prior occupation category (Bulgarian) | — | — | 0 | `Историко-филологически`, `Физико-математически`, `Юридически` |
| 6 | `category_en` | string | `nominal` | `structural_key` | Студенти | Etudiants | Faculty or prior occupation category (English) | — | — | 0 | `History and Philology`, `Physics and Mathematics`, `Law` |
| 7 | `enrolled_male` | integer | `scale` | `printed_primary` | Записани (за дветѣ полугодия) -> м | Etudiants inscrits pour les deux semestres -> h | Enrolled students for both semesters — male (number) | — | — | 44 | `790`, `390`, `1611` |
| 8 | `enrolled_female` | integer | `scale` | `printed_primary` | Записани (за дветѣ полугодия) -> ж | Etudiants inscrits pour les deux semestres -> f | Enrolled students for both semesters — female (number) | — | — | 44 | `1020`, `308`, `333` |
| 9 | `enrolled_total` | integer | `scale` | `printed_primary` | Записани (за дветѣ полугодия) -> об | Etudiants inscrits pour les deux semestres -> t | Enrolled students for both semesters — total (number) | — | — | 0 | `1810`, `698`, `1944` |
| 10 | `graduated_male` | integer | `scale` | `printed_primary` | Свършили и получили дипломъ за завършенъ факултетъ -> м | Etudiants ayant terminé leurs études et obtenu un diplôme de fin de cours universitaire complet -> h | Graduated students — male (number) | — | — | 44 | `52`, `57`, `160` |
| 11 | `graduated_female` | integer | `scale` | `printed_primary` | Свършили и получили дипломъ за завършенъ факултетъ -> ж | Etudiants ayant terminé leurs études et obtenu un diplôme de fin de cours universitaire complet -> f | Graduated students — female (number) | — | — | 44 | `81`, `56`, `12` |
| 12 | `graduated_total` | integer | `scale` | `printed_primary` | Свършили и получили дипломъ за завършенъ факултетъ -> об | Etudiants ayant terminé leurs études et obtenu un diplôme de fin de cours universitaire complet -> t | Graduated students — total (number) | — | — | 44 | `133`, `113`, `172` |
| 13 | `flag_preliminary` | integer | `nominal` | `structural_key` | 1941/42* | 1941/42* | Curator flag for preliminary 1941/42 figures marked with asterisk | — | — | 0 | `0`, `1` |
| 14 | `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | — | 0 | `1942_G34_p750` |
