/* ==========================================================================
   Interactive Research Explorer — Main Application Module
   Kingdom of Bulgaria Statistical Yearbooks Archive (1880-1942, v7.2.0)
   Reads canonical CSVs & datapackage.json live (zero data duplication).
   ========================================================================== */

import { UI_STRINGS, DOMAIN_LABELS, getVarDomain, getVarLabel } from "./i18n.js";
import {
  PRINT_QUIRKS,
  LAYER02_RULES,
  ANALYTICAL_VIEWS,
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
  // Catalog preview state
  previewPath: null,
  previewRows: [],
  previewCols: [],
  previewSortCol: null,
  previewSortAsc: true,
  previewPage: 0,
  previewQuery: "",
  // Compare sub-view overrides
  compOverrides: {}
};

const PAGE_SIZE = 40;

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
  const locale = STATE.lang === "de" ? "de-DE" : STATE.lang === "bg" ? "bg-BG" : "en-US";
  if (Number.isInteger(n)) return n.toLocaleString(locale);
  return n.toLocaleString(locale, { maximumFractionDigits: digits });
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
    } catch (_) {
      // try next base
    }
  }
  throw new Error("Unable to locate datasets/datapackage.json. Serve via HTTP (e.g., python -m http.server) or GitHub Pages.");
}

async function loadCsv(relPath) {
  if (STATE.csvCache[relPath]) return STATE.csvCache[relPath];
  const url = `${STATE.datasetBase}/${relPath}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} loading ${relPath}`);
  const text = await res.text();
  const parsed = window.Papa.parse(text.replace(/^\uFEFF/, ""), {
    header: true,
    skipEmptyLines: true
  });
  const result = { rows: parsed.data, cols: parsed.meta.fields || [] };
  STATE.csvCache[relPath] = result;
  return result;
}

function renderWarnings(containerEl, warningKeys) {
  if (!warningKeys || !warningKeys.length) {
    containerEl.innerHTML = "";
    return;
  }
  const html = warningKeys
    .map(k => {
      if (typeof k === "object" && k.text) return k;
      return resolveWarning(k, STATE.lang);
    })
    .filter(Boolean)
    .map(w => `<div class="warn-item warn-${esc(w.level)}">${esc(w.text)}</div>`)
    .join("");
  containerEl.innerHTML = html;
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
   Exact Chi-Square p-value (Regularized Upper Incomplete Gamma Q(a, x))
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
   Language & Navigation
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
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === STATE.lang);
  });

  // Re-render dynamic language-dependent sections
  populateDomainSelect();
  populateVarSelects(true);
  renderTimeSeries();
  renderSelectedViews();
  renderMethodsLists();
  renderCatalogTable();
  if (STATE.previewPath) renderCatalogPreview();
  if (STATE.tab === "compare") renderCompareTab();
  if (STATE.tab === "crosstabs") renderCrosstabOutput();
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
  if (tabName === "crosstabs") initCrosstabTable();
}

function updateStaticDatasetLinks() {
  document.querySelectorAll('a[href^="./datasets/"]').forEach(a => {
    const suffix = a.getAttribute("href").replace("./datasets/", "");
    a.setAttribute("href", `${STATE.datasetBase}/${suffix}`);
  });
}

/* --------------------------------------------------------------------------
   TAB 1: TIME SERIES EXPLORER (LAYER 01 · 218 VARIABLES)
   -------------------------------------------------------------------------- */
function populateDomainSelect() {
  const sel = document.getElementById("ts-domain");
  const cur = sel.value || "all";
  let html = `<option value="all">${esc(t("allDomains"))}</option>`;
  for (const [k, labels] of Object.entries(DOMAIN_LABELS)) {
    html += `<option value="${esc(k)}">${esc(labels[STATE.lang] || labels.en)}</option>`;
  }
  sel.innerHTML = html;
  sel.value = cur;
}

function populateVarSelects(preserve = false) {
  const domain = document.getElementById("ts-domain").value || "all";
  const sel1 = document.getElementById("ts-var1");
  const sel2 = document.getElementById("ts-var2");
  const prev1 = preserve ? sel1.value : (sel1.value || "birth_rate_per1000");
  const prev2 = preserve ? sel2.value : (sel2.value || "death_rate_per1000");

  const numericCols = STATE.masterCols.filter(c => c !== "year" && c !== "territory_regime");
  const filtered = domain === "all" ? numericCols : numericCols.filter(c => getVarDomain(c) === domain);

  const buildOpts = (cols, includeNone) => {
    let out = includeNone ? `<option value="">${esc(t("noneOption"))}</option>` : "";
    for (const c of cols) {
      out += `<option value="${esc(c)}">${esc(getVarLabel(c, STATE.lang))} [${esc(c)}]</option>`;
    }
    return out;
  };

  sel1.innerHTML = buildOpts(filtered, false);
  sel2.innerHTML = buildOpts(numericCols, true);

  if (filtered.includes(prev1)) sel1.value = prev1;
  else if (filtered.length) sel1.value = filtered[0];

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
  const y1Vals = rows.map(r => toNum(r[var1]));
  const traces = [
    {
      x: years,
      y: y1Vals,
      type: "scatter",
      mode: "lines+markers",
      name: getVarLabel(var1, STATE.lang),
      line: { color: "#1d4e78", width: 2.3 },
      marker: { size: 5.5 },
      connectgaps: false,
      hovertemplate: "<b>%{x}</b><br>" + esc(var1) + ": %{y}<extra></extra>"
    }
  ];

  const layout = {
    margin: { t: 44, r: var2 ? 68 : 26, b: 48, l: 64 },
    paper_bgcolor: "#ffffff",
    plot_bgcolor: "#fcfbf8",
    hovermode: "x unified",
    legend: { orientation: "h", y: 1.13, x: 0 },
    xaxis: { title: t("lblYearStart").split(" ")[0] === "Start" ? "Year" : (STATE.lang === "bg" ? "Година" : "Jahr"), gridcolor: "#ece9e1", dtick: 5 },
    yaxis: { title: getVarLabel(var1, STATE.lang), gridcolor: "#ece9e1", automargin: true },
    shapes: [],
    annotations: []
  };

  if (var2) {
    const y2Vals = rows.map(r => toNum(r[var2]));
    traces.push({
      x: years,
      y: y2Vals,
      yaxis: "y2",
      type: "scatter",
      mode: "lines+markers",
      name: getVarLabel(var2, STATE.lang),
      line: { color: "#b55228", width: 2.2, dash: "dot" },
      marker: { size: 5, symbol: "square" },
      connectgaps: false,
      hovertemplate: "<b>%{x}</b><br>" + esc(var2) + ": %{y}<extra></extra>"
    });
    layout.yaxis2 = {
      title: getVarLabel(var2, STATE.lang),
      overlaying: "y",
      side: "right",
      showgrid: false,
      automargin: true
    };
  }

  // Historical overlays
  if (document.getElementById("ov-wars").checked) {
    const warBands = [[1912, 1913], [1915, 1918], [1941, 1942]];
    for (const [a, b] of warBands) {
      if (b >= yStart && a <= yEnd) {
        layout.shapes.push({
          type: "rect", xref: "x", yref: "paper",
          x0: Math.max(a - 0.4, yStart), x1: Math.min(b + 0.4, yEnd),
          y0: 0, y1: 1,
          fillcolor: "rgba(181, 82, 40, 0.10)",
          line: { width: 0 }
        });
      }
    }
  }

  if (document.getElementById("ov-territories").checked) {
    const shifts = [
      [1886, "96.3k km²"],
      [1914, "111.8k km²"],
      [1916, "114.4k km²"],
      [1920, "103.1k km²"],
      [1941, "110.8k km²"]
    ];
    for (const [yr, lbl] of shifts) {
      if (yr >= yStart && yr <= yEnd) {
        layout.shapes.push({
          type: "line", xref: "x", yref: "paper",
          x0: yr, x1: yr, y0: 0, y1: 1,
          line: { color: "rgba(29, 78, 120, 0.35)", width: 1, dash: "dash" }
        });
        layout.annotations.push({
          x: yr, y: 1.0, xref: "x", yref: "paper",
          text: lbl, showarrow: false, yanchor: "bottom",
          font: { size: 10, color: "#526071" }
        });
      }
    }
  }

  if (document.getElementById("ov-calendar").checked && 1916 >= yStart && 1916 <= yEnd) {
    layout.shapes.push({
      type: "line", xref: "x", yref: "paper",
      x0: 1916, x1: 1916, y0: 0, y1: 1,
      line: { color: "#7a4c9e", width: 1.5, dash: "dot" }
    });
    layout.annotations.push({
      x: 1916, y: 0.03, xref: "x", yref: "paper",
      text: "1916 (352d)", showarrow: false,
      font: { size: 10.5, color: "#7a4c9e" }
    });
  }

  if (document.getElementById("ov-currency").checked) {
    for (const [yr, lbl] of [[1916, "Lev Inflation"], [1924, "Stabilized Lev"]]) {
      if (yr >= yStart && yr <= yEnd) {
        layout.shapes.push({
          type: "line", xref: "x", yref: "paper",
          x0: yr, x1: yr, y0: 0, y1: 1,
          line: { color: "#b57c14", width: 1.3, dash: "dashdot" }
        });
        layout.annotations.push({
          x: yr, y: 0.92, xref: "x", yref: "paper",
          text: lbl, showarrow: false,
          font: { size: 10, color: "#8c5c08" }
        });
      }
    }
  }

  window.Plotly.react("ts-chart", traces, layout, { responsive: true, displaylogo: false });

  // Active warnings combining var1 + var2
  const wKeys = [...new Set([...getMasterVarWarnings(var1), ...(var2 ? getMasterVarWarnings(var2) : [])])];
  renderWarnings(document.getElementById("ts-warnings"), wKeys);

  // Provenance cards
  const provEl = document.getElementById("ts-provenance");
  const vars = [var1, ...(var2 ? [var2] : [])];
  provEl.innerHTML = vars.map(v => renderProvenanceCard(v)).join("");
}

function renderProvenanceCard(varName) {
  const p = STATE.provenanceMap[varName];
  if (!p) return "";
  return `
    <div class="prov-card">
      <h4>${esc(getVarLabel(varName, STATE.lang))} <code>${esc(varName)}</code></h4>
      <dl class="prov-dl">
        <dt>${esc(t("provSourceType"))}</dt><dd><code>${esc(p.source_type)}</code></dd>
        <dt>${esc(t("provSourceCsv"))}</dt><dd><code>${esc(p.source_csv)}</code></dd>
        <dt>${esc(t("provVolumePages"))}</dt><dd>${esc(p.source_volume_pages)}</dd>
        <dt>${esc(t("provCoverage"))}</dt><dd>${esc(p.year_min)}–${esc(p.year_max)} (n = ${esc(p.n_non_missing)})</dd>
        <dt>${esc(t("provMissing"))}</dt><dd>${esc(p.missing_years_within_span)}</dd>
        <dt>${esc(t("provGapReason"))}</dt><dd>${esc(p.gap_reason)}</dd>
        <dt>${esc(t("provDerivation"))}</dt><dd>${esc(p.derivation_or_notes)}</dd>
      </dl>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   TAB 2: REGIONAL & INTERNATIONAL COMPARISONS
   -------------------------------------------------------------------------- */
async function renderCompareTab() {
  const sub = STATE.subComp;
  document.querySelectorAll(".subtab").forEach(b => b.classList.toggle("active", b.dataset.sub === sub));
  const ctrl = document.getElementById("comp-controls");
  const warnEl = document.getElementById("comp-warnings");
  const sumEl = document.getElementById("comp-summary");

  if (sub === "intl") {
    const datasets = [
      { id: "intl_01", path: "04_international_context/intl_01_vital_stats_41_countries_1935_1939.csv", label: "41 Countries · Vital Statistics (1935–1939)", xDef: "birth_rate_per_1000", yDef: "infant_mort_per_100_births", yearCol: "year", numCols: ["birth_rate_per_1000","death_rate_per_1000","natural_increase_per_1000","marriage_rate_per_1000","divorce_rate_per_1000","infant_mort_per_100_births","illegitimate_pct_births"] },
      { id: "intl_03", path: "04_international_context/intl_03_active_pop_sectors_1910_1934.csv", label: "31 Countries · Economic Sectors (1910–1934)", xDef: "pct_agriculture", yDef: "pct_industry", yearCol: null, numCols: ["pct_agriculture","pct_industry","pct_commerce","pct_public_services","pct_domestic","pct_army"] },
      { id: "intl_04", path: "04_international_context/intl_04_radios_motor_vehicles_1936_1938.csv", label: "45 Countries · Radios & Motor Vehicles (1936–1938)", xDef: "radios_per_1000_pop", yDef: "vehicles_per_1000_pop_1938", yearCol: null, numCols: ["radios_per_1000_pop","vehicles_per_1000_pop_1938","radios_1938","vehicles_total_1938","motorcycles_1938"] },
      { id: "intl_02", path: "04_international_context/intl_02_life_expectancy_29_countries_1870_1937.csv", label: "29 Countries · Life Expectancy (1870–1937)", xDef: "life_exp_male", yDef: "life_exp_female", yearCol: "era_slot", numCols: ["life_exp_male","life_exp_female","life_exp_both_approx"] }
    ];
    const curDsId = STATE.compOverrides.intlDs || "intl_01";
    const ds = datasets.find(d => d.id === curDsId) || datasets[0];
    const { rows } = await loadCsv(ds.path);

    let years = ds.yearCol ? [...new Set(rows.map(r => r[ds.yearCol]).filter(Boolean))].sort() : [];
    const curYr = STATE.compOverrides.intlYr && years.includes(STATE.compOverrides.intlYr) ? STATE.compOverrides.intlYr : (years[years.length - 1] || "");
    const curMode = STATE.compOverrides.intlMode || "scatter";
    const curX = STATE.compOverrides.intlX && ds.numCols.includes(STATE.compOverrides.intlX) ? STATE.compOverrides.intlX : ds.xDef;
    const curY = STATE.compOverrides.intlY && ds.numCols.includes(STATE.compOverrides.intlY) ? STATE.compOverrides.intlY : ds.yDef;

    ctrl.innerHTML = `
      <div class="control-grid">
        <div class="field field-wide">
          <label>${esc(t("lblDataset"))}</label>
          <select id="c-intl-ds">${datasets.map(d => `<option value="${d.id}" ${d.id === ds.id ? "selected" : ""}>${esc(d.label)}</option>`).join("")}</select>
        </div>
        <div class="field">
          <label>${esc(t("lblChartMode"))}</label>
          <select id="c-intl-mode">
            <option value="scatter" ${curMode === "scatter" ? "selected" : ""}>${esc(t("modeScatter"))}</option>
            <option value="bar" ${curMode === "bar" ? "selected" : ""}>${esc(t("modeBar"))}</option>
          </select>
        </div>
        ${ds.yearCol ? `<div class="field"><label>${esc(t("lblYearPeriod"))}</label><select id="c-intl-yr">${years.map(y => `<option value="${esc(y)}" ${y === curYr ? "selected" : ""}>${esc(y)}</option>`).join("")}</select></div>` : ""}
        <div class="field">
          <label>${esc(t("lblXAxis"))}</label>
          <select id="c-intl-x">${ds.numCols.map(c => `<option value="${c}" ${c === curX ? "selected" : ""}>${esc(c)}</option>`).join("")}</select>
        </div>
        ${curMode === "scatter" ? `<div class="field"><label>${esc(t("lblYAxis"))}</label><select id="c-intl-y">${ds.numCols.map(c => `<option value="${c}" ${c === curY ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></div>` : ""}
      </div>`;

    document.getElementById("c-intl-ds").onchange = e => { STATE.compOverrides = { intlDs: e.target.value }; renderCompareTab(); };
    document.getElementById("c-intl-mode").onchange = e => { STATE.compOverrides.intlMode = e.target.value; renderCompareTab(); };
    if (ds.yearCol) document.getElementById("c-intl-yr").onchange = e => { STATE.compOverrides.intlYr = e.target.value; renderCompareTab(); };
    document.getElementById("c-intl-x").onchange = e => { STATE.compOverrides.intlX = e.target.value; renderCompareTab(); };
    if (curMode === "scatter") document.getElementById("c-intl-y").onchange = e => { STATE.compOverrides.intlY = e.target.value; renderCompareTab(); };

    renderWarnings(warnEl, getTableWarnings(ds.path));

    // Keep latest census per country for intl_03 if multiple rows exist
    let filtered = ds.yearCol ? rows.filter(r => r[ds.yearCol] === curYr) : rows;
    if (ds.id === "intl_03") {
      const latest = new Map();
      for (const r of filtered) latest.set(r.country_code_iso3, r);
      filtered = [...latest.values()];
    }

    const nameKey = STATE.lang === "bg" ? "country_bg" : "country_en";
    if (curMode === "scatter") {
      const pts = filtered.filter(r => toNum(r[curX]) !== null && toNum(r[curY]) !== null);
      const others = pts.filter(r => r.country_code_iso3 !== "BGR");
      const bgr = pts.filter(r => r.country_code_iso3 === "BGR");
      window.Plotly.react("comp-chart", [
        {
          x: others.map(r => toNum(r[curX])), y: others.map(r => toNum(r[curY])),
          text: others.map(r => r[nameKey] || r.country_en),
          mode: "markers+text", type: "scatter", textposition: "top center",
          textfont: { size: 10, color: "#4a5565" },
          marker: { size: 9, color: "#5e85a8", line: { color: "#fff", width: 1 } },
          name: "Other countries"
        },
        {
          x: bgr.map(r => toNum(r[curX])), y: bgr.map(r => toNum(r[curY])),
          text: bgr.map(r => r[nameKey] || r.country_en),
          mode: "markers+text", type: "scatter", textposition: "top center",
          textfont: { size: 12, color: "#a6361c" },
          marker: { size: 13, color: "#b55228", symbol: "diamond", line: { color: "#fff", width: 1.5 } },
          name: "Bulgaria (BGR)"
        }
      ], {
        margin: { t: 36, r: 24, b: 56, l: 64 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
        xaxis: { title: curX, gridcolor: "#ece9e1" }, yaxis: { title: curY, gridcolor: "#ece9e1" },
        legend: { orientation: "h", y: 1.12 }
      }, { responsive: true, displaylogo: false });
    } else {
      const pts = filtered.filter(r => toNum(r[curX]) !== null).sort((a, b) => toNum(b[curX]) - toNum(a[curX]));
      window.Plotly.react("comp-chart", [{
        x: pts.map(r => r[nameKey] || r.country_en),
        y: pts.map(r => toNum(r[curX])),
        type: "bar",
        marker: { color: pts.map(r => r.country_code_iso3 === "BGR" ? "#b55228" : "#3a6d99") }
      }], {
        margin: { t: 30, r: 20, b: 110, l: 60 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
        xaxis: { tickangle: -45 }, yaxis: { title: curX, gridcolor: "#ece9e1" }
      }, { responsive: true, displaylogo: false });
    }
    sumEl.innerHTML = buildSimpleTable(filtered.slice(0, 50), ["country_code_iso3", nameKey, ...(ds.yearCol ? [ds.yearCol] : []), curX, ...(curMode === "scatter" ? [curY] : []), "source_ref"]);
    return;
  }

  if (sub === "oblasti") {
    const path = "03_subnational_regions/oblasti_03_population_taxes_divorces_1926_1941.csv";
    const { rows } = await loadCsv(path);
    const numCols = ["turnover_tax_1940_lv_pc","doctors_per_10k_pop","dentists_per_10k_pop","pharmacies_per_100k_pop","libprof_per_10k_pop_1940","crimes_1941_per_100k_pop","chitalishta_1940_per_100k_pop","cinemas_1941_per_100k_pop","density_1934_per_km2","pop_growth_1926_1934_pct","elec_1940_turnout_pct","divorces_1933_36_per_1000mar","pop_1934_total"];
    const curX = STATE.compOverrides.obX || "doctors_per_10k_pop";
    const curY = STATE.compOverrides.obY || "turnover_tax_1940_lv_pc";
    const curMode = STATE.compOverrides.obMode || "bar";
    ctrl.innerHTML = `
      <div class="control-grid">
        <div class="field"><label>${esc(t("lblChartMode"))}</label><select id="c-ob-mode"><option value="bar" ${curMode==="bar"?"selected":""}>${esc(t("modeBar"))}</option><option value="scatter" ${curMode==="scatter"?"selected":""}>${esc(t("modeScatter"))}</option></select></div>
        <div class="field field-wide"><label>${esc(t("lblYAxis"))}</label><select id="c-ob-y">${numCols.map(c => `<option value="${c}" ${c===curY?"selected":""}>${esc(c)}</option>`).join("")}</select></div>
        ${curMode === "scatter" ? `<div class="field field-wide"><label>${esc(t("lblXAxis"))}</label><select id="c-ob-x">${numCols.map(c => `<option value="${c}" ${c===curX?"selected":""}>${esc(c)}</option>`).join("")}</select></div>` : ""}
      </div>`;
    document.getElementById("c-ob-mode").onchange = e => { STATE.compOverrides.obMode = e.target.value; renderCompareTab(); };
    document.getElementById("c-ob-y").onchange = e => { STATE.compOverrides.obY = e.target.value; renderCompareTab(); };
    if (curMode === "scatter") document.getElementById("c-ob-x").onchange = e => { STATE.compOverrides.obX = e.target.value; renderCompareTab(); };

    renderWarnings(warnEl, getTableWarnings(path));
    const nameKey = STATE.lang === "bg" ? "region_bg" : "region_en";
    if (curMode === "bar") {
      const valid = rows.filter(r => toNum(r[curY]) !== null).sort((a, b) => toNum(b[curY]) - toNum(a[curY]));
      window.Plotly.react("comp-chart", [{
        x: valid.map(r => r[nameKey]), y: valid.map(r => toNum(r[curY])), type: "bar",
        marker: { color: "#1d4e78" }
      }], { margin: { t: 30, r: 20, b: 80, l: 64 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8", yaxis: { title: curY, gridcolor: "#ece9e1" } }, { responsive: true, displaylogo: false });
    } else {
      const valid = rows.filter(r => toNum(r[curX]) !== null && toNum(r[curY]) !== null);
      window.Plotly.react("comp-chart", [{
        x: valid.map(r => toNum(r[curX])), y: valid.map(r => toNum(r[curY])), text: valid.map(r => r[nameKey]),
        mode: "markers+text", textposition: "top center", type: "scatter", marker: { size: 12, color: "#1d4e78" }
      }], { margin: { t: 30, r: 24, b: 56, l: 64 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8", xaxis: { title: curX, gridcolor: "#ece9e1" }, yaxis: { title: curY, gridcolor: "#ece9e1" } }, { responsive: true, displaylogo: false });
    }
    sumEl.innerHTML = buildSimpleTable(rows, ["admin_system","region_code",nameKey,"pop_1934_total","turnover_tax_1940_lv_pc","doctors_per_10k_pop","crimes_1941_per_100k_pop","elec_1940_turnout_pct"]);
    return;
  }

  if (sub === "oblasti_tax") {
    const path = "03_subnational_regions/oblasti_04_taxes_panel_1937_1941.csv";
    const { rows } = await loadCsv(path);
    const numCols = ["turnover_total_1000lv","turnover_lv_per_capita_1934pop","patente_artisans_1000lv","patente_libprof_1000lv","turnover_total_taxpayers"];
    const curY = STATE.compOverrides.taxY || "turnover_total_1000lv";
    ctrl.innerHTML = `
      <div class="control-grid">
        <div class="field field-wide"><label>${esc(t("lblYAxis"))}</label><select id="c-tax-y">${numCols.map(c => `<option value="${c}" ${c===curY?"selected":""}>${esc(c)}</option>`).join("")}</select></div>
      </div>`;
    document.getElementById("c-tax-y").onchange = e => { STATE.compOverrides.taxY = e.target.value; renderCompareTab(); };
    renderWarnings(warnEl, getTableWarnings(path));
    const nameKey = STATE.lang === "bg" ? "region_bg" : "region_en";
    const regions = [...new Set(rows.filter(r => r.is_subregion_city === "0").map(r => r.region_code))];
    const traces = regions.map(rc => {
      const subRows = rows.filter(r => r.region_code === rc && r.is_subregion_city === "0").sort((a, b) => Number(a.year) - Number(b.year));
      return {
        x: subRows.map(r => Number(r.year)),
        y: subRows.map(r => toNum(r[curY])),
        mode: "lines+markers",
        type: "scatter",
        name: subRows[0][nameKey]
      };
    });
    window.Plotly.react("comp-chart", traces, {
      margin: { t: 34, r: 24, b: 48, l: 70 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
      xaxis: { dtick: 1 }, yaxis: { title: curY, gridcolor: "#ece9e1" }, legend: { orientation: "h", y: 1.15 }
    }, { responsive: true, displaylogo: false });
    sumEl.innerHTML = buildSimpleTable(rows, ["year","region_code",nameKey,"is_subregion_city","turnover_total_1000lv","turnover_lv_per_capita_1934pop","patente_artisans_1000lv","patente_libprof_1000lv"]);
    return;
  }

  if (sub === "okruzi") {
    const path = "03_subnational_regions/okruzi_03_socioeconomic_profile_1926_1930.csv";
    const { rows } = await loadCsv(path);
    const numCols = ["density_1926_per_km2","pop_growth_1920_1926_pct","orthodox_urban_pct_1926","birth_rate_1925_28","death_rate_1925_28","avg_farm_size_1926_dca","agr_workers_pct_pop_1926","factories_per_100k_pop","dept_rev_lv_per_capita","chitalishta_members_per_1000_1929","crimes_1928_per_100k_pop","divorces_1925_28_per_1000mar"];
    const curY = STATE.compOverrides.okY || "dept_rev_lv_per_capita";
    const curX = STATE.compOverrides.okX || "orthodox_urban_pct_1926";
    const curMode = STATE.compOverrides.okMode || "bar";
    ctrl.innerHTML = `
      <div class="control-grid">
        <div class="field"><label>${esc(t("lblChartMode"))}</label><select id="c-ok-mode"><option value="bar" ${curMode==="bar"?"selected":""}>${esc(t("modeBar"))}</option><option value="scatter" ${curMode==="scatter"?"selected":""}>${esc(t("modeScatter"))}</option></select></div>
        <div class="field field-wide"><label>${esc(t("lblYAxis"))}</label><select id="c-ok-y">${numCols.map(c => `<option value="${c}" ${c===curY?"selected":""}>${esc(c)}</option>`).join("")}</select></div>
        ${curMode === "scatter" ? `<div class="field field-wide"><label>${esc(t("lblXAxis"))}</label><select id="c-ok-x">${numCols.map(c => `<option value="${c}" ${c===curX?"selected":""}>${esc(c)}</option>`).join("")}</select></div>` : ""}
      </div>`;
    document.getElementById("c-ok-mode").onchange = e => { STATE.compOverrides.okMode = e.target.value; renderCompareTab(); };
    document.getElementById("c-ok-y").onchange = e => { STATE.compOverrides.okY = e.target.value; renderCompareTab(); };
    if (curMode === "scatter") document.getElementById("c-ok-x").onchange = e => { STATE.compOverrides.okX = e.target.value; renderCompareTab(); };

    renderWarnings(warnEl, getTableWarnings(path));
    const nameKey = STATE.lang === "bg" ? "region_bg" : "region_en";
    if (curMode === "bar") {
      const valid = rows.filter(r => toNum(r[curY]) !== null).sort((a, b) => toNum(b[curY]) - toNum(a[curY]));
      window.Plotly.react("comp-chart", [{
        x: valid.map(r => r[nameKey]), y: valid.map(r => toNum(r[curY])), type: "bar", marker: { color: "#2b6b64" }
      }], { margin: { t: 30, r: 20, b: 100, l: 64 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8", xaxis: { tickangle: -35 }, yaxis: { title: curY, gridcolor: "#ece9e1" } }, { responsive: true, displaylogo: false });
    } else {
      const valid = rows.filter(r => toNum(r[curX]) !== null && toNum(r[curY]) !== null);
      window.Plotly.react("comp-chart", [{
        x: valid.map(r => toNum(r[curX])), y: valid.map(r => toNum(r[curY])), text: valid.map(r => r[nameKey]),
        mode: "markers+text", textposition: "top center", type: "scatter", marker: { size: 11, color: "#2b6b64" }
      }], { margin: { t: 30, r: 24, b: 56, l: 64 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8", xaxis: { title: curX, gridcolor: "#ece9e1" }, yaxis: { title: curY, gridcolor: "#ece9e1" } }, { responsive: true, displaylogo: false });
    }
    sumEl.innerHTML = buildSimpleTable(rows, ["admin_system","region_code",nameKey,"pop_1926_total","orthodox_urban_pct_1926","avg_farm_size_1926_dca","factories_per_100k_pop","dept_rev_lv_per_capita","crimes_1928_per_100k_pop"]);
    return;
  }

  if (sub === "struct") {
    const structKey = STATE.compOverrides.structKey || "literacy_nat";
    ctrl.innerHTML = `
      <div class="control-grid">
        <div class="field field-wide">
          <label>${esc(t("lblDataset"))}</label>
          <select id="c-st-key">
            <option value="literacy_nat" ${structKey==="literacy_nat"?"selected":""}>Literacy by 11 Nationalities &amp; Sex (1910–1926)</option>
            <option value="land_lorenz" ${structKey==="land_lorenz"?"selected":""}>1934 Land Distribution &amp; Lorenz Curve (N = 884,869; Gini = 0.4587)</option>
            <option value="parliament" ${structKey==="parliament"?"selected":""}>Harmonized Parliamentary Composition (1899–1940, 16 Assemblies)</option>
          </select>
        </div>
      </div>`;
    document.getElementById("c-st-key").onchange = e => { STATE.compOverrides.structKey = e.target.value; renderCompareTab(); };

    if (structKey === "literacy_nat") {
      const path = "02_structural_crosstabs_surveys/census_01b_literacy_by_nationality_1910_1926.csv";
      const { rows } = await loadCsv(path);
      renderWarnings(warnEl, getTableWarnings(path));
      const r26 = rows.filter(r => r.census_year === "1926").sort((a, b) => toNum(b.pct_literate_total) - toNum(a.pct_literate_total));
      const nk = STATE.lang === "bg" ? "nationality_bg" : "nationality_en";
      window.Plotly.react("comp-chart", [
        { x: r26.map(r => r[nk]), y: r26.map(r => toNum(r.pct_literate_male)), name: "Male (%)", type: "bar", marker: { color: "#1d4e78" } },
        { x: r26.map(r => r[nk]), y: r26.map(r => toNum(r.pct_literate_total)), name: "Total (%)", type: "bar", marker: { color: "#608db5" } },
        { x: r26.map(r => r[nk]), y: r26.map(r => toNum(r.pct_literate_female)), name: "Female (%)", type: "bar", marker: { color: "#b55228" } }
      ], {
        barmode: "group", margin: { t: 34, r: 20, b: 100, l: 56 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
        xaxis: { tickangle: -30 }, yaxis: { title: "Literacy (%)", range: [0, 100], gridcolor: "#ece9e1" },
        legend: { orientation: "h", y: 1.12 }
      }, { responsive: true, displaylogo: false });
      sumEl.innerHTML = buildSimpleTable(r26, ["census_year", nk, "literate_total", "pct_literate_male", "pct_literate_female", "pct_literate_total", "source_ref"]);
    } else if (structKey === "land_lorenz") {
      const path = "02_structural_crosstabs_surveys/economy_01_land_inequality_farms_1934.csv";
      const { rows } = await loadCsv(path);
      renderWarnings(warnEl, getTableWarnings(path));
      // Aggregate urban+rural by size_bracket in ascending order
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
        { x: [0, 100], y: [0, 100], mode: "lines", name: "Line of Equality", line: { dash: "dash", color: "#8c96a4" } },
        { x: lx, y: ly, text: txt, mode: "lines+markers", name: "1934 Lorenz Curve (Gini = 0.4587)", line: { color: "#1d4e78", width: 2.5 }, fill: "tonexty", fillcolor: "rgba(29, 78, 120, 0.12)" }
      ], {
        margin: { t: 36, r: 24, b: 56, l: 60 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
        xaxis: { title: "Cumulative % of Farms (N = 884,869)", range: [0, 100], gridcolor: "#ece9e1" },
        yaxis: { title: "Cumulative % of Farm Area (43.68M dca)", range: [0, 100], gridcolor: "#ece9e1" },
        legend: { orientation: "h", y: 1.12 }
      }, { responsive: true, displaylogo: false });
      sumEl.innerHTML = buildSimpleTable(rows, ["residence", STATE.lang === "bg" ? "size_bg" : "size_en", "farms_n", "parcels_n", "total_area_dca", "avg_area_dca_per_farm"]);
    } else if (structKey === "parliament") {
      const path = "02_structural_crosstabs_surveys/politics_03_parliament_elites_harmonized_1899_1940.csv";
      const { rows } = await loadCsv(path);
      renderWarnings(warnEl, getTableWarnings(path));
      const xLbls = rows.map(r => `${r.assembly} (${r.year})`);
      window.Plotly.react("comp-chart", [
        { x: xLbls, y: rows.map(r => toNum(r.university_completed_pct)), name: "University completed (%)", mode: "lines+markers", line: { color: "#1d4e78", width: 2.3 } },
        { x: xLbls, y: rows.map(r => toNum(r.lawyers_pct)), name: "Lawyers (%)", mode: "lines+markers", line: { color: "#b55228", width: 2.2 } },
        { x: xLbls, y: rows.map(r => toNum(r.farmers_pct)), name: "Farmers (%)", mode: "lines+markers", line: { color: "#2b6b64", width: 2.2 } }
      ], {
        margin: { t: 36, r: 24, b: 86, l: 56 }, paper_bgcolor: "#fff", plot_bgcolor: "#fcfbf8",
        xaxis: { tickangle: -35 }, yaxis: { title: "Share of Deputies (%)", range: [0, 80], gridcolor: "#ece9e1" },
        legend: { orientation: "h", y: 1.12 }
      }, { responsive: true, displaylogo: false });
      sumEl.innerHTML = buildSimpleTable(rows, ["assembly","year","deputies_total","farmers_pct","lawyers_pct","university_completed_pct","primary_only_pct","source_ref"]);
    }
  }
}

function buildSimpleTable(rows, cols) {
  if (!rows.length) return "";
  const head = cols.map(c => `<th>${esc(c)}</th>`).join("");
  const body = rows.map(r => `<tr>${cols.map(c => {
    const n = toNum(r[c]);
    return `<td class="${n !== null && c !== "year" && c !== "census_year" ? "num" : ""}">${esc(r[c] ?? "")}</td>`;
  }).join("")}</tr>`).join("");
  return `<table class="data-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

/* --------------------------------------------------------------------------
   TAB 3: SELECTED ANALYTICAL VIEWS (NEUTRAL, ACADEMIC)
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
    </article>
  `).join("");

  grid.querySelectorAll(".open-view-btn").forEach(btn => {
    btn.onclick = () => {
      const v = ANALYTICAL_VIEWS.find(x => x.id === btn.dataset.viewId);
      if (!v) return;
      if (v.tab === "explorer") {
        document.getElementById("ts-domain").value = "all";
        populateVarSelects(false);
        document.getElementById("ts-var1").value = v.var1;
        document.getElementById("ts-var2").value = v.var2 || "";
        document.getElementById("ts-start").value = v.start;
        document.getElementById("ts-end").value = v.end;
        switchTab("explorer");
      } else if (v.tab === "compare") {
        STATE.subComp = v.sub;
        if (v.sub === "oblasti") {
          STATE.compOverrides.obMode = "scatter";
          STATE.compOverrides.obX = v.xCol;
          STATE.compOverrides.obY = v.yCol;
        } else if (v.sub === "struct") {
          STATE.compOverrides.structKey = v.structKey;
        }
        switchTab("compare");
      }
    };
  });
}

/* --------------------------------------------------------------------------
   TAB 4: WEIGHTED CROSSTABS (LAYER 02 · BUILT-IN SPSS WEIGHT BY + GUARDS)
   -------------------------------------------------------------------------- */
function populateCrosstabTableSelect() {
  const sel = document.getElementById("xt-table");
  const paths = Object.keys(LAYER02_RULES);
  sel.innerHTML = paths.map(p => {
    const r = LAYER02_RULES[p];
    const tag = r.mode === "weighted_freq" ? `[WEIGHT BY ${r.weightCol}]` : "[Non-frequency summary]";
    return `<option value="${esc(p)}">${esc(p.split("/")[1])} ${tag}</option>`;
  }).join("");
}

async function initCrosstabTable() {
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
    renderWarnings(document.getElementById("xt-warnings"), wKeys);
    document.getElementById("xt-output").innerHTML = buildSimpleTable(rows.slice(0, 80), cols);
    return;
  }

  rowWrap.classList.remove("hidden");
  colWrap.classList.remove("hidden");
  dispWrap.classList.remove("hidden");

  // Mandatory Slice filter
  const sliceSel = document.getElementById("xt-slice");
  if (rule.sliceCol) {
    sliceWrap.classList.remove("hidden");
    const vals = [...new Set(rows.map(r => r[rule.sliceCol]).filter(Boolean))];
    sliceSel.innerHTML = vals.map(v => `<option value="${esc(v)}" ${v === rule.defaultSlice ? "selected" : ""}>${esc(rule.sliceCol)} = ${esc(v)}</option>`).join("");
  } else {
    sliceWrap.classList.add("hidden");
    sliceSel.innerHTML = "";
  }

  // Year / Census filter
  const yearSel = document.getElementById("xt-year");
  if (rule.yearCol) {
    yearWrap.classList.remove("hidden");
    const yVals = [...new Set(rows.map(r => r[rule.yearCol]).filter(Boolean))];
    yearSel.innerHTML = yVals.map(v => `<option value="${esc(v)}" ${v === rule.defaultYear ? "selected" : ""}>${esc(rule.yearCol)} = ${esc(v)}</option>`).join("")
      + `<option value="__ALL__">${esc(t("allYearsPooled"))}</option>`;
  } else {
    yearWrap.classList.add("hidden");
    yearSel.innerHTML = "";
  }

  // Row / Col dims
  const rowSel = document.getElementById("xt-row");
  const colSel = document.getElementById("xt-col");
  rowSel.innerHTML = rule.dims.map(d => `<option value="${esc(d)}" ${d === rule.defaultRow ? "selected" : ""}>${esc(d)}</option>`).join("");
  colSel.innerHTML = rule.dims.map(d => `<option value="${esc(d)}" ${d === rule.defaultCol ? "selected" : ""}>${esc(d)}</option>`).join("");

  await renderCrosstabOutput();
}

async function renderCrosstabOutput() {
  const path = document.getElementById("xt-table").value;
  if (!path) return;
  const rule = LAYER02_RULES[path];
  if (rule.mode !== "weighted_freq") return initCrosstabTable();

  const { rows } = await loadCsv(path);
  const sliceVal = rule.sliceCol ? document.getElementById("xt-slice").value : null;
  const yearVal = rule.yearCol ? document.getElementById("xt-year").value : null;
  const rowDim = document.getElementById("xt-row").value;
  const colDim = document.getElementById("xt-col").value;
  const disp = document.getElementById("xt-disp").value;

  let filtered = rows;
  if (rule.sliceCol && sliceVal) filtered = filtered.filter(r => r[rule.sliceCol] === sliceVal);
  if (rule.yearCol && yearVal && yearVal !== "__ALL__") filtered = filtered.filter(r => r[rule.yearCol] === yearVal);

  // Build weighted matrix
  const rowKeysSet = new Set();
  const colKeysSet = new Set();
  const cells = {};
  for (const r of filtered) {
    const rk = r[rowDim] || "(empty)";
    const ck = r[colDim] || "(empty)";
    const w = toNum(r[rule.weightCol]) || 0;
    rowKeysSet.add(rk);
    colKeysSet.add(ck);
    const key = `${rk}|||${ck}`;
    cells[key] = (cells[key] || 0) + w;
  }

  // Preserve numeric/natural order when sensible
  const sortNatural = (a, b) => {
    const na = parseFloat(a), nb = parseFloat(b);
    if (!isNaN(na) && !isNaN(nb) && String(na) === a.replace("+", "") && String(nb) === b.replace("+", "")) return na - nb;
    return a.localeCompare(b);
  };
  let rowKeys = [...rowKeysSet].sort(sortNatural);
  let colKeys = [...colKeysSet].sort(sortNatural);

  // Compute row/col marginals & filter out all-zero rows/cols for Chi-Square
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

  // Chi-Square, df, p-value, Cramér's V, sparse cells (<5 expected)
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
  const df = Math.max(0, (rowKeys.length - 1) * (colKeys.length - 1));
  const pVal = df > 0 ? chiSqPValue(chiSq, df) : NaN;
  const minDim = Math.min(rowKeys.length - 1, colKeys.length - 1);
  const cramerV = (grandTotal > 0 && minDim > 0) ? Math.sqrt(chiSq / (grandTotal * minDim)) : NaN;
  const sparsePct = totalCells > 0 ? (sparseCount / totalCells) * 100 : 0;

  // Warnings
  const wList = [];
  if (rule.sliceNote) wList.push({ level: "info", text: rule.sliceNote[STATE.lang] || rule.sliceNote.en });
  if (rule.yearCol && yearVal === "__ALL__") wList.push({ level: "warn", text: t("xtPooledWarn") });
  if (df > 0 && sparsePct > 20) wList.push({ level: "warn", text: `${t("xtSparseWarn")} (${sparseCount}/${totalCells} = ${sparsePct.toFixed(1)}%)` });
  for (const k of getTableWarnings(path)) wList.push(k);
  renderWarnings(document.getElementById("xt-warnings"), wList);

  // Stats strip
  const statsEl = document.getElementById("xt-stats");
  statsEl.classList.remove("hidden");
  const pFmt = Number.isFinite(pVal) ? (pVal < 0.0001 ? "< 0.0001" : pVal.toFixed(4)) : "—";
  statsEl.innerHTML = `
    <div class="stat-box"><div class="s-val">${esc(fmtNum(grandTotal, 0))}</div><div class="s-lbl">${esc(t("xtTotalN"))}</div></div>
    <div class="stat-box"><div class="s-val">${df > 0 ? esc(fmtNum(chiSq, 2)) : "—"}</div><div class="s-lbl">${esc(t("xtChiSq"))}</div></div>
    <div class="stat-box"><div class="s-val">${df > 0 ? esc(df) : "—"}</div><div class="s-lbl">${esc(t("xtDf"))}</div></div>
    <div class="stat-box"><div class="s-val">${esc(pFmt)}</div><div class="s-lbl">${esc(t("xtPval"))}</div></div>
    <div class="stat-box"><div class="s-val">${Number.isFinite(cramerV) ? esc(cramerV.toFixed(4)) : "—"}</div><div class="s-lbl">${esc(t("xtCramerV"))}</div></div>
  `;

  // Render HTML crosstab
  let html = `<table class="data-table"><thead><tr><th>${esc(rowDim)} \\ ${esc(colDim)}</th>`;
  for (const ck of colKeys) html += `<th class="num">${esc(ck)}</th>`;
  html += `<th class="num">${esc(t("xtTotal"))}</th></tr></thead><tbody>`;

  for (const rk of rowKeys) {
    html += `<tr><td><strong>${esc(rk)}</strong></td>`;
    for (const ck of colKeys) {
      const v = cells[`${rk}|||${ck}`] || 0;
      const rPct = rowSums[rk] > 0 ? (v / rowSums[rk] * 100).toFixed(1) : "0.0";
      const cPct = colSums[ck] > 0 ? (v / colSums[ck] * 100).toFixed(1) : "0.0";
      let cellTxt = fmtNum(v, 0);
      if (disp === "row_pct") cellTxt = `${rPct}%`;
      else if (disp === "col_pct") cellTxt = `${cPct}%`;
      else if (disp === "both") cellTxt = `${fmtNum(v, 0)} (${rPct}%)`;
      html += `<td class="num">${esc(cellTxt)}</td>`;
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

  // Equivalent IBM SPSS syntax
  const filters = [];
  if (rule.sliceCol && sliceVal) filters.push(`${rule.sliceCol} = '${sliceVal}'`);
  if (rule.yearCol && yearVal && yearVal !== "__ALL__") {
    const isNumYr = /^\d+$/.test(yearVal);
    filters.push(`${rule.yearCol} = ${isNumYr ? yearVal : `'${yearVal}'`}`);
  }
  const filterBlock = filters.length ? `TEMPORARY.\nSELECT IF (${filters.join(" AND ")}).\n` : "";
  const spssCode =
`* Equivalent IBM SPSS Statistics Syntax (v7.2.0).\n` +
`GET FILE='datasets/exports/spss/${rule.spssFile}'.\n` +
`WEIGHT BY ${rule.spssWeightCol}.\n` +
filterBlock +
`CROSSTABS\n` +
`  /TABLES=${rowDim} BY ${colDim}\n` +
`  /FORMAT=AVALUE TABLES\n` +
`  /STATISTICS=CHISQ PHI\n` +
`  /CELLS=COUNT ROW COLUMN EXPECTED.\n` +
`WEIGHT OFF.`;
  document.getElementById("xt-spss-code").textContent = spssCode;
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
        <td><span class="tag tag-repo">L${esc(layerTag)}</span></td>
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

  // Warnings (including Layer 02 WEIGHT BY hint!)
  const wList = [];
  const l2 = LAYER02_RULES[STATE.previewPath];
  if (l2) {
    if (l2.mode === "weighted_freq") {
      wList.push({
        level: "warn",
        text: `SPSS / Layer 02: WEIGHT BY ${l2.spssWeightCol}.${l2.sliceNote ? " " + (l2.sliceNote[STATE.lang] || l2.sliceNote.en) : ""}`
      });
    } else {
      wList.push({ level: "info", text: l2.reason[STATE.lang] || l2.reason.en });
    }
  }
  for (const k of getTableWarnings(STATE.previewPath)) wList.push(k);
  renderWarnings(document.getElementById("cat-preview-warnings"), wList);

  // Filter & sort rows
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

  // Schema list
  document.getElementById("cat-schema-list").innerHTML = res.schema.fields
    .map(f => `<div class="schema-item"><span>${esc(f.name)}</span><span class="schema-type">${esc(f.type)}</span></div>`)
    .join("");
}

/* --------------------------------------------------------------------------
   TAB 6: METHODOLOGY & QUIRKS LISTS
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
   URL Query State & Initialization
   -------------------------------------------------------------------------- */
function applyUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const lang = params.get("lang");
  if (lang && UI_STRINGS[lang]) STATE.lang = lang;
  else {
    const saved = localStorage.getItem("bg_hist_lang");
    if (saved && UI_STRINGS[saved]) STATE.lang = saved;
  }
  const v1 = params.get("v1");
  const v2 = params.get("v2");
  const s = params.get("start");
  const e = params.get("end");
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

  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.onclick = () => switchTab(btn.dataset.tab);
  });

  document.querySelectorAll(".subtab").forEach(btn => {
    btn.onclick = () => {
      STATE.subComp = btn.dataset.sub;
      renderCompareTab();
    };
  });

  // Time Series controls
  document.getElementById("ts-domain").onchange = () => { populateVarSelects(true); renderTimeSeries(); };
  ["ts-var1","ts-var2","ts-start","ts-end","ov-territories","ov-wars","ov-calendar","ov-currency"].forEach(id => {
    document.getElementById(id).onchange = () => renderTimeSeries();
  });

  document.getElementById("btn-ts-csv").onclick = () => {
    const v1 = document.getElementById("ts-var1").value;
    const v2 = document.getElementById("ts-var2").value;
    const yStart = Number(document.getElementById("ts-start").value) || 1881;
    const yEnd = Number(document.getElementById("ts-end").value) || 1942;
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

  // Crosstabs controls
  document.getElementById("xt-table").onchange = () => initCrosstabTable();
  ["xt-slice","xt-year","xt-row","xt-col","xt-disp"].forEach(id => {
    document.getElementById(id).onchange = () => renderCrosstabOutput();
  });
  document.getElementById("btn-copy-spss").onclick = e => copyText(document.getElementById("xt-spss-code").textContent, e.target);

  // Catalog controls
  document.getElementById("cat-layer").onchange = () => renderCatalogTable();
  document.getElementById("cat-search").oninput = () => renderCatalogTable();
  document.getElementById("cat-preview-close").onclick = () => { STATE.previewPath = null; renderCatalogPreview(); };
  document.getElementById("cat-row-search").oninput = e => { STATE.previewQuery = e.target.value; STATE.previewPage = 0; renderCatalogPreview(); };
  document.getElementById("cat-prev").onclick = () => { STATE.previewPage = Math.max(0, STATE.previewPage - 1); renderCatalogPreview(); };
  document.getElementById("cat-next").onclick = () => { STATE.previewPage += 1; renderCatalogPreview(); };

  // Citations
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

    populateDomainSelect();
    populateVarSelects(false);
    populateCrosstabTableSelect();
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
