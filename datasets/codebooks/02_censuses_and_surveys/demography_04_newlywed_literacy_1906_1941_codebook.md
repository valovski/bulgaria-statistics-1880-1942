# Per-Table Diplomatic Codebook: `demography_04_newlywed_literacy_1906_1941.csv`

- **Primary CSV:** [`datasets/02_censuses_and_surveys/demography_04_newlywed_literacy_1906_1941.csv`](../../02_censuses_and_surveys/demography_04_newlywed_literacy_1906_1941.csv) (`12` rows × `14` columns)
- **Layer:** `02_censuses_and_surveys`
- **Printed Title (BG):** 10. Грамотность на встѫпилитѣ въ бракъ (заб.: таблицата е въ долната половина на стр. 104 / PDF 126; изрѣзката p1_0126.png показва само горната таблица 9)
- **Printed Title (FR):** 10. Instruction des nouveaux mariés (note: tableau situé dans la moitié inférieure de p. 104 / PDF 126; le recadrage p1_0126.png ne montre que le tableau 9 en haut)
- **Source Volume / Pages:** SG_1942_p104_pdf126
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `period` | string | `nominal` | `structural_key` | Срѣдно годишно | Moyennes annuelles | Annual averages / year (stub period) | — | — | 0 | `1906-1910`, `1926-1930`, `1936-1940` |
| 2 | `residence` | string | `nominal` | `structural_key` | Въ градоветѣ / Въ селата / Общо | Dans les villes / Dans les villages / Ensemble | Residence section: in towns, in villages, or total | — | — | 0 | `urban`, `rural`, `total` |
| 3 | `newlyweds_male` | integer | `scale` | `printed_primary` | Встѫпили въ бракъ лица: м | Nouveaux mariés: h | Persons entering marriage: males (count) | — | — | 0 | `7144`, `10115`, `11902` |
| 4 | `newlyweds_female` | integer | `scale` | `printed_primary` | Встѫпили въ бракъ лица: ж | Nouveaux mariés: f | Persons entering marriage: females (count) | — | — | 0 | `7144`, `10115`, `11902` |
| 5 | `newlyweds_total` | integer | `scale` | `printed_agg_rate` | Встѫпили въ бракъ лица: об | Nouveaux mariés: t | Persons entering marriage: total (count) | — | — | 0 | `14288`, `20230`, `23804` |
| 6 | `literate_male` | integer | `scale` | `printed_primary` | Отъ тѣхъ грамотни: м | Dont lettrés: h | Of whom literate: males (count) | — | — | 0 | `5554`, `8980`, `11246` |
| 7 | `literate_female` | integer | `scale` | `printed_primary` | Отъ тѣхъ грамотни: ж | Dont lettrés: f | Of whom literate: females (count) | — | — | 0 | `4532`, `8182`, `10880` |
| 8 | `literate_total` | integer | `scale` | `printed_agg_rate` | Отъ тѣхъ грамотни: об | Dont lettrés: t | Of whom literate: total (count) | — | — | 0 | `10086`, `17162`, `22126` |
| 9 | `literacy_pct_male` | numeric | `scale` | `printed_agg_rate` | На 100 отъ встѫпилитѣ въ бракъ сѫ грамотни: м | Proportion des lettrés pour 100 nouveaux mariés: h | Proportion of literate per 100 newlyweds: males (percent) | — | — | 0 | `77.7`, `88.8`, `94.5` |
| 10 | `literacy_pct_female` | numeric | `scale` | `printed_agg_rate` | На 100 отъ встѫпилитѣ въ бракъ сѫ грамотни: ж | Proportion des lettrés pour 100 nouveaux mariés: f | Proportion of literate per 100 newlyweds: females (percent) | — | — | 0 | `63.4`, `80.9`, `91.4` |
| 11 | `literacy_pct_total` | numeric | `scale` | `printed_agg_rate` | На 100 отъ встѫпилитѣ въ бракъ сѫ грамотни: об | Proportion des lettrés pour 100 nouveaux mariés: t | Proportion of literate per 100 newlyweds: total (percent) | — | — | 0 | `70.6`, `84.8`, `93.0` |
| 12 | `literate_women_per_100_literate_men` | numeric | `scale` | `printed_agg_rate` | Грамотни жени на 100 грамотни мѫже | Proportion des femmes lettrées pour 100 hommes lettrés | Literate women per 100 literate men | — | — | 0 | `81.6`, `91.1`, `96.7` |
| 13 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial note on multi-year averages | — | — | 3 | `Annual average for multi-yea...` |
| 14 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume, page, and PDF page reference | — | — | 0 | `SG_1942_p104_pdf126` |
