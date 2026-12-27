/* ---- Section 3: income per person (21–30) ---- */
sec("inc", "الدخل للفرد", "Income per person");
var GDP = "NY.GDP.PCAP.CD", LE = "SP.DYN.LE00.IN";

ANA.push({n: 21, sec: "inc", c: "growth", inds: [GDP], cty: "EGY",
  t: ["الناتج المحلي للفرد في مصر", "Egypt's income per person"],
  s: ["من 1990 إلى 2024 بالدولار الجاري، والزيادة والنمو السنوي المركب.", "1990 to 2024 in current dollars, with the increase and the compound rate."],
  run: function () {
    var c = chg(GDP, "EGY", 1990, 2024);
    if (!c.ok) return noData("لا توجد بيانات.", "No data.");
    return {
      html: figs([[t("1990", "1990"), fmt(c.a, 0), t("دولار", "US$"), "NY.GDP.PCAP.CD · 1990"],
                  [t("2024", "2024"), fmt(c.b, 0), t("دولار", "US$"), "NY.GDP.PCAP.CD · 2024"],
                  [t("الزيادة", "Increase"), fmt(c.d, 0), t("دولار", "US$"), "2024 − 1990"],
                  [t("النمو السنوي المركب", "Compound yearly growth"), fmt(c.cagr, 2) + "%", t("سنوياً", "per year"), "(" + fmt(c.b / c.a, 2) + ")^(1/" + c.n + ") − 1"]]),
      f: "cagr = (gdp_pc(2024) / gdp_pc(1990))^(1/34) - 1",
      as: t("القيم بالدولار الجاري، أي بالأسعار السارية في كل سنة؛ فهي لا تعزل أثر تغيّر الأسعار (انظر التحليل 22).", "Figures are current US$, meaning prices as they stood in each year; they do not separate the effect of price change (see analysis 22)."),
      cn: t("ارتفع الناتج المحلي للفرد في مصر من " + fmt(c.a, 0) + " دولار في " + c.y0 + " إلى " + fmt(c.b, 0) + " دولار في " + c.y1 +
            " (مؤشر <code>NY.GDP.PCAP.CD</code>)، أي نمو سنوي مركب نحو " + fmt(c.cagr, 2) + "%. هذا الرقم بالأسعار الجارية ولا يعني أن القوة الشرائية زادت بالنفس المقدار.",
            "Egypt's income per person rose from $" + fmt(c.a, 0) + " in " + c.y0 + " to $" + fmt(c.b, 0) + " in " + c.y1 +
            " (indicator <code>NY.GDP.PCAP.CD</code>), a compound rate of about " + fmt(c.cagr, 2) + "% a year. The figure is in current prices and does not mean purchasing power rose by the same amount.")
    };
  }});

ANA.push({n: 22, sec: "inc", c: "limit", inds: [GDP], cty: "EGY",
  t: ["ما لا يقوله الدولار الجاري", "What current dollars cannot tell you"],
  s: ["المؤشر يخلط تغير الأسعار بتغير الإنتاج، ولا يفصلهما.", "The indicator mixes price change with volume change and does not separate them."],
  run: function () {
    var hi = null, lo = null;
    points(GDP, "EGY").forEach(function (p) {
      if (!hi || p[1] > hi[1]) hi = p;
      if (!lo || p[1] < lo[1]) lo = p;
    });
    var y22 = val(GDP, "EGY", 2022), y23 = val(GDP, "EGY", 2023), y24 = val(GDP, "EGY", 2024);
    return {
      html: figs([[t("أعلى قيمة", "Highest"), fmt(hi[1], 0), t("دولار", "US$"), "NY.GDP.PCAP.CD · " + hi[0]],
                  [t("أدنى قيمة", "Lowest"), fmt(lo[1], 0), t("دولار", "US$"), "NY.GDP.PCAP.CD · " + lo[0]],
                  [t("2022", "2022"), fmt(y22, 0), t("دولار", "US$"), "NY.GDP.PCAP.CD · 2022"],
                  [t("2024", "2024"), fmt(y24, 0), t("دولار", "US$"), "NY.GDP.PCAP.CD · 2024"]]),
      f: "current US$ = output in local currency / exchange rate / population\n(price change and exchange-rate change are inside the number)",
      as: t("لا يوجد في هذه اللقطة مؤشر بالقيم الثابتة ولا معامل تحويل للقوة الشرائية، فالتحليل لا يستطيع فصل النمو الحقيقي عن التضخم أو تغير سعر الصرف.", "This snapshot holds no constant-price series and no purchasing-power conversion, so the analysis cannot separate real growth from inflation or exchange-rate movement."),
      cn: t("المؤشر بالدولار الجاري، وفيه سقوط من " + fmt(y22, 0) + " دولار في 2022 إلى " + fmt(y24, 0) + " دولار في 2024 (مؤشر <code>NY.GDP.PCAP.CD</code>). " +
            "هذا السقوط قد يكون تغير سعر صرف أو تضخماً أو تراجعاً حقيقياً، أو مزيجاً منها، والبيانات المتاحة هنا لا تسمح بالتفريق. " +
            "لذلك لا يستنتج التحليل أن مستوى المعيشة نفسه تغير بهذه النسبة.",
            "The series is in current dollars and shows a fall from $" + fmt(y22, 0) + " in 2022 to $" + fmt(y24, 0) + " in 2024 (indicator <code>NY.GDP.PCAP.CD</code>). " +
            "That fall could be an exchange-rate move, inflation, a real decline, or a mix, and the data available here cannot separate them. " +
            "So the analysis does not conclude that living standards themselves changed by that amount.")
    };
  }});

ANA.push({n: 23, sec: "inc", c: "gap", inds: [GDP], cty: "EGY",
  t: ["دخل مصر مقابل كل دولة في آخر سنة", "Egypt's income against each country, latest year"],
  s: ["الفرق بالدولار، ونسبة مصر من رقم كل دولة.", "The gap in dollars, and Egypt's figure as a share of each country's."],
  run: function () {
    var e = latestOf(GDP, "EGY"), rows = [];
    ALLC.forEach(function (c) {
      if (c === "EGY") return;
      var l = latestOf(GDP, c);
      if (!e || !l) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      rows.push([{raw: cy(c)}, {n: fmt(l.v, 0) + " (" + l.y + ")"}, {n: fmt(e.v - l.v, 0)}, {n: fmt(e.v / l.v * 100, 1) + "%"}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("الناتج للفرد (NY.GDP.PCAP.CD)", "Income per person (NY.GDP.PCAP.CD)"),
                 t("الفرق عن مصر", "Gap to Egypt"), t("مصر كنسبة منها", "Egypt as a share")], rows),
      f: "gap = gdp_pc(EGY) - gdp_pc(country)\nshare = gdp_pc(EGY) / gdp_pc(country)",
      cn: t("في آخر سنة متاحة لمصر (" + e.y + "، " + fmt(e.v, 0) + " دولار، مؤشر <code>NY.GDP.PCAP.CD</code>) كان رقم مصر أقل من رقم كل دولة مقارنة. " +
            "النسبة المئوية في العمود الأخير تقول كم تساوي مصر من رقم الدولة، والفرق بالدولار يقول كم دولاراً يفصل بينهما.",
            "In Egypt's latest available year (" + e.y + ", $" + fmt(e.v, 0) + ", indicator <code>NY.GDP.PCAP.CD</code>) its figure was below every comparator. " +
            "The percentage in the last column says what Egypt equals as a share of each country; the dollar gap says how many dollars separate them.")
    };
  }});

ANA.push({n: 24, sec: "inc", c: "gap", inds: [GDP], cty: "EGY",
  t: ["هل اقتربت مصر أم ابتعدت؟", "Did Egypt close the distance or fall behind?"],
  s: ["نسبة مصر من رقم كل دولة في 1990 وفي 2024.", "Egypt as a share of each country in 1990 and in 2024."],
  run: function () {
    var rows = [], narrowed = 0, widened = 0;
    ALLC.forEach(function (c) {
      if (c === "EGY") return;
      var a = val(GDP, "EGY", 1990), b = val(GDP, c, 1990), x = val(GDP, "EGY", 2024), y = val(GDP, c, 2024);
      if (a === null || b === null || x === null || y === null) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      var s0 = a / b * 100, s1 = x / y * 100, d = s1 - s0;
      if (d > 0) narrowed++; else widened++;
      rows.push([{raw: cy(c)}, {n: fmt(s0, 1) + "%"}, {n: fmt(s1, 1) + "%"}, {n: (d > 0 ? "+" : "") + fmt(d, 1)}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("مصر منها 1990", "Egypt as a share, 1990"),
                 t("مصر منها 2024", "Egypt as a share, 2024"), t("التغير (نقطة)", "Change (pp)")], rows,
                t("كل الأرقام من <code>NY.GDP.PCAP.CD</code> في سنتي 1990 و2024.", "All figures from <code>NY.GDP.PCAP.CD</code> at 1990 and 2024.")),
      f: "share(y) = gdp_pc(EGY, y) / gdp_pc(country, y) * 100\nchange = share(2024) - share(1990)",
      cn: t("بين 1990 و2024 ارتفعت نسبة مصر إلى " + narrowed + " من الدول المقارنة الخمس، وانخفضت إلى " + widened + " منها (مؤشر <code>NY.GDP.PCAP.CD</code>). " +
            "ارتفاع النسبة يعني أن الفجوة ضاقت لصالح مصر، وانخفاضها يعني أنها اتسعت. القيم بالدولار الجاري، فأثر الأسعار وسعر الصرف داخل الأرقام.",
            "Between 1990 and 2024 Egypt's share rose against " + narrowed + " of the five comparators and fell against " + widened + " (indicator <code>NY.GDP.PCAP.CD</code>). " +
            "A higher share means the gap narrowed in Egypt's favour; a lower one means it widened. Values are current dollars, so price and exchange-rate effects sit inside the numbers.")
    };
  }});

ANA.push({n: 25, sec: "inc", c: "growth", inds: [GDP], cty: "EGY",
  t: ["معدل النمو السنوي المركب لكل دولة", "Compound growth rate for each country"],
  s: ["مقارنة سرعة النمو لا مستوى الرقم.", "Comparing the speed of growth, not the level."],
  run: function () {
    var rows = [], best = null, worst = null;
    ALLC.forEach(function (c) {
      var ch = chg(GDP, c, 1990, 2024);
      if (!ch.ok || ch.cagr === null) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      if (!best || ch.cagr > best.cagr) best = {c: c, cagr: ch.cagr};
      if (!worst || ch.cagr < worst.cagr) worst = {c: c, cagr: ch.cagr};
      rows.push([{raw: cy(c)}, {n: fmt(ch.a, 0)}, {n: fmt(ch.b, 0)}, {n: fmt(ch.cagr, 2) + "%"}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("1990 (NY.GDP.PCAP.CD)", "1990 (NY.GDP.PCAP.CD)"),
                 t("2024", "2024"), t("النمو السنوي المركب", "Compound growth")], rows),
      f: "cagr(c) = (gdp_pc(c,2024) / gdp_pc(c,1990))^(1/34) - 1",
      cn: t("أسرع نمو بين الست كان في " + cy(best.c) + " بمعدل " + fmt(best.cagr, 2) + "% سنوياً، وأبطأه في " + cy(worst.c) + " بمعدل " + fmt(worst.cagr, 2) +
            "% (مؤشر <code>NY.GDP.PCAP.CD</code>، 1990→2024، بالدولار الجاري). النمو المركب يقيس التغير في الرقم لا في القوة الشرائية.",
            "The fastest growth among the six was " + cy(best.c) + " at " + fmt(best.cagr, 2) + "% a year and the slowest " + cy(worst.c) + " at " + fmt(worst.cagr, 2) +
            "% (indicator <code>NY.GDP.PCAP.CD</code>, 1990→2024, current dollars). Compound growth measures change in the figure, not in purchasing power.")
    };
  }});

ANA.push({n: 26, sec: "inc", c: "decade", inds: [GDP], cty: "EGY",
  t: ["الدخل للفرد عقداً بعقد في مصر", "Egypt's income per person by decade"],
  s: ["قيمة الرقم في بداية كل عقد ونهايته، والتغير بينهما.", "The figure at the start and end of each decade, and the change."],
  run: function () {
    var cuts = [1990, 2000, 2010, 2020, 2024], rows = [];
    for (var i = 0; i < cuts.length - 1; i++) {
      var a = val(GDP, "EGY", cuts[i]), b = val(GDP, "EGY", cuts[i + 1]);
      if (a === null || b === null) continue;
      rows.push([{n: cuts[i] + "–" + cuts[i + 1]}, {n: fmt(a, 0)}, {n: fmt(b, 0)}, {n: fmt(b - a, 0)}, {n: fmt((b / a - 1) * 100, 1) + "%"}]);
    }
    return {
      html: tbl([t("الفترة", "Period"), t("البداية", "Start"), t("النهاية", "End"), t("التغير", "Change"), t("نسبة التغير", "Change %")], rows,
                t("مؤشر <code>NY.GDP.PCAP.CD</code> في سنتي طرفي كل فترة.", "Indicator <code>NY.GDP.PCAP.CD</code> at each period's two end years.")),
      cn: t("أكبر نسبة تغير في عقد واحد كانت في الفترة " + rows[0][0].n + " بنسبة " + rows[0][4].n + "، وأصغرها في " + rows[rows.length - 1][0].n + " بنسبة " + rows[rows.length - 1][4].n +
            " (مؤشر <code>NY.GDP.PCAP.CD</code>). الفترة الأخيرة أقصر من عقد، فالنسبة فيها ليست لعقد كامل.",
            "The largest change over one period was " + rows[0][0].n + " at " + rows[0][4].n + ", the smallest " + rows[rows.length - 1][0].n + " at " + rows[rows.length - 1][4].n +
            " (indicator <code>NY.GDP.PCAP.CD</code>). The last period is shorter than a decade, so its percentage is not a full-decade figure.")
    };
  }});

ANA.push({n: 27, sec: "inc", c: "growth", inds: [GDP], cty: "EGY",
  t: ["قمة الدخل وقاعه وأين نحن الآن", "Income peak, trough and where it stands now"],
  s: ["أعلى قيمة وأدنى قيمة وسنتهما، وآخر قيمة.", "The highest and lowest values with their years, and the latest value."],
  run: function () {
    var pts = points(GDP, "EGY"), hi = pts[0], lo = pts[0];
    pts.forEach(function (p) { if (p[1] > hi[1]) hi = p; if (p[1] < lo[1]) lo = p; });
    var last = pts[pts.length - 1];
    return {
      html: figs([[t("أعلى قيمة", "Highest"), fmt(hi[1], 0), t("دولار", "US$"), "NY.GDP.PCAP.CD · " + hi[0]],
                  [t("أدنى قيمة", "Lowest"), fmt(lo[1], 0), t("دولار", "US$"), "NY.GDP.PCAP.CD · " + lo[0]],
                  [t("آخر قيمة", "Latest"), fmt(last[1], 0), t("دولار", "US$"), "NY.GDP.PCAP.CD · " + last[0]],
                  [t("النزول من القمة", "Below the peak"), fmt((last[1] / hi[1] - 1) * 100, 1) + "%", "", hi[0] + " → " + last[0]]]),
      f: "decline_from_peak = latest / peak - 1",
      cn: t("أعلى قيمة سجلها المؤشر لمصر " + fmt(hi[1], 0) + " دولار في " + hi[0] + "، وآخر قيمة " + fmt(last[1], 0) + " دولار في " + last[0] +
            " (مؤشر <code>NY.GDP.PCAP.CD</code>)، أي أن آخر رقم أقل من القمة بنحو " + fmt((last[1] / hi[1] - 1) * 100, 1) + "%. " +
            "هذه مقارنة بين رقمين منشورين، وليست حكماً على مستوى المعيشة.",
            "Egypt's highest figure was $" + fmt(hi[1], 0) + " in " + hi[0] + " and the latest is $" + fmt(last[1], 0) + " in " + last[0] +
            " (indicator <code>NY.GDP.PCAP.CD</code>), about " + fmt((last[1] / hi[1] - 1) * 100, 1) + "% below the peak. " +
            "That compares two published figures; it is not a verdict on living standards.")
    };
  }});

ANA.push({n: 28, sec: "inc", c: "growth", inds: [GDP], cty: "EGY",
  t: ["سنوات هبوط الدخل للفرد", "Years the income figure fell"],
  s: ["كل سنة كانت أقل من السنة التي قبلها، وكم كانت.", "Every year lower than the one before it, and by how much."],
  run: function () {
    var pts = points(GDP, "EGY"), rows = [];
    for (var i = 1; i < pts.length; i++) {
      if (pts[i][1] < pts[i - 1][1]) {
        rows.push([{n: pts[i][0]}, {n: fmt(pts[i - 1][1], 0)}, {n: fmt(pts[i][1], 0)}, {n: fmt(pts[i][1] - pts[i - 1][1], 0)},
                   {n: fmt((pts[i][1] / pts[i - 1][1] - 1) * 100, 1) + "%"}]);
      }
    }
    return {
      html: rows.length ? tbl([t("السنة", "Year"), t("السنة السابقة", "Previous"), t("القيمة", "Value"), t("التغير", "Change"), t("النسبة", "%")], rows,
                t("مؤشر <code>NY.GDP.PCAP.CD</code>، كل الأرقام بالدولار الجاري.", "Indicator <code>NY.GDP.PCAP.CD</code>, all figures in current dollars."))
              : '<div class="note">' + t("لا توجد سنة هبوط في هذه السلسلة.", "No year in this series fell.") + "</div>",
      f: "declines = [year : value(year) < value(year-1)]",
      cn: t("انخفض الرقم في " + rows.length + " سنة من أصل " + (points(GDP, "EGY").length - 1) + " تغير سنوي بين 1990 و2024 (مؤشر <code>NY.GDP.PCAP.CD</code>). " +
            "أكبر هبوط سنوي كان في " + (rows.length ? (function () { var w = rows[0]; rows.forEach(function (r) { if (Number(r[3].n.replace(/,/g, "")) < Number(w[3].n.replace(/,/g, ""))) w = r; }); return w[0].n; })() : "—") +
            ". هذا يصف السنوات فقط؛ الأرقام بالدولار الجاري وقد يعود جزء من الهبوط إلى سعر الصرف أو الأسعار.",
            "The figure fell in " + rows.length + " of the " + (points(GDP, "EGY").length - 1) + " year-on-year moves between 1990 and 2024 (indicator <code>NY.GDP.PCAP.CD</code>). " +
            "The largest single-year fall was in " + (rows.length ? (function () { var w = rows[0]; rows.forEach(function (r) { if (Number(r[3].n.replace(/,/g, "")) < Number(w[3].n.replace(/,/g, ""))) w = r; }); return w[0].n; })() : "—") +
            ". This describes the years only; figures are current dollars, so part of any fall can be exchange rate or prices.")
    };
  }});

ANA.push({n: 29, sec: "inc", c: "rank", inds: [GDP], cty: "EGY",
  t: ["ترتيب مصر في الدخل للفرد: 1990 و2024", "Egypt's income rank: 1990 and 2024"],
  s: ["الترتيب بين الست في السنتين، وهل تغير.", "Rank among the six in each year, and whether it moved."],
  run: function () {
    var r0 = rankOf(GDP, "EGY", 1990), r1 = rankOf(GDP, "EGY", 2024);
    var t0 = rankAt(GDP, 1990), t1 = rankAt(GDP, 2024);
    var rows = [];
    for (var i = 0; i < Math.max(t0.length, t1.length); i++) {
      rows.push([{n: i + 1}, {raw: t0[i] ? cy(t0[i].c) + " · " + fmt(t0[i].v, 0) : "—"}, {raw: t1[i] ? cy(t1[i].c) + " · " + fmt(t1[i].v, 0) : "—"}]);
    }
    return {
      html: tbl([t("الترتيب", "Rank"), t("1990 (NY.GDP.PCAP.CD)", "1990 (NY.GDP.PCAP.CD)"), t("2024 (NY.GDP.PCAP.CD)", "2024 (NY.GDP.PCAP.CD)")], rows),
      f: "rank(y) = position of country among six by gdp_pc(y), highest first",
      cn: t("كان ترتيب مصر " + r0 + " من 6 في 1990 و" + r1 + " من 6 في 2024 (مؤشر <code>NY.GDP.PCAP.CD</code>)، " +
            (r1 === r0 ? "أي أنه لم يتغير." : (r1 < r0 ? "أي أنها تقدمت مرتبة." : "أي أنها تراجعت مرتبة.")) +
            " الترتيب بين ست دول فقط، ولا يعني موقعاً عالمياً.",
            "Egypt ranked " + r0 + " of 6 in 1990 and " + r1 + " of 6 in 2024 (indicator <code>NY.GDP.PCAP.CD</code>), " +
            (r1 === r0 ? "so the rank did not change." : (r1 < r0 ? "a move up." : "a move down.")) +
            " This is a rank among six countries only, not a world position.")
    };
  }});

ANA.push({n: 30, sec: "inc", c: "corr", inds: [GDP, LE], cty: "EGY",
  t: ["الدخل للفرد ومتوسط العمر", "Income per person and life expectancy"],
  s: ["هل الدول الأعلى دخلاً هي الأعلى عمراً بين الست؟", "Are the richer of the six also the longer-lived?"],
  run: function () {
    var rows = [], pairs = [], odd = null;
    ALLC.forEach(function (c) {
      var g = latestOf(GDP, c), l = latestOf(LE, c);
      if (!g || !l) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}]); return; }
      pairs.push([g.v, l.v]);
      rows.push([{raw: cy(c)}, {n: fmt(g.v, 0) + " (" + g.y + ")"}, {n: fmt(l.v, 1) + " (" + l.y + ")"}]);
    });
    var rho = spearman(pairs);
    ALLC.forEach(function (c) {
      var a = rankOf(GDP, c, 2024), b = rankOf(LE, c, 2024);
      if (a < 1 || b < 1) return;
      if (!odd || Math.abs(a - b) > Math.abs(odd.inc - odd.life)) odd = {c: c, inc: a, life: b};
    });
    return {
      html: tbl([t("الدولة", "Country"), t("الدخل للفرد (NY.GDP.PCAP.CD)", "Income per person (NY.GDP.PCAP.CD)"),
                 t("متوسط العمر (SP.DYN.LE00.IN)", "Life expectancy (SP.DYN.LE00.IN)")], rows) +
            figs([[t("ارتباط الرتب", "Rank correlation"), fmt(rho, 2), "", t("ست نقاط فقط", "six points only")]]),
      f: "rho = rank correlation of gdp_pc and life_expectancy across the six",
      cn: t("ارتباط الرتب بين الدخل للفرد ومتوسط العمر هو " + fmt(rho, 2) + "، أي اتفاق " + strength(rho) + " في الترتيب بين الست. " +
            "لكن الاتفاق ليس كاملاً: " + cy(odd.c) + " ترتيبها " + odd.inc + " في الدخل و" + odd.life + " في متوسط العمر (مؤشرا <code>NY.GDP.PCAP.CD</code> و<code>SP.DYN.LE00.IN</code>). " +
            "هذا تزامن في ست دول فقط، ولا يقول التحليل إن الدخل سبب طول العمر: الصحة والتعليم والغذاء والمياه عوامل لم تُقس هنا.",
            "The rank correlation between income per person and life expectancy is " + fmt(rho, 2) + ", a " + strength(rho) + " agreement in ordering across the six. " +
            "It is not a perfect match: " + cy(odd.c) + " ranks " + odd.inc + " on income and " + odd.life + " on life expectancy (indicators <code>NY.GDP.PCAP.CD</code> and <code>SP.DYN.LE00.IN</code>). " +
            "This is co-movement across six countries only; the analysis does not claim income causes longevity, since health, education, food and water are not measured here.")
    };
  }});
