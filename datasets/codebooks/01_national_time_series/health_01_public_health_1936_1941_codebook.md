# Per-Table Diplomatic Codebook: `health_01_public_health_1936_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/health_01_public_health_1936_1941.csv`](../../01_national_time_series/tables/health_01_public_health_1936_1941.csv) (`6` rows × `34` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 1. Здравни служби и аптеки въ края на 1941 година по области (p.142; 1936-1941 time series from Table 2 below crop); 3. Заболѣли и умрѣли отъ остри заразни болести (p.143); 7. Лѣчебни и профилактични заведения и институти презъ 1940 година (p.150)
- **Printed Title (FR):** 1. Services hygiéniques et pharmacies à la fin de 1941, par régions administratives (p.142); 3. Malades et décédés à la suite de maladies contagieuses aiguës (p.143); 7. Etablissements médicaux et prophylactiques et instituts en 1940 (p.150)
- **Source Volume / Pages:** 1942_G34_p142_143_150
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | — | 0 | `1936`, `1937`, `1938` |
| 2 | `doctors_state` | integer | `scale` | `printed_primary` | Медицински лѣкари -> на служба -> държавна | Médecins -> au service -> de l'Etat | Doctors: state (number) | — | — | 0 | `1395`, `1376`, `1468` |
| 3 | `doctors_municipal` | integer | `scale` | `printed_primary` | Медицински лѣкари -> на служба -> общинска | Médecins -> au service -> communal | Doctors: municipal (number) | — | — | 0 | `221`, `233`, `246` |
| 4 | `doctors_private` | integer | `scale` | `printed_primary` | Медицински лѣкари -> на частна практика* | Médecins -> en pratique privée* | Doctors: private (number) | — | — | 0 | `1193`, `1336`, `1384` |
| 5 | `doctors_total` | integer | `scale` | `printed_primary` | Медицински лѣкари -> всичко | Médecins -> total | Doctors: total (number) | — | — | 0 | `2809`, `2945`, `3098` |
| 6 | `dentists_total` | integer | `scale` | `printed_primary` | Зѫболѣкари | Dentistes | Dentists: total (number) | — | — | 0 | `1042`, `1105`, `1163` |
| 7 | `feldshers_state` | integer | `scale` | `printed_primary` | Медицински фелдшери -> на служба -> държавна | Aides-médecins -> au service -> de l'Etat | Feldshers (medical assistants): state (number) | — | — | 0 | `525`, `495`, `471` |
| 8 | `feldshers_municipal` | integer | `scale` | `printed_primary` | Медицински фелдшери -> на служба -> общинска | Aides-médecins -> au service -> communal | Feldshers (medical assistants): municipal (number) | — | — | 0 | `179`, `208`, `182` |
| 9 | `feldshers_private` | integer | `scale` | `printed_primary` | Медицински фелдшери -> на частна практика* | Aides-médecins -> en pratique privée* | Feldshers (medical assistants): private (number) | — | — | 0 | `537`, `544`, `540` |
| 10 | `feldshers_total` | integer | `scale` | `printed_primary` | Медицински фелдшери -> всичко | Aides-médecins -> total | Feldshers (medical assistants): total (number) | — | — | 0 | `1241`, `1247`, `1193` |
| 11 | `midwives_state` | integer | `scale` | `printed_primary` | Акушерки -> на служба -> държавна | Sages-femmes -> au service -> de l'Etat | Midwives: state (number) | — | — | 0 | `174`, `167`, `192` |
| 12 | `midwives_municipal` | integer | `scale` | `printed_primary` | Акушерки -> на служба -> общинска | Sages-femmes -> au service -> communal | Midwives: municipal (number) | — | — | 0 | `209`, `248`, `267` |
| 13 | `midwives_private` | integer | `scale` | `printed_primary` | Акушерки -> на частна практика* | Sages-femmes -> en pratique privée* | Midwives: private (number) | — | — | 0 | `494`, `522`, `466` |
| 14 | `midwives_total` | integer | `scale` | `printed_primary` | Акушерки -> всичко | Sages-femmes -> total | Midwives: total (number) | — | — | 0 | `877`, `937`, `925` |
| 15 | `tb_beds_total` | integer | `scale` | `curator_derived` | [Tuberculosis beds time series on p.150 / adjacent page] | [Tuberculosis beds time series on p.150 / adjacent page] | Tuberculosis beds across sanatoria, wards and climatic stations: total (derived sum) | **D1:** Sum of the 5 printed tuberculosis bed columns on SG 1942 p. 142 Table 2 (state + private pulmonary sanatoria + surgical TB sanatoria + hospital TB wards + climatic stations) | — | 1 | `2377`, `2479`, `2471` |
| 16 | `cases_typhus` | integer | `scale` | `printed_primary` | Заболѣли -> Петнисть тифъ | Malades -> Typhus exanthématique | Cases of acute contagious diseases: exanthematic typhus (number) | — | — | 0 | `207`, `160`, `91` |
| 17 | `cases_typhoid_paratyphoid` | integer | `scale` | `printed_primary` | Заболѣли -> Коременъ тифъ и паратифъ | Malades -> Fièvre typhoïde et paratyphoïde | Cases of acute contagious diseases: typhoid fever and paratyphoid (number) | — | — | 0 | `7128`, `4509`, `2911` |
| 18 | `cases_diphtheria` | integer | `scale` | `printed_primary` | Заболѣли -> Дифтерия | Malades -> Diphtérie | Cases of acute contagious diseases: diphtheria (number) | — | — | 0 | `10025`, `9208`, `5728` |
| 19 | `cases_scarlet_fever` | integer | `scale` | `printed_primary` | Заболѣли -> Скарлатина | Malades -> Scarlatine | Cases of acute contagious diseases: scarlet fever (number) | — | — | 0 | `2956`, `3831`, `4056` |
| 20 | `cases_dysentery` | integer | `scale` | `printed_primary` | Заболѣли -> Дизентерия | Malades -> Dysenterie | Cases of acute contagious diseases: dysentery (number) | — | — | 0 | `235`, `1955`, `1466` |
| 21 | `cases_measles` | integer | `scale` | `printed_primary` | Заболѣли -> Брусница | Malades -> Rougeole | Cases of acute contagious diseases: measles (number) | — | — | 0 | `9073`, `11340`, `5858` |
| 22 | `cases_whooping_cough` | integer | `scale` | `printed_primary` | Заболѣли -> Лоша кашлица | Malades -> Coqueluche | Cases of acute contagious diseases: whooping cough (number) | — | — | 0 | `4537`, `4618`, `5908` |
| 23 | `cases_anthrax` | integer | `scale` | `printed_primary` | Заболѣли -> Синя пѫпка | Malades -> Pustule maligne | Cases of acute contagious diseases: malignant pustule / anthrax (number) | — | — | 0 | `909`, `837`, `995` |
| 24 | `cases_8_contagious_total` | integer | `scale` | `curator_derived` | — | — | Curator-derived sum of cases across the 8 acute contagious diseases in Table 3 (no total column printed) | **D1:** Sum of printed cases across the 8 acute contagious diseases tabulated in the yearbook panel | — | 0 | `35070`, `36458`, `27013` |
| 25 | `deaths_typhus` | integer | `scale` | `printed_primary` | Умрѣли -> Петнисть тифъ | Décédés -> Typhus exanthématique | Deaths from acute contagious diseases: exanthematic typhus (number) | — | — | 0 | `25`, `17`, `12` |
| 26 | `deaths_typhoid_paratyphoid` | integer | `scale` | `printed_primary` | Умрѣли -> Коременъ тифъ и паратифъ | Décédés -> Fièvre typhoïde et paratyphoïde | Deaths from acute contagious diseases: typhoid fever and paratyphoid (number) | — | — | 0 | `566`, `359`, `252` |
| 27 | `deaths_diphtheria` | integer | `scale` | `printed_primary` | Умрѣли -> Дифтерия | Décédés -> Diphtérie | Deaths from acute contagious diseases: diphtheria (number) | — | — | 0 | `818`, `733`, `488` |
| 28 | `deaths_scarlet_fever` | integer | `scale` | `printed_primary` | Умрѣли -> Скарлатина | Décédés -> Scarlatine | Deaths from acute contagious diseases: scarlet fever (number) | — | — | 0 | `280`, `472`, `514` |
| 29 | `deaths_dysentery` | integer | `scale` | `printed_primary` | Умрѣли -> Дизентерия | Décédés -> Dysenterie | Deaths from acute contagious diseases: dysentery (number) | — | — | 0 | `50`, `228`, `168` |
| 30 | `deaths_measles` | integer | `scale` | `printed_primary` | Умрѣли -> Брусница | Décédés -> Rougeole | Deaths from acute contagious diseases: measles (number) | — | — | 0 | `52`, `46`, `41` |
| 31 | `deaths_whooping_cough` | integer | `scale` | `printed_primary` | Умрѣли -> Лоша кашлица | Décédés -> Coqueluche | Deaths from acute contagious diseases: whooping cough (number) | — | — | 0 | `223`, `166`, `283` |
| 32 | `deaths_anthrax` | integer | `scale` | `printed_primary` | Умрѣли -> Синя пѫпка | Décédés -> Pustule maligne | Deaths from acute contagious diseases: malignant pustule / anthrax (number) | — | — | 0 | `68`, `51`, `72` |
| 33 | `deaths_8_contagious_total` | integer | `scale` | `curator_derived` | — | — | Curator-derived sum of deaths across the 8 acute contagious diseases in Table 3 (no total column printed) | **D1:** Sum of printed deaths across the 8 acute contagious diseases tabulated in the yearbook panel | — | 0 | `2082`, `2072`, `1830` |
| 34 | `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | — | 0 | `1942_G34_p142_143_150` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`tb_beds_total` (`D1`):** Sum of the 5 printed tuberculosis bed columns on SG 1942 p. 142 Table 2 (state + private pulmonary sanatoria + surgical TB sanatoria + hospital TB wards + climatic stations)
- **`cases_8_contagious_total` (`D1`):** Sum of printed cases across the 8 acute contagious diseases tabulated in the yearbook panel
- **`deaths_8_contagious_total` (`D1`):** Sum of printed deaths across the 8 acute contagious diseases tabulated in the yearbook panel
