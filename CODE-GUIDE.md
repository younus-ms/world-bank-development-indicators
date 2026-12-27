# شرح الكود جزء بجزء — Code guide, part by part

هذا الملف يشرح كل جزء في كود «Open Data». الأقسام الأولى بالعربي، ثم النسخة الإنجليزية كاملة في النصف الثاني.

---

## العربية

### 1. لماذا ملف واحد؟

`OpenData.html` فيه ثلاث قطع فقط:

1. **البيانات**: وسم `<script id="opendata-data" type="application/json">` جواه لقطة الأرقام كاملة. نوعه `application/json` مش `javascript`، فالمتصفح لا ينفّذه أبداً، البرنامج بيقرأه كنص ويحوّله بـ `JSON.parse`.
2. **التصميم**: وسم `<style>` واحد فيه كل الألوان والخطوط والتخطيط. لا خطوط ولا أيقونات من الإنترنت.
3. **الكود**: وسم `<script>` واحد فيه كل المنطق، مقسوم إلى أربع قطع مرقّمة في التعليقات (Part 1 إلى Part 4).

السبب: الملف يفتح بدوسة مزدوجة بدون سيرفر، ويعمل بدون إنترنت، وينتقل بالفلاشة أو الإيميل كما هو.

### 2. شكل البيانات

```js
snapshot = {
  meta: { retrieved_utc, publisher_ar, publisher_en, api, licence,
          year_min, year_max, countries:[{code,ar,en}], indicators:[{code,ar,en,unit_ar,unit_en,dec,lastupdated}] },
  series: { "SP.POP.TOTL": { "EGY": { "1990": 58396618, "1991": ... }, "SAU": {...} }, ... }
}
```

- المفتاح الأول كود المؤشر، والثاني كود الدولة، والثالث السنة.
- السنة اللي مفيش فيها رقم منشور قيمتها `null` صريحة، مش صفر ومش محذوفة. ده أساس قاعدة «ما نستكملش الفراغات».
- القيم مقرّبة لأربع خانات عشرية عند البناء فقط، للعرض.
- `meta.indicators[].lastupdated` هو تاريخ آخر تحديث عند البنك، ويظهر في صفحة المصادر.

### 3. اللغة والاتجاه

- `state.lang` بياخد `"ar"` أو `"en"`.
- كل نص في الواجهة مكتوب بصيغة `t("عربي", "English")` — الدالة `t()` بترجّع النسخة المناسبة. مفيش قاموس منفصل، فمستحيل ينسى نص بدون ترجمة.
- `render()` بيحط `document.documentElement.lang` و `dir` (يمين للعربي، شمال للإنجليزي)، فالاتجاه كله بيتقلب تلقائياً.
- اللغة الافتراضية محفوظة في `localStorage` بمفتاح `opendata.defaultLang`. الزرار بيغيّر اللغة الحالية، والقائمة بتحفظ الافتراضية للمرة الجاية.

### 4. تنسيق الأرقام

- `fmt(v, dec)`: فاصلة آلاف وعدد خانات ثابت، بأرقام لاتينية في اللغتين (أسهل في القراءة والمقارنة). لو القيمة `null` بيرجّع «—».
- `fmtAuto(v)`: للعرض المختصر في المحاور والكروت (M للمليون، k للألف).
- `fmtTick(v)`: أرقام المحاور فقط، بلا كسور زايدة.
- `iDec(code)`: عدد الخانات المناسب لكل مؤشر (السكان 0، الانبعاثات 2...).

### 5. قراءة السلاسل

- `val(code, country, year)`: قيمة واحدة أو `null`.
- `coverage(code, country)`: أول سنة، آخر سنة، عدد القيم، وقائمة **السنوات الناقصة** بين أول وآخر سنة. الجدول ده هو اللي بيظهر في «تغطية البيانات».
- `latest(code, country)`: آخر سنة متاحة وقيمتها.
- `points(code, country)`: نقاط الرسم، وبتتخطى السنوات اللي قيمتها `null` بدل ما تحوّلها لصفر.

### 6. السند و«شرح مبسط»

- `provLine(code, country)`: سطر بيتولّد وقت العرض ومش مكتوب بالإيد: كود المؤشر، الناشر، الدولة، السنوات المتاحة، عدد السنوات الناقصة، وتاريخ اللقطة. لأنه بيتحسب من نفس البيانات، مستحيل يقول رقم غلط.
- `explain(key, prov)`: بيبني `<details>` مقفول فيه أربع فقرات (ما الذي يقيسه / مثال من الحياة / من أين تأتي الأرقام / لماذا يهم) + سطر السند. النصوص في `explain_ar.json` و `explain_en.json`، وكل مفتاح موجود في اللغتين (البناء بيطبع تحذير لو مفتاح ناقص في نسخة).
- المفاتيح المستخدمة: `screen:*` لكل شاشة، `chart:*` لكل رسم، `table:*` لكل جدول، `ctl:*` لكل زرار تحكم، `ind:*` لكل مؤشر، `method:*` لأقسام المنهج.

### 7. الرسوم

- `niceStep` و `yTicks`: بيختاروا تدريج محور «مريح» (1، 2، 2.5، 5، 10 ومضاعفاتها) بدل أرقام عشوائية.
- `svgLine(cfg)`: يرسم SVG بالكود: مستطيل خلفية، خطوط شبكة، تسميات المحورين، ثم لكل سلسلة `path` واحد. فيه خياران مهمان: `dash` للخط المتقطع (التقدير) و `splitX` لعلامة رأسية بتقول «بداية التقدير». المحاور بتتوسّع لو المدى بيوصل لسنة المحاكاة.
- `svgBars(cfg)`: أعمدة أفقية للمقارنة. فيه فرع `rtl`: في العربي الأسماء على اليمين والأعمدة بتنمو ناحية الشمال، وفي الإنجليزي العكس. وعلشان ده يشتغل صح، الرسم كله عليه `direction:ltr` في CSS — ده اللي منع تداخل الأسماء مع الأعمدة.
- كل الرسوم SVG مكتوبة بالكود، مفيش مكتبة خارجية ولا اتصال بأي شبكة.

### 8. الشاشات

- `viewDashboard()`: عشرة كروت من `META.indicators`، رسم السكان، وجدول التغطية.
- `viewSeries()`: قائمة مؤشر، أزرار دول (لازم دولة واحدة على الأقل)، رسم متعدد الخطوط، جدول كل السنوات بعلامة «—» للفراغات، وزر CSV.
- `viewCompare()`: أعمدة آخر قيمة لكل دولة + جدول مرتب من الأعلى للأقل، والسنة جنب كل رقم.
- `viewSimulate()` + `updateSim()`: صفحة المحاكاة (تفصيلها في القسم 9).
- `viewSources()`: جدول المصدر، جدول المؤشرات، المعادلات، والحدود.

### 9. المحاكاة

- `simBase()`: بيحدد سنة الأساس لكل سلسلة على حدة (آخر سنة متاحة لها)، لأن السكان بينتهي 2024 والمياه 2022.
- `project()`: يحسب صف لكل سنة من سنة الأساس لحد الأفق:
  - `pop(y) = pop0 × (1+g_pop)^(y−y0)`
  - `elecPC(y) = elec0 × (1+g_elec)^(y−y_elec0)`
  - `elecTotal(y) = elecPC(y) × pop(y) / 1e9` (تيراواط ساعة)
  - `waterTotal = water_pc(base) × pop(base)` ثابت، و `waterPC(y) = waterTotal / pop(y)`
  - `co2Total(y) = co2PC(y) × pop(y) / 1e6` (مليون طن)
- `updateSim()`: يكتب قائمة الافتراضات (كل افتراض وجنبه مصدره: مقاس من البنك أو من المستخدم)، كروت النتيجة بعلامة «تقدير»، الرسم (متصل للمقاس ومتقطع للتقدير)، وجدول التقدير.
- الافتراضيات: نمو السكان = آخر رقم مقاس من `SP.POP.GROW`؛ نمو الكهرباء والانبعاثات للفرد = صفر، أي «كل فرد يفضل يستهلك نفس اللي بيستهلكه النهاردة». لو المستخدم غيّر أي رقم، القائمة بتقول إنه من عنده.

### 10. التصدير CSV

`exportCSV()` بيبني صف لكل سنة وكل دولة، بعناوين إنجليزية ثابتة (كود المؤشر، اسمه، كود الدولة، السنة، القيمة، الوحدة، المصدر، تاريخ اللقطة)، ويصدّر بترميز UTF-8 مع BOM علشان إكسل يقرأ العربي صح. الفراغات بتتكتب خالية مش صفر.

### 11. التوجيه والأحداث

- `render()` هي نقطة الرسم الوحيدة: بتحدّث العنوان، شريط التبويبات، ومحتوى الشاشة الحالية.
- الأحداث متفوضة على `document` (دوسة واحدة تخدم كل العناصر)، والتغييرات على القوائم والأرقام بتحدّث `state` ثم تعيد الرسم أو تحدّث نتائج المحاكاة فقط (علشان مؤشر الكتابة ما يقفزش).
- باراميترات في العنوان (`?lang=ar&tab=simulate&ind=SP.POP.TOTL`) بتفتح البرنامج على شاشة معينة بلغة معينة — استخدمناها في صور الشاشات، وتنفع كرابط مباشر لأي شاشة.

### 12. البناء

- `build/fetch.py`: يقرأ قائمة المؤشرات والدول، يسحب من `api.worldbank.org/v2` طلب واحد لكل مؤشر، ويحفظ `data/snapshot_raw.json` كما وصل. لو مؤشر اتشال من البنك، البرنامج بيطبع `SKIP` ويكمل بدل ما يقف.
- `build/build.py`: يحوّل الخام إلى `data/snapshot.json` (تقريب + تحويل السنوات لأرقام + إضافة الأسماء العربية والوحدات)، ثم يجمع `shell.html` + `app.js` + ملفات الشرح + اللقطة في `app/OpenData.html`.

### 13. إضافة مؤشر جديد

1. أضف الكود في `IND` داخل `build/fetch.py`.
2. أضف اسمه العربي والإنجليزي ووحدته وعدد خاناته في `IND_META` داخل `build/build.py`.
3. أضف مفتاح `ind:<الكود>` في `explain_ar.json` و `explain_en.json` (أربع فقرات).
4. شغّل `python3 build/fetch.py` ثم `python3 build/build.py`.

### 14. ملاحظات أمان

- لا اتصال بأي شبكة وقت التشغيل: مفيش `fetch` ولا خطوط ولا صور خارجية.
- البيانات بيانات فقط: بتتقرأ بـ `JSON.parse` ولا تُنفَّذ.
- لا `eval` ولا `innerHTML` لمحتوى خارجي غير مأخوذ من اللقطة المضمّنة أو من نصوص الملف نفسه.
- الملف واحد، فنسخه إلى أي جهاز يعطي نفس الأرقام بالضبط.

---

### 15. محرّك التحليلات المئة

التحليلات مش مكتوبة كأرقام ثابتة في الصفحة. كل تحليل **دالة** بتحسب أرقامها وقت الفتح من اللقطة المحفوظة. ده اللي بيخلي الأرقام صحيحة بعد أي تحديث بيانات، وبيمنع إن رقم في النص يخالف رقم في الجدول.

**الملفات:**

- `build/ana/00-engine-core.js` — السجل (`ANA`)، وقائمة الأقسام (`SECS`)، ودوال الحساب: `chg()` للتغير بين سنتين، `cagr()`، `dbl()` لزمن التضاعف، `rankAt()` و`rankOf()` للترتيب، `spearman()` لارتباط الرتب، و`figs()` و`tbl()` لبناء الكروت والجداول.
- `build/ana/01-engine-ui.js` — مكتبة الشرح (`CONC`: اثنا عشر مفهوم شرح مشترك)، ورسم الكارت (`anaCard`)، والتحكم التفاعلي (`ctlHtml`)، وإعادة الرسم الجزئي (`reAna`)، وشاشة التحليلات كاملة (`viewAnalyses`).
- `build/ana/10-sec-pop.js` … `90-sec-sim.js` — عشرة ملفات، ملف لكل قسم، كل ملف بيضيف عشرة تحليلات بـ `ANA.push({...})`.
- `build/ana/95-verif.js` — **مُولَّد** بـ `build/make_verif.py`، ما يتعدلش باليد.

**شكل التحليل الواحد:**

```js
ANA.push({
  n: 3, sec: "pop", c: "doubling", inds: [GRW], cty: "EGY",
  t: ["زمن تضاعف السكان", "Doubling time"],   // العنوان بالعربي والإنجليزي
  s: ["سطر وصف", "one-line description"],
  ctl: [{id:"g", la:"...", le:"...", def:1.73, step:0.1}],  // لو تفاعلي
  run: function (v) { return {html: ..., f: "formula", as: "assumption", cn: "conclusion"}; }
});
```

- `run` بترجّع `html` (الكروت والجداول والرسوم)، و`f` (المعادلة كنص LTR)، و`as` (الافتراض)، و`cn` (الخلاصة).
- لو البيانات مش كافية، الدالة بترجّع `noData(...)` اللي بيعرض ملاحظة صريحة وخلاصة بتقول إن البيانات ما تكفيش.
- `c` هو مفتاح الشرح المشترك من `CONC`. لو التحليل محتاج شرح خاص، بيحدد `ex: {what, ana, why}` بدل `c`.

**ليه كل ده؟** عشان أي تحليل يفضل متسق مع نفسه: الخلاصة بتتبني من نفس المتغيرات اللي بتبني الأرقام. مفيش جملة مكتوبة بخط اليد فيها رقم ممكن يتغير.

### 16. إزاي نتحقق من التحليلات

`build/verify_sample.py` ملف مستقل تماماً: بيقرأ `data/snapshot_raw.json` ويعيد حساب عينة من القيم بكوده الخاص، بعدين بيقرأ الصفحة اللي فتحها المتصفح ويقارن. أمر التشغيل:

```
google-chrome --headless --dump-dom "file:///…/OpenData.html?tab=analyses&lang=en" > /tmp/dom_en.html
python3 build/verify_sample.py /tmp/dom_en.html --api
```

`--api` بيضيف مقارنة مباشرة مع واجهة البنك الدولي لأربع قيم. المقارنة رقميّة بتفاوت صغير، لأن اللقطة بتقرّب لست خانات عشرية.

---

## English

### 1. Why one file?

`OpenData.html` holds three parts:

1. **Data**: a `<script id="opendata-data" type="application/json">` tag containing the whole snapshot. The type is `application/json`, not `javascript`, so the browser never executes it; the app reads it as text and calls `JSON.parse`.
2. **Design**: one `<style>` block with every colour, font and layout rule. No web fonts, no icon files.
3. **Code**: one `<script>` block with all the logic, split into four commented parts (Part 1 to Part 4).

The point: the file opens by double-click with no server, runs with no internet, and travels on a flash drive or by email exactly as it is.

### 2. The shape of the data

```js
snapshot = {
  meta: { retrieved_utc, publisher_ar, publisher_en, api, licence,
          year_min, year_max, countries:[{code,ar,en}], indicators:[{code,ar,en,unit_ar,unit_en,dec,lastupdated}] },
  series: { "SP.POP.TOTL": { "EGY": { "1990": 58396618, "1991": ... }, "SAU": {...} }, ... }
}
```

- First key: indicator code. Second: country code. Third: year.
- A year with no published figure is an explicit `null`, not a zero and not a missing key. That is what makes "never fill the gaps" enforceable.
- Values are rounded to four decimals at build time, for display only.
- `meta.indicators[].lastupdated` is the Bank's own last update date and is shown on the Sources screen.

### 3. Language and direction

- `state.lang` is `"ar"` or `"en"`.
- Every string in the interface is written as `t("عربي", "English")`; the helper returns the right one. There is no separate dictionary, so a string cannot be left untranslated by accident.
- `render()` sets `document.documentElement.lang` and `dir` (right-to-left for Arabic, left-to-right for English), so the whole layout flips.
- The default language is stored in `localStorage` under `opendata.defaultLang`. The buttons switch the current language; the list beside them saves the default for next time.

### 4. Number formatting

- `fmt(v, dec)`: thousands separators and a fixed number of decimals, using Latin digits in both languages for easy reading and comparison. Returns "—" for `null`.
- `fmtAuto(v)`: compact form for axes and cards (M for million, k for thousand).
- `fmtTick(v)`: axis labels only, without trailing zeros.
- `iDec(code)`: the right precision per indicator (population 0, emissions 2).

### 5. Reading the series

- `val(code, country, year)`: one value or `null`.
- `coverage(code, country)`: first year, last year, number of values, and the list of **missing years** between the first and last. This feeds the coverage table.
- `latest(code, country)`: the last available year and its value.
- `points(code, country)`: chart points, skipping `null` years instead of turning them into zeros.

### 6. Provenance and "Plain explanation"

- `provLine(code, country)`: a line generated at render time, not typed by hand: indicator code, publisher, country, years available, count of missing years, snapshot date. Because it is computed from the same data, it cannot drift from the figures.
- `explain(key, prov)`: builds a collapsed `<details>` with four paragraphs (what it measures / an everyday analogy / where the numbers come from / why it matters) plus the provenance line. The texts live in `explain_ar.json` and `explain_en.json`, with every key present in both (the build warns when a key is missing in one).
- Key families: `screen:*` per screen, `chart:*` per chart, `table:*` per table, `ctl:*` per control, `ind:*` per indicator, `method:*` for the method sections.

### 7. The charts

- `niceStep` and `yTicks`: pick a readable axis step (1, 2, 2.5, 5, 10 and their powers) instead of arbitrary numbers.
- `svgLine(cfg)`: draws the SVG in code: background, grid lines, axis labels, then one `path` per series. Two options matter: `dash` for the dashed projection line and `splitX` for the vertical "projection starts" marker. The x-domain widens to include the simulation horizon.
- `svgBars(cfg)`: horizontal comparison bars with an `rtl` branch: in Arabic the names sit on the right and bars grow leftwards, in English the reverse. For that to work the SVG carries `direction:ltr` in CSS, which is what stopped the Arabic labels from colliding with the bars.
- Every chart is hand-built SVG. No chart library, no network call.

### 8. The screens

- `viewDashboard()`: ten cards from `META.indicators`, the population chart, and the coverage table.
- `viewSeries()`: indicator picker, country chips (at least one stays selected), multi-line chart, a table of every year with "—" for gaps, and a CSV button.
- `viewCompare()`: latest value per country as bars, plus a table sorted high to low with the year beside each figure.
- `viewSimulate()` + `updateSim()`: the simulation screen (details in section 9).
- `viewSources()`: the source table, the indicator table, the formulas and the limits.

### 9. The simulation

- `simBase()`: fixes a base year per series (each series' own last available year), because population ends in 2024 and freshwater in 2022.
- `project()`: computes one row per year from the base year to the horizon:
  - `pop(y) = pop0 × (1+g_pop)^(y−y0)`
  - `elecPC(y) = elec0 × (1+g_elec)^(y−y_elec0)`
  - `elecTotal(y) = elecPC(y) × pop(y) / 1e9` (TWh)
  - `waterTotal = water_pc(base) × pop(base)`, held constant, and `waterPC(y) = waterTotal / pop(y)`
  - `co2Total(y) = co2PC(y) × pop(y) / 1e6` (Mt)
- `updateSim()`: writes the assumptions list (each assumption with its source: measured at the Bank, or entered by you), the result cards tagged "projection", the chart (solid measured, dashed projected), and the projection table.
- Defaults: population growth = the latest measured `SP.POP.GROW`; electricity and CO2 per person = 0, meaning "each person keeps using what they use today". When you change a number, the list says the value is yours.

### 10. CSV export

`exportCSV()` writes one row per year and country with stable English headers (indicator code, name, country code, year, value, unit, source, snapshot date) and exports UTF-8 with a BOM so Excel reads Arabic correctly. Missing values are written empty, never as zero.

### 11. Routing and events

- `render()` is the single drawing entry point: it updates the title, the tab bar and the current screen.
- Events are delegated on `document` (one handler serves every element); changes on selects and number inputs update `state`, then either re-render or refresh only the simulation results so the input keeps focus.
- URL parameters (`?lang=ar&tab=simulate&ind=SP.POP.TOTL`) open the app on a given screen in a given language. They were used for the screenshots and work as direct links to any screen.

### 12. The build

- `build/fetch.py`: reads the indicator and country lists, calls `api.worldbank.org/v2` once per indicator, and saves `data/snapshot_raw.json` exactly as received. If the Bank retires an indicator, it prints `SKIP` and continues instead of stopping.
- `build/build.py`: turns the raw file into `data/snapshot.json` (rounding, numeric years, Arabic names and units), then assembles `shell.html` + `app.js` + the explanation files + the snapshot into `app/OpenData.html`.

### 13. Adding an indicator

1. Add the code to `IND` in `build/fetch.py`.
2. Add its Arabic and English names, unit and precision to `IND_META` in `build/build.py`.
3. Add an `ind:<code>` key to both `explain_ar.json` and `explain_en.json` (four paragraphs).
4. Run `python3 build/fetch.py`, then `python3 build/build.py`.

### 14. Security notes

- No network at runtime: no `fetch`, no external fonts, no remote images.
- The data is data: it is parsed with `JSON.parse` and never executed.
- No `eval`, and no `innerHTML` fed with anything other than the embedded snapshot or the app's own texts.
- The file is self-contained, so copying it to any machine gives exactly the same figures.

### 15. The analyses engine

The analyses are not fixed numbers written into the page. Each one is a **function** that computes its numbers when the file opens, from the stored snapshot. That keeps the figures correct after a data refresh, and stops a number in the prose from disagreeing with the number in the table beside it.

**Files:**

- `build/ana/00-engine-core.js` — the registry (`ANA`), the section list (`SECS`), and the maths: `chg()` for change between two years, `cagr()`, `dbl()` for doubling time, `rankAt()`/`rankOf()` for ranks, `spearman()` for rank correlation, plus `figs()` and `tbl()` for the cards and tables.
- `build/ana/01-engine-ui.js` — the explanation library (`CONC`, twelve shared concepts), the card renderer (`anaCard`), interactive controls (`ctlHtml`), partial redraw (`reAna`), and the whole screen (`viewAnalyses`).
- `build/ana/10-sec-pop.js` … `90-sec-sim.js` — ten files, one per section, each pushing ten analyses with `ANA.push({...})`.
- `build/ana/95-verif.js` — **generated** by `build/make_verif.py`; never edited by hand.

**One analysis:**

```js
ANA.push({
  n: 3, sec: "pop", c: "doubling", inds: [GRW], cty: "EGY",
  t: ["زمن تضاعف السكان", "Doubling time"],
  s: ["سطر وصف", "one-line description"],
  ctl: [{id:"g", la:"…", le:"…", def:1.73, step:0.1}],   // when interactive
  run: function (v) { return {html: …, f: "formula", as: "assumption", cn: "conclusion"}; }
});
```

- `run` returns `html` (cards, tables, charts), `f` (the formula, printed LTR), `as` (the assumption), `cn` (the conclusion).
- When the data cannot carry it, the function returns `noData(...)`, which renders an explicit note and a conclusion saying the data are not enough.
- `c` names a shared explanation concept from `CONC`; an analysis with its own wording sets `ex: {what, ana, why}` instead.

**Why this shape?** So each analysis stays consistent with itself: the conclusion is built from the same variables that build the figures. There is no hand-written sentence carrying a number that can drift.

### 16. Checking the analyses

`build/verify_sample.py` is a fully separate script: it reads `data/snapshot_raw.json`, recomputes a sample with its own code, then reads the page a browser rendered and compares the two. To run it:

```
google-chrome --headless --dump-dom "file:///…/OpenData.html?tab=analyses&lang=en" > /tmp/dom_en.html
python3 build/verify_sample.py /tmp/dom_en.html --api
```

`--api` adds a direct comparison against the World Bank API for four values. Comparison is numeric with a small tolerance, because the snapshot rounds to six decimals.
