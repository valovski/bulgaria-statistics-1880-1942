/* ==========================================================================
   Methodological Guard Engine, Layer 02 WEIGHT BY Rules & Original Quirks
   Kingdom of Bulgaria Statistical Yearbooks Archive (1880-1942, v7.2.0)
   ========================================================================== */

/* All 8 documented primary-source print quirks (preserved verbatim) + wage_worker_idx1929_calc */
export const PRINT_QUIRKS = [
  {
    id: "quirk_hh1",
    file: "02_structural_crosstabs_surveys/households_01_size_by_class_1934.csv",
    source: "1942_Г34, p. 33",
    en: "Original print quirk preserved verbatim: transport/worker hh_size=8 is printed as 336 (total sum 1,284,943) vs. 386 implied by printed column total 1,284,993 (confirmed at 350 DPI).",
    bg: "Оригинална печатна особеност (запазена автентично): транспорт/работници с 8 члена е отпечатано 336 (общ сбор 1 284 943) срещу 386 по отпечатания общ сбор 1 284 993 (проверено при 350 DPI).",
    de: "Original-Druckabweichung (unverändert bewahrt): Transport/Arbeiter hh_size=8 ist als 336 gedruckt (Gesamtsumme 1.284.943) statt 386 laut gedruckter Gesamtsumme 1.284.993 (bei 350 DPI bestätigt)."
  },
  {
    id: "quirk_hb1",
    file: "02_structural_crosstabs_surveys/households_03_budgets_by_class_1927_1928.csv",
    source: "1931_Г23, p. 346",
    en: "Two original print quirks preserved verbatim in Civil Servants 60–72k leva bracket: inc_main_occ_head printed as 33,875 (vs. 38,875 implied by cols b/c, +5,000) and exp_food printed as 24,933 (vs. 24,983, +50).",
    bg: "Две оригинални печатни особености (запазени автентично) при чиновници 60–72 хил. лв.: inc_main_occ_head е отпечатано 33 875 (срещу 38 875, +5 000), а exp_food е 24 933 (срещу 24 983, +50).",
    de: "Zwei Original-Druckabweichungen (Beamte 60–72 Tsd. Lewa): inc_main_occ_head als 33.875 gedruckt (statt 38.875, +5.000) und exp_food als 24.933 (statt 24.983, +50)."
  },
  {
    id: "quirk_health",
    file: "01_national_time_series/tables/health_01_public_health_1936_1941.csv",
    source: "1942_Г34, p. 150",
    en: "Original print quirk preserved verbatim: 1939 feldshers sub-categories sum to 355 + 157 + 668 = 1,180 vs. printed total 1,190 (+10; confirmed at 360 DPI).",
    bg: "Оригинална печатна особеност (запазена автентично): за 1939 г. фелдшерите по категории дават 355 + 157 + 668 = 1 180 срещу отпечатано общо 1 190 (+10; проверено при 360 DPI).",
    de: "Original-Druckabweichung: 1939 ergeben die Feldscher-Unterkategorien 355 + 157 + 668 = 1.180 gegenüber der gedruckten Summe 1.190 (+10; bei 360 DPI bestätigt)."
  },
  {
    id: "quirk_press",
    file: "01_national_time_series/tables/culture_01_periodicals_press_1938_1941.csv",
    source: "1942_Г34, p. 767",
    en: "Original print quirk preserved verbatim: Table 4 (by region/residence) in 1939 sums to 392 magazines / 905 total vs. 393 / 906 in Tables 1–3 (1 magazine without regional assignment).",
    bg: "Оригинална печатна особеност: Таблица 4 (по области/местоживеене) за 1939 г. сумира 392 списания / 905 общо срещу 393 / 906 в Таблици 1–3 (1 списание без посочена област).",
    de: "Original-Druckabweichung: Tabelle 4 (nach Region/Wohnort) summiert sich 1939 auf 392 Zeitschriften / 905 gesamt statt 393 / 906 in Tabellen 1–3 (1 Zeitschrift ohne Regionszuordnung)."
  },
  {
    id: "quirk_theaters",
    file: "01_national_time_series/tables/culture_03_theaters_1937_1942.csv",
    source: "1942_Г34, p. 769",
    en: "Original print quirk preserved verbatim: 1941/42 theater rows sum to 24 vs. printed ensemble total 22 (all 16 other numeric columns sum identically).",
    bg: "Оригинална печатна особеност: за сезон 1941/42 г. редовете за брой театри сумират 24 срещу отпечатано общо 22 (всички останали 16 числови колони съвпадат точно).",
    de: "Original-Druckabweichung: In der Spielzeit 1941/42 summieren sich die Theaterzeilen auf 24 gegenüber der gedruckten Gesamtzahl 22 (alle 16 übrigen Spalten stimmen exakt)."
  },
  {
    id: "quirk_cinemas",
    file: "03_subnational_regions/culture_02_cinemas_by_region_1939_1941.csv",
    source: "1942_Г34, p. 770",
    en: "Original print quirk preserved verbatim: 1939 silent (29) + sound (10,480) = 10,509 vs. printed total 10,524 (15 unclassified films).",
    bg: "Оригинална печатна особеност: за 1939 г. неми (29) + звукови (10 480) = 10 509 срещу отпечатано общо 10 524 (15 некласифицирани филма).",
    de: "Original-Druckabweichung: 1939 ergeben Stummfilme (29) + Tonfilme (10.480) = 10.509 gegenüber der gedruckten Summe 10.524 (15 unklassifizierte Filme)."
  },
  {
    id: "quirk_intl",
    file: "04_international_context/intl_01_vital_stats_41_countries_1935_1939.csv",
    source: "1941_Г33, p. 833",
    en: "Original print quirk preserved verbatim: British India 1937 births − deaths = 3,275,882 vs. printed natural increase 3,276,082 (+200). Minor original print quirks also noted in Portugal 1938 and New Zealand 1939.",
    bg: "Оригинална печатна особеност: Британска Индия 1937 г.: раждания − умирания = 3 275 882 срещу отпечатан прираст 3 276 082 (+200). Дребни оригинални печатни особености и при Португалия 1938 и Нова Зеландия 1939.",
    de: "Original-Druckabweichung: Britisch-Indien 1937: Geburten − Sterbefälle = 3.275.882 vs. gedruckt 3.276.082 (+200). Kleinere Originalabweichungen auch bei Portugal 1938 und Neuseeland 1939."
  },
  {
    id: "quirk_wage_calc",
    file: "01_national_time_series/tables/economy_01_wages_1895_1941.csv",
    source: "1942_Г34, p. 427",
    en: "Sole paired *_calc vs. *_printed variable in v7.2.0: for 1933, the original Yearbook printed an inverted digit '6' as 96.3 instead of 40.16 / 60.57 × 100 = 66.3. Both columns are preserved in economy_01_wages_1895_1941.csv; the Master Panel, SPSS, and Gapminder exclusively use wage_worker_idx1929_calc (66.3).",
    bg: "Единствената двойка *_calc спрямо *_printed във v7.2.0: за 1933 г. оригиналът отпечатва обърната шестица 96.3 вместо 40.16 / 60.57 × 100 = 66.3. Двете колони се пазят в economy_01_wages_1895_1941.csv; Master Panel, SPSS и Gapminder ползват единствено wage_worker_idx1929_calc (66.3).",
    de: "Einzige gepaarte *_calc- vs. *_printed-Variable in v7.2.0: Für 1933 druckte das Originaljahrbuch eine umgedrehte Ziffer als 96,3 statt 40,16 / 60,57 × 100 = 66,3. Beide Spalten sind in economy_01_wages_1895_1941.csv erhalten; Master-Panel, SPSS und Gapminder verwenden ausschließlich wage_worker_idx1929_calc (66,3)."
  }
];

/* Reusable trilingual methodological warning definitions */
export const WARNING_DEFS = {
  territorial_regimes: {
    level: "info",
    en: "Territorial boundary discontinuities (territory_code 1–6): State area changed six times between 1881 and 1942 (97,985 → 96,346 → 111,837 → 114,425 → 103,146 → 110,842 km²). Prefer relative rates (per 1,000 / per capita / %) when comparing across regime shifts.",
    bg: "Смени на държавните граници (territory_code 1–6): Територията се променя 6 пъти между 1881 и 1942 г. (97 985 → 96 346 → 111 837 → 114 425 → 103 146 → 110 842 кв. км). При сравнения през границите предпочитайте относителни показатели (‰, %, на глава).",
    de: "Territoriale Grenzverschiebungen (territory_code 1–6): Das Staatsgebiet änderte sich zwischen 1881 und 1942 sechsmal (97.985 bis 114.425 km²). Für Regimevergleiche sollten relative Kennzahlen (je 1.000 / pro Kopf / %) bevorzugt werden."
  },
  wwii_territories: {
    level: "warn",
    en: "WWII territorial scope shift (flag_includes_wwii_territories = 1): 1941–1942 cultural, postal/telephone, radio, school, and prison figures include territories administered during WWII (Bitola, Skopje, Aegean Thrace), whereas demographic denominators cover 110,842 km² (flag = 0). Derived per-capita ratios in the Master Panel are intentionally masked to NA in 1941.",
    bg: "Обхват с новоприсъединените територии (flag_includes_wwii_territories = 1): Данните за 1941–1942 г. за култура, пощи/телефони, радио, училища и затвори включват новоадминистрираните земи (Битоля, Скопие, Беломорие), докато демографията покрива 110 842 кв. км (flag = 0). Производните на глава в Master Panel са умишлено маскирани до NA за 1941 г.",
    de: "WK-II-Gebietsumfang (flag_includes_wwii_territories = 1): Die Zahlen für 1941–1942 bei Kultur, Post/Telefon, Rundfunk, Schulen und Gefängnissen umfassen während des Zweiten Weltkriegs verwaltete Gebiete, während Bevölkerungsnenner 110.842 km² abdecken (flag = 0). Abgeleitete Pro-Kopf-Quoten sind 1941 bewusst als NA maskiert."
  },
  nominal_currency: {
    level: "warn",
    en: "Nominal leva series (flag_currency_regime 1–3): Spans Gold Lev (≤1915), ~26–27× WWI/post-WWI depreciation (1916–1923), and stabilized Lev (1924–1941, with WWII inflation from 1940). Do not compare nominal leva directly across 1915–1924; use Swiss Francs (*_chf) or real indices deflated by col_total_1929.",
    bg: "Номинални стойности в левове (flag_currency_regime 1–3): Обхващат златен лев (≤1915), ~26–27× следвоенна обезценка (1916–1923) и стабилизиран лев (1924–1941, с военна инфлация от 1940 г.). Не сравнявайте директно номинални левове през 1915–1924 г.; използвайте швейцарски франкове (*_chf) или реални индекси (col_total_1929).",
    de: "Nominale Lewa-Reihe (flag_currency_regime 1–3): Umfasst Gold-Lew (≤1915), ~26–27-fache Abwertung (1916–1923) und stabilisierten Lew (1924–1941, mit Kriegsinflation ab 1940). Nominale Werte nicht direkt über 1915–1924 vergleichen; nutzen Sie Schweizer Franken (*_chf) oder reale Indizes (col_total_1929)."
  },
  calendar_war_gaps: {
    level: "info",
    en: "Calendar reform & wartime gaps: 1916 had 352 days due to the Julian→Gregorian switch (flag_calendar_1916 = 1). Missing cells during 1913–1918/1922 denote uncollected wartime observations (NA ≠ 0; never impute empty cells as zero).",
    bg: "Календарна реформа и военни празнини: 1916 г. има 352 дни заради преминаването към Григорианския календар (flag_calendar_1916 = 1). Празните клетки през 1913–1918/1922 г. означават липса на отчитане (NA ≠ 0; не замествайте с нула).",
    de: "Kalenderreform & Kriegslücken: 1916 hatte wegen des Übergangs zum Gregorianischen Kalender 352 Tage (flag_calendar_1916 = 1). Leere Zellen 1913–1918/1922 markieren fehlende Erhebungen (NA ≠ 0; niemals als Null imputieren)."
  },
  strikes_ban: {
    level: "warn",
    en: "Political regime & censorship effect: Zero recorded strikes after 1936 reflect the post-May 1934 authoritarian ban on labor strikes rather than absence of labor conflict (verified zero in 1924).",
    bg: "Ефект на политическия режим: Нулевите стачки след 1936 г. отразяват авторитарната забрана на стачките след май 1934 г., а не липса на трудови конфликти (1924 г. е потвърдена нула).",
    de: "Regime- und Zensureffekt: Null gemeldete Streiks nach 1936 spiegeln das autoritäre Streikverbot nach Mai 1934 wider, nicht das Fehlen von Arbeitskonflikten (1924 ist eine bestätigte Null)."
  },
  crime_special_laws: {
    level: "warn",
    en: "Legal & judicial-lag shifts: Post-May 1934 expanded special laws (flag_post_1934_special_laws = 1) altered the scope of recorded convictions. Perpetration-year counts for 1939–1941 are right-censored due to court processing lag (flag_right_censored_perp = 1).",
    bg: "Законодателна промяна и съдебен лаг: Разширените извънредни закони след май 1934 г. (flag_post_1934_special_laws = 1) променят обхвата на осъжданията. Редът по година на извършване е дясно цензуриран за 1939–1941 г. заради съдебния лаг (flag_right_censored_perp = 1).",
    de: "Rechtsänderung & Verfahrensverzögerung: Erweiterte Sondergesetze ab Mai 1934 (flag_post_1934_special_laws = 1) veränderten den Erfassungsumfang. Tatjahr-Zahlen 1939–1941 sind durch Gerichtslaufzeiten rechtszensiert (flag_right_censored_perp = 1)."
  },
  suicides_shift_1926: {
    level: "warn",
    en: "Reporting definition shift (flag_attempts_reporting_shift_1926 = 1): From 1926 onward, registration of non-fatal suicide attempts was substantially expanded; combined suicide+attempt rates are discontinuous across 1925/1926. Prefer completed_suicide_rate_per1M for longitudinal continuity.",
    bg: "Промяна в регистрацията (flag_attempts_reporting_shift_1926 = 1): От 1926 г. обхватът на регистрираните нефатални опити за самоубийство е разширен. За дългосрочна съпоставимост предпочитайте completed_suicide_rate_per1M.",
    de: "Erfassungsänderung (flag_attempts_reporting_shift_1926 = 1): Ab 1926 wurde die Registrierung nicht-tödlicher Suizidversuche ausgeweitet. Für konsistente Zeitreihen sollte completed_suicide_rate_per1M verwendet werden."
  },
  divorces_orthodox: {
    level: "info",
    en: "Institutional scope: Divorce figures cover exclusively the Greek-Orthodox population adjudicated by ecclesiastical courts, not the total population of the Kingdom.",
    bg: "Институционален обхват: Данните за разводите обхващат единствено източноправославното население (разглеждано от духовните съдилища), а не цялото население на Царството.",
    de: "Institutioneller Umfang: Scheidungszahlen beziehen sich ausschließlich auf die griechisch-orthodoxe Bevölkerung (kirchliche Gerichte), nicht auf die Gesamtbevölkerung."
  },
  ethnicity_censorship: {
    level: "info",
    en: "Archival discontinuation & state categories: National ethnicity and religion census tables were removed from Yearbooks after 1938 (recovered here from 1931_Г23 and 1936_Г28). Categories reflect administrative state taxonomies (Desrosières, 1998; Hacking, 1990).",
    bg: "Отпадане след 1938 г. и държавни категории: Националните таблици по народност и вероизповедание отпадат от годишниците след 1938 г. (възстановени от 1931_Г23 и 1936_Г28). Класификациите отразяват държавни административни таксономии (Desrosières, 1998; Hacking, 1990).",
    de: "Archiv-Einstellung & staatliche Kategorien: Nationale Nationalitäten- und Religionstabellen entfielen ab 1938 (hier aus 1931_Г23 und 1936_Г28 rekonstruiert). Kategorien spiegeln staatliche Klassifikationen wider (Desrosières, 1998; Hacking, 1990)."
  },
  rice_paddy_1935: {
    level: "info",
    en: "Measurement change (flag_rice_paddy_from_1935 = 1): Rice yields in economy_03_crop_yields_1896_1940.csv shift to paddy (unhulled) basis from 1935 onward; wheat_primary_kgha uses winter wheat for 1903–1936 and combined wheat otherwise.",
    bg: "Промяна на дефиницията (flag_rice_paddy_from_1935 = 1): Добивите на ориз в economy_03 преминават към арпа (нелющен) от 1935 г.; wheat_primary_kgha използва зимна пшеница за 1903–1936 г. и общо в останалите години.",
    de: "Messänderung (flag_rice_paddy_from_1935 = 1): Reiserträge wechseln ab 1935 auf Rohreis-Basis; wheat_primary_kgha nutzt Winterweizen (1903–1936) und sonst kombinierten Weizen."
  },
  preliminary_data: {
    level: "info",
    en: "Preliminary observations (flag_preliminary = 1): Final year figures in Sofia University (1941/42) and Cooperatives (1941) were published as preliminary (* Предварителни данни) in the 1942 Yearbook.",
    bg: "Предварителни данни (flag_preliminary = 1): Последните години за Софийския университет (1941/42) и кооперациите (1941) са публикувани като предварителни в годишника за 1942 г.",
    de: "Vorläufige Daten (flag_preliminary = 1): Die letzten Jahreswerte für Universität Sofia (1941/42) und Genossenschaften (1941) wurden 1942 als vorläufig gekennzeichnet."
  },
  subnational_admin: {
    level: "warn",
    en: "Administrative regime break (May 1934): Layer 03 separates pre-1934 Okruzi (16 regions, okrug_1909_1933) from post-1934 Oblasti (7/8 regions, oblast_1934_1941). Always consult region_crosswalk_okruzi_to_oblasti.csv (e.g., Petrich Okrug split ~62% Sofia / ~38% Plovdiv).",
    bg: "Административна реформа (май 1934 г.): Слой 03 разделя 16-те окръга (okrug_1909_1933) от 7/8-те области (oblast_1934_1941). Използвайте моста region_crosswalk_okruzi_to_oblasti.csv (напр. Петрички окръг се разделя ~62% към Софийска и ~38% към Пловдивска област).",
    de: "Verwaltungsreform (Mai 1934): Schicht 03 trennt 16 Okruzi (okrug_1909_1933) von 7/8 Oblasti (oblast_1934_1941). Nutzen Sie region_crosswalk_okruzi_to_oblasti.csv für Längsschnitt-Harmonisierung."
  },
  ruse_denominator: {
    level: "warn",
    en: "Denominator hygiene (OBL_RUSE): Ruse Oblast was established in 1941 (incorporating Southern Dobrudzha) and therefore has no 1934 census baseline; 1934-based per-capita indicators are deliberately masked to NA for OBL_RUSE.",
    bg: "Хигиена на знаменателите (OBL_RUSE): Русенска област е създадена през 1941 г. (с Южна Добруджа) и няма преброителна база от 1934 г.; показателите на глава с база 1934 г. са умишлено маскирани до NA за OBL_RUSE.",
    de: "Nenner-Hygiene (OBL_RUSE): Die Oblast Ruse entstand 1941 (mit Süddobrudscha) und besitzt keine Zensusbasis von 1934; 1934-basierte Pro-Kopf-Raten sind für OBL_RUSE bewusst als NA maskiert."
  },
  okruzi_new_terr_factories: {
    level: "info",
    en: "Bracketed regional reporting (1931_Г23, p. 238): Mastanli, Pashmakli, and Petrich Okruzi are printed as a single combined total for encouraged factories (12 factories, 121 workers); individual okrug cells are left NA.",
    bg: "Комбиниран запис в оригинала (1931_Г23, стр. 238): За окръзите Мастанли, Пашмакли и Петрич насърчаваните фабрики са отпечатани общо (12 фабрики, 121 работници); индивидуалните редове са оставени NA.",
    de: "Zusammengefasste Regionalangabe (1931_Г23, S. 238): Für Mastanli, Paschmakli und Petritsch wurden geförderte Fabriken nur gemeinsam gedruckt (12 Fabriken, 121 Arbeiter); Einzelwerte bleiben NA."
  },
  secondary_intl: {
    level: "info",
    en: "Secondary compiled tier (League of Nations via GSB 1941_Г33, pp. 829–853): Extracted from the complete 1941 Yearbook because scanned printed pages 833–894 (Aperçu international) are absent from the NSI digital scan of 1942_Г34.",
    bg: "Вторични компилирани данни (Общество на народите чрез 1941_Г33, стр. 829–853): Извлечени от пълния том за 1941 г., тъй като сканираните стр. 833–894 (Международен преглед) липсват в дигиталното копие на 1942_Г34.",
    de: "Sekundäre Datenebene (Völkerbund via GSB 1941_Г33, S. 829–853): Aus dem vollständigen Jahrbuch 1941 entnommen, da die Druckseiten 833–894 (Aperçu international) im NSI-Scan von 1942_Г34 fehlen."
  },
  ecological_fallacy: {
    level: "info",
    en: "Aggregate data & ecological fallacy (Robinson, 1950): All tables report administrative aggregates or group means rather than individual microdata; aggregate correlations cannot establish individual-level causality.",
    bg: "Агрегирани данни и екологична заблуда (Robinson, 1950): Всички таблици съдържат административни агрегати или групови средни, а не индивидуални микроданни; агрегатните корелации не доказват индивидуална причинност.",
    de: "Aggregatdaten & ökologischer Fehlschluss (Robinson, 1950): Alle Tabellen enthalten Verwaltungsaggregate oder Gruppenmittelwerte, keine Individualdaten; Aggregatkorrelationen belegen keine Individualkausalität."
  },
  radio_1941_masked: {
    level: "warn",
    en: "Deliberately empty series (infra_radio_per_10k_pop): Masked to NA in 1941 because infra_radio_subs_n = 109,367 includes WWII newly administered territories while national population covers 110,842 km². See intl_04_radios_motor_vehicles_1936_1938.csv (Bulgaria 1938 = 7/1,000) or culture_01_radio_subscribers_class_1941.csv.",
    bg: "Умишлено маскиран ред (infra_radio_per_10k_pop): Оставено е NA през 1941 г., защото 109 367 радиоабонати включват новоприсъединените територии, а населението е за 110 842 кв. км. Вижте intl_04 (България 1938 = 7/1 000) или culture_01_radio_subscribers_class_1941.csv.",
    de: "Bewusst maskierte Reihe (infra_radio_per_10k_pop): Für 1941 als NA maskiert, da 109.367 Rundfunkteilnehmer WK-II-Gebiete einschließen, die Bevölkerung jedoch 110.842 km² abdeckt. Siehe intl_04 (Bulgarien 1938 = 7/1.000) oder culture_01_radio_subscribers_class_1941.csv."
  }
};

/* Determine active warnings for any Master Panel variable */
export function getMasterVarWarnings(varName) {
  const keys = [];
  if (!varName) return keys;
  keys.push("territorial_regimes");
  if (varName === "infra_radio_per_10k_pop") keys.push("radio_1941_masked");
  if (["cult_theater_attendance","cult_theater_perfs","cult_theater_rev_1000lv","cult_cinemas_n","cult_cinema_films_n","infra_post_stations","infra_letters_1000","infra_tel_subscribers","infra_telegrams_1000","infra_radio_subs_n","infra_tel_per_10k_pop","infra_letters_pc","edu_schools_total","edu_students_total","edu_teachers_total","edu_students_per_1000_pop"].includes(varName)) {
    keys.push("wwii_territories");
  }
  if (varName.includes("_lv") || varName.includes("leva") || varName.startsWith("wage_") || varName.startsWith("budget_exp_") || varName === "trade_imports_1000lv" || varName === "trade_exports_1000lv" || varName === "trade_balance_1000lv" || varName === "fin_protested_1000lv") {
    keys.push("nominal_currency");
  }
  if (varName === "wage_worker_idx1929_calc" || varName === "real_wage_worker_idx1929") {
    keys.push("quirk:quirk_wage_calc");
  }
  if (varName.startsWith("labor_strike")) keys.push("strikes_ban");
  if (varName.startsWith("crime_")) keys.push("crime_special_laws");
  if (varName.startsWith("suic") || varName.startsWith("attempt") || varName === "completed_suicide_rate_per1M") keys.push("suicides_shift_1926");
  if (varName.startsWith("divorce")) keys.push("divorces_orthodox");
  if (varName === "census_orthodox_pct" || varName === "census_bulgarian_pct") keys.push("ethnicity_censorship");
  if (varName === "health_feldshers_n") keys.push("quirk:quirk_health");
  if (varName.startsWith("cult_newspapers") || varName.startsWith("cult_magazines") || varName === "cult_periodicals_total") keys.push("quirk:quirk_press");
  if (varName.startsWith("cult_theater")) keys.push("quirk:quirk_theaters");
  if (varName.startsWith("cult_cinema")) keys.push("quirk:quirk_cinemas");
  if (varName.startsWith("uni_sofia") || varName.startsWith("coop_")) keys.push("preliminary_data");
  if (varName.startsWith("live_birth") || varName.startsWith("death") || varName.startsWith("marriage") || varName.startsWith("total_infant") || varName.startsWith("birth_rate") || varName.startsWith("edu_") || varName.endsWith("_kg_pc") || varName.endsWith("_L_pc")) {
    keys.push("calendar_war_gaps");
  }
  return [...new Set(keys)];
}

/* Determine active warnings for any of the 64 canonical CSV files */
export function getTableWarnings(relPath) {
  const keys = [];
  if (relPath.startsWith("01_national_time_series/")) {
    keys.push("territorial_regimes");
    if (relPath.includes("demography_02") || relPath.includes("demography_03") || relPath.includes("demography_04") || relPath.includes("economy_04") || relPath.includes("education_01b")) keys.push("calendar_war_gaps");
    if (relPath.includes("demography_05")) keys.push("suicides_shift_1926");
    if (relPath.includes("demography_06")) keys.push("divorces_orthodox");
    if (relPath.includes("economy_01_wages") || relPath.includes("economy_05") || relPath.includes("economy_06_") || relPath.includes("economy_08")) keys.push("nominal_currency");
    if (relPath.includes("economy_03")) keys.push("rice_paddy_1935");
    if (relPath.includes("labor_01")) keys.push("strikes_ban");
    if (relPath.includes("justice_01")) keys.push("crime_special_laws");
    if (relPath.includes("justice_02") || relPath.includes("infra_01") || relPath.includes("culture_03") || relPath.includes("education_01_schools")) keys.push("wwii_territories");
    if (relPath.includes("education_02") || relPath.includes("economy_07")) keys.push("preliminary_data");
  } else if (relPath.startsWith("02_structural_crosstabs_surveys/")) {
    if (relPath.includes("census_02") || relPath.includes("census_01b") || relPath.includes("justice_02")) keys.push("ethnicity_censorship");
    if (relPath.includes("households_03")) keys.push("nominal_currency");
    if (relPath.includes("culture_01_radio")) keys.push("wwii_territories");
  } else if (relPath.startsWith("03_subnational_regions/")) {
    keys.push("subnational_admin");
    if (relPath.includes("oblasti_03") || relPath.includes("oblasti_04")) keys.push("ruse_denominator");
    if (relPath.includes("oblasti_04")) keys.push("nominal_currency");
    if (relPath.includes("okruzi_03")) keys.push("okruzi_new_terr_factories");
    if (relPath.includes("culture_01_chitalishta") || relPath.includes("culture_02_cinemas")) keys.push("wwii_territories");
  } else if (relPath.startsWith("04_international_context/")) {
    keys.push("secondary_intl");
  }
  for (const q of PRINT_QUIRKS) {
    if (q.file === relPath) keys.push(`quirk:${q.id}`);
  }
  return [...new Set(keys)];
}

export function resolveWarning(key, lang) {
  if (key.startsWith("quirk:")) {
    const qid = key.slice(6);
    const q = PRINT_QUIRKS.find(x => x.id === qid);
    if (!q) return null;
    return { level: "quirk", text: `[${q.source}] ${q[lang] || q.en}` };
  }
  const w = WARNING_DEFS[key];
  if (!w) return null;
  return { level: w.level, text: w[lang] || w.en };
}

/* ==========================================================================
   Exact Layer 02 WEIGHT BY & Multi-Slice Rules (all 20 canonical CSVs)
   Verified against actual CSV headers on disk.
   ========================================================================== */
export const LAYER02_RULES = {
  "02_structural_crosstabs_surveys/census_01_literacy_1910_1934.csv": {
    mode: "weighted_freq",
    weightCol: "count",
    spssFile: "02_census_literacy_1910_1934.sav",
    spssWeightCol: "count",
    sliceCol: "age_scope",
    defaultSlice: "all_ages",
    yearCol: "census_year",
    defaultYear: "1934",
    dims: ["residence", "literacy_status", "sex"],
    defaultRow: "residence",
    defaultCol: "literacy_status",
    sliceNote: {
      en: "Mandatory slice guard: filter age_scope = 'all_ages' (or 'age_8plus' for 1934 only) so 1934 is never counted twice.",
      bg: "Задължителна защита: филтрирайте age_scope = 'all_ages' (или 'age_8plus' само за 1934 г.), за да не се брои 1934 г. два пъти.",
      de: "Pflichtfilter: age_scope = 'all_ages' (oder 'age_8plus' nur für 1934), um Doppelzählungen 1934 zu verhindern."
    }
  },
  "02_structural_crosstabs_surveys/households_01_size_by_class_1934.csv": {
    mode: "weighted_freq",
    weightCol: "count",
    spssFile: "02_households_size_by_class_1934.sav",
    spssWeightCol: "count",
    dims: ["class_position", "sector", "hh_size"],
    defaultRow: "class_position",
    defaultCol: "hh_size"
  },
  "02_structural_crosstabs_surveys/households_02_children_by_class_1934.csv": {
    mode: "weighted_freq",
    weightCol: "count",
    spssFile: "02_households_children_by_class_1934.sav",
    spssWeightCol: "count",
    dims: ["class_position", "sector", "children_under14"],
    defaultRow: "class_position",
    defaultCol: "children_under14"
  },
  "02_structural_crosstabs_surveys/culture_01_radio_subscribers_class_1941.csv": {
    mode: "weighted_freq",
    weightCol: "count",
    spssFile: "02_radio_subscribers_class_1941.sav",
    spssWeightCol: "count",
    dims: ["city_en", "social_class_en"],
    defaultRow: "city_en",
    defaultCol: "social_class_en"
  },
  "02_structural_crosstabs_surveys/demography_01_suicides_cause_residence_1941.csv": {
    mode: "weighted_freq",
    weightCol: "count",
    spssFile: "02_suicides_cause_residence_1941.sav",
    spssWeightCol: "count",
    sliceCol: "outcome",
    defaultSlice: "suicide",
    dims: ["cause", "residence", "sex"],
    defaultRow: "cause",
    defaultCol: "residence",
    sliceNote: {
      en: "Filter outcome = 'suicide' or 'attempt' to separate completed suicides from recorded attempts.",
      bg: "Филтрирайте outcome = 'suicide' или 'attempt', за да отделите завършените самоубийства от опитите.",
      de: "Filtern Sie nach outcome = 'suicide' oder 'attempt', um vollendete Suizide von Versuchen zu trennen."
    }
  },
  "02_structural_crosstabs_surveys/demography_02_suicides_cause_marital_1941.csv": {
    mode: "weighted_freq",
    weightCol: "count",
    spssFile: "02_suicides_cause_marital_1941.sav",
    spssWeightCol: "count",
    sliceCol: "outcome",
    defaultSlice: "suicide",
    dims: ["cause", "marital_status", "sex"],
    defaultRow: "cause",
    defaultCol: "marital_status",
    sliceNote: {
      en: "Filter outcome = 'suicide' or 'attempt' to separate completed suicides from recorded attempts.",
      bg: "Филтрирайте outcome = 'suicide' или 'attempt', за да отделите завършените самоубийства от опитите.",
      de: "Filtern Sie nach outcome = 'suicide' oder 'attempt', um vollendete Suizide von Versuchen zu trennen."
    }
  },
  "02_structural_crosstabs_surveys/housing_01_buildings_1910_1934.csv": {
    mode: "weighted_freq",
    weightCol: "count",
    spssFile: "02_buildings_1910_1934.sav",
    spssWeightCol: "count",
    yearCol: "census_year",
    defaultYear: "1934",
    dims: ["usage_group", "type_en", "residence"],
    defaultRow: "type_en",
    defaultCol: "residence"
  },
  "02_structural_crosstabs_surveys/justice_01_convicted_occupation_1941.csv": {
    mode: "weighted_freq",
    weightCol: "count",
    spssFile: "02_convicted_occupation_1941.sav",
    spssWeightCol: "count",
    dims: ["occupation", "crime_group", "law_type", "sex"],
    defaultRow: "occupation",
    defaultCol: "crime_group"
  },
  "02_structural_crosstabs_surveys/justice_02_convicted_nationality_1941.csv": {
    mode: "weighted_freq",
    weightCol: "count",
    spssFile: "02_convicted_nationality_1941.sav",
    spssWeightCol: "count",
    dims: ["nationality", "crime_group", "law_type", "sex"],
    defaultRow: "nationality",
    defaultCol: "crime_group"
  },
  "02_structural_crosstabs_surveys/labor_01_artisans_census_1936.csv": {
    mode: "weighted_freq",
    weightCol: "count",
    spssFile: "02_artisans_census_1936.sav",
    spssWeightCol: "count",
    sliceCol: "dimension",
    defaultSlice: "education",
    dims: ["category_en", "sex"],
    defaultRow: "category_en",
    defaultCol: "sex",
    sliceNote: {
      en: "Mandatory slice guard: both 'education' and 'nationality' sum to N = 71,823 artisans; select exactly one dimension.",
      bg: "Задължителна защита: и 'education', и 'nationality' дават общо N = 71 823 занаятчии; избирайте само едно измерение.",
      de: "Pflichtfilter: Sowohl 'education' als auch 'nationality' summieren sich auf N = 71.823 Handwerker; wählen Sie genau eine Dimension."
    }
  },
  "02_structural_crosstabs_surveys/labor_02_private_employees_1936.csv": {
    mode: "weighted_freq",
    weightCol: "count",
    spssFile: "02_private_employees_1936.sav",
    spssWeightCol: "count",
    dims: ["role_en", "education_en", "sex"],
    defaultRow: "role_en",
    defaultCol: "education_en"
  },
  "02_structural_crosstabs_surveys/politics_01_parliament_elite_1939_1940.csv": {
    mode: "weighted_freq",
    weightCol: "count",
    spssFile: "02_parliament_elite_1939_1940.sav",
    spssWeightCol: "count",
    sliceCol: "dimension",
    defaultSlice: "occupation",
    dims: ["category", "status", "region"],
    defaultRow: "category",
    defaultCol: "status",
    sliceNote: {
      en: "Mandatory slice guard: select one dimension ('occupation', 'education', or 'age') to prevent double-counting deputies and candidates.",
      bg: "Задължителна защита: изберете едно измерение ('occupation', 'education' или 'age'), за да не се броят кандидатите и депутатите многократно.",
      de: "Pflichtfilter: Wählen Sie genau eine Dimension ('occupation', 'education' oder 'age'), um Doppelzählungen zu vermeiden."
    }
  },
  "02_structural_crosstabs_surveys/politics_02_parliament_elites_1899_1931.csv": {
    mode: "weighted_freq",
    weightCol: "count",
    spssFile: "02_parliament_elites_1899_1931.sav",
    spssWeightCol: "seats_or_count",
    sliceCol: "dimension",
    defaultSlice: "profession",
    dims: ["category", "assembly", "year"],
    defaultRow: "category",
    defaultCol: "assembly",
    sliceNote: {
      en: "Mandatory slice guard: select one dimension ('profession', 'education', or 'party'). Note: CSV weight column is 'count' (in SPSS .sav: 'seats_or_count').",
      bg: "Задължителна защита: изберете едно измерение ('profession', 'education' или 'party'). Бележка: в CSV колоната е 'count' (в SPSS .sav: 'seats_or_count').",
      de: "Pflichtfilter: Wählen Sie genau eine Dimension ('profession', 'education' oder 'party'). Hinweis: CSV-Spalte heißt 'count' (in SPSS .sav: 'seats_or_count')."
    }
  },
  "02_structural_crosstabs_surveys/census_02_ethnicity_religion_1887_1926.csv": {
    mode: "weighted_freq",
    weightCol: "total",
    spssFile: "02_census_ethnicity_religion_1887_1926.sav",
    spssWeightCol: "total",
    sliceCol: "classification",
    defaultSlice: "religion",
    dims: ["category_en", "census_year"],
    defaultRow: "category_en",
    defaultCol: "census_year",
    sliceNote: {
      en: "Mandatory slice guard: filter classification = 'religion' (1887–1926) OR 'nationality' (1910–1926). Uses 'total' population column (also has urban/rural/male/female).",
      bg: "Задължителна защита: филтрирайте classification = 'religion' (1887–1926) ИЛИ 'nationality' (1910–1926). Използва колоната 'total' (има и urban/rural/male/female).",
      de: "Pflichtfilter: Filtern Sie nach classification = 'religion' (1887–1926) ODER 'nationality' (1910–1926). Verwendet die Spalte 'total'."
    }
  },
  "02_structural_crosstabs_surveys/census_03_age_urbanization_1880_1934.csv": {
    mode: "weighted_freq",
    weightCol: "grand_total",
    spssFile: "02_census_age_urbanization_1880_1934.sav",
    spssWeightCol: "grand_total",
    sliceCol: "section",
    defaultSlice: "age_pyramid",
    dims: ["category_code", "census_year"],
    defaultRow: "category_code",
    defaultCol: "census_year",
    sliceNote: {
      en: "Mandatory slice guard: filter section = 'age_pyramid' (1910–1934) OR 'urbanization' (1880–1934). Uses 'grand_total'.",
      bg: "Задължителна защита: филтрирайте section = 'age_pyramid' (1910–1934) ИЛИ 'urbanization' (1880–1934). Използва 'grand_total'.",
      de: "Pflichtfilter: Filtern Sie nach section = 'age_pyramid' (1910–1934) ODER 'urbanization' (1880–1934). Verwendet 'grand_total'."
    }
  },
  /* Non-frequency / pre-aggregated summary tables (WEIGHT BY count disabled by design) */
  "02_structural_crosstabs_surveys/households_03_budgets_by_class_1927_1928.csv": {
    mode: "non_weightable",
    spssFile: "02_household_budgets_by_class_1927_1928.sav",
    reason: {
      en: "Stores average leva per household (avg_per_household_lv) across income brackets and budget sides (income/expenditure, regular/extraordinary/totals). Do not apply WEIGHT BY count; only weight by n_households when averaging across brackets.",
      bg: "Съхранява средни суми в левове на домакинство (avg_per_household_lv) по доходни групи и бюджетни раздели. Не прилагайте WEIGHT BY count; използвайте WEIGHT BY n_households само при осредняване между групи.",
      de: "Enthält durchschnittliche Lewa pro Haushalt (avg_per_household_lv) nach Einkommensgruppen. Kein WEIGHT BY count anwenden; WEIGHT BY n_households nur beim Mitteln über Gruppen."
    }
  },
  "02_structural_crosstabs_surveys/economy_01_land_inequality_farms_1934.csv": {
    mode: "non_weightable",
    spssFile: "02_land_inequality_farms_1934.sav",
    reason: {
      en: "Grouped distribution across 16 farm-size brackets × urban/rural (N = 884,869 farms; Land Gini = 0.4587) with paired counts (farms_n, parcels_n) and areas (total_area_dca). Analyze directly as a grouped distribution (see Lorenz chart in Regional & International tab).",
      bg: "Групирано разпределение по 16 класа размер на стопанствата × град/село (N = 884 869; Джини = 0.4587) с брой стопанства и площ в декари. Анализира се директно като групирано разпределение.",
      de: "Gruppierte Verteilung über 16 Betriebsgrößenklassen × Stadt/Land (N = 884.869 Betriebe; Land-Gini = 0,4587). Direkt als gruppierte Verteilung auswerten."
    }
  },
  "02_structural_crosstabs_surveys/justice_03_convicted_recidivism_1941.csv": {
    mode: "non_weightable",
    spssFile: "02_convicted_recidivism_1941.sav",
    reason: {
      en: "Stores pre-aggregated totals (total_convicted, recidivists) and recidivism_pct by sex × law_type × crime_group. Analyze directly rather than applying WEIGHT BY count.",
      bg: "Съхранява вече агрегирани суми (total_convicted, recidivists) и recidivism_pct по пол × вид закон × група престъпления. Анализира се директно.",
      de: "Enthält bereits aggregierte Summen (total_convicted, recidivists) und Prozentanteile (recidivism_pct). Direkt analysieren."
    }
  },
  "02_structural_crosstabs_surveys/census_01b_literacy_by_nationality_1910_1926.csv": {
    mode: "non_weightable",
    spssFile: "02_census_literacy_nationality_1910_1926.sav",
    reason: {
      en: "Wide summary table containing both literate counts and official literacy percentages (%) across 11 nationalities × sex × urban/rural (1910, 1920, 1926). Inspect directly or view its interactive chart in the Regional & International tab.",
      bg: "Широка обобщена таблица с брой грамотни и официални проценти грамотност (%) по 11 народности × пол × град/село (1910, 1920, 1926). Разгледайте директно или чрез графиката в раздел „Регионални и международни“.",
      de: "Breite Übersichtstabelle mit Literaten-Zahlen und offiziellen Alphabetisierungsraten (%) für 11 Nationalitäten × Geschlecht × Stadt/Land (1910–1926)."
    }
  },
  "02_structural_crosstabs_surveys/politics_03_parliament_elites_harmonized_1899_1940.csv": {
    mode: "non_weightable",
    spssFile: "02_parliament_elites_harmonized_1899_1940.sav",
    reason: {
      en: "Wide harmonized summary across 16 National Assemblies (1899–1940) storing both deputy counts and percentage shares (farmers, lawyers, university, primary-only). Analyze directly as a time series of assemblies.",
      bg: "Широка хармонизирана таблица за 16 Народни събрания (1899–1940) с брой депутати и дялове (%) по професия и образование. Анализира се директно.",
      de: "Breite harmonisierte Übersicht über 16 Nationalversammlungen (1899–1940) mit Mandatszahlen und Prozentanteilen."
    }
  }
};

/* Explicit measurement scales & canonical ordering for Layer 02 variables (Stevens / Agresti) */
export const VAR_SCALES = {
  // Ordinal variables with explicit rank order (excluding missing/unspecified codes from ordinal pairs)
  hh_size: { scale: "ordinal", order: ["1","2","3","4","5","6","7","8","9","10","11+"], exclude: [] },
  children_under14: { scale: "ordinal", order: ["0","1","2","3","4","5","6+"], exclude: [] },
  education_en: {
    scale: "ordinal",
    order: ["Illiterate","Primary incomplete","Primary complete","Secondary incomplete","Secondary complete","Higher incomplete","Higher complete"],
    exclude: ["Unspecified"]
  },
  census_year: { scale: "ordinal", order: ["1880","1884","1887","1892","1900","1905","1910","1920","1926","1934"], exclude: [] },
  year: { scale: "ordinal", order: null, exclude: [] }, // numeric chronological
  assembly: { scale: "ordinal", order: ["X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI","XXII","XXIII","XXIV","XXV"], exclude: [] },
  // Nominal variables (all other categorical Layer 02 variables default to nominal)
  residence: { scale: "nominal" },
  literacy_status: { scale: "nominal" },
  sex: { scale: "nominal" },
  class_position: { scale: "nominal" },
  sector: { scale: "nominal" },
  city_en: { scale: "nominal" },
  social_class_en: { scale: "nominal" },
  cause: { scale: "nominal" },
  marital_status: { scale: "nominal" },
  usage_group: { scale: "nominal" },
  type_en: { scale: "nominal" },
  occupation: { scale: "nominal" },
  crime_group: { scale: "nominal" },
  law_type: { scale: "nominal" },
  nationality: { scale: "nominal" },
  role_en: { scale: "nominal" },
  category_en: { scale: "nominal" },
  category: { scale: "nominal" },
  status: { scale: "nominal" },
  region: { scale: "nominal" },
  category_code: { scale: "nominal" }
};

export function getVarScale(varName, tablePath = "", sliceVal = "") {
  if (varName === "category_code" && tablePath.includes("census_03_age_urbanization")) {
    if (sliceVal === "age_pyramid") {
      return {
        scale: "ordinal",
        order: ["00_04","05_09","10_14","15_19","20_24","25_29","30_34","35_39","40_44","45_49","50_54","55_59","60_64","65_69","70_74","75_79","80_84","85_89","90_plus"],
        exclude: ["unspecified"]
      };
    }
    return { scale: "nominal" };
  }
  if (varName === "category_en" && tablePath.includes("labor_01_artisans_census_1936") && sliceVal === "education") {
    return {
      scale: "ordinal",
      order: ["Illiterate","Primary incomplete","Primary complete","Secondary incomplete","Secondary complete","Higher incomplete","Higher complete"],
      exclude: ["Unspecified"]
    };
  }
  if (varName === "category" && tablePath.includes("politics_01_parliament_elite_1939_1940")) {
    if (sliceVal === "age") {
      return { scale: "ordinal", order: ["30-34","35-39","40-44","45-49","50-54","55-59","60-64","65-69","70+"], exclude: [] };
    }
    if (sliceVal === "education") {
      return {
        scale: "ordinal",
        order: ["primary_completed","progymnasium_incomplete","progymnasium_completed","secondary_incomplete","secondary_completed","semi_higher_completed","university_incomplete","university_completed"],
        exclude: []
      };
    }
  }
  return VAR_SCALES[varName] || { scale: "nominal" };
}

/* Strictly neutral, academic curated views (zero editorializing) */
export const ANALYTICAL_VIEWS = [
  {
    id: "demographic_transition",
    tab: "explorer",
    var1: "birth_rate_per1000",
    var2: "death_rate_per1000",
    start: 1890,
    end: 1941,
    title: {
      en: "Demographic Transition: Crude Birth & Death Rates (1890–1941)",
      bg: "Демографски преход: раждаемост и смъртност (1890–1941)",
      de: "Demografischer Übergang: Geburten- und Sterbeziffern (1890–1941)"
    },
    desc: {
      en: "National crude birth and death rates per 1,000 inhabitants across five territorial regimes, wartime registration shifts (1913–1919), and the interwar fertility decline.",
      bg: "Национални коефициенти на раждаемост и смъртност на 1 000 души през пет териториални режима, военните години (1913–1919) и междувоенния спад на плодовитостта.",
      de: "Nationale rohe Geburten- und Sterbeziffern je 1.000 Einwohner über fünf Territorialregime, Kriegsperioden (1913–1919) und den Fertilitätsrückgang der Zwischenkriegszeit."
    },
    source: "1942_Г34, pp. 92–93"
  },
  {
    id: "trade_chf",
    tab: "explorer",
    var1: "trade_exports_chf_pc",
    var2: "trade_imports_chf_pc",
    start: 1891,
    end: 1941,
    title: {
      en: "Foreign Trade in Constant Currency: Swiss Francs per Capita (1891–1941)",
      bg: "Външна търговия в стабилна валута: швейцарски франкове на глава (1891–1941)",
      de: "Außenhandel in konstanter Währung: Schweizer Franken pro Kopf (1891–1941)"
    },
    desc: {
      en: "Inflation-free longitudinal series of Bulgarian exports and imports per capita in Swiss francs, avoiding post-WWI nominal lev depreciation distortions.",
      bg: "Освободен от инфлация лонгитюден ред на износа и вноса на глава в швейцарски франкове, без изкривяванията на следвоенната обезценка на лева.",
      de: "Inflationsfreie Längsschnittreihe bulgarischer Exporte und Importe pro Kopf in Schweizer Franken ohne Verzerrungen durch die Nachkriegsabwertung des Lew."
    },
    source: "1942_Г34, pp. 21, 513"
  },
  {
    id: "budget_composition",
    tab: "explorer",
    var1: "budget_war_pct_reg",
    var2: "budget_edu_pct_reg",
    start: 1914,
    end: 1941,
    title: {
      en: "Regular State Budget Composition: Defense & Public Education (1914, 1936–1941)",
      bg: "Структура на редовния държавен бюджет: Война и Просвещение (1914, 1936–1941)",
      de: "Zusammensetzung des regulären Staatshaushalts: Militär & Bildung (1914, 1936–1941)"
    },
    desc: {
      en: "Shares of the Ministry of War and Ministry of Public Education in regular state expenditures paid (note 1915–1935 gap in the 1942 retrospective table).",
      bg: "Дялове на Министерство на войната и Министерство на народното просвещение в изплатените редовни държавни разходи (с празнина 1915–1935 г. в оригиналната таблица).",
      de: "Anteile des Kriegs- und Bildungsministeriums an den regulären Staatsausgaben (Lücke 1915–1935 in der retrospektiven Tabelle von 1942)."
    },
    source: "1942_Г34, pp. 664–665"
  },
  {
    id: "oblasti_dispersion",
    tab: "compare",
    sub: "oblasti",
    xCol: "doctors_per_10k_pop",
    yCol: "turnover_tax_1940_lv_pc",
    title: {
      en: "Subnational Dispersion Across Post-1934 Oblasti (1934–1941)",
      bg: "Регионална диференциация по области след 1934 г. (1934–1941)",
      de: "Subnationale Streuung nach Oblasti nach 1934 (1934–1941)"
    },
    desc: {
      en: "Per-capita commercial turnover tax (1940) and physicians per 10,000 inhabitants (1941) across the seven pre-1941 Oblasti (OBL_RUSE masked NA for 1934-based denominators).",
      bg: "Данък върху оборота на глава (1940) и лекари на 10 000 души (1941) по седемте предвоенни области (OBL_RUSE е маскирана NA за 1934-базираните знаменатели).",
      de: "Umsatzsteuer pro Kopf (1940) und Ärzte je 10.000 Einwohner (1941) in den sieben Vorkriegs-Oblasti (OBL_RUSE für 1934-Nenner als NA maskiert)."
    },
    source: "1936_Г28, pp. 18–19; 1942_Г34, pp. 150, 667"
  },
  {
    id: "literacy_nationality",
    tab: "compare",
    sub: "struct",
    structKey: "literacy_nat",
    title: {
      en: "Literacy Rates by Nationality & Sex (1910–1926 Censuses)",
      bg: "Грамотност по народност и пол (преброявания 1910–1926)",
      de: "Alphabetisierungsraten nach Nationalität & Geschlecht (1910–1926)"
    },
    desc: {
      en: "Official literacy percentages across 11 census nationalities disaggregated by sex and urban/rural residence (recovered from 1936_Г28, p. 30).",
      bg: "Официални проценти на грамотност по 11 преброителни народности, пол и град/село (извлечени от 1936_Г28, стр. 30).",
      de: "Offizielle Alphabetisierungsanteile für 11 Zensus-Nationalitäten nach Geschlecht und Stadt/Land (aus 1936_Г28, S. 30)."
    },
    source: "1936_Г28, p. 30"
  },
  {
    id: "parliament_composition",
    tab: "compare",
    sub: "struct",
    structKey: "parliament",
    title: {
      en: "Parliamentary Occupational & Educational Composition (1899–1940)",
      bg: "Професионален и образователен състав на Народното събрание (1899–1940)",
      de: "Berufs- und Bildungsstruktur der Nationalversammlung (1899–1940)"
    },
    desc: {
      en: "Harmonized shares of farmers, lawyers, and university-educated deputies across 16 Ordinary National Assemblies (X–XXV ONA).",
      bg: "Хармонизирани дялове на земеделци, адвокати и депутати с висше образование в 16 Обикновени народни събрания (X–XXV ОНС).",
      de: "Harmonisierte Anteile von Landwirten, Juristen und Hochschulabsolventen über 16 Ordentliche Nationalversammlungen (X.–XXV. ONV)."
    },
    source: "1931_Г23, pp. 453–454; 1942_Г34, p. 779"
  }
];
