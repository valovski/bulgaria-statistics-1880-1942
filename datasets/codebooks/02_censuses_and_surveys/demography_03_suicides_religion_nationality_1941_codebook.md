# Per-Table Diplomatic Codebook: `demography_03_suicides_religion_nationality_1941.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/demography_03_suicides_religion_nationality_1941.csv`](../../02_censuses_and_surveys/demography_03_suicides_religion_nationality_1941.csv) (`20` rows × `19` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 9. Самоубийства и опити за самоубийство презъ 1941 година по народность, вѣроизповѣдание и мѣстожителство
- **Printed Title (FR):** 9. Suicides et tentatives de suicide en 1941 d'après la nationalité, le religion et le lieu de résidence
- **Source Volume / Pages:** SG_1942_p830_pdf852
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `period` | string | `nominal` | `structural_key` | 1941 / 1940 / 1929-1941 срѣдно | 1941 / 1940 / 1929-1941 moyenne | Year or multi-year average period | — | — | 0 | `1941`, `1940`, `1929-1941_avg` |
| 2 | `residence` | string | `nominal` | `structural_key` | Мѣстожителство на самоубилитѣ се: София / Другитѣ градове / Селата | Lieu de résidence des suicidés: Sofia / Autres villes / Villages | Place of residence of suicides: Sofia, other cities, or villages | — | — | 0 | `sofia`, `other_cities`, `villages` |
| 3 | `outcome` | string | `nominal` | `structural_key` | Самоубийства / Опити | Suicides / Tentatives | Outcome: suicides vs. attempts | — | — | 0 | `suicide`, `attempt` |
| 4 | `sex` | string | `nominal` | `structural_key` | Полъ: м / ж | Sexe: h / f | Sex: male (h) vs. female (f) | — | — | 0 | `male`, `female` |
| 5 | `nat_bulgarians` | integer | `scale` | `printed_primary` | Народность: Българи | Nationalité: Bulgares | Nationality: Bulgarians (count) | — | — | 0 | `25`, `17`, `118` |
| 6 | `nat_turks` | integer | `scale` | `printed_primary` | Народность: Турци | Nationalité: Turcs | Nationality: Turks (count) | — | — | 0 | `0`, `4`, `1` |
| 7 | `nat_roma` | integer | `scale` | `printed_primary` | Народность: Цигани | Nationalité: Tsiganes | Nationality: Tsiganes (count) | — | — | 0 | `0`, `2`, `1` |
| 8 | `nat_jews` | integer | `scale` | `printed_primary` | Народность: Евреи | Nationalité: Juifs | Nationality: Jews (count) | — | — | 0 | `1`, `6`, `4` |
| 9 | `nat_other` | integer | `scale` | `printed_primary` | Народность: Други | Nationalité: Autres | Nationality: other (count) | — | — | 0 | `1`, `0`, `7` |
| 10 | `total_by_nationality` | integer | `scale` | `printed_agg_rate` | Народность: Всичко | Nationalité: Total | Total by nationality (count) | — | — | 0 | `27`, `23`, `135` |
| 11 | `rel_orthodox` | integer | `scale` | `printed_primary` | Вѣроизповѣдание: Източно-православни | Religion: Gréco-orthodoxes | Religion: Greek-Orthodox (count) | — | — | 0 | `26`, `18`, `120` |
| 12 | `rel_catholic` | integer | `scale` | `printed_primary` | Вѣроизповѣдание: Католици | Religion: Catholiques | Religion: Catholics (count) | — | — | 0 | `0`, `1`, `4` |
| 13 | `rel_protestant` | integer | `scale` | `printed_primary` | Вѣроизповѣдание: Протестанти | Religion: Protestants | Religion: Protestants (count) | — | — | 0 | `0`, `1`, `3` |
| 14 | `rel_armenian_gregorian` | integer | `scale` | `printed_primary` | Вѣроизповѣдание: Армено-григоряни | Religion: Arméno-grégoriens | Religion: Armenian-Gregorians (count) | — | — | 0 | `0`, `3`, `2` |
| 15 | `rel_muslim` | integer | `scale` | `printed_primary` | Вѣроизповѣдание: Мохамедани | Religion: Mahométans | Religion: Mohammedans / Muslims (count) | — | — | 0 | `0`, `6`, `1` |
| 16 | `rel_israelite` | integer | `scale` | `printed_primary` | Вѣроизповѣдание: Израилтяни | Religion: Israélites | Religion: Israelites (count) | — | — | 0 | `1`, `5`, `4` |
| 17 | `total_by_religion` | integer | `scale` | `printed_agg_rate` | Вѣроизповѣдание: Всичко | Religion: Total | Total by religion (count) | — | — | 0 | `27`, `23`, `135` |
| 18 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note | — | — | 20 | — |
| 19 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | — | 0 | `SG_1942_p830_pdf852` |
