#!/usr/bin/env python3
"""
Reproducible Stratified Blind-Audit Sampler (Zero External Dependencies)
Generates the exact deterministic random sample (seed = 2026, n = 150 per DOI;
450 pooled across the 3-DOI collection) of independent, non-summing primary
printed numeric cells across all repository layers.

Design rules:
  1. Excludes derived summary panels (master_panel) and crosswalk/catalog files.
  2. Excludes total/aggregate rows (e.g., Total, Kingdom Total, Общо, Ensemble)
     whenever non-total rows exist in the table.
  3. Excludes all Type 3 curator-derived columns (*_calc, trade_balance, enp,
     surplus_deficit), all Type 4 structural/plotting/dimension keys (year_end,
     period_midyear, children_under14, hh_size, lower_leva, upper_leva, brackets,
     flags, codes), and all Type 2 printed totals/rates/percentages/averages
     (pct_*, rate_*, avg_*, mean_*, *_per100*, *_per1000*, *_pc, nat_increase,
     trade_turnover) from Tier 1 so every sampled cell is an independent raw
     printed primary value (falling back to Tier 2 printed rates/averages ONLY
     for tables whose published numeric columns contain no Tier 1 primary counts).
  4. Disproportionate stratified probability sample (Bankier 1988 square-root
     power allocation): guarantees a per-table minimum floor across 100% of
     eligible primary CSVs, then allocates remaining cells proportionally to
     sqrt(N_h) with deterministic largest-remainder tie-breaking.
  5. Uses Python stdlib random.Random(2026) and writes a pure-text CSV manifest
     including exact stratum sizes (stratum_N, stratum_n) for both exact
     Clopper-Pearson 95% CIs and Horvitz-Thompson design weighting.

Usage:
    python datasets/audit/sample_blind_audit.py
    python datasets/audit/sample_blind_audit.py --out datasets/audit/audit_sample_seed2026_n150.csv
"""

import argparse
import csv
import glob
import math
import os
import random
import re

SEED = 2026
N_SAMPLE = 150

HERE = os.path.dirname(os.path.abspath(__file__))
DATASETS_DIR = os.path.abspath(os.path.join(HERE, ".."))
REPO_ROOT = os.path.abspath(os.path.join(DATASETS_DIR, ".."))
IS_DOI1 = os.path.exists(os.path.join(DATASETS_DIR, "exports", "gapminder"))

BAD_COL_EXACT = {
    "year", "census_year", "election_year", "cohort_year", "year_end",
    "fiscal_year", "reporting_year", "survey_year", "period", "period_midyear",
    "period_label", "socins_fiscal_period", "budget_fiscal_period",
    "life_exp_period", "time", "height_cm", "age", "rank", "row_id", "id",
    "sort_order", "item_no", "hh_size", "children_under14", "size_bracket",
    "monthly_salary_bracket_lv", "lower_leva", "upper_leva",
    "total", "grand_total", "natural_increase", "nat_increase",
    "trade_turnover_mln_valuta_leva",
}
BAD_COL_PREFIX = (
    "pct_", "rate_", "share_", "ratio_", "avg_", "mean_", "calc_", "derived_",
    "flag_", "is_", "source_", "total_", "sum_", "nat_increase",
    "natural_increase", "trade_turnover", "lower_", "upper_",
)
BAD_COL_SUBSTR = (
    "_calc", "_pct", "_rate", "_per_", "per100", "per_100", "per1000",
    "per_1000", "per100k", "_pc", "_share", "_ratio", "_avg", "_mean",
    "_code", "_id", "note", "_total", "_sum", "enp", "balance", "surplus",
    "deficit", "growth", "_midyear", "_bracket", "_period",
)

TIER2_EXCLUDE_EXACT = {
    "year", "census_year", "election_year", "cohort_year", "year_end",
    "fiscal_year", "reporting_year", "survey_year", "period", "period_midyear",
    "period_label", "socins_fiscal_period", "budget_fiscal_period",
    "life_exp_period", "time", "height_cm", "age", "rank", "row_id", "id",
    "sort_order", "item_no", "hh_size", "children_under14", "size_bracket",
    "monthly_salary_bracket_lv", "lower_leva", "upper_leva",
    "total", "grand_total", "natural_increase", "nat_increase",
    "trade_turnover_mln_valuta_leva",
}
TIER2_EXCLUDE_PREFIX = ("flag_", "is_", "source_", "calc_", "derived_", "lower_", "upper_", "total_", "sum_")
TIER2_EXCLUDE_SUBSTR = ("_calc", "_id", "_code", "_midyear", "_bracket", "_period", "_total", "_sum", "enp", "balance", "surplus", "deficit", "note")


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
            if vl.startswith(("total ", "kingdom total", "общо ", "всичко ")):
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
        if cl in (
            "year", "census_year", "election_year", "cohort_year", "year_end",
            "fiscal_year", "reporting_year", "survey_year", "period", "period_label",
            "season", "ag_year", "assembly", "election_date", "height_cm", "age",
            "age_group", "age_scope", "hh_size", "children_under14", "size_bracket",
            "monthly_salary_bracket_lv", "lower_leva", "upper_leva"
        ):
            key_cols.append(c)
        elif not any(is_numeric_val(r.get(c)) for r in rows):
            key_cols.append(c)

    strict_cols = []
    for c in cols:
        cl = c.lower()
        if cl in BAD_COL_EXACT or cl.startswith(BAD_COL_PREFIX) or any(sub in cl for sub in BAD_COL_SUBSTR):
            continue
        if any(is_numeric_val(r.get(c)) for r in rows):
            strict_cols.append(c)

    tier = "primary_raw"
    target_cols = strict_cols
    if not target_cols:
        tier = "printed_rate_or_index"
        for c in cols:
            cl = c.lower()
            if cl in TIER2_EXCLUDE_EXACT or cl.startswith(TIER2_EXCLUDE_PREFIX) or any(sub in cl for sub in TIER2_EXCLUDE_SUBSTR):
                continue
            if any(is_numeric_val(r.get(c)) for r in rows):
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
                    src = " | ".join(r.get(sc, "").strip() for sc in ("source_nsi_id", "source_pages", "source_ref", "source_volume", "source_id") if r.get(sc, "").strip())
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
    ap = argparse.ArgumentParser(description="Reproduce stratified blind-audit cell sample (seed=2026, n=150).")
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
    tot_frame = sum({s["csv_rel"]: s["stratum_N"] for s in sampled}.values())
    print(f"Reproduced blind-audit sample: n={len(sampled)}, seed={args.seed}, tables={len(set(s['csv_rel'] for s in sampled))}, eligible_frame_N={tot_frame:,}")
    print("Layer distribution:", dict(sorted(by_layer.items())))

    if args.out:
        with open(args.out, "w", encoding="utf-8", newline="") as f:
            w = csv.writer(f, lineterminator="\n")
            w.writerow(["audit_id", "layer", "csv_rel", "csv_line", "column", "value", "sampling_tier", "stratum_N", "stratum_n", "row_context", "source_citation"])
            for s in sampled:
                w.writerow([s["audit_id"], s["layer"], s["csv_rel"], s["csv_line"], s["column"], s["value"], s["sampling_tier"], s["stratum_N"], s["stratum_n"], s["row_context"], s["source_citation"]])
        print(f"Wrote manifest: {args.out}")


if __name__ == "__main__":
    main()
