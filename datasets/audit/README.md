# Verification & Audit Registry (`datasets/audit/`, `v8.0.0`)

## Why No Embedded NSI Page Scans Are Redistributed in `v8.0.0`
Starting with **`v8.0.0`**, offline HTML files containing embedded page-scan crops from the original NSI Digital Library PDFs (`audit_01..07.html`, ~62.5 MB) were **removed from the public GitHub/Zenodo distribution** to ensure strict licensing hygiene:

- The curator's **CC BY 4.0** license covers **only** the structured CSV datasets, schemas, verification code, and documentation authored by the curator.
- Original scanned pages of the *Statistical Yearbooks of the Kingdom of Bulgaria (1909–1942)* remain official public publications of the National Statistical Institute of Bulgaria (`https://statlib.nsi.bg/bg`) and are **not** re-licensed under the curator's CC BY 4.0 claim.
- Every CSV row carries an exact `source_ref` (volume, printed page, and PDF page), allowing any reviewer or researcher to open the exact original page directly on `statlib.nsi.bg` using `../../catalog.csv`.

## Three-Layer Public Verification Protocol (`v8.0.0`)
1. **Deterministic Arithmetic & Structural Verification (`../verify_all.py`):**
   - Executes **`3,400` independent arithmetic, horizontal/vertical sum, growth-rate, cross-table, denominator-hygiene, and provenance checks** across all **`82` primary CSVs** and **`245` Master Panel variables** (`0` errors; `13` confirmed original primary-source print quirks preserved diplomatically).
2. **Cross-Artifact Integrity Gate (`../audit_integrity.py`):**
   - Executes **`4,640` automated checks** enforcing CSV hygiene, UNGEGN (2012) transliteration consistency, 1:1 `CODEBOOK.md` column coverage, zero dead pairs in regional/international Gapminder exports, loader path integrity, zero third-party scan leaks, and full `SHA256SUMS.txt` cryptographic verification (`0` errors).
   - Both `verify_all.py` and `audit_integrity.py` run automatically on every commit via GitHub Actions CI (`.github/workflows/verify.yml`).
3. **Reproducible Seeded Stratified Blind Visual Audit (`sample_blind_audit.py`):**
   - **Reproducible sampling script:** Run `python datasets/audit/sample_blind_audit.py --out audit_sample_seed2026_n300.csv` to deterministically reproduce the exact `n = 300` sampled cell coordinates (`seed = 2026`).
   - **Sampling frame & exclusions:** Excludes derived summary panels (`bulgaria_master_panel_1881_1942.csv`) and boundary crosswalks (`region_crosswalk_okruzi_to_oblasti.csv`); excludes aggregate/total rows (`Total`, `Kingdom Total`, `Общо`, `Ensemble`) whenever non-total rows exist; excludes derived/percentage/rate/flag/sum columns so every sampled cell is an independent, non-summing primary transcribed value (falling back to printed rates/indices only for tables whose published numeric columns are exclusively rates or indices).
   - **Stratification:** Guarantees a minimum floor (`2` cells) across all `80` eligible primary CSVs (`136` Layer 01 · `102` Layer 02 · `36` Layer 03 · `26` Layer 04), with remaining quota allocated proportionally to $\sqrt{N_i}$ (largest-remainder tie-breaking) and shuffled via Python stdlib `random.Random(2026)`.
   - **Archival zero-cell rule:** In printed NSI tables, a printed dash (`—` or `-`) in a numeric count cell denotes a true zero (`0`); matching `0` against a printed dash in that exact row and column counts as a verbatim match.
   - **Statistical precision:** Cell-level verbatim accuracy is reported with exact conservative **95% Clopper–Pearson binomial confidence intervals** (valid at `0` errors without normal-approximation distortion).
   - Prior to freezing `v8.0.0` on Zenodo, the completed pure-text audit log (`audit_sample_seed2026_n300.csv`, zero scan images) and exact Clopper–Pearson 95% CI benchmark will be committed to this directory.
