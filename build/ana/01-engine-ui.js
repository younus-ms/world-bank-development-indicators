/* =========================================================================
   Analyses engine — concepts (plain explanation) and rendering.
   ========================================================================= */
var CONC = {
  growth: {what: ["نسبة التغيّر بين سنتين: كم ارتفع الرقم أو انخفض من سنة إلى أخرى، معبراً عنه بنسبة مئوية.",
                  "The change between two years: how much a figure rose or fell, expressed as a percentage."],
           ana: ["مثل ميزان الحرارة: الرقم نفسه لا يقول إن كنت تصعد أم تهبط، والمقارنة بين قراءتين تقول ذلك.",
                 "Like a thermometer read twice: one reading says nothing about direction, two readings do."],
           why: ["نسبة التغيّر تسمح بمقارنة دول وأحجام مختلفة، لأنها تزيل أثر حجم الرقم الأصلي.",
                 "A percentage lets you compare countries and sizes, because it removes the effect of the starting number."]},
  doubling: {what: ["الزمن اللازم ليتضاعف الرقم إذا استمر معدل النمو نفسه دون تغيير.",
                    "How long a figure takes to double if the same growth rate continued unchanged."],
             ana: ["مثل حساب كم سنة يحتاج حساب التوفير ليتضاعف بفائدة ثابتة.",
                   "Like working out how many years a savings account needs to double at a fixed interest rate."],
             why: ["يجعل معدل نمو صغيراً جداً مفهوماً: 2% في السنة تعني تضاعفاً في نحو 35 سنة.",
                   "It makes a small growth rate concrete: 2% a year means a doubling in about 35 years."]},
  percap: {what: ["متوسط نصيب الشخص الواحد: الرقم الكلي مقسوماً على عدد السكان.",
                  "The average per person: the total figure divided by the population."],
           ana: ["مثل تقسيم كعكة على عدد الجالسين: الكعكة قد تكبر، ونصيب كل واحد قد يصغر.",
                 "Like dividing a cake among the people at the table: the cake can grow while each share shrinks."],
           why: ["التفريق بين الكلي وللفرد يمنع خلطاً شائعاً: زيادة الإجمالي لا تعني تحسناً للفرد.",
                 "Separating totals from per-person figures prevents a common mix-up: a bigger total is not automatically a better share."]},
  index: {what: ["تحويل كل السلسلة إلى أرقام نسبية باعتبار سنة الأساس 100، لمقارنة ما ارتفع وما انخفض.",
                 "Rebasing a whole series so the base year reads 100, to compare what rose and what fell."],
          ana: ["مثل قياس طول الطفل على الحائط كل سنة بدل حفظ الطول بالسنتيمتر.",
                "Like marking a child's height on a wall each year instead of memorising centimetres."],
          why: ["يجعل السلاسل ذات الوحدات المختلفة قابلة للمقارنة على رسم واحد.",
                "It makes series with different units comparable on one chart."]},
  gap: {what: ["الفرق بين رقمين: بين مصر ودولة أخرى، أو بين سنة وأخرى.",
               "The difference between two figures: Egypt and another country, or one year and another."],
        ana: ["مثل المسافة بين سيارتين: المهم ليس موقع كل واحدة، بل هل تقترب المسافة أم تبتعد.",
              "Like the distance between two cars: what matters is not each position, but whether the gap is closing or opening."],
        why: ["الفرق يقول هل اقتربت مصر من المقارنة أم ابتعدت، وهو أنفع من رقم منفرد.",
              "The gap says whether Egypt moved closer to or further from a comparator, which is more useful than a lone number."]},
  decade: {what: ["تجميع السلسلة في عقود عشرية لمقارنة سرعة التغيّر بين مراحل مختلفة.",
                  "Grouping the series into ten-year blocks to compare how fast things changed in different periods."],
           ana: ["مثل تقسيم رحلة طويلة إلى محطات، لتعرف في أي جزء كنت تسير أسرع.",
                 "Like splitting a long trip into legs to see on which leg you were moving faster."],
           why: ["يُظهر أن المعدل لم يكن ثابتاً، وأن العقد الأخير قد يختلف عن الذي قبله.",
                 "It shows the rate was not constant, and that the last decade can differ from the one before."]},
  rank: {what: ["ترتيب الدول الست من الأعلى إلى الأدنى في سنة واحدة.",
                "Ordering the six countries from highest to lowest in a single year."],
         ana: ["مثل ترتيب الفصل في مادة واحدة: الرقم يقول كم حصلت، والترتيب يقول أين أنت بين الآخرين.",
               "Like a class ranking in one subject: the mark says what you scored, the rank says where you stand among others."],
         why: ["الترتيب يوضح الموقع النسبي، لكنه لا يقول إن الفرق كبير أو صغير؛ لهذا يُقرأ مع الأرقام.",
               "Rank shows relative position, but not whether the difference is big or small; that is why it is read with the numbers."]},
  missing: {what: ["الخلايا التي لا ينشر فيها البنك الدولي رقماً لسنة معينة. البرنامج يعرضها «—» ولا يستكملها.",
                   "Cells where the World Bank publishes no figure for a given year. The app shows “—” and never fills them."],
            ana: ["مثل صف في جدول الحضور مكتوب فيه «غائب» بدل علامة نجاح: الفراغ ليس صفراً.",
                  "Like an attendance row marked “absent” instead of a grade: a blank is not a zero."],
            why: ["الفراغ يؤثر على أي اتجاه محسوب؛ تجاهله يجعل الرسم يبدو كأن الرقم نزل إلى الصفر.",
                  "A blank affects any trend computed over it; ignoring it would make a chart look as if the figure fell to zero."]},
  corr: {what: ["هل يتحرك المؤشران معاً أم في اتجاهين متعاكسين؟ هذا وصف للحركة المشتركة، وليس سبباً.",
                "Do the two indicators move together or in opposite directions? This describes shared movement, not cause."],
         ana: ["مثل عدد المظلات المبيعة وعدد أيام المطر: يتحركان معاً، لكن المظلة لا تُنزل المطر.",
               "Like umbrellas sold and rainy days: they move together, but the umbrella does not cause the rain."],
         why: ["الخلط بين التزامن والسببية أشهر خطأ في قراءة الأرقام؛ هذا البرنامج يكتفي بوصف التزامن.",
               "Confusing co-movement with cause is the most common error in reading numbers; this app stops at describing the co-movement."]},
  scenario: {what: ["حساب نتيجة مستقبلية من رقم مقاس اليوم مضروباً في افتراض تختاره أنت.",
                    "Computing a future result from a figure measured today multiplied by an assumption you choose."],
             ana: ["مثل حساب رصيد الحساب بعد عشر سنوات بمعدل إيداع تختاره: الحساب حساب، والنتيجة تتغير بتغيّر الافتراض.",
                   "Like projecting a bank balance ten years out at a deposit rate you pick: the arithmetic is arithmetic, and the result moves with the assumption."],
             why: ["المحاكاة توضح أثر الافتراض لا تتنبأ بالمستقبل؛ كل رقم فيها موسوم بأنه تقدير.",
                   "A simulation shows what the assumption does; it does not predict. Every figure in it is marked as a projection."]},
  sens: {what: ["قياس كم تتغير النتيجة عندما يتغير افتراض واحد قليلاً مع تثبيت الباقي.",
                "Measuring how much the result moves when one assumption shifts a little while the rest are held."],
         ana: ["مثل تجربة وصفة بكمية ملح أقل أو أكثر لتعرف هل الطعم حساس لها.",
               "Like testing a recipe with a little more or less salt to see whether the taste is sensitive to it."],
         why: ["يُظهر أي افتراض يستحق التحقق وأيها لا يغيّر النتيجة كثيراً.",
               "It shows which assumption is worth checking and which barely changes the answer."]},
  identity: {what: ["علاقة حسابية بين رقمين يجب أن تتوافق دائماً، مثل الكلي = للفرد × عدد السكان.",
                    "An arithmetic relation between two figures that must always reconcile, such as total = per-person × population."],
             ana: ["مثل مجموع الفاتورة: مجموع البنود يجب أن يساوي الإجمالي المكتوب في الأسفل.",
                   "Like a receipt: the line items must add up to the total printed at the bottom."],
             why: ["التحقق من المتطابقة يكشف خطأ النسخ أو الوحدات قبل أن يُبنى عليه استنتاج.",
                   "Checking the identity catches copying or unit errors before a conclusion rests on them."]},
  limit: {what: ["ما يقيسه المؤشر فعلاً وما لا يقيسه، وحدود المقارنة به.",
                 "What the indicator actually measures and what it leaves out, and the limits of comparing with it."],
          ana: ["مثل قياس وزن الحقيبة لمعرفة ما داخلها: الوزن يقول شيئاً، ولا يقول ما الذي يثقلها.",
                "Like weighing a bag to know what is in it: the weight says something, not what is inside."],
          why: ["معرفة الحدود تمنع استنتاجاً أكبر من البيانات؛ بعض الأسئلة لا يجيبها هذا المؤشر.",
                "Knowing the limits stops a conclusion outrunning the data; some questions this indicator cannot answer."]}
};

/* --- rendering --- */
function anaVals(a) {
  var store = state.anaV || (state.anaV = {});
  if (!store[a.n]) {
    store[a.n] = {};
    (a.ctl || []).forEach(function (k) { store[a.n][k.id] = k.def; });
  }
  return store[a.n];
}
function ctlHtml(a) {
  if (!a.ctl) return "";
  var vals = anaVals(a);
  var h = '<div class="controls"><div class="ctl-h"><span class="ctl-i" aria-hidden="true">' + iconSliders() + '</span><span>' +
          t("تفاعلي: غيّر أي قيمة وستُحسب الأرقام والخلاصة من جديد",
            "Interactive: change a value and the figures and conclusion recompute") + "</span></div><div class=\"ctl-row\">";
  a.ctl.forEach(function (k) {
    h += '<div class="fld"><label>' + esc(t(k.la, k.le)) + "</label>";
    if (k.opts) {
      h += '<select data-ana="' + a.n + '" data-key="' + k.id + '">' + k.opts.map(function (o) {
        return '<option value="' + esc(o.v) + '"' + (String(o.v) === String(vals[k.id]) ? " selected" : "") + ">" +
               esc(t(o.l[0], o.l[1])) + "</option>";
      }).join("") + "</select>";
    } else {
      h += '<input type="number" data-ana="' + a.n + '" data-key="' + k.id + '" step="' + (k.step || 1) +
           '" min="' + (k.min !== undefined ? k.min : "") + '" max="' + (k.max !== undefined ? k.max : "") +
           '" value="' + vals[k.id] + '">' +
           (k.unit ? '<span class="tiny muted">' + esc(t(k.unit[0], k.unit[1])) + "</span>" : "");
    }
    h += "</div>";
  });
  h += "</div>";
  if (a.presets) {
    h += '<div class="ctl-row" style="margin-top:10px"><div class="fld"><label>' + t("سيناريوهات جاهزة", "Presets") + '</label><div class="chips">' +
      a.presets.map(function (p, i) {
        return '<button type="button" class="chip" data-pre="' + a.n + ":" + i + '">' + esc(t(p.la, p.le)) + "</button>";
      }).join("") + "</div></div></div>";
  }
  h += "</div>";
  return h;
}
function anaBody(a) {
  var r = a.run(anaVals(a));
  var h = ctlHtml(a);
  h += r.html;
  if (r.f) h += '<div class="formula">' + esc(r.f) + "</div>";
  if (r.as) h += '<div class="cap">' + t("الافتراض", "Assumption") + ": " + r.as + "</div>";
  if (r.cn) h += '<div class="concl"><span class="cl">' + t("الخلاصة", "Conclusion") + "</span>" + r.cn + "</div>";
  return h;
}
function anaExplain(a) {
  var c = a.ex ? null : (CONC[a.c] || CONC.growth);
  var w = a.ex ? a.ex.what : c.what, an = a.ex ? a.ex.ana : c.ana, wy = a.ex ? a.ex.why : c.why;
  var h = '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">';
  h += '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(w[0], w[1]) + "</p>";
  h += '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(an[0], an[1]) + "</p>";
  h += '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" + provOf(a.inds) + "</p>";
  h += '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(wy[0], wy[1]) + "</p>";
  h += "</div></details>";
  return h;
}
function anaCard(a) {
  var linkLbl = t("نسخ رابط التحليل ", "Copy link to analysis ");
  return '<section class="ana" id="a' + a.n + '" data-n="' + a.n + '" data-sec="' + a.sec + '" aria-labelledby="at' + a.n + '">' +
    '<div class="ana-h"><span class="ana-n" aria-hidden="true">' + a.n + "</span><div class=\"ana-ht\">" +
    '<h4 class="ana-t" id="at' + a.n + '">' + esc(t(a.t[0], a.t[1])) + "</h4>" +
    '<div class="ana-s">' + esc(t(a.s[0], a.s[1])) + "</div></div>" +
    '<button type="button" class="ana-link" data-copy="' + a.n + '" title="' + esc(linkLbl + a.n) + '" aria-label="' + esc(linkLbl + a.n) + '">' + iconLink() + "<span>" + t("رابط", "Link") + "</span></button></div>" +
    '<div class="ana-b" id="ana-body-' + a.n + '">' + anaBody(a) + "</div>" +
    anaExplain(a) + "</section>";
}
/* --- search normalisation + the readable index --- */
function normQ(s) {
  return String(s || "").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/[’'`´]/g, "")
    .replace(/\s+/g, " ").trim();
}
function anaQ(a, s) {
  var bits = [a.n, a.t[0], a.t[1], s.ar, s.en];
  (a.inds || []).forEach(function (c) {
    var i = II[c];
    bits.push(c);
    if (i) bits.push(i.ar, i.en);
  });
  return normQ(bits.join(" "));
}
function iconLink() {
  return '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>';
}
function iconSliders() {
  return '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>';
}
function searchIcon() {
  return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
}
function idxHtml() {
  var bySec = {};
  ANA.forEach(function (a) { (bySec[a.sec] = bySec[a.sec] || []).push(a); });
  var h = '<div class="idx" id="idx">';
  h += '<div class="idx-head"><h3>' + t("الفهرس", "Contents") + '</h3><span class="m">' +
       t(ANA.length + " تحليلاً في " + SECS.length + " أقسام", ANA.length + " analyses in " + SECS.length + " sections") + "</span></div>";
  h += '<div class="idx-bar">';
  h += '<div class="idx-search"><span class="ic">' + searchIcon() + "</span>" +
       '<input id="anaSearch" type="search" autocomplete="off" spellcheck="false" aria-label="' +
       t("ابحث في التحليلات", "Search the analyses") + '" placeholder="' +
       t("ابحث: كلمة، مؤشر، أو رقم", "Search: a word, an indicator, or a number") + '">' +
       '<button type="button" class="idx-clear" id="anaClear" hidden aria-label="' + t("مسح البحث", "Clear search") + '">×</button></div>';
  h += '<div class="idx-jump"><label for="anaJump">' + t("انتقل إلى", "Go to") + "</label>" +
       '<input id="anaJump" type="number" inputmode="numeric" min="1" max="' + ANA.length + '" placeholder="47" aria-label="' +
       t("رقم التحليل", "Analysis number") + '">' +
       '<button type="button" class="btn-sm" id="anaGo">' + t("انتقل", "Go") + "</button></div>";
  h += '<span class="idx-count" id="anaCount" role="status" aria-live="polite">' +
       t(ANA.length + " تحليلاً", ANA.length + " analyses") + "</span>";
  h += '<button type="button" class="btn-sm ghost" id="anaExpand" aria-pressed="false">' +
       t("توسيع كل الشروحات", "Open all explanations") + "</button>";
  h += '</div><div id="anaIndex">';
  SECS.forEach(function (s) {
    var list = bySec[s.id] || [];
    if (!list.length) return;
    h += '<div class="idx-sec" data-sec="' + s.id + '"><div class="idx-h"><span>' + esc(t(s.ar, s.en)) +
         '</span><span class="idx-c">' + list.length + '</span></div><div class="idx-grid">';
    list.forEach(function (a) {
      h += '<a class="idx-item" href="#a' + a.n + '" data-jump="' + a.n + '" data-q="' + esc(anaQ(a, s)) + '">' +
           '<span class="idx-n">' + a.n + '</span><span class="idx-t">' + esc(t(a.t[0], a.t[1])) +
           (a.ctl ? '<span class="idx-i" title="' + t("تفاعلي", "Interactive") + '">' + iconSliders() + "</span>" : "") +
           "</span></a>";
    });
    h += "</div></div>";
  });
  h += "</div>";
  h += '<p class="idx-empty" id="anaEmpty" hidden>' +
       t("لا تحليل يطابق هذا البحث. جرّب كلمة أخرى، أو رقماً من 1 إلى " + ANA.length + ".",
         "No analysis matches. Try another word, or a number from 1 to " + ANA.length + ".") + "</p>";
  h += "</div>";
  return h;
}
function viewAnalyses() {
  var bySec = {};
  ANA.forEach(function (a) { (bySec[a.sec] = bySec[a.sec] || []).push(a); });
  var h = "<h2>" + t("مئة تحليل ومحاكاة", "A hundred analyses and simulations") + "</h2>";
  h += '<p class="lede">' + t(
    "كل تحليل مرقّم يحسب أرقامه من لقطة البيانات المحفوظة داخل هذا الملف، وينتهي بخلاصة مكتوبة. كل رقم يذكر مؤشره وسنته. حيث لا تكفي البيانات، التحليل يقول ذلك ولا يستنتج.",
    "Every numbered analysis computes its numbers from the data snapshot stored inside this file and ends in a written conclusion. Each figure names its indicator and year. Where the data does not carry it, the analysis says so instead of concluding."
  ) + "</p>";
  h += '<div class="note">' + t(
    "التحليلات تصف ما في البيانات: صعوداً وهبوطاً وفروقاً وترتيباً. لا تستنتج سبباً من تزامن، وإذا تحرك مؤشران معاً فالتحليل يقول إنهما يتحركان معاً ويتوقف.",
    "The analyses describe what is in the data: rises, falls, gaps and ranks. None infers cause from co-movement; where two series move together, the analysis says they move together and stops."
  ) + "</div>";
  h += idxHtml();
  SECS.forEach(function (s) {
    var list = bySec[s.id] || [];
    if (!list.length) return;
    h += '<div class="sec-h" id="sec-' + s.id + '"><h3>' + esc(t(s.ar, s.en)) + "</h3><span>" +
         list[0].n + "–" + list[list.length - 1].n + "</span></div>";
    list.forEach(function (a) { h += anaCard(a); });
  });
  return h;
}

/* --- jump to an analysis, position bar, index search --- */
function anaList() { return [].slice.call(document.querySelectorAll("section.ana")); }
function scrollToAna(n) {
  var tgt = el("a" + n);
  if (!tgt) return;
  var y = tgt.getBoundingClientRect().top + window.pageYOffset - stickH() - 16;
  window.scrollTo({top: Math.max(0, y), behavior: reduced() ? "auto" : "smooth"});
  tgt.classList.add("is-target");
  setTimeout(function () { tgt.classList.remove("is-target"); }, 2400);
  tgt.setAttribute("tabindex", "-1");
  try { tgt.focus({preventScroll: true}); } catch (e) {}
}
function gotoAna(n, opts) {
  opts = opts || {};
  var found = null;
  ANA.forEach(function (a) { if (a.n === n) found = a; });
  if (!found) return;
  state.anchor = n;
  var needRender = state.tab !== "analyses" || !el("a" + n);
  if (needRender) {
    state.tab = "analyses";
    render();
  }
  scrollToAna(n);
  if (!opts.fromHash) setHash("#a" + n);
}
function bindIndex() {
  var box = el("anaIndex"), inp = el("anaSearch"), cnt = el("anaCount"),
      empty = el("anaEmpty"), clr = el("anaClear"), exp = el("anaExpand");
  if (!box || !inp) return;
  var items = [].slice.call(box.querySelectorAll(".idx-item"));
  var secs = [].slice.call(box.querySelectorAll(".idx-sec"));
  var first = "";
  function apply() {
    var q = normQ(inp.value);
    var shown = 0;
    first = "";
    items.forEach(function (it) {
      var hit = !q || it.getAttribute("data-q").indexOf(q) >= 0;
      it.hidden = !hit;
      if (hit) { shown++; if (!first) first = it.getAttribute("data-jump"); }
    });
    secs.forEach(function (s) { s.hidden = !s.querySelector(".idx-item:not([hidden])"); });
    cnt.textContent = q ? t(shown + " من " + ANA.length, shown + " of " + ANA.length)
                        : t(ANA.length + " تحليلاً", ANA.length + " analyses");
    empty.hidden = shown > 0;
    if (clr) clr.hidden = !inp.value;
  }
  inp.addEventListener("input", apply);
  inp.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter") {
      ev.preventDefault();
      if (first) gotoAna(parseInt(first, 10));
    } else if (ev.key === "Escape") { inp.value = ""; apply(); }
  });
  if (clr) clr.addEventListener("click", function () { inp.value = ""; apply(); inp.focus(); });
  var jump = el("anaJump"), go = el("anaGo");
  function doJump() {
    var n = parseInt(jump.value, 10);
    if (n >= 1 && n <= ANA.length) gotoAna(n);
    else { toast(t("اكتب رقماً من 1 إلى " + ANA.length, "Type a number from 1 to " + ANA.length)); jump.focus(); }
  }
  if (go) go.addEventListener("click", doJump);
  if (jump) jump.addEventListener("keydown", function (ev) { if (ev.key === "Enter") { ev.preventDefault(); doJump(); } });
  if (exp) exp.addEventListener("click", function () {
    var open = exp.getAttribute("aria-pressed") !== "true";
    exp.setAttribute("aria-pressed", String(open));
    document.querySelectorAll("#view details.explain").forEach(function (d) { d.open = open; });
    exp.textContent = open ? t("إغلاق كل الشروحات", "Close all explanations") : t("توسيع كل الشروحات", "Open all explanations");
  });
  apply();
}
function posState() {
  var cards = anaList();
  if (!cards.length) return null;
  var st = stickH() + 24, cur = -1;
  for (var i = 0; i < cards.length; i++) {
    if (cards[i].getBoundingClientRect().top <= st) cur = i; else break;
  }
  return {cards: cards, idx: cur, total: cards.length};
}
function updatePos() {
  var bar = el("posbar");
  if (!bar) return;
  if (state.tab !== "analyses") { bar.className = "posbar"; return; }
  var ps = posState();
  if (!ps) { bar.className = "posbar"; return; }
  bar.className = "posbar on";
  var cards = ps.cards, idx = ps.idx, total = ps.total;
  var fill = el("posFill"), txt = el("posTxt"), sec = el("posSec");
  var prev = el("posPrev"), next = el("posNext");
  if (idx < 0) {
    txt.innerHTML = t("الفهرس · <bdi>" + total + "</bdi> تحليلاً", "Index · <bdi>" + total + "</bdi> analyses");
    sec.textContent = "";
    fill.style.width = "0%";
    prev.disabled = true; next.disabled = false;
  } else {
    var n = cards[idx].getAttribute("data-n");
    var secId = cards[idx].getAttribute("data-sec");
    var sname = "";
    SECS.forEach(function (s) { if (s.id === secId) sname = t(s.ar, s.en); });
    txt.innerHTML = t("التحليل <bdi><b>" + n + "</b></bdi> من <bdi>" + total + "</bdi>",
                      "Analysis <bdi><b>" + n + "</b></bdi> of <bdi>" + total + "</bdi>");
    sec.textContent = sname;
    fill.style.width = (((idx + 1) / total) * 100).toFixed(1) + "%";
    prev.disabled = idx <= 0;
    next.disabled = idx >= total - 1;
  }
  bar.setAttribute("data-cur", idx >= 0 ? cards[idx].getAttribute("data-n") : "");
}
function reAna(n) {
  var a = null;
  ANA.forEach(function (x) { if (x.n === n) a = x; });
  var box = el("ana-body-" + n);
  if (!a || !box) return;
  box.innerHTML = anaBody(a);
  fixBidi(box);
}
