#!/usr/bin/env python3
"""
Reproducible Stratified Blind-Audit Sampler (Zero External Dependencies)
Generates the exact deterministic random sample (seed = 2026, n = 300) of
independent, non-summing primary numeric cells across all repository layers.

Design rules:
  1. Excludes derived summary panels (master_panel) and crosswalk/catalog files.
  2. Excludes total/aggregate rows (e.g., Total, Kingdom Total, Общо, Ensemble)
     whenever non-total rows exist in the table.
  3. Excludes derived/calculated/rate/percentage/flag/total columns so sampled
     cells are independent raw transcribed counts (falls back to printed rates or
     indices only for tables whose published numeric columns are exclusively rates/indices).
  4. Stratified allocation: guarantees a per-table minimum floor across all primary
     CSVs, then allocates remaining cells proportionally to sqrt(candidate_cells)
     with deterministic largest-remainder tie-breaking.
  5. Uses Python stdlib random.Random(2026) and writes a pure-text CSV manifest
     (zero third-party images, zero local paths).

Usage:
    python datasets/audit/sample_blind_audit.py
    python datasets/audit/sample_blind_audit.py --out datasets/audit/audit_sample_seed2026_n300.csv
"""

import argparse
import csv
import glob
import math
import os
import random
import re

SEED = 2026
N_SAMPLE = 300

HERE = os.path.dirname(os.path.abspath(__file__))
DATASETS_DIR = os.path.abspath(os.path.join(HERE, ".."))
REPO_ROOT = os.path.abspath(os.path.join(DATASETS_DIR, ".."))
IS_DOI1 = os.path.exists(os.path.join(DATASETS_DIR, "exports", "gapminder"))

BAD_COL_EXACT = {
    "year", "census_year", "election_year", "cohort_year", "period", "time",
    "height_cm", "age", "rank", "row_id", "id", "sort_order", "total", "grand_total",
}
BAD_COL_SUBSTR = (
    "_calc", "_pct", "_rate", "_per_", "_share", "_ratio", "_avg", "_mean",
    "flag_", "is_", "_code", "_id", "source_", "note", "_total", "total_",
    "sum_", "_sum", "enp", "balance", "surplus", "deficit", "growth",
)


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


def is_total_row(row):
    for k, v in row.items():
        if not v:
            continue
        kl = k.lower()
        if any(x in kl for x in (
            "region", "okrug", "oblast", "category", "sector", "group", "class",
            "residence", "settlement", "party", "country", "sex", "gender", "type",
            "branch", "disease", "cause", "level"
        )):
            vl = str(v).strip().lower()
            if vl in (
                "total", "all", "kingdom total", "kingdom_total", "bulgaria total",
                "grand total", "общо", "всичко", "ensemble", "both sexes", "both"
            ):
                return True
            if vl.startswith(("total ", "kingdom total", "общо ")):
                return True
    return False


def extract_candidate_cells(csv_path, repo_root):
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
        if cl in ("year", "census_year", "election_year", "cohort_year", "period", "season", "year_end", "assembly", "election_date", "height_cm", "age", "age_group", "age_scope"):
            key_cols.append(c)
        elif not any(is_numeric_val(r.get(c)) for r in rows[:20]):
            key_cols.append(c)

    strict_cols = []
    for c in cols:
        cl = c.lower()
        if cl in BAD_COL_EXACT or any(sub in cl for sub in BAD_COL_SUBSTR):
            continue
        if any(is_numeric_val(r.get(c)) for r in rows[:25]):
            strict_cols.append(c)

    tier = "primary_raw"
    target_cols = strict_cols
    if not target_cols:
        tier = "printed_rate_or_index"
        for c in cols:
            cl = c.lower()
            if cl in ("year", "census_year", "election_year", "height_cm") or cl.startswith(("flag_", "is_", "source_")) or cl.endswith(("_calc", "_id", "_code")):
                continue
            if any(is_numeric_val(r.get(c)) for r in rows[:25]):
                target_cols.append(c)

    non_total_rows = [(i + 2, r) for i, r in enumerate(rows) if not is_total_row(r)]
    use_rows = non_total_rows if non_total_rows else [(i + 2, r) for i, r in enumerate(rows)]

    cands = []
    for csv_line, r in use_rows:
        for c in target_cols:
            v = r.get(c, "").strip()
            if is_numeric_val(v):
                ctx = " | ".join(f"{k}={r[k].strip()}" for k in key_cols if r.get(k, "").strip() != "")
                if IS_DOI1:
                    src = r.get("source_ref", "").strip() or r.get("source_note", "").strip()
                else:
                    src = " | ".join(r.get(sc, "").strip() for sc in ("source_nsi_id", "source_pages", "source_ref", "source_volume") if r.get(sc, "").strip())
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
    by_file = {}
    for p in sorted(csv_paths):
        bn = os.path.basename(p).lower()
        if "master_panel" in bn or "crosswalk" in bn or bn == "catalog.csv":
            continue
        layer, cands = extract_candidate_cells(p, repo_root)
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
        sampled.extend(rng.sample(cands, alloc[p]))

    rng.shuffle(sampled)
    for idx, item in enumerate(sampled, 1):
        item["audit_id"] = idx
    return sampled


def main():
    ap = argparse.ArgumentParser(description="Reproduce stratified blind-audit cell sample (seed=2026, n=300).")
    ap.add_argument("--seed", type=int, default=SEED)
    ap.add_argument("--n", type=int, default=N_SAMPLE)
    ap.add_argument("--out", default="", help="Optional output CSV path (prints summary if omitted).")
    args = ap.parse_args()

    if IS_DOI1:
        csvs = sorted(glob.glob(os.path.join(DATASETS_DIR, "0*", "**", "*.csv"), recursive=True))
    else:
        csvs = sorted(glob.glob(os.path.join(DATASETS_DIR, "0*", "tables", "*.csv")))

    sampled = sample_stratified(csvs, REPO_ROOT, n_target=args.n, seed=args.seed)
    by_layer = {}
    for s in sampled:
        by_layer[s["layer"]] = by_layer.get(s["layer"], 0) + 1
    print(f"Reproduced blind-audit sample: n={len(sampled)}, seed={args.seed}, tables={len(set(s['csv_rel'] for s in sampled))}")
    print("Layer distribution:", dict(sorted(by_layer.items())))

    if args.out:
        with open(args.out, "w", encoding="utf-8", newline="") as f:
            w = csv.writer(f, lineterminator="\n")
            w.writerow(["audit_id", "layer", "csv_rel", "csv_line", "column", "value", "sampling_tier", "row_context", "source_citation"])
            for s in sampled:
                w.writerow([s["audit_id"], s["layer"], s["csv_rel"], s["csv_line"], s["column"], s["value"], s["sampling_tier"], s["row_context"], s["source_citation"]])
        print(f"Wrote manifest: {args.out}")


if __name__ == "__main__":
    main()
