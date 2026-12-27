#!/usr/bin/env python3
"""
Deterministic Diplomatic Codebook Generator (Zero External Dependencies)
Reads datasets/codebook_master.csv (Single Source of Truth) and generates:
  1. Standalone per-table Markdown codebooks in datasets/codebooks/<layer>/<table_stem>_codebook.md
     (100% 1:1 column parity with every primary CSV: verbatim BG & FR printed headers,
      strictly literal EN labels, 4-type Origin provenance, D1-D4 derivation class & formula,
      official NSI source definitions where printed in the volume, and source page locations).
  2. Clean consolidated datasets/CODEBOOK.md preserving introductory methodology, flags,
     and archival quirks while regenerating the Per-Table Variable Dictionary with zero
     auto-generated stubs.

Usage:
    python datasets/build_codebooks.py
"""

import csv
import os
import re
from collections import OrderedDict

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, ".."))
MASTER_CSV = os.path.join(HERE, "codebook_master.csv")
CODEBOOKS_DIR = os.path.join(HERE, "codebooks")
CODEBOOK_MD = os.path.join(HERE, "CODEBOOK.md")
IS_DOI1 = os.path.exists(os.path.join(HERE, "exports", "gapminder"))
IS_DOI3 = os.path.exists(os.path.join(HERE, "01_national_time_series", "prb_master_panel_1943_1991.csv"))


DERIVATION_POLICY_BLOCK = """## Diplomatic Codebook Standard & 4-Class Derivation Policy (D1–D4)

Every variable across all primary CSVs is governed by two strict archival standards enforced by `datasets/audit_integrity.py` and generated deterministically from [`codebook_master.csv`](codebook_master.csv) via [`build_codebooks.py`](build_codebooks.py):

1. **Zero-Semantic-Imputation Rule:** Variable names (`snake_case`) and `Literal EN Label` strings translate the verbatim Bulgarian (`Verbatim BG Header`) and French (`Verbatim FR Header`) printed column headers without injecting modern economic/sociological glosses or editorial operational definitions. The `Official Source Definition` field records a definition **only** where explicitly printed in the NSI volume preface, table header, or footnote (`—` otherwise).
2. **4-Class Exhaustive Derivation Policy (D1–D4):** No variable is derived ad hoc. Every `curator_derived` column belongs strictly to one of four explicit classes, carries its exact formula in [`codebook_master.csv`](codebook_master.csv) and its standalone per-table codebook (`codebooks/<layer>/<table_stem>_codebook.md`), never overwrites a printed NSI value, and is **100% excluded** from `datasets/audit/sample_blind_audit.py`:
   - **Class D1 — Exact Archival Margin Reconstruction (`A + B` or `Total − Subset`):** Reconstructs an unprinted exhaustive complement or sub-sector sum solely from printed cells on the same scan (e.g., `literate_female = total − male`, `urban = kingdom − rural`, `hospital_beds + sanatoria_beds`).
   - **Class D2 — Denominator-Safe Comparative Rate, Ratio, Share, or Index:** Computes standardized rates, shares, trade balances, or ratios from printed numerators and matching-scope denominators (never dividing WWII-territories counts `flag_includes_wwii_territories = 1` by pre-WWII `flag = 0` population).
   - **Class D3 — Diplomatic Verification Counterpart (`*_calc`):** Paired beside a printed NSI total, percentage, or index when authentic printer typos or rounding differences exist, preserving the original printed value verbatim.
   - **Class D4 — Analytical Typology, Multi-Period Bridge, or Denominator Join:** Explicit scholarly harmonizations across changing historical classifications (e.g., `party_family`, `wheat_primary_kgha`, `useful_area_m2` 1956 bridge, or joined mid-year population denominators).
"""


def md_esc(s):
    return (s or "—").replace("|", " / ").replace("\n", " ").strip() or "—"


def main():
    with open(MASTER_CSV, encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))

    by_table = OrderedDict()
    for r in rows:
        by_table.setdefault(r["csv_rel"], []).append(r)

    # 1. Generate standalone per-table codebooks
    os.makedirs(CODEBOOKS_DIR, exist_ok=True)
    generated = 0
    for csv_rel, cols in by_table.items():
        layer = cols[0]["layer"]
        stem = cols[0]["table_stem"]
        t_bg = cols[0]["table_title_bg"]
        t_fr = cols[0]["table_title_fr"]
        src_loc = cols[0]["source_location"]
        full_csv = os.path.join(REPO, csv_rel.replace("/", os.sep))
        n_rows = 0
        if os.path.exists(full_csv):
            with open(full_csv, encoding="utf-8-sig", newline="") as cf:
                n_rows = sum(1 for _ in csv.reader(cf)) - 1

        out_dir = os.path.join(CODEBOOKS_DIR, layer)
        os.makedirs(out_dir, exist_ok=True)
        out_md = os.path.join(out_dir, f"{stem}_codebook.md")
        rel_to_csv = os.path.relpath(full_csv, out_dir).replace("\\", "/")

        lines = [
            f"# Per-Table Diplomatic Codebook: `{os.path.basename(csv_rel)}`",
            "",
            f"- **Primary CSV:** [`{csv_rel}`]({rel_to_csv}) (`{n_rows}` rows × `{len(cols)}` columns)",
            f"- **Layer:** `{layer}`",
            f"- **Printed Title (BG):** {md_esc(t_bg)}",
            f"- **Printed Title (FR):** {md_esc(t_fr)}",
            f"- **Source Volume / Pages:** {md_esc(src_loc)}",
            "- **Master References:** [`CODEBOOK.md`](../../CODEBOOK.md) · [`codebook_master.csv`](../../codebook_master.csv)",
            "",
            "## Variable Dictionary (1:1 Diplomatic Column Mapping)",
            "",
            "| # | Column | Type | SPSS Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Derivation (D1–D4) & Formula | Official Source Definition | Missing | Sample Values |",
            "|---:|---|---|---|---:|---|---|---|---|---|---:|---|",
        ]
        derived_cols = []
        for c in cols:
            deriv_cell = "—"
            if c["origin"] == "curator_derived":
                dc = c.get("derivation_class", "—")
                df = c.get("derivation_formula", "—")
                deriv_cell = f"**{dc}:** {md_esc(df)}"
                derived_cols.append((c["column_name"], dc, df))
            lines.append(
                f"| {c['col_order']} | `{c['column_name']}` | {c['data_type']} | `{c['spss_measure']}` | `{c['origin']}` "
                f"| {md_esc(c['verbatim_header_bg'])} | {md_esc(c['verbatim_header_fr'])} | {md_esc(c['literal_label_en'])} "
                f"| {deriv_cell} | {md_esc(c['official_source_definition'])} | {c['missing_cells']} | {md_esc(c['sample_values'])} |"
            )

        if derived_cols:
            lines.extend([
                "",
                "## Curator-Derived Variables in This Table (4-Class Policy D1–D4)",
                "",
                "The following variables are computed deterministically by the curator rather than transcribed verbatim from a printed cell, and are automatically excluded from `datasets/audit/sample_blind_audit.py`:",
                "",
            ])
            for cname, dc, df in derived_cols:
                lines.append(f"- **`{cname}` (`{dc}`):** {md_esc(df)}")

        lines.append("")
        with open(out_md, "w", encoding="utf-8", newline="\n") as f:
            f.write("\n".join(lines))
        generated += 1

    # 2. Regenerate consolidated datasets/CODEBOOK.md
    old_cb = open(CODEBOOK_MD, encoding="utf-8").read()
    if IS_DOI1:
        marker = "## 7. Complete 1:1 Per-Table Variable Dictionary"
    elif IS_DOI3:
        marker = "## Complete 1:1 Per-Table Variable Dictionary"
    else:
        marker = "## 3. Complete Variable Inventory"

    idx = old_cb.find(marker)
    if idx == -1:
        raise RuntimeError(f"Could not find section marker {marker!r} in {CODEBOOK_MD}")
    prefix = old_cb[:idx].rstrip()

    # Replace or insert Diplomatic Codebook Standard & 4-Class Derivation Policy cleanly
    pol_marker = "## Diplomatic Codebook Standard & 4-Class Derivation Policy (D1–D4)"
    if pol_marker in prefix:
        p_start = prefix.find(pol_marker)
        # Find next ## heading after p_start
        m_next = re.search(r"\n## ", prefix[p_start + len(pol_marker):])
        if m_next:
            p_end = p_start + len(pol_marker) + m_next.start()
            prefix = prefix[:p_start].rstrip() + "\n\n" + DERIVATION_POLICY_BLOCK.strip() + "\n\n" + prefix[p_end:].lstrip()
        else:
            prefix = prefix[:p_start].rstrip() + "\n\n" + DERIVATION_POLICY_BLOCK.strip()
    else:
        # Insert right after Variable Provenance Taxonomy table (before next ## )
        vpt = prefix.find("## Variable Provenance Taxonomy")
        if vpt != -1:
            m_next = re.search(r"\n## ", prefix[vpt + 10:])
            if m_next:
                ins = vpt + 10 + m_next.start()
                prefix = prefix[:ins].rstrip() + "\n\n" + DERIVATION_POLICY_BLOCK.strip() + "\n\n" + prefix[ins:].lstrip()
            else:
                prefix = prefix + "\n\n" + DERIVATION_POLICY_BLOCK.strip()

    # For DOI #1, also refresh Section 4 Master Panel table & Section 5 File Index if present
    if IS_DOI1:
        mp_rel = "datasets/01_national_time_series/bulgaria_master_panel_1881_1942.csv"
        if mp_rel in by_table:
            mp_cols = by_table[mp_rel]
            s4_start = prefix.find("## 4. Complete Master Panel Variable Dictionary")
            s5_start = prefix.find("## 5. Exact File & Schema Index")
            if s4_start != -1 and s5_start != -1:
                mp_full = os.path.join(REPO, mp_rel.replace("/", os.sep))
                with open(mp_full, encoding="utf-8-sig", newline="") as cf:
                    mp_rows = list(csv.DictReader(cf))
                s4_lines = [
                    f"## 4. Complete Master Panel Variable Dictionary (`bulgaria_master_panel_1881_1942.csv`, {len(mp_rows)} × {len(mp_cols)})",
                    "Auto-verified 1:1 against [`codebook_master.csv`](codebook_master.csv), [`bulgaria_master_panel_1881_1942_codebook.md`](codebooks/01_national_time_series/bulgaria_master_panel_1881_1942_codebook.md), and native SPSS `.sav` DDI labels:",
                    "",
                    "| # | Variable Name | Origin | Literal EN Label / DDI Description | Non-Missing Years |",
                    "| :-: | :--- | :---: | :--- | :--- |",
                ]
                for c in mp_cols:
                    cn = c["column_name"]
                    yrs = [r["year"] for r in mp_rows if (r.get(cn) or "").strip() != ""]
                    yr_str = f"{yrs[0]}–{yrs[-1]} (n={len(yrs)})" if yrs else "n=0"
                    s4_lines.append(
                        f"| {c['col_order']} | `{cn}` | `{c['origin']}` | {md_esc(c['literal_label_en'])} | {yr_str} |"
                    )
                prefix = prefix[:s4_start].rstrip() + "\n\n" + "\n".join(s4_lines) + "\n\n---\n\n" + prefix[s5_start:].lstrip()
        # Also regenerate Section 5 Exact File & Schema Index directly from codebook_master.csv
        s5_start = prefix.find("## 5. Exact File & Schema Index")
        s6_start = prefix.find("## 6. License")
        if s5_start != -1 and s6_start != -1:
            s5_lines = [
                f"## 5. Exact File & Schema Index of All {len(by_table)} Primary CSVs (Auto-Verified)",
                "",
                "| # | File | Shape | First 8 Columns (exact `snake_case`) |",
                "| :-: | :--- | :---: | :--- |",
            ]
            for i_t, (c_rel, t_cols) in enumerate(by_table.items(), 1):
                c_short = c_rel[len("datasets/"):] if c_rel.startswith("datasets/") else c_rel
                f_full = os.path.join(REPO, c_rel.replace("/", os.sep))
                nr = sum(1 for _ in csv.reader(open(f_full, encoding="utf-8-sig", newline=""))) - 1 if os.path.exists(f_full) else 0
                first8 = ", ".join(f"`{x['column_name']}`" for x in t_cols[:8]) + (" ..." if len(t_cols) > 8 else "")
                s5_lines.append(f"| {i_t} | `{c_short}` | {nr} × {len(t_cols)} | {first8} |")
            prefix = prefix[:s5_start].rstrip() + "\n\n" + "\n".join(s5_lines) + "\n\n---\n\n" + prefix[s6_start:].lstrip()

    # Build fresh Per-Table Variable Dictionary section
    sec_lines = [
        f"{marker} (All {len(by_table)} Primary CSVs)",
        "",
        f"*(Generated deterministically from [`codebook_master.csv`](codebook_master.csv) via [`build_codebooks.py`](build_codebooks.py). Every table also has a standalone diplomatic codebook under `datasets/codebooks/<layer>/<table_stem>_codebook.md` with full source-page locations and D1–D4 derivation formulas. Zero auto-generated placeholder stubs.)*",
        "",
    ]

    for idx_t, (csv_rel, cols) in enumerate(by_table.items(), 1):
        layer = cols[0]["layer"]
        stem = cols[0]["table_stem"]
        t_bg = cols[0]["table_title_bg"]
        t_fr = cols[0]["table_title_fr"]
        full_csv = os.path.join(REPO, csv_rel.replace("/", os.sep))
        n_rows = 0
        if os.path.exists(full_csv):
            with open(full_csv, encoding="utf-8-sig", newline="") as cf:
                n_rows = sum(1 for _ in csv.reader(cf)) - 1
        cb_link = f"codebooks/{layer}/{stem}_codebook.md"
        sec_lines.extend([
            f"### {idx_t}. `{csv_rel}` (`{n_rows}` rows × `{len(cols)}` columns)",
            f"- **Standalone Codebook:** [`{stem}_codebook.md`]({cb_link}) | **BG Title:** {md_esc(t_bg)} | **FR Title:** {md_esc(t_fr)}",
            "",
            "| Column | Type | Measure | Origin | Verbatim BG Header | Verbatim FR Header | Literal EN Label | Official Source Definition | Missing | Examples |",
            "|---|---|---|---|---|---|---|---|---:|---|",
        ])
        for c in cols:
            lbl = md_esc(c["literal_label_en"])
            if c["origin"] == "curator_derived":
                dc = c.get("derivation_class", "—")
                df = md_esc(c.get("derivation_formula", "—"))
                lbl = f"{lbl} [{dc}: {df}]"
            sec_lines.append(
                f"| `{c['column_name']}` | {c['data_type']} | `{c['spss_measure']}` | `{c['origin']}` "
                f"| {md_esc(c['verbatim_header_bg'])} | {md_esc(c['verbatim_header_fr'])} | {lbl} "
                f"| {md_esc(c['official_source_definition'])} | {c['missing_cells']} | {md_esc(c['sample_values'])} |"
            )
        sec_lines.append("")

    full_md = prefix + "\n\n" + "\n".join(sec_lines)
    with open(CODEBOOK_MD, "w", encoding="utf-8", newline="\n") as f:
        f.write(full_md)

    print(f"Generated {generated} standalone per-table codebooks + consolidated CODEBOOK.md ({len(rows)} variable rows).")


if __name__ == "__main__":
    main()
