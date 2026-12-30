#!/usr/bin/env python3
"""
Permanent Hostile-Reviewer Integrity Gate (Zero External Dependencies)
Enforces cross-artifact invariants across primary CSVs, CODEBOOK.md, Gapminder/OWID
exports, R/Python loaders, documentation, transliteration standards (UNGEGN 2012 /
Bulgarian Transliteration Act 2009), and SHA256SUMS.txt.

Run locally or in GitHub Actions CI:
    python datasets/audit_integrity.py
"""

import csv
import glob
import hashlib
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, ".."))
IS_DOI1 = os.path.exists(os.path.join(HERE, "exports", "gapminder", "csv"))

errors = []
checks = 0


def ok():
    global checks
    checks += 1


def fail(msg):
    global checks
    checks += 1
    errors.append(msg)
    print(f"  [FAIL] {msg}")


# 1. Discover primary CSVs
if IS_DOI1:
    primary_csvs = sorted(glob.glob(os.path.join(HERE, "0*", "**", "*.csv"), recursive=True))
    gm_dir = os.path.join(HERE, "exports", "gapminder", "csv")
    sha_base, sha_file = REPO, os.path.join(REPO, "SHA256SUMS.txt")
    r_loaders = [os.path.join(REPO, "load_datasets.R")]
else:
    primary_csvs = sorted(glob.glob(os.path.join(HERE, "0*", "tables", "*.csv")))
    gm_dir = os.path.join(REPO, "exports", "owid_gapminder")
    sha_base, sha_file = REPO, os.path.join(REPO, "SHA256SUMS.txt")
    r_loaders = [os.path.join(REPO, "load_datasets.R")]

# 2. Primary CSV hygiene, script purity, and UNGEGN 2012 transliteration
BAD_NA = {"na", "nan", "null", "none", "n/a", "-", "..", "..."}
NON_UNGEGN = re.compile(r"\b(Vratza|Strumitza|Gumuldjina|Rousse|Tirnovo|Turnovo|Choumen|Kustendil|Plevna|Kardjali|Kirdjali|Pazardjik)\b")
BAD_EN_IN_BG = re.compile(r"\b(hours|memo|Ceded to Romania)\b")

for cp in primary_csvs:
    rel = os.path.relpath(cp, REPO).replace("\\", "/")
    with open(cp, encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    if not rows:
        fail(f"Empty CSV: {rel}")
        continue
    ok()
    # Duplicate full rows
    seen = set()
    for r in rows:
        t = tuple(r.items())
        if t in seen:
            fail(f"Duplicate row in {rel}")
            break
        seen.add(t)
    else:
        ok()

    for col in rows[0].keys():
        vals = [r[col].strip() for r in rows]
        non_empty = [v for v in vals if v != ""]
        if not non_empty and col not in ("source_note", "note", "notes"):
            fail(f"100%-empty column {rel}::{col}")
        else:
            ok()

        for v in non_empty:
            if v.lower() in BAD_NA:
                fail(f"Literal NA placeholder {v!r} in {rel}::{col}")
                break
        else:
            ok()

        if col.endswith("_en"):
            if any(re.search(r"[А-Яа-яЁё]", v) for v in non_empty):
                fail(f"Cyrillic leak in _en column {rel}::{col}")
            else:
                ok()
            if any(NON_UNGEGN.search(v) for v in non_empty):
                fail(f"Non-UNGEGN transliteration in {rel}::{col}")
            else:
                ok()

        if col.endswith("_bg"):
            if any(BAD_EN_IN_BG.search(v) for v in non_empty):
                fail(f"English leak in _bg column {rel}::{col}")
            else:
                ok()

        # Numeric range checks
        nums = []
        all_num = len(non_empty) > 0
        for v in non_empty:
            try:
                nums.append(float(v))
            except ValueError:
                all_num = False
                break
        if all_num:
            cl = col.lower()
            if any(k in cl for k in ("_count", "_total", "pop_", "births", "deaths", "farms_n", "workers_n")) and not any(k in cl for k in ("diff", "balance", "increase", "growth", "change", "surplus", "deficit", "net_")):
                if min(nums) < 0:
                    fail(f"Negative count {min(nums)} in {rel}::{col}")
                else:
                    ok()
            if cl.endswith(("_share_pct", "_pct")) and not any(k in cl for k in ("growth", "change", "coverage", "index", "ratio", "diff")):
                if min(nums) < -0.01 or max(nums) > 100.5:
                    fail(f"Share % out of [0,100] ({min(nums)}..{max(nums)}) in {rel}::{col}")
                else:
                    ok()

# 3. CODEBOOK.md 1:1 coverage of EVERY table and EVERY column
cb_txt = open(os.path.join(HERE, "CODEBOOK.md"), encoding="utf-8").read()
for cp in primary_csvs:
    bn = os.path.basename(cp)
    if bn not in cb_txt:
        fail(f"Table missing from CODEBOOK.md: {bn}")
    else:
        ok()
    with open(cp, encoding="utf-8-sig", newline="") as f:
        hdr = next(csv.reader(f))
    missing_cols = [c for c in hdr if f"`{c}`" not in cb_txt]
    if missing_cols:
        fail(f"{bn} missing {len(missing_cols)} cols in CODEBOOK.md (e.g. {missing_cols[:3]})")
    else:
        ok()

# 3b. Enforce explicit 4-type Origin provenance tag on every CODEBOOK.md variable row
_valid_origins = {"`printed_primary`", "`printed_agg_rate`", "`curator_derived`", "`structural_key`"}
_in_cb_tbl = False
_origin_checked = 0
for _cb_ln in cb_txt.splitlines():
    if _cb_ln.startswith("| Column | Type |") and "| Origin |" in _cb_ln:
        _in_cb_tbl = True
        continue
    if _in_cb_tbl:
        if _cb_ln.startswith("|---"):
            continue
        if _cb_ln.startswith("|"):
            _p = [x.strip() for x in _cb_ln.split("|")]
            if len(_p) >= 8:
                checks += 1
                _origin_checked += 1
                if _p[4] not in _valid_origins:
                    fail(f"CODEBOOK.md missing/invalid Origin tag on {_p[1]}: {_p[4]}")
        else:
            _in_cb_tbl = False
checks += 1
if _origin_checked == 0:
    fail("CODEBOOK.md contains zero Origin-tagged variable rows!")

# 4. Gapminder / OWID mixability (0 empty cols; 0 dead pairs in regional/intl/cohort files)
ID_COLS = {"geo", "name", "time", "country", "year", "region", "region_en", "entity", "code", "assembly", "foundation_cohort", "sector_en", "settlement_type"}
if os.path.isdir(gm_dir):
    for fn in sorted(os.listdir(gm_dir)):
        if not fn.endswith(".csv") or fn in ("GAPMINDER_INDICATOR_DESCRIPTIONS.csv", "indicators_metadata.csv"):
            continue
        with open(os.path.join(gm_dir, fn), encoding="utf-8-sig", newline="") as f:
            rows = list(csv.DictReader(f))
        ind_cols = [c for c in rows[0].keys() if c.lower() not in ID_COLS]
        empty = [c for c in ind_cols if not any(r[c].strip() != "" for r in rows)]
        if empty:
            fail(f"Gapminder/OWID empty columns in {fn}: {empty}")
        else:
            ok()
        if "national" not in fn.lower():
            dead = 0
            for i in range(len(ind_cols)):
                for j in range(i + 1, len(ind_cols)):
                    if not any(r[ind_cols[i]].strip() != "" and r[ind_cols[j]].strip() != "" for r in rows):
                        dead += 1
            if dead > 0:
                fail(f"Gapminder/OWID dead indicator pairs ({dead}) in {fn}")
            else:
                ok()

# 5. R loader path integrity
for rl in r_loaders:
    if os.path.exists(rl):
        txt = open(rl, encoding="utf-8").read()
        for rp in re.findall(r'["\']([^"\']+\.(?:csv|xlsx|sav))["\']', txt):
            if any(ch in rp for ch in ("*", "{", "http")):
                continue
            cands = [
                os.path.join(REPO, rp),
                os.path.join(HERE, rp),
                os.path.join(gm_dir, rp),
                os.path.join(HERE, "exports", "excel", rp),
                os.path.join(HERE, "exports", "spss", rp),
            ]
            if not any(os.path.exists(c) for c in cands):
                fail(f"Broken path in {os.path.relpath(rl, REPO)}: {rp}")
            else:
                ok()

# 6. Doc hygiene: no local Windows paths, no broken relative MD links, no AI filler jargon, no scan leaks
BANNED_JARGON = re.compile(r"\b(canonical|каноничн|subnational|субнационал|structural crosstabs|international context|gold-standard|publication-grade)\b", re.I)
for root, dirs, files in os.walk(REPO):
    dirs[:] = [d for d in dirs if d not in (".git", "raw_archive", "__pycache__")]
    for fn in files:
        fp = os.path.join(root, fn)
        rel = os.path.relpath(fp, REPO).replace("\\", "/")
        if fn.lower().endswith((".png", ".jpg", ".jpeg", ".gif", ".tif", ".tiff", ".bmp", ".pdf")):
            fail(f"Forbidden image/PDF inside repo: {rel}")
        if not fn.endswith(".md"):
            continue
        txt = open(fp, encoding="utf-8", errors="replace").read()
        if re.search(r"C:\\Users\\|C:/Users/", txt):
            fail(f"Local Windows path leak in {rel}")
        else:
            ok()
        if BANNED_JARGON.search(txt):
            fail(f"Banned jargon hit ({BANNED_JARGON.search(txt).group(0)}) in {rel}")
        else:
            ok()
        for m in re.finditer(r"\]\(([^)#\s]+)", txt):
            target = m.group(1)
            if target.startswith(("http://", "https://", "mailto:", "file://")):
                continue
            resolved = os.path.normpath(os.path.join(root, target))
            if not os.path.exists(resolved):
                fail(f"Broken relative MD link in {rel} -> {target}")
            else:
                ok()

# 7. SHA256SUMS.txt cryptographic check
if os.path.exists(sha_file):
    with open(sha_file, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            expected, rel = line.split("  ", 1)
            fp = os.path.join(sha_base, rel.replace("/", os.sep))
            if not os.path.exists(fp):
                fail(f"SHA256 missing file: {rel}")
                continue
            h = hashlib.sha256()
            with open(fp, "rb") as bf:
                for chunk in iter(lambda: bf.read(65536), b""):
                    h.update(chunk)
            if h.hexdigest() != expected:
                fail(f"SHA256 mismatch: {rel}")
            else:
                ok()

print("=" * 72)
print(f"HOSTILE INTEGRITY AUDIT COMPLETE: {checks} checks executed | {len(errors)} ERRORS")

# 8. Machine-readable *_code / flag_* ASCII-only guard
for _root_dir, _dirs, _files in os.walk(os.path.dirname(os.path.abspath(__file__))):
    _dirs[:] = [d for d in _dirs if d not in (".git", "exports", "audit") and not d.startswith("ddf_")]
    for _fn in sorted(_files):
        if not _fn.endswith(".csv"):
            continue
        if _fn in ("catalog.csv", "master_panel_provenance.csv", "spss_excel_format_manifest.csv", "codebook_master.csv"):
            continue
        _p = os.path.join(_root_dir, _fn)
        with open(_p, "r", encoding="utf-8-sig", newline="") as _f:
            _r = csv.DictReader(_f)
            _code_cols = [c for c in (_r.fieldnames or []) if c.endswith("_code") or c.startswith("flag_")]
            if not _code_cols:
                continue
            _bad_col = set()
            for _ri, _row in enumerate(_r, 2):
                for _c in _code_cols:
                    if _c in _bad_col:
                        continue
                    _v = _row.get(_c, "") or ""
                    if any(ord(_ch) > 127 for _ch in _v):
                        fail(f"Non-ASCII in machine code column {_fn}:{_c} row {_ri} ({_v!r})")
                        _bad_col.add(_c)
            for _c in _code_cols:
                if _c not in _bad_col:
                    ok()

# 9. Diplomatic Codebook Master, Standalone Per-Table Codebooks & Zero-Stub Guard
_cm_path = os.path.join(HERE, "codebook_master.csv")
if not os.path.exists(_cm_path):
    fail("Missing datasets/codebook_master.csv")
else:
    ok()
    _cm_by_rel = {}
    _valid_orig_plain = {"printed_primary", "printed_agg_rate", "curator_derived", "structural_key"}
    _valid_dclass = {"D1", "D2", "D3", "D4"}
    _stub_re = re.compile(r"\(count\)o|\(count/value\)|\(category/text\)|\(text/category\)|\(numeric value\)", re.I)
    with open(_cm_path, encoding="utf-8-sig", newline="") as _cmf:
        for _cmr in csv.DictReader(_cmf):
            _rel_k = _cmr["csv_rel"].replace("\\", "/")
            _cm_by_rel.setdefault(_rel_k, []).append(_cmr)
            if _cmr["origin"] not in _valid_orig_plain:
                fail(f"Invalid origin in codebook_master.csv: {_rel_k}::{_cmr['column_name']} -> {_cmr['origin']}")
            else:
                ok()
            if _cmr["origin"] == "curator_derived":
                if _cmr.get("derivation_class") not in _valid_dclass or _cmr.get("derivation_formula", "—").strip() in ("", "—"):
                    fail(f"Missing D1-D4 class/formula on curator_derived {_rel_k}::{_cmr['column_name']}")
                else:
                    ok()
            if _stub_re.search(_cmr.get("literal_label_en", "")):
                fail(f"Forbidden auto-stub in codebook_master.csv: {_rel_k}::{_cmr['column_name']}")
            else:
                ok()

    for cp in primary_csvs:
        rel = os.path.relpath(cp, REPO).replace("\\", "/")
        with open(cp, encoding="utf-8-sig", newline="") as _cf:
            _hdr = next(csv.reader(_cf))
        _cm_cols = [r["column_name"] for r in _cm_by_rel.get(rel, [])]
        if _cm_cols != _hdr:
            fail(f"codebook_master.csv column mismatch for {rel}: csv={len(_hdr)} vs master={len(_cm_cols)}")
        else:
            ok()
        if _cm_by_rel.get(rel):
            _lay = _cm_by_rel[rel][0]["layer"]
            _st = _cm_by_rel[rel][0]["table_stem"]
            _pt_cb = os.path.join(HERE, "codebooks", _lay, f"{_st}_codebook.md")
            if not os.path.exists(_pt_cb):
                fail(f"Missing standalone per-table codebook: datasets/codebooks/{_lay}/{_st}_codebook.md")
            else:
                _pt_txt = open(_pt_cb, encoding="utf-8").read()
                _miss_pt = [c for c in _hdr if f"`{c}`" not in _pt_txt]
                if _miss_pt:
                    fail(f"Standalone codebook {_st}_codebook.md missing cols: {_miss_pt[:3]}")
                elif _stub_re.search(_pt_txt):
                    fail(f"Forbidden auto-stub inside {_st}_codebook.md")
                else:
                    ok()

    if _stub_re.search(cb_txt):
        fail("Forbidden auto-stub string detected in CODEBOOK.md")
    else:
        ok()

# 10. Zero-tool-brand leak guard across all Markdown documentation
for _r3, _d3, _f3 in os.walk(REPO):
    _d3[:] = [d for d in _d3 if d not in (".git", "raw_archive", "__pycache__")]
    for _fn3 in _f3:
        if _fn3.endswith(".md"):
            _t3 = open(os.path.join(_r3, _fn3), encoding="utf-8", errors="replace").read()
            if re.search(r"\bantigravity\b", _t3, re.I):
                fail(f"Forbidden tool mention in {os.path.relpath(os.path.join(_r3, _fn3), REPO)}")
            else:
                ok()


# 11. Hard Governance Gates: Zero Crop-Note Leaks & Zero Hidden Transformations
_crop_leak_re = re.compile(
    r"изрез|следващитѣ страници|не е на |съседна таблица|bottom cutoff|top crop|below crop|absent sur|absent des|not on inspected|not in printed|not on table|отъ pp\.|отъ sg|header crop|not in crop|изрѣз|извънъ|\.png\b|раздел Просвета|not on provided|provided \d* ?crops?|uncropped|off-page|cover-page fallback|fallback crops?|not shown on|not in these \d* ?crops?|not on p\.|scan crops?|crops? show|crops? hit|crops? PDF|not in p\.\s*\d+\s*crop",
    re.I,
)
_hidden_tx_re = re.compile(
    r"scaled\s*/|harmonized\s*10:1|chain-linked|not printed in|\(Лични \+ Наследствени\)|премащабиран",
    re.I,
)
with open(_cm_path, encoding="utf-8-sig", newline="") as _cmf10:
    for _r10 in csv.DictReader(_cmf10):
        _k10 = f"{_r10['csv_rel']}::{_r10['column_name']}"
        _vh_both = " | ".join(_r10.get(_f10, "") for _f10 in ("table_title_bg", "table_title_fr", "verbatim_header_bg", "verbatim_header_fr", "literal_label_en", "official_source_definition", "derivation_formula"))
        if _crop_leak_re.search(_vh_both):
            fail(f"Crop/workflow leak in codebook_master.csv: {_k10} -> {_crop_leak_re.search(_vh_both).group(0)}")
        else:
            ok()
        if _r10.get("origin") in ("printed_primary", "printed_agg_rate"):
            _col10 = _r10["column_name"]
            _vbg10 = _r10.get("verbatim_header_bg", "")
            _vbl10 = _vbg10.lower()
            _osd10 = _r10.get("official_source_definition", "")
            if _hidden_tx_re.search(f"{_vbg10} | {_osd10}"):
                fail(f"Hidden transformation in printed_* column (must be curator_derived): {_k10}")
            elif (("_ths" in _col10 or "_1000" in _col10) and ("милион" in _vbl10 or "млн" in _vbl10) and "хил" not in _vbl10):
                fail(f"Unit-scaling mismatch (mln -> ths) in printed_* column: {_k10}")
            elif ("_mln" in _col10 and "хил" in _vbl10 and "млн" not in _vbl10 and "милион" not in _vbl10):
                fail(f"Unit-scaling mismatch (ths -> mln) in printed_* column: {_k10}")
            elif (("_ths_t" in _col10 or "_1000_t" in _col10) and ("(тона)" in _vbl10 or "— тона" in _vbl10) and "хил" not in _vbl10):
                fail(f"Unit-scaling mismatch (tons -> ths_t) in printed_* column: {_k10}")
            else:
                ok()


# ---------------------------------------------------------------------------
# Gate C: Cell-Level Derivation Manifest & UTF-8 no-BOM / LF Enforcement
# ---------------------------------------------------------------------------
_manifest_path = os.path.join(os.path.dirname(_cm_path), "cell_derivation_manifest.csv")
_repo_root_c = os.path.dirname(os.path.dirname(_cm_path))
if not os.path.exists(_manifest_path):
    fail("Missing datasets/cell_derivation_manifest.csv")
else:
    ok()
    _valid_rules = {"Rule 1", "Rule 2", "Rule 3", "Rule 4"}
    _cm_origins = {}
    with open(_cm_path, encoding="utf-8-sig", newline="") as _cmfc:
        for _rc in csv.DictReader(_cmfc):
            _cm_origins[(_rc["csv_rel"].replace("\\", "/"), _rc["column_name"])] = _rc.get("origin", "")
    _derived_cols_seen = set()
    _csv_cache = {}
    with open(_manifest_path, encoding="utf-8", newline="") as _mf:
        _mr = csv.DictReader(_mf)
        _req_cols = ["csv_rel", "csv_line", "row_key", "column_name", "value", "cell_origin", "rule_id", "derivation_class", "exact_formula", "source_citation"]
        if list(_mr.fieldnames or []) != _req_cols:
            fail(f"cell_derivation_manifest.csv schema mismatch: {_mr.fieldnames}")
        else:
            ok()
        _m_checked = 0
        for _mrow in _mr:
            _rel = _mrow["csv_rel"].replace("\\", "/")
            _col = _mrow["column_name"]
            _line = int(_mrow["csv_line"])
            _rule = _mrow["rule_id"]
            if _rule not in _valid_rules:
                fail(f"Invalid rule_id in cell_derivation_manifest.csv: {_rel}:{_line}:{_col} -> {_rule}")
                continue
            if _cm_origins.get((_rel, _col)) != "curator_derived":
                fail(f"Manifest cell column not tagged curator_derived in codebook_master.csv: {_rel}::{_col}")
                continue
            _derived_cols_seen.add((_rel, _col))
            if _rel not in _csv_cache:
                _fp = os.path.join(_repo_root_c, _rel)
                with open(_fp, encoding="utf-8", newline="") as _df:
                    _csv_cache[_rel] = list(csv.DictReader(_df))
            _drows = _csv_cache[_rel]
            _idx = _line - 2
            if _idx < 0 or _idx >= len(_drows):
                fail(f"Manifest line out of range: {_rel}:{_line}")
                continue
            _live_val = (_drows[_idx].get(_col) or "").strip()
            if _live_val != _mrow["value"].strip():
                fail(f"Manifest value drift: {_rel}:{_line}:{_col} manifest={_mrow['value']!r} live={_live_val!r}")
            else:
                _m_checked += 1
        if _m_checked > 0:
            ok()
    # Every curator_derived column in codebook_master.csv must have >= 1 cell in manifest (unless all cells empty)
    for (_rel, _col), _orig in _cm_origins.items():
        if _orig == "curator_derived" and (_rel, _col) not in _derived_cols_seen:
            fail(f"curator_derived column missing from cell_derivation_manifest.csv: {_rel}::{_col}")
        elif _orig == "curator_derived":
            ok()

# UTF-8 without BOM + LF enforcement on all CSVs in datasets/ and root
for _walk_root, _dirs, _files in os.walk(_repo_root_c):
    _dirs[:] = [d for d in _dirs if d != ".git"]
    for _fn in _files:
        if _fn.endswith(".csv"):
            _fp = os.path.join(_walk_root, _fn)
            with open(_fp, "rb") as _bf:
                _raw = _bf.read()
            if _raw.startswith(b"\xef\xbb\xbf"):
                fail(f"CSV has UTF-8 BOM (standard is UTF-8 no-BOM): {os.path.relpath(_fp, _repo_root_c)}")
            elif b"\r\n" in _raw:
                fail(f"CSV has CRLF line endings (standard is LF): {os.path.relpath(_fp, _repo_root_c)}")
            else:
                ok()


# ---------------------------------------------------------------------------
# Gate D: Category Value Dictionary (100% Live CSV Membership & UTF-8 LF)
# ---------------------------------------------------------------------------
_cat_dict_path = os.path.join(os.path.dirname(_cm_path), "category_value_dictionary.csv")
if not os.path.exists(_cat_dict_path):
    fail("Missing datasets/category_value_dictionary.csv")
else:
    _cd_raw = open(_cat_dict_path, "rb").read()
    if _cd_raw.startswith(b"\xef\xbb\xbf") or b"\r\n" in _cd_raw:
        fail("category_value_dictionary.csv must be UTF-8 without BOM and LF")
    else:
        ok()
    _cd_cache = {}
    with open(_cat_dict_path, encoding="utf-8", newline="") as _cdf:
        for _cdr in csv.DictReader(_cdf):
            _crel = _cdr["csv_rel"].replace("\\", "/")
            if _crel not in _cd_cache:
                _cfp = os.path.join(REPO, _crel.replace("/", os.sep))
                if not os.path.exists(_cfp):
                    fail(f"category_value_dictionary.csv missing CSV: {_crel}")
                    _cd_cache[_crel] = []
                else:
                    _cd_cache[_crel] = list(csv.DictReader(open(_cfp, encoding="utf-8", newline="")))
            _ccol, _cdim, _cval = _cdr["column_name"], _cdr.get("dimension", "").strip(), _cdr["csv_value"]
            if any((_dr.get(_ccol) or "").strip() == _cval and (not _cdim or (_dr.get("dimension") or "").strip() == _cdim) for _dr in _cd_cache[_crel]):
                ok()
            else:
                fail(f"category_value_dictionary.csv orphan value: {_crel}::{_ccol}({_cdim})={_cval!r}")

# ---------------------------------------------------------------------------
# Gate E: Zero-Anachronism & Anti-Ideological-Modernization Guard
# Enforces 100% literal archival English translation across all primary CSV
# headers, cell values, codebook_master.csv, and category_value_dictionary.csv.
# ---------------------------------------------------------------------------
_ANACHRONISM_GLOBAL_RE = re.compile(
    r"\b(roma|romani|aromanians?|hearing impaired|visually impaired|intellectual disabilit|mentally handicapped|speech-impaired|differently abled|persons? with disabilit|substance abuse|substance use|out of wedlock|domestic worker|sex work|unhoused|unsheltered|feminist|belarusians)\b|\(historical term\)",
    re.I,
)
_ANACHRONISM_COL_RE = re.compile(r"(?:^|_)(roma|romani|aromanians?)(?:_|$)", re.I)

def _check_bg_en_pair(ctx_label, bg_txt, en_txt):
    bgl = (bg_txt or "").lower()
    enl = (en_txt or "").lower()
    if not enl:
        return
    if _ANACHRONISM_GLOBAL_RE.search(enl):
        fail(f"Gate E anachronism/euphemism in {ctx_label}: {_ANACHRONISM_GLOBAL_RE.search(enl).group(0)!r} ({en_txt!r})")
    elif "мохамед" in bgl and re.search(r"\bmuslims?\b", enl):
        fail(f"Gate E BG->EN drift (Мохамедан* -> Muslim) in {ctx_label}: BG={bg_txt!r} EN={en_txt!r}")
    elif "израилт" in bgl and re.search(r"\bjew(s|ish)?\b", enl):
        fail(f"Gate E BG->EN drift (Израилтян* -> Jew/Jewish) in {ctx_label}: BG={bg_txt!r} EN={en_txt!r}")
    elif "холандия" in bgl and re.search(r"\bnetherlands\b", enl):
        fail(f"Gate E BG->EN drift (Холандия -> Netherlands) in {ctx_label}: BG={bg_txt!r} EN={en_txt!r}")
    elif ("англия" in bgl or "великобритания" in bgl) and re.search(r"\bunited kingdom\b", enl):
        fail(f"Gate E BG->EN drift (Англия/Великобритания -> United Kingdom) in {ctx_label}: BG={bg_txt!r} EN={en_txt!r}")
    elif "пиянство" in bgl and re.search(r"\balcoholism\b", enl):
        fail(f"Gate E BG->EN drift (Пиянство -> alcoholism) in {ctx_label}: BG={bg_txt!r} EN={en_txt!r}")
    else:
        ok()

# E1. Scan codebook_master.csv headers & literal_label_en
with open(_cm_path, encoding="utf-8", newline="") as _cmfe:
    for _re_row in csv.DictReader(_cmfe):
        _ek = f"codebook_master::{_re_row['table_stem']}::{_re_row['column_name']}"
        if _ANACHRONISM_COL_RE.search(_re_row["column_name"]):
            fail(f"Gate E anachronistic column name in {_ek}")
        else:
            ok()
        _check_bg_en_pair(_ek, _re_row.get("verbatim_header_bg", ""), _re_row.get("literal_label_en", ""))

# E2. Scan category_value_dictionary.csv
if os.path.exists(_cat_dict_path):
    with open(_cat_dict_path, encoding="utf-8", newline="") as _cdfe:
        for _cde in csv.DictReader(_cdfe):
            _ek = f"cat_dict::{_cde['table_stem']}::{_cde['column_name']}={_cde['csv_value']}"
            _check_bg_en_pair(_ek, _cde.get("verbatim_bg", ""), f"{_cde.get('csv_value', '')} | {_cde.get('literal_en', '')}")

# E3. Scan ALL primary CSV headers and every non-metadata cell
for _cp_e in primary_csvs:
    _rel_e = os.path.relpath(_cp_e, REPO).replace("\\", "/")
    with open(_cp_e, encoding="utf-8", newline="") as _fe:
        _rdr_e = csv.DictReader(_fe)
        _cols_e = list(_rdr_e.fieldnames or [])
        for _ce in _cols_e:
            if _ANACHRONISM_COL_RE.search(_ce):
                fail(f"Gate E anachronistic CSV column header: {_rel_e}::{_ce}")
            else:
                ok()
        _bg_cols_e = [c for c in _cols_e if c.endswith("_bg")]
        _seen_e = set()
        for _row_e in _rdr_e:
            for _bc in _bg_cols_e:
                _ec = _bc[:-3] + "_en"
                if _ec in _cols_e:
                    _bv = (_row_e.get(_bc) or "").strip()
                    _ev = (_row_e.get(_ec) or "").strip()
                    _pk = (_bc, _bv, _ev)
                    if _pk not in _seen_e:
                        _seen_e.add(_pk)
                        _check_bg_en_pair(f"{_rel_e}::{_bc}/{_ec}", _bv, _ev)
            for _c_e in _cols_e:
                if _c_e.startswith("source_") or _c_e in ("note", "notes", "scope_note") or _c_e.endswith("_bg"):
                    continue
                _v_e = (_row_e.get(_c_e) or "").strip()
                if _v_e and _ANACHRONISM_GLOBAL_RE.search(_v_e):
                    _pk2 = (_c_e, _v_e)
                    if _pk2 not in _seen_e:
                        _seen_e.add(_pk2)
                        fail(f"Gate E anachronism/euphemism in {_rel_e}::{_c_e} = {_v_e!r}")

# E4. Homoglyph & Non-ASCII Guard (0 Cyrillic in EN/code; 0 mixed Latin+Cyrillic same-word in BG; 0 non-ASCII headers)
_E_CYR = re.compile(r"[\u0400-\u04FF]")
_E_LAT = re.compile(r"[A-Za-z]")
_E_PLACE_RULES = [
    (re.compile(r"\bveliko\s+tarnovo\b", re.I), 1965),
    (re.compile(r"\bblagoevgrad\b", re.I), 1950),
    (re.compile(r"\bgotse\s+delchev\b", re.I), 1951),
    (re.compile(r"\bsmolyan\b", re.I), 1934),
    (re.compile(r"\bpomorie\b", re.I), 1934),
    (re.compile(r"\bparvomay\b", re.I), 1945),
    (re.compile(r"\bmontana\b", re.I), 1993),
]
for _cp_e4 in primary_csvs:
    _rel_e4 = os.path.relpath(_cp_e4, REPO).replace("\\", "/")
    _bn_e4 = os.path.basename(_cp_e4)
    with open(_cp_e4, encoding="utf-8", newline="") as _fe4:
        _rdr_e4 = csv.DictReader(_fe4)
        _cols_e4 = list(_rdr_e4.fieldnames or [])
        for _ce4 in _cols_e4:
            if not _ce4.isascii():
                fail(f"Gate E non-ASCII column header: {_rel_e4}::{_ce4}")
            else:
                ok()
        _seen_e4 = set()
        for _row_e4 in _rdr_e4:
            _ys4 = (_row_e4.get("year") or _row_e4.get("census_year") or _row_e4.get("ref_date") or "")
            _my4 = re.search(r"(\d{4})", _ys4)
            _yr4 = int(_my4.group(1)) if _my4 else (max([int(x) for x in re.findall(r"(18\d\d|19\d\d)", _bn_e4)] or [9999]))
            for _c4 in _cols_e4:
                _v4 = (_row_e4.get(_c4) or "").strip()
                if not _v4:
                    continue
                _cl4 = _c4.lower()
                if _cl4.endswith(("_en", "_code")):
                    if _E_CYR.search(_v4):
                        fail(f"Gate E Cyrillic homoglyph in {_rel_e4}::{_c4} = {_v4!r}")
                if _cl4.endswith("_bg"):
                    for _wd4 in re.findall(r"[^\s/(),;:\"'\[\]—–\-]+", _v4):
                        if _E_CYR.search(_wd4) and _E_LAT.search(_wd4) and not re.fullmatch(r"[IVXLCDM]+[-–]?[а-яА-Я]+", _wd4):
                            fail(f"Gate E mixed Latin+Cyrillic homoglyph word in {_rel_e4}::{_c4} = {_wd4!r}")
                # Check anachronistic place names in pre-renaming non-crosswalk, non-retrospective rows
                if "crosswalk" not in _bn_e4 and "okruzi_01_28_okruzi_panel" not in _bn_e4 and _cl4.endswith("_en"):
                    for _pp4, _min_yr4 in _E_PLACE_RULES:
                        if _yr4 < _min_yr4 and _pp4.search(_v4):
                            _pk4 = (_bn_e4, _c4, _v4)
                            if _pk4 not in _seen_e4:
                                _seen_e4.add(_pk4)
                                fail(f"Gate E anachronistic place name ({_yr4} < {_min_yr4}) in {_rel_e4}::{_c4} = {_v4!r}")
        ok()

print("=" * 72)
print(f"FINAL INTEGRITY TOTAL: {checks:,} checks executed | {len(errors)} ERRORS")
print("=" * 72)
sys.exit(1 if errors else 0)
