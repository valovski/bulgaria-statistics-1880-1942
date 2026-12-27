# Per-Table Diplomatic Codebook: `demography_04_infant_mortality_1912_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/demography_04_infant_mortality_1912_1941.csv`](../../01_national_time_series/tables/demography_04_infant_mortality_1912_1941.csv) (`60` rows × `17` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 7. Смъртность на живородени законни и незаконни деца на възрасть до 1 година
- **Printed Title (FR):** Mortalité d'enfants nés vivants légitimes et illégitimes de moins de 1 an
- **Source Volume / Pages:** SG_1942_p128_pdf150
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | Години / Периоди | Années / Périodes | Year / period | — | — | 0 | `1912`, `1923`, `1924` |
| 2 | `area_type` | string | `nominal` | `structural_key` | Въ градоветѣ; (Въ селата; Общо) | Dans les villes; (Dans les villages; Ensemble) | Area section: towns/cities, villages, or total | — | — | 0 | `rural`, `total`, `urban` |
| 3 | `legit_live_births` | integer | `scale` | `printed_primary` | Законни  /  Родени | Légitimes  /  Nés | Legitimate live births (number) | — | — | 0 | `157589`, `183583`, `25994` |
| 4 | `legit_deaths_under1m` | integer | `scale` | `printed_primary` | Законни  /  Умрѣли на възрасть до 1 мес.  /  брой | Légitimes  /  Décédés à l'âge jusqu'à 1 mois  /  nombre | Legitimate infants deceased at age up to 1 month (number) | — | — | 0 | `8057`, `9609`, `1552` |
| 5 | `legit_deaths_1m_to_1y` | integer | `scale` | `printed_primary` | Законни  /  Умрѣли на възрасть отъ 1 мес. до 1 год.  /  брой | Légitimes  /  Décédés à l'âge de 1 mois à 1 an  /  nombre | Legitimate infants deceased at age 1 month to 1 year (number) | — | — | 0 | `12559`, `14829`, `2270` |
| 6 | `legit_deaths_under1y` | integer | `scale` | `printed_agg_rate` | Законни  /  Умрѣли на възрасть до 1 год.  /  брой | Légitimes  /  Décédés à l'âge jusqu'à 1 an  /  nombre | Legitimate infants deceased at age up to 1 year (number) | — | — | 0 | `20616`, `24438`, `3822` |
| 7 | `legit_rate_under1m_per1000` | numeric | `scale` | `printed_agg_rate` | Законни  /  Умрѣли на възрасть до 1 мес.  /  на 1000 родени | Légitimes  /  Décédés à l'âge jusqu'à 1 mois  /  pour 1000 nés | Legitimate infants deceased up to 1 month per 1,000 births | — | — | 0 | `51.1`, `52.3`, `59.7` |
| 8 | `legit_rate_1m_to_1y_per1000surv` | numeric | `scale` | `printed_agg_rate` | Законни  /  Умрѣли на възрасть отъ 1 мес. до 1 год.  /  на 1000 преживѣли 1 месецъ | Légitimes  /  Décédés à l'âge de 1 mois à 1 an  /  pour 1000 ayant survécu un mois | Legitimate infants deceased at age 1 month to 1 year per 1,000 surviving 1 month | — | — | 0 | `84.0`, `85.2`, `92.9` |
| 9 | `legit_rate_under1y_per1000` | numeric | `scale` | `printed_agg_rate` | Законни  /  Умрѣли на възрасть до 1 год.  /  на 1000 родени | Légitimes  /  Décédés à l'âge jusqu'à 1 an  /  pour 1000 nés | Legitimate infants deceased up to 1 year per 1,000 births | — | — | 0 | `130.8`, `133.1`, `147.0` |
| 10 | `illegit_live_births` | integer | `scale` | `printed_primary` | Незаконни  /  Родени | Illégitimes  /  Nés | Illegitimate live births (number) | — | — | 0 | `797`, `1122`, `325` |
| 11 | `illegit_deaths_under1y` | integer | `scale` | `printed_primary` | Незаконни  /  Умрѣли на възрасть до 1 г.  /  брой | Illégitimes  /  Décédés à l'âge jusqu'à 1 an  /  nombre | Illegitimate infants deceased at age up to 1 year (number) | — | — | 0 | `109`, `151`, `42` |
| 12 | `illegit_rate_under1y_per1000` | numeric | `scale` | `printed_agg_rate` | Незаконни  /  Умрѣли на възрасть до 1 година на 1000 родени | Illégitimes  /  Enfants décédés à l'âge de moins de 1 an pour 1000 enfants nés | Illegitimate infants deceased at age under 1 year per 1,000 births | — | — | 0 | `136.8`, `134.6`, `129.2` |
| 13 | `total_live_births` | integer | `scale` | `curator_derived` | — | — | Curator-computed sum of legitimate and illegitimate live births | **D1:** legit_live_births + illegit_live_births | — | 0 | `158386`, `184705`, `26319` |
| 14 | `total_infant_deaths_under1y` | integer | `scale` | `curator_derived` | — | — | Curator-computed sum of legitimate and illegitimate deaths under age 1 year | **D1:** legit_deaths_under1y + illegit_deaths_under1y | — | 0 | `20725`, `24589`, `3864` |
| 15 | `total_infant_mortality_per1000` | numeric | `scale` | `curator_derived` | — | — | Curator-computed total infant deaths under 1 year per 1,000 total live births | **D2:** 1000 * total_infant_deaths_under1y / total_live_births | — | 0 | `130.85`, `133.13`, `146.81` |
| 16 | `illegit_birth_share_pct` | numeric | `scale` | `curator_derived` | — | — | Curator-computed percentage share of illegitimate births in total live births | **D2:** 100 * illegit_live_births / total_live_births | — | 0 | `0.5`, `0.61`, `1.23` |
| 17 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source yearbook page reference | — | — | 0 | `SG_1942_p128_pdf150` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`total_live_births` (`D1`):** legit_live_births + illegit_live_births
- **`total_infant_deaths_under1y` (`D1`):** legit_deaths_under1y + illegit_deaths_under1y
- **`total_infant_mortality_per1000` (`D2`):** 1000 * total_infant_deaths_under1y / total_live_births
- **`illegit_birth_share_pct` (`D2`):** 100 * illegit_live_births / total_live_births
