/* ---- Section 5: renewables (41–50) ---- */
sec("ren", "الطاقة المتجددة", "Renewable energy");
var REN = "EG.FEC.RNEW.ZS", CO2 = "EN.GHG.CO2.PC.CE.AR5";

ANA.push({n: 41, sec: "ren", c: "growth", inds: [REN], cty: "EGY",
  t: ["حصة المتجددة في مصر من 1990 إلى 2021", "Egypt's renewable share, 1990 to 2021"],
  s: ["أول سنة وآخر سنة متاحة، والتغير.", "First and last available year, and the change."],
  run: function () {
    var c = chg(REN, "EGY", 1990, null);
    if (!c.ok) return noData("لا توجد بيانات.", "No data.");
    return {
      html: figs([[t("1990", "1990"), fmt(c.a, 1) + "%", "", "EG.FEC.RNEW.ZS · 1990"],
                  [t(String(c.y1), String(c.y1)), fmt(c.b, 1) + "%", "", "EG.FEC.RNEW.ZS · " + c.y1],
                  [t("التغير", "Change"), fmt(c.d, 1), t("نقطة مئوية", "pp"), "1990 → " + c.y1],
                  [t("لكل عقد", "Per decade"), fmt(c.d / c.n * 10, 1), t("نقطة", "pp"), t("التغير ÷ السنوات × 10", "change ÷ years × 10")]]),
      f: "change = renewables(latest) - renewables(1990)\nper_decade = change / years * 10",
      as: t("السلسلة تنتهي في 2021 ولا تنشر 2022–2024، فالتحليل لا يمتد إلى 2024.", "The series ends in 2021 and publishes nothing for 2022–2024, so the analysis does not extend to 2024."),
      cn: t("انخفضت حصة الطاقة المتجددة في مصر من " + fmt(c.a, 1) + "% في 1990 إلى " + fmt(c.b, 1) + "% في " + c.y1 +
            " (مؤشر <code>EG.FEC.RNEW.ZS</code>)، أي " + fmt(c.d, 1) + " نقطة مئوية في " + c.n + " سنة. " +
            "المؤشر نسبة من الاستهلاك النهائي، فيمكن أن تنخفض الحصة حتى لو زادت الكمية المطلقة.",
            "Egypt's renewable share fell from " + fmt(c.a, 1) + "% in 1990 to " + fmt(c.b, 1) + "% in " + c.y1 +
            " (indicator <code>EG.FEC.RNEW.ZS</code>), a change of " + fmt(c.d, 1) + " percentage points over " + c.n + " years. " +
            "The indicator is a share of final energy, so the share can fall even if the absolute amount rises.")
    };
  }});

ANA.push({n: 42, sec: "ren", c: "rank", inds: [REN], cty: "EGY",
  t: ["حصة المتجددة: ترتيب الدول الست", "Renewable share: the six ranked"],
  s: ["آخر سنة متاحة لكل دولة، من الأعلى للأدنى.", "Each country's latest available year, highest first."],
  run: function () {
    var items = ALLC.map(function (c, i) {
      var l = latestOf(REN, c);
      return {label: cy(c), value: l ? l.v : 0, color: COLORS[i % COLORS.length],
              text: l ? fmt(l.v, 1) + "% (" + l.y + ")" : t("لا توجد بيانات", "no data")};
    });
    var rk = rankOf(REN, "EGY", 2021), e = latestOf(REN, "EGY");
    return {
      html: svgBars({items: items, aria: nameOf(REN)}) +
            '<div class="cap">' + t("مؤشر <code>EG.FEC.RNEW.ZS</code> · السنة بجانب كل رقم، وكلها 2021.", "Indicator <code>EG.FEC.RNEW.ZS</code>; the year beside each figure, all 2021.") + "</div>",
      cn: t("ترتيب مصر " + rk + " من 6 في حصة الطاقة المتجددة بنسبة " + fmt(e.v, 1) + "% في " + e.y + " (مؤشر <code>EG.FEC.RNEW.ZS</code>). " +
            "الترتيب هنا بين ست دول فقط، ولا يقول شيئاً عن مقارنة عالمية.",
            "Egypt ranks " + rk + " of 6 on the renewable share at " + fmt(e.v, 1) + "% in " + e.y + " (indicator <code>EG.FEC.RNEW.ZS</code>). " +
            "This rank is among six countries only and says nothing about a world comparison.")
    };
  }});

ANA.push({n: 43, sec: "ren", c: "gap", inds: [REN], cty: "EGY",
  t: ["فجوة المتجددة بين مصر وكل دولة", "Egypt's renewable gap with each country"],
  s: ["الفرق في 1990 و2021، وهل اتسع أم ضاق.", "The gap in 1990 and 2021, and whether it widened or narrowed."],
  run: function () {
    var rows = [], w = 0, n2 = 0;
    ALLC.forEach(function (c) {
      if (c === "EGY") return;
      var g = gapPair(REN, c, 1990, 2021);
      if (!g) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      if (Math.abs(g.g1) > Math.abs(g.g0)) w++; else n2++;
      rows.push([{raw: cy(c)}, {n: fmt(g.g0, 1)}, {n: fmt(g.g1, 1)}, {n: (g.d > 0 ? "+" : "") + fmt(g.d, 1)}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("الفجوة 1990", "Gap 1990"), t("الفجوة 2021", "Gap 2021"), t("التغير", "Change")], rows,
                t("الفجوة = مصر − الدولة بالنقاط المئوية (مؤشر <code>EG.FEC.RNEW.ZS</code>).", "Gap = Egypt minus the country in percentage points (indicator <code>EG.FEC.RNEW.ZS</code>).")),
      cn: t("بين 1990 و2021 اتسعت الفجوة في " + w + " من الحالات الخمس وضاقت في " + n2 + " (مؤشر <code>EG.FEC.RNEW.ZS</code>). " +
            "الإشارة الموجبة تعني أن مصر أعلى من الدولة في تلك السنة.",
            "Between 1990 and 2021 the gap widened in " + w + " of the five cases and narrowed in " + n2 + " (indicator <code>EG.FEC.RNEW.ZS</code>). " +
            "A positive sign means Egypt stood above that country in that year.")
    };
  }});

ANA.push({n: 44, sec: "ren", c: "growth", inds: [REN], cty: "EGY",
  t: ["أعلى حصة متجددة وأدنى حصة في مصر", "Egypt's highest and lowest renewable share"],
  s: ["سنتهما وقيمتهما، وآخر قيمة متاحة.", "Their years and values, plus the latest available figure."],
  run: function () {
    var pts = points(REN, "EGY"), hi = pts[0], lo = pts[0];
    pts.forEach(function (p) { if (p[1] > hi[1]) hi = p; if (p[1] < lo[1]) lo = p; });
    var last = pts[pts.length - 1];
    return {
      html: figs([[t("أعلى حصة", "Highest"), fmt(hi[1], 1) + "%", "", "EG.FEC.RNEW.ZS · " + hi[0]],
                  [t("أدنى حصة", "Lowest"), fmt(lo[1], 1) + "%", "", "EG.FEC.RNEW.ZS · " + lo[0]],
                  [t("آخر قيمة", "Latest"), fmt(last[1], 1) + "%", "", "EG.FEC.RNEW.ZS · " + last[0]],
                  [t("آخر قيمة عن القمة", "Latest vs peak"), fmt((last[1] / hi[1] - 1) * 100, 1) + "%", "", hi[0] + " → " + last[0]]]),
      f: "range = max(renewables) - min(renewables)",
      cn: t("أعلى حصة متجددة لمصر كانت " + fmt(hi[1], 1) + "% في " + hi[0] + "، وأدناها " + fmt(lo[1], 1) + "% في " + lo[0] + "، وآخر قيمة " + fmt(last[1], 1) +
            "% في " + last[0] + " (مؤشر <code>EG.FEC.RNEW.ZS</code>). الحصة الحالية أقل من القمة بنحو " + fmt((1 - last[1] / hi[1]) * 100, 1) + "%.",
            "Egypt's highest renewable share was " + fmt(hi[1], 1) + "% in " + hi[0] + ", the lowest " + fmt(lo[1], 1) + "% in " + lo[0] + ", and the latest " + fmt(last[1], 1) +
            "% in " + last[0] + " (indicator <code>EG.FEC.RNEW.ZS</code>). The current share sits about " + fmt((1 - last[1] / hi[1]) * 100, 1) + "% below the peak.")
    };
  }});

ANA.push({n: 45, sec: "ren", c: "corr", inds: [REN, CO2], cty: "EGY",
  t: ["المتجددة وانبعاثات CO2 للفرد", "Renewables and CO2 per person"],
  s: ["مقارنة الرتب بين الست في سنة 2021، وهي آخر سنة للمؤشرين معاً.", "Ranking the six in 2021, the last year both indicators cover."],
  run: function () {
    var rows = [], pairs = [];
    ALLC.forEach(function (c) {
      var r = val(REN, c, 2021), k = val(CO2, c, 2021);
      if (r === null || k === null) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}]); return; }
      pairs.push([r, k]);
      rows.push([{raw: cy(c)}, {n: fmt(r, 1) + "%"}, {n: fmt(k, 2)}]);
    });
    var rho = spearman(pairs);
    return {
      html: tbl([t("الدولة", "Country"), t("المتجددة 2021 (EG.FEC.RNEW.ZS)", "Renewables 2021 (EG.FEC.RNEW.ZS)"),
                 t("CO2 للفرد 2021 (EN.GHG.CO2.PC.CE.AR5)", "CO2 per person 2021 (EN.GHG.CO2.PC.CE.AR5)")], rows) +
            figs([[t("ارتباط الرتب", "Rank correlation"), fmt(rho, 2), "", t("ست نقاط", "six points")]]),
      cn: t("ارتباط الرتب بين حصة المتجددة وانبعاثات CO2 للفرد في 2021 هو " + fmt(rho, 2) + "، أي اتفاق " + strength(rho) + " في الترتيب بين الست " +
            "(مؤشرا <code>EG.FEC.RNEW.ZS</code> و<code>EN.GHG.CO2.PC.CE.AR5</code>). " +
            "الانبعاثات للفرد تتأثر بمزيج الكهرباء والصناعة والنقل لا بحصة المتجددة وحدها، والتحليل يصف الترتيب ولا يعزو سبباً.",
            "The rank correlation between the renewable share and CO2 per person in 2021 is " + fmt(rho, 2) + ", a " + strength(rho) + " agreement in ordering across the six " +
            "(indicators <code>EG.FEC.RNEW.ZS</code> and <code>EN.GHG.CO2.PC.CE.AR5</code>). " +
            "Emissions per person reflect the power mix, industry and transport, not the renewable share alone, so the analysis describes the ordering without attributing cause.")
    };
  }});

ANA.push({n: 46, sec: "ren", c: "corr", inds: [REN, KWH], cty: "EGY",
  t: ["المتجددة والكهرباء للفرد", "Renewables and electricity per person"],
  s: ["مقارنة الرتب في 2021 بين الست.", "Ranking the six in 2021."],
  run: function () {
    var rows = [], pairs = [];
    ALLC.forEach(function (c) {
      var r = val(REN, c, 2021), k = val(KWH, c, 2021);
      if (r === null || k === null) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}]); return; }
      pairs.push([r, k]);
      rows.push([{raw: cy(c)}, {n: fmt(r, 1) + "%"}, {n: fmt(k, 0)}]);
    });
    var rho = spearman(pairs);
    return {
      html: tbl([t("الدولة", "Country"), t("المتجددة 2021", "Renewables 2021"),
                 t("الكهرباء للفرد 2021 (EG.USE.ELEC.KH.PC)", "Electricity per person 2021 (EG.USE.ELEC.KH.PC)")], rows) +
            figs([[t("ارتباط الرتب", "Rank correlation"), fmt(rho, 2), "", t("ست نقاط", "six points")]]),
      cn: t("ارتباط الرتب بين حصة المتجددة والكهرباء للفرد في 2021 هو " + fmt(rho, 2) + "، أي اتفاق " + strength(rho) + " في الترتيب " +
            "(مؤشرا <code>EG.FEC.RNEW.ZS</code> و<code>EG.USE.ELEC.KH.PC</code>). مؤشر المتجددة يغطي الطاقة كلها لا الكهرباء وحدها، فالمقارنة تقريبية بالضرورة.",
            "The rank correlation between the renewable share and electricity per person in 2021 is " + fmt(rho, 2) + ", a " + strength(rho) + " agreement in ordering " +
            "(indicators <code>EG.FEC.RNEW.ZS</code> and <code>EG.USE.ELEC.KH.PC</code>). The renewable indicator covers all final energy, not electricity alone, so the comparison is approximate by construction.")
    };
  }});

ANA.push({n: 47, sec: "ren", c: "decade", inds: [REN], cty: "EGY",
  t: ["حصة المتجددة عقداً بعقد", "The renewable share decade by decade"],
  s: ["القيمة في بداية كل عقد ونهايته والتغير.", "The value at the start and end of each decade, and the change."],
  run: function () {
    var cuts = [1990, 2000, 2010, 2021], rows = [], downs = 0, ups = 0, big = null;
    for (var i = 0; i < cuts.length - 1; i++) {
      var a = val(REN, "EGY", cuts[i]), b = val(REN, "EGY", cuts[i + 1]);
      if (a === null || b === null) continue;
      var d = b - a;
      if (d < 0) downs++; else ups++;
      if (!big || Math.abs(d) > Math.abs(big.d)) big = {p: cuts[i] + "–" + cuts[i + 1], d: d};
      rows.push([{n: cuts[i] + "–" + cuts[i + 1]}, {n: fmt(a, 1)}, {n: fmt(b, 1)}, {n: (d > 0 ? "+" : "") + fmt(d, 1)}]);
    }
    return {
      html: tbl([t("الفترة", "Period"), t("البداية %", "Start %"), t("النهاية %", "End %"), t("التغير (نقطة)", "Change (pp)")], rows,
                t("مؤشر <code>EG.FEC.RNEW.ZS</code>؛ الفترة الأخيرة 11 سنة لا عقد كامل.", "Indicator <code>EG.FEC.RNEW.ZS</code>; the last period is 11 years, not a full decade.")),
      cn: t("انخفضت الحصة في " + downs + " من الفترات الثلاث وارتفعت في " + ups + " منها (مؤشر <code>EG.FEC.RNEW.ZS</code>). " +
            "أكبر تغير كان في " + big.p + " بمقدار " + fmt(big.d, 1) + " نقطة. الفترة الأخيرة أقصر من عقد، فمقارنتها بالعقود الكاملة ليست مقارنة متكافئة.",
            "The share fell in " + downs + " of the three periods and rose in " + ups + " (indicator <code>EG.FEC.RNEW.ZS</code>). " +
            "The largest change was " + big.p + " at " + fmt(big.d, 1) + " points. The last period is shorter than a decade, so comparing it with full decades is not like for like.")
    };
  }});

ANA.push({n: 48, sec: "ren", c: "growth", inds: [REN], cty: "EGY",
  t: ["من رفع حصته ومن خفضها بين الست؟", "Who raised their share and who cut it?"],
  s: ["التغير بالنقاط لكل دولة من 1990 إلى 2021.", "The change in points for each country, 1990 to 2021."],
  run: function () {
    var rows = [], up = [], down = [];
    ALLC.forEach(function (c) {
      var ch = chg(REN, c, 1990, 2021);
      if (!ch.ok) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      (ch.d > 0 ? up : down).push(cy(c));
      rows.push([{raw: cy(c)}, {n: fmt(ch.a, 1)}, {n: fmt(ch.b, 1)}, {n: (ch.d > 0 ? "+" : "") + fmt(ch.d, 1)}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("1990 %", "1990 %"), t("2021 %", "2021 %"), t("التغير (نقطة)", "Change (pp)")], rows),
      cn: t("رفعت " + up.length + " دولة حصتها من المتجددة بين 1990 و2021 وخفضت " + down.length + " دولة " +
            "(مؤشر <code>EG.FEC.RNEW.ZS</code>). " + (up.length ? "الدول التي رفعت: " + up.join(t("، ", ", ")) + ". " : "") +
            (down.length ? "الدول التي خفضت: " + down.join(t("، ", ", ")) + ". " : "") +
            "التغير في الحصة لا يقيس مقدار الطاقة المتجددة المطلقة، بل نسبتها من الاستهلاك النهائي.",
            "Between 1990 and 2021, " + up.length + " countries raised their renewable share and " + down.length + " cut it " +
            "(indicator <code>EG.FEC.RNEW.ZS</code>). " + (up.length ? "Raising: " + up.join(", ") + ". " : "") +
            (down.length ? "Cutting: " + down.join(", ") + ". " : "") +
            "A change in share does not measure the absolute amount of renewable energy, only its proportion of final energy.")
    };
  }});

ANA.push({n: 49, sec: "ren", c: "missing", inds: [REN], cty: "EGY",
  t: ["آخر سنة تنشرها السلسلة", "The last year the series publishes"],
  s: ["أين تنتهي كل سلسلة، وماذا يعني ذلك لأي حكم على 2024.", "Where each series ends, and what that means for any claim about 2024."],
  run: function () {
    var rows = [], ends = {};
    META.indicators.forEach(function (ind) {
      var last = lastY(ind.code, "EGY");
      ends[last] = (ends[last] || 0) + 1;
      rows.push([{raw: esc(iName(ind.code))}, {raw: "<code>" + ind.code + "</code>"}, {n: last || "—"},
                 {n: last === META.year_max ? t("نعم", "yes") : t("لا", "no")}]);
    });
    return {
      html: tbl([t("المؤشر", "Indicator"), t("الكود", "Code"), t("آخر سنة لمصر", "Last year for Egypt"), t("تصل إلى 2024؟", "Reaches 2024?")], rows),
      cn: t("ليست كل المؤشرات تصل إلى 2024: مؤشر الطاقة المتجددة ينتهي في 2021، والمياه في 2022، والباقي في 2024 (لمصر). " +
            "لذلك أي حكم على «حصة المتجددة اليوم» لا يمكن أن يستند إلى هذه البيانات؛ التحليل يذكر آخر سنة متاحة ولا يمدّ السلسلة.",
            "Not every indicator reaches 2024: the renewable indicator ends in 2021 and freshwater in 2022, while the rest reach 2024 for Egypt. " +
            "So any claim about \"the renewable share today\" cannot rest on this data; the analysis names the last available year and never extends a series.")
    };
  }});

ANA.push({n: 50, sec: "ren", c: "growth", inds: [REN], cty: "EGY",
  t: ["اتجاه حصة المتجددة بالنقاط لكل عقد", "The renewable share trend in points per decade"],
  s: ["ميل خط مستقيم يمر بأقرب مسافة من كل نقاط السلسلة.", "The slope of the straight line closest to all points in the series."],
  run: function () {
    var pts = points(REN, "EGY"), n = pts.length;
    var sx = 0, sy = 0, sxy = 0, sxx = 0;
    pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxy += p[0] * p[1]; sxx += p[0] * p[0]; });
    var slope = (n * sxy - sx * sy) / (n * sxx - sx * sx);
    var perDec = slope * 10;
    var first = pts[0], last = pts[pts.length - 1];
    return {
      html: figs([[t("الميل لكل سنة", "Slope per year"), fmt(slope, 3), t("نقطة", "pp"), "OLS على 1990–2021"],
                  [t("الميل لكل عقد", "Slope per decade"), fmt(perDec, 2), t("نقطة", "pp"), "الميل × 10"],
                  [t("من القيمة", "From"), fmt(first[1], 1) + "%", "", "EG.FEC.RNEW.ZS · " + first[0]],
                  [t("إلى القيمة", "To"), fmt(last[1], 1) + "%", "", "EG.FEC.RNEW.ZS · " + last[0]]]),
      f: "slope = (n*sum(xy) - sum(x)*sum(y)) / (n*sum(x^2) - sum(x)^2)\nper_decade = slope * 10",
      as: t("الميل خط مستقيم تقريبي على سلسلة متعرجة؛ لا يعني أن التغير كان منتظماً كل سنة.", "The slope is a single straight line fitted to a jagged series; it does not mean the change was even each year."),
      cn: t("ميل الخط المستقيم على سلسلة حصة المتجددة المصرية " + fmt(perDec, 2) + " نقطة مئوية لكل عقد بين 1990 و2021 (مؤشر <code>EG.FEC.RNEW.ZS</code>)، " +
            "أي اتجاه هابط. الميل يصف الاتجاه العام فقط، وليس تنبؤاً بما سيحدث بعد 2021.",
            "The straight-line slope of Egypt's renewable share is " + fmt(perDec, 2) + " percentage points per decade between 1990 and 2021 (indicator <code>EG.FEC.RNEW.ZS</code>), " +
            "a downward trend. The slope describes the overall direction only; it is not a prediction beyond 2021.")
    };
  }});
