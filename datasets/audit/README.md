# Verification & Audit Registry (`datasets/audit/`, `v8.0.0`)

## Why No Embedded NSI Page Scans Are Redistributed in `v8.0.0`
Starting with **`v8.0.0`**, offline HTML files containing embedded page-scan crops from the original NSI Digital Library PDFs (`audit_01..07.html`, ~62.5 MB) have been **removed from the public GitHub/Zenodo distribution** to ensure strict licensing hygiene:

- The curator's **CC BY 4.0** license covers **only** the structured CSV datasets, schemas, verification code, and documentation authored by the curator.
- Original scanned pages of the *Statistical Yearbooks of the Kingdom of Bulgaria (1909–1942)* remain official public publications of the National Statistical Institute of Bulgaria (`https://statlib.nsi.bg/bg`; official state statistical acts under Bulgarian Copyright Act Art. 4 / Public Domain) and are **not** re-licensed under the curator's CC BY 4.0 claim.
- Every single CSV row carries an exact `source_ref` (volume, printed page, and PDF page), allowing any reviewer or researcher to open the exact original page directly on `statlib.nsi.bg` using `../../catalog.csv`.

## Two-Layer Public Verification Protocol (`v8.0.0`)
1. **Deterministic Verification (`../verify_all.py`):**
   - Executes **`3,401` independent arithmetic, horizontal/vertical sum, growth-rate, cross-table, denominator-hygiene, and provenance checks** across all **`82` canonical CSVs** and **`246` Master Panel variables** (`0` errors; `13` confirmed original primary-source print quirks preserved diplomatically).
   - Runs automatically on every commit via GitHub Actions CI (`.github/workflows/verify.yml`).
2. **Seeded Stratified Blind Visual Audit (`seed = 2026`, `n = 300` independent non-summing cells):**
   - Prior to final `v8.0.0` Zenodo minting, a reproducible seeded random sample (`seed = 2026`) of `n = 300` **independent, non-summing transcribed numeric cells** (strictly excluding formula-derived cells and reported separately from sum-locked cells) is audited manually by the curator against local 350 DPI source renders.
   - The resulting machine-readable audit log (`audit_sample_seed2026_n300.csv`) and benchmark summary (`sample size`, `cell-level exact-match accuracy + Clopper–Pearson 95% CI`, and `error profile`) will be committed to this directory as pure text/CSV (zero third-party images) prior to tagging `v8.0.0` on Zenodo.
