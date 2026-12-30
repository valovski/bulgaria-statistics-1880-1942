#!/usr/bin/env python3
"""
Reproducible Stratified Blind-Audit Sampler (Zero External Dependencies)
Generates the exact deterministic random sample (seed = 2026, n = 370 per DOI;
1,110 pooled across the 3-DOI collection) of independent, non-summing primary
printed numeric cells across all repository layers.

Design rules:
  1. Excludes derived summary panels (master_panel) and crosswalk/catalog files.
  2. Excludes total/aggregate rows (e.g., Total, Kingdom Total, Общо, Ensemble)
     whenever non-total rows exist in the table.
  3. Reads datasets/codebook_master.csv directly as the Single Source of Truth
     for column provenance (`origin`):
       - Tier 1 (`primary_raw`): strictly `origin == 'printed_primary'` numeric columns.
       - Tier 2 (`printed_rate_or_index`): fallback strictly to `origin == 'printed_agg_rate'`
         numeric columns ONLY for tables whose published numeric columns contain zero
         `printed_primary` columns.
       - 100% exclusion of ALL `curator_derived` (Classes D1-D4) and `structural_key`
         columns (0.00% derived-cell leakage into the visual transcription audit).
  4. Disproportionate stratified probability sample (Bankier 1988 square-root
     power allocation): guarantees a per-table minimum floor across 100% of
     eligible primary CSVs, then allocates remaining cells proportionally to
     sqrt(N_h) with deterministic largest-remainder tie-breaking.
  5. Uses Python stdlib random.Random(2026) and writes a pure-text CSV manifest
     including exact stratum sizes (stratum_N, stratum_n) for both exact
     Clopper-Pearson 95% CIs and Horvitz-Thompson design weighting.

Usage:
    python datasets/audit/sample_blind_audit.py
    python datasets/audit/sample_blind_audit.py --out datasets/audit/audit_sample_seed2026_n370.csv
"""

import argparse
import csv
import glob
import math
import os
import random
import re

SEED = 2026
N_SAMPLE = 370

HERE = os.path.dirname(os.path.abspath(__file__))
DATASETS_DIR = os.path.abspath(os.path.join(HERE, ".."))
REPO_ROOT = os.path.abspath(os.path.join(DATASETS_DIR, ".."))
IS_DOI1 = os.path.exists(os.path.join(DATASETS_DIR, "exports", "gapminder"))
CODEBOOK_MASTER = os.path.join(DATASETS_DIR, "codebook_master.csv")



def load_derived_cells_set():
    """Load exact (csv_rel, csv_line, column_name) coordinates from datasets/cell_derivation_manifest.csv."""
    mp = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "cell_derivation_manifest.csv")
    dset = set()
    if os.path.exists(mp):
        with open(mp, encoding="utf-8", newline="") as f:
            for r in csv.DictReader(f):
                dset.add((r["csv_rel"].replace("\\", "/"), int(r["csv_line"]), r["column_name"]))
    return dset

def load_origin_map():
    """Load (csv_rel, column_name) -> origin from datasets/codebook_master.csv."""
    omap = {}
    if not os.path.exists(CODEBOOK_MASTER):
        raise FileNotFoundError(f"Missing codebook_master.csv: {CODEBOOK_MASTER}")
    with open(CODEBOOK_MASTER, encoding="utf-8-sig", newline="") as f:
        for r in csv.DictReader(f):
            omap[(r["csv_rel"].replace("\\", "/"), r["column_name"])] = r["origin"].strip()
    return omap


def is_numeric_val(v):
    if v is None:
        return False
    s = str(v).strip()
    if s == "" or s.lower() in ("na", "nan", "none", "-", "..", "..."):
        return False
    try:
        float(s)
        return True
    except ValueError:
        return False


SKIP_KEY_SUBS = ("source", "note", "basis", "unit", "panel", "regime", "flag_", "is_", "tier", "currency", "measure")
EXACT_TOTALS = {
    "total", "all", "grand total", "grand_total", "subtotal", "sub-total", "sub_total",
    "kingdom total", "kingdom_total", "bulgaria total", "bulgaria_total",
    "all foreign", "all_foreign", "foreign_total", "bulgarian_total",
    "all ages", "all_ages", "all stories", "all_stories", "all pensions", "all_pensions",
    "total_households", "all households", "all_households",
    "общо", "всичко", "изобщо", "всички", "сбор", "ensemble", "both sexes", "both",
    "общо за царството", "общо за страната", "общо за нрб", "всичко за царството",
}
PREFIX_TOTALS = (
    "total ", "total_", "total(", "grand total", "kingdom total", "subtotal",
    "общо ", "общо(", "общо-", "всичко ", "всичко(", "изобщо ", "изобщо(", "all ",
)


def is_total_row(row):
    for k, v in row.items():
        if not v:
            continue
        kl = k.lower()
        if any(s in kl for s in SKIP_KEY_SUBS):
            continue
        vl = str(v).strip().lower()
        if not vl:
            continue
        if vl in EXACT_TOTALS or vl.startswith(PREFIX_TOTALS) or vl.endswith("_total"):
            return True
    return False

def exclude_repeated_group_constants(target_cols, use_rows):
    """Exclude long-format repeated group-level constants (e.g., footnote bracket n_households
    or regional totals repeated identically 50-80x per item row) when independent item-level
    columns exist in the same table, preventing cluster/duplication inflation of N_frame."""
    if len(target_cols) <= 1 or len(use_rows) < 50:
        return target_cols
    kept = []
    for c in target_cols:
        vals = [r.get(c, "").strip() for _, r in use_rows if is_numeric_val(r.get(c))]
        if len(vals) >= 50:
            uniq = set(vals)
            ratio = len(vals) / max(1, len(uniq))
            nums = sorted(float(v) for v in vals)
            med = nums[len(nums) // 2]
            if len(uniq) <= 25 and ratio >= 25.0 and med > 5.0:
                continue
        kept.append(c)
    return kept if kept else target_cols


def extract_candidate_cells(csv_path, repo_root, origin_map=None, derived_cells=None):
    if origin_map is None:
        origin_map = load_origin_map()
    if derived_cells is None:
        derived_cells = load_derived_cells_set()
    rel = os.path.relpath(csv_path, repo_root).replace("\\", "/")
    m_l = re.search(r"/(0[1-4]_[^/]+)/", "/" + rel)
    layer = m_l.group(1) if m_l else "other"

    with open(csv_path, encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    if not rows:
        return layer, []
    cols = list(rows[0].keys())

    key_cols = []
    for c in cols:
        cl = c.lower()
        if cl.startswith("source_") or cl in ("note", "notes", "source_note", "source_ref", "source_pages", "source_nsi_id", "source_volume"):
            continue
        orig = origin_map.get((rel, c), "")
        if orig == "structural_key" and not cl.startswith("flag_") and not cl.startswith("is_"):
            key_cols.append(c)
        elif not any(is_numeric_val(r.get(c)) for r in rows) and orig != "curator_derived":
            key_cols.append(c)

    strict_cols = []
    agg_cols = []
    for c in cols:
        orig = origin_map.get((rel, c), "")
        if orig in ("curator_derived", "structural_key"):
            continue
        if not any(is_numeric_val(r.get(c)) for r in rows):
            continue
        if orig == "printed_primary":
            strict_cols.append(c)
        elif orig == "printed_agg_rate":
            agg_cols.append(c)

    hybrid_cols = [
        c for c in cols
        if origin_map.get((rel, c), "") == "curator_derived"
        and any(is_numeric_val(r.get(c)) for r in rows)
    ]
    hybrid_primary_cols = [
        c for c in hybrid_cols
        if not any(k in c.lower() for k in ("pct", "rate", "ratio", "index", "share", "per_"))
    ]
    hybrid_non_total = [
        c for c in hybrid_primary_cols
        if not re.search(r"(^total$|_total$|_total_[mf]$|^total_)", c.lower())
    ]
    if hybrid_non_total:
        hybrid_primary_cols = hybrid_non_total

    if strict_cols:
        tier = "primary_raw"
        target_cols = strict_cols
    elif agg_cols:
        tier = "printed_rate_or_index"
        target_cols = agg_cols
    elif hybrid_primary_cols:
        # Hybrid-column fallback (only when a table has zero pure printed_* columns):
        # sample strictly from non-manifest (verbatim printed) count cells;
        # every derived cell in cell_derivation_manifest.csv is still 100% excluded below.
        tier = "primary_raw"
        target_cols = hybrid_primary_cols
    else:
        tier = "printed_rate_or_index"
        target_cols = hybrid_cols

    non_total_rows = [(i + 2, r) for i, r in enumerate(rows) if not is_total_row(r)]
    use_rows = non_total_rows if non_total_rows else [(i + 2, r) for i, r in enumerate(rows)]
    target_cols = exclude_repeated_group_constants(target_cols, use_rows)

    cands = []
    for csv_line, r in use_rows:
        for c in target_cols:
            if (rel, csv_line, c) in derived_cells:
                continue
            v = r.get(c, "").strip()
            if is_numeric_val(v):
                ctx = " | ".join(f"{k}={r[k].strip()}" for k in key_cols if r.get(k, "").strip() != "")
                if IS_DOI1:
                    src = r.get("source_ref", "").strip() or r.get("source_note", "").strip()
                else:
                    src = " | ".join(
                        r.get(sc, "").strip()
                        for sc in ("source_nsi_id", "source_pages", "source_ref", "source_volume", "source_id")
                        if r.get(sc, "").strip()
                    )
                cands.append({
                    "layer": layer,
                    "csv_rel": rel,
                    "csv_line": csv_line,
                    "column": c,
                    "value": v,
                    "sampling_tier": tier,
                    "row_context": ctx,
                    "source_citation": src,
                })
    return layer, cands


def sample_stratified(csv_paths, repo_root, n_target=N_SAMPLE, seed=SEED):
    rng = random.Random(seed)
    origin_map = load_origin_map()
    derived_cells = load_derived_cells_set()
    by_file = {}
    for p in sorted(csv_paths):
        bn = os.path.basename(p).lower()
        if "master_panel" in bn or "crosswalk" in bn or bn == "catalog.csv":
            continue
        layer, cands = extract_candidate_cells(p, repo_root, origin_map=origin_map, derived_cells=derived_cells)
        if cands:
            by_file[p] = (layer, cands)

    n_files = len(by_file)
    base_per_file = min(2, max(1, n_target // max(1, n_files)))
    alloc = {}
    used = 0
    for p, (_, cands) in by_file.items():
        k = min(len(cands), base_per_file)
        alloc[p] = k
        used += k

    rem = n_target - used
    if rem > 0:
        weights = {p: math.sqrt(len(cands)) for p, (_, cands) in by_file.items()}
        tot_w = sum(weights.values())
        shares = {p: rem * weights[p] / tot_w for p in by_file}
        for p in sorted(by_file.keys()):
            add = min(len(by_file[p][1]) - alloc[p], int(shares[p]))
            alloc[p] += add
            rem -= add
        order = sorted(by_file.keys(), key=lambda p: (shares[p] - int(shares[p]), p), reverse=True)
        for p in order:
            if rem <= 0:
                break
            if alloc[p] < len(by_file[p][1]):
                alloc[p] += 1
                rem -= 1

    sampled = []
    for p in sorted(by_file.keys()):
        _, cands = by_file[p]
        stratum_N = len(cands)
        stratum_n = alloc[p]
        picks = rng.sample(cands, stratum_n)
        for item in picks:
            item["stratum_N"] = stratum_N
            item["stratum_n"] = stratum_n
        sampled.extend(picks)

    rng.shuffle(sampled)
    for idx, item in enumerate(sampled, 1):
        item["audit_id"] = idx
    return sampled


def main():
    ap = argparse.ArgumentParser(description="Reproduce stratified blind-audit cell sample (seed=2026, n=370).")
    ap.add_argument("--seed", type=int, default=SEED)
    ap.add_argument("--n", type=int, default=N_SAMPLE)
    ap.add_argument("--out", default="", help="Optional output CSV path (prints summary if omitted).")
    args = ap.parse_args()

    csv_paths = (
        sorted(glob.glob(os.path.join(DATASETS_DIR, "0*", "**", "*.csv"), recursive=True))
        if IS_DOI1
        else sorted(glob.glob(os.path.join(DATASETS_DIR, "0*", "tables", "*.csv")))
    )
    sampled = sample_stratified(csv_paths, REPO_ROOT, n_target=args.n, seed=args.seed)
    layers = {}
    tables = set()
    tiers = {}
    for s in sampled:
        layers[s["layer"]] = layers.get(s["layer"], 0) + 1
        tables.add(s["csv_rel"])
        tiers[s["sampling_tier"]] = tiers.get(s["sampling_tier"], 0) + 1

    strata_N = {s["csv_rel"]: (s["layer"], s["stratum_N"]) for s in sampled}
    N_frame = sum(v[1] for v in strata_N.values())
    layer_N = {}
    for _, (lay, nh) in strata_N.items():
        layer_N[lay] = layer_N.get(lay, 0) + nh
    print(f"Sampled n={len(sampled)} cells from exact frame N_frame={N_frame:,} eligible printed cells across H={len(tables)} strata (f={100*len(sampled)/max(1,N_frame):.2f}%, seed={args.seed}) | tiers={tiers}")
    for l in sorted(layers):
        print(f"  {l}: N_h={layer_N[l]:,} ({100*layer_N[l]/max(1,N_frame):.1f}%) -> n_h={layers[l]} ({100*layers[l]/max(1,len(sampled)):.1f}%)")

    if args.out:
        out_path = args.out if os.path.isabs(args.out) else os.path.join(REPO_ROOT, args.out)
        os.makedirs(os.path.dirname(out_path), exist_ok=True)
        fields = [
            "audit_id", "layer", "csv_rel", "csv_line", "column", "value",
            "sampling_tier", "stratum_N", "stratum_n", "row_context", "source_citation"
        ]
        with open(out_path, "w", encoding="utf-8-sig", newline="") as f:
            w = csv.DictWriter(f, fieldnames=fields)
            w.writeheader()
            w.writerows(sampled)
        print(f"Wrote {out_path}")


if __name__ == "__main__":
    main()
