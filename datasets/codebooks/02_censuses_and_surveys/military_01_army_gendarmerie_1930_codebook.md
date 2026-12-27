# Per-Table Diplomatic Codebook: `military_01_army_gendarmerie_1930.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/military_01_army_gendarmerie_1930.csv`](../../02_censuses_and_surveys/military_01_army_gendarmerie_1930.csv) (`12` rows × `9` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** Войската, жандармерията и граничната стража къмъ 31 декемврий 1930 год.*)
- **Printed Title (FR):** L'armée, la gendarmerie et la garde frontière vers le 31 décembre 1930*)
- **Source Volume / Pages:** SG_1931_p445_pdf482
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `branch` | string | `nominal` | `structural_key` | I. Войска (и Жандармерия / Гранична стража) | I. Armée (et Gendarmerie / Garde frontière) | Armed service branch (Army, Gendarmerie, Border Guard) | — | — | 0 | `Army`, `Gendarmerie`, `Border Guard` |
| 2 | `unit_type` | string | `nominal` | `structural_key` | Части | Espèces d'armes | Units / Types of arms | — | — | 0 | `Royal Suite`, `Ministry of War`, `Military School` |
| 3 | `officers` | integer | `scale` | `printed_primary` | Офицери | Officiers | Officers | — | — | 0 | `4`, `58`, `35` |
| 4 | `ncos` | integer | `scale` | `printed_primary` | Подофицери | Sous-officiers | Non-commissioned officers | — | — | 0 | `0`, `65`, `836` |
| 5 | `volunteers` | integer | `scale` | `printed_primary` | Доброволци | Volontaires | Volunteers | — | — | 0 | `0`, `300`, `11335` |
| 6 | `personnel_total_calc` | integer | `scale` | `curator_derived` | — (не е отпечатано; сума отъ Офицери + Подофицери + Доброволци) | — (non imprimé; somme de Officiers + Sous-officiers + Volontaires) | Calculated sum of officers, non-commissioned officers, and volunteers (no total column printed on scan) | **D3:** officers + ncos + volunteers (exact additive verification counterpart) | — | 0 | `4`, `58`, `400` |
| 7 | `horses` | integer | `scale` | `printed_primary` | Коне | Chevaux | Horses | — | — | 0 | `0`, `20`, `145` |
| 8 | `source_note` | string | `nominal` | `structural_key` | — | — | Editorial/source note | — | — | 0 | `Treaty of Neuilly (Art. 66) ...` |
| 9 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `SG_1931_p445_pdf482` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`personnel_total_calc` (`D3`):** officers + ncos + volunteers (exact additive verification counterpart)
