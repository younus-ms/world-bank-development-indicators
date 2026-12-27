/* ---- Section 4: electricity (31–40) ---- */
sec("elec", "الكهرباء: الوصول والاستهلاك", "Electricity: access and use");
var ACC = "EG.ELC.ACCS.ZS", KWH = "EG.USE.ELEC.KH.PC";

ANA.push({n: 31, sec: "elec", c: "growth", inds: [ACC], cty: "EGY",
  t: ["وصول الكهرباء إلى السكان في مصر", "Electricity access in Egypt"],
  s: ["أول سنة متاحة وآخر سنة، والتغير بينهما.", "First available year and latest, with the change."],
  run: function () {
    var c = chg(ACC, "EGY", null, null);
    if (!c.ok) return noData("لا توجد بيانات.", "No data.");
    return {
      html: figs([[t("أول سنة متاحة", "First available"), fmt(c.a, 1) + "%", "", "EG.ELC.ACCS.ZS · " + c.y0],
                  [t("آخر سنة", "Latest"), fmt(c.b, 1) + "%", "", "EG.ELC.ACCS.ZS · " + c.y1],
                  [t("التغير", "Change"), fmt(c.d, 1), t("نقطة مئوية", "pp"), c.y0 + " → " + c.y1]]),
      f: "change = access(latest) - access(first_available)",
      as: t("المؤشر يبدأ من 1992 لمصر: سنتا 1990 و1991 غير منشورتين، فالتحليل يبدأ من أول سنة فعلية لا من 1990.", "For Egypt the series starts in 1992: 1990 and 1991 are not published, so the analysis starts at the first real year, not at 1990."),
      cn: t("ارتفعت نسبة السكان الذين يصلهم الكهرباء في مصر من " + fmt(c.a, 1) + "% في " + c.y0 + " إلى " + fmt(c.b, 1) + "% في " + c.y1 +
            " (مؤشر <code>EG.ELC.ACCS.ZS</code>). هذا المؤشر يقيس الوصول لا جودة التغذية ولا ساعات الانقطاع.",
            "The share of Egypt's population with electricity access rose from " + fmt(c.a, 1) + "% in " + c.y0 + " to " + fmt(c.b, 1) + "% in " + c.y1 +
            " (indicator <code>EG.ELC.ACCS.ZS</code>). The indicator measures access, not supply quality or hours of outage.")
    };
  }});

ANA.push({n: 32, sec: "elec", c: "missing", inds: [ACC], cty: "EGY",
  t: ["سنوات ناقصة في مؤشر الوصول", "Missing years in the access indicator"],
  s: ["لكل دولة: أول سنة وآخر سنة وعدد السنوات الناقصة.", "For each country: first year, last year and how many are missing."],
  run: function () {
    var rows = [], tot = 0;
    ALLC.forEach(function (c) {
      var cv = coverage(ACC, c);
      tot += cv.gaps.length;
      rows.push([{raw: cy(c)}, {n: cv.first || "—"}, {n: cv.last || "—"}, {n: cv.gaps.length},
                 {raw: cv.gaps.length ? cv.gaps.join(", ") : "—"}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("أول سنة", "First year"), t("آخر سنة", "Last year"),
                 t("سنوات ناقصة", "Missing years"), t("السنوات", "Which years")], rows,
                t("مؤشر <code>EG.ELC.ACCS.ZS</code> · إجمالي الخلايا الناقصة " + tot + " خلية.", "Indicator <code>EG.ELC.ACCS.ZS</code> · " + tot + " missing cells in total.")),
      f: "missing = years in 1990..2024 where value is null",
      cn: t("مؤشر الوصول إلى الكهرباء ينشر " + tot + " خلية ناقصة بين الست دول (مؤشر <code>EG.ELC.ACCS.ZS</code>)، أكثرها في تركيا قبل 2000 وجنوب أفريقيا قبل 1996. " +
            "أي مقارنة «من 1990» على هذا المؤشر غير ممكنة لكل الدول؛ لهذا يستخدم التحليل أول سنة متاحة لكل دولة ويكتبها.",
            "The electricity access indicator has " + tot + " missing cells across the six countries (indicator <code>EG.ELC.ACCS.ZS</code>), most of them for Türkiye before 2000 and South Africa before 1996. " +
            "So a like-for-like \"since 1990\" comparison is not possible for every country; each analysis uses and names each country's first available year.")
    };
  }});

ANA.push({n: 33, sec: "elec", c: "growth", inds: [KWH], cty: "EGY",
  t: ["استهلاك الكهرباء للفرد في مصر", "Electricity use per person in Egypt"],
  s: ["من 1990 إلى 2024: الزيادة ومضاعفاتها ومعدل النمو.", "1990 to 2024: the increase, the multiple and the growth rate."],
  run: function () {
    var c = chg(KWH, "EGY", 1990, 2024);
    if (!c.ok) return noData("لا توجد بيانات.", "No data.");
    return {
      html: figs([[t("1990", "1990"), fmt(c.a, 0), t("ك.و.س/فرد", "kWh/person"), "EG.USE.ELEC.KH.PC · 1990"],
                  [t("2024", "2024"), fmt(c.b, 0), t("ك.و.س/فرد", "kWh/person"), "EG.USE.ELEC.KH.PC · 2024"],
                  [t("الزيادة", "Increase"), fmt(c.d, 0), t("ك.و.س/فرد", "kWh/person"), "2024 − 1990"],
                  [t("المضاعف", "Multiple"), fmt(c.b / c.a, 2) + "×", "", t("نمو مركب ", "compound ") + fmt(c.cagr, 2) + "%"]]),
      f: "cagr = (kwh_pc(2024) / kwh_pc(1990))^(1/34) - 1",
      cn: t("ارتفع استهلاك الكهرباء للفرد في مصر من " + fmt(c.a, 0) + " كيلوواط ساعة في " + c.y0 + " إلى " + fmt(c.b, 0) + " في " + c.y1 +
            " (مؤشر <code>EG.USE.ELEC.KH.PC</code>)، أي " + fmt(c.b / c.a, 2) + " أضعاف، بمعدل نمو مركب " + fmt(c.cagr, 2) + "% سنوياً. " +
            "المؤشر استهلاك لا إنتاج، ولا يقول من أين جاءت الكهرباء.",
            "Egypt's electricity use per person rose from " + fmt(c.a, 0) + " kWh in " + c.y0 + " to " + fmt(c.b, 0) + " in " + c.y1 +
            " (indicator <code>EG.USE.ELEC.KH.PC</code>), " + fmt(c.b / c.a, 2) + " times the 1990 figure, at a compound rate of " + fmt(c.cagr, 2) + "% a year. " +
            "The indicator measures use, not generation, and does not say where the power came from.")
    };
  }});

ANA.push({n: 34, sec: "elec", c: "rank", inds: [KWH], cty: "EGY",
  t: ["الكهرباء للفرد: ترتيب الدول الست", "Electricity per person: the six ranked"],
  s: ["آخر سنة متاحة لكل دولة، من الأعلى للأدنى.", "Each country's latest year, highest first."],
  run: function () {
    var items = ALLC.map(function (c, i) {
      var l = latestOf(KWH, c);
      return {label: cy(c), value: l ? l.v : 0, color: COLORS[i % COLORS.length],
              text: l ? fmt(l.v, 0) + " (" + l.y + ")" : t("لا توجد بيانات", "no data")};
    });
    var rk = rankOf(KWH, "EGY", 2024), e = latestOf(KWH, "EGY");
    return {
      html: svgBars({items: items, aria: nameOf(KWH)}) +
            '<div class="cap">' + t("مؤشر <code>EG.USE.ELEC.KH.PC</code> بالكيلوواط ساعة للفرد · السنة بجانب كل رقم.", "Indicator <code>EG.USE.ELEC.KH.PC</code> in kWh per person; year beside each figure.") + "</div>",
      cn: t("ترتيب مصر " + rk + " من 6 في استهلاك الكهرباء للفرد، برقم " + fmt(e.v, 0) + " كيلوواط ساعة في " + e.y +
            " (مؤشر <code>EG.USE.ELEC.KH.PC</code>). الترتيب لا يقول إن الفرق كبير أو صغير؛ الأرقام في الرسم تقول.",
            "Egypt ranks " + rk + " of 6 on electricity use per person, at " + fmt(e.v, 0) + " kWh in " + e.y +
            " (indicator <code>EG.USE.ELEC.KH.PC</code>). The rank does not say whether the gap is large; the figures in the chart do.")
    };
  }});

ANA.push({n: 35, sec: "elec", c: "identity", inds: [KWH, POPC], cty: "EGY",
  t: ["إجمالي الكهرباء المستهلكة في مصر", "Total electricity used in Egypt"],
  s: ["للفرد مضروباً في السكان، بوحدة تيراواط ساعة.", "Per person times population, in terawatt-hours."],
  run: function () {
    var rows = [], vals = {};
    [1990, 2000, 2010, 2024].forEach(function (y) {
      var k = val(KWH, "EGY", y), p = val(POPC, "EGY", y);
      if (k === null || p === null) return;
      vals[y] = k * p / 1e9;
      rows.push([{n: y}, {n: fmt(k, 0)}, {n: fmt(p, 0)}, {n: fmt(vals[y], 2)}]);
    });
    if (!rows.length) return noData("ناقص بيانات.", "Data missing.");
    return {
      html: tbl([t("السنة", "Year"), t("للفرد (EG.USE.ELEC.KH.PC)", "Per person (EG.USE.ELEC.KH.PC)"),
                 t("السكان (SP.POP.TOTL)", "Population (SP.POP.TOTL)"), t("الإجمالي (تيراواط ساعة)", "Total (TWh)")], rows),
      f: "total_TWh(y) = kwh_pc(y) * population(y) / 1e9",
      as: t("الإجمالي محسوب من مؤشرين منشورين، وليس رقماً ينشره البنك الدولي.", "The total is computed from two published indicators; the Bank does not publish it."),
      cn: t("ارتفع إجمالي الكهرباء المستهلكة من " + fmt(vals[1990], 1) + " تيراواط ساعة في 1990 إلى " + fmt(vals[2024], 1) + " في 2024 " +
            "(محسوباً من <code>EG.USE.ELEC.KH.PC</code> و<code>SP.POP.TOTL</code>)، أي " + fmt(vals[2024] / vals[1990], 2) + " أضعاف. " +
            "الزيادة في الإجمالي أكبر من الزيادة في نصيب الفرد، لأن السكان أيضاً زادوا.",
            "Total electricity used rose from " + fmt(vals[1990], 1) + " TWh in 1990 to " + fmt(vals[2024], 1) + " in 2024 " +
            "(computed from <code>EG.USE.ELEC.KH.PC</code> and <code>SP.POP.TOTL</code>), " + fmt(vals[2024] / vals[1990], 2) + " times. " +
            "The rise in the total exceeds the rise per person because the population also grew.")
    };
  }});

ANA.push({n: 36, sec: "elec", c: "growth", inds: [KWH], cty: "EGY",
  t: ["سرعة نمو الكهرباء للفرد لكل دولة", "How fast electricity per person grew in each country"],
  s: ["المعدل السنوي المركب من 1990 إلى 2024.", "The compound yearly rate from 1990 to 2024."],
  run: function () {
    var rows = [], best = null, worst = null;
    ALLC.forEach(function (c) {
      var ch = chg(KWH, c, 1990, 2024);
      if (!ch.ok || ch.cagr === null) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      if (!best || ch.cagr > best.cagr) best = {c: c, cagr: ch.cagr};
      if (!worst || ch.cagr < worst.cagr) worst = {c: c, cagr: ch.cagr};
      rows.push([{raw: cy(c)}, {n: fmt(ch.a, 0)}, {n: fmt(ch.b, 0)}, {n: fmt(ch.cagr, 2) + "%"}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("1990", "1990"), t("2024", "2024"), t("نمو مركب", "Compound growth")], rows,
                t("مؤشر <code>EG.USE.ELEC.KH.PC</code> بالكيلوواط ساعة للفرد.", "Indicator <code>EG.USE.ELEC.KH.PC</code> in kWh per person.")),
      cn: t("أسرع نمو في استهلاك الكهرباء للفرد كان في " + cy(best.c) + " (" + fmt(best.cagr, 2) + "% سنوياً) وأبطأه في " + cy(worst.c) + " (" + fmt(worst.cagr, 2) + "%) " +
            "بين 1990 و2024 (مؤشر <code>EG.USE.ELEC.KH.PC</code>). أسرع نمو لا يعني أعلى رقم: الدولة قد تبدأ من مستوى منخفض.",
            "The fastest growth in electricity use per person was " + cy(best.c) + " (" + fmt(best.cagr, 2) + "% a year) and the slowest " + cy(worst.c) + " (" + fmt(worst.cagr, 2) + "%) " +
            "between 1990 and 2024 (indicator <code>EG.USE.ELEC.KH.PC</code>). Faster growth does not mean a higher figure: a country can start from a low level.")
    };
  }});

ANA.push({n: 37, sec: "elec", c: "corr", inds: [KWH, ACC], cty: "EGY",
  t: ["الاستهلاك للفرد مقابل نسبة الوصول", "Use per person against access"],
  s: ["هل الدول الأوسع وصولاً هي الأعلى استهلاكاً للفرد؟", "Do the countries with wider access also use more per person?"],
  run: function () {
    var rows = [], pairs = [];
    ALLC.forEach(function (c) {
      var k = latestOf(KWH, c), a = latestOf(ACC, c);
      if (!k || !a) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}]); return; }
      pairs.push([a.v, k.v]);
      rows.push([{raw: cy(c)}, {n: fmt(a.v, 1) + "% (" + a.y + ")"}, {n: fmt(k.v, 0) + " (" + k.y + ")"}]);
    });
    var rho = spearman(pairs);
    return {
      html: tbl([t("الدولة", "Country"), t("الوصول (EG.ELC.ACCS.ZS)", "Access (EG.ELC.ACCS.ZS)"),
                 t("الاستهلاك للفرد (EG.USE.ELEC.KH.PC)", "Use per person (EG.USE.ELEC.KH.PC)")], rows) +
            figs([[t("ارتباط الرتب", "Rank correlation"), fmt(rho, 2), "", t("ست نقاط", "six points")]]),
      cn: t("ارتباط الرتب بين نسبة الوصول واستهلاك الكهرباء للفرد هو " + fmt(rho, 2) + "، أي اتفاق " + strength(rho) + " في الترتيب (مؤشرا <code>EG.ELC.ACCS.ZS</code> و<code>EG.USE.ELEC.KH.PC</code>). " +
            "الوصول قريب من 100% في معظم الدول، فالمتغير الذي يفرّق بينها فعلاً هو حجم الاستهلاك لا نسبة الوصول.",
            "The rank correlation between access and electricity use per person is " + fmt(rho, 2) + ", a " + strength(rho) + " agreement in ordering (indicators <code>EG.ELC.ACCS.ZS</code> and <code>EG.USE.ELEC.KH.PC</code>). " +
            "Access is near 100% in most of the six, so what actually separates them is the size of use, not the access share.")
    };
  }});

ANA.push({n: 38, sec: "elec", c: "corr", inds: [KWH, GDP], cty: "EGY",
  t: ["الكهرباء للفرد والدخل للفرد", "Electricity per person and income per person"],
  s: ["مقارنة الرتب بين الست في آخر سنة متاحة.", "Comparing the order of the six at their latest years."],
  run: function () {
    var rows = [], pairs = [];
    ALLC.forEach(function (c) {
      var k = latestOf(KWH, c), g = latestOf(GDP, c);
      if (!k || !g) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}]); return; }
      pairs.push([g.v, k.v]);
      rows.push([{raw: cy(c)}, {n: fmt(g.v, 0) + " (" + g.y + ")"}, {n: fmt(k.v, 0) + " (" + k.y + ")"}]);
    });
    var rho = spearman(pairs);
    return {
      html: tbl([t("الدولة", "Country"), t("الدخل للفرد (NY.GDP.PCAP.CD)", "Income per person (NY.GDP.PCAP.CD)"),
                 t("الكهرباء للفرد (EG.USE.ELEC.KH.PC)", "Electricity per person (EG.USE.ELEC.KH.PC)")], rows) +
            figs([[t("ارتباط الرتب", "Rank correlation"), fmt(rho, 2), "", t("ست نقاط", "six points")]]),
      cn: t("ارتباط الرتب بين الدخل للفرد والكهرباء للفرد هو " + fmt(rho, 2) + "، أي اتفاق " + strength(rho) + " في الترتيب بين الست " +
            "(مؤشرا <code>NY.GDP.PCAP.CD</code> و<code>EG.USE.ELEC.KH.PC</code>). ست نقاط فقط، ووصف للتزامن لا سبب له.",
            "The rank correlation between income per person and electricity per person is " + fmt(rho, 2) + ", a " + strength(rho) + " agreement in ordering across the six " +
            "(indicators <code>NY.GDP.PCAP.CD</code> and <code>EG.USE.ELEC.KH.PC</code>). Six points only, and a description of co-movement, not of cause.")
    };
  }});

ANA.push({n: 39, sec: "elec", c: "gap", inds: [KWH], cty: "EGY",
  t: ["فجوة الكهرباء للفرد بين مصر وكل دولة", "Egypt's electricity gap with each country"],
  s: ["الفرق في 1990 و2024، وهل اتسع أم ضاق.", "The gap in 1990 and 2024, and whether it widened or narrowed."],
  run: function () {
    var rows = [], widened = 0, narrowed = 0;
    ALLC.forEach(function (c) {
      if (c === "EGY") return;
      var g = gapPair(KWH, c, 1990, 2024);
      if (!g) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      if (Math.abs(g.g1) > Math.abs(g.g0)) widened++; else narrowed++;
      rows.push([{raw: cy(c)}, {n: fmt(g.g0, 0)}, {n: fmt(g.g1, 0)}, {n: (g.d > 0 ? "+" : "") + fmt(g.d, 0)}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("الفجوة 1990", "Gap 1990"), t("الفجوة 2024", "Gap 2024"), t("التغير", "Change")], rows,
                t("الفجوة = مصر − الدولة، بالكيلوواط ساعة للفرد (مؤشر <code>EG.USE.ELEC.KH.PC</code>). الموجب يعني أن مصر أعلى.", "Gap = Egypt minus the country, in kWh per person (indicator <code>EG.USE.ELEC.KH.PC</code>). Positive means Egypt is higher.")),
      f: "gap(y) = kwh_pc(EGY, y) - kwh_pc(country, y)",
      cn: t("بين 1990 و2024 اتسعت الفجوة في " + widened + " من الحالات الخمس وضاقت في " + narrowed + " (مؤشر <code>EG.USE.ELEC.KH.PC</code>). " +
            "الإشارة تقول من الأعلى: الفجوة السالبة تعني أن الدولة تستهلك أكثر من مصر للفرد.",
            "Between 1990 and 2024 the gap widened in " + widened + " of the five cases and narrowed in " + narrowed + " (indicator <code>EG.USE.ELEC.KH.PC</code>). " +
            "The sign says who is higher: a negative gap means the country uses more per person than Egypt.")
    };
  }});

ANA.push({n: 40, sec: "elec", c: "growth", inds: [KWH], cty: "EGY",
  t: ["سنوات هبوط استهلاك الكهرباء للفرد", "Years electricity use per person fell"],
  s: ["كل سنة أقل من سابقتها، وأعلى قيمة سُجلت.", "Every year lower than the one before, plus the peak."],
  run: function () {
    var pts = points(KWH, "EGY"), rows = [], hi = pts[0];
    pts.forEach(function (p) { if (p[1] > hi[1]) hi = p; });
    for (var i = 1; i < pts.length; i++) {
      if (pts[i][1] < pts[i - 1][1]) rows.push([{n: pts[i][0]}, {n: fmt(pts[i - 1][1], 0)}, {n: fmt(pts[i][1], 0)}, {n: fmt((pts[i][1] / pts[i - 1][1] - 1) * 100, 1) + "%"}]);
    }
    return {
      html: (rows.length ? tbl([t("السنة", "Year"), t("السنة السابقة", "Previous"), t("القيمة", "Value"), t("التغير", "%")], rows) :
              '<div class="note">' + t("لا توجد سنة هبوط.", "No year fell.") + "</div>") +
            figs([[t("أعلى قيمة", "Peak"), fmt(hi[1], 0), t("ك.و.س/فرد", "kWh/person"), "EG.USE.ELEC.KH.PC · " + hi[0]]]),
      f: "declines = [year : kwh_pc(year) < kwh_pc(year-1)]",
      cn: t("انخفض الاستهلاك للفرد في " + rows.length + " سنة بين 1990 و2024، وأعلى قيمة كانت " + fmt(hi[1], 0) + " كيلوواط ساعة في " + hi[0] +
            " (مؤشر <code>EG.USE.ELEC.KH.PC</code>). بعد " + hi[0] + " لم يعُد الرقم إلى قمته في هذه السلسلة؛ وهذا وصف للسلسلة لا تفسير له.",
            "Use per person fell in " + rows.length + " years between 1990 and 2024, and the peak was " + fmt(hi[1], 0) + " kWh in " + hi[0] +
            " (indicator <code>EG.USE.ELEC.KH.PC</code>). After " + hi[0] + " the series does not return to that peak; that describes the series, it does not explain it.")
    };
  }});
