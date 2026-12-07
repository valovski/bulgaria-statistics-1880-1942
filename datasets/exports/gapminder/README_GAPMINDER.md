# Gapminder Tools Offline — User Guide (`v7.1.0`, 6 Datasets · 272 Indicators)

Every dataset in this folder is provided in **two ready-to-load formats**:

## Option A (Recommended — Full Indicator Descriptions & World Region Colors): Native DDF Folders (`ddf_with_descriptions/`)
Select **Charts → New chart → Your own data → DDF folder** and choose one of these **6 official Gapminder DDF packages** (verified with `ddfSchema`, full `ddf--concepts.csv` descriptions, and NSI source references):

1. `ddf_bulgaria_national/` — **Bulgaria National (`1881–1942`, 206 indicators):** demography, real Swiss-franc trade per capita, war-to-education budget ratio, doctors/10k, railways/1000km², telephones/10k, cooperatives %, education (`1912`, `1921–1942`), crime, and culture.
2. `ddf_international_41_countries/` — **41 Countries Modernization & Demography (`1926–1939`, 16 indicators + `World Region` color):** compare **`% Labor Force in Agriculture / Industry`**, **`Radios per 1,000`**, or **`Motor Vehicles per 1,000`** against **`Life Expectancy`**, **`Infant Mortality`**, or **`Birth Rate`**, sized by **`Population`** and colored by **`World Region`**.
3. `ddf_international_life_expectancy/` — **29 Countries Life Expectancy (`1870–1937`, 3 indicators).**
4. `ddf_subnational_16_okruzi/` — **16 Bulgarian Okruzi (`1909–1930`, 16 multidimensional indicators):** Population, Density, Growth %, Birth/Death Rates, **Orthodox Urban %**, **Agrarian Labor %**, **Avg Farm Size**, **Encouraged Factories per 100k**, **Local Fiscal Revenue per Capita**, **Chitalishta Members per 1,000**, **Divorces per 1,000 Marriages**, and **Crimes per 100k**.
5. `ddf_subnational_oblasti/` — **7/8 Bulgarian Oblasti (`1909–1941`, 19 multidimensional indicators):** includes **Final 1934 & 1926 Census Population**, Density, Growth %, **Turnover Tax per Capita** (Sofia `180.7` vs. Vratsa `11.1` leva in 1940), **Doctors/10k**, **Pharmacies/100k**, **Liberal Professionals/10k**, **Chitalishta/100k**, **Cinemas/100k**, **Voter Turnout %**, **Divorces/1000mar**, **Crimes/100k**, and harmonized vital rates.
6. `ddf_subnational_oblasti_annual_1937_1941/` — **5-Year Consecutive Annual Oblasti Panel (`1937–1941`, 12 indicators):** tracks annual commercial turnover tax (total & per capita), artisan & liberal-profession taxpayers, active chitalishta (`1939–41`), and cinemas (`1941`) year by year.

## Option B (Single-File Load — Clean Excel `.xlsx` & `csv/` Mirrors)
All **6 flat `.xlsx` files** in this folder (and plain UTF-8 LF no-BOM `.csv` mirrors in `csv/`) follow Gapminder's **"Time goes down"** layout (`Col 1 = Entity`, `Col 2 = YYYY`, `Col 3+ = 100% numeric`). Full indicator catalog in [`GAPMINDER_INDICATOR_DESCRIPTIONS.xlsx`](./GAPMINDER_INDICATOR_DESCRIPTIONS.xlsx) (272 indicators).
