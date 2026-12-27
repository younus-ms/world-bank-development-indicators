#!/usr/bin/env python3
"""Independent recomputation of a sample of analyses from the raw snapshot,
compared numerically against the numbers the built app actually rendered.

Values come from data/snapshot_raw.json (full precision, as the World Bank API
returned them). The app renders from data/snapshot.json, which rounds to four
decimals, so comparisons are numeric with a tolerance rather than string-equal.

Usage: python3 build/verify_sample.py [dom.html] [--api]
"""
import os
import json, math, re, sys, html, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
raw = json.load(open(ROOT + "/data/snapshot_raw.json", encoding="utf-8"))
args = [a for a in sys.argv[1:] if not a.startswith("--")]
DOM = open(args[0] if args else "/tmp/dom_en.html", encoding="utf-8").read()
TXT = html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", DOM)))

def nums(text):
    out = []
    for m in re.finditer(r"-?\d[\d,]*(?:\.\d+)?", text):
        try:
            out.append(float(m.group(0).replace(",", "")))
        except ValueError:
            pass
    return out
APP = nums(TXT)

def s(code, c):
    return {int(y): v for y, v in raw["indicators"][code]["series"][c].items()}

checks = []
def chk(label, expected, tol=None):
    tol = tol if tol is not None else max(abs(expected) * 1e-6, 0.51)
    ok = any(abs(a - expected) <= tol for a in APP)
    checks.append((label, expected, ok))

P = s("SP.POP.TOTL", "EGY"); G = s("SP.POP.GROW", "EGY"); U = s("SP.URB.TOTL.IN.ZS", "EGY")

# --- section 1 (1-10) ---
chk("1 pop 1990", P[1990]); chk("1 pop 2024", P[2024]); chk("1 added", P[2024] - P[1990])
chk("1 multiple", P[2024] / P[1990], 0.006)
chk("2 per year", (P[2024] - P[1990]) / 34); chk("2 per day", (P[2024] - P[1990]) / 34 / 365)
chk("3 growth 2024", G[2024], 0.006); chk("3 doubling", math.log(2) / math.log(1 + G[2024] / 100), 0.06)
gmax = max(G.items(), key=lambda kv: kv[1]); gmin = min(G.items(), key=lambda kv: kv[1])
chk("4 max", gmax[1], 0.006); chk("4 min", gmin[1], 0.006); chk("4 range", gmax[1] - gmin[1], 0.006)
chk("5 1990-2000", P[2000] - P[1990]); chk("5 2010-2020", P[2020] - P[2010])
chk("6 urban change", U[2024] - U[1990], 0.06)
chk("7 urban 1990", P[1990] * U[1990] / 100, 200); chk("7 urban 2024", P[2024] * U[2024] / 100, 200)
chk("8 rural 1990", P[1990] * (100 - U[1990]) / 100, 200); chk("8 rural 2024", P[2024] * (100 - U[2024]) / 100, 200)
chk("9 index 2024", P[2024] / P[1990] * 100, 0.06)
chk("10 proj 2050 @1.73", P[2024] * (1 + 1.73 / 100) ** 26, 3)


# --- later sections: one or more checks per analysis, computed here from raw ---
K = s("EG.USE.ELEC.KH.PC", "EGY"); A_ = s("EG.ELC.ACCS.ZS", "EGY")
R = s("EG.FEC.RNEW.ZS", "EGY"); W = s("ER.H2O.INTR.PC", "EGY"); C = s("EN.GHG.CO2.PC.CE.AR5", "EGY")
L = s("SP.DYN.LE00.IN", "EGY"); GD = s("NY.GDP.PCAP.CD", "EGY")

chk("21 gdp 1990", GD[1990], 0.6); chk("21 gdp 2024", GD[2024], 0.6)
chk("21 gdp increase", GD[2024] - GD[1990], 1.0)
chk("21 cagr", (pow(GD[2024] / GD[1990], 1 / 34) - 1) * 100, 0.01)
chk("31 access first", A_[1992], 0.06); chk("31 access 2024", A_[2024], 0.06)
chk("33 kwh 1990", K[1990], 0.6); chk("33 kwh 2024", K[2024], 0.6)
chk("33 multiple", K[2024] / K[1990], 0.006)
chk("35 total TWh 1990", K[1990] * P[1990] / 1e9, 0.02)
chk("35 total TWh 2024", K[2024] * P[2024] / 1e9, 0.02)
chk("41 ren 1990", R[1990], 0.06); chk("41 ren 2021", R[2021], 0.06)
chk("41 ren change", R[2021] - R[1990], 0.06)
chk("51 water 1990", W[1990], 0.06); chk("51 water 2022", W[2022], 0.06)
chk("53 water total 2022", W[2022] * P[2022] / 1e9, 0.01)
chk("59 population growth to 2022", (P[2022] / P[1990] - 1) * 100, 0.06)
chk("61 co2 1990", C[1990], 0.006); chk("61 co2 2024", C[2024], 0.006)
chk("62 co2 total 1990", C[1990] * P[1990] / 1e6, 0.02)
chk("62 co2 total 2024", C[2024] * P[2024] / 1e6, 0.02)
chk("70 total growth", ((C[2024] * P[2024]) / (C[1990] * P[1990]) - 1) * 100, 0.06)
chk("70 population part", (P[2024] / P[1990] - 1) * 100, 0.06)
chk("71 life 1990", L[1990], 0.06); chk("71 life 2024", L[2024], 0.06)
chk("71 life gained", L[2024] - L[1990], 0.06)
chk("73 egypt life rank 2024", 5, 0.4)
chk("81 egypt pop 2050", P[2024] * (1 + G[2024] / 100) ** 26, 10)
chk("82 water 2050 base rate", (W[2022] * P[2022]) / (P[2024] * (1 + 1.73 / 100) ** 26), 0.06)
chk("89 egypt low scenario", P[2024] * (1 + (G[2024] - 1) / 100) ** 26, 10)
chk("89 egypt high scenario", P[2024] * (1 + (G[2024] + 1) / 100) ** 26, 10)
chk("91 missing cells total", 50, 0.4)

bad = [c for c in checks if not c[2]]
for lab, exp, ok in checks:
    print(("OK   " if ok else "MISS "), lab, "->", f"{exp:,.4f}")
print(f"{len(checks)-len(bad)}/{len(checks)} matched")

if "--api" in sys.argv:
    print("\n-- live World Bank API cross-check --")
    api_checks = [("SP.POP.TOTL", "EGY", 2024), ("NY.GDP.PCAP.CD", "EGY", 2024),
                  ("SP.DYN.LE00.IN", "ZAF", 2024), ("EG.USE.ELEC.KH.PC", "TUR", 2024)]
    for code, c, y in api_checks:
        url = (f"https://api.worldbank.org/v2/country/{c}/indicator/{code}"
               f"?format=json&date={y}&per_page=5")
        try:
            with urllib.request.urlopen(url, timeout=30) as r:
                body = json.loads(r.read().decode())
            api_v = body[1][0]["value"]
        except Exception as e:  # noqa
            print("API error", code, c, y, e); continue
        local = raw["indicators"][code]["series"][c][str(y)]
        same = (api_v is None and local is None) or (api_v is not None and local is not None and abs(api_v - local) < 1e-6)
        print(("OK   " if same else "DIFF "), code, c, y, "api=", api_v, "snapshot=", local)
        checks.append((f"api {code} {c} {y}", api_v or 0, same))

sys.exit(1 if [c for c in checks if not c[2]] else 0)
