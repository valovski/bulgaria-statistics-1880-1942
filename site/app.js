/* ==========================================================================
   Interactive Research Explorer — Redesigned Application Module (v7.2.0)
   Kingdom of Bulgaria Statistical Yearbooks Archive (1880-1942)
   Trilingual (EN / BG / DE) · Above-the-fold charts · Rich hover tooltips
   ========================================================================== */

import {
  UI_STRINGS,
  DOMAIN_LABELS,
  getVarDomain,
  getVarLabel,
  getCompareLabel,
  getCatLabel
} from "./i18n.js";
import {
  PRINT_QUIRKS,
  LAYER02_RULES,
  ANALYTICAL_VIEWS,
  getVarScale,
  getMasterVarWarnings,
  getTableWarnings,
  resolveWarning
} from "./rules.js";

const STATE = {
  lang: "en",
  tab: "explorer",
  subComp: "intl",
  datasetBase: "./datasets",
  datapackage: null,
  masterRows: [],
  masterCols: [],
  provenanceMap: {},
  csvCache: {},
  previewPath: null,
  previewRows: [],
  previewCols: [],
  previewSortCol: null,
  previewSortAsc: true,
  previewPage: 0,
  previewQuery: "",
  compOverrides: {}
};

const PAGE_SIZE = 40;
const PLOT_FONT = { family: "Inter, -apple-system, BlinkMacSystemFont, sans-serif", size: 12, color: "#161e29" };
const HOVER_STYLE = { bgcolor: "#161e29", bordercolor: "#161e29", font: { family: "Inter, sans-serif", size: 12, color: "#f6f8fa" } };

/* --------------------------------------------------------------------------
   Utilities
   -------------------------------------------------------------------------- */
function esc(val) {
  if (val === null || val === undefined) return "";
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function t(key) {
  return (UI_STRINGS[STATE.lang] && UI_STRINGS[STATE.lang][key]) || UI_STRINGS.en[key] || key;
}

function toNum(v) {
  if (v === null || v === undefined || String(v).trim() === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function fmtNum(n, digits = 2) {
  if (n === null || n === undefined || !Number.isFinite(n)) return "NA";
  const sep = STATE.lang === "en" ? "," : STATE.lang === "de" ? "." : " ";
  const dec = STATE.lang === "en" ? "." : ",";
  const fixed = Number.isInteger(n) ? String(n) : n.toFixed(digits).replace(/\.?0+$/, "");
  const [intPart, fracPart] = fixed.split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  return fracPart !== undefined ? `${grouped}${dec}${fracPart}` : grouped;
}

function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(2)} MB`;
}

async function detectDatasetBase() {
  const candidates = window.location.pathname.includes("/site/")
    ? ["../datasets", "./datasets"]
    : ["./datasets", "../datasets"];
  for (const base of candidates) {
    try {
      const res = await fetch(`${base}/datapackage.json`);
      if (res.ok) {
        STATE.datasetBase = base;
        STATE.datapackage = await res.json();
        return;
      }
    } catch (_) {}
  }
  throw new Error("Unable to locate datasets/datapackage.json. Serve via HTTP or GitHub Pages.");
}

async function loadCsv(relPath) {
  if (STATE.csvCache[relPath]) return STATE.csvCache[relPath];
  const res = await fetch(`${STATE.datasetBase}/${relPath}`);
  if (!res.ok) throw new Error(`HTTP ${res.status} loading ${relPath}`);
  const text = await res.text();
  const parsed = window.Papa.parse(text.replace(/^\uFEFF/, ""), { header: true, skipEmptyLines: true });
  const result = { rows: parsed.data, cols: parsed.meta.fields || [] };
  STATE.csvCache[relPath] = result;
  return result;
}

/* Compact Collapsible Methodological Notes Drawer */
function renderWarnings(containerEl, warningKeys, forceOpen = false) {
  if (!warningKeys || !warningKeys.length) {
    containerEl.innerHTML = "";
    return;
  }
  const items = warningKeys
    .map(k => (typeof k === "object" && k.text) ? k : resolveWarning(k, STATE.lang))
    .filter(Boolean);
  if (!items.length) {
    containerEl.innerHTML = "";
    return;
  }

  const warnCount = items.filter(i => i.level === "warn").length;
  const quirkCount = items.filter(i => i.level === "quirk").length;
  const infoCount = items.filter(i => i.level === "info").length;
  const isOpen = forceOpen || warnCount > 0 || quirkCount > 0;
  const borderClass = warnCount > 0 ? "has-critical" : (quirkCount > 0 ? "has-quirk" : "");

  const chips = [];
  if (warnCount) chips.push(`<span class="note-chip chip-warn">⚠ ${warnCount}</span>`);
  if (quirkCount) chips.push(`<span class="note-chip chip-quirk">◆ ${quirkCount} [QUIRK]</span>`);
  if (infoCount) chips.push(`<span class="note-chip chip-info">ℹ ${infoCount}</span>`);

  const body = items.map(w => `<div class="warn-item warn-${esc(w.level)}">${esc(w.text)}</div>`).join("");
  containerEl.innerHTML = `
    <details class="notes-details ${borderClass}" ${isOpen ? "open" : ""}>
      <summary class="notes-summary">
        <span>${esc(t("notesBarLabel"))} (${items.length})</span>
        <span class="notes-chips">${chips.join("")}</span>
      </summary>
      <div class="notes-body">${body}</div>
    </details>`;
}

function copyText(text, btnEl) {
  navigator.clipboard?.writeText(text).then(() => {
    const old = btnEl.textContent;
    btnEl.textContent = t("copied");
    setTimeout(() => { btnEl.textContent = old; }, 1400);
  });
}

function downloadCsvFile(filename, cols, rows) {
  const csv = window.Papa.unparse({ fields: cols, data: rows.map(r => cols.map(c => r[c] ?? "")) });
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

/* --------------------------------------------------------------------------
   Exact Chi-Square p-value (Regularized Upper Incomplete Gamma)
   -------------------------------------------------------------------------- */
function logGamma(z) {
  const g = 7;
  const p = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7
  ];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  z -= 1;
  let x = p[0];
  for (let i = 1; i < g + 2; i++) x += p[i] / (z + i);
  const tVal = z + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(tVal) - tVal + Math.log(x);
}

function gammaP(a, x) {
  if (x <= 0) return 0;
  const gln = logGamma(a);
  if (x < a + 1) {
    let ap = a, sum = 1 / a, del = sum;
    for (let n = 1; n <= 200; n++) {
      ap += 1;
      del *= x / ap;
      sum += del;
      if (Math.abs(del) < Math.abs(sum) * 1e-12) break;
    }
    return sum * Math.exp(-x + a * Math.log(x) - gln);
  }
  let b = x + 1 - a, c = 1 / 1e-30, d = 1 / b, h = d;
  for (let i = 1; i <= 200; i++) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < 1e-30) d = 1e-30;
    c = b + an / c;
    if (Math.abs(c) < 1e-30) c = 1e-30;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 1e-12) break;
  }
  return 1 - Math.exp(-x + a * Math.log(x) - gln) * h;
}

function chiSqPValue(chiSq, df) {
  if (!Number.isFinite(chiSq) || df <= 0) return NaN;
  if (chiSq <= 0) return 1;
  return Math.max(0, Math.min(1, 1 - gammaP(df / 2, chiSq / 2)));
}

/* --------------------------------------------------------------------------
   Language, Tooltips & Navigation
   -------------------------------------------------------------------------- */
function applyTranslations() {
  document.documentElement.lang = STATE.lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (UI_STRINGS[STATE.lang][key]) el.textContent = UI_STRINGS[STATE.lang][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (UI_STRINGS[STATE.lang][key]) el.placeholder = UI_STRINGS[STATE.lang][key];
  });
  document.querySelectorAll("[data-tip-key]").forEach(el => {
    const txt = t(el.getAttribute("data-tip-key"));
    el.setAttribute("data-tip", txt);
    el.setAttribute("title", txt);
  });
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === STATE.lang);
  });

  populateVarSelects(true);
  populateCrosstabTableSelect(true);
  renderTimeSeries();
  renderSelectedViews();
  renderMethodsLists();
  renderCatalogTable();
  if (STATE.previewPath) renderCatalogPreview();
  if (STATE.tab === "compare") renderCompareTab();
  if (STATE.tab === "crosstabs") initCrosstabTable(true);
}

function switchTab(tabName) {
  STATE.tab = tabName;
  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach(p => {
    p.classList.toggle("active", p.id === `tab-${tabName}`);
  });
  if (tabName === "explorer") renderTimeSeries();
  if (tabName === "compare") renderCompareTab();
  if (tabName === "crosstabs") initCrosstabTable(false);
}

function updateStaticDatasetLinks() {
  document.querySelectorAll('a[href^="./datasets/"]').forEach(a => {
    const suffix = a.getAttribute("href").replace("./datasets/", "");
    a.setAttribute("href", `${STATE.datasetBase}/${suffix}`);
  });
}

/* --------------------------------------------------------------------------
   TAB 1: TIME SERIES EXPLORER (LAYER 01 · 218 VARIABLES WITH OPTGROUPS)
   -------------------------------------------------------------------------- */
function populateVarSelects(preserve = false) {
  const sel1 = document.getElementById("ts-var1");
  const sel2 = document.getElementById("ts-var2");
  const prev1 = preserve ? sel1.value : (sel1.value || "birth_rate_per1000");
  const prev2 = preserve ? sel2.value : (sel2.value || "death_rate_per1000");

  const numericCols = STATE.masterCols.filter(c => c !== "year" && c !== "territory_regime");
  const byDomain = {};
  for (const k of Object.keys(DOMAIN_LABELS)) byDomain[k] = [];
  for (const c of numericCols) {
    const d = getVarDomain(c);
    if (!byDomain[d]) byDomain[d] = [];
    byDomain[d].push(c);
  }

  const buildGroupedOpts = includeNone => {
    let out = includeNone ? `<option value="">${esc(t("noneOption"))}</option>` : "";
    for (const [dKey, cols] of Object.entries(byDomain)) {
      if (!cols.length) continue;
      const dLbl = (DOMAIN_LABELS[dKey] && (DOMAIN_LABELS[dKey][STATE.lang] || DOMAIN_LABELS[dKey].en)) || dKey;
      out += `<optgroup label="${esc(dLbl)}">`;
      for (const c of cols) {
        out += `<option value="${esc(c)}">${esc(getVarLabel(c, STATE.lang))} [${esc(c)}]</option>`;
      }
      out += `</optgroup>`;
    }
    return out;
  };

  sel1.innerHTML = buildGroupedOpts(false);
  sel2.innerHTML = buildGroupedOpts(true);

  sel1.value = numericCols.includes(prev1) ? prev1 : numericCols[0];
  sel2.value = numericCols.includes(prev2) ? prev2 : "";
}

function renderTimeSeries() {
  if (!STATE.masterRows.length || !window.Plotly) return;
  const var1 = document.getElementById("ts-var1").value;
  const var2 = document.getElementById("ts-var2").value;
  const yStart = Math.max(1881, Number(document.getElementById("ts-start").value) || 1881);
  const yEnd = Math.min(1942, Number(document.getElementById("ts-end").value) || 1942);

  const rows = STATE.masterRows.filter(r => {
    const yr = Number(r.year);
    return yr >= yStart && yr <= yEnd;
  });

  const years = rows.map(r => Number(r.year));
  const lbl1 = getVarLabel(var1, STATE.lang);
  const ctxLines = rows.map(r => {
    const parts = [`${t("hoverTerritory")}: ${r.territory_regime} (${r.area_km2} km²)`];
    if (r.flag_war_period === "1") parts.push(`⚠ ${t("hoverWar")}`);
    if (r.flag_calendar_1916 === "1") parts.push(`◆ ${t("hoverCal1916")}`);
    return parts.join("<br>");
  });

  const traces = [
    {
      x: years,
      y: rows.map(r => toNum(r[var1])),
      customdata: ctxLines,
      type: "scatter",
      mode: "lines+markers",
      name: lbl1,
      line: { color: "#173f63", width: 2.5 },
      marker: { size: 5.5, color: "#173f63" },
      connectgaps: false,
      hovertemplate: `<b>${esc(lbl1)}</b>: %{y}<br><span style="color:#b8c7d9">%{customdata}</span><extra></extra>`
    }
  ];

  const layout = {
    font: PLOT_FONT,
    hoverlabel: HOVER_STYLE,
    margin: { t: 46, r: var2 ? 68 : 26, b: 44, l: 64 },
    paper_bgcolor: "#ffffff",
    plot_bgcolor: "#fcfbf8",
    hovermode: "x unified",
    legend: { orientation: "h", y: 1.13, x: 0, font: { size: 12 } },
    xaxis: { title: t("axisYear"), gridcolor: "#edeae2", dtick: 5, zeroline: false },
    yaxis: { title: lbl1, gridcolor: "#edeae2", automargin: true, zeroline: false },
    shapes: [],
    annotations: []
  };

  if (var2) {
    const lbl2 = getVarLabel(var2, STATE.lang);
    traces.push({
      x: years,
      y: rows.map(r => toNum(r[var2])),
      yaxis: "y2",
      type: "scatter",
      mode: "lines+markers",
      name: lbl2,
      line: { color: "#b84a27", width: 2.3, dash: "dot" },
      marker: { size: 5, symbol: "square", color: "#b84a27" },
      connectgaps: false,
      hovertemplate: `<b>${esc(lbl2)}</b>: %{y}<extra></extra>`
    });
    layout.yaxis2 = {
      title: lbl2,
      overlaying: "y",
      side: "right",
      showgrid: false,
      automargin: true
    };
  }

  if (document.getElementById("ov-wars").checked) {
    for (const [a, b] of [[1912, 1913], [1915, 1918], [1941, 1942]]) {
      if (b >= yStart && a <= yEnd) {
        layout.shapes.push({
          type: "rect", xref: "x", yref: "paper",
          x0: Math.max(a - 0.4, yStart), x1: Math.min(b + 0.4, yEnd),
          y0: 0, y1: 1,
          fillcolor: "rgba(184, 74, 39, 0.09)",
          line: { width: 0 }
        });
      }
    }
  }

  if (document.getElementById("ov-territories").checked) {
    const tShifts = [
      [1886, "96.3k km²", 1.0, "center"],
      [1914, "111.8k km²", 1.0, "right"],
      [1916, "114.4k km²", 0.93, "left"],
      [1920, "103.1k km²", 1.0, "left"],
      [1941, "110.8k km²", 1.0, "center"]
    ];
    for (const [yr, lbl, yPos, xAnc] of tShifts) {
      if (yr >= yStart && yr <= yEnd) {
        layout.shapes.push({
          type: "line", xref: "x", yref: "paper", x0: yr, x1: yr, y0: 0, y1: 1,
          line: { color: "rgba(23, 63, 99, 0.28)", width: 1, dash: "dash" }
        });
        layout.annotations.push({
          x: yr, y: yPos, xref: "x", yref: "paper", text: lbl, showarrow: false,
          xanchor: xAnc, yanchor: "bottom", font: { size: 9.5, color: "#556272" }
        });
      }
    }
  }

  if (document.getElementById("ov-calendar").checked && 1916 >= yStart && 1916 <= yEnd) {
    layout.shapes.push({
      type: "line", xref: "x", yref: "paper", x0: 1916, x1: 1916, y0: 0, y1: 1,
      line: { color: "#7d4da2", width: 1.5, dash: "dot" }
    });
    layout.annotations.push({
      x: 1916, y: 0.03, xref: "x", yref: "paper", text: "1916 (352d)", showarrow: false,
      font: { size: 10.5, color: "#7d4da2" }
    });
  }

  if (document.getElementById("ov-currency").checked) {
    for (const [yr, lbl] of [[1916, "Inflation"], [1924, "Stabilized Lev"]]) {
      if (yr >= yStart && yr <= yEnd) {
        layout.shapes.push({
          type: "line", xref: "x", yref: "paper", x0: yr, x1: yr, y0: 0, y1: 1,
          line: { color: "#c27d1a", width: 1.3, dash: "dashdot" }
        });
        layout.annotations.push({
          x: yr, y: 0.93, xref: "x", yref: "paper", text: lbl, showarrow: false,
          font: { size: 10, color: "#8c570b" }
        });
      }
    }
  }

  window.Plotly.react("ts-chart", traces, layout, { responsive: true, displaylogo: false });

  const wKeys = [...new Set([...getMasterVarWarnings(var1), ...(var2 ? getMasterVarWarnings(var2) : [])])];
  renderWarnings(document.getElementById("ts-warnings"), wKeys);

  const vars = [var1, ...(var2 ? [var2] : [])];
  const brief = vars.map(v => {
    const p = STATE.provenanceMap[v];
    return p ? `${v}: ${p.source_volume_pages} (${p.year_min}–${p.year_max}, n=${p.n_non_missing})` : v;
  }).join("  |  ");
  document.getElementById("ts-provenance").innerHTML = `
    <details class="notes-details">
      <summary class="notes-summary">
        <span>${esc(t("toggleProvenance"))}</span>
        <span class="mono-meta">${esc(brief)}</span>
      </summary>
      <div class="notes-body">
        <div class="provenance-grid">${vars.map(v => renderProvenanceCard(v)).join("")}</div>
      </div>
    </details>`;
}

function renderProvenanceCard(varName) {
  const p = STATE.provenanceMap[varName];
  if (!p) return "";
  return `
    <div class="prov-card">
      <h4><span>${esc(getVarLabel(varName, STATE.lang))}</span> <code>${esc(varName)}</code></h4>
      <dl class="prov-dl">
        <dt>${esc(t("provSourceType"))}</dt><dd><code>${esc(p.source_type)}</code></dd>
        <dt>${esc(t("provSourceCsv"))}</dt><dd><code>${esc(p.source_csv)}</code></dd>
        <dt>${esc(t("provVolumePages"))}</dt><dd>${esc(p.source_volume_pages)}</dd>
        <dt>${esc(t("provCoverage"))}</dt><dd>${esc(p.year_min)}–${esc(p.year_max)} (n = ${esc(p.n_non_missing)})</dd>
        <dt>${esc(t("provMissing"))}</dt><dd>${esc(p.missing_years_within_span)}</dd>
        <dt>${esc(t("provGapReason"))}</dt><dd>${esc(p.gap_reason)}</dd>
        <dt>${esc(t("provDerivation"))}</dt><dd>${esc(p.derivation_or_notes)}</dd>
      </dl>
    </div>`;
}

/* --------------------------------------------------------------------------
   TAB 2: REGIONAL, STRUCTURAL & INTERNATIONAL COMPARISONS
   -------------------------------------------------------------------------- */
async function renderCompareTab() {
  const sub = STATE.subComp;
  document.querySelectorAll(".subtab").forEach(b => b.classList.toggle("active", b.dataset.sub === sub));
  const ctrl = document.getElementById("comp-controls");
  const warnEl = document.getElementById("comp-warnings");
  const sumEl = document.getElementById("comp-summary");

  /* ---- 2A. INTERNATIONAL CONTEXT (LAYER 04) ---- */
  if (sub === "intl") {
    const datasets = [
      { id: "intl_01", lblKey: "ds_intl_01", path: "04_international_context/intl_01_vital_stats_41_countries_1935_1939.csv", xDef: "birth_rate_per_1000", yDef: "infant_mort_per_100_births", yearCol: "year", numCols: ["birth_rate_per_1000","death_rate_per_1000","natural_increase_per_1000","marriage_rate_per_1000","divorce_rate_per_1000","infant_mort_per_100_births","illegitimate_pct_births"] },
      { id: "intl_03", lblKey: "ds_intl_03", path: "04_international_context/intl_03_active_pop_sectors_1910_1934.csv", xDef: "pct_agriculture", yDef: "pct_industry", yearCol: null, numCols: ["pct_agriculture","pct_industry","pct_commerce","pct_public_services","pct_domestic","pct_army"] },
      { id: "intl_04", lblKey: "ds_intl_04", path: "04_international_context/intl_04_radios_motor_vehicles_1936_1938.csv", xDef: "radios_per_1000_pop", yDef: "vehicles_per_1000_pop_1938", yearCol: null, numCols: ["radios_per_1000_pop","vehicles_per_1000_pop_1938","radios_1938","vehicles_total_1938","motorcycles_1938"] },
      { id: "intl_02", lblKey: "ds_intl_02", path: "04_international_context/intl_02_life_expectancy_29_countries_1870_1937.csv", xDef: "life_exp_male", yDef: "life_exp_female", yearCol: "era_slot", numCols: ["life_exp_male","life_exp_female","life_exp_both_approx"] }
    ];
    const ds = datasets.find(d => d.id === (STATE.compOverrides.intlDs || "intl_01")) || datasets[0];
    const { rows } = await loadCsv(ds.path);

    const years = ds.yearCol ? [...new Set(rows.map(r => r[ds.yearCol]).filter(Boolean))].sort() : [];
    const curYr = STATE.compOverrides.intlYr && years.includes(STATE.compOverrides.intlYr) ? STATE.compOverrides.intlYr : (years[years.length - 1] || "");
    const curMode = STATE.compOverrides.intlMode || "scatter";
    const curX = STATE.compOverrides.intlX && ds.numCols.includes(STATE.compOverrides.intlX) ? STATE.compOverrides.intlX : ds.xDef;
    const curY = STATE.compOverrides.intlY && ds.numCols.includes(STATE.compOverrides.intlY) ? STATE.compOverrides.intlY : ds.yDef;

    ctrl.innerHTML = `
      <div class="control-grid">
        <div class="field field-wide">
          <label>${esc(t("lblDataset"))}</label>
          <select id="c-intl-ds">${datasets.map(d => `<option value="${d.id}" ${d.id===ds.id?"selected":""}>${esc(getCompareLabel(d.lblKey, STATE.lang))}</option>`).join("")}</select>
        </div>
        <div class="field">
          <label>${esc(t("lblChartMode"))}</label>
          <select id="c-intl-mode">
            <option value="scatter" ${curMode==="scatter"?"selected":""}>${esc(t("modeScatter"))}</option>
            <option value="bar" ${curMode==="bar"?"selected":""}>${esc(t("modeBar"))}</option>
          </select>
        </div>
        ${ds.yearCol ? `<div class="field"><label>${esc(t("lblYearPeriod"))}</label><select id="c-intl-yr">${years.map(y => `<option value="${esc(y)}" ${y===curYr?"selected":""}>${esc(y)}</option>`).join("")}</select></div>` : ""}
        <div class="field">
          <label>${esc(t("lblXAxis"))}</label>
          <select id="c-intl-x">${ds.numCols.map(c => `<option value="${c}" ${c===curX?"selected":""}>${esc(getCompareLabel(c, STATE.lang))}</option>`).join("")}</select>
        </div>
        ${curMode === "scatter" ? `<div class="field"><label>${esc(t("lblYAxis"))}</label><select id="c-intl-y">${ds.numCols.map(c => `<option value="${c}" ${c===curY?"selected":""}>${esc(getCompareLabel(c, STATE.lang))}</option>`).join("")}</select></div>` : ""}
      </div>`;

    document.getElementById("c-intl-ds").onchange = e => { STATE.compOverrides = { intlDs: e.target.value }; renderCompareTab(); };
    document.getElementById("c-intl-mode").onchange = e => { STATE.compOverrides.intlMode = e.target.value; renderCompareTab(); };
    if (ds.yearCol) document.getElementById("c-intl-yr").onchange = e => { STATE.compOverrides.intlYr = e.target.value; renderCompareTab(); };
    document.getElementById("c-intl-x").onchange = e => { STATE.compOverrides.intlX = e.target.value; renderCompareTab(); };
    if (curMode === "scatter") document.getElementById("c-intl-y").onchange = e => { STATE.compOverrides.intlY = e.target.value; renderCompareTab(); };

    renderWarnings(warnEl, getTableWarnings(ds.path));

    let filtered = ds.yearCol ? rows.filter(r => r[ds.yearCol] === curYr) : rows;
    if (ds.id === "intl_03") {
      const latest = new Map();
      for (const r of filtered) latest.set(r.country_code_iso3, r);
      filtered = [...latest.values()];
    }

    const nameKey = STATE.lang === "bg" ? "country_bg" : "country_en";
    const lblX = getCompareLabel(curX, STATE.lang);
    const lblY = getCompareLabel(curY, STATE.lang);

    if (curMode === "scatter") {
      const pts = filtered.filter(r => toNum(r[curX]) !== null && toNum(r[curY]) !== null);
      const others = pts.filter(r => r.country_code_iso3 !== "BGR");
      const bgr = pts.filter(r => r.country_code_iso3 === "BGR");
      const mkHover = arr => arr.map(r => `<b>${r[nameKey] || r.country_en}</b> (${r.country_code_iso3})<br>${lblX}: ${r[curX]}<br>${lblY}: ${r[curY]}<br><span style="color:#b8c7d9">${r.source_ref || ""}</span>`);
      window.Plotly.react("comp-chart", [
        {
          x: others.map(r => toNum(r[curX])), y: others.map(r => toNum(r[curY])),
          text: others.map(r => r[nameKey] || r.country_en),
          hovertext: mkHover(others), hoverinfo: "text",
          mode: "markers+text", type: "scatter", textposition: "top center",
          textfont: { size: 10, color: "#4a5665" },
          marker: { size: 9.5, color: "#4d7ca3", line: { color: "#fff", width: 1 } },
          name: t("otherCountries")
        },
        {
          x: bgr.map(r => toNum(r[curX])), y: bgr.map(r => toNum(r[curY])),
          text: bgr.map(r => r[nameKey] || r.country_en),
          hovertext: mkHover(bgr), hoverinfo: "text",
          mode: "markers+text", type: "scatter", textposition: "top center",
          textfont: { size: 12, color: "#9e3819" },
          marker: { size: 13.5, color: "#b84a27", symbol: "diamond", line: { color: "#fff", width: 1.5 } },
          name: t("bulgariaLabel")
        }
      ], {
        font: PLOT_FONT, hoverlabel: HOVER_STYLE,
        margin: { t: 38, r: 24, b: 54, l: 64 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
        xaxis: { title: lblX, gridcolor: "#edeae2" }, yaxis: { title: lblY, gridcolor: "#edeae2" },
        legend: { orientation: "h", y: 1.11 }
      }, { responsive: true, displaylogo: false });
    } else {
      const pts = filtered.filter(r => toNum(r[curX]) !== null).sort((a, b) => toNum(b[curX]) - toNum(a[curX]));
      window.Plotly.react("comp-chart", [{
        x: pts.map(r => r[nameKey] || r.country_en),
        y: pts.map(r => toNum(r[curX])),
        hovertext: pts.map(r => `<b>${r[nameKey] || r.country_en}</b> (${r.country_code_iso3})<br>${lblX}: ${r[curX]}<br><span style="color:#b8c7d9">${r.source_ref || ""}</span>`),
        hoverinfo: "text",
        type: "bar",
        marker: { color: pts.map(r => r.country_code_iso3 === "BGR" ? "#b84a27" : "#3a6d99") }
      }], {
        font: PLOT_FONT, hoverlabel: HOVER_STYLE,
        margin: { t: 24, r: 20, b: 110, l: 64 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
        xaxis: { tickangle: -45 }, yaxis: { title: lblX, gridcolor: "#edeae2" }
      }, { responsive: true, displaylogo: false });
    }
    sumEl.innerHTML = buildSimpleTable(filtered.slice(0, 50), ["country_code_iso3", nameKey, ...(ds.yearCol ? [ds.yearCol] : []), curX, ...(curMode === "scatter" ? [curY] : []), "source_ref"]);
    return;
  }

  /* ---- 2B. POST-1934 OBLASTI (PROFILE + VITAL RATES 1909-1941) ---- */
  if (sub === "oblasti") {
    const obDs = STATE.compOverrides.obDs || "profile";
    if (obDs === "vital") {
      const path = "03_subnational_regions/oblasti_01_vital_stats_harmonized_1909_1941.csv";
      const { rows } = await loadCsv(path);
      const periods = [...new Set(rows.map(r => r.period))];
      const curPer = STATE.compOverrides.obPer || "__TREND__";
      const numCols = ["birth_rate_per_1000","death_rate_per_1000","natural_increase_rate_calc"];
      const curY = STATE.compOverrides.obVitY || "birth_rate_per_1000";
      ctrl.innerHTML = `
        <div class="control-grid">
          <div class="field field-wide">
            <label>${esc(t("lblDataset"))}</label>
            <select id="c-ob-ds">
              <option value="profile">${esc(getCompareLabel("ds_ob_profile", STATE.lang))}</option>
              <option value="vital" selected>${esc(getCompareLabel("ds_ob_vital", STATE.lang))}</option>
            </select>
          </div>
          <div class="field">
            <label>${esc(t("lblYearPeriod"))}</label>
            <select id="c-ob-per">
              <option value="__TREND__" ${curPer==="__TREND__"?"selected":""}>${esc(t("modeTrend"))}</option>
              ${periods.map(p => `<option value="${esc(p)}" ${p===curPer?"selected":""}>${esc(p)}</option>`).join("")}
            </select>
          </div>
          <div class="field field-wide">
            <label>${esc(t("lblYAxis"))}</label>
            <select id="c-ob-vy">${numCols.map(c => `<option value="${c}" ${c===curY?"selected":""}>${esc(getCompareLabel(c, STATE.lang))}</option>`).join("")}</select>
          </div>
        </div>`;
      document.getElementById("c-ob-ds").onchange = e => { STATE.compOverrides.obDs = e.target.value; renderCompareTab(); };
      document.getElementById("c-ob-per").onchange = e => { STATE.compOverrides.obPer = e.target.value; renderCompareTab(); };
      document.getElementById("c-ob-vy").onchange = e => { STATE.compOverrides.obVitY = e.target.value; renderCompareTab(); };

      renderWarnings(warnEl, getTableWarnings(path));
      const nameKey = STATE.lang === "bg" ? "region_bg" : "region_en";
      const lblY = getCompareLabel(curY, STATE.lang);
      if (curPer === "__TREND__") {
        const regs = [...new Set(rows.map(r => r.region_code))];
        const traces = regs.map(rc => {
          const sr = rows.filter(r => r.region_code === rc).sort((a, b) => Number(a.period_midyear) - Number(b.period_midyear));
          return {
            x: sr.map(r => r.period), y: sr.map(r => toNum(r[curY])),
            mode: "lines+markers", type: "scatter", name: sr[0][nameKey],
            hovertemplate: `<b>${esc(sr[0][nameKey])}</b> (%{x})<br>${esc(lblY)}: %{y}<extra></extra>`
          };
        });
        window.Plotly.react("comp-chart", traces, {
          font: PLOT_FONT, hoverlabel: HOVER_STYLE,
          margin: { t: 36, r: 24, b: 48, l: 64 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
          yaxis: { title: lblY, gridcolor: "#edeae2" }, legend: { orientation: "h", y: 1.15 }
        }, { responsive: true, displaylogo: false });
      } else {
        const valid = rows.filter(r => r.period === curPer && toNum(r[curY]) !== null).sort((a, b) => toNum(b[curY]) - toNum(a[curY]));
        window.Plotly.react("comp-chart", [{
          x: valid.map(r => r[nameKey]), y: valid.map(r => toNum(r[curY])), type: "bar",
          marker: { color: "#173f63" },
          hovertemplate: `<b>%{x}</b> (${esc(curPer)})<br>${esc(lblY)}: %{y}<extra></extra>`
        }], {
          font: PLOT_FONT, hoverlabel: HOVER_STYLE,
          margin: { t: 24, r: 20, b: 80, l: 64 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
          yaxis: { title: lblY, gridcolor: "#edeae2" }
        }, { responsive: true, displaylogo: false });
      }
      sumEl.innerHTML = buildSimpleTable(rows, ["admin_system","period","region_code",nameKey,"birth_rate_per_1000","death_rate_per_1000","natural_increase_rate_calc","source_ref"]);
      return;
    }

    const path = "03_subnational_regions/oblasti_03_population_taxes_divorces_1926_1941.csv";
    const { rows } = await loadCsv(path);
    const numCols = ["turnover_tax_1940_lv_pc","doctors_per_10k_pop","dentists_per_10k_pop","pharmacies_per_100k_pop","libprof_per_10k_pop_1940","crimes_1941_per_100k_pop","chitalishta_1940_per_100k_pop","cinemas_1941_per_100k_pop","density_1934_per_km2","pop_growth_1926_1934_pct","elec_1940_turnout_pct","divorces_1933_36_per_1000mar","pop_1934_total"];
    const curX = STATE.compOverrides.obX || "doctors_per_10k_pop";
    const curY = STATE.compOverrides.obY || "turnover_tax_1940_lv_pc";
    const curMode = STATE.compOverrides.obMode || "bar";
    ctrl.innerHTML = `
      <div class="control-grid">
        <div class="field field-wide">
          <label>${esc(t("lblDataset"))}</label>
          <select id="c-ob-ds">
            <option value="profile" selected>${esc(getCompareLabel("ds_ob_profile", STATE.lang))}</option>
            <option value="vital">${esc(getCompareLabel("ds_ob_vital", STATE.lang))}</option>
          </select>
        </div>
        <div class="field"><label>${esc(t("lblChartMode"))}</label><select id="c-ob-mode"><option value="bar" ${curMode==="bar"?"selected":""}>${esc(t("modeBar"))}</option><option value="scatter" ${curMode==="scatter"?"selected":""}>${esc(t("modeScatter"))}</option></select></div>
        <div class="field field-wide"><label>${esc(t("lblYAxis"))}</label><select id="c-ob-y">${numCols.map(c => `<option value="${c}" ${c===curY?"selected":""}>${esc(getCompareLabel(c, STATE.lang))}</option>`).join("")}</select></div>
        ${curMode === "scatter" ? `<div class="field field-wide"><label>${esc(t("lblXAxis"))}</label><select id="c-ob-x">${numCols.map(c => `<option value="${c}" ${c===curX?"selected":""}>${esc(getCompareLabel(c, STATE.lang))}</option>`).join("")}</select></div>` : ""}
      </div>`;
    document.getElementById("c-ob-ds").onchange = e => { STATE.compOverrides.obDs = e.target.value; renderCompareTab(); };
    document.getElementById("c-ob-mode").onchange = e => { STATE.compOverrides.obMode = e.target.value; renderCompareTab(); };
    document.getElementById("c-ob-y").onchange = e => { STATE.compOverrides.obY = e.target.value; renderCompareTab(); };
    if (curMode === "scatter") document.getElementById("c-ob-x").onchange = e => { STATE.compOverrides.obX = e.target.value; renderCompareTab(); };

    renderWarnings(warnEl, getTableWarnings(path));
    const nameKey = STATE.lang === "bg" ? "region_bg" : "region_en";
    const lblX = getCompareLabel(curX, STATE.lang), lblY = getCompareLabel(curY, STATE.lang);
    if (curMode === "bar") {
      const valid = rows.filter(r => toNum(r[curY]) !== null).sort((a, b) => toNum(b[curY]) - toNum(a[curY]));
      window.Plotly.react("comp-chart", [{
        x: valid.map(r => r[nameKey]), y: valid.map(r => toNum(r[curY])), type: "bar",
        marker: { color: "#173f63" },
        hovertext: valid.map(r => `<b>${r[nameKey]}</b> (${r.region_code})<br>${lblY}: ${r[curY]}<br>1934 Pop: ${fmtNum(toNum(r.pop_1934_total), 0)}`),
        hoverinfo: "text"
      }], { font: PLOT_FONT, hoverlabel: HOVER_STYLE, margin: { t: 24, r: 20, b: 80, l: 64 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8", yaxis: { title: lblY, gridcolor: "#edeae2" } }, { responsive: true, displaylogo: false });
    } else {
      const valid = rows.filter(r => toNum(r[curX]) !== null && toNum(r[curY]) !== null);
      window.Plotly.react("comp-chart", [{
        x: valid.map(r => toNum(r[curX])), y: valid.map(r => toNum(r[curY])), text: valid.map(r => r[nameKey]),
        hovertext: valid.map(r => `<b>${r[nameKey]}</b><br>${lblX}: ${r[curX]}<br>${lblY}: ${r[curY]}<br>1934 Pop: ${fmtNum(toNum(r.pop_1934_total), 0)}`),
        hoverinfo: "text", mode: "markers+text", textposition: "top center", type: "scatter", marker: { size: 12, color: "#173f63" }
      }], { font: PLOT_FONT, hoverlabel: HOVER_STYLE, margin: { t: 28, r: 24, b: 54, l: 64 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8", xaxis: { title: lblX, gridcolor: "#edeae2" }, yaxis: { title: lblY, gridcolor: "#edeae2" } }, { responsive: true, displaylogo: false });
    }
    sumEl.innerHTML = buildSimpleTable(rows, ["admin_system","region_code",nameKey,"pop_1934_total","turnover_tax_1940_lv_pc","doctors_per_10k_pop","crimes_1941_per_100k_pop","elec_1940_turnout_pct"]);
    return;
  }

  /* ---- 2C. OBLASTI TAX PANEL (1937-1941) ---- */
  if (sub === "oblasti_tax") {
    const path = "03_subnational_regions/oblasti_04_taxes_panel_1937_1941.csv";
    const { rows } = await loadCsv(path);
    const numCols = ["turnover_total_1000lv","turnover_lv_per_capita_1934pop","patente_artisans_1000lv","patente_libprof_1000lv","turnover_total_taxpayers"];
    const curY = STATE.compOverrides.taxY || "turnover_total_1000lv";
    ctrl.innerHTML = `
      <div class="control-grid">
        <div class="field field-wide"><label>${esc(t("lblYAxis"))}</label><select id="c-tax-y">${numCols.map(c => `<option value="${c}" ${c===curY?"selected":""}>${esc(getCompareLabel(c, STATE.lang))}</option>`).join("")}</select></div>
      </div>`;
    document.getElementById("c-tax-y").onchange = e => { STATE.compOverrides.taxY = e.target.value; renderCompareTab(); };
    renderWarnings(warnEl, getTableWarnings(path));
    const nameKey = STATE.lang === "bg" ? "region_bg" : "region_en";
    const lblY = getCompareLabel(curY, STATE.lang);
    const regions = [...new Set(rows.filter(r => r.is_subregion_city === "0").map(r => r.region_code))];
    const traces = regions.map(rc => {
      const sr = rows.filter(r => r.region_code === rc && r.is_subregion_city === "0").sort((a, b) => Number(a.year) - Number(b.year));
      return {
        x: sr.map(r => Number(r.year)), y: sr.map(r => toNum(r[curY])),
        mode: "lines+markers", type: "scatter", name: sr[0][nameKey],
        hovertemplate: `<b>${esc(sr[0][nameKey])}</b> (%{x})<br>${esc(lblY)}: %{y}<extra></extra>`
      };
    });
    window.Plotly.react("comp-chart", traces, {
      font: PLOT_FONT, hoverlabel: HOVER_STYLE, hovermode: "x unified",
      margin: { t: 36, r: 24, b: 44, l: 70 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
      xaxis: { title: t("axisYear"), dtick: 1, gridcolor: "#edeae2" }, yaxis: { title: lblY, gridcolor: "#edeae2" },
      legend: { orientation: "h", y: 1.15 }
    }, { responsive: true, displaylogo: false });
    sumEl.innerHTML = buildSimpleTable(rows, ["year","region_code",nameKey,"is_subregion_city","turnover_total_1000lv","turnover_lv_per_capita_1934pop","patente_artisans_1000lv","patente_libprof_1000lv"]);
    return;
  }

  /* ---- 2D. PRE-1934 OKRUZI (PROFILE + VITAL RATES 1909-1928) ---- */
  if (sub === "okruzi") {
    const okDs = STATE.compOverrides.okDs || "profile";
    if (okDs === "vital") {
      const path = "03_subnational_regions/okruzi_02_vital_stats_1909_1928.csv";
      const { rows } = await loadCsv(path);
      const periods = [...new Set(rows.map(r => r.period))];
      const curPer = STATE.compOverrides.okPer || periods[periods.length - 1];
      const numCols = ["birth_rate_per_1000","death_rate_per_1000","natural_increase_rate_calc"];
      const curY = STATE.compOverrides.okVitY || "birth_rate_per_1000";
      ctrl.innerHTML = `
        <div class="control-grid">
          <div class="field field-wide">
            <label>${esc(t("lblDataset"))}</label>
            <select id="c-ok-ds">
              <option value="profile">${esc(getCompareLabel("ds_ok_profile", STATE.lang))}</option>
              <option value="vital" selected>${esc(getCompareLabel("ds_ok_vital", STATE.lang))}</option>
            </select>
          </div>
          <div class="field"><label>${esc(t("lblYearPeriod"))}</label><select id="c-ok-per">${periods.map(p => `<option value="${esc(p)}" ${p===curPer?"selected":""}>${esc(p)}</option>`).join("")}</select></div>
          <div class="field field-wide"><label>${esc(t("lblYAxis"))}</label><select id="c-ok-vy">${numCols.map(c => `<option value="${c}" ${c===curY?"selected":""}>${esc(getCompareLabel(c, STATE.lang))}</option>`).join("")}</select></div>
        </div>`;
      document.getElementById("c-ok-ds").onchange = e => { STATE.compOverrides.okDs = e.target.value; renderCompareTab(); };
      document.getElementById("c-ok-per").onchange = e => { STATE.compOverrides.okPer = e.target.value; renderCompareTab(); };
      document.getElementById("c-ok-vy").onchange = e => { STATE.compOverrides.okVitY = e.target.value; renderCompareTab(); };
      renderWarnings(warnEl, getTableWarnings(path));
      const nameKey = STATE.lang === "bg" ? "region_bg" : "region_en";
      const lblY = getCompareLabel(curY, STATE.lang);
      const valid = rows.filter(r => r.period === curPer && toNum(r[curY]) !== null).sort((a, b) => toNum(b[curY]) - toNum(a[curY]));
      window.Plotly.react("comp-chart", [{
        x: valid.map(r => r[nameKey]), y: valid.map(r => toNum(r[curY])), type: "bar",
        marker: { color: "#246860" },
        hovertemplate: `<b>%{x}</b> (${esc(curPer)})<br>${esc(lblY)}: %{y}<extra></extra>`
      }], { font: PLOT_FONT, hoverlabel: HOVER_STYLE, margin: { t: 24, r: 20, b: 100, l: 64 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8", xaxis: { tickangle: -35 }, yaxis: { title: lblY, gridcolor: "#edeae2" } }, { responsive: true, displaylogo: false });
      sumEl.innerHTML = buildSimpleTable(valid, ["admin_system","period","region_code",nameKey,"birth_rate_per_1000","death_rate_per_1000","natural_increase_rate_calc","source_ref"]);
      return;
    }

    const path = "03_subnational_regions/okruzi_03_socioeconomic_profile_1926_1930.csv";
    const { rows } = await loadCsv(path);
    const numCols = ["density_1926_per_km2","pop_growth_1920_1926_pct","orthodox_urban_pct_1926","birth_rate_1925_28","death_rate_1925_28","avg_farm_size_1926_dca","agr_workers_pct_pop_1926","factories_per_100k_pop","dept_rev_lv_per_capita","chitalishta_members_per_1000_1929","crimes_1928_per_100k_pop","divorces_1925_28_per_1000mar"];
    const curY = STATE.compOverrides.okY || "dept_rev_lv_per_capita";
    const curX = STATE.compOverrides.okX || "orthodox_urban_pct_1926";
    const curMode = STATE.compOverrides.okMode || "bar";
    ctrl.innerHTML = `
      <div class="control-grid">
        <div class="field field-wide">
          <label>${esc(t("lblDataset"))}</label>
          <select id="c-ok-ds">
            <option value="profile" selected>${esc(getCompareLabel("ds_ok_profile", STATE.lang))}</option>
            <option value="vital">${esc(getCompareLabel("ds_ok_vital", STATE.lang))}</option>
          </select>
        </div>
        <div class="field"><label>${esc(t("lblChartMode"))}</label><select id="c-ok-mode"><option value="bar" ${curMode==="bar"?"selected":""}>${esc(t("modeBar"))}</option><option value="scatter" ${curMode==="scatter"?"selected":""}>${esc(t("modeScatter"))}</option></select></div>
        <div class="field field-wide"><label>${esc(t("lblYAxis"))}</label><select id="c-ok-y">${numCols.map(c => `<option value="${c}" ${c===curY?"selected":""}>${esc(getCompareLabel(c, STATE.lang))}</option>`).join("")}</select></div>
        ${curMode === "scatter" ? `<div class="field field-wide"><label>${esc(t("lblXAxis"))}</label><select id="c-ok-x">${numCols.map(c => `<option value="${c}" ${c===curX?"selected":""}>${esc(getCompareLabel(c, STATE.lang))}</option>`).join("")}</select></div>` : ""}
      </div>`;
    document.getElementById("c-ok-ds").onchange = e => { STATE.compOverrides.okDs = e.target.value; renderCompareTab(); };
    document.getElementById("c-ok-mode").onchange = e => { STATE.compOverrides.okMode = e.target.value; renderCompareTab(); };
    document.getElementById("c-ok-y").onchange = e => { STATE.compOverrides.okY = e.target.value; renderCompareTab(); };
    if (curMode === "scatter") document.getElementById("c-ok-x").onchange = e => { STATE.compOverrides.okX = e.target.value; renderCompareTab(); };

    renderWarnings(warnEl, getTableWarnings(path));
    const nameKey = STATE.lang === "bg" ? "region_bg" : "region_en";
    const lblX = getCompareLabel(curX, STATE.lang), lblY = getCompareLabel(curY, STATE.lang);
    if (curMode === "bar") {
      const valid = rows.filter(r => toNum(r[curY]) !== null).sort((a, b) => toNum(b[curY]) - toNum(a[curY]));
      window.Plotly.react("comp-chart", [{
        x: valid.map(r => r[nameKey]), y: valid.map(r => toNum(r[curY])), type: "bar", marker: { color: "#246860" },
        hovertext: valid.map(r => `<b>${r[nameKey]}</b> (${r.region_code})<br>${lblY}: ${r[curY]}<br>1926 Pop: ${fmtNum(toNum(r.pop_1926_total), 0)}`),
        hoverinfo: "text"
      }], { font: PLOT_FONT, hoverlabel: HOVER_STYLE, margin: { t: 24, r: 20, b: 100, l: 64 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8", xaxis: { tickangle: -35 }, yaxis: { title: lblY, gridcolor: "#edeae2" } }, { responsive: true, displaylogo: false });
    } else {
      const valid = rows.filter(r => toNum(r[curX]) !== null && toNum(r[curY]) !== null);
      window.Plotly.react("comp-chart", [{
        x: valid.map(r => toNum(r[curX])), y: valid.map(r => toNum(r[curY])), text: valid.map(r => r[nameKey]),
        hovertext: valid.map(r => `<b>${r[nameKey]}</b><br>${lblX}: ${r[curX]}<br>${lblY}: ${r[curY]}<br>1926 Pop: ${fmtNum(toNum(r.pop_1926_total), 0)}`),
        hoverinfo: "text", mode: "markers+text", textposition: "top center", type: "scatter", marker: { size: 11, color: "#246860" }
      }], { font: PLOT_FONT, hoverlabel: HOVER_STYLE, margin: { t: 28, r: 24, b: 54, l: 64 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8", xaxis: { title: lblX, gridcolor: "#edeae2" }, yaxis: { title: lblY, gridcolor: "#edeae2" } }, { responsive: true, displaylogo: false });
    }
    sumEl.innerHTML = buildSimpleTable(rows, ["admin_system","region_code",nameKey,"pop_1926_total","orthodox_urban_pct_1926","avg_farm_size_1926_dca","factories_per_100k_pop","dept_rev_lv_per_capita","crimes_1928_per_100k_pop"]);
    return;
  }

  /* ---- 2E. STRUCTURAL DISTRIBUTIONS & CENSUSES (WITH FULL YEAR SELECTORS!) ---- */
  if (sub === "struct") {
    const structKey = STATE.compOverrides.structKey || "literacy_nat";
    const structOpts = [
      ["literacy_nat", "ds_struct_lit_nat"],
      ["literacy_ur", "ds_struct_lit_ur"],
      ["eth_rel", "ds_struct_eth_rel"],
      ["land_lorenz", "ds_struct_land"],
      ["parliament", "ds_struct_parl"]
    ];

    if (structKey === "literacy_nat") {
      const path = "02_structural_crosstabs_surveys/census_01b_literacy_by_nationality_1910_1926.csv";
      const { rows } = await loadCsv(path);
      const curYr = STATE.compOverrides.litNatYr || "1926";
      const curScope = STATE.compOverrides.litNatScope || "total"; // total | urban | rural
      ctrl.innerHTML = `
        <div class="control-grid">
          <div class="field field-wide">
            <label>${esc(t("lblDataset"))}</label>
            <select id="c-st-key">${structOpts.map(([k, lk]) => `<option value="${k}" ${k===structKey?"selected":""}>${esc(getCompareLabel(lk, STATE.lang))}</option>`).join("")}</select>
          </div>
          <div class="field">
            <label>${esc(t("lblYearPeriod"))}</label>
            <select id="c-ln-yr">
              <option value="__TREND__" ${curYr==="__TREND__"?"selected":""}>${esc(t("allYearsTrend"))}</option>
              <option value="1910" ${curYr==="1910"?"selected":""}>1910</option>
              <option value="1920" ${curYr==="1920"?"selected":""}>1920</option>
              <option value="1926" ${curYr==="1926"?"selected":""}>1926</option>
            </select>
          </div>
          <div class="field">
            <label>${esc(t("lblScope"))}</label>
            <select id="c-ln-scope">
              <option value="total" ${curScope==="total"?"selected":""}>${esc(t("scopeTotal"))}</option>
              <option value="urban" ${curScope==="urban"?"selected":""}>${esc(t("scopeUrban"))}</option>
              <option value="rural" ${curScope==="rural"?"selected":""}>${esc(t("scopeRural"))}</option>
            </select>
          </div>
        </div>`;
      document.getElementById("c-st-key").onchange = e => { STATE.compOverrides.structKey = e.target.value; renderCompareTab(); };
      document.getElementById("c-ln-yr").onchange = e => { STATE.compOverrides.litNatYr = e.target.value; renderCompareTab(); };
      document.getElementById("c-ln-scope").onchange = e => { STATE.compOverrides.litNatScope = e.target.value; renderCompareTab(); };

      renderWarnings(warnEl, getTableWarnings(path));
      const nk = STATE.lang === "bg" ? "nationality_bg" : "nationality_en";
      const pfx = curScope === "urban" ? "pct_literate_urban_" : (curScope === "rural" ? "pct_literate_rural_" : "pct_literate_");
      const colTot = `${pfx}total`, colM = `${pfx}male`, colF = `${pfx}female`;

      if (curYr === "__TREND__") {
        const nats = [...new Set(rows.map(r => r.nationality_code))];
        const traces = nats.map(nc => {
          const sr = rows.filter(r => r.nationality_code === nc).sort((a, b) => Number(a.census_year) - Number(b.census_year));
          const lbl = sr[0][nk];
          return {
            x: sr.map(r => r.census_year),
            y: sr.map(r => toNum(r[colTot])),
            mode: "lines+markers",
            type: "scatter",
            name: lbl,
            hovertemplate: `<b>${esc(lbl)}</b> (%{x})<br>${esc(t("lblTotalPct"))}: %{y}%<extra></extra>`
          };
        });
        window.Plotly.react("comp-chart", traces, {
          font: PLOT_FONT, hoverlabel: HOVER_STYLE, hovermode: "x unified",
          margin: { t: 36, r: 20, b: 48, l: 58 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
          xaxis: { title: t("axisYear"), tickmode: "array", tickvals: [1910, 1920, 1926], gridcolor: "#edeae2" },
          yaxis: { title: `${t("lblTotalPct")}`, range: [0, 100], gridcolor: "#edeae2" },
          legend: { orientation: "h", y: 1.18 }
        }, { responsive: true, displaylogo: false });
        sumEl.innerHTML = buildSimpleTable(rows, ["census_year", nk, "literate_total", colM, colF, colTot, "source_ref"]);
      } else {
        const yrRows = rows.filter(r => r.census_year === curYr).sort((a, b) => (toNum(b[colTot]) || 0) - (toNum(a[colTot]) || 0));
        window.Plotly.react("comp-chart", [
          { x: yrRows.map(r => r[nk]), y: yrRows.map(r => toNum(r[colM])), name: t("lblMale"), type: "bar", marker: { color: "#173f63" }, hovertemplate: `<b>%{x}</b> (${curYr})<br>${esc(t("lblMale"))}: %{y}%<extra></extra>` },
          { x: yrRows.map(r => r[nk]), y: yrRows.map(r => toNum(r[colTot])), name: t("lblTotalPct"), type: "bar", marker: { color: "#5e8db5" }, hovertemplate: `<b>%{x}</b> (${curYr})<br>${esc(t("lblTotalPct"))}: %{y}%<extra></extra>` },
          { x: yrRows.map(r => r[nk]), y: yrRows.map(r => toNum(r[colF])), name: t("lblFemale"), type: "bar", marker: { color: "#b84a27" }, hovertemplate: `<b>%{x}</b> (${curYr})<br>${esc(t("lblFemale"))}: %{y}%<extra></extra>` }
        ], {
          font: PLOT_FONT, hoverlabel: HOVER_STYLE,
          barmode: "group", margin: { t: 34, r: 20, b: 96, l: 56 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
          xaxis: { tickangle: -28 }, yaxis: { title: `${curYr} · ${t("lblTotalPct")}`, range: [0, 100], gridcolor: "#edeae2" },
          legend: { orientation: "h", y: 1.12 }
        }, { responsive: true, displaylogo: false });
        sumEl.innerHTML = buildSimpleTable(yrRows, ["census_year", nk, "literate_total", colM, colF, colTot, "source_ref"]);
      }
      return;
    }

    if (structKey === "literacy_ur") {
      const path = "02_structural_crosstabs_surveys/census_01_literacy_1910_1934.csv";
      const { rows } = await loadCsv(path);
      const curScope = STATE.compOverrides.litUrScope || "all_ages";
      ctrl.innerHTML = `
        <div class="control-grid">
          <div class="field field-wide">
            <label>${esc(t("lblDataset"))}</label>
            <select id="c-st-key">${structOpts.map(([k, lk]) => `<option value="${k}" ${k===structKey?"selected":""}>${esc(getCompareLabel(lk, STATE.lang))}</option>`).join("")}</select>
          </div>
          <div class="field">
            <label>${esc(t("lblScope"))}</label>
            <select id="c-lu-scope">
              <option value="all_ages" ${curScope==="all_ages"?"selected":""}>${esc(getCatLabel("all_ages", STATE.lang))}</option>
              <option value="age_8plus" ${curScope==="age_8plus"?"selected":""}>${esc(getCatLabel("age_8plus", STATE.lang))}</option>
            </select>
          </div>
        </div>`;
      document.getElementById("c-st-key").onchange = e => { STATE.compOverrides.structKey = e.target.value; renderCompareTab(); };
      document.getElementById("c-lu-scope").onchange = e => { STATE.compOverrides.litUrScope = e.target.value; renderCompareTab(); };
      renderWarnings(warnEl, [
        { level: "info", text: LAYER02_RULES[path].sliceNote[STATE.lang] || LAYER02_RULES[path].sliceNote.en },
        ...getTableWarnings(path)
      ]);
      const scRows = rows.filter(r => r.age_scope === curScope);
      const yrs = [...new Set(scRows.map(r => r.census_year))].sort();
      const seriesDefs = [
        ["urban", "male", "#173f63"], ["urban", "female", "#5e8db5"],
        ["rural", "male", "#246860"], ["rural", "female", "#b84a27"]
      ];
      const summaryRows = [];
      const traces = seriesDefs.map(([res, sex, color]) => {
        const yVals = yrs.map(yr => {
          const g = scRows.filter(r => r.census_year === yr && r.residence === res && r.sex === sex);
          const lit = g.filter(r => r.literacy_status === "literate").reduce((s, r) => s + (toNum(r.count) || 0), 0);
          const tot = g.reduce((s, r) => s + (toNum(r.count) || 0), 0);
          const pct = tot > 0 ? Number((lit / tot * 100).toFixed(1)) : null;
          summaryRows.push({ census_year: yr, residence: getCatLabel(res, STATE.lang), sex: getCatLabel(sex, STATE.lang), literate: lit, total: tot, pct_literate: pct });
          return pct;
        });
        const nm = `${getCatLabel(res, STATE.lang)} · ${getCatLabel(sex, STATE.lang)}`;
        return { x: yrs, y: yVals, name: nm, type: yrs.length === 1 ? "bar" : "scatter", mode: "lines+markers", line: { color, width: 2.3 }, marker: { color, size: 7 }, hovertemplate: `<b>${esc(nm)}</b> (%{x})<br>%{y}%<extra></extra>` };
      });
      window.Plotly.react("comp-chart", traces, {
        font: PLOT_FONT, hoverlabel: HOVER_STYLE, hovermode: "x unified",
        margin: { t: 36, r: 20, b: 48, l: 56 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
        yaxis: { title: t("lblTotalPct"), range: [0, 100], gridcolor: "#edeae2" }, legend: { orientation: "h", y: 1.13 }
      }, { responsive: true, displaylogo: false });
      sumEl.innerHTML = buildSimpleTable(summaryRows, ["census_year","residence","sex","literate","total","pct_literate"]);
      return;
    }

    if (structKey === "eth_rel") {
      const path = "02_structural_crosstabs_surveys/census_02_ethnicity_religion_1887_1926.csv";
      const { rows } = await loadCsv(path);
      const cls = STATE.compOverrides.erCls || "religion";
      ctrl.innerHTML = `
        <div class="control-grid">
          <div class="field field-wide">
            <label>${esc(t("lblDataset"))}</label>
            <select id="c-st-key">${structOpts.map(([k, lk]) => `<option value="${k}" ${k===structKey?"selected":""}>${esc(getCompareLabel(lk, STATE.lang))}</option>`).join("")}</select>
          </div>
          <div class="field">
            <label>${esc(getCatLabel("classification", STATE.lang))}</label>
            <select id="c-er-cls">
              <option value="religion" ${cls==="religion"?"selected":""}>${esc(getCatLabel("religion", STATE.lang))} (1887–1926)</option>
              <option value="nationality" ${cls==="nationality"?"selected":""}>${esc(getCatLabel("nationality", STATE.lang))} (1910–1926)</option>
            </select>
          </div>
        </div>`;
      document.getElementById("c-st-key").onchange = e => { STATE.compOverrides.structKey = e.target.value; renderCompareTab(); };
      document.getElementById("c-er-cls").onchange = e => { STATE.compOverrides.erCls = e.target.value; renderCompareTab(); };
      renderWarnings(warnEl, getTableWarnings(path));
      const subR = rows.filter(r => r.classification === cls);
      const yrs = [...new Set(subR.map(r => r.census_year))].sort();
      const nk = STATE.lang === "bg" ? "category_bg" : "category_en";
      // Top 6 categories by 1926 total
      const topCats = subR.filter(r => r.census_year === "1926").sort((a, b) => (toNum(b.total) || 0) - (toNum(a.total) || 0)).slice(0, 6).map(r => r.category_code);
      const traces = topCats.map(cc => {
        const sr = subR.filter(r => r.category_code === cc).sort((a, b) => Number(a.census_year) - Number(b.census_year));
        const nm = sr[0]?.[nk] || cc;
        return {
          x: sr.map(r => r.census_year),
          y: sr.map(r => toNum(r.total)),
          type: "bar", name: nm,
          hovertemplate: `<b>${esc(nm)}</b> (%{x})<br>N = %{y:,}<extra></extra>`
        };
      });
      window.Plotly.react("comp-chart", traces, {
        font: PLOT_FONT, hoverlabel: HOVER_STYLE, barmode: "stack",
        margin: { t: 36, r: 20, b: 48, l: 74 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
        xaxis: { title: t("axisYear") }, yaxis: { title: "N", gridcolor: "#edeae2" }, legend: { orientation: "h", y: 1.14 }
      }, { responsive: true, displaylogo: false });
      sumEl.innerHTML = buildSimpleTable(subR, ["census_year", nk, "urban", "rural", "male", "female", "total", "source_ref"]);
      return;
    }

    if (structKey === "land_lorenz") {
      const path = "02_structural_crosstabs_surveys/economy_01_land_inequality_farms_1934.csv";
      const { rows } = await loadCsv(path);
      ctrl.innerHTML = `
        <div class="control-grid">
          <div class="field field-wide">
            <label>${esc(t("lblDataset"))}</label>
            <select id="c-st-key">${structOpts.map(([k, lk]) => `<option value="${k}" ${k===structKey?"selected":""}>${esc(getCompareLabel(lk, STATE.lang))}</option>`).join("")}</select>
          </div>
        </div>`;
      document.getElementById("c-st-key").onchange = e => { STATE.compOverrides.structKey = e.target.value; renderCompareTab(); };
      renderWarnings(warnEl, getTableWarnings(path));
      const order = ["le_10","10_20","20_30","30_40","40_50","50_60","60_70","70_80","80_90","90_100","100_150","150_200","200_300","300_400","400_500","500_plus"];
      const byB = {};
      for (const r of rows) {
        const b = r.size_bracket;
        if (!byB[b]) byB[b] = { farms: 0, area: 0, label: STATE.lang === "bg" ? r.size_bg : r.size_en };
        byB[b].farms += toNum(r.farms_n) || 0;
        byB[b].area += toNum(r.total_area_dca) || 0;
      }
      const totF = order.reduce((s, b) => s + (byB[b]?.farms || 0), 0);
      const totA = order.reduce((s, b) => s + (byB[b]?.area || 0), 0);
      let cf = 0, ca = 0;
      const lx = [0], ly = [0], txt = ["0%"];
      for (const b of order) {
        cf += (byB[b]?.farms || 0) / totF * 100;
        ca += (byB[b]?.area || 0) / totA * 100;
        lx.push(Number(cf.toFixed(2)));
        ly.push(Number(ca.toFixed(2)));
        txt.push(byB[b]?.label || b);
      }
      window.Plotly.react("comp-chart", [
        { x: [0, 100], y: [0, 100], mode: "lines", name: t("lblEqualityLine"), line: { dash: "dash", color: "#8c96a4" }, hoverinfo: "skip" },
        {
          x: lx, y: ly, text: txt, mode: "lines+markers", name: t("lblLorenz"),
          line: { color: "#173f63", width: 2.5 }, fill: "tonexty", fillcolor: "rgba(23, 63, 99, 0.11)",
          hovertemplate: "<b>%{text}</b><br>Cumulative farms: %{x}%<br>Cumulative area: %{y}%<extra></extra>"
        }
      ], {
        font: PLOT_FONT, hoverlabel: HOVER_STYLE,
        margin: { t: 36, r: 24, b: 54, l: 60 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
        xaxis: { title: "Cumulative % of Farms (N = 884,869)", range: [0, 100], gridcolor: "#edeae2" },
        yaxis: { title: "Cumulative % of Area (43.68M dca)", range: [0, 100], gridcolor: "#edeae2" },
        legend: { orientation: "h", y: 1.12 }
      }, { responsive: true, displaylogo: false });
      sumEl.innerHTML = buildSimpleTable(rows, ["residence", STATE.lang === "bg" ? "size_bg" : "size_en", "farms_n", "parcels_n", "total_area_dca", "avg_area_dca_per_farm"]);
      return;
    }

    if (structKey === "parliament") {
      const path = "02_structural_crosstabs_surveys/politics_03_parliament_elites_harmonized_1899_1940.csv";
      const { rows } = await loadCsv(path);
      ctrl.innerHTML = `
        <div class="control-grid">
          <div class="field field-wide">
            <label>${esc(t("lblDataset"))}</label>
            <select id="c-st-key">${structOpts.map(([k, lk]) => `<option value="${k}" ${k===structKey?"selected":""}>${esc(getCompareLabel(lk, STATE.lang))}</option>`).join("")}</select>
          </div>
        </div>`;
      document.getElementById("c-st-key").onchange = e => { STATE.compOverrides.structKey = e.target.value; renderCompareTab(); };
      renderWarnings(warnEl, getTableWarnings(path));
      const xLbls = rows.map(r => `${r.assembly} (${r.year})`);
      window.Plotly.react("comp-chart", [
        { x: xLbls, y: rows.map(r => toNum(r.university_completed_pct)), name: t("lblUniversity"), mode: "lines+markers", line: { color: "#173f63", width: 2.3 }, hovertemplate: `<b>%{x}</b><br>${esc(t("lblUniversity"))}: %{y}%<extra></extra>` },
        { x: xLbls, y: rows.map(r => toNum(r.lawyers_pct)), name: t("lblLawyers"), mode: "lines+markers", line: { color: "#b84a27", width: 2.2 }, hovertemplate: `<b>%{x}</b><br>${esc(t("lblLawyers"))}: %{y}%<extra></extra>` },
        { x: xLbls, y: rows.map(r => toNum(r.farmers_pct)), name: t("lblFarmers"), mode: "lines+markers", line: { color: "#246860", width: 2.2 }, hovertemplate: `<b>%{x}</b><br>${esc(t("lblFarmers"))}: %{y}%<extra></extra>` }
      ], {
        font: PLOT_FONT, hoverlabel: HOVER_STYLE, hovermode: "x unified",
        margin: { t: 36, r: 24, b: 84, l: 56 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
        xaxis: { tickangle: -32 }, yaxis: { title: "%", range: [0, 80], gridcolor: "#edeae2" },
        legend: { orientation: "h", y: 1.12 }
      }, { responsive: true, displaylogo: false });
      sumEl.innerHTML = buildSimpleTable(rows, ["assembly","year","deputies_total","farmers_pct","lawyers_pct","university_completed_pct","primary_only_pct","source_ref"]);
    }
  }
}

function buildSimpleTable(rows, cols, collapsible = true) {
  if (!rows.length) return "";
  const head = cols.map(c => `<th>${esc(c)}</th>`).join("");
  const body = rows.map(r => `<tr>${cols.map(c => {
    const n = toNum(r[c]);
    const isNum = n !== null && !["year","census_year","period","is_subregion_city"].includes(c);
    return `<td class="${isNum ? "num" : ""}">${esc(isNum ? fmtNum(n, 2) : (r[c] ?? ""))}</td>`;
  }).join("")}</tr>`).join("");
  const tbl = `<table class="data-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
  if (!collapsible) return tbl;
  return `
    <details class="notes-details">
      <summary class="notes-summary">
        <span>${esc(t("toggleTableData"))} (${rows.length} ${esc(t("rowsWord"))})</span>
      </summary>
      <div class="notes-body" style="padding:0; overflow-x:auto;">${tbl}</div>
    </details>`;
}

/* --------------------------------------------------------------------------
   TAB 3: SELECTED ANALYTICAL VIEWS
   -------------------------------------------------------------------------- */
function renderSelectedViews() {
  const grid = document.getElementById("views-grid");
  grid.innerHTML = ANALYTICAL_VIEWS.map(v => `
    <article class="view-card">
      <div>
        <h3>${esc(v.title[STATE.lang] || v.title.en)}</h3>
        <p>${esc(v.desc[STATE.lang] || v.desc.en)}</p>
      </div>
      <div>
        <div class="view-meta" style="margin-bottom:10px;">${esc(v.source)}</div>
        <button class="btn btn-primary btn-sm open-view-btn" data-view-id="${esc(v.id)}">${esc(t("btnOpenView"))}</button>
      </div>
    </article>`).join("");

  grid.querySelectorAll(".open-view-btn").forEach(btn => {
    btn.onclick = () => {
      const v = ANALYTICAL_VIEWS.find(x => x.id === btn.dataset.viewId);
      if (!v) return;
      if (v.tab === "explorer") {
        document.getElementById("ts-var1").value = v.var1;
        document.getElementById("ts-var2").value = v.var2 || "";
        document.getElementById("ts-start").value = v.start;
        document.getElementById("ts-end").value = v.end;
        switchTab("explorer");
      } else if (v.tab === "compare") {
        STATE.subComp = v.sub;
        if (v.sub === "oblasti") {
          STATE.compOverrides.obDs = "profile";
          STATE.compOverrides.obMode = "scatter";
          STATE.compOverrides.obX = v.xCol;
          STATE.compOverrides.obY = v.yCol;
        } else if (v.sub === "struct") {
          STATE.compOverrides.structKey = v.structKey;
          if (v.structKey === "literacy_nat") STATE.compOverrides.litNatYr = "__TREND__";
        }
        switchTab("compare");
      }
    };
  });
}

/* --------------------------------------------------------------------------
   TAB 4: WEIGHTED CROSSTABS (LAYER 02 · BUILT-IN SPSS WEIGHT BY + GUARDS)
   -------------------------------------------------------------------------- */
function populateCrosstabTableSelect(preserve = false) {
  const sel = document.getElementById("xt-table");
  const prev = preserve ? sel.value : null;
  const paths = Object.keys(LAYER02_RULES);
  sel.innerHTML = paths.map(p => {
    const r = LAYER02_RULES[p];
    const tag = r.mode === "weighted_freq" ? `[WEIGHT BY ${r.weightCol}]` : `[Summary]`;
    return `<option value="${esc(p)}">${esc(p.split("/")[1])} ${tag}</option>`;
  }).join("");
  if (prev && paths.includes(prev)) sel.value = prev;
}

async function initCrosstabTable(preserveSelections = false) {
  const path = document.getElementById("xt-table").value;
  if (!path) return;
  const rule = LAYER02_RULES[path];
  const { rows, cols } = await loadCsv(path);

  const sliceWrap = document.getElementById("xt-slice-wrap");
  const yearWrap = document.getElementById("xt-year-wrap");
  const rowWrap = document.getElementById("xt-row-wrap");
  const colWrap = document.getElementById("xt-col-wrap");
  const dispWrap = document.getElementById("xt-disp-wrap");

  if (rule.mode !== "weighted_freq") {
    sliceWrap.classList.add("hidden");
    yearWrap.classList.add("hidden");
    rowWrap.classList.add("hidden");
    colWrap.classList.add("hidden");
    dispWrap.classList.add("hidden");
    document.getElementById("xt-stats").classList.add("hidden");
    document.getElementById("xt-spss-box").classList.add("hidden");

    const wKeys = [
      { level: "warn", text: `${t("xtNonWeightableTitle")}: ${rule.reason[STATE.lang] || rule.reason.en}` },
      ...getTableWarnings(path)
    ];
    renderWarnings(document.getElementById("xt-warnings"), wKeys, true);
    document.getElementById("xt-output").innerHTML = buildSimpleTable(rows.slice(0, 80), cols, false);
    return;
  }

  rowWrap.classList.remove("hidden");
  colWrap.classList.remove("hidden");
  dispWrap.classList.remove("hidden");

  const sliceSel = document.getElementById("xt-slice");
  const prevSlice = preserveSelections ? sliceSel.value : null;
  if (rule.sliceCol) {
    sliceWrap.classList.remove("hidden");
    const vals = [...new Set(rows.map(r => r[rule.sliceCol]).filter(Boolean))];
    const active = (prevSlice && vals.includes(prevSlice)) ? prevSlice : rule.defaultSlice;
    sliceSel.innerHTML = vals.map(v => `<option value="${esc(v)}" ${v===active?"selected":""}>${esc(getCatLabel(rule.sliceCol, STATE.lang))}: ${esc(getCatLabel(v, STATE.lang))}</option>`).join("");
  } else {
    sliceWrap.classList.add("hidden");
    sliceSel.innerHTML = "";
  }

  const yearSel = document.getElementById("xt-year");
  const prevYear = preserveSelections ? yearSel.value : null;
  if (rule.yearCol) {
    yearWrap.classList.remove("hidden");
    const yVals = [...new Set(rows.map(r => r[rule.yearCol]).filter(Boolean))];
    const active = (prevYear && (prevYear === "__ALL__" || yVals.includes(prevYear))) ? prevYear : rule.defaultYear;
    yearSel.innerHTML = yVals.map(v => `<option value="${esc(v)}" ${v===active?"selected":""}>${esc(v)}</option>`).join("")
      + `<option value="__ALL__" ${active==="__ALL__"?"selected":""}>${esc(t("allYearsPooled"))}</option>`;
  } else {
    yearWrap.classList.add("hidden");
    yearSel.innerHTML = "";
  }

  const rowSel = document.getElementById("xt-row");
  const colSel = document.getElementById("xt-col");
  const prevRow = preserveSelections && rule.dims.includes(rowSel.value) ? rowSel.value : rule.defaultRow;
  const prevCol = preserveSelections && rule.dims.includes(colSel.value) ? colSel.value : rule.defaultCol;
  rowSel.innerHTML = rule.dims.map(d => `<option value="${esc(d)}" ${d===prevRow?"selected":""}>${esc(getCatLabel(d, STATE.lang))} [${esc(d)}]</option>`).join("");
  colSel.innerHTML = rule.dims.map(d => `<option value="${esc(d)}" ${d===prevCol?"selected":""}>${esc(getCatLabel(d, STATE.lang))} [${esc(d)}]</option>`).join("");

  await renderCrosstabOutput();
}

async function renderCrosstabOutput() {
  const path = document.getElementById("xt-table").value;
  if (!path) return;
  const rule = LAYER02_RULES[path];
  if (rule.mode !== "weighted_freq") return initCrosstabTable(false);

  const { rows } = await loadCsv(path);
  const sliceVal = rule.sliceCol ? document.getElementById("xt-slice").value : null;
  const yearVal = rule.yearCol ? document.getElementById("xt-year").value : null;
  const rowDim = document.getElementById("xt-row").value;
  const colDim = document.getElementById("xt-col").value;
  const disp = document.getElementById("xt-disp").value;

  let filtered = rows;
  if (rule.sliceCol && sliceVal) filtered = filtered.filter(r => r[rule.sliceCol] === sliceVal);
  if (rule.yearCol && yearVal && yearVal !== "__ALL__") filtered = filtered.filter(r => r[rule.yearCol] === yearVal);

  const rowKeysSet = new Set(), colKeysSet = new Set(), cells = {};
  for (const r of filtered) {
    const rk = r[rowDim] || "(empty)";
    const ck = r[colDim] || "(empty)";
    const w = toNum(r[rule.weightCol]) || 0;
    rowKeysSet.add(rk); colKeysSet.add(ck);
    cells[`${rk}|||${ck}`] = (cells[`${rk}|||${ck}`] || 0) + w;
  }

  const rowScaleInfo = getVarScale(rowDim, path, sliceVal);
  const colScaleInfo = getVarScale(colDim, path, sliceVal);
  const isSameDim = rowDim === colDim;

  const sortByScale = (keys, scaleInfo) => {
    if (scaleInfo.order && scaleInfo.order.length) {
      const idxMap = new Map(scaleInfo.order.map((v, i) => [v, i]));
      return [...keys].sort((a, b) => {
        const ia = idxMap.has(a) ? idxMap.get(a) : 9999;
        const ib = idxMap.has(b) ? idxMap.get(b) : 9999;
        if (ia !== ib) return ia - ib;
        return a.localeCompare(b);
      });
    }
    return [...keys].sort((a, b) => {
      const na = parseFloat(a), nb = parseFloat(b);
      if (!isNaN(na) && !isNaN(nb) && String(na) === a.replace("+", "") && String(nb) === b.replace("+", "")) return na - nb;
      return a.localeCompare(b);
    });
  };
  let rowKeys = sortByScale(rowKeysSet, rowScaleInfo);
  let colKeys = sortByScale(colKeysSet, colScaleInfo);

  const rowSums = {}, colSums = {};
  let grandTotal = 0;
  for (const rk of rowKeys) {
    rowSums[rk] = 0;
    for (const ck of colKeys) {
      const v = cells[`${rk}|||${ck}`] || 0;
      rowSums[rk] += v;
      colSums[ck] = (colSums[ck] || 0) + v;
      grandTotal += v;
    }
  }
  rowKeys = rowKeys.filter(rk => rowSums[rk] > 0);
  colKeys = colKeys.filter(ck => colSums[ck] > 0);

  let chiSq = 0, sparseCount = 0;
  const totalCells = rowKeys.length * colKeys.length;
  for (const rk of rowKeys) {
    for (const ck of colKeys) {
      const obs = cells[`${rk}|||${ck}`] || 0;
      const exp = grandTotal > 0 ? (rowSums[rk] * colSums[ck]) / grandTotal : 0;
      if (exp < 5) sparseCount++;
      if (exp > 0) chiSq += ((obs - exp) ** 2) / exp;
    }
  }
  const df = isSameDim ? 0 : Math.max(0, (rowKeys.length - 1) * (colKeys.length - 1));
  const pVal = df > 0 ? chiSqPValue(chiSq, df) : NaN;
  const minDim = Math.min(rowKeys.length - 1, colKeys.length - 1);
  const is2x2 = rowKeys.length === 2 && colKeys.length === 2;
  const cramerV = (!isSameDim && grandTotal > 0 && minDim > 0) ? Math.sqrt(chiSq / (grandTotal * minDim)) : NaN;
  const sparsePct = totalCells > 0 ? (sparseCount / totalCells) * 100 : 0;

  // Ordinal × Ordinal concordant (C) & discordant (D) weighted pairs for Gamma & Kendall's tau-b
  const bothOrdinal = !isSameDim && rowScaleInfo.scale === "ordinal" && colScaleInfo.scale === "ordinal";
  const oneOrdinal = !isSameDim && !bothOrdinal && (rowScaleInfo.scale === "ordinal" || colScaleInfo.scale === "ordinal");
  let gammaVal = NaN, tauBVal = NaN;
  if (bothOrdinal) {
    const oRows = rowKeys.filter(rk => !(rowScaleInfo.exclude || []).includes(rk));
    const oCols = colKeys.filter(ck => !(colScaleInfo.exclude || []).includes(ck));
    let C = 0, D = 0, oN = 0;
    const oRS = oRows.map(rk => oCols.reduce((s, ck) => s + (cells[`${rk}|||${ck}`] || 0), 0));
    const oCS = oCols.map(ck => oRows.reduce((s, rk) => s + (cells[`${rk}|||${ck}`] || 0), 0));
    oN = oRS.reduce((a, b) => a + b, 0);
    for (let i = 0; i < oRows.length; i++) {
      for (let j = 0; j < oCols.length; j++) {
        const nij = cells[`${oRows[i]}|||${oCols[j]}`] || 0;
        if (!nij) continue;
        for (let k = i + 1; k < oRows.length; k++) {
          for (let l = 0; l < oCols.length; l++) {
            const nkl = cells[`${oRows[k]}|||${oCols[l]}`] || 0;
            if (!nkl) continue;
            if (l > j) C += nij * nkl;
            else if (l < j) D += nij * nkl;
          }
        }
      }
    }
    if (C + D > 0) gammaVal = (C - D) / (C + D);
    const notTiedX = (oN * oN - oRS.reduce((s, x) => s + x * x, 0)) / 2;
    const notTiedY = (oN * oN - oCS.reduce((s, x) => s + x * x, 0)) / 2;
    if (notTiedX > 0 && notTiedY > 0) tauBVal = (C - D) / Math.sqrt(notTiedX * notTiedY);
  }

  const rScaleLbl = rowScaleInfo.scale === "ordinal" ? t("scaleOrdinal") : t("scaleNominal");
  const cScaleLbl = colScaleInfo.scale === "ordinal" ? t("scaleOrdinal") : t("scaleNominal");
  const scalePairTxt = `${rScaleLbl} × ${cScaleLbl}${is2x2 ? " (2×2)" : ""}`;

  const wList = [];
  if (isSameDim) wList.push({ level: "warn", text: t("xtSameDimWarn") });
  if (oneOrdinal) wList.push({ level: "info", text: t("scaleNomOrdNote") });
  if (bothOrdinal) wList.push({ level: "info", text: t("scaleOrdOrdNote") });
  if (rule.sliceNote) wList.push({ level: "info", text: rule.sliceNote[STATE.lang] || rule.sliceNote.en });
  if (rule.yearCol && yearVal === "__ALL__") wList.push({ level: "warn", text: t("xtPooledWarn") });
  if (df > 0 && sparsePct > 20) wList.push({ level: "warn", text: `${t("xtSparseWarn")} (${sparseCount}/${totalCells} = ${sparsePct.toFixed(1)}%)` });
  for (const k of getTableWarnings(path)) wList.push(k);
  renderWarnings(document.getElementById("xt-warnings"), wList);

  const statsEl = document.getElementById("xt-stats");
  statsEl.classList.remove("hidden");
  const pFmt = Number.isFinite(pVal) ? (pVal < 0.0001 ? "< 0.0001" : pVal.toFixed(4)) : "—";
  const assocBox = is2x2
    ? `<div class="stat-box"><div class="s-val">${Number.isFinite(cramerV) ? esc(cramerV.toFixed(4)) : "—"}</div><div class="s-lbl has-tip" data-tip="${esc(t("tipPhi"))}" title="${esc(t("tipPhi"))}">Phi (|φ|)</div></div>`
    : `<div class="stat-box"><div class="s-val">${Number.isFinite(cramerV) ? esc(cramerV.toFixed(4)) : "—"}</div><div class="s-lbl has-tip" data-tip="${esc(t("tipCramerV"))}" title="${esc(t("tipCramerV"))}">${esc(t("xtCramerV"))}</div></div>`;
  const ordinalBoxes = bothOrdinal
    ? `<div class="stat-box"><div class="s-val">${Number.isFinite(gammaVal) ? esc(gammaVal.toFixed(4)) : "—"}</div><div class="s-lbl has-tip" data-tip="${esc(t("tipGamma"))}" title="${esc(t("tipGamma"))}">Gamma (γ)</div></div>
       <div class="stat-box"><div class="s-val">${Number.isFinite(tauBVal) ? esc(tauBVal.toFixed(4)) : "—"}</div><div class="s-lbl has-tip" data-tip="${esc(t("tipTauB"))}" title="${esc(t("tipTauB"))}">Kendall's τ_b</div></div>`
    : "";

  statsEl.innerHTML = `
    <div class="stat-box"><div class="s-val" style="font-size:0.9rem;">${esc(scalePairTxt)}</div><div class="s-lbl">${esc(t("scaleBadgePrefix"))}</div></div>
    <div class="stat-box"><div class="s-val">${esc(fmtNum(grandTotal, 0))}</div><div class="s-lbl has-tip" data-tip="${esc(t("tipWeightedN"))}" title="${esc(t("tipWeightedN"))}">${esc(t("xtTotalN"))}</div></div>
    <div class="stat-box"><div class="s-val">${df > 0 ? esc(fmtNum(chiSq, 2)) : "—"}</div><div class="s-lbl has-tip" data-tip="${esc(t("tipChiSq"))}" title="${esc(t("tipChiSq"))}">${esc(t("xtChiSq"))} (df=${df})</div></div>
    <div class="stat-box"><div class="s-val">${esc(pFmt)}</div><div class="s-lbl has-tip" data-tip="${esc(t("tipPval"))}" title="${esc(t("tipPval"))}">${esc(t("xtPval"))}</div></div>
    ${assocBox}
    ${ordinalBoxes}`;

  let html = `<table class="data-table"><thead><tr><th>${esc(getCatLabel(rowDim, STATE.lang))} \\ ${esc(getCatLabel(colDim, STATE.lang))}</th>`;
  for (const ck of colKeys) html += `<th class="num">${esc(getCatLabel(ck, STATE.lang))}</th>`;
  html += `<th class="num">${esc(t("xtTotal"))}</th></tr></thead><tbody>`;

  for (const rk of rowKeys) {
    html += `<tr><td><strong>${esc(getCatLabel(rk, STATE.lang))}</strong></td>`;
    for (const ck of colKeys) {
      const v = cells[`${rk}|||${ck}`] || 0;
      const rPct = rowSums[rk] > 0 ? (v / rowSums[rk] * 100).toFixed(1) : "0.0";
      const cPct = colSums[ck] > 0 ? (v / colSums[ck] * 100).toFixed(1) : "0.0";
      let cellTxt = fmtNum(v, 0);
      if (disp === "row_pct") cellTxt = `${rPct}%`;
      else if (disp === "col_pct") cellTxt = `${cPct}%`;
      else if (disp === "both") cellTxt = `${fmtNum(v, 0)} (${rPct}%)`;
      html += `<td class="num" title="${esc(getCatLabel(rk, STATE.lang))} × ${esc(getCatLabel(ck, STATE.lang))}: N=${fmtNum(v,0)} | Row ${rPct}% | Col ${cPct}%">${esc(cellTxt)}</td>`;
    }
    const totPct = grandTotal > 0 ? (rowSums[rk] / grandTotal * 100).toFixed(1) : "0.0";
    html += `<td class="num"><strong>${esc(disp === "row_pct" ? "100.0%" : `${fmtNum(rowSums[rk], 0)} (${totPct}%)`)}</strong></td></tr>`;
  }

  html += `<tr class="total-row"><td>${esc(t("xtTotal"))}</td>`;
  for (const ck of colKeys) {
    const cTotPct = grandTotal > 0 ? (colSums[ck] / grandTotal * 100).toFixed(1) : "0.0";
    html += `<td class="num">${esc(disp === "col_pct" ? "100.0%" : `${fmtNum(colSums[ck], 0)} (${cTotPct}%)`)}</td>`;
  }
  html += `<td class="num">${esc(fmtNum(grandTotal, 0))} (100%)</td></tr></tbody></table>`;
  document.getElementById("xt-output").innerHTML = html;

  const filters = [];
  if (rule.sliceCol && sliceVal) filters.push(`${rule.sliceCol} = '${sliceVal}'`);
  if (rule.yearCol && yearVal && yearVal !== "__ALL__") {
    filters.push(`${rule.yearCol} = ${/^\d+$/.test(yearVal) ? yearVal : `'${yearVal}'`}`);
  }
  const filterBlock = filters.length ? `TEMPORARY.\nSELECT IF (${filters.join(" AND ")}).\n` : "";
  const spssStats = bothOrdinal ? "CHISQ PHI GAMMA BTAU" : "CHISQ PHI";
  document.getElementById("xt-spss-code").textContent =
    `* Equivalent IBM SPSS Statistics Syntax (v7.2.0 · ${scalePairTxt}).\n` +
    `GET FILE='datasets/exports/spss/${rule.spssFile}'.\n` +
    `WEIGHT BY ${rule.spssWeightCol}.\n` +
    filterBlock +
    `CROSSTABS\n  /TABLES=${rowDim} BY ${colDim}\n  /FORMAT=AVALUE TABLES\n  /STATISTICS=${spssStats}\n  /CELLS=COUNT ROW COLUMN EXPECTED.\nWEIGHT OFF.`;
  document.getElementById("xt-spss-box").classList.remove("hidden");
}

/* --------------------------------------------------------------------------
   TAB 5: ALL 64 TABLES CATALOG & LIVE PREVIEW
   -------------------------------------------------------------------------- */
function renderCatalogTable() {
  if (!STATE.datapackage) return;
  const layer = document.getElementById("cat-layer").value;
  const q = (document.getElementById("cat-search").value || "").trim().toLowerCase();
  const tbody = document.getElementById("cat-tbody");

  const resources = STATE.datapackage.resources.filter(r => {
    if (layer !== "all" && !r.path.startsWith(layer)) return false;
    if (!q) return true;
    const cols = (r.schema?.fields || []).map(f => f.name).join(" ").toLowerCase();
    return r.path.toLowerCase().includes(q) || cols.includes(q);
  });

  tbody.innerHTML = resources.map((r, idx) => {
    const layerTag = r.path.split("/")[0].slice(0, 2);
    const nCols = (r.schema?.fields || []).length;
    return `
      <tr>
        <td class="num">${idx + 1}</td>
        <td><code>${esc(r.path)}</code></td>
        <td><span class="pill pill-ghost">L${esc(layerTag)}</span></td>
        <td class="num">${esc(r.rows)} × ${esc(nCols)}</td>
        <td class="num">${esc(formatBytes(r.bytes))}</td>
        <td>
          <div class="action-group" style="margin-left:0;">
            <button class="btn btn-secondary btn-sm preview-btn" data-path="${esc(r.path)}">${esc(t("btnPreview"))}</button>
            <a class="btn btn-primary btn-sm" href="${esc(STATE.datasetBase)}/${esc(r.path)}" download>${esc(t("btnDownload"))}</a>
          </div>
        </td>
      </tr>`;
  }).join("");

  tbody.querySelectorAll(".preview-btn").forEach(btn => {
    btn.onclick = () => openCatalogPreview(btn.dataset.path);
  });
}

async function openCatalogPreview(relPath) {
  const { rows, cols } = await loadCsv(relPath);
  STATE.previewPath = relPath;
  STATE.previewRows = rows;
  STATE.previewCols = cols;
  STATE.previewSortCol = null;
  STATE.previewSortAsc = true;
  STATE.previewPage = 0;
  STATE.previewQuery = "";
  document.getElementById("cat-row-search").value = "";
  renderCatalogPreview();
  document.getElementById("cat-preview-panel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderCatalogPreview() {
  const panel = document.getElementById("cat-preview-panel");
  if (!STATE.previewPath) { panel.classList.add("hidden"); return; }
  panel.classList.remove("hidden");

  const res = STATE.datapackage.resources.find(r => r.path === STATE.previewPath);
  document.getElementById("cat-preview-title").textContent = STATE.previewPath;
  document.getElementById("cat-preview-meta").textContent =
    `${res.rows} × ${res.schema.fields.length} · ${formatBytes(res.bytes)} · ${t("shaLabel")}: ${res.hash}`;
  document.getElementById("cat-preview-dl").setAttribute("href", `${STATE.datasetBase}/${STATE.previewPath}`);

  const wList = [];
  const l2 = LAYER02_RULES[STATE.previewPath];
  if (l2) {
    if (l2.mode === "weighted_freq") {
      wList.push({ level: "warn", text: `SPSS / Layer 02: WEIGHT BY ${l2.spssWeightCol}.${l2.sliceNote ? " " + (l2.sliceNote[STATE.lang] || l2.sliceNote.en) : ""}` });
    } else {
      wList.push({ level: "info", text: l2.reason[STATE.lang] || l2.reason.en });
    }
  }
  for (const k of getTableWarnings(STATE.previewPath)) wList.push(k);
  renderWarnings(document.getElementById("cat-preview-warnings"), wList);

  const q = STATE.previewQuery.toLowerCase();
  let rows = STATE.previewRows;
  if (q) rows = rows.filter(r => STATE.previewCols.some(c => String(r[c] ?? "").toLowerCase().includes(q)));
  if (STATE.previewSortCol) {
    const sc = STATE.previewSortCol;
    const asc = STATE.previewSortAsc ? 1 : -1;
    rows = [...rows].sort((a, b) => {
      const na = toNum(a[sc]), nb = toNum(b[sc]);
      if (na !== null && nb !== null) return (na - nb) * asc;
      return String(a[sc] ?? "").localeCompare(String(b[sc] ?? "")) * asc;
    });
  }

  const total = rows.length;
  const maxPage = Math.max(0, Math.ceil(total / PAGE_SIZE) - 1);
  if (STATE.previewPage > maxPage) STATE.previewPage = maxPage;
  const start = STATE.previewPage * PAGE_SIZE;
  const slice = rows.slice(start, start + PAGE_SIZE);

  document.getElementById("cat-page-info").textContent =
    `${t("showingRows")} ${total ? start + 1 : 0}–${Math.min(start + PAGE_SIZE, total)} ${t("ofRows")} ${total} ${t("rowsWord")}`;
  document.getElementById("cat-prev").disabled = STATE.previewPage <= 0;
  document.getElementById("cat-next").disabled = STATE.previewPage >= maxPage;

  const head = STATE.previewCols.map(c => {
    const arrow = STATE.previewSortCol === c ? (STATE.previewSortAsc ? " ▲" : " ▼") : "";
    return `<th class="sortable" data-col="${esc(c)}">${esc(c)}${arrow}</th>`;
  }).join("");
  const body = slice.map(r => `<tr>${STATE.previewCols.map(c => `<td>${esc(r[c] ?? "")}</td>`).join("")}</tr>`).join("");
  const tableBox = document.getElementById("cat-preview-table");
  tableBox.innerHTML = `<table class="data-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
  tableBox.querySelectorAll("th.sortable").forEach(th => {
    th.onclick = () => {
      const col = th.dataset.col;
      if (STATE.previewSortCol === col) STATE.previewSortAsc = !STATE.previewSortAsc;
      else { STATE.previewSortCol = col; STATE.previewSortAsc = true; }
      renderCatalogPreview();
    };
  });

  document.getElementById("cat-schema-list").innerHTML = res.schema.fields
    .map(f => `<div class="schema-item"><span>${esc(f.name)}</span><span class="schema-type">${esc(f.type)}</span></div>`)
    .join("");
}

/* --------------------------------------------------------------------------
   TAB 6: METHODOLOGY & QUIRKS
   -------------------------------------------------------------------------- */
function renderMethodsLists() {
  const steps = UI_STRINGS[STATE.lang].methPipelineSteps || UI_STRINGS.en.methPipelineSteps;
  document.getElementById("meth-pipeline-list").innerHTML = steps.map(s => `<li>${esc(s)}</li>`).join("");
  document.getElementById("quirks-list").innerHTML = `
    <table class="data-table">
      <thead><tr><th>#</th><th>CSV</th><th>Source</th><th>Details</th></tr></thead>
      <tbody>
        ${PRINT_QUIRKS.map((q, i) => `
          <tr>
            <td class="num">${i + 1}</td>
            <td><code>${esc(q.file.split("/").pop())}</code></td>
            <td><code>${esc(q.source)}</code></td>
            <td>${esc(q[STATE.lang] || q.en)}</td>
          </tr>`).join("")}
      </tbody>
    </table>`;
}

/* --------------------------------------------------------------------------
   Boot & Events
   -------------------------------------------------------------------------- */
function applyUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const lang = params.get("lang");
  if (lang && UI_STRINGS[lang]) STATE.lang = lang;
  else {
    const saved = localStorage.getItem("bg_hist_lang");
    if (saved && UI_STRINGS[saved]) STATE.lang = saved;
  }
  const v1 = params.get("v1"), v2 = params.get("v2"), s = params.get("start"), e = params.get("end");
  if (v1 && STATE.masterCols.includes(v1)) document.getElementById("ts-var1").value = v1;
  if (v2 !== null && (v2 === "" || STATE.masterCols.includes(v2))) document.getElementById("ts-var2").value = v2;
  if (s) document.getElementById("ts-start").value = s;
  if (e) document.getElementById("ts-end").value = e;
}

function wireEvents() {
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.onclick = () => {
      STATE.lang = btn.dataset.lang;
      localStorage.setItem("bg_hist_lang", STATE.lang);
      applyTranslations();
    };
  });
  document.querySelectorAll(".nav-tab").forEach(btn => { btn.onclick = () => switchTab(btn.dataset.tab); });
  document.querySelectorAll(".subtab").forEach(btn => { btn.onclick = () => { STATE.subComp = btn.dataset.sub; renderCompareTab(); }; });

  ["ts-var1","ts-var2","ts-start","ts-end","ov-territories","ov-wars","ov-calendar","ov-currency"].forEach(id => {
    document.getElementById(id).onchange = () => renderTimeSeries();
  });

  document.getElementById("btn-ts-csv").onclick = () => {
    const v1 = document.getElementById("ts-var1").value, v2 = document.getElementById("ts-var2").value;
    const yStart = Number(document.getElementById("ts-start").value) || 1881, yEnd = Number(document.getElementById("ts-end").value) || 1942;
    const cols = ["year", "territory_code", "territory_regime", "flag_war_period", v1, ...(v2 ? [v2] : [])];
    const rows = STATE.masterRows.filter(r => Number(r.year) >= yStart && Number(r.year) <= yEnd);
    downloadCsvFile(`bulgaria_${v1}_${yStart}_${yEnd}.csv`, cols, rows);
  };

  document.getElementById("btn-ts-link").onclick = e => {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", STATE.lang);
    url.searchParams.set("v1", document.getElementById("ts-var1").value);
    const v2 = document.getElementById("ts-var2").value;
    if (v2) url.searchParams.set("v2", v2); else url.searchParams.delete("v2");
    url.searchParams.set("start", document.getElementById("ts-start").value);
    url.searchParams.set("end", document.getElementById("ts-end").value);
    copyText(url.toString(), e.target);
  };

  document.getElementById("xt-table").onchange = () => initCrosstabTable(false);
  ["xt-slice","xt-year","xt-row","xt-col","xt-disp"].forEach(id => {
    document.getElementById(id).onchange = () => renderCrosstabOutput();
  });
  document.getElementById("btn-copy-spss").onclick = e => { e.preventDefault(); e.stopPropagation(); copyText(document.getElementById("xt-spss-code").textContent, e.target); };

  document.getElementById("cat-layer").onchange = () => renderCatalogTable();
  document.getElementById("cat-search").oninput = () => renderCatalogTable();
  document.getElementById("cat-preview-close").onclick = () => { STATE.previewPath = null; renderCatalogPreview(); };
  document.getElementById("cat-row-search").oninput = e => { STATE.previewQuery = e.target.value; STATE.previewPage = 0; renderCatalogPreview(); };
  document.getElementById("cat-prev").onclick = () => { STATE.previewPage = Math.max(0, STATE.previewPage - 1); renderCatalogPreview(); };
  document.getElementById("cat-next").onclick = () => { STATE.previewPage += 1; renderCatalogPreview(); };

  document.getElementById("btn-copy-apa").onclick = e => copyText(document.getElementById("apa-cite").textContent, e.target);
  document.getElementById("btn-copy-bib").onclick = e => copyText(document.getElementById("bib-cite").textContent, e.target);
}

async function boot() {
  try {
    await detectDatasetBase();
    updateStaticDatasetLinks();
    const [master, prov] = await Promise.all([
      loadCsv("01_national_time_series/bulgaria_master_panel_1881_1942.csv"),
      loadCsv("master_panel_provenance.csv")
    ]);
    STATE.masterRows = master.rows;
    STATE.masterCols = master.cols;
    for (const r of prov.rows) STATE.provenanceMap[r.variable_name] = r;

    populateVarSelects(false);
    populateCrosstabTableSelect(false);
    applyUrlParams();
    wireEvents();
    applyTranslations();
  } catch (err) {
    const banner = document.getElementById("global-status");
    banner.textContent = `Error initializing explorer: ${err.message}`;
    banner.classList.remove("hidden");
    console.error(err);
  }
}

window.addEventListener("DOMContentLoaded", boot);
