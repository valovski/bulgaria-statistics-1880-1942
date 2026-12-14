#!/usr/bin/env python3
"""
Unified Zero-Dependency Mathematical Verification Suite (v7.2.0)
Kingdom of Bulgaria Statistical Yearbooks Archive (1880-1942)

Runs with Python 3 standard library only (no pandas/numpy required).
Verifies ALL 64 canonical CSV files across all 4 analytical layers + Master Panel provenance registry:
  01_national_time_series/         (Master Panel 62x218 + 29 source tables)
  02_structural_crosstabs_surveys/ (20 sociological crosstabs & census tables)
  03_subnational_regions/          (10 regional tables incl. IPUMS crosswalk)
  04_international_context/        (4 League of Nations benchmark tables)
  master_panel_provenance.csv      (218-variable source & gap registry)
"""
import csv
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))

checks = 0
errors = []
quirks = []

def ok():
    global checks
    checks += 1

def fail(msg):
    global checks
    checks += 1
    errors.append(msg)

def quirk(msg):
    global checks
    checks += 1
    quirks.append(msg)

def load_csv(rel_path):
    full = os.path.join(ROOT, rel_path)
    if not os.path.exists(full):
        fail(f"MISSING FILE: {rel_path}")
        return []
    with open(full, "r", encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    if not rows:
        fail(f"EMPTY CSV: {rel_path}")
    else:
        ok()
    return rows

def to_int(v):
    if v is None or str(v).strip() == "":
        return None
    return int(round(float(v)))

def to_float(v):
    if v is None or str(v).strip() == "":
        return None
    return float(v)

# ==============================================================================
# LAYER 01: NATIONAL TIME SERIES (Master Panel + 28 tables)
# ==============================================================================
print("Verifying Layer 01: National Time Series...")

# 1. Population 1881-1942
for r in load_csv("01_national_time_series/tables/demography_01_population_1881_1942.csv"):
    m, f, t = to_int(r.get("pop_male")), to_int(r.get("pop_female")), to_int(r.get("pop_total"))
    if m is not None and f is not None and t is not None:
        ok() if m + f == t else fail(f"pop {r['year']}: {m}+{f}!={t}")

# 2. Vital Stats National 1890-1941
for r in load_csv("01_national_time_series/tables/demography_02_vital_stats_national_1890_1941.csv"):
    lb, dth, ni = to_int(r.get("live_births")), to_int(r.get("deaths")), to_int(r.get("natural_increase"))
    if lb is not None and dth is not None and ni is not None:
        ok() if lb - dth == ni else fail(f"vital_nat {r['year']}: {lb}-{dth}!={ni}")
    br, dr, nir = to_float(r.get("birth_rate_per_1000")), to_float(r.get("death_rate_per_1000")), to_float(r.get("natural_increase_rate_per_1000"))
    if br is not None and dr is not None and nir is not None:
        ok() if abs((br - dr) - nir) <= 0.21 else quirk(f"vital_nat {r['year']}: rate diff {br}-{dr} vs {nir}")

# 3. Vital Stats Urban/Rural 1913-1941
for r in load_csv("01_national_time_series/tables/demography_03_vital_stats_urban_rural_1913_1941.csv"):
    for k in ("live_births", "deaths", "marriages"):
        u, ru, tot = to_int(r.get(f"urban_{k}")), to_int(r.get(f"rural_{k}")), to_int(r.get(f"total_{k}"))
        if u is not None and ru is not None and tot is not None:
            ok() if u + ru == tot else fail(f"vital_ur {r['year']} {k}")

# 4. Infant Mortality 1912-1941
for r in load_csv("01_national_time_series/tables/demography_04_infant_mortality_1912_1941.csv"):
    m, f, t = to_int(r.get("infant_deaths_male")), to_int(r.get("infant_deaths_female")), to_int(r.get("infant_deaths_total"))
    if m is not None and f is not None and t is not None:
        ok() if m + f == t else fail(f"imr {r['year']}")

# 5. Suicides 1900-1941
for r in load_csv("01_national_time_series/tables/demography_05_suicides_1900_1941.csv"):
    for pref in ("suicides", "attempts"):
        m, f, t = to_int(r.get(f"{pref}_male")), to_int(r.get(f"{pref}_female")), to_int(r.get(f"{pref}_total"))
        if m is not None and f is not None and t is not None:
            ok() if m + f == t else fail(f"suicides {r['year']} {pref}")

# 6. Divorces 1926-1941
for r in load_csv("01_national_time_series/tables/demography_06_divorces_orthodox_1926_1941.csv"):
    u, ru, t = to_int(r.get("divorces_urban")), to_int(r.get("divorces_rural")), to_int(r.get("divorces_total"))
    if u is not None and ru is not None and t is not None:
        ok() if u + ru == t else fail(f"divorces {r['year']}")

# 7. External Migration 1931-1941
rows = load_csv("01_national_time_series/tables/demography_07_external_migration_1931_1941.csv")
by_fp = {}
for r in rows:
    m, f, t = to_int(r["male"]), to_int(r["female"]), to_int(r["total"])
    ok() if m + f == t else fail(f"mig row {r['flow_type']} {r['period']} {r['destination_origin']}")
    by_fp.setdefault((r["flow_type"], r["period_type"], r["period"]), []).append(r)
for (flow, ptype, per), grp in by_fp.items():
    parts = [x for x in grp if x["destination_origin"] != "total"]
    tot = [x for x in grp if x["destination_origin"] == "total"][0]
    tol = 2 if ptype == "five_year_avg" else 0
    ok() if abs(sum(to_int(x["male"]) for x in parts) - to_int(tot["male"])) <= tol and abs(sum(to_int(x["female"]) for x in parts) - to_int(tot["female"])) <= tol else fail(f"mig horiz {flow} {per}")
for flow in ("emigrants", "immigrants"):
    m_rows = [r for r in rows if r["flow_type"] == flow and r["period_type"] == "monthly_1941"]
    a_rows = {r["destination_origin"]: r for r in rows if r["flow_type"] == flow and r["period"] == "1941"}
    for dest, arow in a_rows.items():
        sm = sum(to_int(x["male"]) for x in m_rows if x["destination_origin"] == dest)
        sf = sum(to_int(x["female"]) for x in m_rows if x["destination_origin"] == dest)
        ok() if sm == to_int(arow["male"]) and sf == to_int(arow["female"]) else fail(f"mig 1941 vert {flow} {dest}")

# 8-14. Core socioecon/education/elections/crime structural checks
for rel in [
    "01_national_time_series/tables/economy_01_wages_1895_1941.csv",
    "01_national_time_series/tables/economy_02_cost_of_living_1929_1941.csv",
    "01_national_time_series/tables/economy_03_crop_yields_1896_1940.csv",
    "01_national_time_series/tables/economy_04_consumption_1911_1940.csv",
    "01_national_time_series/tables/education_01_schools_1931_1942.csv",
    "01_national_time_series/tables/politics_01_elections_1903_1940.csv",
    "01_national_time_series/tables/justice_01_crime_1921_1941.csv",
]:
    ok() if len(load_csv(rel)) >= 5 else fail(f"Too few rows: {rel}")

# 15. Strikes 1922-1936
for r in load_csv("01_national_time_series/tables/labor_01_strikes_1922_1936.csv"):
    yr, st = to_int(r["year"]), to_int(r["strikes_declared"])
    s = to_int(r["full_success_strikes"]) + to_int(r["partial_success_strikes"]) + to_int(r["failure_strikes"])
    ok() if s <= st else fail(f"strikes {yr}: {s}>{st}")
    if yr in (1922,1923,1924,1926,1927,1928,1929,1935,1936):
        ok() if s == st else fail(f"strikes exact {yr}: {s}!={st}")

# 16. Work Accidents 1937-1941
for r in load_csv("01_national_time_series/tables/labor_02_work_accidents_1937_1941.csv"):
    t = to_int(r["accidents_total"])
    s_nat = sum(to_int(r[c]) for c in ("nature_death","nature_severe_injury","nature_light_injury","nature_illness"))
    s_out = sum(to_int(r[c]) for c in ("outcome_death","outcome_full_incapacity","outcome_partial_incapacity","outcome_full_recovery","outcome_unspecified"))
    ok() if s_nat == t and s_out == t else fail(f"work_acc {r['year']}")

# 17. Sofia University 1931/32-1941/42
by_ay = {}
for r in load_csv("01_national_time_series/tables/education_02_sofia_university_1931_1942.csv"):
    by_ay.setdefault(r["academic_year"], []).append(r)
for ay, grp in by_ay.items():
    facs = [x for x in grp if x["section"]=="by_faculty" and x["category_code"]!="total"]
    tot = [x for x in grp if x["section"]=="by_faculty" and x["category_code"]=="total"][0]
    pocc = [x for x in grp if x["section"]=="prior_occupation"]
    for col in ("enrolled_male","enrolled_female","enrolled_total","graduated_male","graduated_female","graduated_total"):
        ok() if sum(to_int(x[col]) for x in facs) == to_int(tot[col]) else fail(f"uni {ay} {col}")
    ok() if sum(to_int(x["enrolled_total"]) for x in pocc) == to_int(tot["enrolled_total"]) else fail(f"uni {ay} prior")

# 18. Press 1938-1941
press_tot = {1938:(531,381,912), 1939:(513,393,906), 1940:(522,404,926), 1941:(457,383,840)}
by_dy = {}
for r in load_csv("01_national_time_series/tables/culture_01_periodicals_press_1938_1941.csv"):
    np_v, mg_v, al_v = to_int(r["newspapers"]), to_int(r["magazines"]), to_int(r["total"])
    ok() if np_v + mg_v == al_v else fail(f"press row {r['year']} {r['category_code']}")
    by_dy.setdefault((r["dimension"], to_int(r["year"])), []).append((np_v, mg_v, al_v))
for (dim, yr), vals in by_dy.items():
    s = (sum(x[0] for x in vals), sum(x[1] for x in vals), sum(x[2] for x in vals))
    if dim in ("region","residence") and yr == 1939 and s == (513,392,905):
        quirk("press p.767 Table 4 1939 printed 392 magazines / 905 total vs 393/906 in Tables 1-3")
    elif s == press_tot[yr]:
        ok()
    else:
        fail(f"press sum {dim} {yr}")

# 19. Books 1939-1941
rows = load_csv("01_national_time_series/tables/culture_02_books_1939_1941.csv")
b_tr = ["bg_trans_en","bg_trans_gr","bg_trans_it","bg_trans_la","bg_trans_de","bg_trans_ru","bg_trans_sr","bg_trans_fr","bg_trans_other"]
b_fl = ["fl_en","fl_am","fl_it","fl_de","fl_ru","fl_fr","fl_tr","fl_other"]
all_b = ["bg_original"] + b_tr + ["bg_trans_total","bg_total"] + b_fl + ["fl_total","bilingual","grand_total"]
for r in rows:
    ok() if sum(to_int(r[c]) for c in b_tr) == to_int(r["bg_trans_total"]) else fail(f"books tr {r['year']} {r['subject_code']}")
    ok() if to_int(r["bg_original"]) + to_int(r["bg_trans_total"]) == to_int(r["bg_total"]) else fail(f"books bg {r['year']}")
    ok() if sum(to_int(r[c]) for c in b_fl) == to_int(r["fl_total"]) else fail(f"books fl {r['year']}")
    ok() if to_int(r["bg_total"]) + to_int(r["fl_total"]) + to_int(r["bilingual"]) == to_int(r["grand_total"]) else fail(f"books gt {r['year']}")
for yr in (1939,1940,1941):
    mains = [r for r in rows if to_int(r["year"])==yr and to_int(r["is_subcategory"])==0 and r["subject_code"]!="total"]
    tot = [r for r in rows if to_int(r["year"])==yr and r["subject_code"]=="total"][0]
    for c in all_b:
        ok() if sum(to_int(r[c]) for r in mains) == to_int(tot[c]) else fail(f"books vert {yr} {c}")

# 20. Theaters 1937/38-1941/42
for r in load_csv("01_national_time_series/tables/culture_03_theaters_1937_1942.csv"):
    ok() if to_int(r["perf_matinee"]) + to_int(r["perf_evening"]) == to_int(r["perf_total"]) else fail("theaters perf")
    ok() if to_int(r["new_plays_bg"]) + to_int(r["new_plays_trans"]) == to_int(r["new_plays_total"]) else fail("theaters plays")

# 21. Public Health 1936-1941 (v5.0)
for r in load_csv("01_national_time_series/tables/health_01_public_health_1936_1941.csv"):
    yr = to_int(r["year"])
    ok() if to_int(r["doctors_state"])+to_int(r["doctors_municipal"])+to_int(r["doctors_private"]) == to_int(r["doctors_total"]) else fail(f"health doc {yr}")
    fs = to_int(r["feldshers_state"])+to_int(r["feldshers_municipal"])+to_int(r["feldshers_private"])
    if yr == 1939 and fs == 1180 and to_int(r["feldshers_total"]) == 1190:
        quirk("health p.150 1939 feldshers: 355+157+668=1,180 vs printed total=1,190 (+10)")
    else:
        ok() if fs == to_int(r["feldshers_total"]) else fail(f"health feld {yr}")
    ok() if to_int(r["midwives_state"])+to_int(r["midwives_municipal"])+to_int(r["midwives_private"]) == to_int(r["midwives_total"]) else fail(f"health mid {yr}")

# 22. Infrastructure & Comms 1888-1941 (v5.0)
for r in load_csv("01_national_time_series/tables/infra_01_transport_comms_1888_1941.csv"):
    ok() if to_int(r["year"]) >= 1888 else fail("infra year")

# 23. Prisons 1941 (v5.0)
pr_rows = load_csv("01_national_time_series/tables/justice_02_prisons_1941.csv")
for r in pr_rows:
    ok() if to_int(r["convicted_hard_labor"])+to_int(r["convicted_reclusion"])+to_int(r["convicted_imprisonment"]) == to_int(r["convicted_total"]) else fail(f"prison conv {r['prison_code']}")
    ok() if to_int(r["remand_total"]) + to_int(r["convicted_total"]) == to_int(r["grand_total"]) else fail(f"prison gt {r['prison_code']}")
ok() if sum(to_int(r["grand_total"]) for r in pr_rows) == 7143 else fail("prisons grand total != 7143")

# 24. State Budget 1914, 1936-1941 (v5.0)
by_byr = {}
for r in load_csv("01_national_time_series/tables/economy_05_state_budget_1914_1941.csv"):
    by_byr.setdefault(to_int(r["year"]), []).append(r)
for yr, grp in by_byr.items():
    mins = [x for x in grp if x["budget_section"]=="regular_ministry"]
    reg = [x for x in grp if x["ministry_code"]=="total_regular"][0]
    ext = [x for x in grp if x["ministry_code"]=="total_extraordinary"][0]
    gt  = [x for x in grp if x["ministry_code"]=="grand_total"][0]
    ok() if sum(to_int(x["paid_1000_lv"]) for x in mins) == to_int(reg["paid_1000_lv"]) else fail(f"budget reg {yr}")
    ok() if to_int(reg["paid_1000_lv"]) + to_int(ext["paid_1000_lv"]) == to_int(gt["paid_1000_lv"]) else fail(f"budget gt {yr}")

# 25. Foreign Trade 1891-1941 & Partners 1937-1941 (v5.0)
for r in load_csv("01_national_time_series/tables/economy_06_foreign_trade_1891_1941.csv"):
    ilv, elv, tlv, blv = to_int(r["imports_1000_lv"]), to_int(r["exports_1000_lv"]), to_int(r["total_trade_1000_lv"]), to_int(r["trade_balance_1000_lv"])
    ok() if ilv + elv == tlv and elv - ilv == blv else fail(f"trade {r['year']}")
by_tyr = {}
for r in load_csv("01_national_time_series/tables/economy_06b_foreign_trade_partners_1937_1941.csv"):
    by_tyr.setdefault(to_int(r["year"]), []).append(r)
for yr, grp in by_tyr.items():
    parts = [x for x in grp if x["partner_code"]!="TOTAL"]
    tot = [x for x in grp if x["partner_code"]=="TOTAL"][0]
    ok() if sum(to_int(x["imports_1000_lv"]) for x in parts) == to_int(tot["imports_1000_lv"]) and sum(to_int(x["exports_1000_lv"]) for x in parts) == to_int(tot["exports_1000_lv"]) else fail(f"trade partners {yr}")

# 26. Cooperatives 1938-1941 (v5.0)
by_cyr = {}
for r in load_csv("01_national_time_series/tables/economy_07_cooperatives_1938_1941.csv"):
    by_cyr.setdefault(to_int(r["year"]), []).append(r)
for yr, grp in by_cyr.items():
    parts = [x for x in grp if x["group_code"]!="total"]
    tot = [x for x in grp if x["group_code"]=="total"][0]
    ok() if sum(to_int(x["cooperatives_n"]) for x in parts) == to_int(tot["cooperatives_n"]) and sum(to_int(x["members_n"]) for x in parts) == to_int(tot["members_n"]) else fail(f"coop {yr}")

# 27. Bankruptcies & Protests 1927-1941 (v5.0)
ok() if len(load_csv("01_national_time_series/tables/economy_08_bankruptcies_protests_1927_1941.csv")) == 15 else fail("bankruptcies rows != 15")

# Master Panel check
mp = load_csv("01_national_time_series/bulgaria_master_panel_1881_1942.csv")
ok() if len(mp) == 62 and len(mp[0].keys()) >= 195 else fail(f"Master panel shape {len(mp)} x {len(mp[0].keys())}")

# ==============================================================================
# LAYER 02: STRUCTURAL CROSSTABS & SURVEYS (19 tables)
# ==============================================================================
print("Verifying Layer 02: Structural Crosstabs & Surveys...")

# Households 1934
for fn in ("households_01_size_by_class_1934.csv", "households_02_children_by_class_1934.csv"):
    tot = sum(to_int(r["count"]) for r in load_csv(f"02_structural_crosstabs_surveys/{fn}"))
    if tot == 1284993:
        ok()
    elif fn == "households_01_size_by_class_1934.csv" and tot == 1284943:
        quirk("households_01_size_by_class_1934: sum=1,284,943 due to documented p.33 print quirk (336 vs 386)")
    else:
        fail(f"{fn}: total={tot}")

# Household Budgets 1927-28
by_gb = {}
for r in load_csv("02_structural_crosstabs_surveys/households_03_budgets_by_class_1927_1928.csv"):
    by_gb.setdefault((r["social_group"], r["income_bracket"]), []).append(r)
for (grp, brk), items in by_gb.items():
    m = {x["item_code"]: to_int(x["avg_per_household_lv"]) for x in items}
    s_ri = sum(to_int(x["avg_per_household_lv"]) for x in items if x["budget_side"]=="income" and x["item_type"]=="regular")
    s_ei = sum(to_int(x["avg_per_household_lv"]) for x in items if x["budget_side"]=="income" and x["item_type"]=="extraordinary")
    s_re = sum(to_int(x["avg_per_household_lv"]) for x in items if x["budget_side"]=="expenditure" and x["item_type"]=="regular")
    s_ee = sum(to_int(x["avg_per_household_lv"]) for x in items if x["budget_side"]=="expenditure" and x["item_type"]=="extraordinary")
    if grp=="civil_servants_173" and brk=="60000_72000" and s_ri == m["inc_total_regular"]-5000:
        quirk("hb 1931 p.346 civil_servants 60-72k: printed inc_main_occ_head=33,875 (vs 38,875 implied by cols b/c)")
    else:
        ok() if s_ri == m["inc_total_regular"] else fail(f"hb {grp} {brk} reg_inc")
    ok() if s_ei == m["inc_total_extraordinary"] else fail(f"hb {grp} {brk} ext_inc")
    if grp=="civil_servants_173" and brk=="60000_72000" and s_re == m["exp_total_regular"]-50:
        quirk("hb 1931 p.346 civil_servants 60-72k: printed exp_food=24,933 (vs 24,983 implied by cols b/c)")
    else:
        ok() if s_re == m["exp_total_regular"] else fail(f"hb {grp} {brk} reg_exp")
    ok() if s_ee == m["exp_total_extraordinary"] and m["inc_grand_total"] == m["exp_grand_total"] else fail(f"hb {grp} {brk} bal")

# Census Literacy 1910-1934 (v5.0)
lit_rows = load_csv("02_structural_crosstabs_surveys/census_01_literacy_1910_1934.csv")
for (yr, sc), exp in {("1910","all_ages"):4337513,("1920","all_ages"):4846971,("1926","all_ages"):5478741,("1934","all_ages"):6077939,("1934","age_8plus"):4941848}.items():
    ok() if sum(to_int(r["count"]) for r in lit_rows if r["census_year"]==yr and r["age_scope"]==sc) == exp else fail(f"census_lit {yr} {sc}")

# Census Ethnicity & Religion 1887-1926 (v5.0)
er_rows = load_csv("02_structural_crosstabs_surveys/census_02_ethnicity_religion_1887_1926.csv")
for yr, exp in [("1887",3154375),("1892",3310713),("1900",3744283),("1905",4035575),("1910",4337513),("1920",4846971),("1926",5478741)]:
    ok() if sum(to_int(r["total"]) for r in er_rows if r["classification"]=="religion" and r["census_year"]==yr) == exp else fail(f"census_rel {yr}")
for yr, exp in [("1910",4337513),("1920",4846971),("1926",5478741)]:
    ok() if sum(to_int(r["total"]) for r in er_rows if r["classification"]=="nationality" and r["census_year"]==yr) == exp else fail(f"census_nat {yr}")

# Census Age & Urbanization 1880-1934 (v5.0)
au_rows = load_csv("02_structural_crosstabs_surveys/census_03_age_urbanization_1880_1934.csv")
for yr, exp in [("1910",4337513),("1920",4846971),("1926",5478741),("1934",6077939)]:
    ok() if sum(to_int(r["grand_total"]) for r in au_rows if r["section"]=="age_pyramid" and r["census_year"]==yr) == exp else fail(f"census_age {yr}")

# Land Inequality Farms 1934 (v5.0)
f_rows = load_csv("02_structural_crosstabs_surveys/economy_01_land_inequality_farms_1934.csv")
ok() if sum(to_int(r["farms_n"]) for r in f_rows) == 884869 else fail("farms total != 884869")
ok() if abs(sum(to_float(r["total_area_dca"]) for r in f_rows) - 43684291.5) < 0.2 else fail("farms area mismatch")

# Artisans 1936, Private Employees 1936, Buildings 1910-1934, Radio 1941 (v5.0)
art_rows = load_csv("02_structural_crosstabs_surveys/labor_01_artisans_census_1936.csv")
ok() if sum(to_int(r["count"]) for r in art_rows if r["dimension"]=="education") == 71823 and sum(to_int(r["count"]) for r in art_rows if r["dimension"]=="nationality") == 71823 else fail("artisans total != 71823")
ok() if sum(to_int(r["count"]) for r in load_csv("02_structural_crosstabs_surveys/labor_02_private_employees_1936.csv")) == 15326 else fail("employees total != 15326")
bldg_rows = load_csv("02_structural_crosstabs_surveys/housing_01_buildings_1910_1934.csv")
for yr, exp in [("1910",1247372),("1920",1384895),("1926",1674088),("1934",2043122)]:
    ok() if sum(to_int(r["count"]) for r in bldg_rows if r["census_year"]==yr) == exp else fail(f"buildings {yr}")
ok() if sum(to_int(r["count"]) for r in load_csv("02_structural_crosstabs_surveys/culture_01_radio_subscribers_class_1941.csv")) == 109367 else fail("radio total != 109367")

# Remaining Layer 02 crosstabs (elites, crime, suicides)
for fn in [
    "politics_01_parliament_elite_1939_1940.csv",
    "politics_02_parliament_elites_1899_1931.csv",
    "politics_03_parliament_elites_harmonized_1899_1940.csv",
    "justice_01_convicted_occupation_1941.csv",
    "justice_02_convicted_nationality_1941.csv",
    "justice_03_convicted_recidivism_1941.csv",
    "demography_01_suicides_cause_residence_1941.csv",
    "demography_02_suicides_cause_marital_1941.csv",
]:
    r_list = load_csv(f"02_structural_crosstabs_surveys/{fn}")
    cnt_col = "count" if "count" in r_list[0] else ("seats" if "seats" in r_list[0] else None)
    if cnt_col:
        ok() if all((to_int(x[cnt_col]) or 0) >= 0 for x in r_list) else fail(f"Neg count {fn}")

# ==============================================================================
# LAYER 03: SUBNATIONAL REGIONS (7 tables incl. IPUMS Crosswalk!)
# ==============================================================================
print("Verifying Layer 03: Subnational Regions...")

# 1. Crosswalk
cw = load_csv("03_subnational_regions/region_crosswalk_okruzi_to_oblasti.csv")
ok() if len(cw) == 19 else fail(f"crosswalk rows={len(cw)} != 19")

# 2. Okruzi Population 1920-1926
op = load_csv("03_subnational_regions/okruzi_01_population_density_1920_1926.csv")
ok() if len(op) == 16 and sum(to_int(r["pop_1926_total"]) for r in op) == 5478741 and sum(to_int(r["pop_1920_total"]) for r in op) == 4846971 else fail("okruzi pop sum")
ok() if abs(sum(to_float(r["area_km2"]) for r in op) - 103146.2) < 0.1 else fail("okruzi area sum")

# 3. Okruzi Vital Stats 1909-1928
ov = load_csv("03_subnational_regions/okruzi_02_vital_stats_1909_1928.csv")
for per, exp_b in [("1909-1912",179596),("1919-1922",188234),("1925-1928",192988)]:
    sb = sum(to_int(r["births_total_avg"]) for r in ov if r["period"]==per)
    ok() if abs(sb - exp_b) <= 15 else fail(f"okruzi vital births {per}: {sb} vs {exp_b}")

# 4. Oblasti Vital Stats Harmonized 1909-1941
obv = load_csv("03_subnational_regions/oblasti_01_vital_stats_harmonized_1909_1941.csv")
for per, (em, eb, ed) in [("1909-1912",(35959,179596,99636)),("1933-1936",(52374,170618,88638)),("1941",(61256,149058,85011))]:
    sub = [r for r in obv if r["period"]==per]
    ok() if (sum(to_int(r["marriages_total"]) for r in sub), sum(to_int(r["births_total"]) for r in sub), sum(to_int(r["deaths_total"]) for r in sub)) == (em, eb, ed) else fail(f"oblasti vital {per}")

# 5. Oblasti Multi-Indicator Profile 1939-1941
obm = load_csv("03_subnational_regions/oblasti_02_health_elections_crime_1939_1941.csv")
ok() if sum(to_int(r["doctors_1941"]) or 0 for r in obm) == 3203 else fail("obm doctors")
ok() if sum(to_int(r["elec_1940_voters"]) or 0 for r in obm) == 2175163 else fail("obm voters")
ok() if sum(to_int(r["crimes_1941"]) or 0 for r in obm) == 24369 else fail("obm crimes")

# 6. Chitalishta by region 1939-1941
f_cols = ["founded_pre1870","founded_1871_1880","founded_1881_1890","founded_1891_1900",
          "founded_1901_1905","founded_1906_1910","founded_1911_1915","founded_1916_1920",
          "founded_1921_1925","founded_1926_1930","founded_1931_1935","founded_1936_1940","founded_1941"]
for r in load_csv("03_subnational_regions/culture_01_chitalishta_by_region_1939_1941.csv"):
    ok() if sum(to_int(r[c]) for c in f_cols) == to_int(r["founded_total"]) else fail("chit founded")
    ok() if to_int(r["active_1941"]) + to_int(r["stagnant_1941"]) + to_int(r["ceased_1941"]) == to_int(r["founded_total"]) else fail("chit 1941 status")

# 7. Cinemas by region 1939-1941
cin = load_csv("03_subnational_regions/culture_02_cinemas_by_region_1939_1941.csv")
for r in cin:
    ok() if sum(to_int(r[c]) for c in ("own_private","own_chitalishte","own_society","own_state_muni")) == to_int(r["cinemas_total"]) else fail("cin own")
    ok() if sum(to_int(r[c]) for c in ("days_le100","days_101_200","days_201_300","days_301_365")) == to_int(r["cinemas_total"]) else fail("cin days")
    if to_int(r["films_silent"]) + to_int(r["films_sound"]) == to_int(r["films_total"]):
        ok()
    elif to_int(r["year"]) == 1939 and to_int(r["films_total"]) == 10524:
        quirk("cinemas p.770 1939: silent(29)+sound(10,480)=10,509 vs printed total=10,524 (15 unclassified)")
    else:
        fail("cin films")

# 8. Oblasti Complete Profile 1926-1941 (v7.0)
ob3 = load_csv("03_subnational_regions/oblasti_03_population_taxes_divorces_1926_1941.csv")
ok() if len(ob3) == 8 else fail(f"ob3 rows={len(ob3)}")
ok() if abs(sum(to_float(r["area_km2"]) or 0.0 for r in ob3) - 103146.2) < 0.1 else fail("ob3 area sum")
ok() if sum(to_int(r["pop_1934_total"]) or 0 for r in ob3) == 6090215 else fail("ob3 pop 1934 sum")
ok() if sum(to_int(r["pop_1926_total"]) or 0 for r in ob3) == 5478741 else fail("ob3 pop 1926 sum")
ok() if sum(to_int(r["pharmacies_total_1941"]) or 0 for r in ob3) == 467 else fail("ob3 pharmacies sum")
ok() if sum(to_int(r["divorces_1941"]) or 0 for r in ob3) == 1637 else fail("ob3 divorces 1941 sum")
for r in ob3:
    if r["region_code"] == "OBL_RUSE":
        ok() if r["doctors_per_10k_pop"] == "" and r["turnover_tax_1940_lv_pc"] == "" else fail("ob3 Ruse denominator guard")
    else:
        ok() if to_float(r["doctors_per_10k_pop"]) > 0 and to_float(r["turnover_tax_1940_lv_pc"]) > 0 else fail(f"ob3 pc {r['region_code']}")

# 9. Oblasti Annual Tax Panel 1937-1941 (v7.0)
ob4 = load_csv("03_subnational_regions/oblasti_04_taxes_panel_1937_1941.csv")
for r in ob4:
    ok() if to_int(r["turnover_general_taxpayers"]) + to_int(r["turnover_special_taxpayers"]) == to_int(r["turnover_total_taxpayers"]) else fail("ob4 tt n")
    ok() if to_int(r["turnover_general_1000lv"]) + to_int(r["turnover_special_1000lv"]) == to_int(r["turnover_total_1000lv"]) else fail("ob4 tt lv")
for yr, (exp_tt, exp_pat) in {1937:(210896,50090),1938:(284408,46064),1939:(313437,47329),1940:(401081,49013),1941:(560105,45407)}.items():
    sub = [r for r in ob4 if to_int(r["year"]) == yr and to_int(r["is_subregion_city"]) == 0]
    ok() if sum(to_int(r["turnover_total_1000lv"]) for r in sub) == exp_tt else fail(f"ob4 tt total {yr}")
    ok() if sum(to_int(r["patente_artisans_1000lv"]) for r in sub) == exp_pat else fail(f"ob4 pat total {yr}")

# 10. 16 Okruzi Socioeconomic Profile 1926-1930 (v7.0)
ok3 = load_csv("03_subnational_regions/okruzi_03_socioeconomic_profile_1926_1930.csv")
ok() if len(ok3) == 16 else fail(f"ok3 rows={len(ok3)}")
ok() if sum(to_int(r["farms_1926_n"]) for r in ok3) == 734191 else fail("ok3 farms n")
ok() if abs(sum(to_float(r["farms_area_1926_dca"]) for r in ok3) - 44699870.2) < 0.2 else fail("ok3 farms area")
ok() if sum(to_int(r["agr_workers_1926_total"]) for r in ok3) == 2491351 else fail("ok3 agr workers")
ok() if sum(to_int(r["dept_rev_total_1929_30_lv"]) for r in ok3) == 199109704 else fail("ok3 dept rev")
ok() if sum(to_int(r["dept_exp_total_1929_30_lv"]) for r in ok3) == 192302522 else fail("ok3 dept exp")
ok() if sum(to_int(r["chitalishta_members_1929"]) for r in ok3) == 117305 else fail("ok3 chit mem 1929")
ok() if sum(to_int(r["crimes_1928"]) for r in ok3) == 18878 else fail("ok3 crimes 1928")
ok() if sum(to_int(r["encouraged_factories_1930"]) or 0 for r in ok3) + 12 == 1264 else fail("ok3 factories 1930")

# ==============================================================================
# LAYER 04: INTERNATIONAL CONTEXT (4 tables — secondary League of Nations)
# ==============================================================================
print("Verifying Layer 04: International Context...")
for r in load_csv("04_international_context/intl_01_vital_stats_41_countries_1935_1939.csv"):
    lb, dth, ni = to_int(r["live_births"]), to_int(r["deaths"]), to_int(r["natural_increase"])
    if lb - dth == ni:
        ok()
    elif r["country_code_iso3"] == "IND_BRI" and to_int(r["year"]) == 1937 and lb - dth == 3275882 and ni == 3276082:
        quirk("intl p.833 British India 1937: births-deaths=3,275,882 vs printed 3,276,082 (+200)")
    else:
        fail(f"intl vital {r['country_code_iso3']} {r['year']}")
for r in load_csv("04_international_context/intl_02_life_expectancy_29_countries_1870_1937.csv"):
    m, f = to_float(r["life_exp_male"]), to_float(r["life_exp_female"])
    ok() if m is not None and 20.0 <= m <= 80.0 else fail("intl le male")
    if f is not None:
        ok() if 20.0 <= f <= 80.0 else fail("intl le female")

# 3. International Active Population by Economic Sector (v7.0)
for r in load_csv("04_international_context/intl_03_active_pop_sectors_1910_1934.csv"):
    pcts = [to_float(r[c]) for c in ("pct_agriculture","pct_industry","pct_commerce","pct_army","pct_public_services","pct_domestic") if to_float(r[c]) is not None]
    if pcts:
        s_pct = round(sum(pcts), 1)
        if r["country_code_iso3"] == "BGR":
            ok() if s_pct == 97.5 else fail("intl_03 BGR pct")
        else:
            ok() if 99.8 <= s_pct <= 100.2 else fail(f"intl_03 pct {r['country_code_iso3']}={s_pct}")

# 4. International Radios & Motor Vehicles (v7.0)
for r in load_csv("04_international_context/intl_04_radios_motor_vehicles_1936_1938.csv"):
    a37, t37, tot37 = to_int(r["automobiles_1937"]), to_int(r["trucks_1937"]), to_int(r["vehicles_total_1937"])
    if a37 is not None and t37 is not None:
        ok() if a37 + t37 == tot37 else fail(f"intl_04 veh37 {r['country_code_iso3']}")
    a38, t38, tot38 = to_int(r["automobiles_1938"]), to_int(r["trucks_1938"]), to_int(r["vehicles_total_1938"])
    if a38 is not None and t38 is not None:
        ok() if a38 + t38 == tot38 else fail(f"intl_04 veh38 {r['country_code_iso3']}")

# 5. Master Panel v8.0.0 derived indicator, backfilled education & 1941 denominator hygiene checks
mp_rows = load_csv("01_national_time_series/bulgaria_master_panel_1881_1942.csv")
ok() if len(mp_rows) == 62 and len(mp_rows[0]) == 246 else fail(f"master panel dims {len(mp_rows)}x{len(mp_rows[0])}")
mp_41 = [r for r in mp_rows if r["year"] == "1941"][0]
ok() if mp_41["infra_tel_per_10k_pop"] == "" and mp_41["infra_radio_per_10k_pop"] == "" else fail("master panel 1941 WWII denominator leak!")
ok() if to_float(mp_41["trade_exports_chf_pc"]) > 0 and to_float(mp_41["budget_war_to_edu_ratio"]) > 5.0 else fail("master panel 1941 derived metrics")
ok() if sum(1 for r in mp_rows if r["edu_students_total"] != "") == 23 else fail("master panel education backfill count != 23")

# 6. Historical Education 1911/12 & 1920/21-1930/31 (v7.1)
eduh = load_csv("01_national_time_series/tables/education_01b_schools_historical_1911_1931.csv")
ok() if len(eduh) == 12 else fail(f"eduh rows={len(eduh)}")
for r in eduh:
    s_cols = ["schools_kindergarten","schools_primary","schools_progymnasia","schools_gymnasia","schools_special","schools_vocational","schools_semi_higher","schools_higher","schools_abnormal"]
    t_cols = ["teachers_kindergarten","teachers_primary","teachers_progymnasia","teachers_gymnasia","teachers_special","teachers_vocational","teachers_semi_higher","teachers_higher","teachers_abnormal"]
    u_cols = ["students_kindergarten","students_primary","students_progymnasia","students_gymnasia","students_special","students_vocational","students_semi_higher","students_higher","students_abnormal"]
    ok() if sum(to_int(r[c]) for c in s_cols) == to_int(r["schools_total"]) else fail(f"eduh schools {r['school_year']}")
    ok() if sum(to_int(r[c]) for c in t_cols) == to_int(r["teachers_total"]) else fail(f"eduh teachers {r['school_year']}")
    ok() if sum(to_int(r[c]) for c in u_cols) == to_int(r["students_total"]) else fail(f"eduh students {r['school_year']}")

# 7. Literacy by Nationality 1910-1926 (v7.1)
litn = load_csv("02_structural_crosstabs_surveys/census_01b_literacy_by_nationality_1910_1926.csv")
ok() if len(litn) == 33 else fail(f"litn rows={len(litn)}")
for r in litn:
    ok() if to_int(r["literate_urban_total"]) + to_int(r["literate_rural_total"]) == to_int(r["literate_total"]) else fail("litn horiz tot")
    ok() if to_int(r["literate_male"]) + to_int(r["literate_female"]) == to_int(r["literate_total"]) else fail("litn sex tot")
for yr, exp_t in [("1910", 1453410), ("1920", 2154945), ("1926", 2622093)]:
    ok() if sum(to_int(r["literate_total"]) for r in litn if r["census_year"] == yr) == exp_t else fail(f"litn vert {yr}")

# 8. Provenance & Exclusion Registry Parity (v8.0.0)
prov_rows = load_csv("master_panel_provenance.csv")
mp_cols = list(mp_rows[0].keys())
ok() if len(prov_rows) == len(mp_cols) == 246 else fail(f"provenance rows={len(prov_rows)} vs mp cols={len(mp_cols)}")
ok() if os.path.exists(os.path.join(ROOT, "PROVENANCE_AND_EXCLUSIONS.md")) else fail("missing PROVENANCE_AND_EXCLUSIONS.md")
for idx_p, pr in enumerate(prov_rows):
    cname = pr["variable_name"]
    actual_n = sum(1 for r in mp_rows if r.get(cname, "") != "")
    if cname == mp_cols[idx_p] and to_int(pr["n_non_missing"]) == actual_n and pr["source_csv"] != "" and pr["source_volume_pages"] != "":
        ok()
    else:
        fail(f"provenance mismatch on #{idx_p+1} {cname} (n={pr['n_non_missing']} vs {actual_n})")

# ==============================================================================
# 9. v8.0.0 EXPANSION SUITE (18 new canonical CSVs across Layers 01-04)
# ==============================================================================
print("Verifying v8.0.0 Expansion Suite (18 canonical CSVs)...")

# 9.1 Exchange rates & money supply (1911-1941)
e09 = load_csv("01_national_time_series/tables/economy_09_exchange_rates_money_supply_1911_1941.csv")
ok() if len(e09) == 31 else fail(f"e09 rows={len(e09)}")
for r in e09:
    bn, cn, tot = to_int(r["banknotes_dec_1000_lv"]), to_int(r["coins_dec_1000_lv"]), to_int(r["currency_total_dec_1000_lv"])
    if bn is not None and cn is not None:
        ok() if bn + cn == tot else fail(f"e09 currency sum {r['year']}")
    ok() if to_float(r["fx_chf_100_lv"]) is not None and to_float(r["fx_chf_100_lv"]) > 90.0 else fail(f"e09 chf {r['year']}")

# 9.2 Wholesale prices & urban rents (1914, 1929-1941)
e10 = load_csv("01_national_time_series/tables/economy_10_wholesale_prices_rents_1914_1941.csv")
ok() if len(e10) == 14 else fail(f"e10 rows={len(e10)}")
for r in e10:
    yr = to_int(r["year"])
    g14, g29 = to_float(r["wpi_general_1914"]), to_float(r["wpi_general_1929"])
    if g14 is not None and g29 is not None:
        calc29 = round(g14 / 3304.0 * 100.0, 1)
        if abs(calc29 - g29) <= 0.11:
            ok()
        elif yr == 1940 and g14 == 2520.0 and g29 == 84.8:
            quirk("economy_10 p.590 Table 8 (1940): wpi_general_1929 printed as 84.8 vs 2520/3304*100=76.3")
        else:
            fail(f"e10 wpi ratio {yr}: {calc29} vs {g29}")
    ex, im, tot_c = to_float(r["wpi_export_1934_35"]), to_float(r["wpi_import_1934_35"]), to_float(r["terms_of_trade_export_import_calc"])
    if ex is not None and im is not None:
        ok() if abs(round(ex / im * 100.0, 1) - tot_c) < 0.05 else fail(f"e10 tot {yr}")

# 9.3 Coal & electricity (1896-1941)
e11 = load_csv("01_national_time_series/tables/economy_11_coal_electricity_1896_1941.csv")
ok() if len(e11) == 46 else fail(f"e11 rows={len(e11)}")
for r in e11:
    yr = to_int(r["year"])
    ls, lp, lt = to_int(r["coal_lignite_state_t"]), to_int(r["coal_lignite_private_t"]), to_int(r["coal_lignite_total_t"])
    if ls is not None and lp is not None:
        if ls + lp == lt:
            ok()
        elif yr == 1938 and ls + lp == 1563264 and lt == 1563263:
            quirk("economy_11 p.154 Table 5 (1938): lignite state+private=1,563,264 vs printed total 1,563,263 (-1t)")
        else:
            fail(f"e11 lignite {yr}")
    eh = to_int(r["elec_prod_hydro_1000kwh"])
    if eh is not None:
        es, eo, em, et = to_int(r["elec_prod_steam_1000kwh"]), to_int(r["elec_prod_other_thermal_1000kwh"]), to_int(r["elec_prod_mixed_1000kwh"]) or 0, to_int(r["elec_prod_total_1000kwh"])
        ok() if eh + es + eo + em == et else fail(f"e11 elec sum {yr}")

# 9.4 Industrial wages by sex & age (1937-1941)
l03 = load_csv("01_national_time_series/tables/labor_03_industrial_wages_sex_age_1937_1941.csv")
ok() if len(l03) == 5 else fail(f"l03 rows={len(l03)}")
for r in l03:
    wm, wf, wt = to_float(r["wage_all_male_lv"]), to_float(r["wage_all_female_lv"]), to_float(r["wage_all_total_lv"])
    ok() if wf < wt < wm else fail(f"l03 wage order {r['year']}")
    ok() if abs(round(wf / wm * 100.0, 2) - to_float(r["female_to_male_wage_pct_all"])) < 0.02 else fail(f"l03 ratio {r['year']}")

# 9.5 State pensions & Social Insurance Fund (1926-1941)
s01 = load_csv("01_national_time_series/tables/state_01_pensions_social_insurance_1926_1941.csv")
ok() if len(s01) == 16 else fail(f"s01 rows={len(s01)}")
for r in s01:
    if r["state_pensions_total_n"] != "":
        ok() if sum(to_int(r[c]) for c in ("state_war_invalid_n","state_civil_invalid_n","state_veteran_n","state_national_n","state_invalid_other_n")) == to_int(r["state_pensions_total_n"]) else fail(f"s01 pen n {r['year']}")
        ok() if sum(to_int(r[c]) for c in ("state_war_invalid_1000_lv","state_civil_invalid_1000_lv","state_veteran_1000_lv","state_national_1000_lv","state_invalid_other_1000_lv")) == to_int(r["state_pensions_total_1000_lv"]) else fail(f"s01 pen lv {r['year']}")
    if r["socins_rev_total_1000_lv"] != "":
        ok() if sum(to_int(r[c]) for c in ("socins_contrib_accident_1000_lv","socins_contrib_illness_maternity_1000_lv","socins_contrib_invalidity_oldage_1000_lv","socins_contrib_unemployment_1000_lv")) == to_int(r["socins_contrib_total_1000_lv"]) else fail(f"s01 contrib {r['year']}")
        ok() if to_int(r["socins_contrib_total_1000_lv"]) + to_int(r["socins_state_subsidy_1000_lv"]) + (to_int(r["socins_capital_interest_1000_lv"]) or 0) + to_int(r["socins_other_rev_1000_lv"]) == to_int(r["socins_rev_total_1000_lv"]) else fail(f"s01 rev {r['year']}")
        ok() if sum(to_int(r[c]) for c in ("socins_exp_med_accident_1000_lv","socins_exp_med_illness_1000_lv","socins_exp_cash_accident_1000_lv","socins_exp_cash_illness_1000_lv","socins_exp_cash_unemployment_1000_lv","socins_exp_pen_accident_1000_lv","socins_exp_pen_inv_oldage_1000_lv","socins_exp_admin_1000_lv","socins_exp_other_1000_lv")) == to_int(r["socins_exp_total_1000_lv"]) else fail(f"s01 exp {r['year']}")

# 9.6 Compulsory Labor Service (1926-1939)
s02 = load_csv("01_national_time_series/tables/state_02_compulsory_labor_service_1926_1939.csv")
ok() if len(s02) == 14 else fail(f"s02 rows={len(s02)}")
for r in s02:
    if r["conscripts_total"] != "":
        ok() if sum(to_int(r[c]) for c in ("conscripts_railways_ports","conscripts_public_works","conscripts_agri_commerce","conscripts_war_ministry","conscripts_labor_dir","conscripts_other")) == to_int(r["conscripts_total"]) else fail(f"s02 men {r['year']}")
    if r["workdays_state_total"] != "":
        ok() if to_int(r["workdays_roads_rail"]) + to_int(r["workdays_other_state"]) == to_int(r["workdays_state_total"]) else fail(f"s02 days {r['year']}")
    if r["rev_total_1000_lv"] != "":
        diff = to_int(r["rev_total_1000_lv"]) - to_int(r["exp_total_1000_lv"])
        pr_sur = to_int(r["surplus_deficit_1000_lv"])
        if diff == pr_sur:
            ok()
        elif r["year"] == "1926" and diff == 15744 and pr_sur == 15740:
            quirk("state_02 p.452 Table 6 (1926/27): rev-exp=15,744k lv vs printed surplus 15,740k lv (-4k lv)")
        else:
            fail(f"s02 bal {r['year']}")

# 9.7 Suicides by religion & nationality (1941)
d03 = load_csv("02_structural_crosstabs_surveys/demography_03_suicides_religion_nationality_1941.csv")
ok() if len(d03) == 20 else fail(f"d03 rows={len(d03)}")
for r in d03:
    nt = sum(to_int(r[c]) for c in ("nat_bulgarians","nat_turks","nat_roma","nat_jews","nat_other"))
    rt = sum(to_int(r[c]) for c in ("rel_orthodox","rel_catholic","rel_protestant","rel_armenian_gregorian","rel_muslim","rel_israelite"))
    ok() if nt == to_int(r["total_by_nationality"]) == rt == to_int(r["total_by_religion"]) else fail(f"d03 sum {r['period']} {r['residence']} {r['outcome']} {r['sex']}")

# 9.8 Newlywed literacy (1906-1941)
d04 = load_csv("02_structural_crosstabs_surveys/demography_04_newlywed_literacy_1906_1941.csv")
ok() if len(d04) == 12 else fail(f"d04 rows={len(d04)}")
for r in d04:
    ok() if to_int(r["newlyweds_male"]) + to_int(r["newlyweds_female"]) == to_int(r["newlyweds_total"]) else fail("d04 newlyweds")
    ok() if to_int(r["literate_male"]) + to_int(r["literate_female"]) == to_int(r["literate_total"]) else fail("d04 literate")

# 9.9 Debt relief by profession & oblast (1934)
dr34 = load_csv("02_structural_crosstabs_surveys/economy_02_debt_relief_profession_1934.csv")
ok() if len(dr34) == 14 else fail(f"dr34 rows={len(dr34)}")
for r in dr34:
    ok() if to_int(r["farmers_debtors_n"]) + to_int(r["artisans_debtors_n"]) + to_int(r["merchants_debtors_n"]) == to_int(r["total_debtors_n"]) else fail("dr34 n")
    ok() if to_int(r["farmers_debt_1000_lv"]) + to_int(r["artisans_debt_1000_lv"]) + to_int(r["merchants_debt_1000_lv"]) == to_int(r["total_debt_1000_lv"]) else fail("dr34 lv")
ok() if sum(to_int(r["total_debtors_n"]) for r in dr34) == 265579 and sum(to_int(r["total_debt_1000_lv"]) for r in dr34) == 6461634 else fail("dr34 grand total")

# 9.10 Foreign capital in joint-stock companies (1937-1941)
fc41 = load_csv("02_structural_crosstabs_surveys/economy_03_foreign_capital_joint_stock_1937_1941.csv")
ok() if len(fc41) == 24 else fail(f"fc41 rows={len(fc41)}")
for r in fc41:
    sp = round(sum(to_float(r[c]) for c in ("credit_paid_mln_lv","insurance_paid_mln_lv","industrial_paid_mln_lv","commercial_paid_mln_lv","transport_paid_mln_lv")), 1)
    ok() if abs(sp - to_float(r["total_paid_mln_lv"])) <= 0.11 else fail(f"fc41 paid {r['origin_country']} {r['year']}")
ok() if abs(sum(to_float(r["total_paid_mln_lv"]) for r in fc41 if r["record_type"] == "foreign_country") - 1220.6) <= 0.11 else fail("fc41 foreign sum")

# 9.11 Public debt schedule (1911-1942)
pds = load_csv("02_structural_crosstabs_surveys/economy_04_public_debt_schedule_1911_1942.csv")
ok() if len(pds) == 32 else fail(f"pds rows={len(pds)}")
ok() if sum(to_int(r["balance_1942_jun30_gold_fr_1000"]) for r in pds if r["debt_class"].startswith("external")) == 471751 else fail("pds ext gf")
ok() if sum(to_int(r["balance_1942_jun30_leva_1000"]) for r in pds if r["debt_class"].startswith("external")) == 12599995 else fail("pds ext lv")
ok() if sum(to_int(r["balance_1942_jun30_gold_fr_1000"]) for r in pds if r["debt_class"].startswith("internal")) == 790295 else fail("pds int gf")
ok() if sum(to_int(r["balance_1942_jun30_leva_1000"]) for r in pds if r["debt_class"].startswith("internal")) == 21108004 else fail("pds int lv")

# 9.12 Civil Servants Pension Census (1937)
cs37 = load_csv("02_structural_crosstabs_surveys/labor_03_civil_servants_pension_census_1937.csv")
ok() if len(cs37) == 18 else fail(f"cs37 rows={len(cs37)}")
for r in cs37:
    s_edu = sum(to_int(r[c]) for c in ("edu_primary_incomplete","edu_primary_complete","edu_secondary_incomplete","edu_secondary_complete","edu_higher_incomplete","edu_higher_complete","edu_illiterate","edu_self_taught"))
    ok() if s_edu == to_int(r["total_civil_servants"]) else fail(f"cs37 row {r['sex']} {r['monthly_salary_bracket_lv']}")
ok() if sum(to_int(r["total_civil_servants"]) for r in cs37) == 138126 else fail("cs37 grand total")

# 9.13 State civil service by ministry (1941-1942)
csm = load_csv("02_structural_crosstabs_surveys/state_01_civil_service_ministries_1941_1942.csv")
ok() if len(csm) == 19 else fail(f"csm rows={len(csm)}")
ok() if sum(to_int(r["staff_1941"]) or 0 for r in csm if r["budget_category"] == "state_budget") == 108764 else fail("csm staff 41")
ok() if sum(to_int(r["staff_1942"]) or 0 for r in csm if r["budget_category"] == "state_budget") == 126018 else fail("csm staff 42")
ok() if sum(to_int(r["credits_1942_net_1000_lv"]) or 0 for r in csm if r["budget_category"] == "state_budget") == 6023182 else fail("csm credits 42")

# 9.14 Army, Gendarmerie & Border Guard (1930)
arm = load_csv("02_structural_crosstabs_surveys/military_01_army_gendarmerie_1930.csv")
ok() if len(arm) == 12 else fail(f"arm rows={len(arm)}")
for r in arm:
    ok() if to_int(r["officers"]) + to_int(r["ncos"]) + to_int(r["volunteers"]) == to_int(r["personnel_total_calc"]) else fail(f"arm row {r['unit_type']}")
ok() if sum(to_int(r["personnel_total_calc"]) for r in arm) == 28520 and sum(to_int(r["horses"]) for r in arm) == 6391 else fail("arm totals")

# 9.15 Civil Society: 156 unions & associations (1932/1933)
civ = load_csv("02_structural_crosstabs_surveys/civil_society_01_unions_associations_1932_1933.csv")
ok() if len(civ) == 156 else fail(f"civ rows={len(civ)}")
for r in civ:
    diff = to_int(r["revenue_lv"]) - to_int(r["expenditure_lv"])
    sd = to_int(r["surplus_deficit_lv"])
    if diff == sd:
        ok()
    elif r["category_code"] == "V" and r["item_no"] == "17" and diff == 16203 and sd == 16213:
        quirk("civil_society_01 1934_G26 p.375 V.17 (Samaritaine): rev-exp=16,203 vs printed surplus 16,213 (+10 lv)")
    else:
        fail(f"civ bal {r['category_code']}.{r['item_no']}")

# 9.16 Urban city populations (1887-1934, 102 cities)
cit = load_csv("03_subnational_regions/cities_01_urban_population_1887_1934.csv")
ok() if len(cit) == 102 else fail(f"cit rows={len(cit)}")
for r in cit:
    p00, p10, g00 = to_int(r["pop_1900"]), to_int(r["pop_1910"]), to_float(r["growth_pct_1900_1910"])
    if p00 and p10 and g00 is not None:
        ok() if abs(round((p10 - p00) / p00 * 100.0, 1) - g00) <= 0.11 else fail(f"cit g00 {r['city_bg']}")
    p20, p34, g20 = to_int(r["pop_1920"]), to_int(r["pop_1934_or_1941"]), to_float(r["growth_pct_1920_1934"])
    if p20 and p34 and g20 is not None:
        ok() if abs(round((p34 - p20) / p20 * 100.0, 1) - g20) <= 0.11 else fail(f"cit g20 {r['city_bg']}")

# 9.17 International Foreign Trade (43 countries, 1934-1940) & Public Debt (39 countries, 1938-1940)
it5 = load_csv("04_international_context/intl_05_foreign_trade_43_countries_1934_1940.csv")
ok() if len(it5) == 43 else fail(f"it5 rows={len(it5)}")
for r in it5:
    ok() if to_int(r["imports_1934"]) > 0 and to_int(r["exports_1934"]) > 0 else fail(f"it5 1934 {r['country_code_iso3']}")
it6 = load_csv("04_international_context/intl_06_public_debt_39_countries_1938_1940.csv")
ok() if len(it6) == 39 else fail(f"it6 rows={len(it6)}")
for r in it6:
    ic, ifl, itot, etot, dtot = to_int(r["internal_consolidated_mln"]), to_int(r["internal_floating_mln"]), to_int(r["internal_total_mln"]), to_int(r["external_total_mln"]), to_int(r["debt_total_mln"])
    if ic is not None and ifl is not None and itot is not None:
        ok() if ic + ifl == itot else fail(f"it6 int {r['country_code_iso3']}")
    if itot is not None and etot is not None and dtot is not None:
        if itot + etot == dtot:
            ok()
        elif r["country_code_iso3"] == "BGR" and itot + etot == 22864 and dtot == 28864:
            quirk("intl_06 1941_G33 p.871 Bulgaria: internal(10,173)+external(12,691)=22,864 vs printed 28,864 (+6,000 mln lv)")
        else:
            fail(f"it6 tot {r['country_code_iso3']}")

print("\n" + "="*72)
print(f"UNIFIED v8.0.0 VERIFICATION COMPLETE: {checks} independent checks executed.")
print(f"  Documented original primary-source print quirks : {len(quirks)}")
print(f"  Verification ERRORS                             : {len(errors)}")
print("="*72)
if quirks:
    print("\nDocumented Original Print Quirks (preserved faithfully as printed):")
    for q in quirks:
        print(f"  [QUIRK] {q}")
if errors:
    print("\nERRORS FOUND:")
    for e in errors[:30]:
        print(f"  [ERROR] {e}")
    sys.exit(1)
sys.exit(0)
