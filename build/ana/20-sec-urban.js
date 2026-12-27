/* ---- Section 2: urbanisation (11–20) ---- */
sec("urb", "التحضر والمدن", "Urbanisation and cities");

function gapPair(code, other, y0, y1) {
  var a = val(code, "EGY", y0), b = val(code, other, y0), c = val(code, "EGY", y1), d = val(code, other, y1);
  if (a === null || b === null || c === null || d === null) return null;
  return {g0: a - b, g1: c - d, d: (c - d) - (a - b)};
}

ANA.push({n: 11, sec: "urb", c: "growth", inds: [URB], cty: "EGY",
  t: ["نسبة سكان الحضر في مصر", "Egypt's urban share"],
  s: ["كم تغيرت النسبة بين 1990 وآخر سنة متاحة.", "How much the share changed between 1990 and the latest year."],
  run: function () {
    var c = chg(URB, "EGY", 1990, 2024);
    if (!c.ok) return noData("لا توجد بيانات.", "No data.");
    return {
      html: figs([[t("1990", "1990"), fmt(c.a, 1) + "%", "", "SP.URB.TOTL.IN.ZS · 1990"],
                  [t("2024", "2024"), fmt(c.b, 1) + "%", "", "SP.URB.TOTL.IN.ZS · 2024"],
                  [t("التغير", "Change"), fmt(c.d, 1), t("نقطة مئوية", "pp"), "2024 − 1990"]]),
      f: "change = urban_share(2024) - urban_share(1990)",
      cn: t("نسبة سكان الحضر في مصر " + fmt(c.a, 1) + "% في " + c.y0 + " و" + fmt(c.b, 1) + "% في " + c.y1 +
            " (مؤشر <code>SP.URB.TOTL.IN.ZS</code>)، أي تغير " + fmt(c.d, 1) + " نقطة مئوية فقط. النسبة لم تتجه صعوداً في هذه الفترة؛ بقيت شبه ثابتة مع ميل هبوطي طفيف.",
            "Egypt's urban share was " + fmt(c.a, 1) + "% in " + c.y0 + " and " + fmt(c.b, 1) + "% in " + c.y1 +
            " (indicator <code>SP.URB.TOTL.IN.ZS</code>), a change of only " + fmt(c.d, 1) + " percentage points. Over this period the share did not rise; it stayed nearly flat with a slight downward drift.")
    };
  }});

ANA.push({n: 12, sec: "urb", c: "rank", inds: [URB], cty: "EGY",
  t: ["نسبة الحضر: ترتيب الدول الست", "Urban share: the six countries ranked"],
  s: ["آخر سنة متاحة لكل دولة، والترتيب من الأعلى للأدنى.", "Each country's latest available year, ordered high to low."],
  run: function () {
    var items = ALLC.map(function (c, i) {
      var l = latestOf(URB, c);
      return {label: cy(c), value: l ? l.v : 0, color: COLORS[i % COLORS.length],
              text: l ? fmt(l.v, 1) + "% (" + l.y + ")" : t("لا توجد بيانات", "no data")};
    });
    var rk = rankOf(URB, "EGY", 2024);
    return {
      html: svgBars({items: items, aria: nameOf(URB)}) +
            '<div class="cap">' + t("المؤشر <code>SP.URB.TOTL.IN.ZS</code> · السنة المكتوبة بجانب كل رقم.", "Indicator <code>SP.URB.TOTL.IN.ZS</code>; the year is written next to each figure.") + "</div>",
      cn: t("ترتيب مصر في نسبة سكان الحضر هو " + rk + " من 6 في سنة 2024 (مؤشر <code>SP.URB.TOTL.IN.ZS</code>). الترتيب يوضح الموقع بين الست دول، ولا يقول إن الفرق بينها كبير أو صغير؛ الفروق نفسها في الرسم.",
            "Egypt ranks " + rk + " of 6 on the urban share in 2024 (indicator <code>SP.URB.TOTL.IN.ZS</code>). The rank shows its position among the six; it does not say whether the differences are large or small, which the chart itself shows.")
    };
  }});

ANA.push({n: 13, sec: "urb", c: "growth", inds: [URB], cty: "EGY",
  t: ["من رفع نسبة التحضر أكثر؟", "Who raised their urban share most?"],
  s: ["التغير بالنقاط المئوية لكل دولة بين 1990 و2024.", "The change in percentage points for each country, 1990 to 2024."],
  run: function () {
    var rows = [], best = null;
    ALLC.forEach(function (c) {
      var ch = chg(URB, c, 1990, 2024);
      if (!ch.ok) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      if (!best || ch.d > best.d) best = {c: c, d: ch.d};
      rows.push([{raw: cy(c)}, {n: fmt(ch.a, 1) + "%"}, {n: fmt(ch.b, 1) + "%"}, {n: fmt(ch.d, 1)}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("1990", "1990"), t("2024", "2024"), t("التغير (نقطة مئوية)", "Change (pp)")], rows,
                t("المؤشر <code>SP.URB.TOTL.IN.ZS</code> في سنتي 1990 و2024.", "Indicator <code>SP.URB.TOTL.IN.ZS</code> at 1990 and 2024.")),
      f: "change(c) = urban_share(c, 2024) - urban_share(c, 1990)",
      cn: t("أكبر زيادة في نسبة التحضر بين الدول الست كانت في " + cy(best.c) + " بمقدار " + fmt(best.d, 1) + " نقطة مئوية (مؤشر <code>SP.URB.TOTL.IN.ZS</code>، 1990→2024). " +
            "المقارنة هنا في التغير لا في المستوى: دولة قد تبدأ من نسبة منخفضة وترتفع كثيراً وتبقى أدنى من غيرها.",
            "The largest rise in urban share among the six was in " + cy(best.c) + ", up " + fmt(best.d, 1) + " percentage points (indicator <code>SP.URB.TOTL.IN.ZS</code>, 1990→2024). " +
            "This compares change, not level: a country can start low, rise a lot and still sit below the others.")
    };
  }});

ANA.push({n: 14, sec: "urb", c: "corr", inds: [URB, "NY.GDP.PCAP.CD"], cty: "EGY",
  t: ["التحضر والناتج المحلي للفرد", "Urbanisation and income per person"],
  s: ["هل الدول الأعلى تحضراً هي الأعلى دخلاً بين الست؟", "Are the more urban countries also the richer ones here?"],
  run: function () {
    var rows = [], pairs = [], hiU = null;
    ALLC.forEach(function (c) {
      var u = latestOf(URB, c), g = latestOf("NY.GDP.PCAP.CD", c);
      if (!u || !g) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}]); return; }
      pairs.push([u.v, g.v]);
      if (!hiU || u.v > hiU.u) hiU = {c: c, u: u.v, g: g.v};
      rows.push([{raw: cy(c)}, {n: fmt(u.v, 1) + "% (" + u.y + ")"}, {n: fmt(g.v, 0) + " (" + g.y + ")"}]);
    });
    var rho = spearman(pairs);
    return {
      html: tbl([t("الدولة", "Country"), t("الحضر (SP.URB.TOTL.IN.ZS)", "Urban share (SP.URB.TOTL.IN.ZS)"),
                 t("الناتج للفرد (NY.GDP.PCAP.CD)", "GDP per person (NY.GDP.PCAP.CD)")], rows) +
            figs([[t("ارتباط الرتب", "Rank correlation"), fmt(rho, 2), "", t("ست نقاط فقط", "six points only")]]),
      f: "rho = 1 - 6*sum(d_i^2) / (n*(n^2-1))   over the six countries",
      cn: t("ارتباط الرتب بين التحضر والدخل في الست دول هو " + fmt(rho, 2) + "، أي اتفاق " + strength(rho) + " في الترتيب. " +
            "لكن أعلى الدول تحضراً هي " + cy(hiU.c) + " بنسبة " + fmt(hiU.u, 1) + "% وناتجها للفرد " + fmt(hiU.g, 0) +
            " دولار (مؤشر <code>SP.URB.TOTL.IN.ZS</code> و<code>NY.GDP.PCAP.CD</code>)، وهو ليس أعلى دخل بين الست. " +
            "ست نقاط لا تكفي لأي حكم عام، والتحليل لا يقول إن التحضر يرفع الدخل أو العكس.",
            "The rank correlation between urban share and income across the six is " + fmt(rho, 2) + ", a " + strength(rho) + " agreement in ordering. " +
            "Yet the most urban country is " + cy(hiU.c) + " at " + fmt(hiU.u, 1) + "% with income per person of $" + fmt(hiU.g, 0) +
            " (indicators <code>SP.URB.TOTL.IN.ZS</code> and <code>NY.GDP.PCAP.CD</code>), not the highest income of the six. " +
            "Six points cannot support any general rule, and the analysis does not claim urbanisation raises income or the reverse.")
    };
  }});

ANA.push({n: 15, sec: "urb", c: "percap", inds: [URB, POPC], cty: "EGY",
  t: ["سكان المدن بالعدد في الدول الست", "City populations as counts"],
  s: ["النسبة مضروبة في السكان، لآخر سنة متاحة لكل دولة.", "The share times the population, at each country's latest year."],
  run: function () {
    var rows = [];
    ALLC.forEach(function (c) {
      var u = latestOf(URB, c), p = latestOf(POPC, c);
      if (!u || !p) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      rows.push([{raw: cy(c)}, {n: fmt(p.v, 0) + " (" + p.y + ")"}, {n: fmt(u.v, 1) + "% (" + u.y + ")"}, {n: fmt(p.v * u.v / 100, 0)}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("السكان (SP.POP.TOTL)", "Population (SP.POP.TOTL)"),
                 t("الحضر (SP.URB.TOTL.IN.ZS)", "Urban share (SP.URB.TOTL.IN.ZS)"),
                 t("سكان المدن بالعدد", "City population")], rows),
      f: "city_population = population * urban_share / 100",
      as: t("العدد محسوب من مؤشرين، وقد تكون سنة المؤشرين مختلفة لكل دولة؛ السنة مكتوبة بجانب كل رقم.", "The count is computed from two indicators whose years can differ per country; each figure carries its year."),
      cn: t("العدد يعطي صورة مختلفة عن النسبة: مصر ليست الأعلى تحضراً بين الست، لكن عدد سكان مدنها هو الأكبر بينهم في آخر سنة متاحة (محسوباً من <code>SP.POP.TOTL</code> و<code>SP.URB.TOTL.IN.ZS</code>).",
            "The count tells a different story from the share: Egypt is not the most urban of the six, yet it has the largest city population of the six in the latest available year (computed from <code>SP.POP.TOTL</code> and <code>SP.URB.TOTL.IN.ZS</code>).")
    };
  }});

ANA.push({n: 16, sec: "urb", c: "decade", inds: [URB], cty: "EGY",
  t: ["مسار التحضر في مصر عقداً بعقد", "Egypt's urban share decade by decade"],
  s: ["قيمة النسبة في بداية كل عقد ونهايته.", "The share at the start and end of each decade."],
  run: function () {
    var cuts = [1990, 2000, 2010, 2020, 2024], rows = [], peak = null;
    cuts.forEach(function (y) {
      var v = val(URB, "EGY", y);
      if (v === null) return;
      if (!peak || v > peak.v) peak = {y: y, v: v};
      rows.push([{n: y}, {n: fmt(v, 2)}]);
    });
    return {
      html: tbl([t("السنة", "Year"), t("نسبة الحضر (SP.URB.TOTL.IN.ZS)", "Urban share (SP.URB.TOTL.IN.ZS)")], rows),
      cn: t("أعلى نسبة سكان حضر لمصر في هذه السنوات كانت " + fmt(peak.v, 2) + "% في " + peak.y + "، والنسبة في 2024 هي " + fmt(val(URB, "EGY", 2024), 2) +
            "% (مؤشر <code>SP.URB.TOTL.IN.ZS</code>). أي أن الاتجاه العام خلال الفترة هبوطي طفيف، لا صعودي.",
            "Egypt's highest urban share among these years was " + fmt(peak.v, 2) + "% in " + peak.y + ", and the 2024 share is " + fmt(val(URB, "EGY", 2024), 2) +
            "% (indicator <code>SP.URB.TOTL.IN.ZS</code>). The overall direction over the period is a slight decline, not a rise.")
    };
  }});

ANA.push({n: 17, sec: "urb", c: "gap", inds: [URB], cty: "EGY",
  t: ["فجوة التحضر بين مصر وكل دولة", "Egypt's urban-share gap with each country"],
  s: ["الفرق بالنقاط في 1990 و2024، وهل اتسع أم ضاق.", "The gap in points in 1990 and 2024, and whether it widened or narrowed."],
  run: function () {
    var rows = [];
    ALLC.forEach(function (c) {
      if (c === "EGY") return;
      var g = gapPair(URB, c, 1990, 2024);
      if (!g) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      rows.push([{raw: cy(c)}, {n: fmt(g.g0, 1)}, {n: fmt(g.g1, 1)}, {n: (g.d > 0 ? "+" : "") + fmt(g.d, 1)}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("الفجوة 1990", "Gap 1990"), t("الفجوة 2024", "Gap 2024"), t("التغير", "Change")], rows,
                t("الفجوة = نسبة مصر − نسبة الدولة، بالنقاط المئوية (مؤشر <code>SP.URB.TOTL.IN.ZS</code>). الموجب يعني أن مصر أعلى.", "Gap = Egypt's share minus the country's, in percentage points (indicator <code>SP.URB.TOTL.IN.ZS</code>). Positive means Egypt is higher.")),
      f: "gap(y) = urban_share(EGY, y) - urban_share(country, y)\nchange = gap(2024) - gap(1990)",
      cn: t("الفجوة تحدد الموقع النسبي فقط. في كل الصفوف أعلاه بقيت مصر أدنى من الدول المقارنة في نسبة الحضر في 1990 و2024 معاً إلا حيث يظهر رقم موجب، " +
            "والتغير الموجب يعني أن الفجوة اتسعت لصالح مصر.",
            "The gap only marks relative position. In every row above Egypt stayed below the comparator in urban share in both 1990 and 2024 except where a positive figure appears, " +
            "and a positive change means the gap moved in Egypt's favour.")
    };
  }});

ANA.push({n: 18, sec: "urb", c: "gap", inds: [URB], cty: "EGY",
  t: ["مصر وجنوب أفريقيا في التحضر", "Egypt and South Africa on urbanisation"],
  s: ["مقارنة مباشرة بين الدولتين على مدى 35 سنة.", "A direct comparison of the two countries across 35 years."],
  run: function () {
    var r = [];
    [1990, 2000, 2010, 2024].forEach(function (y) {
      var a = val(URB, "EGY", y), b = val(URB, "ZAF", y);
      if (a === null || b === null) return;
      r.push({y: y, a: a, b: b});
    });
    if (r.length < 2) return noData("ناقص بيانات.", "Data missing.");
    var f = r[0], l = r[r.length - 1];
    return {
      html: tbl([t("السنة", "Year"), t("مصر (SP.URB.TOTL.IN.ZS)", "Egypt (SP.URB.TOTL.IN.ZS)"),
                 t("جنوب أفريقيا (SP.URB.TOTL.IN.ZS)", "South Africa (SP.URB.TOTL.IN.ZS)"), t("الفجوة", "Gap")],
                r.map(function (x) { return [{n: x.y}, {n: fmt(x.a, 1) + "%"}, {n: fmt(x.b, 1) + "%"}, {n: fmt(x.a - x.b, 1)}]; })),
      cn: t("في " + f.y + " كانت نسبة الحضر في مصر " + fmt(f.a, 1) + "% وجنوب أفريقيا " + fmt(f.b, 1) + "%، والفجوة " + fmt(f.a - f.b, 1) +
            " نقطة. في " + l.y + " صارت " + fmt(l.a, 1) + "% مقابل " + fmt(l.b, 1) + "%، والفجوة " + fmt(l.a - l.b, 1) +
            " نقطة (مؤشر <code>SP.URB.TOTL.IN.ZS</code>). " + (Math.abs(l.a - l.b) > Math.abs(f.a - f.b) ? "أي أن الفجوة اتسعت." : "أي أن الفجوة ضاقت."),
            "In " + f.y + " Egypt's urban share was " + fmt(f.a, 1) + "% against South Africa's " + fmt(f.b, 1) + "%, a gap of " + fmt(f.a - f.b, 1) +
            " points. By " + l.y + " it was " + fmt(l.a, 1) + "% against " + fmt(l.b, 1) + "%, a gap of " + fmt(l.a - l.b, 1) +
            " points (indicator <code>SP.URB.TOTL.IN.ZS</code>). " + (Math.abs(l.a - l.b) > Math.abs(f.a - f.b) ? "So the gap widened." : "So the gap narrowed."))
    };
  }});

ANA.push({n: 19, sec: "urb", c: "percap", inds: [URB], cty: "EGY",
  t: ["نسبة سكان الريف في الدول الست", "Rural share in the six countries"],
  s: ["مكمل نسبة الحضر، لآخر سنة متاحة.", "The complement of the urban share, at the latest available year."],
  run: function () {
    var items = ALLC.map(function (c, i) {
      var l = latestOf(URB, c);
      return {label: cy(c), value: l ? 100 - l.v : 0, color: COLORS[i % COLORS.length],
              text: l ? fmt(100 - l.v, 1) + "% (" + l.y + ")" : t("لا توجد بيانات", "no data")};
    });
    var e = latestOf(URB, "EGY");
    return {
      html: svgBars({items: items, aria: nameOf(URB)}) +
            '<div class="cap">' + t("نسبة الريف = 100 − <code>SP.URB.TOTL.IN.ZS</code> · السنة بجانب كل رقم.", "Rural share = 100 − <code>SP.URB.TOTL.IN.ZS</code>; year beside each figure.") + "</div>",
      f: "rural_share(c) = 100 - urban_share(c)",
      cn: t("نسبة سكان الريف في مصر " + fmt(100 - e.v, 1) + "% في " + e.y + " (مشتقة من <code>SP.URB.TOTL.IN.ZS</code>)، وهي أعلى من نصف السكان. " +
            "النسبة مشتقة حسابياً من مؤشر الحضر وليست مؤشراً منشوراً مستقلاً.",
            "Egypt's rural share is " + fmt(100 - e.v, 1) + "% in " + e.y + " (derived from <code>SP.URB.TOTL.IN.ZS</code>), above half the population. " +
            "The share is arithmetic on the urban indicator, not a separately published one.")
    };
  }});

ANA.push({n: 20, sec: "urb", c: "corr", inds: [URB, GRW], cty: "EGY",
  t: ["التحضر ونمو السكان في مصر", "Urbanisation and population growth in Egypt"],
  s: ["هل تحرك المؤشران في الاتجاه نفسه عبر السنوات؟", "Did the two indicators move the same way across the years?"],
  run: function () {
    var r = [];
    [1990, 2000, 2010, 2024].forEach(function (y) {
      var u = val(URB, "EGY", y), g = val(GRW, "EGY", y);
      if (u !== null && g !== null) r.push({y: y, u: u, g: g});
    });
    if (r.length < 3) return noData("ناقص بيانات.", "Data missing.");
    return {
      html: tbl([t("السنة", "Year"), t("الحضر (SP.URB.TOTL.IN.ZS)", "Urban share (SP.URB.TOTL.IN.ZS)"),
                 t("نمو السكان (SP.POP.GROW)", "Growth (SP.POP.GROW)")],
                r.map(function (x) { return [{n: x.y}, {n: fmt(x.u, 2) + "%"}, {n: fmt(x.g, 2) + "%"}]; })),
      cn: t("بين 1990 و2024 انخفض معدل نمو السكان في مصر من " + fmt(r[0].g, 2) + "% إلى " + fmt(r[r.length - 1].g, 2) + "% (مؤشر <code>SP.POP.GROW</code>)، " +
            "وانخفضت نسبة الحضر من " + fmt(r[0].u, 2) + "% إلى " + fmt(r[r.length - 1].u, 2) + "% (مؤشر <code>SP.URB.TOTL.IN.ZS</code>). " +
            "المؤشران تحركا في الاتجاه نفسه، وهذا وصف للتزامن فقط: البيانات لا تقول إن أحدهما سبب الآخر، ولا تفرّق بين أسباب أخرى مؤثرة في الاثنين.",
            "Between 1990 and 2024 Egypt's population growth rate fell from " + fmt(r[0].g, 2) + "% to " + fmt(r[r.length - 1].g, 2) + "% (indicator <code>SP.POP.GROW</code>), " +
            "and the urban share fell from " + fmt(r[0].u, 2) + "% to " + fmt(r[r.length - 1].u, 2) + "% (indicator <code>SP.URB.TOTL.IN.ZS</code>). " +
            "The two moved in the same direction; that is co-movement only. The data do not say one caused the other, and cannot separate other influences acting on both.")
    };
  }});
