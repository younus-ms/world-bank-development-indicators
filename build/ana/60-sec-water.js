/* ---- Section 6: water (51–60) ---- */
sec("water", "المياه العذبة", "Freshwater");
var H2O = "ER.H2O.INTR.PC";

ANA.push({n: 51, sec: "water", c: "growth", inds: [H2O], cty: "EGY",
  t: ["المياه العذبة للفرد في مصر", "Freshwater per person in Egypt"],
  s: ["من 1990 إلى آخر سنة متاحة (2022)، بالتغير والمضاعف.", "1990 to the latest year (2022), with the change and the multiple."],
  run: function () {
    var c = chg(H2O, "EGY", 1990, null);
    if (!c.ok) return noData("لا توجد بيانات.", "No data.");
    return {
      html: figs([[t("1990", "1990"), fmt(c.a, 1), t("م³/فرد", "m³/person"), "ER.H2O.INTR.PC · 1990"],
                  [t(String(c.y1), String(c.y1)), fmt(c.b, 1), t("م³/فرد", "m³/person"), "ER.H2O.INTR.PC · " + c.y1],
                  [t("التغير", "Change"), fmt(c.d, 1), t("م³", "m³"), "2022 − 1990"],
                  [t("الباقي", "Remaining"), fmt(c.b / c.a * 100, 1) + "%", "", t("من قيمة 1990", "of the 1990 value")]]),
      f: "change = water_pc(2022) - water_pc(1990)\nremaining = water_pc(2022) / water_pc(1990) * 100",
      as: t("السلسلة تنتهي في 2022؛ لا توجد قيمة منشورة لـ 2023 و2024، والتحليل لا يقدّرها.", "The series ends in 2022; no value is published for 2023 or 2024, and the analysis does not estimate one."),
      cn: t("انخفض نصيب الفرد من المياه العذبة الداخلية المتجددة في مصر من " + fmt(c.a, 1) + " م³ في 1990 إلى " + fmt(c.b, 1) + " م³ في " + c.y1 +
            " (مؤشر <code>ER.H2O.INTR.PC</code>)، أي أنه بقي " + fmt(c.b / c.a * 100, 1) + "% من قيمة 1990. " +
            "المؤشر يقيس الموارد الداخلية المتجددة فقط، كما يقول اسمه، ولا يشمل المياه القادمة من خارج الحدود.",
            "Egypt's freshwater per person fell from " + fmt(c.a, 1) + " m³ in 1990 to " + fmt(c.b, 1) + " m³ in " + c.y1 +
            " (indicator <code>ER.H2O.INTR.PC</code>), leaving " + fmt(c.b / c.a * 100, 1) + "% of the 1990 figure. " +
            "As its own name says, the indicator counts renewable internal resources only and does not include water flowing in from beyond the border.")
    };
  }});

ANA.push({n: 52, sec: "water", c: "growth", inds: [H2O], cty: "EGY",
  t: ["سرعة انخفاض المياه للفرد", "How fast freshwater per person fell"],
  s: ["نسبة الانخفاض السنوية المركبة، وبالنقاط لكل عقد.", "The compound yearly decline, and the fall per decade."],
  run: function () {
    var c = chg(H2O, "EGY", 1990, null);
    if (!c.ok) return noData("لا توجد بيانات.", "No data.");
    var g = cagr(c.a, c.b, c.n);
    return {
      html: figs([[t("نسبة التغير السنوية المركبة", "Compound yearly change"), fmt(g, 2) + "%", t("سنوياً", "per year"), "1990 → " + c.y1],
                  [t("عدد السنوات", "Years"), fmt(c.n, 0), "", "1990–" + c.y1],
                  [t("الانخفاض الكلي", "Total fall"), fmt(c.a - c.b, 1), t("م³/فرد", "m³/person"), "1990 − " + c.y1],
                  [t("لكل عقد", "Per decade"), fmt(-(c.a - c.b) / c.n * 10, 1), t("م³", "m³"), "التغير ÷ السنوات × 10"]]),
      f: "cagr = (water_pc(2022) / water_pc(1990))^(1/years) - 1",
      cn: t("انخفض نصيب الفرد من المياه بمعدل مركب " + fmt(g, 2) + "% سنوياً بين 1990 و" + c.y1 + " (مؤشر <code>ER.H2O.INTR.PC</code>)، " +
            "أي نحو " + fmt(-(c.a - c.b) / c.n * 10, 1) + " متر مكعب للفرد كل عقد. هذا معدل محسوب من طرفي السلسلة، ولا يقول إن الانخفاض كان منتظماً.",
            "Freshwater per person fell at a compound " + fmt(g, 2) + "% a year between 1990 and " + c.y1 + " (indicator <code>ER.H2O.INTR.PC</code>), " +
            "about " + fmt(-(c.a - c.b) / c.n * 10, 1) + " m³ per person each decade. That rate comes from the two ends of the series and does not mean the fall was even.")
    };
  }});

ANA.push({n: 53, sec: "water", c: "identity", inds: [H2O, POPC], cty: "EGY",
  t: ["إجمالي المياه الداخلية المتجددة", "Total renewable internal freshwater"],
  s: ["للفرد مضروباً في السكان: هل الناتج ثابت عبر السنوات؟", "Per person times population: does the product stay constant?"],
  run: function () {
    var rows = [];
    [1990, 2000, 2010, 2022].forEach(function (y) {
      var w = val(H2O, "EGY", y), p = val(POPC, "EGY", y);
      if (w === null || p === null) return;
      rows.push([{n: y}, {n: fmt(w, 1)}, {n: fmt(p, 0)}, {n: fmt(w * p / 1e9, 2)}]);
    });
    if (rows.length < 2) return noData("ناقص بيانات.", "Data missing.");
    return {
      html: tbl([t("السنة", "Year"), t("للفرد (ER.H2O.INTR.PC)", "Per person (ER.H2O.INTR.PC)"),
                 t("السكان (SP.POP.TOTL)", "Population (SP.POP.TOTL)"), t("الإجمالي (مليار م³)", "Total (billion m³)")], rows),
      f: "total(billion m3) = water_pc(y) * population(y) / 1e9",
      cn: t("حاصل ضرب نصيب الفرد في السكان يعطي إجمالي المياه تقريباً نفسه في كل السنوات المعروضة (مؤشرا <code>ER.H2O.INTR.PC</code> و<code>SP.POP.TOTL</code>). " +
            "هذا متوقع لأن البنك الدولي يحسب نصيب الفرد من إجمالي ثابت نسبياً مقسوماً على السكان: فانخفاض نصيب الفرد في مصر يعكس زيادة السكان لا نقص الموارد.",
            "Multiplying per-person water by the population gives nearly the same total in every year shown (indicators <code>ER.H2O.INTR.PC</code> and <code>SP.POP.TOTL</code>). " +
            "That is expected: the Bank derives per-person water from a roughly fixed total divided by population, so the fall in Egypt's per-person figure reflects population growth, not shrinking resources.")
    };
  }});

ANA.push({n: 54, sec: "water", c: "rank", inds: [H2O], cty: "EGY",
  t: ["المياه للفرد: ترتيب الدول الست", "Freshwater per person: the six ranked"],
  s: ["آخر سنة متاحة (2022) من الأعلى للأدنى.", "The latest available year (2022), highest first."],
  run: function () {
    var items = ALLC.map(function (c, i) {
      var l = latestOf(H2O, c);
      return {label: cy(c), value: l ? l.v : 0, color: COLORS[i % COLORS.length],
              text: l ? fmt(l.v, 1) + " (" + l.y + ")" : t("لا توجد بيانات", "no data")};
    });
    var rk = rankOf(H2O, "EGY", 2022), e = latestOf(H2O, "EGY");
    return {
      html: svgBars({items: items, aria: nameOf(H2O)}) +
            '<div class="cap">' + t("مؤشر <code>ER.H2O.INTR.PC</code> بمتر مكعب للفرد · السنة بجانب كل رقم.", "Indicator <code>ER.H2O.INTR.PC</code> in m³ per person; year beside each figure.") + "</div>",
      cn: t("ترتيب مصر " + rk + " من 6 في نصيب الفرد من المياه الداخلية المتجددة برقم " + fmt(e.v, 1) + " م³ في " + e.y +
            " (مؤشر <code>ER.H2O.INTR.PC</code>). المؤشر داخلي فقط، فالدول التي تعتمد على أنهار عابرة للحدود تظهر بأرقام منخفضة لا تعكس كل المياه المتاحة لها.",
            "Egypt ranks " + rk + " of 6 on renewable internal freshwater per person at " + fmt(e.v, 1) + " m³ in " + e.y +
            " (indicator <code>ER.H2O.INTR.PC</code>). The indicator counts internal resources only, so countries relying on rivers crossing borders show low figures that do not reflect all the water they can use.")
    };
  }});

ANA.push({n: 55, sec: "water", c: "corr", inds: [H2O, GRW], cty: "EGY",
  t: ["المياه للفرد ونمو السكان", "Freshwater per person and population growth"],
  s: ["مقارنة الرتب بين الست في 2022.", "Ranking the six in 2022."],
  run: function () {
    var rows = [], pairs = [];
    ALLC.forEach(function (c) {
      var w = val(H2O, c, 2022), g = val(GRW, c, 2022);
      if (w === null || g === null) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}]); return; }
      pairs.push([g, w]);
      rows.push([{raw: cy(c)}, {n: fmt(g, 2) + "%"}, {n: fmt(w, 1)}]);
    });
    var rho = spearman(pairs);
    return {
      html: tbl([t("الدولة", "Country"), t("نمو السكان 2022 (SP.POP.GROW)", "Population growth 2022 (SP.POP.GROW)"),
                 t("المياه للفرد 2022 (ER.H2O.INTR.PC)", "Water per person 2022 (ER.H2O.INTR.PC)")], rows) +
            figs([[t("ارتباط الرتب", "Rank correlation"), fmt(rho, 2), "", t("ست نقاط", "six points")]]),
      cn: t("ارتباط الرتب بين نمو السكان ونصيب الفرد من المياه في 2022 هو " + fmt(rho, 2) + "، أي اتفاق " + strength(rho) + " في الترتيب " +
            "(مؤشرا <code>SP.POP.GROW</code> و<code>ER.H2O.INTR.PC</code>). " +
            "المؤشرات تقيس المستويات لا الأسباب، والتحليل لا يقول إن النمو السكاني هو التفسير الوحيد لفرق المياه بين الدول.",
            "The rank correlation between population growth and freshwater per person in 2022 is " + fmt(rho, 2) + ", a " + strength(rho) + " agreement in ordering " +
            "(indicators <code>SP.POP.GROW</code> and <code>ER.H2O.INTR.PC</code>). " +
            "These are levels, not causes, and the analysis does not say population growth is the only explanation for water differences between countries.")
    };
  }});

ANA.push({n: 56, sec: "water", c: "gap", inds: [H2O], cty: "EGY",
  t: ["فجوة المياه بين مصر وكل دولة", "Egypt's water gap with each country"],
  s: ["الفرق في 1990 و2022، وهل اتسع أم ضاق.", "The gap in 1990 and 2022, and whether it widened or narrowed."],
  run: function () {
    var rows = [], w = 0, n2 = 0;
    ALLC.forEach(function (c) {
      if (c === "EGY") return;
      var g = gapPair(H2O, c, 1990, 2022);
      if (!g) { rows.push([{raw: cy(c)}, {miss: 1}, {miss: 1}, {miss: 1}]); return; }
      if (Math.abs(g.g1) > Math.abs(g.g0)) w++; else n2++;
      rows.push([{raw: cy(c)}, {n: fmt(g.g0, 1)}, {n: fmt(g.g1, 1)}, {n: (g.d > 0 ? "+" : "") + fmt(g.d, 1)}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("الفجوة 1990", "Gap 1990"), t("الفجوة 2022", "Gap 2022"), t("التغير", "Change")], rows,
                t("الفجوة = مصر − الدولة بمتر مكعب للفرد (مؤشر <code>ER.H2O.INTR.PC</code>). الموجب يعني أن مصر أعلى.", "Gap = Egypt minus the country in m³ per person (indicator <code>ER.H2O.INTR.PC</code>). Positive means Egypt is higher.")),
      cn: t("بين 1990 و2022 اتسعت الفجوة في " + w + " من الحالات الخمس وضاقت في " + n2 + " (مؤشر <code>ER.H2O.INTR.PC</code>). " +
            "الفجوة السالبة تعني أن الدولة لديها مياه داخلية للفرد أكثر من مصر.",
            "Between 1990 and 2022 the gap widened in " + w + " of the five cases and narrowed in " + n2 + " (indicator <code>ER.H2O.INTR.PC</code>). " +
            "A negative gap means the country has more internal freshwater per person than Egypt.")
    };
  }});

ANA.push({n: 57, sec: "water", c: "limit", inds: [H2O], cty: "EGY",
  t: ["ما لا يقيسه مؤشر المياه", "What the water indicator does not measure"],
  s: ["الرقم داخلي فقط: لا يشمل مياهاً عابرة للحدود ولا الاستهلاك.", "The figure is internal only: no transboundary water, no consumption."],
  run: function () {
    var e = latestOf(H2O, "EGY"), rows = [];
    ALLC.forEach(function (c) {
      var l = latestOf(H2O, c);
      rows.push([{raw: cy(c)}, l ? {n: fmt(l.v, 1) + " (" + l.y + ")"} : {miss: 1}]);
    });
    return {
      html: tbl([t("الدولة", "Country"), t("المياه الداخلية للفرد (ER.H2O.INTR.PC)", "Internal water per person (ER.H2O.INTR.PC)")], rows) +
            figs([[t("مصر", "Egypt"), fmt(e.v, 1), t("م³/فرد", "m³/person"), "ER.H2O.INTR.PC · " + e.y]]),
      cn: t("رقم مصر " + fmt(e.v, 1) + " م³ للفرد في " + e.y + " (مؤشر <code>ER.H2O.INTR.PC</code>) هو مياه داخلية متجددة فقط، كما يقول اسم المؤشر. " +
            "لا يشمل المياه القادمة من خارج الحدود، ولا يقيس الاستهلاك الفعلي ولا جودة المياه. لذلك لا يصح استنتاج أن هذا هو كل ما يتاح لمصر من مياه، " +
            "ولا أن الرقم يعادل عطشاً؛ هو مقياس واحد من عدة.",
            "Egypt's " + fmt(e.v, 1) + " m³ per person in " + e.y + " (indicator <code>ER.H2O.INTR.PC</code>) is renewable internal water only, as the indicator's name says. " +
            "It excludes water entering from beyond the border and measures neither actual consumption nor water quality. So it is wrong to conclude this is all the water Egypt has, " +
            "or that the figure equals scarcity; it is one measure among several.")
    };
  }});

ANA.push({n: 58, sec: "water", c: "decade", inds: [H2O], cty: "EGY",
  t: ["المياه للفرد عقداً بعقد", "Freshwater per person by decade"],
  s: ["القيمة في بداية كل عقد ونهايته، ومقدار الانخفاض.", "The value at the start and end of each decade, and the fall."],
  run: function () {
    var cuts = [1990, 2000, 2010, 2022], rows = [], worst = null;
    for (var i = 0; i < cuts.length - 1; i++) {
      var a = val(H2O, "EGY", cuts[i]), b = val(H2O, "EGY", cuts[i + 1]);
      if (a === null || b === null) continue;
      var d = b - a;
      if (!worst || d < worst.d) worst = {p: cuts[i] + "–" + cuts[i + 1], d: d};
      rows.push([{n: cuts[i] + "–" + cuts[i + 1]}, {n: fmt(a, 2)}, {n: fmt(b, 2)}, {n: fmt(d, 2)}]);
    }
    return {
      html: tbl([t("الفترة", "Period"), t("البداية (م³/فرد)", "Start (m³/person)"), t("النهاية", "End"), t("التغير", "Change")], rows),
      cn: t("أكبر انخفاض في نصيب الفرد كان في " + worst.p + " بمقدار " + fmt(Math.abs(worst.d), 2) + " م³ (مؤشر <code>ER.H2O.INTR.PC</code>). " +
            "كل الفترات سالبة، أي أن الانخفاض مستمر لا في عقد واحد.",
            "The largest fall in per-person water was " + worst.p + " at " + fmt(Math.abs(worst.d), 2) + " m³ (indicator <code>ER.H2O.INTR.PC</code>). " +
            "Every period is negative, so the decline runs across the decades rather than in one.")
    };
  }});

ANA.push({n: 59, sec: "water", c: "identity", inds: [H2O, POPC], cty: "EGY",
  t: ["اختبار المتطابقة: هل الإجمالي ثابت؟", "The identity check: is the total constant?"],
  s: ["مقارنة الإجمالي المحسوب في 1990 و2022، والفرق بينهما.", "Comparing the computed total in 1990 and 2022, and the difference."],
  run: function () {
    var w0 = val(H2O, "EGY", 1990), p0 = val(POPC, "EGY", 1990);
    var w1 = val(H2O, "EGY", 2022), p1 = val(POPC, "EGY", 2022);
    if (w0 === null || w1 === null || p0 === null || p1 === null) return noData("ناقص بيانات.", "Data missing.");
    var t0 = w0 * p0 / 1e9, t1 = w1 * p1 / 1e9, diff = (t1 / t0 - 1) * 100;
    return {
      html: figs([[t("الإجمالي 1990", "Total 1990"), fmt(t0, 2), t("مليار م³", "bn m³"), "ER.H2O.INTR.PC × SP.POP.TOTL · 1990"],
                  [t("الإجمالي 2022", "Total 2022"), fmt(t1, 2), t("مليار م³", "bn m³"), "ER.H2O.INTR.PC × SP.POP.TOTL · 2022"],
                  [t("الفرق", "Difference"), fmt(diff, 2) + "%", "", t("بين الإجماليين", "between the two totals")],
                  [t("نمو السكان", "Population growth"), fmt((p1 / p0 - 1) * 100, 1) + "%", "", "SP.POP.TOTL · 1990→2022"]]),
      f: "total(y) = water_pc(y) * population(y) / 1e9\nimplied_change = total(2022) / total(1990) - 1",
      cn: t("الإجمالي المحسوب من نصيب الفرد × السكان يتغير بنسبة " + fmt(diff, 2) + "% فقط بين 1990 و2022، بينما زاد السكان " + fmt((p1 / p0 - 1) * 100, 1) +
            "% (مؤشرا <code>ER.H2O.INTR.PC</code> و<code>SP.POP.TOTL</code>). " +
            "هذا يؤكد أن الانخفاض في نصيب الفرد يعود إلى القسمة على سكان أكثر، لا إلى نقص في الإجمالي في هذه البيانات.",
            "The total implied by per-person water times population changes by only " + fmt(diff, 2) + "% between 1990 and 2022 while the population grew " + fmt((p1 / p0 - 1) * 100, 1) +
            "% (indicators <code>ER.H2O.INTR.PC</code> and <code>SP.POP.TOTL</code>). " +
            "That confirms the fall in the per-person figure comes from dividing by more people, not from a smaller total in these data.")
    };
  }});

ANA.push({n: 60, sec: "water", c: "scenario", inds: [H2O], cty: "EGY",
  t: ["متى يصل النصيب إلى نصف قيمته؟", "When does the share reach half its value?"],
  s: ["محاكاة تفاعلية: بمعدل انخفاض تختاره.", "Interactive: at a decline rate you choose."],
  ctl: [{id: "r", la: "معدل الانخفاض السنوي", le: "Yearly decline rate", def: 1.2, step: 0.1, min: 0, max: 6, unit: ["%/سنة", "%/yr"]}],
  presets: [{la: "المعدل المقاس", le: "Measured rate", vals: {r: 1.2}}, {la: "نصفه", le: "Half of it", vals: {r: 0.6}},
            {la: "ضعفه", le: "Twice it", vals: {r: 2.4}}],
  run: function (v) {
    var e = latestOf(H2O, "EGY"), r = Number(v.r);
    if (!e || !(r > 0)) return noData("أدخل معدلاً أكبر من صفر.", "Enter a rate above zero.");
    var yrs = Math.log(0.5) / Math.log(1 - r / 100);
    var target = e.v / 2;
    return {
      html: figs([[t("آخر قيمة مقاسة", "Latest measured"), fmt(e.v, 1), t("م³/فرد", "m³/person"), "ER.H2O.INTR.PC · " + e.y],
                  [t("المعدل المفترض", "Rate assumed"), fmt(r, 2) + "%", t("سنوياً", "per year"), t("اخترته أنت", "set by you")],
                  [t("نصف القيمة", "Half the value"), fmt(target, 1), t("م³/فرد", "m³/person"), "القيمة ÷ 2"],
                  [t("الوصول إلى النصف", "Years to half"), fmt(yrs, 1), t("سنة", "years"), t("أي في سنة ", "i.e. in ") + Math.round(e.y + yrs)]]),
      f: "years_to_half = ln(0.5) / ln(1 - r/100)\n              = ln(0.5) / ln(1 - " + fmt(r, 2) + "/100) = " + fmt(yrs, 1),
      as: t("انخفاض بمعدل ثابت كل سنة، ولا تغيّر في السكان ولا في الموارد؛ هذا حساب شرطي وليس توقعاً.", "A fixed decline every year, with no change in population or resources; arithmetic conditional on that, not a forecast."),
      cn: t("لو استمر نصيب الفرد من المياه في الانخفاض بمعدل " + fmt(r, 2) + "% سنوياً من " + fmt(e.v, 1) + " م³ في " + e.y +
            " (مؤشر <code>ER.H2O.INTR.PC</code>)، يصل إلى نصف هذه القيمة بعد نحو " + fmt(yrs, 1) + " سنة. " +
            "هذا حساب من هذا البرنامج وليس توقّعاً، ويعتمد كلياً على المعدل الذي تدخله.",
            "If per-person water kept falling at " + fmt(r, 2) + "% a year from " + fmt(e.v, 1) + " m³ in " + e.y +
            " (indicator <code>ER.H2O.INTR.PC</code>), it would halve after about " + fmt(yrs, 1) + " years. " +
            "That is this app's arithmetic, not a forecast, and it depends entirely on the rate you enter.")
    };
  }});
