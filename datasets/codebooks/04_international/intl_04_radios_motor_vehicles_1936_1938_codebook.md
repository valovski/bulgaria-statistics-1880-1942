# Per-Table Diplomatic Codebook: `intl_04_radios_motor_vehicles_1936_1938.csv`

- **Primary CSV:** [`datasets/04_international/intl_04_radios_motor_vehicles_1936_1938.csv`](../../04_international/intl_04_radios_motor_vehicles_1936_1938.csv) (`45` rows × `21` columns)
- **Layer:** `04_international`
- **Printed Title (BG):** 21. Радиоапарати (p.850); 23. Моторни превозни срѣдства (p.853)
- **Printed Title (FR):** 21. Appareils de radio (p.850); 23. Véhicules à moteurs (p.853)
- **Source Volume / Pages:** 1941_G33_p850_853
- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)

## Variable Dictionary (1:1 Diplomatic Column Mapping)

| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |
|---:|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | `region` | string | `nominal` | `structural_key` | — | — | Geographic macro-region name in English | — | — | 0 | `Americas`, `Oceania`, `Europe` |
| 2 | `country_code_iso3` | string | `nominal` | `structural_key` | — | — | ISO 3166-1 alpha-3 or sub-national country code | — | — | 0 | `ARG`, `AUS`, `AUT` |
| 3 | `country_bg` | string | `nominal` | `structural_key` | Държави | Pays | Country or territory name in Bulgarian | — | — | 0 | `Аржентина`, `Австралия`, `Австрия` |
| 4 | `country_en` | string | `nominal` | `structural_key` | — | — | Country or territory name in English | — | — | 0 | `Argentina`, `Australia`, `Austria` |
| 5 | `radios_1936` | numeric | `scale` | `printed_primary` | 1936 -> брой (p.850) | 1936 -> nombre (p.850) | Radio sets, 1936, number | — | — | 5 | `950000.0`, `887015.0`, `593815.0` |
| 6 | `radios_1937` | numeric | `scale` | `printed_primary` | 1937 -> брой (p.850) | 1937 -> nombre (p.850) | Radio sets, 1937, number | — | — | 6 | `1095000.0`, `1008595.0`, `619623.0` |
| 7 | `radios_1938` | numeric | `scale` | `printed_primary` | 1938 -> Брой (p.850) | 1938 -> Nombre (p.850) | Radio sets, 1938, number | — | — | 11 | `1100000.0`, `1102000.0`, `1126000.0` |
| 8 | `radios_per_1000_pop` | numeric | `scale` | `printed_agg_rate` | 1938 -> на 1000 жители (p.850) | 1938 -> pour 1000 habitants (p.850) | Radio sets per 1,000 inhabitants, 1938 | — | — | 5 | `91.0`, `161.0`, `92.0` |
| 9 | `automobiles_1937` | numeric | `scale` | `printed_primary` | 1937 -> Автомобили¹) (p.853) | 1937 -> Automobiles¹) (p.853) | Automobiles, 1937 | — | — | 11 | `211994.0`, `518165.0`, `145114.0` |
| 10 | `trucks_1937` | numeric | `scale` | `printed_primary` | 1937 -> Камиони (p.853) | 1937 -> Camions (p.853) | Trucks, 1937 | — | — | 11 | `55763.0`, `231966.0`, `75259.0` |
| 11 | `vehicles_total_1937` | numeric | `scale` | `printed_primary` | 1937 -> Всичко (p.853) | 1937 -> Total (p.853) | Total motor vehicles (automobiles plus trucks), 1937 | — | — | 11 | `267757.0`, `750131.0`, `220373.0` |
| 12 | `inhabitants_per_vehicle_1937` | numeric | `scale` | `printed_agg_rate` | 1937 -> Жители на автомобилъ (p.853) | 1937 -> Habitants par automobile (p.853) | Inhabitants per motor vehicle (automobile/truck), 1937 | — | — | 11 | `45.0`, `13.0`, `38.0` |
| 13 | `automobiles_1938` | numeric | `scale` | `printed_primary` | 1938 -> Автомобили¹) (p.853) | 1938 -> Automobiles¹) (p.853) | Automobiles, 1938 | — | — | 9 | `221396.0`, `578000.0`, `150681.0` |
| 14 | `trucks_1938` | numeric | `scale` | `printed_primary` | 1938 -> Камиони (p.853) | 1938 -> Camions (p.853) | Trucks, 1938 | — | — | 9 | `57871.0`, `221750.0`, `76226.0` |
| 15 | `vehicles_total_1938` | numeric | `scale` | `printed_primary` | 1938 -> Всичко (p.853) | 1938 -> Total (p.853) | Total motor vehicles (automobiles plus trucks), 1938 | — | — | 8 | `279267.0`, `799750.0`, `226907.0` |
| 16 | `inhabitants_per_vehicle_1938` | numeric | `scale` | `printed_agg_rate` | 1938 -> Жители на автомобилъ (p.853) | 1938 -> Habitants par automobile (p.853) | Inhabitants per motor vehicle (automobile/truck), 1938 | — | — | 8 | `46.0`, `9.0`, `37.0` |
| 17 | `vehicles_per_1000_pop_1938` | numeric | `scale` | `curator_derived` | — | — | Motor vehicles per 1,000 inhabitants, 1938 (derived as 1000 / inhabitants_per_vehicle_1938) | **D2:** 1000 / inhabitants_per_vehicle_1938 | — | 8 | `21.74`, `111.11`, `27.03` |
| 18 | `motorcycles_1938` | numeric | `scale` | `printed_primary` | 1938 -> Мотоциклети (p.853) | 1938 -> Motocyclettes (p.853) | Motorcycles, 1938 | — | — | 12 | `2000.0`, `80250.0`, `67946.0` |
| 19 | `data_tier` | string | `nominal` | `structural_key` | — | — | Source provenance and compilation tier label | — | — | 0 | `secondary_compiled (League o...` |
| 20 | `source_ref` | string | `nominal` | `structural_key` | — | — | Source volume and page reference string | — | — | 0 | `1941_G33_p850_853` |
| 21 | `source_note` | string | `nominal` | `structural_key` | — | — | Curator editorial and source footnote text | — | — | 37 | `per_1000 = 1937`, `1938 excl. Sudetenland`, `1938 incl. Austria & Sudeten...` |

## Curator-Derived Variables in This Table (4-Class Policy D1–D4)

The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:

- **`vehicles_per_1000_pop_1938` (`D2`):** 1000 / inhabitants_per_vehicle_1938
