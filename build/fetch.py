import json, urllib.request, time, os
IND = [
 ("SP.POP.TOTL","Population, total"),
 ("SP.POP.GROW","Population growth (annual %)"),
 ("SP.URB.TOTL.IN.ZS","Urban population (% of total population)"),
 ("NY.GDP.PCAP.CD","GDP per capita (current US$)"),
 ("EG.ELC.ACCS.ZS","Access to electricity (% of population)"),
 ("EG.USE.ELEC.KH.PC","Electric power consumption (kWh per capita)"),
 ("EG.FEC.RNEW.ZS","Renewable energy consumption (% of total final energy)"),
 ("ER.H2O.INTR.PC","Renewable internal freshwater resources per capita (m3)"),
 ("EN.GHG.CO2.PC.CE.AR5","Carbon dioxide (CO2) emissions excluding LULUCF per capita (t CO2e/capita)"),
 ("SP.DYN.LE00.IN","Life expectancy at birth, total (years)"),
]
CTRY = ["EGY","SAU","MAR","JOR","TUR","ZAF"]
out = {"retrieved_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "indicators": {}}
for code, name in IND:
    url = ("https://api.worldbank.org/v2/country/%s/indicator/%s?format=json&per_page=5000&date=1990:2024"
           % (";".join(CTRY), code))
    with urllib.request.urlopen(url, timeout=40) as r:
        raw = json.loads(r.read().decode())
    if not isinstance(raw, list) or len(raw) < 2 or not isinstance(raw[1], list):
        print("SKIP", code, str(raw)[:200]); continue
    meta, rows = raw[0], raw[1]
    series = {}
    for row in rows:
        c = row["countryiso3code"]; y = int(row["date"])
        series.setdefault(c, {})[y] = row["value"]
    out["indicators"][code] = {"name": name, "lastupdated": meta.get("lastupdated"), "series": series}
    cov = {c: (min([y for y,v in series.get(c,{}).items() if v is not None], default=None),
               max([y for y,v in series.get(c,{}).items() if v is not None], default=None),
               len([1 for v in series.get(c,{}).values() if v is not None])) for c in CTRY}
    print(code, "|", name, "| lastupdated", meta.get("lastupdated"))
    for c in CTRY: print("   ", c, cov[c])
json.dump(out, open("data/snapshot_raw.json","w"), indent=1, ensure_ascii=False)
print("bytes", os.path.getsize("data/snapshot_raw.json"))
