# Open Data — البيانات المفتوحة

**أسئلة يجيبها:** هل تحسّن نصيب الفرد فعلًا؟ ومتى انفصل نمو السكان عن الكهرباء؟
**Questions it answers:** Did income per person really improve, and when did population growth stop tracking electricity?

برنامج واحد، ملف واحد، يعمل بدون إنترنت: أرقام حقيقية من البنك الدولي لمصر وست دول للمقارنة، برسوم وجداول، ومئة تحليل ومحاكاة مرقّمة، ومحاكاة إلى الأمام بافتراضات يراها المستخدم.

A single-file, offline app: real World Bank data for Egypt and six comparators, with charts, tables, a hundred numbered analyses and simulations, and a forward simulation whose assumptions are always visible.

![الشاشة الرئيسية](shots/01-dashboard-ar.png)

---

## العربية

### ما هو

البرنامج بيحمّل نسخة محفوظة من عشرة مؤشرات رسمية من البنك الدولي (1990–2024) لست دول: مصر، السعودية، المغرب، الأردن، تركيا، جنوب أفريقيا. بيعرضها في ست شاشات: نظرة عامة، **مئة تحليل ومحاكاة**، سلاسل زمنية، مقارنة، محاكاة، ومصادر ومنهج.

كل رقم على الشاشة مكتوب تحته: كود المؤشر، والسنة، والناشر، وتاريخ لقطة البيانات. وكل رقم تقديري مكتوب عليه «تقدير» وبجانبه افتراضه. والسنوات اللي مفيش فيها رقم منشور مكتوب عليها «—» ومش بيتم استكمالها بأي طريقة.

### كيف تشغّله

1. افتح `OpenData.html` بدوسة مزدوجة. يفتح في أي متصفح حديث (Chrome أو Edge).
2. لا يحتاج إنترنت ولا تثبيت ولا سيرفر. كل البيانات والأكواد داخل نفس الملف.
3. اللغة: زرار «العربية / English» في الأعلى. والقائمة اللي جنبه بتحدد اللغة الافتراضية اللي البرنامج يفتح بيها المرة الجاية.

### التنقّل

- شريط التنقّل بيفضل ثابت في أعلى الصفحة وانت بتنزل، فتقدر تنط لأي شاشة من أي مكان.
- في شاشة التحليلات: خانة بحث بتفلتر المئة بالعنوان أو بكود المؤشر، وخانة رقم تروح بيها لتحليل معيّن على طول، وشريط بيقول إنت فين في القائمة (مثلًا «47 من 100») مع زرارَي السابق والتالي.
- كل تحليل ليه رابط ثابت: `OpenData.html?tab=analyses&a=47` بيفتح على التحليل 47 مباشرة، وزرار «نسخ الرابط» جنب رقم التحليل بيجيب نفس الرابط.
- التحليلات اللي فيها اختيار (زي 98) مكتوب عليها إنها تفاعلية، وتحتها سطر بيقولك تختار إيه.
- على الموبايل كل حاجة بتترتب في عمود واحد، والأرقام جوه الجُمل العربية بتظهر في مكانها الصح.

### الشاشات

| الشاشة | إيه اللي فيها |
|---|---|
| نظرة عامة | عشرة كروت لآخر رقم مقاس لكل مؤشر في مصر، رسم السكان 1990–2024، وجدول تغطية البيانات |
| التحليلات | مئة تحليل ومحاكاة مرقّمة من 1 إلى 100، في عشرة أقسام، كل واحد ينتهي بخلاصة مكتوبة |
| السلاسل الزمنية | مؤشر تختاره + دول تختارها، رسم خطي، وجدول كل سنة بسنة |
| المقارنة | نفس المؤشر في ست دول، أعمدة أفقية + جدول بالسنوات |
| المحاكاة | افتراضات نمو تختارها، وأربع نتائج تقديرية + رسم مقاس/تقدير + جدول تقدير |
| المصادر والمنهج | الناشر، الترخيص، تاريخ السحب، أكواد المؤشرات، المعادلات، وحدود الاستخدام |

كل شاشة وكل رسم وكل زرار تحكم معاه قسم **«شرح مبسط»** مقفول، يتفتح بدوسة: بيقول المؤشر بيقيس إيه بالظبط، ومثال من الحياة اليومية، والأرقام جاية منين (المؤشر والسنوات والناشر وإيه الناقص)، وليه الرقم يهم. والنسخة الإنجليزية كاملة، مش ترجمة مختصرة.

![التحليلات](shots/11-analyses-ar.png)

### مئة تحليل ومحاكاة

شاشة «التحليلات» فيها مئة تحليل مرقّم من 1 إلى 100، مقسومة عشرة أقسام. كل تحليل بيحسب أرقامه من اللقطة المحفوظة جوه الملف وقت الفتح، وبينتهي بـ**خلاصة** مكتوبة بلغة واضحة. وكل رقم جوه التحليل مكتوب جنبه اسم المؤشر وسنته، وكل تحليل معاه **معادلة** الحساب و**افتراضه** وقسم «شرح مبسط».

| القسم | التحليلات | إيه اللي بيعمله |
|---|---|---|
| سكان مصر: الأساس | 1–10 | أول وآخر رقم، متوسط الزيادة السنوية، زمن التضاعف، عقد بعقد، الحضر والريف بالعدد، مقياس 1990 = 100 |
| التحضر والمدن | 11–20 | نسبة الحضر وتغيرها، ترتيب الست، من رفع أكثر، الفجوة مع كل دولة، الحضر والريف بالعدد |
| الدخل للفرد | 21–30 | النمو المركب، حدود الدولار الجاري، الفجوة والنسبة، الترتيب، سنوات الهبوط |
| الكهرباء | 31–40 | الوصول والسنوات الناقصة، الاستهلاك للفرد، الإجمالي، سرعة النمو، الفجوات |
| الطاقة المتجددة | 41–50 | الحصة وتغيرها، الترتيب، الفجوات، الميل لكل عقد، أثر انتهاء السلسلة 2021 |
| المياه العذبة | 51–60 | الانخفاض، الإجمالي الثابت (اختبار متطابقة)، الترتيب، ومحاكاة الوصول إلى نصف القيمة |
| انبعاثات الكربون | 61–70 | للفرد والإجمالي، الترتيب، النسبة مع الكهرباء، القمة، تفكيك النمو إلى سكان ونصيب فرد |
| الصحة ومتوسط العمر | 71–80 | السنوات المكتسبة، عقد بعقد، الفجوات، والارتباط مع المياه والكهرباء والتحضر والدخل |
| المحاكاة إلى 2050 | 81–90 | سكان الست، المياه والكهرباء والانبعاثات والدخل في 2050، الحساسية، ومعدلات التوازن |
| الحدود والمنهج والتحقق | 91–100 | جرد السنوات الناقصة، أثرها، ما لا تجيبه البيانات، الاكتمال، إعادة الحساب، والتحقق |

**قواعد ثابتة في المئة كلهم:**

- كل رقم جوه أي تحليل مكتوب جنبه المؤشر والسنة، والخلاصة بتعيد ذكر المؤشر والسنة.
- مفيش استنتاج سبب من ارتباط. لو مؤشرين اتحركوا مع بعض، التحليل بيقول إنهم اتحركوا مع بعض وبيقف عند كده.
- لو البيانات مش كافية، التحليل بيقول كده صريح وما بيستنتجش. مثلًا سلسلة المتجددة بتنتهي في 2021، فالتحليل بيذكر ده وما بيمدّش السلسلة لـ2024.
- كل رقم تقديري موسوم «تقدير» ومكتوب جنبه افتراضه ومعادلته.

![تحليل تفاعلي](shots/14-analysis-interactive-en.png)
*التحليل 98: تختار مؤشر ودولة وسنة، فيعرض القيمة ومسار الواجهة اللي منها الرقم، عشان تقدر تراجعه بنفسك.*

![المحاكاة](shots/06-simulate-ar.png)

### المؤشرات العشرة ولماذا اخترناها

| المؤشر | الكود | لماذا |
|---|---|---|
| إجمالي السكان | `SP.POP.TOTL` | المقام اللي كل نصيب فرد بيتحسب عليه |
| معدل النمو السكاني | `SP.POP.GROW` | أهم افتراض في المحاكاة |
| سكان الحضر % | `SP.URB.TOTL.IN.ZS` | بيقول الضغط على المدن |
| الناتج المحلي للفرد | `NY.GDP.PCAP.CD` | مقارنة مستوى المعيشة (بحدودها) |
| نسبة السكان الحاصلين على الكهرباء | `EG.ELC.ACCS.ZS` | التوصيل، مش الكفاية |
| استهلاك الكهرباء للفرد | `EG.USE.ELEC.KH.PC` | يربط السكان بالطلب على الطاقة |
| حصة الطاقة المتجددة | `EG.FEC.RNEW.ZS` | مقياس التحول بعيداً عن الوقود الأحفوري |
| المياه العذبة الداخلية للفرد | `ER.H2O.INTR.PC` | الموارد الطبيعية مقابل عدد السكان |
| انبعاثات CO2 للفرد | `EN.GHG.CO2.PC.CE.AR5` | الطاقة والمناخ |
| متوسط العمر المتوقع | `SP.DYN.LE00.IN` | ملخص الصحة العامة |

كلها مؤشرات لها تغطية كاملة تقريباً للدول الست، ومداها الزمني طويل، وفيها مؤشرات تصلح للمحاكاة (سكان + استهلاك للفرد = إجمالي).

### كيف تحققنا من الأرقام

سحبنا ست قيم مستقلة من واجهة البنك الدولي (طلب منفصل لكل قيمة) وقارناها باللي البرنامج بيعرضه:

| المؤشر | الدولة | السنة | القيمة من الـAPI | اللي بيظهر في البرنامج |
|---|---|---|---|---|
| SP.POP.TOTL | مصر | 2024 | 116,538,258 | 116,538,258 |
| EG.USE.ELEC.KH.PC | مصر | 2024 | 1,555.4377 | 1,555 |
| NY.GDP.PCAP.CD | مصر | 2024 | 3,338.4737 | 3,338 |
| ER.H2O.INTR.PC | المغرب | 2022 | 776.8746 | 776.9 |
| EN.GHG.CO2.PC.CE.AR5 | تركيا | 2023 | 5.2322 | 5.23 |
| SP.DYN.LE00.IN | جنوب أفريقيا | 2020 | 65.15 | 65.2 |

الستة كلهم متطابقين. والفرق في عدد الخانات العشرية سببه أن البرنامج بيعرض كل مؤشر بعدد خانات مناسب لمعناه (السكان بلا كسور، الانبعاثات بخانتين).

**وبعد إضافة المئة تحليل، التحقق اتوسّع على مرحلتين:**

1. **إعادة حساب مستقلة لـ53 قيمة** من أرقام اللقطة الخام (`data/snapshot_raw.json`) بسكريبت منفصل تماماً عن كود البرنامج (`build/verify_sample.py`)، ومقارنتها بالأرقام اللي ظهرت فعلاً في الصفحة بعد فتحها في متصفح. النتيجة: **53 من 53 مطابقة**. العينة بتغطي التحليلات 1، 2، 3، 4، 5، 6، 7، 8، 9، 10، 21، 31، 33، 35، 41، 51، 53، 59، 61، 62، 70، 71، 73، 81، 82، 89، 91.
2. **14 قيمة مسحوبة من واجهة البنك الدولي مباشرة** ومقارنتها باللقطة، والنتيجة معروضة جوه البرنامج نفسه في التحليل 99 (المؤشر، الدولة، السنة، قيمة الواجهة، قيمة اللقطة، مطابق أو مختلف). كل الـ14 مطابقة.

وفيه تحقق ثالث للخلاصات نفسها: راجعنا نص كل خلاصة وقارناه بأرقام التحليل نفسه، وصلّحنا ثلاث خلاصات كانت بتقول كلام أكبر من أرقامها (ادعاء أن كل عقود المتجددة سالبة، وادعاء ترتيب ثابت بين الدخل والعمر، وادعاء اتجاه التحضر صاعد في مصر).

![السلاسل الزمنية](shots/03-series-ar.png)

### حدود لازم تعرفها

- البنك الدولي نفسه قد ينشر قيماً محسوبة أو مقدّرة لبعض السنوات. البرنامج بيعرضها كما هي ولا يضيف أي تقدير من عنده.
- مؤشر المياه العذبة يقيس الموارد **الداخلية** المتجددة فقط، ولا يشمل المياه القادمة من خارج الحدود (مثل نهر النيل). لذلك رقم مصر منخفض جداً بهذا المقياس، وهذا سببه التعريف وليس غياب المياه.
- بعض السلاسل تنتهي قبل 2024: الطاقة المتجددة 2021، المياه 2022. البرنامج بيكتب سنة كل رقم ولا يمد السلسلة.
- التقديرات حساب بمعدل نمو ثابت: لا تعرف أزمات ولا سياسات ولا تغير مناخ، وليست توقعات البنك الدولي.

![سنوات ناقصة](shots/09-missing-years-ar.png)
*السنوات اللي مفيش فيها رقم منشور مكتوب عليها «—» (هنا: تركيا قبل 2000، الأردن 1991، مصر والمغرب قبل 1992، جنوب أفريقيا قبل 1996).*

### بنية الملفات

```
OpenData.html          البرنامج الجاهز (ملف واحد، افتحه بدوسة مزدوجة)
build/fetch.py         سحب البيانات من البنك الدولي (يحتاج إنترنت)
build/build.py         بناء الملف النهائي من القطع
build/app.js           كود الواجهة والرسوم والمحاكاة
build/ana/             التحليلات المئة: محرّك + ملف لكل قسم
build/verify_sample.py تحقق مستقل: يعيد حساب عينة ويقارنها بالمعروض
build/make_verif.py    يبني جدول التحقق (التحليل 99) من الواجهة
build/shell.html       الهيكل والتصميم (HTML + CSS)
build/explain_ar.json  نصوص «شرح مبسط» بالعربي
build/explain_en.json  نصوص «شرح مبسط» بالإنجليزي
data/snapshot.json     اللقطة اللي جوّه البرنامج
data/snapshot_raw.json الرد الخام من الـAPI كما وصل
CODE-GUIDE.md          شرح كل جزء في الكود
LOG.md                 سجل العمل والقرارات
shots/                 صور الشاشات
```

### تحديث البيانات

```
python3 build/fetch.py     # يسحب أحدث أرقام من البنك الدولي
python3 build/build.py     # يعيد بناء OpenData.html
```

بعدها افتح `OpenData.html` وهتلاقي الأرقام الجديدة، وتاريخ اللقطة اتغير في كل الصفحات.

---

## English

### What it is

The app carries a saved copy of ten official World Bank indicators (1990–2024) for six countries: Egypt, Saudi Arabia, Morocco, Jordan, Türkiye and South Africa. It presents them on six screens: Overview, **a hundred analyses and simulations**, Series, Compare, Simulate, and Sources & method.

Every figure names the indicator code, the year, the publisher and the data snapshot date. Every projected figure is tagged "projection" and carries its assumption. Years with no published figure show "—" and are never filled in.

### How to run it

1. Double-click `OpenData.html`. It opens in any current browser (Chrome or Edge).
2. No internet, no install, no server. All data and code live inside the one file.
3. Language: the العربية / English buttons at the top. The list beside them sets the default language the app opens in next time.

### Getting around

- The navigation bar stays at the top of the page as you scroll, so any screen is one click away.
- On the Analyses screen: a search box filters the hundred by title or indicator code, a number box jumps straight to one analysis, and a bar shows where you are in the list ("47 of 100") with Previous and Next.
- Every analysis has a stable link: `OpenData.html?tab=analyses&a=47` opens analysis 47 directly, and the Link button beside the analysis number copies the same address.
- Analyses that take a choice (98, for example) are marked as interactive and carry a line saying what to pick.
- On a phone everything stacks into one column, and figures inside Arabic sentences sit in the right place.

### The screens

| Screen | What is on it |
|---|---|
| Overview | Ten cards with the latest measured figure for Egypt, the population chart 1990–2024, and a data-coverage table |
| Analyses | A hundred numbered analyses and simulations, 1 to 100, in ten sections, each ending in a written conclusion |
| Series | One indicator, the countries you pick, a line chart, and a table of every year |
| Compare | The same indicator across six countries as horizontal bars, plus a table with years |
| Simulate | Growth assumptions you set, four projected results, a measured/projected chart, and a projection table |
| Sources & method | Publisher, licence, capture date, indicator codes, formulas, and the limits of use |

Every screen, every chart and every control carries a collapsed **"Plain explanation"** section that opens on a click. It says what the indicator actually measures, gives one everyday analogy, explains where the numbers come from (indicator, years, publisher, what is missing), and why the figure matters outside a classroom. The Arabic version is a full parallel text, not a summary.

![Overview in English](shots/02-dashboard-en.png)

### A hundred analyses and simulations

The Analyses screen holds a hundred numbered analyses, 1 to 100, in ten sections. Each one computes its numbers from the snapshot stored inside the file at the moment you open it, and ends in a written **Conclusion** in plain words. Every figure inside an analysis carries its indicator and year, and every analysis shows its **formula**, its **assumption**, and a collapsed **Plain explanation**.

| Section | Analyses | What it does |
|---|---|---|
| Egypt: the population base | 1–10 | First and last figure, average yearly addition, doubling time, decade by decade, urban and rural counts, 1990 = 100 index |
| Urbanisation and cities | 11–20 | Urban share and its change, the six ranked, who raised it most, the gap with each country, city and rural counts |
| Income per person | 21–30 | Compound growth, what current dollars cannot say, gaps and shares, rank, the years it fell |
| Electricity | 31–40 | Access and its missing years, use per person, the derived total, speed of growth, gaps |
| Renewable energy | 41–50 | The share and its change, rank, gaps, the slope per decade, what the 2021 series end means |
| Freshwater | 51–60 | The decline, the fixed total (an identity test), rank, and a simulation to half the value |
| Carbon emissions | 61–70 | Per person and total, rank, the ratio to electricity, the peak, growth split into population and per person |
| Health and life expectancy | 71–80 | Years gained, decade by decade, gaps, and how it orders against water, electricity, urbanisation and income |
| Projections to 2050 | 81–90 | All six populations, water, electricity, emissions and income in 2050, sensitivity, balance rates |
| Limits, method and verification | 91–100 | Missing-year census, what a missing year does, what the data cannot answer, completeness, recomputation, the verification table |

**Rules held across all hundred:**

- Every figure names its indicator and year, and each conclusion repeats the indicator and year it rests on.
- No cause is inferred from correlation. Where two series move together, the analysis says they move together and stops.
- Where the data cannot carry a conclusion, the analysis says so. The renewable series ends in 2021, for example, so no analysis claims a 2024 renewable share.
- Every projected figure is tagged as a projection and printed beside the assumption and formula that produced it.

![An interactive analysis](shots/14-analysis-interactive-en.png)
*Analysis 98: pick an indicator, country and year to see the value and the API path behind it, so you can check it yourself.*

### The ten indicators and why these

| Indicator | Code | Why |
|---|---|---|
| Population, total | `SP.POP.TOTL` | The denominator every per-person figure rests on |
| Population growth | `SP.POP.GROW` | The strongest assumption in the simulation |
| Urban population share | `SP.URB.TOTL.IN.ZS` | Shows pressure on cities |
| GDP per capita | `NY.GDP.PCAP.CD` | Living-standard comparison, with its limits |
| Access to electricity | `EG.ELC.ACCS.ZS` | Connection, not adequacy |
| Electric power consumption per capita | `EG.USE.ELEC.KH.PC` | Ties population to energy demand |
| Renewable energy share | `EG.FEC.RNEW.ZS` | Movement away from fossil fuel |
| Renewable internal freshwater per capita | `ER.H2O.INTR.PC` | Natural resource against population |
| CO2 emissions per capita | `EN.GHG.CO2.PC.CE.AR5` | Energy and climate |
| Life expectancy | `SP.DYN.LE00.IN` | A public-health summary |

All ten have near-complete coverage for the six countries, long time spans, and the mix supports simulation (population plus per-person consumption gives a total).

### How the numbers were checked

Six values were fetched independently from the World Bank API (a separate request per value) and compared with what the app shows:

| Indicator | Country | Year | Value from the API | Shown in the app |
|---|---|---|---|---|
| SP.POP.TOTL | Egypt | 2024 | 116,538,258 | 116,538,258 |
| EG.USE.ELEC.KH.PC | Egypt | 2024 | 1,555.4377 | 1,555 |
| NY.GDP.PCAP.CD | Egypt | 2024 | 3,338.4737 | 3,338 |
| ER.H2O.INTR.PC | Morocco | 2022 | 776.8746 | 776.9 |
| EN.GHG.CO2.PC.CE.AR5 | Türkiye | 2023 | 5.2322 | 5.23 |
| SP.DYN.LE00.IN | South Africa | 2020 | 65.15 | 65.2 |

**With the hundred analyses added, the check grew to three parts:**

1. **53 values recomputed independently** from the raw snapshot (`data/snapshot_raw.json`) by a script that shares no code with the app (`build/verify_sample.py`), then compared against the numbers actually rendered on the page in a browser. Result: **53 of 53 match**. The sample covers analyses 1–10, 21, 31, 33, 35, 41, 51, 53, 59, 61, 62, 70, 71, 73, 81, 82, 89 and 91.
2. **14 values fetched straight from the World Bank API** and compared with the snapshot. The result is shown inside the app itself as analysis 99 (indicator, country, year, API value, snapshot value, match or differs). All 14 match.
3. **A read of every conclusion against its own numbers.** Three conclusions claimed more than their figures carried and were rewritten: that every renewable decade fell, that income and life-expectancy orders always agree, and that Egypt's urban share was rising. The app now states what its own numbers show in each case.

All six match. The difference in decimal places is deliberate: each indicator is displayed with the precision its meaning supports (population without fractions, emissions to two decimals).

![Compare](shots/05-compare-ar.png)

### Limits you should know

- The World Bank itself may publish modelled or estimated values for some years. The app shows them as published and adds no estimate of its own.
- The freshwater indicator counts **internal** renewable resources only and excludes water flowing in from across the border, such as the Nile. Egypt's figure is very low on this measure because of that definition, not because the country has no water.
- Some series end before 2024: renewables 2021, freshwater 2022. The app prints each figure's year and never extends a series.
- Projections are constant-growth arithmetic: they know nothing about crises, policy or climate, and they are not World Bank forecasts.

![Projection](shots/07-simulate-en.png)

### File layout

```
OpenData.html          The ready app (one file, double-click it)
build/fetch.py         Pulls the data from the World Bank (needs internet)
build/build.py         Assembles the final file from its parts
build/app.js           Interface, charts and simulation code
build/ana/             the hundred analyses: engine plus one file per section
build/verify_sample.py independent check: recomputes a sample against the page
build/make_verif.py    builds the verification table (analysis 99) from the API
build/shell.html       Structure and styling (HTML + CSS)
build/explain_ar.json  Arabic "Plain explanation" texts
build/explain_en.json  English "Plain explanation" texts
data/snapshot.json     The snapshot embedded in the app
data/snapshot_raw.json The raw API response as received
CODE-GUIDE.md          An explanation of every part of the code
LOG.md                 Build log and decisions
shots/                 Screenshots
```

### Refreshing the data

```
python3 build/fetch.py     # pulls the newest World Bank figures
python3 build/build.py     # rebuilds OpenData.html
```

Open `OpenData.html` afterwards and the new figures are there, with the snapshot date updated on every screen.

---

البيانات: البنك الدولي للبيانات المفتوحة، ترخيص CC BY 4.0 — Data: World Bank Open Data, CC BY 4.0.

## لينكس / Linux

```bash
bash run.sh
# ثم افتح http://localhost:8000/app/OpenData.html في المتصفح
```

نفس الخطوات من شِل: السكربت يبدأ سيرفر محلي على المنفذ 8000 (غيّره بـ `PORT=9000 bash run.sh`).

```bash
bash run.sh
# then open http://localhost:8000/app/OpenData.html in the browser
```

The same steps from a shell: the script starts a local server on port 8000 (change it with `PORT=9000 bash run.sh`).
