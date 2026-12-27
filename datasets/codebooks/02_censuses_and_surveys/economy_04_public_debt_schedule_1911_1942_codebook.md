# Per-Table Diplomatic Codebook: `economy_04_public_debt_schedule_1911_1942.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/economy_04_public_debt_schedule_1911_1942.csv`](../../02_censuses_and_surveys/economy_04_public_debt_schedule_1911_1942.csv) (`32` rows × `14` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 14. Положение на държавнитѣ дългове
- **Printed Title (FR):** 14. Situation de la dette publique
- **Source Volume / Pages:** SG_1942_p684-687_pdf706-709
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `debt_class` | string | `nominal` | `structural_key` | Външни дългове / Вѫтрешни дългове (Консолидирани / Неконсолидирани) | Dettes extérieures / Dettes intérieures (Dettes consolidées / non consolidées) | Debt classification section (external/internal, consolidated/unconsolidated) | — | — | 0 | `external_consolidated`, `external_unconsolidated`, `internal_consolidated` |
| 2 | `loan_name` | string | `nominal` | `structural_key` | Наименование на дълговетѣ | Désignation des dettes | Designation/name of debt or loan | — | — | 0 | `State Loan 6% 1892`, `State Loan 5% 1902`, `State Loan 5% 1904` |
| 3 | `currency` | string | `nominal` | `structural_key` | Монета | Monnaie | Currency of denomination | — | — | 0 | `gold_francs`, `french_francs`, `paper_rubles` |
| 4 | `nominal_original_1000` | integer | `scale` | `printed_primary` | Първоначална сума (хиляди единици отъ съответната валута) | Valeur nominale (milliers d'unités du change correspondant) | Original nominal value (thousand units of corresponding currency) | — | — | 5 | `124963`, `106000`, `99980` |
| 5 | `balance_1911_jan1_1000` | integer | `scale` | `printed_primary` | Положение на дълговетѣ на 1 януарий 1911: Остатъкъ (хиляди единици отъ съответната валута) | Situation de la dette publique au 1-er janvier 1911: Solde (milliers d'unités du change correspondant) | Balance/remainder of debt on 1 January 1911 (thousand units of corresponding currency) | — | — | 0 | `86768`, `101605`, `97117` |
| 6 | `balance_1939_jan1_1000` | integer | `scale` | `printed_primary` | Положение на дълговетѣ на 1 януарий 1939: Остатъкъ (хиляди единици отъ съответната валута) | Situation de la dette publique au 1-er janvier 1939: Solde (milliers d'unités du change correspondant) | Balance/remainder of debt on 1 January 1939 (thousand units of corresponding currency) | — | — | 2 | `6772`, `81212`, `79019` |
| 7 | `balance_1940_jan1_1000` | integer | `scale` | `printed_primary` | Положение на дълговетѣ на 1 януарий 1940: Остатъкъ (хиляди единици отъ съответната валута) | Situation de la dette publique au 1-er janvier 1940: Solde (milliers d'unités du change correspondant) | Balance/remainder of debt on 1 January 1940 (thousand units of corresponding currency) | — | — | 2 | `6765`, `81200`, `79011` |
| 8 | `balance_1941_jan1_1000` | integer | `scale` | `printed_primary` | Положение на дълговетѣ на 1 януарий 1941: Остатъкъ (хиляди единици отъ съответната валута) | Situation de la dette publique au 1-er janvier 1941: Solde (milliers d'unités du change correspondant) | Balance/remainder of debt on 1 January 1941 (thousand units of corresponding currency) | — | — | 2 | `6765`, `81192`, `79005` |
| 9 | `balance_1942_jan1_1000` | integer | `scale` | `printed_primary` | Положение на дълговетѣ на 1 януарий 1942: Остатъкъ (хиляди единици отъ съответната валута) | Situation de la dette publique au 1-er janvier 1942: Solde (milliers d'unités du change correspondant) | Balance/remainder of debt on 1 January 1942 (thousand units of corresponding currency) | — | — | 2 | `6765`, `81189`, `78999` |
| 10 | `balance_1942_jun30_orig_1000` | integer | `scale` | `printed_primary` | Остатъкъ на 30. VI. 1942: въ съответна монета (хиляди единици) | Solde au 30. VI. 1942: en monnaie correspondante (milliers d'unités) | Balance on 30 June 1942 in corresponding currency (thousand units) | — | — | 0 | `6765`, `81189`, `78999` |
| 11 | `balance_1942_jun30_gold_fr_1000` | integer | `scale` | `printed_primary` | Остатъкъ на 30. VI. 1942: въ златни франка (хиляди единици) | Solde au 30. VI. 1942: en fr. or / en francs-or (milliers d'unités) | Balance on 30 June 1942 in gold francs (thousand gold francs) | — | — | 0 | `3247`, `74510`, `73430` |
| 12 | `balance_1942_jun30_leva_1000` | integer | `scale` | `printed_primary` | Остатъкъ на 30. VI. 1942: въ лева (хиляди единици) | Solde au 30. VI. 1942: en leva (milliers d'unités) | Balance on 30 June 1942 in leva (thousand leva) | — | — | 0 | `86729`, `1990090`, `1961233` |
| 13 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on p. 687 header date typo | — | — | 15 | `p.687 header prints '30.VI.1...` |
| 14 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, pages, and PDF page reference | — | — | 0 | `SG_1942_p684-687_pdf706-709` |
