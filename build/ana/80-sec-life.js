/* ---- Section 8: life expectancy (71–80) ---- */
sec("life", "الصحة ومتوسط العمر", "Health and life expectancy");

ANA.push({n: 71, sec: "life", c: "growth", inds: [LE], cty: "EGY",
  t: ["متوسط العمر المتوقع في مصر", "Life expectancy in Egypt"],
  s: ["من 1990 إلى 2024: عدد السنوات المكتسبة.", "1990 to 2024: the years gained."],
  run: function () {
    var c = chg(LE, "EGY", 1990, 2024);
    if (!c.ok) return noData("لا توجد بيانات.", "No data.");
    return {
      html: figs([[t("1990", "1990"), fmt(c.a, 1), t("سنة", "years"), "SP.DYN.LE00.IN · 1990"],
                  [t("2024", "2024"), fmt(c.b, 1), t("سنة", "years"), "SP.DYN.LE00.IN · 2024"],
                  [t("المكتسب", "Gained"), fmt(c.d, 1), t("سنة", "years"), "2024 − 1990"],
                  [t("لكل عقد", "Per decade"), fmt(c.d / c.n * 10, 1), t("سنة", "years"), t("المكتسب ÷ السنوات × 10", "gain ÷ years × 10")]]),
      f: "gained = life_expectancy(2024) - life_expectancy(1990)\nper_decade = gained / 34 * 10",
      cn: t("ارتفع متوسط العمر المتوقع عند الميلاد في مصر من " + fmt(c.a, 1) + " سنة في " + c.y0 + " إلى " + fmt(c.b, 1) + " سنة في " + c.y1 +
            " (مؤشر <code>SP.DYN.LE00.IN</code>)، أي " + fmt(c.d, 1) + " سنة في " + c.n + " سنة، بمعدل " + fmt(c.d / c.n * 10, 1) + " سنة كل عقد. " +
            "المؤشر متوسط وطني ولا يقول توزيع الأعمار داخل البلد.",
            "Life expectancy at birth in Egypt rose from " + fmt(c.a, 1) + " years in " + c.y0 + " to " + fmt(c.b, 1) + " in " + c.y1 +
            " (indicator <code>SP.DYN.LE00.IN</code>), a gain of " + fmt(c.d, 1) + " years over " + c.n + " years, or " + fmt(c.d / c.n * 10, 1) + " years a decade. " +
            "The indicator is a national average and says nothing about the spread of ages inside the country.")
    };
  }});

ANA.push({n: 72, sec: "life", c: "decade", inds: [LE], cty: "EGY",
  t: ["السنوات المكتسبة عقداً بعقد", "Years gained decade by decade"],
  s: ["قيمة المؤشر في بداية كل عقد ونهايته، والفرق.", "The value at the start and end of each decade, and the difference."],
  run: function () {
    var cuts = [1990, 2000, 2010, 2020, 2024], rows = [], best = null;
    for (var i = 0; i < cuts.length - 1; i++) {
      var a = val(LE, "EGY", cuts[i]), b = val(LE, "EGY", cuts[i + 1]);
      if (a === null || b === null) continue;
      var d = b - a;
      if (!best || d > best.d) best = {p: cuts[i] + "–" + cuts[i + 1], d: d};
      rows.push([{n: cuts[i] + "–" + cuts[i + 1]}, {n: fmt(a, 2)}, {n: fmt(b, 2)}, {n: (d > 0 ? "+" : "") + fmt(d, 2)}]);
    }
    return {
      html: tbl([t("الفترة", "Period"), t("البداية (سنة)", "Start (years)"), t("النهاية", "End"), t("المكتسب", "Gained")], rows),
      cn: t("أكبر مكسب في فترة واحدة كان " + best.p + " بمقدار " + fmt(best.d, 2) + " سنة (مؤشر <code>SP.DYN.LE00.IN</code>). " +
            "المكاسب لم تكن متساوية بين العقود، والفترة الأخيرة أربع سنوات فقط.",
            "The largest gain over one period was " + best.p + " at " + fmt(best.d, 2) + " years (indicator <code>SP.DYN.LE00.IN</code>). " +
            "Gains were not equal across decades, and the last period spans only four years.")
    };
  }});

ANA.push({n: 73, sec: "life", c: "rank", inds: [LE], cty: "EGY",
  t: ["متوسط العمر: ترتيب الدول الست", "Life expectancy: the six ranked"],
  s: ["آخر سنة متاحة (2024) من الأعلى للأدنى.", "The latest year (2024), highest first."],
  run: function () {
    var items = ALLC.map(function (c, i) {
      var l = latestOf(LE, c);
      return {label: cy(c), value: l ? l.v : 0, color: COLORS[i % COLORS.length],
              text: l ? fmt(l.v, 1) + " (" + l.y + ")" : t("لا توجد بيانات", "no data")};
    });
    var rk = rankOf(LE, "EGY", 2024), e = latestOf(LE, "EGY"), top = rankAt(LE, 2024)[0];
    return {
      html: svgBars({items: items, aria: nameOf(LE)}) +
            '<div class="cap">' + t("مؤشر <code>SP.DYN.LE00.IN</code> بالسنوات · السنة بجانب كل رقم.", "Indicator <code>SP.DYN.LE00.IN</code> in years; year beside each figure.") + "</div>",
      cn: t("ترتيب مصر " + rk + " من 6 في متوسط العمر المتوقع برقم " + fmt(e.v, 1) + " سنة في " + e.y + " (مؤشر <code>SP.DYN.LE00.IN</code>)، " +
            "والأعلى بين الست " + cy(top.c) + " بـ " + fmt(top.v, 1) + " سنة. الفرق بينهما " + fmt(top.v - e.v, 1) + " سنة.",
            "Egypt ranks " + rk + " of 6 on life expectancy at " + fmt(e.v, 1) + " years in " + e.y + " (indicator <code>SP.DYN.LE00.IN</code>), " +
            "and the highest of the six is " + cy(top.c) + " at " + fmt(top.v, 1) + " years, a difference of " + fmt(top.v - e.v, 1) + " years.")
    };
  }});

ANA.push({n: 74, sec: "life", c: "gap", inds: [LE], cty: "EGY",
  t: ["فجوة متوسط العمر بين مصر وكل دولة", "Egypt's life-expectancy gap with each country"],
  s: ["الفرق بالسنوات في 1990 و2024.", "The gap in years in 1990 and 2024."],
  run: function () {
    var rows = [], w = 0, n2 = 0;
    ALLC.forEach(function (c) {
      if (c === "EGY") return;
      var g = gapPair(LE, c, 1990, 2024);
      if (!g) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      if (Math.abs(g.g1) > Math.abs(g.g0)) w++; else n2++;
      rows.push([{raw: cy(c)}, {n: fmt(g.g0, 1)}, {n: fmt(g.g1, 1)}, {n: (g.d > 0 ? "+" : "") + fmt(g.d, 1)}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("الفجوة 1990", "Gap 1990"), t("الفجوة 2024", "Gap 2024"), t("التغير", "Change")], rows,
                t("الفجوة = مصر − الدولة بالسنوات (مؤشر <code>SP.DYN.LE00.IN</code>).", "Gap = Egypt minus the country in years (indicator <code>SP.DYN.LE00.IN</code>).")),
      cn: t("بين 1990 و2024 اتسعت الفجوة في " + w + " من الحالات الخمس وضاقت في " + n2 + " (مؤشر <code>SP.DYN.LE00.IN</code>). " +
            "الفجوة السالبة تعني أن الدولة أعلى من مصر في متوسط العمر.",
            "Between 1990 and 2024 the gap widened in " + w + " of the five cases and narrowed in " + n2 + " (indicator <code>SP.DYN.LE00.IN</code>). " +
            "A negative gap means the country stands above Egypt on life expectancy.")
    };
  }});

ANA.push({n: 75, sec: "life", c: "corr", inds: [LE, H2O], cty: "EGY",
  t: ["متوسط العمر والمياه للفرد", "Life expectancy and freshwater per person"],
  s: ["مقارنة الرتب بين الست في 2022.", "Ranking the six in 2022."],
  run: function () {
    var rows = [], pairs = [];
    ALLC.forEach(function (c) {
      var l = val(LE, c, 2022), w = val(H2O, c, 2022);
      if (l === null || w === null) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}]); return; }
      pairs.push([w, l]);
      rows.push([{raw: cy(c)}, {n: fmt(w, 1)}, {n: fmt(l, 1)}]);
    });
    var rho = spearman(pairs);
    return {
      html: tbl([t("الدولة", "Country"), t("المياه للفرد 2022 (ER.H2O.INTR.PC)", "Water per person 2022 (ER.H2O.INTR.PC)"),
                 t("متوسط العمر 2022 (SP.DYN.LE00.IN)", "Life expectancy 2022 (SP.DYN.LE00.IN)")], rows) +
            figs([[t("ارتباط الرتب", "Rank correlation"), fmt(rho, 2), "", t("ست نقاط", "six points")]]),
      cn: t("ارتباط الرتب بين المياه الداخلية للفرد ومتوسط العمر في 2022 هو " + fmt(rho, 2) + "، أي اتفاق " + strength(rho) + " في الترتيب " +
            "(مؤشرا <code>ER.H2O.INTR.PC</code> و<code>SP.DYN.LE00.IN</code>). " +
            "ست نقاط فقط، والمياه أحد عوامل كثيرة؛ التحليل يصف التزامن ولا يستنتج أن المياه وحدها تحدد العمر.",
            "The rank correlation between internal freshwater per person and life expectancy in 2022 is " + fmt(rho, 2) + ", a " + strength(rho) + " agreement in ordering " +
            "(indicators <code>ER.H2O.INTR.PC</code> and <code>SP.DYN.LE00.IN</code>). " +
            "Six points only, and water is one factor among many; the analysis describes co-movement without concluding that water alone sets lifespan.")
    };
  }});

ANA.push({n: 76, sec: "life", c: "corr", inds: [LE, ACC], cty: "EGY",
  t: ["متوسط العمر والوصول للكهرباء", "Life expectancy and electricity access"],
  s: ["مقارنة الرتب في 2024.", "Ranking the six in 2024."],
  run: function () {
    var rows = [], pairs = [];
    ALLC.forEach(function (c) {
      var l = val(LE, c, 2024), a = val(ACC, c, 2024);
      if (l === null || a === null) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}]); return; }
      pairs.push([a, l]);
      rows.push([{raw: cy(c)}, {n: fmt(a, 1) + "%"}, {n: fmt(l, 1)}]);
    });
    var rho = spearman(pairs);
    return {
      html: tbl([t("الدولة", "Country"), t("الوصول 2024 (EG.ELC.ACCS.ZS)", "Access 2024 (EG.ELC.ACCS.ZS)"),
                 t("متوسط العمر 2024 (SP.DYN.LE00.IN)", "Life expectancy 2024 (SP.DYN.LE00.IN)")], rows) +
            figs([[t("ارتباط الرتب", "Rank correlation"), fmt(rho, 2), "", t("ست نقاط", "six points")]]),
      cn: t("ارتباط الرتب بين نسبة الوصول للكهرباء ومتوسط العمر في 2024 هو " + fmt(rho, 2) + "، أي اتفاق " + strength(rho) + " في الترتيب " +
            "(مؤشرا <code>EG.ELC.ACCS.ZS</code> و<code>SP.DYN.LE00.IN</code>). الوصول قريب من التشبع في معظم الدول، فالمؤشر لا يفرّق بينها كثيراً.",
            "The rank correlation between electricity access and life expectancy in 2024 is " + fmt(rho, 2) + ", a " + strength(rho) + " agreement in ordering " +
            "(indicators <code>EG.ELC.ACCS.ZS</code> and <code>SP.DYN.LE00.IN</code>). Access is near saturation in most of the six, so the indicator does little to separate them.")
    };
  }});

ANA.push({n: 77, sec: "life", c: "corr", inds: [LE, URB], cty: "EGY",
  t: ["متوسط العمر ونسبة التحضر", "Life expectancy and the urban share"],
  s: ["مقارنة الرتب في 2024.", "Ranking the six in 2024."],
  run: function () {
    var rows = [], pairs = [];
    ALLC.forEach(function (c) {
      var l = val(LE, c, 2024), u = val(URB, c, 2024);
      if (l === null || u === null) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}]); return; }
      pairs.push([u, l]);
      rows.push([{raw: cy(c)}, {n: fmt(u, 1) + "%"}, {n: fmt(l, 1)}]);
    });
    var rho = spearman(pairs);
    return {
      html: tbl([t("الدولة", "Country"), t("الحضر 2024 (SP.URB.TOTL.IN.ZS)", "Urban share 2024 (SP.URB.TOTL.IN.ZS)"),
                 t("متوسط العمر 2024 (SP.DYN.LE00.IN)", "Life expectancy 2024 (SP.DYN.LE00.IN)")], rows) +
            figs([[t("ارتباط الرتب", "Rank correlation"), fmt(rho, 2), "", t("ست نقاط", "six points")]]),
      cn: t("ارتباط الرتب بين نسبة التحضر ومتوسط العمر في 2024 هو " + fmt(rho, 2) + "، أي اتفاق " + strength(rho) + " في الترتيب " +
            "(مؤشرا <code>SP.URB.TOTL.IN.ZS</code> و<code>SP.DYN.LE00.IN</code>). " +
            "هذا وصف لترتيب ست دول في سنة واحدة، ولا يقول إن المدينة أو الريف سبب في طول العمر.",
            "The rank correlation between the urban share and life expectancy in 2024 is " + fmt(rho, 2) + ", a " + strength(rho) + " agreement in ordering " +
            "(indicators <code>SP.URB.TOTL.IN.ZS</code> and <code>SP.DYN.LE00.IN</code>). " +
            "This describes one year's ordering of six countries; it does not say city or countryside causes longevity.")
    };
  }});

ANA.push({n: 78, sec: "life", c: "growth", inds: [LE], cty: "EGY",
  t: ["سنوات هبوط متوسط العمر في مصر", "Years life expectancy fell in Egypt"],
  s: ["كل سنة كانت أقل من سابقتها، وكم سنة فُقدت.", "Every year lower than the one before, and how many years were lost."],
  run: function () {
    var pts = points(LE, "EGY"), rows = [], hi = pts[0];
    pts.forEach(function (p) { if (p[1] > hi[1]) hi = p; });
    for (var i = 1; i < pts.length; i++) {
      if (pts[i][1] < pts[i - 1][1]) rows.push([{n: pts[i][0]}, {n: fmt(pts[i - 1][1], 2)}, {n: fmt(pts[i][1], 2)}, {n: fmt(pts[i][1] - pts[i - 1][1], 2)}]);
    }
    return {
      html: (rows.length ? tbl([t("السنة", "Year"), t("السنة السابقة", "Previous"), t("القيمة", "Value"), t("الفقد (سنة)", "Lost (years)")], rows) :
              '<div class="note">' + t("لا توجد سنة هبوط.", "No year fell.") + "</div>") +
            figs([[t("أعلى قيمة", "Peak"), fmt(hi[1], 2), t("سنة", "years"), "SP.DYN.LE00.IN · " + hi[0]]]),
      f: "declines = [year : le(year) < le(year-1)]",
      cn: t("انخفض متوسط العمر المتوقع في مصر في " + rows.length + " سنة بين 1990 و2024 (مؤشر <code>SP.DYN.LE00.IN</code>)، " +
            "وأعلى قيمة في السلسلة " + fmt(hi[1], 2) + " سنة في " + hi[0] + ". " +
            "هذه البيانات تعرض الانخفاض وسنواته ولا تذكر سببه؛ التحليل لا ينسب الانخفاض إلى أي حدث بغير دليل في البيانات.",
            "Life expectancy in Egypt fell in " + rows.length + " years between 1990 and 2024 (indicator <code>SP.DYN.LE00.IN</code>), " +
            "with the series peak at " + fmt(hi[1], 2) + " years in " + hi[0] + ". " +
            "These data show the falls and their years but give no cause; the analysis attributes them to no event without evidence in the data.")
    };
  }});

ANA.push({n: 79, sec: "life", c: "decade", inds: [LE], cty: "EGY",
  t: ["مكسب العمر لكل دولة في العقد الأخير", "Each country's life-expectancy gain last decade"],
  s: ["الفرق بين 2010 و2024 بالسنوات، لكل دولة.", "The change from 2010 to 2024 in years, for each country."],
  run: function () {
    var rows = [], best = null;
    ALLC.forEach(function (c) {
      var ch = chg(LE, c, 2010, 2024);
      if (!ch.ok) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      if (!best || ch.d > best.d) best = {c: c, d: ch.d};
      rows.push([{raw: cy(c)}, {n: fmt(ch.a, 1)}, {n: fmt(ch.b, 1)}, {n: (ch.d > 0 ? "+" : "") + fmt(ch.d, 1)}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("2010", "2010"), t("2024", "2024"), t("المكتسب", "Gained")], rows,
                t("مؤشر <code>SP.DYN.LE00.IN</code> في 2010 و2024.", "Indicator <code>SP.DYN.LE00.IN</code> at 2010 and 2024.")),
      cn: t("أكبر مكسب بين 2010 و2024 كان في " + cy(best.c) + " بمقدار " + fmt(best.d, 1) + " سنة (مؤشر <code>SP.DYN.LE00.IN</code>). " +
            "المكسب يقاس من سنة البداية، فالدولة التي بدأت منخفضة قد تكسب أكثر وتبقى أدنى.",
            "The largest gain between 2010 and 2024 was " + cy(best.c) + " at " + fmt(best.d, 1) + " years (indicator <code>SP.DYN.LE00.IN</code>). " +
            "The gain is measured from the starting year, so a country starting low can gain more and still sit below the rest.")
    };
  }});

ANA.push({n: 80, sec: "life", c: "corr", inds: [LE, GDP], cty: "EGY",
  t: ["مكسب العمر مقابل مكسب الدخل", "Life-years gained against income gained",],
  s: ["مقارنة المكسبين بين 1990 و2024 لكل دولة.", "Comparing the two gains, 1990 to 2024, for each country."],
  run: function () {
    var rows = [], pairs = [];
    ALLC.forEach(function (c) {
      var l = chg(LE, c, 1990, 2024), g = chg(GDP, c, 1990, 2024);
      if (!l.ok || !g.ok) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}]); return; }
      pairs.push([g.rel, l.d]);
      rows.push([{raw: cy(c)}, {n: fmt(g.rel, 1) + "%"}, {n: fmt(l.d, 1)}]);
    });
    var rho = spearman(pairs);
    return {
      html: tbl([t("الدولة", "Country"), t("نمو الدخل للفرد 1990→2024", "Income per person growth 1990→2024"),
                 t("سنوات العمر المكتسبة", "Life years gained")], rows) +
            figs([[t("ارتباط الرتب", "Rank correlation"), fmt(rho, 2), "", t("ست نقاط", "six points")]]),
      cn: t("ارتباط الرتب بين نسبة نمو الدخل للفرد وسنوات العمر المكتسبة هو " + fmt(rho, 2) + "، أي اتفاق " + strength(rho) + " في الترتيب " +
            "(مؤشرا <code>NY.GDP.PCAP.CD</code> و<code>SP.DYN.LE00.IN</code>). " +
            "نمو الدخل هنا بالدولار الجاري ويشمل أثر الأسعار وسعر الصرف، فالمقارنة تقريبية، وهي وصف للتزامن لا سببية.",
            "The rank correlation between income-per-person growth and life years gained is " + fmt(rho, 2) + ", a " + strength(rho) + " agreement in ordering " +
            "(indicators <code>NY.GDP.PCAP.CD</code> and <code>SP.DYN.LE00.IN</code>). " +
            "Income growth here is in current dollars and carries price and exchange-rate effects, so the comparison is approximate, and it describes co-movement, not cause.")
    };
  }});
