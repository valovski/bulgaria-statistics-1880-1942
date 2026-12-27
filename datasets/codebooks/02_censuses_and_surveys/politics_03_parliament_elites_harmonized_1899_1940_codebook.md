# Per-Table Diplomatic Codebook: `politics_03_parliament_elites_harmonized_1899_1940.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/politics_03_parliament_elites_harmonized_1899_1940.csv`](../../02_censuses_and_surveys/politics_03_parliament_elites_harmonized_1899_1940.csv) (`16` rows × `12` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 4. Народни представители по професия / 5. Народни представители по образование (1931) и 6. Законодателни избори 1939/40 (1942)
- **Printed Title (FR):** 4. Députés d'après la profession / 5. Députés d'après l'instruction (1931) et 6. Elections législatives 1939/40 (1942)
- **Source Volume / Pages:** SG_1931_p453-454; SG_1942_p779
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `assembly` | string | `nominal` | `structural_key` | X–XXIII Обикн. нар. събрание / XXIV О. Н. С. | X–XXIII Assemblée nation. ordinaire / XXIV A. N. Ordinaire | Ordinary National Assembly Roman numeral | — | — | 0 | `X`, `XI`, `XII` |
| 2 | `year` | integer | `scale` | `structural_key` | — (не е отпечатано за X–XXIII; '1939/40' въ заглавието на стр. 779) | — (non imprimé pour X–XXIII; '1939/40' dans le titre p. 779) | Election year (curator-supplied for X-XXIII; 1939/40 printed in title on p. 779) | — | — | 0 | `1899`, `1901`, `1902` |
| 3 | `deputies_total` | integer | `scale` | `printed_primary` | Всичко (Избрани на стр. 779; общъ редъ на стр. 453-454) | Total (Elus p. 779; ligne total pp. 453-454) | Total elected deputies | — | — | 0 | `169`, `167`, `189` |
| 4 | `farmers_n` | integer | `scale` | `printed_primary` | Земледѣлци и селски стопани (а) Абсолютни числа) | Agriculteurs et propriétaires fonciers (a) Nombres absolus) | Farmers and landowners — absolute number | — | — | 0 | `17`, `35`, `42` |
| 5 | `farmers_pct` | numeric | `scale` | `curator_derived` | — (не е отпечатано на стр. 779; въ 1931 г. извънъ горната изрѣзка) | — (non imprimé p. 779; pour 1931 hors de l'extrait supérieur) | Farmers share of deputies in % (calculated for 1939/40 since p. 779 prints counts only) | **D2:** 100 * farmers_n / deputies_total (computed for 1939/40 where SG 1942 p. 779 prints counts only; printed directly for 1899-1931) | — | 0 | `10.1`, `21.0`, `22.2` |
| 6 | `lawyers_n` | integer | `scale` | `printed_primary` | Свободни професии: адвокати и прошенописци (а) Абсолютни числа) | Professions libres: avocats et composit. de pétitions (a) Nombres absolus) | Lawyers and petition drafters — absolute number | — | — | 0 | `63`, `60`, `61` |
| 7 | `lawyers_pct` | numeric | `scale` | `curator_derived` | — (не е отпечатано на стр. 779; въ 1931 г. извънъ горната изрѣзка) | — (non imprimé p. 779; pour 1931 hors de l'extrait supérieur) | Lawyers and petition drafters share of deputies in % (calculated for 1939/40) | **D2:** 100 * lawyers_n / deputies_total (computed for 1939/40 where SG 1942 p. 779 prints counts only; printed directly for 1899-1931) | — | 0 | `37.3`, `35.9`, `32.3` |
| 8 | `university_completed_n` | integer | `scale` | `printed_primary` | Висше — завършено (стр. 779: Висше — з; стр. 454 долна часть извънъ изрѣзката) | Instruction supérieure complète — a (p. 779; p. 454 partie inférieure hors extrait) | Higher education completed — absolute number | — | з) Завършено, (a) achevée (SG 1942, p. 779) | 0 | `45`, `59`, `43` |
| 9 | `university_completed_pct` | numeric | `scale` | `curator_derived` | — (не е отпечатано на стр. 779; въ 1931 г. извънъ горната изрѣзка) | — (non imprimé p. 779; pour 1931 hors de l'extrait supérieur) | Higher education completed share of deputies in % (calculated for 1939/40) | **D2:** 100 * university_completed_n / deputies_total (computed for 1939/40 where SG 1942 p. 779 prints counts only; printed directly for 1899-1931) | — | 0 | `26.6`, `35.3`, `31.2` |
| 10 | `primary_only_n` | integer | `scale` | `printed_primary` | Първоначално (стр. 454) / Първоначално — з (стр. 779) | Primaire (p. 454) / Primaire — a (p. 779) | Primary education — absolute number | — | — | 0 | `20`, `28`, `39` |
| 11 | `primary_only_pct` | numeric | `scale` | `curator_derived` | — (не е отпечатано на стр. 779; въ 1931 г. извънъ горната изрѣзка) | — (non imprimé p. 779; pour 1931 hors de l'extrait supérieur) | Primary education share of deputies in % (calculated for 1939/40) | **D2:** 100 * primary_only_n / deputies_total (computed for 1939/40 where SG 1942 p. 779 prints counts only; printed directly for 1899-1931) | — | 0 | `11.8`, `16.8`, `20.6` |
| 12 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook and page reference | — | — | 0 | `SG_1931_p453-454`, `SG_1942_p779` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`farmers_pct` (`D2`):** 100 * farmers_n / deputies_total (computed for 1939/40 where SG 1942 p. 779 prints counts only; printed directly for 1899-1931)
- **`lawyers_pct` (`D2`):** 100 * lawyers_n / deputies_total (computed for 1939/40 where SG 1942 p. 779 prints counts only; printed directly for 1899-1931)
- **`university_completed_pct` (`D2`):** 100 * university_completed_n / deputies_total (computed for 1939/40 where SG 1942 p. 779 prints counts only; printed directly for 1899-1931)
- **`primary_only_pct` (`D2`):** 100 * primary_only_n / deputies_total (computed for 1939/40 where SG 1942 p. 779 prints counts only; printed directly for 1899-1931)
