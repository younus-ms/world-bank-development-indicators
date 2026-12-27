/* =========================================================================
   Analyses engine — core: registry, maths, concept library.
   100 numbered analyses, each computed live from the embedded snapshot.
   ========================================================================= */
var ANA = [], SECS = [];
function sec(id, ar, en) { SECS.push({id: id, ar: ar, en: en}); }

/* --- maths helpers on top of val()/coverage() --- */
function lastY(code, c) { return coverage(code, c).last; }
function firstY(code, c) { return coverage(code, c).first; }
function nY(code, c) { return coverage(code, c).n; }
function chg(code, c, y0, y1) {
  var a = y0 === null || y0 === undefined ? firstY(code, c) : y0;
  var b = y1 === null || y1 === undefined ? lastY(code, c) : y1;
  if (a === null || b === null) return {ok: false};
  var va = val(code, c, a), vb = val(code, c, b);
  if (va === null || vb === null) return {ok: false};
  var n = b - a;
  return {
    ok: true, y0: a, y1: b, a: va, b: vb, d: vb - va, n: n,
    rel: va !== 0 ? (vb / va - 1) * 100 : null,
    cagr: (va > 0 && vb > 0 && n > 0) ? (Math.pow(vb / va, 1 / n) - 1) * 100 : null
  };
}
function cagr(a, b, n) { return (a > 0 && b > 0 && n > 0) ? (Math.pow(b / a, 1 / n) - 1) * 100 : null; }
function dbl(g) { return (g && g > 0) ? Math.log(2) / Math.log(1 + g / 100) : null; }
function half(g) { return (g && g < 0) ? Math.log(0.5) / Math.log(1 + g / 100) : null; }
function rankAt(code, y) {
  var out = [];
  ALLC.forEach(function (c) {
    var v = val(code, c, y);
    if (v !== null) out.push({c: c, v: v});
  });
  out.sort(function (x, z) { return z.v - x.v; });
  return out;
}
function rankOf(code, c, y) {
  var r = rankAt(code, y), k = -1;
  r.forEach(function (o, i) { if (o.c === c) k = i + 1; });
  return k;
}
function latestOf(code, c) { var y = lastY(code, c); return y === null ? null : {y: y, v: val(code, c, y)}; }
function pp(x) { return fmt(x, 1) + " " + t("نقطة مئوية", "percentage points"); }
function unitOf(code) { return iUnit(code); }
function nameOf(code) { return iName(code); }
function cy(c) { return cName(CI[c]); }
function decOf(code) { return iDec(code); }
function figs(list) {
  return '<div class="figs">' + list.map(function (f) {
    return '<div class="fig"><div class="fl">' + f[0] + '</div><div class="fv">' + f[1] +
      (f[2] ? '<span class="fu">' + f[2] + "</span>" : "") + "</div>" +
      (f[3] ? '<div class="fn">' + f[3] + "</div>" : "") + "</div>";
  }).join("") + "</div>";
}
function tbl(head, rows, cap) {
  var h = '<div class="scroll" style="max-height:380px"><table><thead><tr>' +
    head.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>";
  rows.forEach(function (r) {
    h += "<tr>" + r.map(function (cell) {
      if (cell && cell.miss) return '<td class="miss">—</td>';
      if (cell && cell.n !== undefined) return '<td class="num">' + cell.n + "</td>";
      if (cell && cell.raw !== undefined) return "<td>" + cell.raw + "</td>";
      return '<td class="num">' + cell + "</td>";
    }).join("") + "</tr>";
  });
  h += "</tbody></table></div>";
  if (cap) h += '<div class="cap">' + cap + "</div>";
  return h;
}
function noData(ar, en) {
  return {html: '<div class="note">' + t(ar, en) + "</div>",
          cn: t("لا تُعرض خلاصة هنا: البيانات المتاحة لهذا المؤشر لا تكفي لبناء حكم.",
                "No conclusion is offered here: the data available for this indicator cannot carry one.")};
}
function provOf(inds) {
  var bits = [t("المؤشرات", "Indicators") + ": " + inds.map(function (x) { return "<code>" + x + "</code>"; }).join(", ")];
  bits.push(t("المصدر", "Source") + ": " + t(META.publisher_ar, META.publisher_en) + " (CC BY 4.0)");
  bits.push(t("لقطة", "Snapshot") + ": " + nd(META.retrieved_utc.slice(0, 10)));
  return bits.join(" · ");
}
function ranks(arr) {
  var idx = arr.map(function (v, i) { return [v, i]; }).sort(function (a, b) { return a[0] - b[0]; });
  var r = new Array(arr.length);
  idx.forEach(function (p, i) { r[p[1]] = i + 1; });
  return r;
}
/* Spearman rank correlation over pairs [[a,b],...]; describes co-movement only. */
function spearman(pairs) {
  if (pairs.length < 3) return null;
  var ra = ranks(pairs.map(function (p) { return p[0]; })), rb = ranks(pairs.map(function (p) { return p[1]; }));
  var n = pairs.length, d2 = 0;
  for (var i = 0; i < n; i++) d2 += Math.pow(ra[i] - rb[i], 2);
  return 1 - (6 * d2) / (n * (n * n - 1));
}
function strength(rho) {
  var a = Math.abs(rho);
  if (a >= 0.8) return t("قوي", "strong");
  if (a >= 0.5) return t("متوسط", "moderate");
  if (a >= 0.3) return t("ضعيف", "weak");
  return t("لا يكاد يظهر", "barely there");
}
