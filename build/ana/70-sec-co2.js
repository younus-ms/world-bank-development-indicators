/* ---- Section 7: emissions (61–70) ---- */
sec("co2", "انبعاثات الكربون", "Carbon emissions");

ANA.push({n: 61, sec: "co2", c: "growth", inds: [CO2], cty: "EGY",
  t: ["انبعاثات CO2 للفرد في مصر", "CO2 per person in Egypt"],
  s: ["من 1990 إلى 2024: الزيادة والمضاعف.", "1990 to 2024: the increase and the multiple."],
  run: function () {
    var c = chg(CO2, "EGY", 1990, 2024);
    if (!c.ok) return noData("لا توجد بيانات.", "No data.");
    return {
      html: figs([[t("1990", "1990"), fmt(c.a, 2), t("طن", "t"), "EN.GHG.CO2.PC.CE.AR5 · 1990"],
                  [t("2024", "2024"), fmt(c.b, 2), t("طن", "t"), "EN.GHG.CO2.PC.CE.AR5 · 2024"],
                  [t("الزيادة", "Increase"), fmt(c.d, 2), t("طن/فرد", "t/person"), "2024 − 1990"],
                  [t("المضاعف", "Multiple"), fmt(c.b / c.a, 2) + "×", "", t("نمو مركب ", "compound ") + fmt(c.cagr, 2) + "%"]]),
      f: "cagr = (co2_pc(2024) / co2_pc(1990))^(1/34) - 1",
      as: t("المؤشر يستثني تغيّر استخدام الأراضي والغابات (LULUCF)، كما يقول اسمه الكامل.", "The indicator excludes land use and forestry change (LULUCF), as its full name states."),
      cn: t("ارتفعت انبعاثات ثاني أكسيد الكربون للفرد في مصر من " + fmt(c.a, 2) + " طن في " + c.y0 + " إلى " + fmt(c.b, 2) + " طن في " + c.y1 +
            " (مؤشر <code>EN.GHG.CO2.PC.CE.AR5</code>)، أي " + fmt(c.b / c.a, 2) + " أضعاف بمعدل مركب " + fmt(c.cagr, 2) + "% سنوياً. " +
            "هذا انبعاث للفرد، ولا يقول شيئاً عن الإجمالي الوطني ولا عن مسؤولية تاريخية.",
            "Egypt's CO2 emissions per person rose from " + fmt(c.a, 2) + " tonnes in " + c.y0 + " to " + fmt(c.b, 2) + " tonnes in " + c.y1 +
            " (indicator <code>EN.GHG.CO2.PC.CE.AR5</code>), " + fmt(c.b / c.a, 2) + " times the 1990 figure at a compound " + fmt(c.cagr, 2) + "% a year. " +
            "This is a per-person figure; it says nothing about the national total or about historical responsibility.")
    };
  }});

ANA.push({n: 62, sec: "co2", c: "identity", inds: [CO2, POPC], cty: "EGY",
  t: ["إجمالي الانبعاثات في مصر", "Egypt's total emissions"],
  s: ["للفرد مضروباً في السكان، بمليون طن.", "Per person times population, in million tonnes."],
  run: function () {
    var rows = [], v = {};
    [1990, 2000, 2010, 2024].forEach(function (y) {
      var k = val(CO2, "EGY", y), p = val(POPC, "EGY", y);
      if (k === null || p === null) return;
      v[y] = k * p / 1e6;
      rows.push([{n: y}, {n: fmt(k, 2)}, {n: fmt(p, 0)}, {n: fmt(v[y], 2)}]);
    });
    if (!rows.length) return noData("ناقص بيانات.", "Data missing.");
    return {
      html: tbl([t("السنة", "Year"), t("للفرد (EN.GHG.CO2.PC.CE.AR5)", "Per person (EN.GHG.CO2.PC.CE.AR5)"),
                 t("السكان (SP.POP.TOTL)", "Population (SP.POP.TOTL)"), t("الإجمالي (مليون طن)", "Total (Mt)")], rows),
      f: "total_Mt(y) = co2_pc(y) * population(y) / 1e6",
      as: t("الإجمالي محسوب من مؤشرين منشورين وليس رقماً ينشره البنك مباشرة في هذه اللقطة.", "The total is computed from two published indicators; it is not a figure published directly in this snapshot."),
      cn: t("ارتفع الإجمالي المحسوب من " + fmt(v[1990], 2) + " مليون طن في 1990 إلى " + fmt(v[2024], 2) + " في 2024 " +
            "(<code>EN.GHG.CO2.PC.CE.AR5</code> × <code>SP.POP.TOTL</code>)، أي " + fmt(v[2024] / v[1990], 2) + " أضعاف. " +
            "نمو الإجمالي أسرع من نمو نصيب الفرد لأن السكان زادوا أيضاً.",
            "The computed total rose from " + fmt(v[1990], 2) + " Mt in 1990 to " + fmt(v[2024], 2) + " in 2024 " +
            "(<code>EN.GHG.CO2.PC.CE.AR5</code> × <code>SP.POP.TOTL</code>), " + fmt(v[2024] / v[1990], 2) + " times. " +
            "The total grew faster than the per-person figure because the population also grew.")
    };
  }});

ANA.push({n: 63, sec: "co2", c: "rank", inds: [CO2], cty: "EGY",
  t: ["الانبعاثات للفرد: ترتيب الدول الست", "Emissions per person: the six ranked"],
  s: ["آخر سنة متاحة (2024) من الأعلى للأدنى.", "The latest year (2024), highest first."],
  run: function () {
    var items = ALLC.map(function (c, i) {
      var l = latestOf(CO2, c);
      return {label: cy(c), value: l ? l.v : 0, color: COLORS[i % COLORS.length],
              text: l ? fmt(l.v, 2) + " (" + l.y + ")" : t("لا توجد بيانات", "no data")};
    });
    var rk = rankOf(CO2, "EGY", 2024), e = latestOf(CO2, "EGY");
    return {
      html: svgBars({items: items, aria: nameOf(CO2)}) +
            '<div class="cap">' + t("مؤشر <code>EN.GHG.CO2.PC.CE.AR5</code> بالطن للفرد · السنة بجانب كل رقم.", "Indicator <code>EN.GHG.CO2.PC.CE.AR5</code> in tonnes per person; year beside each figure.") + "</div>",
      cn: t("ترتيب مصر " + rk + " من 6 في الانبعاثات للفرد برقم " + fmt(e.v, 2) + " طن في " + e.y +
            " (مؤشر <code>EN.GHG.CO2.PC.CE.AR5</code>). الانبعاث للفرد لا يقيس الأثر الكلي؛ دولة صغيرة عالية للفرد قد تنبعث أقل من دولة كبيرة منخفضة للفرد.",
            "Egypt ranks " + rk + " of 6 on emissions per person at " + fmt(e.v, 2) + " tonnes in " + e.y +
            " (indicator <code>EN.GHG.CO2.PC.CE.AR5</code>). Per-person emissions do not measure the total footprint; a small high-per-person country can emit less in total than a large low-per-person one.")
    };
  }});

ANA.push({n: 64, sec: "co2", c: "corr", inds: [CO2, GDP], cty: "EGY",
  t: ["الانبعاثات للفرد والدخل للفرد", "Emissions per person and income per person"],
  s: ["مقارنة الرتب بين الست في 2024.", "Ranking the six in 2024."],
  run: function () {
    var rows = [], pairs = [];
    ALLC.forEach(function (c) {
      var k = val(CO2, c, 2024), g = val(GDP, c, 2024);
      if (k === null || g === null) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}]); return; }
      pairs.push([g, k]);
      rows.push([{raw: cy(c)}, {n: fmt(g, 0)}, {n: fmt(k, 2)}]);
    });
    var rho = spearman(pairs);
    return {
      html: tbl([t("الدولة", "Country"), t("الدخل للفرد 2024 (NY.GDP.PCAP.CD)", "Income per person 2024 (NY.GDP.PCAP.CD)"),
                 t("CO2 للفرد 2024 (EN.GHG.CO2.PC.CE.AR5)", "CO2 per person 2024 (EN.GHG.CO2.PC.CE.AR5)")], rows) +
            figs([[t("ارتباط الرتب", "Rank correlation"), fmt(rho, 2), "", t("ست نقاط", "six points")]]),
      cn: t("ارتباط الرتب بين الدخل للفرد والانبعاثات للفرد في 2024 هو " + fmt(rho, 2) + "، أي اتفاق " + strength(rho) + " في الترتيب بين الست " +
            "(مؤشرا <code>NY.GDP.PCAP.CD</code> و<code>EN.GHG.CO2.PC.CE.AR5</code>). " +
            "ست نقاط فقط، والانبعاثات تعتمد على مزيج الطاقة والصناعة لا على الدخل وحده؛ التحليل يصف ولا يعزو سبباً.",
            "The rank correlation between income per person and emissions per person in 2024 is " + fmt(rho, 2) + ", a " + strength(rho) + " agreement in ordering across the six " +
            "(indicators <code>NY.GDP.PCAP.CD</code> and <code>EN.GHG.CO2.PC.CE.AR5</code>). " +
            "Six points only, and emissions depend on the energy mix and industry, not income alone; the analysis describes without attributing cause.")
    };
  }});

ANA.push({n: 65, sec: "co2", c: "corr", inds: [CO2, KWH], cty: "EGY",
  t: ["الانبعاثات للفرد والكهرباء للفرد", "Emissions per person and electricity per person"],
  s: ["مقارنة الرتب بين الست في 2024.", "Ranking the six in 2024."],
  run: function () {
    var rows = [], pairs = [];
    ALLC.forEach(function (c) {
      var k = val(CO2, c, 2024), e = val(KWH, c, 2024);
      if (k === null || e === null) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}]); return; }
      pairs.push([e, k]);
      rows.push([{raw: cy(c)}, {n: fmt(e, 0)}, {n: fmt(k, 2)}]);
    });
    var rho = spearman(pairs);
    return {
      html: tbl([t("الدولة", "Country"), t("الكهرباء للفرد 2024 (EG.USE.ELEC.KH.PC)", "Electricity per person 2024 (EG.USE.ELEC.KH.PC)"),
                 t("CO2 للفرد 2024 (EN.GHG.CO2.PC.CE.AR5)", "CO2 per person 2024 (EN.GHG.CO2.PC.CE.AR5)")], rows) +
            figs([[t("ارتباط الرتب", "Rank correlation"), fmt(rho, 2), "", t("ست نقاط", "six points")]]),
      cn: t("ارتباط الرتب بين الكهرباء للفرد والانبعاثات للفرد في 2024 هو " + fmt(rho, 2) + "، أي اتفاق " + strength(rho) + " في الترتيب " +
            "(مؤشرا <code>EG.USE.ELEC.KH.PC</code> و<code>EN.GHG.CO2.PC.CE.AR5</code>). الكهرباء ليست مصدر كل الانبعاثات: النقل والصناعة والحرارة خارج هذا المؤشر.",
            "The rank correlation between electricity per person and emissions per person in 2024 is " + fmt(rho, 2) + ", a " + strength(rho) + " agreement in ordering " +
            "(indicators <code>EG.USE.ELEC.KH.PC</code> and <code>EN.GHG.CO2.PC.CE.AR5</code>). Electricity is not the source of all emissions: transport, industry and heat sit outside this indicator.")
    };
  }});

ANA.push({n: 66, sec: "co2", c: "gap", inds: [CO2], cty: "EGY",
  t: ["فجوة الانبعاثات بين مصر وكل دولة", "Egypt's emissions gap with each country"],
  s: ["الفرق في 1990 و2024، وهل اتسع أم ضاق.", "The gap in 1990 and 2024, and whether it widened or narrowed."],
  run: function () {
    var rows = [], w = 0, n2 = 0;
    ALLC.forEach(function (c) {
      if (c === "EGY") return;
      var g = gapPair(CO2, c, 1990, 2024);
      if (!g) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      if (Math.abs(g.g1) > Math.abs(g.g0)) w++; else n2++;
      rows.push([{raw: cy(c)}, {n: fmt(g.g0, 2)}, {n: fmt(g.g1, 2)}, {n: (g.d > 0 ? "+" : "") + fmt(g.d, 2)}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("الفجوة 1990", "Gap 1990"), t("الفجوة 2024", "Gap 2024"), t("التغير", "Change")], rows,
                t("الفجوة = مصر − الدولة بالطن للفرد (مؤشر <code>EN.GHG.CO2.PC.CE.AR5</code>).", "Gap = Egypt minus the country in tonnes per person (indicator <code>EN.GHG.CO2.PC.CE.AR5</code>).")),
      cn: t("بين 1990 و2024 اتسعت الفجوة في " + w + " من الحالات الخمس وضاقت في " + n2 + " (مؤشر <code>EN.GHG.CO2.PC.CE.AR5</code>). " +
            "الفجوة السالبة تعني أن الدولة تنبعث أكثر من مصر للفرد.",
            "Between 1990 and 2024 the gap widened in " + w + " of the five cases and narrowed in " + n2 + " (indicator <code>EN.GHG.CO2.PC.CE.AR5</code>). " +
            "A negative gap means the country emits more per person than Egypt.")
    };
  }});

ANA.push({n: 67, sec: "co2", c: "identity", inds: [CO2, KWH], cty: "EGY",
  t: ["انبعاثات كل وحدة كهرباء للفرد", "Emissions per unit of per-person electricity"],
  s: ["نسبة بين مؤشرين، وليست كثافة كربون للشبكة.", "A ratio of two indicators, not a grid carbon intensity."],
  run: function () {
    var rows = [];
    [1990, 2000, 2010, 2024].forEach(function (y) {
      var k = val(CO2, "EGY", y), e = val(KWH, "EGY", y);
      if (k === null || e === null) return;
      rows.push([{n: y}, {n: fmt(k, 2)}, {n: fmt(e, 0)}, {n: fmt(k * 1000 / e, 3)}]);
    });
    if (rows.length < 2) return noData("ناقص بيانات.", "Data missing.");
    return {
      html: tbl([t("السنة", "Year"), t("CO2 للفرد (طن)", "CO2 per person (t)"), t("الكهرباء للفرد (ك.و.س)", "Electricity per person (kWh)"),
                 t("النسبة (كجم/ك.و.س)", "Ratio (kg/kWh)")], rows),
      f: "ratio_kg_per_kwh(y) = co2_pc(y) * 1000 / kwh_pc(y)",
      as: t("هذه نسبة بين رقمين للفرد وليست كثافة كربون الشبكة: الانبعاثات تشمل النقل والصناعة والحرارة، والكهرباء المستهلكة تشمل ما استُورد.", "This is a ratio of two per-person figures, not grid carbon intensity: emissions cover transport, industry and heat, and electricity use includes imports."),
      cn: t("النسبة بين الانبعاثات للفرد والكهرباء للفرد في مصر تغيرت من " + rows[0][3].n + " إلى " + rows[rows.length - 1][3].n +
            " كجم لكل كيلوواط ساعة بين " + rows[0][0].n + " و" + rows[rows.length - 1][0].n + " (من <code>EN.GHG.CO2.PC.CE.AR5</code> و<code>EG.USE.ELEC.KH.PC</code>). " +
            "لا يصح قراءة هذا الرقم كثافة كربون للشبكة الكهربائية؛ هو نسبة بين مؤشرين فقط.",
            "The ratio of emissions per person to electricity per person in Egypt moved from " + rows[0][3].n + " to " + rows[rows.length - 1][3].n +
            " kg per kWh between " + rows[0][0].n + " and " + rows[rows.length - 1][0].n + " (from <code>EN.GHG.CO2.PC.CE.AR5</code> and <code>EG.USE.ELEC.KH.PC</code>). " +
            "It must not be read as the grid's carbon intensity; it is only a ratio between two indicators.")
    };
  }});

ANA.push({n: 68, sec: "co2", c: "growth", inds: [CO2], cty: "EGY",
  t: ["قمة الانبعاثات للفرد وسنتها", "The per-person emissions peak and its year"],
  s: ["أعلى قيمة وأدنى قيمة، وآخر قيمة.", "The highest and lowest values, and the latest."],
  run: function () {
    var pts = points(CO2, "EGY"), hi = pts[0], lo = pts[0];
    pts.forEach(function (p) { if (p[1] > hi[1]) hi = p; if (p[1] < lo[1]) lo = p; });
    var last = pts[pts.length - 1];
    return {
      html: figs([[t("أعلى قيمة", "Highest"), fmt(hi[1], 2), t("طن", "t"), "EN.GHG.CO2.PC.CE.AR5 · " + hi[0]],
                  [t("أدنى قيمة", "Lowest"), fmt(lo[1], 2), t("طن", "t"), "EN.GHG.CO2.PC.CE.AR5 · " + lo[0]],
                  [t("آخر قيمة", "Latest"), fmt(last[1], 2), t("طن", "t"), "EN.GHG.CO2.PC.CE.AR5 · " + last[0]],
                  [t("الفرق عن القمة", "Versus peak"), fmt((last[1] / hi[1] - 1) * 100, 1) + "%", "", hi[0] + " → " + last[0]]]),
      cn: t("أعلى انبعاث للفرد لمصر في هذه السلسلة " + fmt(hi[1], 2) + " طن في " + hi[0] + "، وآخر قيمة " + fmt(last[1], 2) + " طن في " + last[0] +
            " (مؤشر <code>EN.GHG.CO2.PC.CE.AR5</code>). " + (last[0] === hi[0] ? "أي أن آخر سنة هي نفسها القمة." : "أي أن آخر قيمة أقل من القمة بنحو " + fmt((1 - last[1] / hi[1]) * 100, 1) + "%."),
            "Egypt's highest per-person emissions in this series were " + fmt(hi[1], 2) + " tonnes in " + hi[0] + ", and the latest value is " + fmt(last[1], 2) + " tonnes in " + last[0] +
            " (indicator <code>EN.GHG.CO2.PC.CE.AR5</code>). " + (last[0] === hi[0] ? "So the latest year is itself the peak." : "So the latest value sits about " + fmt((1 - last[1] / hi[1]) * 100, 1) + "% below the peak."))
    };
  }});

ANA.push({n: 69, sec: "co2", c: "decade", inds: [CO2], cty: "EGY",
  t: ["الانبعاثات للفرد عقداً بعقد", "Per-person emissions by decade"],
  s: ["القيمة في بداية كل عقد ونهايته والتغير.", "The value at the start and end of each decade, and the change."],
  run: function () {
    var cuts = [1990, 2000, 2010, 2020, 2024], rows = [], best = null;
    for (var i = 0; i < cuts.length - 1; i++) {
      var a = val(CO2, "EGY", cuts[i]), b = val(CO2, "EGY", cuts[i + 1]);
      if (a === null || b === null) continue;
      var d = b - a;
      if (!best || d > best.d) best = {p: cuts[i] + "–" + cuts[i + 1], d: d};
      rows.push([{n: cuts[i] + "–" + cuts[i + 1]}, {n: fmt(a, 2)}, {n: fmt(b, 2)}, {n: (d > 0 ? "+" : "") + fmt(d, 2)}]);
    }
    return {
      html: tbl([t("الفترة", "Period"), t("البداية (طن)", "Start (t)"), t("النهاية (طن)", "End (t)"), t("التغير", "Change")], rows,
                t("مؤشر <code>EN.GHG.CO2.PC.CE.AR5</code>؛ الفترة الأخيرة 4 سنوات فقط.", "Indicator <code>EN.GHG.CO2.PC.CE.AR5</code>; the last period is only 4 years.")),
      cn: t("أكبر زيادة في عقد واحد كانت في " + best.p + " بمقدار " + fmt(best.d, 2) + " طن للفرد (مؤشر <code>EN.GHG.CO2.PC.CE.AR5</code>). " +
            "الفترة الأخيرة أربع سنوات، فنسبتها لا تُقارن بعقد كامل.",
            "The largest rise in one period was " + best.p + " at " + fmt(best.d, 2) + " tonnes per person (indicator <code>EN.GHG.CO2.PC.CE.AR5</code>). " +
            "The last period spans four years, so its change cannot be compared with a full decade.")
    };
  }});

ANA.push({n: 70, sec: "co2", c: "identity", inds: [CO2, POPC], cty: "EGY",
  t: ["من أين جاء نمو الإجمالي؟", "Where the growth in the total came from"],
  s: ["تفكيك نمو الانبعاثات الكلية إلى نمو السكان ونمو نصيب الفرد.", "Splitting total emissions growth into population growth and per-person growth."],
  run: function () {
    var k0 = val(CO2, "EGY", 1990), p0 = val(POPC, "EGY", 1990);
    var k1 = val(CO2, "EGY", 2024), p1 = val(POPC, "EGY", 2024);
    if (k0 === null || k1 === null || p0 === null || p1 === null) return noData("ناقص بيانات.", "Data missing.");
    var gTot = (k1 * p1) / (k0 * p0) - 1, gPop = p1 / p0 - 1, gPc = k1 / k0 - 1;
    return {
      html: figs([[t("نمو الإجمالي", "Total growth"), fmt(gTot * 100, 1) + "%", "", "1990 → 2024"],
                  [t("من نمو السكان", "From population"), fmt(gPop * 100, 1) + "%", "", "SP.POP.TOTL · 1990→2024"],
                  [t("من نصيب الفرد", "From per-person"), fmt(gPc * 100, 1) + "%", "", "EN.GHG.CO2.PC.CE.AR5 · 1990→2024"],
                  [t("حاصل الضرب", "Product"), fmt((1 + gPop) * (1 + gPc) * 100 - 100, 1) + "%", "", "(1+pop)(1+pc) − 1"]]),
      f: "(1 + total) = (1 + population_growth) * (1 + per_person_growth)\ntotal = " + fmt(gTot * 100, 1) + "%   population = " + fmt(gPop * 100, 1) + "%   per person = " + fmt(gPc * 100, 1) + "%",
      cn: t("نمو الانبعاثات الكلية " + fmt(gTot * 100, 1) + "% بين 1990 و2024 يتفكك إلى نمو سكاني " + fmt(gPop * 100, 1) + "% ونمو في نصيب الفرد " + fmt(gPc * 100, 1) +
            "% (مؤشرا <code>SP.POP.TOTL</code> و<code>EN.GHG.CO2.PC.CE.AR5</code>). " +
            "الجزءان يتضاعفان لا يتجمعان، لذلك لا يساوي مجموعهما النمو الكلي. هذا تفكيك حسابي، ولا يقول أيهما «الأهم» سياسياً.",
            "The " + fmt(gTot * 100, 1) + "% growth in total emissions between 1990 and 2024 splits into " + fmt(gPop * 100, 1) + "% population growth and " + fmt(gPc * 100, 1) +
            "% per-person growth (indicators <code>SP.POP.TOTL</code> and <code>EN.GHG.CO2.PC.CE.AR5</code>). " +
            "The two parts multiply rather than add, so their sum is not the total. This is arithmetic decomposition; it does not say which part matters more politically.")
    };
  }});
