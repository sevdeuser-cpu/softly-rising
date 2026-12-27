#!/usr/bin/env python3
"""Upload checklist. Usage: python tools/video_check.py <video_id> [file.mp4]
1 still screen  2 picture rhythm (need the mp4)  3 title openings  4 reused sentences  5 same skeleton (from content/published.json, videos/)"""
import sys, re, json, os, subprocess
from difflib import SequenceMatcher
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
vid, mp4 = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else None)
rd = lambda *p: open(os.path.join(ROOT, *p), encoding="utf8").read()
def title(i):
    try: return next(l.lstrip("# ").strip() for l in rd("videos", i, "metadata.md").splitlines() if l.strip() and l.strip() != "BAŞLIK")
    except (OSError, StopIteration): return ""
def tl(i):
    try: return json.loads(rd("videos", i, "timeline.json"))
    except OSError: return None
words = lambda s: re.sub(r"[^a-z0-9' ]", "", s.lower().replace("’", "'")).split()
say = lambda ok, n, m: print(f"{'OK    ' if ok else 'DİKKAT'} {n}. {m}")
ids = [v["id"] for v in json.loads(rd("content", "published.json"))]
prev = [i for i in ids if i != vid][-10:] if vid not in ids else ids[max(0, ids.index(vid) - 10):ids.index(vid)]

if vid.startswith("L"):  # long videos are compared with earlier long videos
    prev = [i for i in sorted(os.listdir(os.path.join(ROOT, "videos"))) if re.match(r"L\d+_", i) and i < vid and tl(i) and title(i)][-10:]

if mp4:
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", mp4, "-an", "-vf", "fps=2,scale=96:96:flags=area", "-f", "rawvideo", "-pix_fmt", "gray", "-"], stdout=subprocess.PIPE, stdin=subprocess.DEVNULL).stdout
    a = np.frombuffer(r, np.uint8).reshape(-1, 96, 96).astype(np.int16)
    d = np.abs(a[2:] - a[:-2]); still = (d > 10).mean((1, 2)) < .01
    best = run = 0
    for s in still: run = run + 1 if s else 0; best = max(best, run)
    cuts = [0]
    for i in np.where((d > 18).mean((1, 2)) > .30)[0]:
        if i / 2 - cuts[-1] > 1.5: cuts.append(i / 2)
    g = np.diff(cuts + [len(a) / 2])
    say(best / 2 <= 10, 1, f"en uzun hareketsiz an {best/2:.1f} sn (sınır 10)")
    if len(g) < 5: say(len(a) / 2 <= 15, 2, f"{len(a)/2:.0f} sn boyunca {len(g)} ana görüntü (15 sn'den uzunsa en az 5 olmalı)")
    else: say(g.std() / g.mean() >= .25 and g.max() <= 12, 2, f"görüntü ortalama {g.mean():.1f} sn'de değişiyor, sapma {g.std():.1f}, en uzun {g.max():.1f}")

ts = [title(i) for i in prev[-9:]] + [title(vid)]
first = lambda t: (words(t) or [""])[0]
same = [t for t in ts if t and first(t) == first(ts[-1])]
say(len(same) <= 3, 3, f"son 10 başlığın {len(same)} tanesi '{first(ts[-1])}' ile başlıyor (sınır 3)")

me = tl(vid)
if me:
    grams = lambda j: {" ".join(w[k:k+4]) for w in [words(" ".join(s["text"] for s in j["segments"]))] for k in range(len(w) - 3)}
    mine, hit = grams(me), {}
    for i in prev:
        o = tl(i)
        for p in (mine & grams(o)) if o else (): hit.setdefault(p, []).append(i[:4])
    say(not hit, 4, "önceki 10 videoyla ortak cümle parçası: " + ("yok" if not hit else "; ".join(f'"{p}" ({", ".join(v)})' for p, v in list(hit.items())[:5])))
    marks = lambda j: [s["start"] / j["duration"] for s in j["segments"]]
    m, twin = marks(me), []
    for i in prev:
        o = tl(i)
        if not o or abs(len(o["segments"]) - len(m)) > .05 * len(m): continue
        if len(m) > 20 and SequenceMatcher(None, [x["id"] for x in me["segments"]], [x["id"] for x in o["segments"]], autojunk=False).ratio() < .5: continue  # many even parts line up by chance
        q = np.linspace(0, 1, len(m)); b = np.interp(q, np.linspace(0, 1, len(o["segments"])), marks(o))
        if np.abs(b - m).max() < .06: twin.append(i)
    say(len(twin) <= 1, 5, f"aynı sırada, aynı dakikada ilerleyen önceki video: {len(twin)} {twin}")

# 6 (§4g, 27 Ara, kullanıcı: "her seferinde farklı bir video çıksın"): görünüm son 2 videodan, dünya/sembol son 10 videodan farklı
def meta(i):
    m = next((v for v in json.loads(rd("content", "published.json")) if v["id"] == i), {})
    try: m = {**json.loads(rd("videos", i, "script.json")), **m}
    except OSError: pass
    return m
if not vid.startswith("L"):
    look = lambda m: str(m.get("look") or m.get("format") or "") + ("/" + m["skin"] if m.get("skin") and m["skin"] not in str(m.get("look", "")) else "")
    obj = lambda m: {str(m[k]) for k in ("world", "symbol", "set", "skin_object") if m.get(k)}
    me6 = meta(vid); P = [meta(i) for i in prev]
    bad = [i for i, m in zip(prev[-2:], P[-2:]) if look(m) and look(m) == look(me6)]
    rep = sorted(obj(me6) & set().union(*[obj(m) for m in P])) if P else []
    say(not bad and not rep, 6, f"görünüm '{look(me6)}' son 2 videoda {'yok' if not bad else 'VAR: ' + ', '.join(bad)}; tekrar eden dünya/sembol: {rep or 'yok'}")
