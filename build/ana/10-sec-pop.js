/* ---- Section 1: Egypt, the population base (1–10) ---- */
sec("pop", "سكان مصر: الأساس", "Egypt: the population base");
var POPC = "SP.POP.TOTL", GRW = "SP.POP.GROW", URB = "SP.URB.TOTL.IN.ZS";

ANA.push({n: 1, sec: "pop", c: "growth", inds: [POPC], cty: "EGY",
  t: ["عدد السكان من 1990 إلى 2024", "Population from 1990 to 2024"],
  s: ["الرقم الأول والأخير، وكم نسمة أُضيفت في الطريق.", "The first and last figure, and how many people were added on the way."],
  run: function () {
    var c = chg(POPC, "EGY", 1990, 2024);
    if (!c.ok) return noData("لا توجد بيانات سكان لمصر.", "No population data for Egypt.");
    return {
      html: figs([[t("السكان في 1990", "Population 1990"), fmt(c.a, 0), t("نسمة", "people"), "SP.POP.TOTL · 1990"],
                  [t("السكان في 2024", "Population 2024"), fmt(c.b, 0), t("نسمة", "people"), "SP.POP.TOTL · 2024"],
                  [t("الزيادة", "Increase"), fmt(c.d, 0), t("نسمة", "people"), "2024 − 1990"],
                  [t("العدد تضاعف", "Multiplier"), fmt(c.b / c.a, 2) + "×", "", "SP.POP.TOTL"]]),
      f: "added = population(2024) - population(1990)\nmultiple = population(2024) / population(1990)",
      as: t("السكان كما ينشرها البنك الدولي (مؤشر <code>SP.POP.TOTL</code>)، بلا أي تعديل من البرنامج.", "Population exactly as the World Bank publishes it (indicator <code>SP.POP.TOTL</code>), with no adjustment by this app."),
      cn: t("زاد عدد سكان مصر من " + fmt(c.a, 0) + " نسمة (مؤشر <code>SP.POP.TOTL</code>، سنة " + c.y0 + ") إلى " + fmt(c.b, 0) +
            " نسمة (نفس المؤشر، سنة " + c.y1 + "). أي " + fmt(c.d, 0) + " نسمة إضافية في " + c.n + " سنة، والعدد الحالي نحو " +
            fmt(c.b / c.a, 2) + " ضعف ما كان عليه.",
            "Egypt's population rose from " + fmt(c.a, 0) + " (indicator <code>SP.POP.TOTL</code>, " + c.y0 + ") to " + fmt(c.b, 0) +
            " (same indicator, " + c.y1 + "). That is " + fmt(c.d, 0) + " more people over " + c.n + " years, and today's number is about " +
            fmt(c.b / c.a, 2) + " times the 1990 figure.")
    };
  }});

ANA.push({n: 2, sec: "pop", c: "growth", inds: [POPC], cty: "EGY",
  t: ["متوسط الزيادة السنوية", "The average yearly addition"],
  s: ["توزيع الزيادة الكلية على عدد السنوات.", "Spreading the total increase across the years."],
  run: function () {
    var c = chg(POPC, "EGY", 1990, 2024);
    if (!c.ok) return noData("لا توجد بيانات سكان لمصر.", "No population data for Egypt.");
    var perY = c.d / c.n;
    return {
      html: figs([[t("الزيادة الكلية", "Total increase"), fmt(c.d, 0), t("نسمة", "people"), "SP.POP.TOTL · 1990→2024"],
                  [t("عدد السنوات", "Years"), fmt(c.n, 0), "", "1990–2024"],
                  [t("المتوسط في السنة", "Average per year"), fmt(perY, 0), t("نسمة/سنة", "people/yr"), t("الزيادة ÷ السنوات", "increase ÷ years")],
                  [t("أي في اليوم", "Which is per day"), fmt(perY / 365, 0), t("نسمة/يوم", "people/day"), t("المتوسط ÷ 365", "average ÷ 365")]]),
      f: "average_per_year = (population(2024) - population(1990)) / 34\nper_day = average_per_year / 365",
      as: t("هذا متوسط حسابي؛ التوزيع الفعلي بين السنوات غير متساوٍ، والتحليل 5 يعرضه عقداً بعقد.", "This is an arithmetic average; the actual spread across years is uneven, and analysis 5 shows it decade by decade."),
      cn: t("المتوسط " + fmt(perY, 0) + " نسمة كل سنة بين " + c.y0 + " و" + c.y1 + " (من <code>SP.POP.TOTL</code>)، أي نحو " +
            fmt(perY / 365, 0) + " نسمة في اليوم. المتوسط يخفي التفاوت بين السنوات ولا يقول شيئاً عن سرعة النمو نفسها.",
            "That averages " + fmt(perY, 0) + " people a year between " + c.y0 + " and " + c.y1 + " (from <code>SP.POP.TOTL</code>), about " +
            fmt(perY / 365, 0) + " a day. An average hides how uneven the years were, and says nothing about the growth rate itself.")
    };
  }});

ANA.push({n: 3, sec: "pop", c: "doubling", inds: [GRW], cty: "EGY",
  t: ["زمن تضاعف السكان بالمعدل الحالي", "Doubling time at today's growth rate"],
  s: ["كم سنة يحتاج السكان ليتضاعفوا لو بقي معدل النمو كما هو.", "How long the population needs to double if the growth rate stayed put."],
  run: function () {
    var l = latestOf(GRW, "EGY");
    if (!l) return noData("لا يوجد معدل نمو سكاني لمصر.", "No population growth rate for Egypt.");
    var d = dbl(l.v);
    return {
      html: figs([[t("معدل النمو", "Growth rate"), fmt(l.v, 2) + "%", t("سنوياً", "per year"), "SP.POP.GROW · " + l.y],
                  [t("زمن التضاعف", "Doubling time"), fmt(d, 1), t("سنة", "years"), "ln(2) / ln(1+g)"]]),
      f: "doubling_years = ln(2) / ln(1 + growth_rate/100)\n               = ln(2) / ln(1 + " + fmt(l.v, 2) + "/100) = " + fmt(d, 1),
      as: t("الافتراض أن المعدل يبقى ثابتاً كل سنة حتى التضاعف، وهو ما لم يحدث في الماضي (انظر التحليل 4).", "The assumption is that the rate stays fixed every year until the doubling, which has not been the case in the past (see analysis 4)."),
      cn: t("بمعدل النمو المقاس في سنة " + l.y + " (" + fmt(l.v, 2) + "%، مؤشر <code>SP.POP.GROW</code>)، يحتاج السكان نحو " +
            fmt(d, 1) + " سنة ليتضاعفوا. هذا حساب شرطي على ثبات المعدل، وليس توقعاً.",
            "At the growth rate measured in " + l.y + " (" + fmt(l.v, 2) + "%, indicator <code>SP.POP.GROW</code>), the population would need about " +
            fmt(d, 1) + " years to double. That is arithmetic conditional on the rate holding, not a forecast.")
    };
  }});

ANA.push({n: 4, sec: "pop", c: "growth", inds: [GRW], cty: "EGY",
  t: ["أعلى معدل نمو وأدنى معدل", "Highest and lowest growth rate"],
  s: ["أين كانت القمة وأين كانت القاع، وأين المعدل الآن بينهما.", "Where the peak and the trough were, and where the rate sits now."],
  run: function () {
    var pts = points(GRW, "EGY"), hi = pts[0], lo = pts[0];
    pts.forEach(function (p) { if (p[1] > hi[1]) hi = p; if (p[1] < lo[1]) lo = p; });
    var last = pts[pts.length - 1];
    return {
      html: figs([[t("أعلى معدل", "Highest"), fmt(hi[1], 2) + "%", "", "SP.POP.GROW · " + hi[0]],
                  [t("أدنى معدل", "Lowest"), fmt(lo[1], 2) + "%", "", "SP.POP.GROW · " + lo[0]],
                  [t("آخر معدل", "Latest"), fmt(last[1], 2) + "%", "", "SP.POP.GROW · " + last[0]],
                  [t("الفرق بين القمة والقاع", "Peak to trough"), fmt(hi[1] - lo[1], 2), t("نقطة مئوية", "pp"), hi[0] + " → " + lo[0]]]),
      f: "range = max(growth) - min(growth)  over 1990..2024",
      cn: t("تحرك معدل النمو السكاني في مصر بين " + fmt(lo[1], 2) + "% (" + lo[0] + ") و" + fmt(hi[1], 2) + "% (" + hi[0] + ")، وهو في " +
            last[0] + " عند " + fmt(last[1], 2) + "% (مؤشر <code>SP.POP.GROW</code>). الفرق بين القمة والقاع " + fmt(hi[1] - lo[1], 2) +
            " نقطة مئوية، أي أن المعدل لم يكن ثابتاً عبر الفترة.",
            "Egypt's population growth rate ranged between " + fmt(lo[1], 2) + "% (" + lo[0] + ") and " + fmt(hi[1], 2) + "% (" + hi[0] + "), and stands at " +
            fmt(last[1], 2) + "% in " + last[0] + " (indicator <code>SP.POP.GROW</code>). The peak-to-trough span is " + fmt(hi[1] - lo[1], 2) +
            " percentage points, so the rate was not constant over the period.")
    };
  }});

ANA.push({n: 5, sec: "pop", c: "decade", inds: [POPC], cty: "EGY",
  t: ["الزيادة السكانية عقداً بعقد", "Population added decade by decade"],
  s: ["كم نسمة أُضيفت في كل عقد، وأي عقد كان الأكبر.", "How many people were added in each decade, and which decade added most."],
  run: function () {
    var cuts = [1990, 2000, 2010, 2020, 2024], rows = [], best = null;
    for (var i = 0; i < cuts.length - 1; i++) {
      var a = val(POPC, "EGY", cuts[i]), b = val(POPC, "EGY", cuts[i + 1]);
      if (a === null || b === null) continue;
      var d = b - a;
      if (!best || d > best.d) best = {y0: cuts[i], y1: cuts[i + 1], d: d};
      rows.push([{n: cuts[i] + "–" + cuts[i + 1]}, {n: fmt(a, 0)}, {n: fmt(b, 0)}, {n: fmt(d, 0)}, {n: fmt(d / (cuts[i + 1] - cuts[i]), 0)}]);
    }
    return {
      html: tbl([t("الفترة", "Period"), t("السكان في البداية", "Population at start"), t("السكان في النهاية", "Population at end"),
                 t("الزيادة", "Added"), t("المتوسط السنوي", "Per year")], rows,
                t("كل الأرقام من <code>SP.POP.TOTL</code> في سنتي طرفي كل فترة.", "All figures from <code>SP.POP.TOTL</code> at each period's two end years.")),
      f: "added(period) = population(end_year) - population(start_year)",
      cn: t("أكبر زيادة في عقد واحد كانت " + fmt(best.d, 0) + " نسمة بين " + best.y0 + " و" + best.y1 + " (من <code>SP.POP.TOTL</code>). الفترة الأخيرة " +
            cuts[3] + "–" + cuts[4] + " أقصر من عقد، فمقارنتها بالعقود الكاملة تحتاج قراءة متوسطها السنوي لا مجموعها.",
            "The largest single-decade increase was " + fmt(best.d, 0) + " people between " + best.y0 + " and " + best.y1 + " (from <code>SP.POP.TOTL</code>). The last period, " +
            cuts[3] + "–" + cuts[4] + ", is shorter than a decade, so it should be read by its yearly average rather than its total.")
    };
  }});

ANA.push({n: 6, sec: "pop", c: "corr", inds: [POPC, URB], cty: "EGY",
  t: ["السكان ونسبة سكان الحضر معاً", "Population and the urban share together"],
  s: ["هل تحرك المؤشران في اتجاه واحد أم متعاكس؟", "Did the two indicators move the same way or opposite ways?"],
  run: function () {
    var p = chg(POPC, "EGY", 1990, 2024), u = chg(URB, "EGY", 1990, 2024);
    if (!p.ok || !u.ok) return noData("ناقص بيانات لأحد المؤشرين.", "Data missing for one of the two indicators.");
    var dir = (p.d > 0 && u.d < 0) ? t("متعاكسان", "opposite") : (p.d > 0 && u.d > 0) ? t("في الاتجاه نفسه", "the same way") : t("مختلطان", "mixed");
    return {
      html: figs([[t("السكان 1990", "Population 1990"), fmt(p.a, 0), "", "SP.POP.TOTL · 1990"],
                  [t("السكان 2024", "Population 2024"), fmt(p.b, 0), "", "SP.POP.TOTL · 2024"],
                  [t("سكان الحضر 1990", "Urban share 1990"), fmt(u.a, 1) + "%", "", "SP.URB.TOTL.IN.ZS · 1990"],
                  [t("سكان الحضر 2024", "Urban share 2024"), fmt(u.b, 1) + "%", "", "SP.URB.TOTL.IN.ZS · 2024"]]),
      f: "direction = sign(population_change) vs sign(urban_share_change)",
      cn: t("بين " + p.y0 + " و" + p.y1 + " زاد السكان بمقدار " + fmt(p.d, 0) + " نسمة (<code>SP.POP.TOTL</code>) بينما تغيرت نسبة سكان الحضر " +
            fmt(u.d, 1) + " نقطة مئوية (<code>SP.URB.TOTL.IN.ZS</code>). أي أن المؤشرين تحركا في اتجاهين " + dir +
            ". هذا وصف لحركة متزامنة في الاتجاهين فقط، ولا يقول التحليل إن أحدهما سبب الآخر.",
            "Between " + p.y0 + " and " + p.y1 + " the population rose by " + fmt(p.d, 0) + " (<code>SP.POP.TOTL</code>) while the urban share changed by " +
            fmt(u.d, 1) + " percentage points (<code>SP.URB.TOTL.IN.ZS</code>). The two moved in " + dir +
            " directions. That describes co-movement only; the analysis does not claim one caused the other.")
    };
  }});

ANA.push({n: 7, sec: "pop", c: "percap", inds: [POPC, URB], cty: "EGY",
  t: ["عدد سكان الحضر بالعدد لا بالنسبة", "Urban population as a count, not a share"],
  s: ["النسبة مضروبة في الإجمالي تعطي عدداً يمكن مقارنته.", "The share times the total gives a count that can be compared."],
  run: function () {
    var r = [];
    [1990, 2000, 2010, 2024].forEach(function (y) {
      var p = val(POPC, "EGY", y), u = val(URB, "EGY", y);
      if (p !== null && u !== null) r.push({y: y, p: p, u: u, urban: p * u / 100});
    });
    if (!r.length) return noData("ناقص بيانات.", "Data missing.");
    var a = r[0], b = r[r.length - 1];
    return {
      html: tbl([t("السنة", "Year"), t("السكان (SP.POP.TOTL)", "Population (SP.POP.TOTL)"),
                 t("نسبة الحضر (SP.URB.TOTL.IN.ZS)", "Urban share (SP.URB.TOTL.IN.ZS)"),
                 t("سكان الحضر بالعدد", "Urban population")],
                r.map(function (x) { return [{n: x.y}, {n: fmt(x.p, 0)}, {n: fmt(x.u, 1) + "%"}, {n: fmt(x.urban, 0)}]; })),
      f: "urban_count(y) = population(y) * urban_share(y) / 100",
      as: t("العدد محسوب من مؤشرين منشورين، وليس مؤشراً ينشره البنك الدولي مباشرة.", "The count is computed from two published indicators; the Bank does not publish it directly."),
      cn: t("نسبة الحضر شبه ثابتة، لكن العدد نفسه كبر: من " + fmt(a.urban, 0) + " (" + a.y + ") إلى " + fmt(b.urban, 0) + " (" + b.y + ")، أي " +
            fmt(b.urban - a.urban, 0) + " نسمة إضافية في المدن. النسبة الواحدة لا تُظهر هذا الفرق.",
            "The urban share barely moved, but the count behind it grew: from " + fmt(a.urban, 0) + " (" + a.y + ") to " + fmt(b.urban, 0) + " (" + b.y + "), " +
            fmt(b.urban - a.urban, 0) + " more people in cities. A single percentage hides that.")
    };
  }});

ANA.push({n: 8, sec: "pop", c: "percap", inds: [POPC, URB], cty: "EGY",
  t: ["سكان الريف بالعدد", "Rural population as a count"],
  s: ["الباقي بعد سكان الحضر، في سنة البداية وسنة النهاية.", "The remainder after urban residents, at each end of the period."],
  run: function () {
    var r = [];
    [1990, 2024].forEach(function (y) {
      var p = val(POPC, "EGY", y), u = val(URB, "EGY", y);
      if (p !== null && u !== null) r.push({y: y, urban: p * u / 100, rural: p * (100 - u) / 100, share: u});
    });
    if (r.length < 2) return noData("ناقص بيانات.", "Data missing.");
    return {
      html: tbl([t("السنة", "Year"), t("سكان الحضر", "Urban"), t("سكان الريف", "Rural"),
                 t("نسبة الريف (SP.URB.TOTL.IN.ZS)", "Rural share (SP.URB.TOTL.IN.ZS)")],
                r.map(function (x) { return [{n: x.y}, {n: fmt(x.urban, 0)}, {n: fmt(x.rural, 0)}, {n: fmt(100 - x.share, 1) + "%"}]; })),
      f: "rural_count(y) = population(y) * (100 - urban_share(y)) / 100",
      as: t("التقسيم ثنائي (حضر/ريف) كما يعرّفه البنك الدولي في هذا المؤشر.", "The split is the two-way urban/rural split as this indicator defines it."),
      cn: t("سكان الريف بالعدد انتقلوا من " + fmt(r[0].rural, 0) + " في " + r[0].y + " إلى " + fmt(r[1].rural, 0) + " في " + r[1].y +
            " (محسوباً من <code>SP.POP.TOTL</code> و<code>SP.URB.TOTL.IN.ZS</code>). ارتفاع النسبة في المدن لا يعني انخفاض عدد سكان الريف، والرقم هنا يوضح ذلك.",
            "The rural count moved from " + fmt(r[0].rural, 0) + " in " + r[0].y + " to " + fmt(r[1].rural, 0) + " in " + r[1].y +
            " (computed from <code>SP.POP.TOTL</code> and <code>SP.URB.TOTL.IN.ZS</code>). A higher urban share does not mean fewer rural residents, and this figure shows that.")
    };
  }});

ANA.push({n: 9, sec: "pop", c: "index", inds: [POPC], cty: "EGY",
  t: ["السكان بمقياس 1990 = 100", "Population indexed to 1990 = 100"],
  s: ["كل سنة كنسبة من سنة البداية، لترى المسار كاملاً على مقياس واحد.", "Each year as a share of the base year, so the whole path reads on one scale."],
  run: function () {
    var base = val(POPC, "EGY", 1990), r = [];
    [1990, 1995, 2000, 2005, 2010, 2015, 2020, 2024].forEach(function (y) {
      var v = val(POPC, "EGY", y);
      if (v !== null && base) r.push([{n: y}, {n: fmt(v, 0)}, {n: fmt(v / base * 100, 1)}]);
    });
    if (!base) return noData("لا توجد بيانات.", "No data.");
    var lt = latestOf(POPC, "EGY");
    return {
      html: tbl([t("السنة", "Year"), t("السكان (SP.POP.TOTL)", "Population (SP.POP.TOTL)"),
                 t("المقياس (1990 = 100)", "Index (1990 = 100)")], r),
      f: "index(y) = population(y) / population(1990) * 100",
      cn: t("بلغ مقياس السكان " + fmt(lt.v / base * 100, 1) + " في " + lt.y + " (مؤشر <code>SP.POP.TOTL</code>، أساس 1990 = 100). " +
            "المقياس يصف النسبة إلى سنة البداية فقط، ولا يحمل معنى عن مستوى المعيشة أو الخدمات.",
            "The population index reached " + fmt(lt.v / base * 100, 1) + " in " + lt.y + " (indicator <code>SP.POP.TOTL</code>, 1990 = 100). " +
            "An index describes the ratio to the base year only; it says nothing about living standards or services.")
    };
  }});

ANA.push({n: 10, sec: "pop", c: "scenario", inds: [POPC, GRW], cty: "EGY",
  t: ["السكان في 2050 بمعدل نمو تختاره", "Population in 2050 at a growth rate you choose"],
  s: ["محاكاة تفاعلية: آخر رقم مقاس، مضروباً في افتراضك.", "Interactive: the latest measured figure, compounded at your assumption."],
  ctl: [{id: "g", la: "معدل النمو السنوي", le: "Yearly growth rate", def: 1.73, step: 0.1, min: -2, max: 6, unit: ["%/سنة", "%/yr"]}],
  presets: [{la: "المعدل المقاس", le: "Measured rate", vals: {g: 1.73}}, {la: "نصف المعدل", le: "Half the rate", vals: {g: 0.87}},
            {la: "ضعف المعدل", le: "Twice the rate", vals: {g: 3.46}}],
  run: function (v) {
    var b = latestOf(POPC, "EGY"), g = Number(v.g);
    if (!b) return noData("لا توجد بيانات.", "No data.");
    var y = 2050, n = y - b.y, p = b.v * Math.pow(1 + g / 100, n);
    return {
      html: figs([[t("الأساس المقاس", "Measured base"), fmt(b.v, 0), t("نسمة", "people"), "SP.POP.TOTL · " + b.y],
                  [t("المعدل المفترض", "Rate assumed"), fmt(g, 2) + "%", t("سنوياً", "per year"), t("اخترته أنت", "set by you")],
                  [t("السكان في " + y, "Population in " + y), fmt(p, 0), t("نسمة", "people"), t("تقدير", "projection")],
                  [t("الفرق عن الأساس", "Change from base"), fmt(p - b.v, 0), t("نسمة", "people"), y + " − " + b.y + " سنة"]]),
      f: "population(2050) = population(" + b.y + ") * (1 + g/100)^(2050 - " + b.y + ")\n               = " + fmt(b.v, 0) + " * (1 + " + fmt(g, 2) + "/100)^" + n + " = " + fmt(p, 0),
      as: t("معدل نمو ثابت كل سنة حتى 2050، ولا شيء غير ذلك؛ لا أزمات ولا سياسات ولا تغيّر في الخصوبة.", "A constant growth rate every year to 2050 and nothing else: no crises, no policy, no change in fertility."),
      cn: t("بافتراض نمو " + fmt(g, 2) + "% سنوياً من سنة الأساس " + b.y + " (" + fmt(b.v, 0) + " نسمة، <code>SP.POP.TOTL</code>)، يصل السكان في " + y +
            " إلى نحو " + fmt(p, 0) + " نسمة. هذا تقدير من حساب هذا البرنامج، وليس توقّعاً من البنك الدولي، ويتغير بتغيّر المعدل الذي تدخله.",
            "Assuming " + fmt(g, 2) + "% a year from the base year " + b.y + " (" + fmt(b.v, 0) + ", <code>SP.POP.TOTL</code>), the population reaches about " +
            fmt(p, 0) + " in " + y + ". This is this app's arithmetic, not a World Bank forecast, and it moves with the rate you enter.")
    };
  }});
