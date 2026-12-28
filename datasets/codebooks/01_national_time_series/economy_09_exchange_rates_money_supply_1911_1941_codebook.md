# Per-Table Diplomatic Codebook: `economy_09_exchange_rates_money_supply_1911_1941.csv`

- **Primary CSV:** [`datasets/01_national_time_series/tables/economy_09_exchange_rates_money_supply_1911_1941.csv`](../../01_national_time_series/tables/economy_09_exchange_rates_money_supply_1911_1941.csv) (`31` rows × `19` columns)
- **Layer:** `01_national_time_series`
- **Printed Title (BG):** 2. Банкноти и монети въ обращение въ края на всѣки месецъ (p.605); 5. Размѣненъ курсъ на лева спрямо чуждитѣ валути по години (Българска народна банка — срѣденъ курсъ продава — девизи —) (p.606-607)
- **Printed Title (FR):** 2. Billets de banque et monnaies en circulation à la fin de chaque mois (p.605); 5. Cours de change du lev par rapport aux devises étrangères, par années (Banque Nationale de Bulgarie — cours moyen de vente — devises) (p.606-607)
- **Source Volume / Pages:** SG_1942_p605-607_pdf627-629
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `year` | integer | `scale` | `structural_key` | Години | Années | Year | — | — | 0 | `1911`, `1912`, `1913` |
| 2 | `banknotes_dec_1000_lv` | integer | `scale` | `printed_primary` | Дек. (хиляди лева) — Банкноти | Décembre (milliers de leva) — Billets de banque | Banknotes in circulation at end of December (thousand leva) | — | — | 5 | `110788`, `1492768`, `2298619` |
| 3 | `coins_dec_1000_lv` | integer | `scale` | `printed_primary` | Монети -> Дек. (хиляди лева) | Monnaies -> Décembre (milliers de leva) | Coins in circulation at end of December (thousand leva) | — | — | 17 | `136434`, `150735`, `233153` |
| 4 | `currency_total_dec_1000_lv` | integer | `scale` | `curator_derived` | Дек. (хиляди лева) — [Всичко, below crop on p.605] | Décembre (milliers de leva) — [Total, below crop on p.605] | Total currency in circulation at year-end (1,000 leva, derived sum) | **D1:** banknotes_dec_1000_lv + coins_dec_1000_lv (SG 1942 p. 605 Table 2 prints Banknotes and Coins separately) | — | 17 | `4309451`, `3759378`, `3528667` |
| 5 | `fx_gbp_1_lv` | numeric | `scale` | `printed_agg_rate` | Англия — 1 лира | Angleterre — 1 livre sterling | BNB average selling exchange rate (devises): England, 1 pound sterling (leva) | — | — | 0 | `25.4`, `26.2`, `27.9` |
| 6 | `fx_bel_100_lv` | numeric | `scale` | `printed_agg_rate` | Белгия — 100 франка / белги | Belgique — 100 francs belges | BNB average selling exchange rate (devises): Belgium, 100 francs / belgas (leva) | — | — | 4 | `100.0`, `100.1`, `102.8` |
| 7 | `fx_rm_100_lv` | numeric | `scale` | `printed_agg_rate` | Германия — 100 зл. марки / reichsmarks | Allemagne — 100 reichsmarks | BNB average selling exchange rate (devises): Germany, 100 gold marks / reichsmarks (leva) | — | — | 0 | `123.9`, `127.9`, `136.3` |
| 8 | `fx_grd_100_lv` | numeric | `scale` | `printed_agg_rate` | Гърция — 100 драхми | Grèce — 100 drachmes | BNB average selling exchange rate (devises): Greece, 100 drachmas (leva) | — | — | 0 | `100.9`, `101.0`, `104.7` |
| 9 | `fx_itl_100_lv` | numeric | `scale` | `printed_agg_rate` | Италия — 100 лирети | Italie — 100 lirettes | BNB average selling exchange rate (devises): Italy, 100 lire (leva) | — | — | 0 | `99.9`, `101.9`, `109.2` |
| 10 | `fx_ron_100_lv` | numeric | `scale` | `printed_agg_rate` | Ромъния — 100 леи | Roumanie — 100 lei | BNB average selling exchange rate (devises): Romania, 100 lei (leva) | — | — | 9 | `134.5`, `129.5`, `103.4` |
| 11 | `fx_usd_1_lv` | numeric | `scale` | `printed_agg_rate` | Съединени-щати — 1 доларъ | Etats-Unis — 1 dollar | BNB average selling exchange rate (devises): United States, 1 dollar (leva) | — | — | 2 | `5.4`, `5.7`, `6.8` |
| 12 | `fx_try_1_lv` | numeric | `scale` | `printed_agg_rate` | Турция — 1 лира | Turquie — 1 livre turque | BNB average selling exchange rate (devises): Turkey, 1 Turkish lira (leva) | — | — | 0 | `23.1`, `23.8`, `25.2` |
| 13 | `fx_frf_100_lv` | numeric | `scale` | `printed_agg_rate` | Франция — 100 франка | France — 100 francs | BNB average selling exchange rate (devises): France, 100 francs (leva) | — | — | 0 | `100.4`, `100.5`, `103.5` |
| 14 | `fx_nlg_100_lv` | numeric | `scale` | `printed_agg_rate` | Холандия — 100 флорини | Hollande — 100 florins | BNB average selling exchange rate (devises): Netherlands, 100 florins (leva) | — | — | 0 | `209.9`, `210.7`, `216.0` |
| 15 | `fx_sek_100_lv` | numeric | `scale` | `printed_agg_rate` | Швеция — 100 крони | Suède — 100 couronnes | BNB average selling exchange rate (devises): Sweden, 100 kronor (leva) | — | — | 4 | `183.8`, `204.1`, `265.8` |
| 16 | `fx_chf_100_lv` | numeric | `scale` | `printed_agg_rate` | Швейцария — 100 франка | Suisse — 100 francs | BNB average selling exchange rate (devises): Switzerland, 100 francs (leva) | — | — | 0 | `100.4`, `100.6`, `103.5` |
| 17 | `fx_yud_100_lv` | numeric | `scale` | `printed_agg_rate` | Югославия — 100 динара | Yougoslavie — 100 dinars | BNB average selling exchange rate (devises): Yugoslavia, 100 dinars (leva) | — | — | 9 | `229.4`, `248.2`, `205.5` |
| 18 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator source note | — | — | 28 | `German Reichsmark rate refle...`, `Belgium quoted per 100 Belgi...`, `Legal gold stabilization of ...` |
| 19 | `source_ref` | string | `nominal` | `structural_key` | — | — | Curator source page reference | — | — | 0 | `SG_1942_p605-607_pdf627-629` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`currency_total_dec_1000_lv` (`D1`):** banknotes_dec_1000_lv + coins_dec_1000_lv (SG 1942 p. 605 Table 2 prints Banknotes and Coins separately)
