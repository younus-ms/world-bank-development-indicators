/* ---- Section 9: projections to 2050 (81–90) ---- */
sec("sim", "المحاكاة إلى 2050", "Projections to 2050");

ANA.push({n: 81, sec: "sim", c: "scenario", inds: [POPC, GRW], cty: "EGY",
  t: ["سكان الدول الست في 2050", "The six countries' populations in 2050"],
  s: ["كل دولة بمعدل نموها المقاس الأخير، من آخر سنة مقاسة لها.", "Each country at its own latest measured growth rate, from its latest measured year."],
  run: function () {
    var rows = [], max = null;
    ALLC.forEach(function (c) {
      var b = latestOf(POPC, c), g = latestOf(GRW, c);
      if (!b || !g) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      var p = b.v * Math.pow(1 + g.v / 100, 2050 - b.y);
      if (!max || p > max.p) max = {c: c, p: p};
      rows.push([{raw: cy(c)}, {n: fmt(b.v, 0) + " (" + b.y + ")"}, {n: fmt(g.v, 2) + "%"}, {n: fmt(p, 0)}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("السكان آخر سنة مقاسة (SP.POP.TOTL)", "Population, latest (SP.POP.TOTL)"),
                 t("نموها المقاس (SP.POP.GROW)", "Measured growth (SP.POP.GROW)"), t("السكان 2050 (تقدير)", "Population 2050 (projection)")], rows),
      f: "pop(2050) = pop(base) * (1 + g/100)^(2050 - base_year)",
      as: t("لكل دولة معدلها المقاس الأخير مثبتاً حتى 2050، وهذا افتراض وليس توقّعاً؛ لا تغيّر في الخصوبة ولا هجرة.", "Each country holds its latest measured rate to 2050; that is an assumption, not a forecast, with no change in fertility or migration."),
      cn: t("بهذا الافتراض أكبر عدد سكان في 2050 بين الست سيكون في " + cy(max.c) + " بنحو " + fmt(max.p, 0) + " نسمة. " +
            "كل الأرقام تقديرات من حساب هذا البرنامج على أساس <code>SP.POP.TOTL</code> و<code>SP.POP.GROW</code>، وليست توقعات البنك الدولي، وتتغير بتغير المعدلات.",
            "On that assumption the largest population of the six in 2050 would be " + cy(max.c) + " at about " + fmt(max.p, 0) + ". " +
            "Every figure is this app's arithmetic on <code>SP.POP.TOTL</code> and <code>SP.POP.GROW</code>, not a World Bank forecast, and moves with the rates used.")
    };
  }});

ANA.push({n: 82, sec: "sim", c: "scenario", inds: [H2O, POPC], cty: "EGY",
  t: ["المياه للفرد في 2050", "Freshwater per person in 2050"],
  s: ["الإجمالي ثابت مقسوماً على سكان 2050 بمعدل نمو تختاره.", "A fixed total divided by the 2050 population at a growth rate you choose."],
  ctl: [{id: "g", la: "نمو السكان السنوي", le: "Yearly population growth", def: 1.73, step: 0.1, min: -1, max: 5, unit: ["%/سنة", "%/yr"]}],
  presets: [{la: "المعدل المقاس", le: "Measured rate", vals: {g: 1.73}}, {la: "نصفه", le: "Half of it", vals: {g: 0.87}},
            {la: "صفر", le: "Zero", vals: {g: 0}}],
  run: function (v) {
    var w = latestOf(H2O, "EGY"), p = latestOf(POPC, "EGY"), g = Number(v.g);
    if (!w || !p) return noData("ناقص بيانات.", "Data missing.");
    var total = w.v * p.v, pop50 = p.v * Math.pow(1 + g / 100, 2050 - p.y), per50 = total / pop50;
    return {
      html: figs([[t("المياه للفرد الآن", "Water per person now"), fmt(w.v, 1), t("م³", "m³"), "ER.H2O.INTR.PC · " + w.y],
                  [t("السكان 2050", "Population 2050"), fmt(pop50, 0), t("نسمة", "people"), t("تقدير", "projection")],
                  [t("المياه للفرد 2050", "Water per person 2050"), fmt(per50, 1), t("م³", "m³"), t("تقدير", "projection")],
                  [t("النسبة من قيمة " + w.y, "Share of " + w.y), fmt(per50 / w.v * 100, 1) + "%", "", t("التقدير ÷ الأساس", "projection ÷ base")]]),
      f: "total = water_pc(" + w.y + ") * population(" + p.y + ")\npop(2050) = population(" + p.y + ") * (1 + g/100)^" + (2050 - p.y) + "\nwater_pc(2050) = total / pop(2050)",
      as: t("إجمالي المياه الداخلية المتجددة يبقى كما هو، ونمو السكان ثابت بالمعدل الذي أدخلته. الاثنان افتراضان.", "Total internal freshwater stays as it is and population grows at a fixed rate you entered. Both are assumptions."),
      cn: t("بافتراض ثبات إجمالي المياه الداخلية ونمو السكان " + fmt(g, 2) + "% سنوياً، يصبح نصيب الفرد في 2050 نحو " + fmt(per50, 1) + " م³، " +
            "أي " + fmt(per50 / w.v * 100, 1) + "% من قيمة " + w.y + " (" + fmt(w.v, 1) + " م³، مؤشر <code>ER.H2O.INTR.PC</code>). " +
            "هذا تقدير حسابي لا توقّع، ويعتمد على الافتراضين معاً.",
            "With the internal water total held fixed and population growing " + fmt(g, 2) + "% a year, water per person in 2050 would be about " + fmt(per50, 1) + " m³, " +
            fmt(per50 / w.v * 100, 1) + "% of the " + w.y + " figure of " + fmt(w.v, 1) + " m³ (indicator <code>ER.H2O.INTR.PC</code>). " +
            "That is arithmetic, not a forecast, and it rests on both assumptions.")
    };
  }});

ANA.push({n: 83, sec: "sim", c: "scenario", inds: [KWH, POPC], cty: "EGY",
  t: ["إجمالي الكهرباء في 2050", "Total electricity in 2050"],
  s: ["استهلاك للفرد يزيد بمعدلك، مضروباً في سكان 2050.", "Per-person use growing at your rate, times the 2050 population."],
  ctl: [{id: "e", la: "نمو الكهرباء للفرد", le: "Per-person electricity growth", def: 1, step: 0.1, min: -3, max: 8, unit: ["%/سنة", "%/yr"]},
        {id: "g", la: "نمو السكان", le: "Population growth", def: 1.73, step: 0.1, min: 0, max: 5, unit: ["%/سنة", "%/yr"]}],
  presets: [{la: "بلا زيادة للفرد", le: "Flat per person", vals: {e: 0, g: 1.73}},
            {la: "نمو 2% للفرد", le: "2% per person", vals: {e: 2, g: 1.73}},
            {la: "سكان ثابتون", le: "Flat population", vals: {e: 1, g: 0}}],
  run: function (v) {
    var k = latestOf(KWH, "EGY"), p = latestOf(POPC, "EGY");
    if (!k || !p) return noData("ناقص بيانات.", "Data missing.");
    var e = Number(v.e), g = Number(v.g), yrs = 2050 - p.y;
    var k50 = k.v * Math.pow(1 + e / 100, yrs), p50 = p.v * Math.pow(1 + g / 100, yrs);
    var t0 = k.v * p.v / 1e9, t1 = k50 * p50 / 1e9;
    return {
      html: figs([[t("الإجمالي الآن", "Total now"), fmt(t0, 1), t("تيراواط ساعة", "TWh"), "EG.USE.ELEC.KH.PC × SP.POP.TOTL · " + p.y],
                  [t("الإجمالي 2050", "Total 2050"), fmt(t1, 1), t("تيراواط ساعة", "TWh"), t("تقدير", "projection")],
                  [t("المضاعف", "Multiple"), fmt(t1 / t0, 2) + "×", "", t("2050 ÷ الآن", "2050 ÷ now")],
                  [t("للفرد 2050", "Per person 2050"), fmt(k50, 0), t("ك.و.س", "kWh"), t("تقدير", "projection")]]),
      f: "kwh_pc(2050) = kwh_pc(" + k.y + ") * (1 + e/100)^" + yrs + "\npop(2050) = pop(" + p.y + ") * (1 + g/100)^" + yrs + "\ntotal(2050) = kwh_pc(2050) * pop(2050) / 1e9",
      as: t("معدلان ثابتان حتى 2050 كما أدخلتهما، ولا شيء آخر: لا كفاءة مفاجئة ولا أزمة.", "Two constant rates to 2050 as entered and nothing else: no sudden efficiency gain, no crisis."),
      cn: t("بافتراض نمو " + fmt(e, 2) + "% سنوياً للاستهلاك الفردي و" + fmt(g, 2) + "% للسكان، يتضاعف إجمالي الكهرباء في مصر " + fmt(t1 / t0, 2) +
            " مرة بحلول 2050 (تقدير من حساب البرنامج على <code>EG.USE.ELEC.KH.PC</code> و<code>SP.POP.TOTL</code>). " +
            "نصف الزيادة تقريباً يأتي من نصيب الفرد ونصفها من عدد السكان، والنتيجة تتغير بتغير أي من المعدلين.",
            "At " + fmt(e, 2) + "% a year per-person growth and " + fmt(g, 2) + "% population growth, Egypt's total electricity would multiply " + fmt(t1 / t0, 2) +
            " times by 2050 (this app's arithmetic on <code>EG.USE.ELEC.KH.PC</code> and <code>SP.POP.TOTL</code>). " +
            "Roughly half the rise comes from per-person use and half from population, and the result moves with either rate.")
    };
  }});

ANA.push({n: 84, sec: "sim", c: "scenario", inds: [CO2, POPC], cty: "EGY",
  t: ["إجمالي الانبعاثات في 2050", "Total emissions in 2050"],
  s: ["انبعاث للفرد يزيد بمعدلك، مضروباً في سكان 2050.", "Per-person emissions growing at your rate, times the 2050 population."],
  ctl: [{id: "e", la: "نمو الانبعاثات للفرد", le: "Per-person emissions growth", def: 0, step: 0.1, min: -4, max: 5, unit: ["%/سنة", "%/yr"]},
        {id: "g", la: "نمو السكان", le: "Population growth", def: 1.73, step: 0.1, min: 0, max: 5, unit: ["%/سنة", "%/yr"]}],
  presets: [{la: "ثبات للفرد", le: "Flat per person", vals: {e: 0, g: 1.73}},
            {la: "خفض 2% للفرد", le: "-2% per person", vals: {e: -2, g: 1.73}},
            {la: "زيادة 2% للفرد", le: "+2% per person", vals: {e: 2, g: 1.73}}],
  run: function (v) {
    var k = latestOf(CO2, "EGY"), p = latestOf(POPC, "EGY");
    if (!k || !p) return noData("ناقص بيانات.", "Data missing.");
    var e = Number(v.e), g = Number(v.g), yrs = 2050 - p.y;
    var k50 = k.v * Math.pow(1 + e / 100, yrs), p50 = p.v * Math.pow(1 + g / 100, yrs);
    var t0 = k.v * p.v / 1e6, t1 = k50 * p50 / 1e6;
    return {
      html: figs([[t("الإجمالي الآن", "Total now"), fmt(t0, 2), t("مليون طن", "Mt"), "EN.GHG.CO2.PC.CE.AR5 × SP.POP.TOTL · " + p.y],
                  [t("الإجمالي 2050", "Total 2050"), fmt(t1, 2), t("مليون طن", "Mt"), t("تقدير", "projection")],
                  [t("المضاعف", "Multiple"), fmt(t1 / t0, 2) + "×", "", t("2050 ÷ الآن", "2050 ÷ now")],
                  [t("للفرد 2050", "Per person 2050"), fmt(k50, 2), t("طن", "t"), t("تقدير", "projection")]]),
      f: "co2_pc(2050) = co2_pc(" + k.y + ") * (1 + e/100)^" + yrs + "\npop(2050) = pop(" + p.y + ") * (1 + g/100)^" + yrs + "\ntotal(2050) = co2_pc(2050) * pop(2050) / 1e6",
      as: t("معدلان ثابتان حتى 2050؛ لا تحوّل في مزيج الطاقة ولا سياسة مناخية داخل الحساب.", "Two constant rates to 2050; no shift in the energy mix and no climate policy inside the arithmetic."),
      cn: t("بافتراض نمو الانبعاثات للفرد " + fmt(e, 2) + "% سنوياً والسكان " + fmt(g, 2) + "%، يصبح الإجمالي في 2050 نحو " + fmt(t1, 2) +
            " مليون طن، أي " + fmt(t1 / t0, 2) + " مرة قيمته الآن (تقدير من حساب البرنامج). " +
            "لو ثبت نصيب الفرد عند صفر نمو، يستمر الإجمالي في الارتفاع بفعل السكان وحدهم.",
            "At " + fmt(e, 2) + "% a year per-person emissions and " + fmt(g, 2) + "% population, the 2050 total would be about " + fmt(t1, 2) +
            " Mt, " + fmt(t1 / t0, 2) + " times today's (this app's arithmetic). " +
            "With per-person emissions flat, the total still rises on population alone.")
    };
  }});

ANA.push({n: 85, sec: "sim", c: "scenario", inds: [GDP], cty: "EGY",
  t: ["الدخل للفرد في 2050", "Income per person in 2050"],
  s: ["آخر رقم مقاس مضروباً في معدل نمو تختاره، بالدولار الجاري.", "The latest measured figure compounded at a rate you choose, in current dollars."],
  ctl: [{id: "g", la: "نمو الدخل للفرد", le: "Income-per-person growth", def: 2, step: 0.25, min: -3, max: 8, unit: ["%/سنة", "%/yr"]}],
  presets: [{la: "المعدل التاريخي", le: "Historical rate", vals: {g: 4.52}}, {la: "2%", le: "2%", vals: {g: 2}}, {la: "بلا نمو", le: "No growth", vals: {g: 0}}],
  run: function (v) {
    var b = latestOf(GDP, "EGY"), g = Number(v.g);
    if (!b) return noData("لا توجد بيانات.", "No data.");
    var hist = chg(GDP, "EGY", 1990, 2024), yrs = 2050 - b.y;
    var p50 = b.v * Math.pow(1 + g / 100, yrs);
    return {
      html: figs([[t("الأساس المقاس", "Measured base"), fmt(b.v, 0), t("دولار", "US$"), "NY.GDP.PCAP.CD · " + b.y],
                  [t("المعدل المفترض", "Rate assumed"), fmt(g, 2) + "%", t("سنوياً", "per year"), t("اخترته أنت", "set by you")],
                  [t("الدخل 2050", "Income 2050"), fmt(p50, 0), t("دولار", "US$"), t("تقدير", "projection")],
                  [t("المعدل التاريخي", "Historical rate"), fmt(hist.cagr, 2) + "%", t("سنوياً", "per year"), "NY.GDP.PCAP.CD · 1990→2024"]]),
      f: "gdp_pc(2050) = gdp_pc(" + b.y + ") * (1 + g/100)^" + yrs,
      as: t("الأرقام بالدولار الجاري، فالتقدير يخلط النمو الحقيقي بالأسعار وسعر الصرف كما في السلسلة الأصلية؛ وليس توقعاً للبنك الدولي.", "Figures are in current dollars, so the projection mixes real growth with prices and the exchange rate just as the source series does; it is not a World Bank forecast."),
      cn: t("بافتراض نمو " + fmt(g, 2) + "% سنوياً من " + fmt(b.v, 0) + " دولار في " + b.y + " (مؤشر <code>NY.GDP.PCAP.CD</code>)، يكون الرقم في 2050 نحو " +
            fmt(p50, 0) + " دولار. المعدل التاريخي للفترة 1990–2024 هو " + fmt(hist.cagr, 2) + "%. " +
            "الرقم تقدير حسابي بالدولار الجاري، ولا يعني قوة شرائية بهذا المقدار.",
            "Assuming " + fmt(g, 2) + "% a year from $" + fmt(b.v, 0) + " in " + b.y + " (indicator <code>NY.GDP.PCAP.CD</code>), the 2050 figure would be about $" +
            fmt(p50, 0) + ". The 1990–2024 historical rate is " + fmt(hist.cagr, 2) + "%. " +
            "The figure is arithmetic in current dollars and does not imply purchasing power of that size.")
    };
  }});

ANA.push({n: 86, sec: "sim", c: "sens", inds: [POPC, GRW], cty: "EGY",
  t: ["حساسية التقدير للافتراض", "How sensitive the projection is to the assumption"],
  s: ["نفس الحساب بمعدلات مختلفة، لترى كم يتغير الناتج.", "The same arithmetic at different rates, to see how much the result moves."],
  run: function () {
    var b = latestOf(POPC, "EGY"), base = latestOf(GRW, "EGY");
    if (!b || !base) return noData("ناقص بيانات.", "Data missing.");
    var yrs = 2050 - b.y, rows = [], lo = null, hi = null;
    [-1, -0.5, 0, 0.5, 1].forEach(function (d) {
      var g = base.v + d, p = b.v * Math.pow(1 + g / 100, yrs);
      if (d === 0) { lo = p; hi = p; }
      rows.push([{n: fmt(g, 2) + "%"}, {n: (d > 0 ? "+" : "") + fmt(d, 2)}, {n: fmt(p, 0)}, {n: fmt(p - b.v * Math.pow(1 + base.v / 100, yrs), 0)}]);
    });
    var mid = b.v * Math.pow(1 + base.v / 100, yrs);
    var p1 = b.v * Math.pow(1 + (base.v + 1) / 100, yrs), m1 = b.v * Math.pow(1 + (base.v - 1) / 100, yrs);
    return {
      html: tbl([t("المعدل المستخدم", "Rate used"), t("الفرق عن المقاس (نقطة)", "Gap to measured (pp)"),
                 t("السكان 2050", "Population 2050"), t("الفرق عن التقدير الأساسي", "Gap to base projection")], rows,
                t("الأساس: <code>SP.POP.TOTL</code> " + b.y + " و<code>SP.POP.GROW</code> " + base.y + " = " + fmt(base.v, 2) + "%.", "Base: <code>SP.POP.TOTL</code> " + b.y + " and <code>SP.POP.GROW</code> " + base.y + " = " + fmt(base.v, 2) + "%.")),
      f: "pop(2050) = pop(base) * (1 + (g + delta)/100)^(2050 - base)",
      cn: t("تحريك المعدل نقطة مئوية واحدة لأعلى أو لأسفل يغيّر سكان 2050 بين " + fmt(m1, 0) + " و" + fmt(p1, 0) +
            " نسمة، أي أن المدى الناتج عن نقطة واحدة نحو " + fmt(p1 - m1, 0) + " نسمة مقابل تقدير أساسي " + fmt(mid, 0) +
            ". الافتراض أهم من أي تفصيل في الحساب، وهذا سبب كتابته بجانب كل رقم.",
            "Moving the rate one percentage point up or down puts the 2050 population between " + fmt(m1, 0) + " and " + fmt(p1, 0) +
            ", a range of about " + fmt(p1 - m1, 0) + " around the base projection of " + fmt(mid, 0) +
            ". The assumption matters more than any detail of the arithmetic, which is why it is printed beside every figure.")
    };
  }});

ANA.push({n: 87, sec: "sim", c: "scenario", inds: [H2O], cty: "EGY",
  t: ["متى يصل النصيب إلى هدف تختاره؟", "When does the share reach a target you set?"],
  s: ["محاكاة تفاعلية بهدف ومعدل انخفاض.", "Interactive, with a target and a decline rate."],
  ctl: [{id: "t", la: "الهدف (م³/فرد)", le: "Target (m³/person)", def: 5, step: 0.5, min: 0.5, max: 20, unit: ["م³", "m³"]},
        {id: "r", la: "الانخفاض السنوي", le: "Yearly decline", def: 1.2, step: 0.1, min: 0.05, max: 6, unit: ["%/سنة", "%/yr"]}],
  presets: [{la: "نصف القيمة", le: "Half the value", vals: {t: 4.44, r: 1.2}}, {la: "هدف 5 م³", le: "5 m³ target", vals: {t: 5, r: 1.2}}],
  run: function (v) {
    var e = latestOf(H2O, "EGY"), tgt = Number(v.t), r = Number(v.r);
    if (!e) return noData("لا توجد بيانات.", "No data.");
    if (!(tgt > 0) || tgt >= e.v) return noData("اختر هدفاً أقل من القيمة الحالية: البرنامج لا يتوقع زيادة الموارد.", "Pick a target below the current figure: the app does not project resources rising.");
    var yrs = Math.log(tgt / e.v) / Math.log(1 - r / 100);
    return {
      html: figs([[t("القيمة الحالية", "Current"), fmt(e.v, 2), t("م³", "m³"), "ER.H2O.INTR.PC · " + e.y],
                  [t("الهدف", "Target"), fmt(tgt, 2), t("م³", "m³"), t("اخترته أنت", "set by you")],
                  [t("المعدل", "Rate"), fmt(r, 2) + "%", t("سنوياً", "per year"), t("اخترته أنت", "set by you")],
                  [t("الوصول في سنة", "Reached in"), String(Math.round(e.y + yrs)), "", t("بعد " + fmt(yrs, 1) + " سنة", "after " + fmt(yrs, 1) + " years")]]),
      f: "years = ln(target / current) / ln(1 - r/100)\n      = ln(" + fmt(tgt, 2) + " / " + fmt(e.v, 2) + ") / ln(1 - " + fmt(r, 2) + "/100) = " + fmt(yrs, 1),
      as: t("انخفاض بمعدل ثابت من القيمة الحالية، دون أي تغيّر في الموارد أو السياسات.", "A fixed decline from the current value, with no change in resources or policy."),
      cn: t("بمعدل انخفاض " + fmt(r, 2) + "% سنوياً من " + fmt(e.v, 2) + " م³ في " + e.y + " (مؤشر <code>ER.H2O.INTR.PC</code>)، يصل النصيب إلى " + fmt(tgt, 2) +
            " م³ في حدود سنة " + Math.round(e.y + yrs) + "، أي بعد " + fmt(yrs, 1) + " سنة. الحساب شرطي على ثبات المعدل وليس توقّعاً.",
            "At a decline of " + fmt(r, 2) + "% a year from " + fmt(e.v, 2) + " m³ in " + e.y + " (indicator <code>ER.H2O.INTR.PC</code>), the share reaches " + fmt(tgt, 2) +
            " m³ around " + Math.round(e.y + yrs) + ", about " + fmt(yrs, 1) + " years away. The arithmetic is conditional on the rate holding, not a forecast.")
    };
  }});

ANA.push({n: 88, sec: "sim", c: "identity", inds: [H2O, POPC], cty: "EGY",
  t: ["مياه إضافية مطلوبة لثبات النصيب", "Extra water needed to hold the share steady"],
  s: ["كم يحتاج الإجمالي لينمو مع السكان بدل أن يبقى ثابتاً.", "How much the total would have to grow with the population instead of staying fixed."],
  ctl: [{id: "g", la: "نمو السكان", le: "Population growth", def: 1.73, step: 0.1, min: 0, max: 5, unit: ["%/سنة", "%/yr"]},
        {id: "y", la: "إلى سنة", le: "To year", def: 2050, step: 5, min: 2025, max: 2075}],
  run: function (v) {
    var w = latestOf(H2O, "EGY"), p = latestOf(POPC, "EGY"), g = Number(v.g), Y = Math.round(Number(v.y));
    if (!w || !p) return noData("ناقص بيانات.", "Data missing.");
    var yrs = Y - p.y, pop = p.v * Math.pow(1 + g / 100, yrs);
    var totalNow = w.v * p.v, totalNeed = w.v * pop, extra = totalNeed - totalNow;
    return {
      html: figs([[t("الإجمالي الآن", "Total now"), fmt(totalNow / 1e9, 2), t("مليار م³", "bn m³"), "ER.H2O.INTR.PC × SP.POP.TOTL · " + p.y],
                  [t("السكان في " + Y, "Population in " + Y), fmt(pop, 0), t("نسمة", "people"), t("تقدير", "projection")],
                  [t("الإجمالي المطلوب", "Total needed"), fmt(totalNeed / 1e9, 2), t("مليار م³", "bn m³"), t("لثبات النصيب", "to hold the share")],
                  [t("المياه الإضافية", "Extra water"), fmt(extra / 1e9, 2), t("مليار م³", "bn m³"), t("سنوياً في " + Y, "a year in " + Y)]]),
      f: "pop(Y) = pop(base) * (1 + g/100)^(Y - base)\ntotal_needed(Y) = water_pc(base) * pop(Y)\nextra = total_needed - total_now",
      as: t("الإجمالي الحالي = نصيب الفرد × السكان في آخر سنة مقاسة. المطلوب يحافظ على نفس النصيب لا يزيده.", "The current total is per-person water times population in the latest measured year. The requirement holds the same share, it does not raise it."),
      cn: t("لإبقاء نصيب الفرد على " + fmt(w.v, 2) + " م³ مع سكان " + fmt(pop, 0) + " في " + Y + " (بافتراض نمو " + fmt(g, 2) + "% سنوياً)، " +
            "يحتاج إجمالي المياه الداخلية إلى نحو " + fmt(extra / 1e9, 2) + " مليار م³ إضافية في السنة. " +
            "هذا حساب الفرق فقط، ولا يقول من أين تأتي هذه المياه ولا إن كان ذلك ممكناً.",
            "To keep the per-person share at " + fmt(w.v, 2) + " m³ with a population of " + fmt(pop, 0) + " in " + Y + " (assuming " + fmt(g, 2) + "% a year growth), " +
            "the internal water total would need about " + fmt(extra / 1e9, 2) + " bn m³ more each year. " +
            "That is only the arithmetic of the gap; it does not say where such water could come from or whether it is possible.")
    };
  }});

ANA.push({n: 89, sec: "sim", c: "sens", inds: [POPC, GRW], cty: "EGY",
  t: ["سكان 2050: ثلاثة سيناريوهات لكل دولة", "2050 population: three scenarios per country"],
  s: ["نفس المعدل المقاس، ثم أقل وأعلى بنقطة مئوية.", "The measured rate, then one point lower and one higher."],
  run: function () {
    var rows = [];
    ALLC.forEach(function (c) {
      var b = latestOf(POPC, c), g = latestOf(GRW, c);
      if (!b || !g) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      var yrs = 2050 - b.y;
      var lo = b.v * Math.pow(1 + (g.v - 1) / 100, yrs), mid = b.v * Math.pow(1 + g.v / 100, yrs), hi = b.v * Math.pow(1 + (g.v + 1) / 100, yrs);
      rows.push([{raw: cy(c)}, {n: fmt(lo, 0)}, {n: fmt(mid, 0)}, {n: fmt(hi, 0)}, {n: fmt(g.v, 2) + "%"}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("منخفض (−1 نقطة)", "Low (−1 pp)"), t("المقاس", "Measured"),
                 t("مرتفع (+1 نقطة)", "High (+1 pp)"), t("المعدل المقاس", "Measured rate")], rows,
                t("كل الأرقام من <code>SP.POP.TOTL</code> و<code>SP.POP.GROW</code>، وكلها تقديرات هذا البرنامج إلى 2050.", "All figures from <code>SP.POP.TOTL</code> and <code>SP.POP.GROW</code>, and all are this app's projections to 2050.")),
      f: "pop(2050) = pop(base) * (1 + (g + delta)/100)^(2050 - base),  delta in {-1, 0, +1}",
      cn: t("في كل دولة من الست، الفرق بين السيناريو المنخفض والمرتفع أكبر من الفرق بين السيناريو المقاس وأي منهما. " +
            "أي أن عدم اليقين في المعدل يغطي مساحة واسعة، ولا يصح التعامل مع رقم واحد كأنه الحقيقة. " +
            "الأرقام الثلاثة كلها حساب هذا البرنامج وليست توقعات البنك الدولي.",
            "In every one of the six, the distance between the low and high scenarios is larger than the distance between the measured scenario and either of them. " +
            "So the uncertainty in the rate spans a wide range, and no single number should be treated as the answer. " +
            "All three figures are this app's arithmetic, not World Bank forecasts.")
    };
  }});

ANA.push({n: 90, sec: "sim", c: "identity", inds: [KWH, POPC], cty: "EGY",
  t: ["معدل الكهرباء للفرد اللازم لثبات الإجمالي", "Per-person rate needed to hold the total flat"],
  s: ["إذا زاد السكان، فما معدل الفرد الذي يترك الإجمالي كما هو؟", "If the population grows, what per-person rate leaves the total unchanged?"],
  ctl: [{id: "g", la: "نمو السكان", le: "Population growth", def: 1.73, step: 0.1, min: 0, max: 5, unit: ["%/سنة", "%/yr"]}],
  run: function (v) {
    var g = Number(v.g);
    var need = (1 / (1 + g / 100) - 1) * 100;
    var k = latestOf(KWH, "EGY");
    return {
      html: figs([[t("نمو السكان المفترض", "Population growth assumed"), fmt(g, 2) + "%", t("سنوياً", "per year"), t("اخترته أنت", "set by you")],
                  [t("معدل الفرد اللازم", "Per-person rate needed"), fmt(need, 2) + "%", t("سنوياً", "per year"), t("سلبي", "negative")],
                  [t("آخر استهلاك للفرد", "Latest per-person use"), fmt(k.v, 0), t("ك.و.س", "kWh"), "EG.USE.ELEC.KH.PC · " + k.y]]),
      f: "required_per_person_rate = (1 / (1 + g/100) - 1) * 100\n                            = (1 / " + fmt(1 + g / 100, 4) + " - 1) * 100 = " + fmt(need, 2) + "%",
      as: t("حساب توازن فقط: الإجمالي = للفرد × السكان، ولإبقاء الإجمالي ثابتاً مع سكان أكثر يجب أن ينخفض نصيب الفرد بالمعدل المعروض.", "An equilibrium calculation only: total = per person × population, so holding the total flat while population grows requires the per-person figure to fall by the rate shown."),
      cn: t("لإبقاء إجمالي استهلاك الكهرباء ثابتاً مع نمو سكاني " + fmt(g, 2) + "% سنوياً، يجب أن ينخفض استهلاك الفرد " + fmt(Math.abs(need), 2) +
            "% كل سنة (من حساب المتطابقة <code>EG.USE.ELEC.KH.PC</code> × <code>SP.POP.TOTL</code>). " +
            "هذا رقم توازن رياضي، لا توصية سياسية ولا تقدير لما سيحدث.",
            "Holding total electricity flat while the population grows " + fmt(g, 2) + "% a year requires per-person use to fall " + fmt(Math.abs(need), 2) +
            "% every year (from the identity <code>EG.USE.ELEC.KH.PC</code> × <code>SP.POP.TOTL</code>). " +
            "That is a mathematical balance, not a policy recommendation or a prediction.")
    };
  }});

/* ---- Section 10: limits, method and verification (91–100) ---- */
sec("method", "الحدود والمنهج والتحقق", "Limits, method and verification");

ANA.push({n: 91, sec: "method", c: "missing", inds: META.indicators.map(function (i) { return i.code; }), cty: "EGY",
  t: ["جرد السنوات الناقصة في كل مؤشر", "A census of missing years in every indicator"],
  s: ["عدد الخلايا الناقصة لكل مؤشر بين الدول الست.", "How many cells each indicator is missing across the six countries."],
  run: function () {
    var rows = [], tot = 0, worst = null;
    META.indicators.forEach(function (ind) {
      var miss = 0, firsts = [];
      ALLC.forEach(function (c) { miss += coverage(ind.code, c).gaps.length; firsts.push(lastY(ind.code, c)); });
      tot += miss;
      if (!worst || miss > worst.miss) worst = {code: ind.code, miss: miss};
      rows.push([{raw: esc(iName(ind.code))}, {raw: "<code>" + ind.code + "</code>"}, {n: miss},
                 {n: Math.min.apply(null, firsts) + "–" + Math.max.apply(null, firsts)}]);
    });
    return {
      html: tbl([t("المؤشر", "Indicator"), t("الكود", "Code"), t("خلايا ناقصة", "Missing cells"), t("مدى السنوات المنشورة", "Published range")], rows,
                t("إجمالي الخلايا الناقصة في اللقطة: " + tot + " من " + (META.indicators.length * ALLC.length * 35) + " خلية.", "Missing cells in the snapshot: " + tot + " out of " + (META.indicators.length * ALLC.length * 35) + ".")),
      cn: t("اللقطة تنقصها " + tot + " خلية من أصل " + (META.indicators.length * ALLC.length * 35) + "، وأكثر مؤشر ناقص هو <code>" + worst.code + "</code> بـ " + worst.miss +
            " خلية. كل تحليل في هذا البرنامج يكتب أول وآخر سنة فعلية لكل سلسلة، ولا يستكمل فراغاً ولا يعتبره صفراً.",
            "The snapshot is missing " + tot + " cells out of " + (META.indicators.length * ALLC.length * 35) + ", and the sparsest indicator is <code>" + worst.code + "</code> with " + worst.miss +
            ". Every analysis here names each series' first and last real year, never fills a gap and never treats one as zero.")
    };
  }});

ANA.push({n: 92, sec: "method", c: "missing", inds: [ACC], cty: "TUR",
  t: ["أثر سنة ناقصة على أي حكم", "What a missing year does to a claim"],
  s: ["مثال الوصول للكهرباء في تركيا: لا رقم قبل 2000.", "The Türkiye access example: no figure before 2000."],
  run: function () {
    var rows = [], cv = coverage(ACC, "TUR");
    [1990, 2000, 2010, 2024].forEach(function (y) {
      var v = val(ACC, "TUR", y);
      rows.push([{n: y}, v === null ? {miss: 1} : {n: fmt(v, 1) + "%"}]);
    });
    var c = chg(ACC, "TUR", null, null);
    return {
      html: tbl([t("السنة", "Year"), t("الوصول (EG.ELC.ACCS.ZS)", "Access (EG.ELC.ACCS.ZS)")], rows) +
            figs([[t("أول سنة منشورة", "First published"), String(cv.first), "", "EG.ELC.ACCS.ZS · TUR"],
                  [t("التغير من أول سنة", "Change since first year"), fmt(c.d, 1), t("نقطة مئوية", "pp"), c.y0 + " → " + c.y1]]),
      cn: t("تركيا لا تنشر رقماً لهذا المؤشر قبل 2000، فسنة 1990 تظهر «—» ولا تُعامل كصفر (مؤشر <code>EG.ELC.ACCS.ZS</code>). " +
            "لو كُتب «ارتفع الوصول في تركيا من 1990» لكان ذلك خطأً؛ الصواب ما يفعله التحليل: القياس من " + cv.first + " إلى " + cv.last +
            "، والتغير " + fmt(c.d, 1) + " نقطة مئوية.",
            "Türkiye publishes no figure for this indicator before 2000, so 1990 shows “—” and is not treated as zero (indicator <code>EG.ELC.ACCS.ZS</code>). " +
            "Writing \"access in Türkiye rose from 1990\" would be wrong; what the analysis does instead is measure from " + cv.first + " to " + cv.last +
            ", a change of " + fmt(c.d, 1) + " percentage points.")
    };
  }});

ANA.push({n: 93, sec: "method", c: "corr", inds: [POPC, CO2], cty: "EGY",
  t: ["تزامن عبر الزمن: السكان والانبعاثات", "Co-movement over time: population and emissions"],
  s: ["معامل ارتباط بين سلسلتين عبر 35 سنة، وما يعنيه وما لا يعنيه.", "A correlation between two series over 35 years, and what it does and does not mean."],
  run: function () {
    var xs = [], ys = [];
    for (var y = 1990; y <= 2024; y++) {
      var a = val(POPC, "EGY", y), b = val(CO2, "EGY", y);
      if (a !== null && b !== null) { xs.push(a); ys.push(b); }
    }
    var n = xs.length, mx = 0, my = 0, i;
    for (i = 0; i < n; i++) { mx += xs[i]; my += ys[i]; }
    mx /= n; my /= n;
    var sxy = 0, sxx = 0, syy = 0;
    for (i = 0; i < n; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += Math.pow(xs[i] - mx, 2); syy += Math.pow(ys[i] - my, 2); }
    var r = sxy / Math.sqrt(sxx * syy);
    return {
      html: figs([[t("معامل الارتباط", "Correlation"), fmt(r, 3), "", "1990–2024، " + n + " سنة"],
                  [t("عدد السنوات", "Years used"), String(n), "", t("سنوات كاملة فقط", "complete years only")],
                  [t("سكان 1990", "Population 1990"), fmt(xs[0], 0), "", "SP.POP.TOTL"],
                  [t("سكان 2024", "Population 2024"), fmt(xs[n - 1], 0), "", "SP.POP.TOTL"]]),
      f: "r = sum((x-mx)(y-my)) / sqrt(sum((x-mx)^2) * sum((y-my)^2))",
      as: t("الارتباط محسوب على سلسلتين تصاعديتين عبر الزمن؛ أي سلسلتين تتجهان صعوداً تعطيان ارتباطاً عالياً بغير أن تكون بينهما علاقة سبب.", "The correlation is between two series that both trend upward over time; any two rising series give a high correlation without a causal link."),
      cn: t("معامل الارتباط بين سكان مصر وانبعاثاتها للفرد بين 1990 و2024 هو " + fmt(r, 3) + " (مؤشرا <code>SP.POP.TOTL</code> و<code>EN.GHG.CO2.PC.CE.AR5</code>). " +
            "الرقم عالٍ، لكنه لا يقول إن السكان سبب الانبعاثات: السلسلتان تتجهان صعوداً بمرور الوقت، وأي سلسلتين كذلك تعطيان ارتباطاً عالياً. " +
            "لهذا لا يستنتج هذا البرنامج سبباً من ارتباط.",
            "The correlation between Egypt's population and its per-person emissions over 1990–2024 is " + fmt(r, 3) + " (indicators <code>SP.POP.TOTL</code> and <code>EN.GHG.CO2.PC.CE.AR5</code>). " +
            "The number is high, but it does not say population causes emissions: both series trend upward over time, and any two such series would correlate. " +
            "That is why this app never infers cause from correlation.")
    };
  }});

ANA.push({n: 94, sec: "method", c: "index", inds: META.indicators.map(function (i) { return i.code; }), cty: "EGY",
  t: ["كل المؤشرات على مقياس واحد", "Every indicator on one scale"],
  s: ["كل سلسلة بمقياس أول سنة = 100، لترى ما ارتفع وما انخفض.", "Each series indexed to 100 at its first year, to see what rose and fell."],
  run: function () {
    var rows = [], up = 0, down = 0;
    META.indicators.forEach(function (ind) {
      var cv = coverage(ind.code, "EGY");
      if (!cv.first) { rows.push([{raw: esc(iName(ind.code))}, {miss: 1}, {miss: 1}]); return; }
      var base = val(ind.code, "EGY", cv.first), last = val(ind.code, "EGY", cv.last);
      var idx = last / base * 100;
      if (idx > 100) up++; else down++;
      rows.push([{raw: esc(iName(ind.code))}, {n: cv.first + "–" + cv.last}, {n: fmt(idx, 1)}]);
    });
    return {
      html: tbl([t("المؤشر", "Indicator"), t("المدى", "Range"), t("المقياس في آخر سنة (الأولى = 100)", "Index at latest (first = 100)")], rows,
                t("كل مؤشر بمقياس سنته الأولى، لأن السنوات الأولى تختلف بين المؤشرات.", "Each indicator indexed to its own first year, because first years differ between indicators.")),
      f: "index(latest) = value(latest) / value(first_available) * 100",
      cn: t("على مقياس سنته الأولى، ارتفعت " + up + " مؤشرات من العشرة لمصر وانخفضت " + down + " (كل مؤشر من سنته الأولى). " +
            "المقياس يوضح الاتجاه داخل السلسلة، ولا يقارن المستويات بين مؤشرات مختلفة الوحدات؛ المقارنة هنا في الاتجاه فقط.",
            "Indexed to its own first year, " + up + " of the ten indicators rose for Egypt and " + down + " fell. " +
            "An index shows direction inside one series; it does not compare levels across indicators with different units, only directions.")
    };
  }});

ANA.push({n: 95, sec: "method", c: "rank", inds: META.indicators.map(function (i) { return i.code; }), cty: "EGY",
  t: ["هل تغيّر ترتيب مصر بين الست؟", "Has Egypt's rank among the six moved?"],
  s: ["الترتيب في أول سنة متاحة وآخر سنة، لكل مؤشر.", "The rank in each indicator's first and latest available year."],
  run: function () {
    var rows = [], moved = 0, same = 0;
    META.indicators.forEach(function (ind) {
      var cv = coverage(ind.code, "EGY");
      if (!cv.first) { rows.push([{raw: esc(iName(ind.code))}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      var r0 = rankOf(ind.code, "EGY", cv.first), r1 = rankOf(ind.code, "EGY", cv.last);
      if (r0 !== r1) moved++; else same++;
      rows.push([{raw: esc(iName(ind.code))}, {n: r0 + " (" + cv.first + ")"}, {n: r1 + " (" + cv.last + ")"}, {n: (r1 < r0 ? "+" : r1 > r0 ? "−" : "0")}]);
    });
    return {
      html: tbl([t("المؤشر", "Indicator"), t("الترتيب في أول سنة", "Rank at first year"),
                 t("الترتيب في آخر سنة", "Rank at latest year"), t("الاتجاه", "Direction")], rows,
                t("الترتيب من 6، والأعلى رقماً هو الأول. «+» تعني تقدماً في الترتيب.", "Rank out of 6 with the highest figure first. “+” means a move up.")),
      cn: t("تغيّر ترتيب مصر في " + moved + " مؤشرات من العشرة وبقي كما هو في " + same + " (كل مؤشر بين أول سنة متاحة وآخر سنة). " +
            "الترتيب بين ست دول فقط، وقد يتغير بتغير مجموعة المقارنة، فليس مرتبة عالمية.",
            "Egypt's rank moved in " + moved + " of the ten indicators and stayed put in " + same + " (each indicator between its first and latest available year). " +
            "This is a rank among six countries only and would change with a different comparison group; it is not a world position.")
    };
  }});

ANA.push({n: 96, sec: "method", c: "limit", inds: META.indicators.map(function (i) { return i.code; }), cty: "EGY",
  t: ["أسئلة لا تجيب عنها هذه البيانات", "Questions this data does not answer"],
  s: ["قائمة صريحة بما لا يمكن استنتاجه، لتفادي قراءة أكبر من البيانات.", "An explicit list of what cannot be concluded, to prevent over-reading."],
  run: function () {
    var rows = [
      [t("لماذا تغيّر مؤشر؟", "Why did an indicator change?"), t("البيانات أرقام بلا أسباب؛ أي سبب يحتاج مصدراً آخر.", "The data are numbers without causes; any cause needs another source.")],
      [t("من داخل البلد يستفيد؟", "Who inside the country benefits?"), t("كل المؤشرات متوسطات وطنية، لا توزيعاً بين الأسر أو المناطق.", "All indicators are national averages, not a distribution across households or regions.")],
      [t("هل الخدمة جيدة؟", "Is the service any good?"), t("الوصول للكهرباء يقيس التوصيل لا ساعات الانقطاع ولا الجهد.", "Electricity access measures connection, not hours of outage or voltage.")],
      [t("كم تساوي الأجور فعلاً؟", "What do wages really buy?"), t("الدخل بالدولار الجاري بلا تعديل أسعار ولا قوة شرائية.", "Income is current dollars with no price adjustment and no purchasing power.")],
      [t("ما حجم الاقتصاد غير الرسمي؟", "How large is the informal economy?"), t("لا يوجد في هذه اللقطة أي مؤشر عنه.", "This snapshot holds no indicator for it.")],
      [t("ما رقم 2025؟", "What is the 2025 figure?"), t("آخر سنة في اللقطة 2024، وبعض السلاسل تنتهي قبلها.", "The snapshot's last year is 2024, and some series end earlier.")],
      [t("هل التحضر سبب النمو؟", "Does urbanisation cause growth?"), t("البيانات تسمح بوصف التزامن فقط، لا بإثبات السبب.", "The data allow describing co-movement only, not establishing cause.")]
    ];
    return {
      html: tbl([t("السؤال", "Question"), t("لماذا لا تجيب عنه هذه البيانات", "Why this data cannot answer it")], rows),
      cn: t("هذه القائمة هي حدود اللقطة، وكلها مكتوبة لأن القراءة الأكبر من البيانات خطأ شائع. " +
            "البرنامج يجيب عن أسئلة الوصف والمقارنة والحساب، ويترك أسئلة السبب والتوزيع والجودة لمصادر أخرى.",
            "This list is the snapshot's boundary, written out because over-reading data is a common error. " +
            "The app answers description, comparison and arithmetic; questions of cause, distribution and quality belong to other sources.")
    };
  }});

ANA.push({n: 97, sec: "method", c: "missing", inds: META.indicators.map(function (i) { return i.code; }), cty: "EGY",
  t: ["اكتمال البيانات لكل دولة", "Data completeness for each country"],
  s: ["نسبة الخلايا الموجودة من إجمالي الخلايا الممكنة.", "The share of cells present out of all possible cells."],
  run: function () {
    var rows = [], best = null;
    ALLC.forEach(function (c) {
      var have = 0, total = 0;
      META.indicators.forEach(function (ind) {
        var cv = coverage(ind.code, c);
        have += cv.n; total += 35;
      });
      var pctv = have / total * 100;
      if (!best || pctv > best.pct) best = {c: c, pct: pctv};
      rows.push([{raw: cy(c)}, {n: fmt(have, 0)}, {n: fmt(total, 0)}, {n: fmt(pctv, 1) + "%"}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("خلايا موجودة", "Cells present"), t("خلايا ممكنة", "Cells possible"), t("الاكتمال", "Completeness")], rows,
                t("الممكن = 10 مؤشرات × 35 سنة (1990–2024).", "Possible = 10 indicators × 35 years (1990–2024).")),
      cn: t("أعلى اكتمال بين الست هو " + cy(best.c) + " بنسبة " + fmt(best.pct, 1) + "% (10 مؤشرات × 35 سنة). " +
            "الاكتمال العالي لا يعني دقة أعلى، بل يعني فقط أن خلايا أقل ناقصة؛ والدول الناقصة تظهر في تحليل 91.",
            "The most complete of the six is " + cy(best.c) + " at " + fmt(best.pct, 1) + "% (10 indicators × 35 years). " +
            "Higher completeness does not mean higher accuracy; it only means fewer missing cells, and the gaps are listed in analysis 91.")
    };
  }});

ANA.push({n: 98, sec: "method", c: "limit", inds: META.indicators.map(function (i) { return i.code; }), cty: "EGY",
  t: ["أعد حساب أي رقم بنفسك", "Recompute any figure yourself"],
  s: ["اختر مؤشراً ودولة وسنة، وسترى القيمة ومسار الواجهة الذي يأتي منه الرقم.", "Pick an indicator, country and year to see the value and the API path it comes from."],
  ctl: [{id: "ind", la: "المؤشر", le: "Indicator", def: "SP.POP.TOTL", opts: META.indicators.map(function (i) { return {v: i.code, l: [i.ar, i.en]}; })},
        {id: "ctry", la: "الدولة", le: "Country", def: "EGY", opts: META.countries.map(function (c) { return {v: c.code, l: [c.ar, c.en]}; })},
        {id: "year", la: "السنة", le: "Year", def: "2024", opts: (function () { var o = []; for (var y = META.year_max; y >= META.year_min; y--) o.push({v: String(y), l: [String(y), String(y)]}); return o; })()}],
  run: function (v) {
    var code = v.ind, c = v.ctry, y = parseInt(v.year, 10);
    var value = val(code, c, y), cv = coverage(code, c);
    var url = "https://api.worldbank.org/v2/country/" + c + "/indicator/" + code + "?format=json&date=" + y;
    return {
      html: figs([[t("القيمة في اللقطة", "Value in the snapshot"), value === null ? "—" : fmt(value, decOf(code)), iUnit(code), "snapshot.json · " + y],
                  [t("الوحدة", "Unit"), esc(iUnit(code)), "", t("من عنوان المؤشر", "from the indicator title")],
                  [t("المؤشر", "Indicator"), '<span class="tiny">' + esc(nameOf(code)) + "</span>", "", code],
                  [t("لقطة البيانات", "Data snapshot"), META.retrieved_utc.slice(0, 10), "", t("تاريخ السحب", "retrieval date")]]),
      html2: "",
      f: url,
      as: t("مسار الواجهة أعلاه يعيد الرقم نفسه من البنك الدولي عند فتحه في المتصفح (بشرط ألا يكون البنك قد حدّث القيمة بعد تاريخ اللقطة). " +
            "لو كانت السنة غير منشورة لهذه الدولة، تظهر «—» ولا شيء غيرها.", "The API path above returns the same figure from the World Bank when opened in a browser, provided the Bank has not revised the value after the snapshot date. " +
            "If the year is not published for this country, the figure shows “—” and nothing else."),
      cn: (value === null
        ? t("لا ينشر البنك الدولي رقماً للمؤشر <code>" + code + "</code> في " + cy(c) + " لسنة " + y + "؛ أول سنة منشورة " + cv.first + " وآخرها " + cv.last + ". " +
            "البرنامج يعرض «—» ولا يقدّر بديلاً.",
            "The World Bank publishes no figure for <code>" + code + "</code> in " + cy(c) + " for " + y + "; the published range is " + cv.first + " to " + cv.last + ". " +
            "The app shows “—” and estimates nothing.")
        : t("قيمة <code>" + code + "</code> في " + cy(c) + " لسنة " + y + " هي " + fmt(value, decOf(code)) + " " + iUnit(code) + "، مأخوذة كما هي من اللقطة. " +
            "المسار في المربع أدناه يعيد الرقم نفسه من واجهة البنك الدولي، فيمكن التحقق منه دون وسيط.",
            "The value of <code>" + code + "</code> in " + cy(c) + " for " + y + " is " + fmt(value, decOf(code)) + " " + iUnit(code) + ", taken unchanged from the snapshot. " +
            "The path below returns the same figure from the World Bank API, so it can be checked without a middleman."))
    };
  }});

ANA.push({n: 100, sec: "method", c: "limit", inds: META.indicators.map(function (i) { return i.code; }), cty: "EGY",
  t: ["ماذا يتغير إذا تحدثت البيانات؟", "What changes when the data is refreshed"],
  s: ["أي تحليل يعتمد على أي مؤشر، وما يحتاج إعادة تشغيل.", "Which analysis rests on which indicator, and what needs re-running."],
  run: function () {
    var counts = {}, rows = [];
    META.indicators.forEach(function (ind) { counts[ind.code] = 0; });
    ANA.forEach(function (a) {
      if (a.n >= 100) return;
      (a.inds || []).forEach(function (code) { if (counts[code] !== undefined) counts[code]++; });
    });
    META.indicators.forEach(function (ind) {
      rows.push([{raw: esc(iName(ind.code))}, {raw: "<code>" + ind.code + "</code>"}, {n: counts[ind.code]},
                 {n: lastY(ind.code, "EGY") || "—"}]);
    });
    var most = null;
    META.indicators.forEach(function (ind) { if (!most || counts[ind.code] > counts[most]) most = ind.code; });
    return {
      html: tbl([t("المؤشر", "Indicator"), t("الكود", "Code"), t("تحليلات تعتمد عليه", "Analyses using it"),
                 t("آخر سنة لمصر", "Last year for Egypt")], rows,
                t("عدد التحليلات من 1 إلى 99 التي تقرأ هذا المؤشر.", "How many of analyses 1 to 99 read this indicator.")),
      f: "refresh:  python3 build/fetch.py   then   python3 build/build.py\nverify:   python3 build/verify_sample.py",
      as: t("تحديث البنك لسلسلة يغير أرقام كل تحليل يقرأها؛ النصوص مكتوبة على الأرقام المحسوبة فلا حاجة لتعديلها يدوياً.", "When the Bank revises a series, every analysis reading it changes its numbers; the wording is built on the computed values, so nothing needs editing by hand."),
      cn: t("أكثر مؤشر تستند إليه التحليلات هو <code>" + most + "</code> بـ " + counts[most] + " تحليلاً من 99. " +
            "عند تحديث البيانات، يكفي تشغيل سحب جديد ثم إعادة البناء: كل تحليل يعيد حساب أرقامه ونصوصه من اللقطة الجديدة، " +
            "وما ينتهي من سلسلة قبل 2024 يبقى منتهياً ويُذكر بسنة آخره.",
            "The most used indicator is <code>" + most + "</code>, behind " + counts[most] + " of the 99 analyses. " +
            "To refresh, run a new fetch and rebuild: every analysis recomputes its numbers and wording from the new snapshot, " +
            "and any series that ends before 2024 still ends there and still names its last year.")
    };
  }});
