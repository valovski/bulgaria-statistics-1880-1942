# Verification and Audit Registry — DOI #1: Statistical Yearbooks of the Kingdom of Bulgaria (`1880–1942`, `v8.0.0-alpha.2`)

## 1. Why No Embedded NSI Page Scans Are Redistributed
To maintain strict licensing hygiene, offline HTML files containing embedded page-scan crops from the original NSI Digital Library PDFs are **never committed to public GitHub or Zenodo distributions**:

- The curator's **CC BY 4.0** license covers **only** the structured CSV/Excel/SPSS datasets, schemas, verification code, and documentation authored by the curator.
- Original scanned pages of the *Statistical Yearbooks of the Kingdom of Bulgaria (1909–1942)* remain official public publications of the National Statistical Institute of Bulgaria (`https://statlib.nsi.bg/bg`) and are **not** re-licensed under CC BY 4.0.
- Every CSV row carries an exact primary-source citation (volume, printed page, and PDF page), allowing any reviewer to open the exact original scan directly on `statlib.nsi.bg` via `catalog.csv`.

## 2. Three-Layer Public Verification Protocol
1. **Deterministic Arithmetic and Structural Verification (`../verify_all.py`):**
   - Executes **`3,400` independent arithmetic, horizontal/vertical sum, cross-table, and provenance checks** across all **`82` primary CSVs** (`0` errors; documented original primary-source print quirks preserved verbatim).
2. **Cross-Artifact Integrity Gate (`../audit_integrity.py`):**
   - Executes **`13,400+` automated checks** enforcing CSV hygiene, UNGEGN (2012) transliteration consistency, 1:1 CSV–`codebook_master.csv`–standalone codebook parity, 4-type `Origin` and D1–D4 derivation coverage, zero stub placeholders, loader path integrity, zero third-party scan leaks, and full LF `SHA256SUMS.txt` cryptographic verification (`0` errors).
3. **Reproducible Seeded Stratified Blind Visual Audit (`sample_blind_audit.py`):**
   - **Reproducible sampling script:** Run `python datasets/audit/sample_blind_audit.py --out audit_sample_seed2026_n150.csv` to deterministically reproduce the exact `n = 150` sampled primary cell coordinates (`seed = 2026`; **`450` pooled cells** across the three companion DOIs covering `60,848` eligible primary cells).
   - **Zero-leak sampling frame and exclusions:** Excludes derived summary panels (`master_panel`), boundary crosswalks, aggregate/total rows whenever non-total rows exist, all Type 3 curator-derived columns (`*_calc`, `trade_balance`, `surplus_deficit`, `enp`), all Type 4 structural/plotting keys (`period_midyear`, `year_end`, `children_up_to_14`, `hh_size`, `lower_leva`, `upper_leva`, flags, codes), and all Type 2 printed totals/rates/percentages/averages from Tier 1 (falling back to Tier 2 printed rates/averages *only* for tables whose published numeric columns contain no Tier 1 primary counts).
   - **Stratification (Bankier 1988 $\sqrt{N_h}$ power allocation):** Guarantees coverage across **100% of eligible primary CSVs (`80/80` tables, `N = 22,904` eligible cells: `70 L01 · 51 L02 · 18 L03 · 11 L04`)**, allocating remaining quota proportionally to $\sqrt{N_h}$ with deterministic largest-remainder tie-breaking and Python stdlib `random.Random(2026)`. Exact stratum sizes (`stratum_N`, `stratum_n`) are exported for Horvitz–Thompson population-weighted estimation.
   - **Archival zero-cell rule:** In printed NSI tables, a printed dash (`—` or `-`) in a numeric count cell denotes a true zero (`0`); matching `0` against a printed dash in that exact row and column counts as a verbatim match.
   - **Statistical precision:** Cell-level verbatim accuracy is reported with exact conservative **95% Clopper–Pearson binomial confidence intervals** (`[97.57%, 100.00%]` per DOI and `[99.18%, 100.00%]` pooled across all `450` cells at `0` errors) alongside the Horvitz–Thompson design-weighted estimate (and Korn–Graubard 1998 modified CI if any error occurs).
   - Prior to freezing `v8.0.0` on Zenodo, the completed pure-text audit log (`audit_sample_seed2026_n150.csv`, zero scan images) and verified benchmark will be committed to this directory.
