#!/usr/bin/env python3
"""Snapshot the public view counts of @thesoftlyrising Shorts (no API key, no vidIQ credits).
Usage: python3 tools/channel_views.py  -> prints a table (views, id, title) and appends a snapshot to content/views_log.json
Matches each Short to our video id via the title in videos/*/metadata.md (first line)."""
import json, re, os, sys, glob, datetime, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = {"User-Agent": "Mozilla/5.0", "Accept-Language": "en"}
def get(u): return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30).read().decode("utf8")
def num(v):
    v = v.replace(" views", "").replace(" view", "").strip(); m = 1
    if "thousand" in v: m, v = 1000, v.replace("thousand", "")
    if "million" in v: m, v = 1e6, v.replace("million", "")
    try: return int(float(v.replace(",", "")) * m)
    except ValueError: return 0
html = get("https://www.youtube.com/@thesoftlyrising/shorts")
data = json.loads(re.search(r"var ytInitialData = (\{.*?\});</script>", html).group(1))
rows = []
def walk(o):
    if isinstance(o, dict):
        if "shortsLockupViewModel" in o:
            a = o["shortsLockupViewModel"]["accessibilityText"].replace(" - play Short", "")
            t, v = a.rsplit(", ", 1); rows.append((t, num(v)))
        for x in o.values(): walk(x)
    elif isinstance(o, list):
        for x in o: walk(x)
walk(data)
norm = lambda s: re.sub(r"[^a-z0-9]", "", re.sub(r"#\w+", "", s.lower()))[:40]
ids = {}
for f in glob.glob(os.path.join(ROOT, "videos/*/metadata.md")):
    first = next((l for l in open(f, encoding="utf8") if l.strip()), "")
    first = re.sub(r"^#*\s*(\S+\s+—\s+)?", "", first.strip())
    ids[norm(first)] = os.path.basename(os.path.dirname(f))
for e in json.load(open(os.path.join(ROOT, "content/published.json"), encoding="utf8")):
    if e.get("title"): ids.setdefault(norm(e["title"]), e["id"])
import difflib
def match(t):
    k = norm(t)
    if k in ids: return ids[k]
    best = difflib.get_close_matches(k, list(ids), n=1, cutoff=.72)
    return ids[best[0]] if best else "?"
subs = ""
try: subs = re.search(r"([\d.,]+[KM]?) subscribers", get("https://www.youtube.com/@thesoftlyrising/about")).group(1)
except Exception: pass
snap = {"date": datetime.date.today().isoformat(), "subscribers": subs, "shorts": []}
for t, v in rows:
    vid = match(t)
    snap["shorts"].append({"id": vid, "views": v, "title": t})
log = os.path.join(ROOT, "content/views_log.json")
hist = json.load(open(log, encoding="utf8")) if os.path.exists(log) else []
prev = {s["title"]: s["views"] for s in hist[-1]["shorts"]} if hist else {}
hist = [h for h in hist if h["date"] != snap["date"]] + [snap]
json.dump(hist[-30:], open(log, "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(f"subscribers: {subs}   shorts: {len(rows)}")
for s in sorted(snap["shorts"], key=lambda s: -s["views"]):
    d = s["views"] - prev.get(s["title"], s["views"])
    print(f'{s["views"]:>7} {("+"+str(d)) if d else "":>7}  {s["id"]:<26} {s["title"][:60]}')
