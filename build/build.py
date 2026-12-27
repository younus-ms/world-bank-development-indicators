#!/usr/bin/env python3
"""Assemble the single-file app from the snapshot, the shell and the scripts.

Run:  python3 build/fetch.py   (only when you want fresh data)
      python3 build/build.py   (always, after any edit)
"""
import json, os, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

IND_META = {
 "SP.POP.TOTL":         {"ar": "إجمالي السكان", "en": "Population, total", "u_ar": "نسمة", "u_en": "people", "dec": 0},
 "SP.POP.GROW":         {"ar": "معدل النمو السكاني السنوي", "en": "Population growth (annual %)", "u_ar": "%", "u_en": "%", "dec": 2},
 "SP.URB.TOTL.IN.ZS":   {"ar": "سكان الحضر (% من الإجمالي)", "en": "Urban population (% of total)", "u_ar": "%", "u_en": "%", "dec": 1},
 "NY.GDP.PCAP.CD":      {"ar": "الناتج المحلي للفرد (دولار جاري)", "en": "GDP per capita (current US$)", "u_ar": "دولار", "u_en": "US$", "dec": 0},
 "EG.ELC.ACCS.ZS":      {"ar": "نسبة السكان الحاصلين على الكهرباء", "en": "Access to electricity (% of population)", "u_ar": "%", "u_en": "%", "dec": 1},
 "EG.USE.ELEC.KH.PC":   {"ar": "استهلاك الكهرباء للفرد", "en": "Electric power consumption (kWh per capita)", "u_ar": "ك.و.س", "u_en": "kWh", "dec": 0},
 "EG.FEC.RNEW.ZS":      {"ar": "حصة الطاقة المتجددة من الاستهلاك النهائي", "en": "Renewable energy consumption (% of final energy)", "u_ar": "%", "u_en": "%", "dec": 1},
 "ER.H2O.INTR.PC":      {"ar": "المياه العذبة الداخلية المتجددة للفرد", "en": "Renewable internal freshwater resources per capita", "u_ar": "م³", "u_en": "m³", "dec": 1},
 "EN.GHG.CO2.PC.CE.AR5": {"ar": "انبعاثات ثاني أكسيد الكربون للفرد", "en": "CO2 emissions excluding LULUCF per capita", "u_ar": "طن مكافئ", "u_en": "t CO2e", "dec": 2},
 "SP.DYN.LE00.IN":      {"ar": "متوسط العمر المتوقع عند الميلاد", "en": "Life expectancy at birth (years)", "u_ar": "سنة", "u_en": "years", "dec": 1},
}
CTRY_META = {
 "EGY": {"ar": "مصر", "en": "Egypt"},
 "SAU": {"ar": "السعودية", "en": "Saudi Arabia"},
 "MAR": {"ar": "المغرب", "en": "Morocco"},
 "JOR": {"ar": "الأردن", "en": "Jordan"},
 "TUR": {"ar": "تركيا", "en": "Türkiye"},
 "ZAF": {"ar": "جنوب أفريقيا", "en": "South Africa"},
}

def main():
    raw = json.load(open(os.path.join(ROOT, "data", "snapshot_raw.json"), encoding="utf-8"))
    years = []
    series = {}
    indicators = []
    for code, ind in raw["indicators"].items():
        m = IND_META[code]
        s = {}
        for c, rows in ind["series"].items():
            s[c] = {int(y): (None if v is None else round(float(v), 6)) for y, v in rows.items()}
            years += [int(y) for y, v in rows.items() if v is not None]
        series[code] = s
        indicators.append({"code": code, "ar": m["ar"], "en": m["en"],
                           "unit_ar": m["u_ar"], "unit_en": m["u_en"],
                           "dec": m["dec"], "lastupdated": ind["lastupdated"],
                           "wb_name": ind["name"]})
    meta = {
        "app": "Open Data",
        "retrieved_utc": raw["retrieved_utc"],
        "publisher_ar": "البنك الدولي — البيانات المفتوحة",
        "publisher_en": "World Bank Open Data",
        "api": "https://api.worldbank.org/v2",
        "licence": "CC BY 4.0",
        "year_min": min(years), "year_max": max(years),
        "countries": [{"code": c, "ar": CTRY_META[c]["ar"], "en": CTRY_META[c]["en"]} for c in CTRY_META],
        "indicators": indicators,
    }
    snap = {"meta": meta, "series": series}
    json.dump(snap, open(os.path.join(ROOT, "data", "snapshot.json"), "w", encoding="utf-8"),
              ensure_ascii=False, separators=(",", ":"))
    print("snapshot.json:", os.path.getsize(os.path.join(ROOT, "data", "snapshot.json")), "bytes;",
          len(indicators), "indicators,", len(years), "values,", meta["year_min"], "-", meta["year_max"])

    shell = open(os.path.join(ROOT, "build", "shell.html"), encoding="utf-8").read()
    appjs = open(os.path.join(ROOT, "build", "app.js"), encoding="utf-8").read()
    anadir = os.path.join(ROOT, "build", "ana")
    anafiles = sorted(f for f in os.listdir(anadir) if f.endswith(".js"))
    anajs = "\n".join(open(os.path.join(anadir, f), encoding="utf-8").read() for f in anafiles)
    assert "/*__ANALYSES__*/" in appjs
    appjs = appjs.replace("/*__ANALYSES__*/", anajs)
    print("analyses files:", len(anafiles))
    ex_ar = json.load(open(os.path.join(ROOT, "build", "explain_ar.json"), encoding="utf-8"))
    ex_en = json.load(open(os.path.join(ROOT, "build", "explain_en.json"), encoding="utf-8"))
    explain = "window.__EXPLAIN__=" + json.dumps({"ar": ex_ar, "en": ex_en}, ensure_ascii=False) + ";\n"
    html = shell.replace("/*__DATA__*/", json.dumps(snap, ensure_ascii=False, separators=(",", ":")))
    html = html.replace("/*__APPJS__*/", explain + appjs)
    out = os.path.join(ROOT, "app", "OpenData.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(html)
    print("app/OpenData.html:", os.path.getsize(out), "bytes")
    missing = [k for k in ex_ar if k not in ex_en]
    if missing: print("WARNING missing EN:", missing)

if __name__ == "__main__":
    main()
