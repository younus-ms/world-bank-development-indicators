/* =========================================================================
   Open Data — single-file offline app.  Part 1: data, language, helpers.
   ========================================================================= */
(function () {
"use strict";

var D    = JSON.parse(document.getElementById("opendata-data").textContent);
var EX   = window.__EXPLAIN__ || {ar:{}, en:{}};
var META = D.meta;
var SER  = D.series;
var CI = {}, II = {};
META.countries.forEach(function (c) { CI[c.code] = c; });
META.indicators.forEach(function (i) { II[i.code] = i; });
var ALLC = META.countries.map(function (c) { return c.code; });
var YEARS = [];
for (var yy = META.year_min; yy <= META.year_max; yy++) YEARS.push(yy);
var COLORS = ["#0d6b62", "#1f4e79", "#a9551a", "#6b4c9a", "#2b7a3d", "#8c2f39"];

var LSKEY = "opendata.defaultLang";
var qp = new URLSearchParams(location.search);
var state = {
  lang: qp.get("lang") || localStorage.getItem(LSKEY) || "ar",
  tab: qp.get("tab") || "dashboard",
  anchor: parseInt(qp.get("a") || "0", 10) || null,
  seriesInd: qp.get("ind") || "SP.POP.TOTL",
  compareInd: qp.get("cind") || "EG.USE.ELEC.KH.PC",
  seriesC: ["EGY", "SAU", "MAR", "JOR", "TUR", "ZAF"],
  anaV: {},
  sim: {
    country: qp.get("sc") || "EGY",
    horizon: parseInt(qp.get("hz") || "2050", 10),
    metric: qp.get("m") || "pop",
    pop: null, elec: 0, co2: 0
  }
};
if (state.lang !== "ar" && state.lang !== "en") state.lang = "ar";

/* ---------- language + formatting helpers ---------- */
/* ---------- small utilities: storage, width, sticky offset, hash, toast ---------- */
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
function reduced() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
/* chart coordinate width: keeps SVG text at its true size instead of shrinking it on phones */
function chartW() {
  var vw = document.documentElement.clientWidth || 960;
  var pad = vw <= 720 ? 76 : 96;
  return Math.max(300, Math.min(960, Math.round(vw - pad)));
}
function stickH() {
  var st = el("topstack");
  return st ? Math.round(st.getBoundingClientRect().height) : 64;
}
function measureStick() {
  document.documentElement.style.setProperty("--stick", stickH() + "px");
}
/* Keeps numbers, ranges and negative signs reading in the right order inside Arabic prose.
   Wraps numeric runs in LRI/PDI isolates so "1990-2024" is not shown as "2024-1990". */
var NUMRE = /[+\-\u2212]?\d[\d.,]*(?:[\s]*[\u2013\u2014-][\s]*\d[\d.,]*)*(?:\s?%)?/g;
function fixBidi(root) {
  if (!root || !root.ownerDocument) return;
  var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: function (n) {
      var v = n.nodeValue;
      if (!v || v.indexOf("\u2066") >= 0 || !/\d/.test(v)) return NodeFilter.FILTER_REJECT;
      var p = n.parentNode;
      if (!p || !p.nodeName) return NodeFilter.FILTER_REJECT;
      if (/^(SCRIPT|STYLE|CODE|PRE|TEXTAREA|svg|text|tspan)$/.test(p.nodeName)) return NodeFilter.FILTER_REJECT;
      if (p.closest && p.closest("code,pre,.formula,svg")) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  var nodes = [], n;
  while ((n = walker.nextNode())) nodes.push(n);
  nodes.forEach(function (node) {
    var s = node.nodeValue;
    node.nodeValue = s.replace(NUMRE, function (m, off, whole) {
      var before = whole.slice(Math.max(0, off - 4), off).replace(/\s+$/, "");
      var after = whole.slice(off + m.length, off + m.length + 4).replace(/^\s+/, "");
      var pb = before.slice(-1), pa = after.slice(0, 1);
      /* leave numbers that are part of a Latin run ("CC BY 4.0", URLs, ISO timestamps) alone */
      if (/[A-Za-z0-9]/.test(pb) || /[A-Za-z0-9]/.test(pa)) return m;
      if (pb === ":" || pa === ":" || pb === "/" || pa === "/") return m;
      return "\u2066" + m + "\u2069";
    });
  });
}
function anaUrl(n) { return location.href.split("#")[0] + "#a" + n; }
var toastTimer = null;
function toast(msg) {
  var t2 = el("toast");
  if (!t2) return;
  t2.textContent = msg;
  t2.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t2.classList.remove("on"); }, 2200);
}
function copyText(s, okMsg) {
  function fallback() {
    var ta = document.createElement("textarea");
    ta.value = s; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.top = "-1000px";
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    toast(ok ? okMsg : t("تعذّر النسخ؛ الرابط في شريط العنوان", "Could not copy; the link is in the address bar"));
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(s).then(function () { toast(okMsg); }, fallback);
  } else fallback();
}
function setHash(h) {
  try { history.replaceState(null, "", h); } catch (e) { location.hash = h; }
}

function t(ar, en) { return state.lang === "ar" ? ar : en; }
function isAr() { return state.lang === "ar"; }
function cName(c) { return c ? t(c.ar, c.en) : c; }
function iName(code) { var i = II[code]; return i ? t(i.ar, i.en) : code; }
function iUnit(code) { var i = II[code]; return i ? t(i.unit_ar, i.unit_en) : ""; }
function iDec(code) { var i = II[code]; return i ? i.dec : 2; }

function fmt(v, dec) {
  if (v === null || v === undefined || isNaN(v)) return "—";
  return Number(v).toLocaleString("en-US", {minimumFractionDigits: dec, maximumFractionDigits: dec});
}
function fmtAuto(v) {
  if (v === null || v === undefined || isNaN(v)) return "—";
  var a = Math.abs(v);
  if (a >= 1e9) return fmt(v / 1e9, 2) + "B";
  if (a >= 1e6) return fmt(v / 1e6, 2) + "M";
  if (a >= 1e4) return fmt(v / 1e3, 1) + "k";
  if (a >= 100) return fmt(v, 0);
  if (a >= 1) return fmt(v, 2);
  return fmt(v, 3);
}
function pct(v, dec) { return fmt(v, dec === undefined ? 2 : dec) + "%"; }

/* ---------- series access ---------- */
function val(code, country, year) {
  var s = SER[code] && SER[code][country];
  if (!s) return null;
  var v = s[year];
  return (v === null || v === undefined) ? null : v;
}
function coverage(code, country) {
  var s = SER[code] && SER[code][country];
  if (!s) return {first: null, last: null, n: 0, gaps: [], total: 0};
  var yrs = Object.keys(s).map(Number).sort(function (a, b) { return a - b; });
  var have = yrs.filter(function (y) { return s[y] !== null && s[y] !== undefined; });
  if (!have.length) return {first: null, last: null, n: 0, gaps: [], total: 0};
  var gaps = [];
  for (var y = have[0]; y <= have[have.length - 1]; y++) {
    if (s[y] === null || s[y] === undefined) gaps.push(y);
  }
  return {first: have[0], last: have[have.length - 1], n: have.length, gaps: gaps, total: yrs.length};
}
function latest(code, country) {
  var cv = coverage(code, country);
  return cv.last ? {year: cv.last, value: val(code, country, cv.last)} : null;
}
function points(code, country, y0, y1) {
  var out = [];
  for (var y = (y0 || META.year_min); y <= (y1 || META.year_max); y++) {
    var v = val(code, country, y);
    if (v !== null) out.push([y, v]);
  }
  return out;
}

/* ---------- provenance line + plain explanation blocks ---------- */
function nd(s) { return '<span class="nd">' + s + "</span>"; }
function provLine(code, country) {
  var cv = coverage(code, country);
  var bits = [];
  bits.push(t("المؤشر", "Indicator") + ": <code>" + code + "</code>");
  bits.push(t("الناشر", "Publisher") + ": " + t(META.publisher_ar, META.publisher_en));
  if (country) {
    bits.push(t("الدولة", "Country") + ": " + cName(CI[country]));
    if (cv.first) {
      bits.push(t("السنوات المتاحة", "Years available") + ": " + cv.first + "–" + cv.last);
      bits.push(t("سنوات ناقصة", "Missing years") + ": " + cv.gaps.length);
    } else {
      bits.push(t("لا توجد بيانات", "No data for this country"));
    }
  }
  bits.push(t("لقطة البيانات", "Data snapshot") + ": " + nd(META.retrieved_utc.slice(0, 10)));
  return bits.join(" · ");
}

function explain(key, prov) {
  var pack = EX[state.lang] || EX.en || {};
  var e = pack[key];
  if (!e) return "";
  var h = '<details class="explain"><summary>' +
          (isAr() ? "شرح مبسط" : "Plain explanation") + "</summary><div class=\"ex-body\">";
  h += "<p><span class=\"ex-l\">" + t("ما الذي يقيسه", "What it measures") + "</span>" + e.what + "</p>";
  h += "<p><span class=\"ex-l\">" + t("مثال من الحياة", "An everyday analogy") + "</span>" + e.analogy + "</p>";
  h += "<p><span class=\"ex-l\">" + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" + e.where + "</p>";
  if (prov) h += "<p class=\"ex-prov\">" + provLine(prov.code, prov.country) + "</p>";
  h += "<p><span class=\"ex-l\">" + t("لماذا يهم", "Why it matters") + "</span>" + e.why + "</p>";
  h += "</div></details>";
  return h;
}

/* ---------- tiny dom helpers ---------- */
function $(sel) { return document.querySelector(sel); }
function el(id) { return document.getElementById(id); }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"})[c]; }); }
function opts(list, sel, labelFn) {
  return list.map(function (k) {
    return '<option value="' + k + '"' + (k === sel ? " selected" : "") + ">" + esc(labelFn(k)) + "</option>";
  }).join("");
}

/* ---------- chart builders (inline SVG, no libraries) ---------- */
function niceStep(span, target) {
  var raw = span / target, mag = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / mag;
  var step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * mag;
}
function yTicks(min, max, count) {
  if (max === min) { max = min + 1; }
  var step = niceStep(max - min, count || 5);
  var lo = Math.floor(min / step) * step, hi = Math.ceil(max / step) * step;
  var out = [];
  for (var v = lo; v <= hi + step / 2; v += step) out.push(+v.toFixed(10));
  return {ticks: out, lo: lo, hi: hi};
}
function svgLine(cfg) {
  var W = chartW();
  var H = Math.round(Math.max(240, W * 0.4166));
  var small = W < 480;
  var L = small ? 46 : 78, R = small ? 12 : 22, T = 16, B = 40;
  var FS = small ? 11 : 12;
  var xs = cfg.xDomain, ys = yTicks(cfg.yMin !== undefined ? cfg.yMin : 0, cfg.yMax, small ? 4 : 5);
  var tickLabels = ys.ticks.map(function (tk) { return cfg.yFmt ? cfg.yFmt(tk) : fmtTick(tk); });
  var maxLen = Math.max.apply(null, tickLabels.map(function (s2) { return String(s2).length; }));
  L = Math.max(30, Math.min(110, Math.round(maxLen * 6.7 + 14)));
  var sx = function (x) { return L + (x - xs[0]) / (xs[1] - xs[0]) * (W - L - R); };
  var sy = function (y) { return H - B - (y - ys.lo) / (ys.hi - ys.lo) * (H - T - B); };
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc(cfg.aria || "") + '">';
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff"/>';
  ys.ticks.forEach(function (tk, ti) {
    var y = sy(tk);
    s += '<line x1="' + L + '" y1="' + y.toFixed(1) + '" x2="' + (W - R) + '" y2="' + y.toFixed(1) + '" stroke="#e8edf0" stroke-width="1"/>';
    s += '<text x="' + (L - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="' + FS + '" fill="#7b8996">' + esc(tickLabels[ti]) + "</text>";
  });
  var nX = small ? 4 : 8;
  var xStep = Math.max(1, Math.ceil((xs[1] - xs[0]) / nX));
  for (var x = xs[0]; x <= xs[1]; x++) {
    if ((x - xs[0]) % xStep !== 0 && x !== xs[1]) continue;
    s += '<text x="' + sx(x).toFixed(1) + '" y="' + (H - B + 18) + '" text-anchor="middle" font-size="' + FS + '" fill="#7b8996">' + x + "</text>";
  }
  s += '<line x1="' + L + '" y1="' + (H - B) + '" x2="' + (W - R) + '" y2="' + (H - B) + '" stroke="#c9d3da" stroke-width="1"/>';
  if (cfg.splitX !== undefined && cfg.splitX !== null) {
    var xp = sx(cfg.splitX);
    s += '<line x1="' + xp.toFixed(1) + '" y1="' + T + '" x2="' + xp.toFixed(1) + '" y2="' + (H - B) + '" stroke="#a9551a" stroke-width="1" stroke-dasharray="3 4" opacity="0.75"/>';
    if (!small) s += '<text x="' + (xp + 5) + '" y="' + (T + 12) + '" font-size="' + FS + '" fill="#a9551a">' + esc(cfg.splitLabel || "") + "</text>";
  }
  (cfg.series || []).forEach(function (se) {
    if (!se.pts.length) return;
    var d = se.pts.map(function (p, i) {
      return (i ? "L" : "M") + sx(p[0]).toFixed(1) + " " + sy(p[1]).toFixed(1);
    }).join(" ");
    s += '<path d="' + d + '" fill="none" stroke="' + se.color + '" stroke-width="' + (se.dash ? 2.4 : 2.2) + '"' +
         (se.dash ? ' stroke-dasharray="7 5"' : "") + ' stroke-linejoin="round" stroke-linecap="round"/>';
    var last = se.pts[se.pts.length - 1];
    s += '<circle cx="' + sx(last[0]).toFixed(1) + '" cy="' + sy(last[1]).toFixed(1) + '" r="3" fill="' + se.color + '"/>';
    if (cfg.endLabels && W >= 560) {
      s += '<text x="' + (sx(last[0]) - 6).toFixed(1) + '" y="' + (sy(last[1]) - 8).toFixed(1) + '" text-anchor="end" font-size="' + FS + '" fill="' + se.color + '">' + esc(fmtAuto(last[1])) + "</text>";
    }
  });
  if (cfg.yLabel && W >= 520) {
    s += '<text x="14" y="' + (H / 2) + '" font-size="' + FS + '" fill="#7b8996" transform="rotate(-90 14 ' + (H / 2) + ')" text-anchor="middle">' + esc(cfg.yLabel) + "</text>";
  }
  s += "</svg>";
  return s;
}
function fmtTick(v) {
  var a = Math.abs(v);
  if (a >= 1e9) return (v / 1e9).toFixed(a % 1e9 === 0 ? 0 : 1) + "B";
  if (a >= 1e6) return (v / 1e6).toFixed(a % 1e6 === 0 ? 0 : 1) + "M";
  if (a >= 1e4) return (v / 1e3).toFixed(0) + "k";
  if (a >= 100) return v.toFixed(0);
  if (a >= 10) return v.toFixed(a % 1 === 0 ? 0 : 1);
  return String(+v.toFixed(3));
}
function svgBars(cfg) {
  var rtl = isAr();
  var items = cfg.items.slice().sort(function (a, b) { return b.value - a.value; });
  var W = chartW();
  var small = W < 480;
  var rowH = small ? 38 : 44, LAB = small ? 96 : 190, VAL = small ? 78 : 130, T = 12;
  var H = T + items.length * rowH + 16;
  var max = Math.max.apply(null, items.map(function (i) { return i.value || 0; })) || 1;
  var plotW = W - LAB - VAL;
  var LF = small ? 12 : 13, VF = small ? 11.5 : 12.5;
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc(cfg.aria || "") + '">';
  items.forEach(function (it, i) {
    var y = T + i * rowH, bw = plotW * ((it.value || 0) / max);
    if (rtl) {
      var barRight = W - LAB, barLeft = barRight - Math.max(bw, 1);
      s += '<text x="' + (W - 10) + '" y="' + (y + 25) + '" text-anchor="end" font-size="' + LF + '" fill="#12212b">' + esc(it.label) + "</text>";
      s += '<rect x="' + barLeft.toFixed(1) + '" y="' + (y + 9) + '" width="' + Math.max(bw, 1).toFixed(1) + '" height="22" rx="4" fill="' + (it.color || "#0d6b62") + '" opacity="0.9"/>';
      s += '<text x="' + (barLeft - 8).toFixed(1) + '" y="' + (y + 25) + '" text-anchor="end" font-size="' + VF + '" fill="#12212b">' + esc(it.text) + "</text>";
    } else {
      s += '<text x="' + (LAB - 10) + '" y="' + (y + 25) + '" text-anchor="end" font-size="' + LF + '" fill="#12212b">' + esc(it.label) + "</text>";
      s += '<rect x="' + LAB + '" y="' + (y + 9) + '" width="' + Math.max(bw, 1).toFixed(1) + '" height="22" rx="4" fill="' + (it.color || "#0d6b62") + '" opacity="0.9"/>';
      s += '<text x="' + (LAB + bw + 8).toFixed(1) + '" y="' + (y + 25) + '" font-size="' + VF + '" fill="#12212b">' + esc(it.text) + "</text>";
    }
  });
  s += "</svg>";
  return s;
}

/* =========================================================================
   Part 2: screens — overview, series, compare
   ========================================================================= */
function kpiCard(code, country) {
  var lt = latest(code, country);
  var v = lt ? lt.value : null, dec = iDec(code);
  return '<article class="card kpi">' +
    '<div class="n">' + esc(iName(code)) + "</div>" +
    '<div class="v"><bdi>' + fmt(v, dec) + '</bdi><span class="u">' + esc(iUnit(code)) + "</span></div>" +
    '<div class="prov">' + provLine(code, country) + "</div>" +
    explain("ind:" + code, {code: code, country: country}) +
    "</article>";
}

function viewDashboard() {
  var h = "";
  h += "<h2>" + t("نظرة عامة على مصر", "Egypt at a glance") + "</h2>";
  h += '<p class="lede">' + t(
    "كل رقم في هذه الصفحة مأخوذ من البنك الدولي، ومكتوب تحت كل بطاقة اسم المؤشر وسنته ومصدره. البيانات محفوظة داخل الملف، فالبرنامج يعمل بدون إنترنت.",
    "Every figure on this page comes from the World Bank, and each card names its indicator, year and source. The data is stored inside this file, so the app works with no internet."
  ) + "</p>";
  h += explain("screen:dashboard");
  h += '<div class="grid g4">';
  META.indicators.forEach(function (i) { h += kpiCard(i.code, "EGY"); });
  h += "</div>";

  var popPts = points("SP.POP.TOTL", "EGY");
  var popMax = Math.max.apply(null, popPts.map(function (p) { return p[1]; })) * 1.06;
  h += '<div class="card"><h3>' + t("سكان مصر 1990–2024 (بيانات مقاسة)", "Egypt population 1990–2024 (measured data)") + "</h3>";
  h += '<div class="legend"><span><i style="background:#0d6b62"></i>' + esc(cName(CI.EGY)) + " · " + esc(iName("SP.POP.TOTL")) + "</span></div>";
  h += svgLine({series: [{pts: popPts, color: "#0d6b62"}], xDomain: [META.year_min, META.year_max], yMax: popMax,
                yFmt: fmtAuto, yLabel: t("عدد السكان", "Population"), endLabels: true, aria: iName("SP.POP.TOTL")});
  h += '<div class="cap">' + t("المصدر: البنك الدولي، مؤشر", "Source: World Bank, indicator") + " <code>SP.POP.TOTL</code> · " +
       popPts[0][0] + "–" + popPts[popPts.length - 1][0] + " · " + t("لقطة بيانات", "snapshot") + " " + nd(META.retrieved_utc.slice(0, 10)) + "</div>";
  h += explain("chart:dash-pop", {code: "SP.POP.TOTL", country: "EGY"});
  h += "</div>";

  h += '<div class="card"><h3>' + t("تغطية البيانات لمصر", "Data coverage for Egypt") + "</h3>";
  h += '<div class="scroll"><table><thead><tr><th>' + t("المؤشر", "Indicator") + "</th><th>" + t("الكود", "Code") +
       "</th><th>" + t("أول سنة", "First year") + "</th><th>" + t("آخر سنة", "Last year") + "</th><th>" +
       t("سنوات ناقصة", "Missing years") + "</th><th>" + t("آخر قيمة", "Latest value") + "</th></tr></thead><tbody>";
  META.indicators.forEach(function (i) {
    var cv = coverage(i.code, "EGY"), lt = latest(i.code, "EGY");
    h += "<tr><td>" + esc(iName(i.code)) + "</td><td class=\"num\"><code>" + i.code + "</code></td><td class=\"num\">" +
         (cv.first || "—") + "</td><td class=\"num\">" + (cv.last || "—") + "</td><td class=\"num\">" + cv.gaps.length +
         (cv.gaps.length ? " (" + cv.gaps.slice(0, 6).join(", ") + (cv.gaps.length > 6 ? "…" : "") + ")" : "") +
         "</td><td class=\"num\">" + (lt ? fmt(lt.value, iDec(i.code)) + " " + esc(iUnit(i.code)) + " (" + lt.year + ")" : "—") + "</td></tr>";
  });
  h += "</tbody></table></div>";
  h += '<div class="cap">' + t("السنوات الناقصة تظهر كما هي ولا تُستكمل بأي تقدير من البرنامج.", "Missing years are shown as they are and are never filled in by this app.") + "</div>";
  h += explain("table:coverage");
  h += "</div>";
  return h;
}

function viewSeries() {
  var code = state.seriesInd, sel = state.seriesC;
  var h = "<h2>" + t("السلاسل الزمنية", "Time series") + "</h2>";
  h += '<p class="lede">' + t(
    "اختر مؤشراً ودولاً، وسترى السلاسل كما نشرها البنك الدولي سنة بسنة. الجدول تحت الرسم يعرض كل سنة، والسنوات التي لا يوجد فيها رقم مكتوب عليها «—».",
    "Pick an indicator and countries to see the series exactly as the World Bank published them, year by year. The table below the chart lists every year; years with no figure are marked “—”."
  ) + "</p>";
  h += explain("screen:series");

  h += '<div class="card"><div class="controls">';
  h += '<div class="fld"><label>' + t("المؤشر", "Indicator") + "</label><select id=\"selInd\">" +
       opts(META.indicators.map(function (i) { return i.code; }), code, iName) + "</select></div>";
  h += '<div class="fld" style="flex:1 1 420px"><label>' + t("الدول", "Countries") + "</label><div class=\"chips\" id=\"ctryChips\">" +
       META.countries.map(function (c) {
         return '<button type="button" class="chip" data-ctry="' + c.code + '" aria-pressed="' + (sel.indexOf(c.code) >= 0) + '">' + esc(cName(c)) + "</button>";
       }).join("") + "</div></div>";
  h += "</div>";
  h += '<div class="ctl-notes">' + explain("ctl:series-ind", {code: code, country: "EGY"}) + explain("ctl:series-countries") + "</div>";

  var series = [], yMax = 0;
  sel.forEach(function (cc, idx) {
    var pts = points(code, cc);
    pts.forEach(function (p) { if (p[1] > yMax) yMax = p[1]; });
    series.push({pts: pts, color: COLORS[idx % COLORS.length], label: cName(CI[cc])});
  });
  var unit = iUnit(code);
  h += '<div class="legend">' + series.map(function (s) {
    return '<span><i style="background:' + s.color + '"></i>' + esc(s.label) + "</span>";
  }).join("") + "</div>";
  h += svgLine({series: series, xDomain: [META.year_min, META.year_max], yMax: yMax, yFmt: fmtAuto,
                yLabel: unit, aria: iName(code)});
  h += '<div class="cap">' + t("المؤشر", "Indicator") + ": <code>" + code + "</code> · " + esc(iName(code)) + " · " +
       t("الوحدة", "unit") + ": " + esc(unit) + " · " + t("المصدر: البنك الدولي (API v2) · لقطة", "Source: World Bank (API v2) · snapshot") +
       " " + nd(META.retrieved_utc.slice(0, 10)) + "</div>";
  h += explain("chart:series", {code: code, country: sel[0]});
  h += "</div>";

  /* table */
  h += '<div class="card"><h3>' + t("كل السنوات", "Every year") + "</h3>";
  h += '<div style="margin-bottom:10px"><button type="button" class="dl ghost" id="csvSeries">' +
       t("تنزيل CSV", "Download CSV") + "</button> " + explain("ctl:export") + "</div>";
  h += '<div class="scroll"><table><thead><tr><th>' + t("السنة", "Year") + "</th>" +
       sel.map(function (cc) { return "<th>" + esc(cName(CI[cc])) + " (" + esc(unit) + ")</th>"; }).join("") + "</tr></thead><tbody>";
  for (var y = META.year_max; y >= META.year_min; y--) {
    h += "<tr><td class=\"num\">" + y + "</td>";
    sel.forEach(function (cc) {
      var v = val(code, cc, y);
      h += v === null ? '<td class="miss">—</td>' : '<td class="num">' + fmt(v, iDec(code)) + "</td>";
    });
    h += "</tr>";
  }
  h += "</tbody></table></div>";
  var missLines = sel.map(function (cc) {
    var cv = coverage(code, cc);
    return esc(cName(CI[cc])) + ": " + (cv.first ? cv.first + "–" + cv.last : t("لا توجد بيانات", "no data")) +
           (cv.gaps.length ? " · " + t("ناقص", "missing") + " " + cv.gaps.length : " · " + t("بلا فجوات", "no gaps"));
  }).join(" · ");
  h += '<div class="cap">' + missLines + "</div>";
  h += '<div class="note">' + t(
    "الخلية «—» تعني أن البنك الدولي لا ينشر رقماً لهذه السنة لهذه الدولة. البرنامج لا يستكملها ولا يقدّرها؛ الخط الفاصل في الرسم يقفز فوقها.",
    "A “—” cell means the World Bank publishes no figure for that country and year. This app does not fill or estimate it; the line on the chart simply skips it."
  ) + "</div>";
  h += explain("table:series", {code: code, country: sel[0]});
  h += "</div>";
  return h;
}

function viewCompare() {
  var code = state.compareInd;
  var h = "<h2>" + t("المقارنة بين الدول", "Country comparison") + "</h2>";
  h += '<p class="lede">' + t(
    "نفس المؤشر في ست دول، بآخر سنة ينشرها البنك الدولي لكل دولة. قد تختلف سنة كل دولة، وهي مكتوبة بجانب رقمها.",
    "The same indicator across six countries, using the latest year the World Bank publishes for each one. Years can differ between countries, and each country's year is shown next to its figure."
  ) + "</p>";
  h += explain("screen:compare");
  h += '<div class="card"><div class="controls"><div class="fld"><label>' + t("المؤشر", "Indicator") +
       "</label><select id=\"selCmp\">" + opts(META.indicators.map(function (i) { return i.code; }), code, iName) + "</select></div></div>";
  h += '<div class="ctl-notes">' + explain("ctl:compare-ind", {code: code, country: "EGY"}) + "</div>";
  var items = ALLC.map(function (cc, idx) {
    var lt = latest(code, cc);
    return {label: cName(CI[cc]), value: lt ? lt.value : 0, color: COLORS[idx % COLORS.length],
            text: lt ? fmt(lt.value, iDec(code)) + " (" + lt.year + ")" : t("لا توجد بيانات", "no data")};
  });
  h += svgBars({items: items, aria: iName(code)});
  h += '<div class="cap">' + t("المؤشر", "Indicator") + ": <code>" + code + "</code> · " + esc(iName(code)) + " · " +
       t("الوحدة", "Unit") + ": " + esc(iUnit(code)) + " · " + t("المصدر: البنك الدولي · لقطة", "Source: World Bank · snapshot") + " " +
       nd(META.retrieved_utc.slice(0, 10)) + "</div>";
  h += explain("chart:compare", {code: code, country: "EGY"});
  h += "</div>";

  h += '<div class="card"><h3>' + t("الأرقام بالتفصيل", "The numbers in detail") + "</h3>";
  h += '<div class="scroll"><table><thead><tr><th>' + t("الدولة", "Country") + "</th><th>" + t("آخر قيمة", "Latest value") +
       "</th><th>" + t("السنة", "Year") + "</th><th>" + t("السنوات المتاحة", "Years available") + "</th><th>" +
       t("سنوات ناقصة", "Missing years") + "</th></tr></thead><tbody>";
  ALLC.slice().sort(function (a, b) {
    var va = latest(code, a), vb = latest(code, b);
    return (vb ? vb.value : -1) - (va ? va.value : -1);
  }).forEach(function (cc) {
    var lt = latest(code, cc), cv = coverage(code, cc);
    h += "<tr><td>" + esc(cName(CI[cc])) + "</td><td class=\"num\">" + (lt ? fmt(lt.value, iDec(code)) + " " + esc(iUnit(code)) : "—") +
         "</td><td class=\"num\">" + (lt ? lt.year : "—") + "</td><td class=\"num\">" +
         (cv.first ? cv.first + "–" + cv.last : "—") + "</td><td class=\"num\">" + cv.gaps.length + "</td></tr>";
  });
  h += "</tbody></table></div>";
  h += explain("table:compare", {code: code, country: "EGY"});
  h += "</div>";
  return h;
}

/* =========================================================================
   Part 3: simulation screen — transparent arithmetic, labelled as projection
   ========================================================================= */
var POP = "SP.POP.TOTL", GROW = "SP.POP.GROW", ELEC = "EG.USE.ELEC.KH.PC",
    H2O = "ER.H2O.INTR.PC", CO2 = "EN.GHG.CO2.PC.CE.AR5";

function simBase() {
  var c = state.sim.country;
  var popY = coverage(POP, c).last, elecY = coverage(ELEC, c).last,
      h2oY = coverage(H2O, c).last, co2Y = coverage(CO2, c).last;
  return {
    country: c,
    pop: {year: popY, value: popY ? val(POP, c, popY) : null},
    grow: latest(GROW, c) || {year: "—", value: 0},
    elec: {year: elecY, value: elecY ? val(ELEC, c, elecY) : null},
    h2o: {year: h2oY, value: h2oY ? val(H2O, c, h2oY) : null},
    co2: {year: co2Y, value: co2Y ? val(CO2, c, co2Y) : null}
  };
}
function defaultGrowth() { var g = latest(GROW, state.sim.country); return g ? +g.value.toFixed(2) : 0; }
function simGrowth() {
  return {pop: state.sim.pop === null ? defaultGrowth() : state.sim.pop, elec: state.sim.elec, co2: state.sim.co2};
}
function project(cfg) {
  var b = simBase(), g = simGrowth();
  if (b.pop.value === null) return null;
  var out = {base: b, growth: g, rows: [], horizon: state.sim.horizon};
  var pop0 = b.pop.value, y0 = b.pop.year;
  function popAt(y) { return pop0 * Math.pow(1 + g.pop / 100, y - y0); }
  var waterTotal = (b.h2o.value !== null && b.h2o.year) ? b.h2o.value * val(POP, b.country, b.h2o.year) : null;
  for (var y = y0; y <= state.sim.horizon; y++) {
    var pop = popAt(y);
    var elecPC = b.elec.value === null ? null : b.elec.value * Math.pow(1 + g.elec / 100, y - b.elec.year);
    var co2PC = b.co2.value === null ? null : b.co2.value * Math.pow(1 + g.co2 / 100, y - b.co2.year);
    out.rows.push({
      year: y, pop: pop,
      elecPC: elecPC, elecTotal: elecPC === null ? null : elecPC * pop / 1e9,
      h2oPC: waterTotal === null ? null : waterTotal / pop,
      co2PC: co2PC, co2Total: co2PC === null ? null : co2PC * pop / 1e6
    });
  }
  out.waterTotal = waterTotal;
  return out;
}
function simMetricDefs() {
  return [
    {key: "pop",      label: t("عدد السكان", "Population"),                     unit: t("نسمة", "people"),     dec: 0},
    {key: "elecTotal",label: t("إجمالي استهلاك الكهرباء", "Total electricity use"), unit: t("تيراواط ساعة", "TWh"), dec: 1},
    {key: "h2oPC",    label: t("المياه العذبة للفرد", "Freshwater per person"),   unit: t("م3/فرد", "m³/person"), dec: 1},
    {key: "co2Total", label: t("إجمالي انبعاثات CO2", "Total CO2 emissions"),      unit: t("مليون طن", "Mt CO2e"), dec: 2}
  ];
}
function viewSimulate() {
  var b = simBase(), g = simGrowth();
  var h = "<h2>" + t("المحاكاة إلى الأمام", "Simulate forward") + "</h2>";
  h += '<p class="lede">' + t(
    "خذ آخر رقم مقاس من البنك الدولي، وطبّق عليه معدل نمو تختاره أنت، لترى أين يصل بعدد من السنين. كل ما ينتجه هذا القسم تقدير من هذا البرنامج وليس توقعاً رسمياً من البنك الدولي، والافتراضات مكتوبة بجانب كل رقم.",
    "Start from the latest measured World Bank figure, apply a growth rate you choose, and see where it lands after a number of years. Everything this section produces is this app's own arithmetic, not an official World Bank forecast, and every assumption is written next to the number."
  ) + "</p>";
  h += explain("screen:simulate");

  h += '<div class="card"><h3>' + t("الافتراضات", "Assumptions") + "</h3><div class=\"controls\">";
  h += '<div class="fld"><label>' + t("الدولة", "Country") + "</label><select id=\"simCountry\">" +
       opts(ALLC, state.sim.country, function (c) { return cName(CI[c]); }) + "</select></div>";
  h += '<div class="fld"><label>' + t("إلى سنة", "Project to") + "</label><select id=\"simHorizon\">" +
       opts([2030, 2035, 2040, 2050, 2060], state.sim.horizon, String) + "</select></div>";
  h += '<div class="fld"><label>' + t("نمو السكان (%/سنة)", "Population growth (%/yr)") + "</label>" +
       '<input type="number" id="simPop" step="0.01" min="-5" max="10" value="' + g.pop + '"></div>';
  h += '<div class="fld"><label>' + t("نمو الكهرباء للفرد (%/سنة)", "Electricity per person growth (%/yr)") + "</label>" +
       '<input type="number" id="simElec" step="0.1" min="-10" max="15" value="' + g.elec + '"></div>';
  h += '<div class="fld"><label>' + t("نمو الانبعاثات للفرد (%/سنة)", "CO2 per person growth (%/yr)") + "</label>" +
       '<input type="number" id="simCo2" step="0.1" min="-10" max="15" value="' + g.co2 + '"></div>';
  h += '<div class="fld"><button type="button" class="dl ghost" id="simReset">' + t("رجوع للأرقام المقاسة", "Reset to measured") + "</button></div>";
  h += "</div>";
  h += '<div class="ctl-notes">' + explain("ctl:sim-country", {code: POP, country: state.sim.country}) +
       explain("ctl:sim-horizon") + explain("ctl:sim-pop", {code: GROW, country: state.sim.country}) +
       explain("ctl:sim-elec", {code: ELEC, country: state.sim.country}) +
       explain("ctl:sim-co2", {code: CO2, country: state.sim.country}) + "</div>";
  h += '<ul class="assump" id="simAssump"></ul>';
  h += "</div>";

  h += '<div id="simOut"></div>';
  return h;
}

function updateSim() {
  var out = project();
  var box = el("simOut");
  if (!box) return;
  if (!out) {
    box.innerHTML = '<div class="card"><div class="note">' +
      t("لا توجد بيانات سكان لهذه الدولة، فلا يمكن بناء تقدير.", "No population data for this country, so no projection can be built.") + "</div></div>";
    return;
  }
  var b = out.base, g = out.growth, last = out.rows[out.rows.length - 1];
  var h = "";

  /* assumption list with provenance */
  var rows = [];
  rows.push([t("سنة الأساس للسكان", "Population base year"), b.pop.year + " · " + fmt(b.pop.value, 0) + " " + t("نسمة", "people"),
             "<code>" + POP + "</code> " + t("مقاس", "measured")]);
  rows.push([t("نمو السكان المستخدم", "Population growth used"), fmt(g.pop, 2) + "% " + t("سنوياً", "per year"),
             (state.sim.pop === null ? t("الافتراضي = ", "default = ") + "<code>" + GROW + "</code> " + b.grow.year + " " + t("مقاس", "measured") : t("أدخلته أنت", "entered by you"))]);
  rows.push([t("سنة أساس الكهرباء", "Electricity base year"), b.elec.year + " · " + fmt(b.elec.value, 0) + " kWh/" + t("فرد", "person"),
             "<code>" + ELEC + "</code> " + t("مقاس", "measured")]);
  rows.push([t("نمو الكهرباء للفرد", "Electricity per person growth"), fmt(g.elec, 1) + "% " + t("سنوياً", "per year"),
             (state.sim.elec === 0 ? t("افتراض صفر: الاستهلاك للفرد يبقى ثابتاً", "assumed 0%: per-person use stays flat") : t("أدخلته أنت", "entered by you"))]);
  rows.push([t("سنة أساس المياه", "Freshwater base year"), (b.h2o.year || "—") + " · " + fmt(b.h2o.value, 1) + " m³/" + t("فرد", "person"),
             "<code>" + H2O + "</code> " + t("مقاس", "measured")]);
  rows.push([t("نمو الانبعاثات للفرد", "CO2 per person growth"), fmt(g.co2, 1) + "% " + t("سنوياً", "per year"),
             (state.sim.co2 === 0 ? t("افتراض صفر: الانبعاثات للفرد تبقى ثابتة", "assumed 0%: per-person emissions stay flat") : t("أدخلته أنت", "entered by you"))]);
  var aBox = el("simAssump");
  if (aBox) aBox.innerHTML = rows.map(function (r) {
    return "<li><span class=\"k\">" + r[0] + "</span><span>" + r[1] + ' <span class="muted tiny">' + r[2] + "</span></span></li>";
  }).join("");

  /* headline projection cards */
  h += '<div class="grid g4">';
  var cards = [
    [t("عدد السكان", "Population") + " " + last.year, fmt(last.pop, 0), t("نسمة", "people"), POP],
    [t("إجمالي الكهرباء", "Total electricity") + " " + last.year, fmt(last.elecTotal, 1), t("تيراواط ساعة", "TWh"), ELEC],
    [t("المياه العذبة للفرد", "Freshwater per person") + " " + last.year, fmt(last.h2oPC, 1), t("م3", "m³"), H2O],
    [t("إجمالي الانبعاثات", "Total CO2") + " " + last.year, fmt(last.co2Total, 2), t("مليون طن", "Mt"), CO2]
  ];
  cards.forEach(function (c) {
    h += '<div class="card kpi"><div class="n">' + c[0] + ' <span class="badge proj">' + t("تقدير", "projection") + "</span></div>" +
         '<div class="v">' + c[1] + '<span class="u">' + c[2] + "</span></div>" +
         '<div class="prov">' + t("من هذا البرنامج، لا من البنك الدولي. الأساس: ", "Computed by this app, not by the World Bank. Built on: ") +
         "<code>" + c[3] + "</code> · " + t("الافتراضات في الأعلى", "assumptions above") + "</div></div>";
  });
  h += "</div>";

  h += '<div class="note proj">' + t(
    "كل الأرقام في هذا القسم تقديرات حسابية من هذا البرنامج: آخر رقم مقاس من البنك الدولي مضروباً في معدل نمو اخترته. ليست توقعات البنك الدولي، وليست بيانات مقاسة، ولا تعرف أي شيء عن الأزمات أو السياسات أو تغير المناخ.",
    "Every number in this section is arithmetic done by this app: the latest measured World Bank figure compounded at a growth rate you chose. These are not World Bank forecasts and not measured data, and they know nothing about crises, policy or climate."
  ) + "</div>";

  /* chart: measured history + projection */
  var m = state.sim.metric, defs = simMetricDefs();
  var def = defs.filter(function (d) { return d.key === m; })[0] || defs[0];
  h += '<div class="card"><h3>' + t("المقاس والتقدير على رسم واحد", "Measured and projected on one chart") + "</h3>";
  h += '<div class="metric-pick">' + defs.map(function (d) {
    return '<button type="button" class="chip" data-metric="' + d.key + '" aria-pressed="' + (d.key === m) + '">' + esc(d.label) + "</button>";
  }).join("") + "</div>";
  var histPts = [], projPts = [];
  var srcCode = m === "pop" ? POP : m === "elecTotal" ? ELEC : m === "h2oPC" ? H2O : CO2;
  var histYears = m === "pop" ? [META.year_min, b.pop.year] : m === "elecTotal" ? [META.year_min, b.elec.year] : m === "h2oPC" ? [META.year_min, b.h2o.year] : [META.year_min, b.co2.year];
  if (m === "pop") {
    for (var y = histYears[0]; y <= histYears[1]; y++) { var v = val(POP, b.country, y); if (v !== null) histPts.push([y, v]); }
    out.rows.forEach(function (r) { projPts.push([r.year, r.pop]); });
  } else if (m === "elecTotal") {
    for (var y2 = histYears[0]; y2 <= histYears[1]; y2++) {
      var e = val(ELEC, b.country, y2), p = val(POP, b.country, y2);
      if (e !== null && p !== null) histPts.push([y2, e * p / 1e9]);
    }
    out.rows.forEach(function (r) { projPts.push([r.year, r.elecTotal]); });
  } else if (m === "h2oPC") {
    for (var y3 = histYears[0]; y3 <= histYears[1]; y3++) { var w = val(H2O, b.country, y3); if (w !== null) histPts.push([y3, w]); }
    out.rows.forEach(function (r) { projPts.push([r.year, r.h2oPC]); });
  } else {
    for (var y4 = histYears[0]; y4 <= histYears[1]; y4++) {
      var cc2 = val(CO2, b.country, y4), pp = val(POP, b.country, y4);
      if (cc2 !== null && pp !== null) histPts.push([y4, cc2 * pp / 1e6]);
    }
    out.rows.forEach(function (r) { projPts.push([r.year, r.co2Total]); });
  }
  var allv = histPts.concat(projPts).map(function (p) { return p[1]; }).filter(function (v) { return v !== null; });
  var yMax = Math.max.apply(null, allv) * 1.08;
  h += '<div class="legend"><span><i style="background:#0d6b62"></i>' + t("مقاس (البنك الدولي)", "measured (World Bank)") +
       '</span><span style="color:#a9551a"><i class="dash"></i>' + t("تقدير (هذا البرنامج)", "projection (this app)") + "</span></div>";
  h += svgLine({series: [{pts: histPts, color: "#0d6b62"}, {pts: projPts, color: "#a9551a", dash: true}],
                xDomain: [META.year_min, Math.max(state.sim.horizon, META.year_max)], yMax: yMax, yFmt: fmtAuto,
                yLabel: def.unit, splitX: histYears[1], splitLabel: t("بداية التقدير", "projection starts"), aria: def.label});
  h += '<div class="cap">' + esc(def.label) + " (" + esc(def.unit) + ") · " + t("الأساس", "base") + ": <code>" + srcCode +
       "</code> · " + t("لقطة بيانات البنك الدولي", "World Bank data snapshot") + " " + nd(META.retrieved_utc.slice(0, 10)) +
       " · " + t("التقدير بمعدلات أعلى الصفحة", "projected with the rates set above") + "</div>";
  h += explain("chart:sim", {code: srcCode, country: b.country});
  h += "</div>";

  /* projection table */
  h += '<div class="card"><h3>' + t("جدول التقدير", "Projection table") + "</h3>";
  h += '<div class="scroll" style="max-height:420px"><table><thead><tr><th>' + t("السنة", "Year") + "</th><th>" +
       t("السكان", "Population") + "</th><th>" + t("كهرباء للفرد (kWh)", "Electricity/person (kWh)") + "</th><th>" +
       t("إجمالي الكهرباء (TWh)", "Total electricity (TWh)") + "</th><th>" + t("مياه للفرد (م3)", "Freshwater/person (m³)") +
       "</th><th>" + t("انبعاثات للفرد (طن)", "CO2/person (t)") + "</th><th>" + t("إجمالي الانبعاثات (Mt)", "Total CO2 (Mt)") + "</th></tr></thead><tbody>";
  out.rows.forEach(function (r, i) {
    var isBase = i === 0;
    h += "<tr><td class=\"num\">" + r.year + (isBase ? ' <span class="badge">' + t("أساس مقاس", "measured base") + "</span>" : ' <span class="badge proj">' + t("تقدير", "projection") + "</span>") +
         "</td><td class=\"num\">" + fmt(r.pop, 0) + "</td><td class=\"num\">" + fmt(r.elecPC, 0) + "</td><td class=\"num\">" +
         fmt(r.elecTotal, 2) + "</td><td class=\"num\">" + fmt(r.h2oPC, 1) + "</td><td class=\"num\">" + fmt(r.co2PC, 2) +
         "</td><td class=\"num\">" + fmt(r.co2Total, 2) + "</td></tr>";
  });
  h += "</tbody></table></div>";
  h += '<div class="cap">' + t("الصف الأول هو آخر سنة مقاسة فعلاً؛ كل الصفوف بعده حساب من هذا البرنامج.", "The first row is the last actually measured year; every row after it is this app's arithmetic.") + "</div>";
  h += explain("table:sim", {code: POP, country: b.country});
  h += "</div>";

  box.innerHTML = h;
  fixBidi(box);
}

/*__ANALYSES__*/
/* =========================================================================
   Part 4: sources & method screen, CSV export, routing, events, boot
   ========================================================================= */
function viewSources() {
  var h = "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>";
  h += '<p class="lede">' + t(
    "من أين جاء كل رقم، وكيف يحسب البرنامج التقديرات، وما لا يستطيع عمله. هذا القسم هو المرجع عند أي شك في رقم.",
    "Where every figure comes from, how the app computes its projections, and what it cannot do. This section is the reference whenever a number is in doubt."
  ) + "</p>";
  h += explain("screen:sources");

  h += '<div class="card"><h3>' + t("مصدر البيانات", "Data source") + "</h3><table><tbody>";
  h += "<tr><th>" + t("الناشر", "Publisher") + "</th><td>" + esc(t(META.publisher_ar, META.publisher_en)) + "</td></tr>";
  h += "<tr><th>" + t("الواجهة", "Interface") + "</th><td><code>" + esc(META.api) + "</code></td></tr>";
  h += "<tr><th>" + t("الترخيص", "Licence") + "</th><td>" + esc(META.licence) + "</td></tr>";
  h += "<tr><th>" + t("تاريخ سحب البيانات", "Snapshot retrieved") + "</th><td>" + esc(META.retrieved_utc) + "</td></tr>";
  h += "<tr><th>" + t("آخر تحديث للمؤشرات عند البنك", "Indicators last updated at the Bank") + "</th><td>" +
       esc(META.indicators.map(function (i) { return i.lastupdated; }).filter(function (v, k, a) { return a.indexOf(v) === k; }).join(", ")) + "</td></tr>";
  h += "<tr><th>" + t("الدول", "Countries") + "</th><td>" + META.countries.map(function (c) { return '<span class="iso">' + esc(cName(c)) + " (" + c.code + ")</span>"; }).join(" · ") + "</td></tr>";
  h += "<tr><th>" + t("مدى السنوات", "Year range") + "</th><td>" + META.year_min + "–" + META.year_max + "</td></tr>";
  h += "</tbody></table>";
  h += '<div class="note">' + t(
    "البرنامج يحمل نسخة محفوظة من الأرقام داخل الملف، فلا يحتاج إنترنت عند الفتح. لتحديثها شغّل build/fetch.py في مجلد المصدر ثم build/build.py.",
    "The app carries a saved copy of the numbers inside the file, so it needs no internet when opened. To refresh them, run build/fetch.py in the source folder, then build/build.py."
  ) + "</div>";
  h += explain("method:source");
  h += "</div>";

  h += '<div class="card"><h3>' + t("المؤشرات المستخدمة", "Indicators used") + "</h3>";
  h += '<div class="scroll"><table><thead><tr><th>' + t("المؤشر", "Indicator") + "</th><th>" + t("الكود", "Code") +
       "</th><th>" + t("الوحدة", "Unit") + "</th><th>" + t("آخر تحديث", "Last updated") + "</th></tr></thead><tbody>";
  META.indicators.forEach(function (i) {
    h += "<tr><td>" + esc(iName(i.code)) + "</td><td class=\"num\"><code>" + i.code + "</code></td><td>" + esc(iUnit(i.code)) +
         "</td><td class=\"num\">" + esc(i.lastupdated) + "</td></tr>";
  });
  h += "</tbody></table></div>";
  h += '<div class="cap">' + t("عنوان كل مؤشر ورمزه مأخوذان كما هما من البنك الدولي.", "Each indicator's title and code are taken exactly as the World Bank publishes them.") + "</div>";
  h += explain("method:indicators");
  h += "</div>";

  h += '<div class="card"><h3>' + t("كيف يحسب البرنامج التقديرات", "How the app computes projections") + "</h3>";
  h += "<p class=\"tiny muted\">" + t("هذه هي المعادلات كلها؛ لا يوجد شيء مخفي.", "These are all the formulas; nothing is hidden.") + "</p>";
  h += '<div class="formula">population(y)      = population(base) x (1 + g_pop)^(y - base)\n' +
       'electricity_pc(y)  = electricity_pc(base) x (1 + g_elec)^(y - base)\n' +
       'electricity_total(y) = electricity_pc(y) x population(y) / 1e9   [TWh]\n' +
       'water_total        = water_pc(base) x population(base)           [held constant]\n' +
       'water_pc(y)        = water_total / population(y)\n' +
       'co2_pc(y)          = co2_pc(base) x (1 + g_co2)^(y - base)\n' +
       'co2_total(y)       = co2_pc(y) x population(y) / 1e6             [Mt]</div>';
  h += '<ul class="plain">' +
       "<li>" + t("سنة الأساس لكل سلسلة هي آخر سنة ينشرها البنك الدولي لها، وقد تختلف من سلسلة لأخرى (السكان 2024، المياه 2022، الطاقة المتجددة 2021).", "Each series' base year is the last year the World Bank publishes for it, and they can differ (population 2024, freshwater 2022, renewables 2021).") + "</li>" +
       "<li>" + t("معدل نمو السكان الافتراضي هو آخر رقم مقاس في مؤشر نمو السكان لتلك الدولة؛ يمكنك تغييره.", "The default population growth is the latest measured value of that country's population growth indicator; you can change it.") + "</li>" +
       "<li>" + t("نمو الكهرباء والانبعاثات للفرد افتراضه صفر، أي أن الاستهلاك للفرد يبقى كما هو. غيّره لترى أثر التحسن أو الترشيد.", "Electricity and CO2 per person default to 0%, meaning per-person use stays flat. Change them to see the effect of efficiency or of growth.") + "</li>" +
       "<li>" + t("إجمالي المياه العذبة الداخلية يُفترض ثابتاً، لأنها موارد طبيعية لا تنمو مع السكان؛ فينخفض نصيب الفرد كلما زاد السكان.", "Total internal freshwater is held constant because it is a natural resource that does not grow with population; so the share per person falls as population rises.") + "</li>" +
       "</ul>";
  h += explain("method:formula");
  h += "</div>";

  h += '<div class="card"><h3>' + t("حدود يجب معرفتها", "Limits you should know") + "</h3><ul class=\"plain\">" +
       "<li>" + t("الأرقام المقاسة هي ما ينشره البنك الدولي كما هو. البنك نفسه قد ينشر قيماً محسوبة أو مقدرة لبعض السنوات، والبرنامج لا يضيف أي تقدير من عنده.", "Measured figures are exactly what the World Bank publishes. The Bank itself may publish modelled or estimated values for some years, and this app adds no estimate of its own.") + "</li>" +
       "<li>" + t("مؤشر المياه العذبة يقيس الموارد الداخلية المتجددة فقط، ولا يشمل المياه القادمة من خارج الحدود مثل نهر النيل، ولهذا رقم مصر منخفض جداً بهذا المقياس.", "The freshwater indicator counts renewable internal resources only and excludes water flowing in from outside the border, such as the Nile, which is why Egypt's figure is very low on this measure.") + "</li>" +
       "<li>" + t("بعض السلاسل تنتهي قبل 2024 (الطاقة المتجددة 2021، المياه 2022)، والبرنامج يكتب سنة كل رقم ولا يمد السلسلة.", "Some series end before 2024 (renewables 2021, freshwater 2022); the app writes each figure's year and never extends a series.") + "</li>" +
       "<li>" + t("التقديرات حساب بسيط بمعدل نمو ثابت؛ لا تعرف الأزمات ولا السياسات ولا تغير المناخ، وليست توقعات البنك الدولي.", "Projections are simple constant-growth arithmetic; they know nothing about crises, policy or climate, and they are not World Bank forecasts.") + "</li>" +
       "</ul>";
  h += explain("method:limits");
  h += "</div>";
  return h;
}

/* ---------- CSV export ---------- */
function exportCSV() {
  var code = state.seriesInd, rows = [];
  rows.push(["indicator_code", "indicator_name", "country_code", "country_name", "year", "value", "unit", "source", "snapshot"]);
  state.seriesC.forEach(function (cc) {
    for (var y = META.year_min; y <= META.year_max; y++) {
      var v = val(code, cc, y);
      rows.push([code, II[code].en, cc, CI[cc].en, y, v === null ? "" : v, II[code].unit_en, "World Bank Open Data (API v2)", META.retrieved_utc]);
    }
  });
  var csv = "\ufeff" + rows.map(function (r) {
    return r.map(function (c) { return /[",\n]/.test(String(c)) ? '"' + String(c).replace(/"/g, '""') + '"' : c; }).join(",");
  }).join("\n");
  var blob = new Blob([csv], {type: "text/csv;charset=utf-8"});
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "opendata_" + code + "_" + META.retrieved_utc.slice(0, 10) + ".csv";
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
}

/* ---------- router ---------- */
var TABS = [
  ["dashboard", "نظرة عامة", "Overview"],
  ["analyses", "التحليلات", "Analyses"],
  ["series", "السلاسل الزمنية", "Series"],
  ["compare", "المقارنة", "Compare"],
  ["simulate", "المحاكاة", "Simulate"],
  ["sources", "المصادر والمنهج", "Sources & method"]
];
function footHtml() {
  var dl = lsGet(LSKEY) || "ar";
  var opts = '<option value="ar"' + (dl === "ar" ? " selected" : "") + '>العربية</option>' +
             '<option value="en"' + (dl === "en" ? " selected" : "") + ">English</option>";
  return '<div class="foot-in">' +
    "<p style=\"margin:0\">" + t(
      "البيانات: البنك الدولي للبيانات المفتوحة (CC BY 4.0). لقطة بتاريخ " + META.retrieved_utc.slice(0, 10) + ". التقديرات حساب هذا البرنامج وليست توقعات البنك الدولي.<br>برنامج يعمل بدون إنترنت، ملف واحد. مبني لمحمد سالم.",
      "Data: World Bank Open Data (CC BY 4.0). Snapshot taken " + META.retrieved_utc.slice(0, 10) + ". Projections are this app's arithmetic, not World Bank forecasts.<br>An offline, single-file app. Built for Mohamed Salem."
    ) + "</p>" +
    '<div class="foot-set"><label><span>' + t("لغة الفتح الافتراضية", "Default language on open") +
    '</span><select data-deflang aria-label="' + t("لغة الفتح الافتراضية", "Default language on open") + '">' + opts + "</select></label>" +
    explain("ctl:lang") + "</div></div>";
}
function render() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  document.title = isAr() ? "البيانات المفتوحة — Open Data" : "Open Data — البيانات المفتوحة";
  el("appTitle").textContent = isAr() ? "البيانات المفتوحة" : "Open Data";
  el("appSub").textContent = isAr()
    ? "البنك الدولي · مصر وست دول للمقارنة"
    : "World Bank · Egypt and six comparators";
  el("lblDefault").textContent = isAr() ? "تفتح بـ" : "Opens in";
  var pv = el("posPrevT"), nx = el("posNextT");
  if (pv) pv.textContent = t("السابق", "Previous");
  if (nx) nx.textContent = t("التالي", "Next");
  var dlv = lsGet(LSKEY) || "ar";
  document.querySelectorAll("[data-deflang]").forEach(function (s) { s.value = dlv; });
  el("tabs").innerHTML = TABS.map(function (tb) {
    return '<button type="button" role="tab" id="tab-' + tb[0] + '" aria-controls="view" aria-selected="' +
           (state.tab === tb[0]) + '" data-tab="' + tb[0] + '" tabindex="' + (state.tab === tb[0] ? "0" : "-1") + '">' +
           esc(t(tb[1], tb[2])) + "</button>";
  }).join("");
  var actTab = el("tab-" + state.tab);
  if (actTab && actTab.scrollIntoView) {
    try { actTab.scrollIntoView({inline: "center", block: "nearest"}); } catch (e) {}
  }
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === state.lang));
  });
  var v = el("view");
  if (state.tab === "analyses") { v.innerHTML = viewAnalyses(); bindIndex(); }
  else if (state.tab === "series") v.innerHTML = viewSeries();
  else if (state.tab === "compare") v.innerHTML = viewCompare();
  else if (state.tab === "simulate") { v.innerHTML = viewSimulate(); updateSim(); }
  else if (state.tab === "sources") v.innerHTML = viewSources();
  else v.innerHTML = viewDashboard();
  el("foot").innerHTML = footHtml();
  fixBidi(v); fixBidi(el("foot"));
  updatePos();
  measureStick();
  if (state.tab === "analyses" && state.anchor && el("a" + state.anchor)) scrollToAna(state.anchor);
}

/* ---------- events ---------- */
document.addEventListener("click", function (ev) {
  var b;
  if ((b = ev.target.closest("[data-lang]"))) {
    if (b.getAttribute("data-lang") !== state.lang) { state.lang = b.getAttribute("data-lang"); render(); }
    return;
  }
  if ((b = ev.target.closest("[data-tab]"))) {
    if (state.tab === b.getAttribute("data-tab")) return;
    state.tab = b.getAttribute("data-tab"); state.anchor = null;
    render(); window.scrollTo(0, 0); setHash("#" + state.tab);
    return;
  }
  if ((b = ev.target.closest("[data-jump]"))) {
    ev.preventDefault();
    gotoAna(parseInt(b.getAttribute("data-jump"), 10));
    return;
  }
  if ((b = ev.target.closest("[data-copy]"))) {
    var cn = parseInt(b.getAttribute("data-copy"), 10);
    copyText(anaUrl(cn), t("تم نسخ رابط التحليل " + cn, "Link to analysis " + cn + " copied"));
    return;
  }
  if ((b = ev.target.closest("[data-ctry]"))) {
    var cc = b.getAttribute("data-ctry"), i = state.seriesC.indexOf(cc);
    if (i >= 0) { if (state.seriesC.length > 1) state.seriesC.splice(i, 1); }
    else state.seriesC.push(cc);
    state.seriesC.sort(function (x, y) { return ALLC.indexOf(x) - ALLC.indexOf(y); });
    render(); return;
  }
  if ((b = ev.target.closest("[data-metric]"))) {
    state.sim.metric = b.getAttribute("data-metric"); updateSim(); return;
  }
  if ((b = ev.target.closest("[data-pre]"))) {
    var pr = b.getAttribute("data-pre").split(":"), an = parseInt(pr[0], 10), ai = parseInt(pr[1], 10);
    ANA.forEach(function (x) {
      if (x.n !== an || !x.presets) return;
      var vv = anaVals(x), pv = x.presets[ai].vals;
      for (var k in pv) vv[k] = pv[k];
    });
    reAna(an); return;
  }
  if (ev.target.closest("#csvSeries")) { exportCSV(); return; }
  if (ev.target.closest("#simReset")) {
    state.sim.pop = null; state.sim.elec = 0; state.sim.co2 = 0; render(); return;
  }
  if (ev.target.closest("#posPrev") || ev.target.closest("#posNext")) {
    var ps = posState();
    if (!ps || ps.idx < 0) { gotoAna(1); return; }
    var dir = ev.target.closest("#posNext") ? 1 : -1;
    var ni = ps.idx + dir;
    if (ni >= 0 && ni < ps.total) gotoAna(parseInt(ps.cards[ni].getAttribute("data-n"), 10));
    return;
  }
  if (ev.target.closest("#posLink")) {
    var cur = el("posbar").getAttribute("data-cur");
    if (cur) copyText(anaUrl(parseInt(cur, 10)), t("تم نسخ رابط التحليل " + cur, "Link to analysis " + cur + " copied"));
    else copyText(location.href.split("#")[0] + "#analyses", t("تم نسخ رابط الفهرس", "Link to the index copied"));
    return;
  }
});
document.addEventListener("change", function (ev) {
  var id = ev.target.id;
  if (ev.target.matches && ev.target.matches("[data-deflang]")) {
    var want = ev.target.value;
    lsSet(LSKEY, want);
    document.querySelectorAll("[data-deflang]").forEach(function (s) { s.value = want; });
    if (want !== state.lang) { state.lang = want; render(); }
    return;
  }
  if (ev.target.getAttribute && ev.target.getAttribute("data-ana") && ev.target.tagName === "SELECT") {
    var anS = parseInt(ev.target.getAttribute("data-ana"), 10), aaS = null;
    ANA.forEach(function (x) { if (x.n === anS) aaS = x; });
    if (aaS) { anaVals(aaS)[ev.target.getAttribute("data-key")] = ev.target.value; reAna(anS); }
    return;
  }
  if (id === "selInd") { state.seriesInd = ev.target.value; render(); }
  else if (id === "selCmp") { state.compareInd = ev.target.value; render(); }
  else if (id === "simCountry") { state.sim.country = ev.target.value; state.sim.pop = null; render(); }
  else if (id === "simHorizon") { state.sim.horizon = parseInt(ev.target.value, 10); updateSim(); }
});
document.addEventListener("input", function (ev) {
  var id = ev.target.id, v;
  if (ev.target.getAttribute && ev.target.getAttribute("data-ana") && ev.target.tagName !== "SELECT") {
    var an2 = parseInt(ev.target.getAttribute("data-ana"), 10);
    var vv2 = parseFloat(ev.target.value);
    if (!isNaN(vv2)) {
      var aa = null; ANA.forEach(function (x) { if (x.n === an2) aa = x; });
      if (aa) { anaVals(aa)[ev.target.getAttribute("data-key")] = vv2; reAna(an2); }
    }
    return;
  }
  if (id === "simPop" || id === "simElec" || id === "simCo2") {
    v = parseFloat(ev.target.value);
    if (isNaN(v)) return;
    if (id === "simPop") state.sim.pop = v;
    if (id === "simElec") state.sim.elec = v;
    if (id === "simCo2") state.sim.co2 = v;
    updateSim();
  }
});
document.addEventListener("keydown", function (ev) {
  if (ev.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) && state.tab === "analyses") {
    var s = el("anaSearch");
    if (s) { ev.preventDefault(); s.focus(); s.select(); }
  }
  var tabBtn = ev.target.closest && ev.target.closest("[data-tab]");
  if (tabBtn && (ev.key === "ArrowRight" || ev.key === "ArrowLeft" || ev.key === "Home" || ev.key === "End")) {
    ev.preventDefault();
    var order = TABS.map(function (tb) { return tb[0]; });
    var cur = order.indexOf(tabBtn.getAttribute("data-tab"));
    var nxt = ev.key === "Home" ? 0 : ev.key === "End" ? order.length - 1
            : (cur + (ev.key === "ArrowRight" ? 1 : -1) + order.length) % order.length;
    var nb = document.querySelector('[data-tab="' + order[nxt] + '"]');
    if (nb) { state.tab = order[nxt]; state.anchor = null; render(); window.scrollTo(0, 0); setHash("#" + state.tab); nb.focus(); }
  }
});

/* scroll position indicator + sticky offset */
var posTick = false;
window.addEventListener("scroll", function () {
  if (posTick) return;
  posTick = true;
  window.requestAnimationFrame(function () {
    posTick = false;
    if (state.tab === "analyses") {
      var ps = posState();
      if (ps && ps.idx >= 0) state.anchor = parseInt(ps.cards[ps.idx].getAttribute("data-n"), 10);
      updatePos();
    }
  });
}, {passive: true});
var lastW = 0, resizeT = null;
window.addEventListener("resize", function () {
  clearTimeout(resizeT);
  resizeT = setTimeout(function () {
    measureStick(); updatePos();
    var w = document.documentElement.clientWidth;
    if (Math.abs(w - lastW) > 150) { lastW = w; render(); }
  }, 200);
});
window.addEventListener("hashchange", function () {
  var h = (location.hash || "").replace(/^#/, "");
  var m = /^a(\d+)$/.exec(h);
  if (m) { gotoAna(parseInt(m[1], 10), {fromHash: true}); return; }
  TABS.forEach(function (tb) {
    if (tb[0] === h && state.tab !== h) { state.tab = h; state.anchor = null; render(); window.scrollTo(0, 0); }
  });
});

/* ---------- boot ---------- */
render();
lastW = document.documentElement.clientWidth;
if (location.hash) {
  var bh = location.hash.replace(/^#/, ""), bm = /^a(\d+)$/.exec(bh);
  if (bm) gotoAna(parseInt(bm[1], 10), {fromHash: true});
  else if (/^sec-/.test(bh)) { state.tab = "analyses"; render(); var bs = el(bh); if (bs) window.scrollTo(0, bs.getBoundingClientRect().top + window.pageYOffset - stickH() - 12); }
  else TABS.forEach(function (tb) { if (tb[0] === bh && state.tab !== bh) { state.tab = bh; render(); } });
} else if (state.tab === "analyses" && state.anchor) {
  measureStick();
  scrollToAna(state.anchor);
}
})();
