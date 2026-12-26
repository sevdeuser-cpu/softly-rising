"""timeline.json -> SubRip subtitles for YouTube. usage: python tools/make_srt.py <video dir> <out.srt>"""
import json, sys, re
S = json.load(open(sys.argv[1] + '/timeline.json', encoding='utf-8'))['segments']; C = []
for s in S:
    W = s['words']; g = []
    for i, w in enumerate(W):
        g.append(w); txt = ' '.join(q['w'] for q in g); last = i == len(W) - 1; nxt = '' if last else W[i + 1]['w']
        if last or re.search(r'[.?!]$', w['w']) and len(txt) > 12 or len(txt) > 45 and w['w'].endswith(',') or len(txt) + len(nxt) > 76:
            C.append([g[0]['t'], s['end'] if last else W[i + 1]['t'], txt]); g = []
for i, c in enumerate(C):      # hold at least 1 s where the next line leaves room
    lim = C[i + 1][0] - .04 if i + 1 < len(C) else c[1] + 1; c[1] = min(max(c[1] + .15, c[0] + 1), lim)
def wrap(t):
    if len(t) <= 40: return t
    k = min((m.start() for m in re.finditer(' ', t)), key=lambda p: abs(p - len(t) / 2)); return t[:k] + '\n' + t[k + 1:]
f = lambda t: '%02d:%02d:%02d,%03d' % (t // 3600, t % 3600 // 60, t % 60, round(t % 1 * 1000) % 1000)
open(sys.argv[2], 'w', encoding='utf-8', newline='\n').write('\n'.join(f'{i + 1}\n{f(a)} --> {f(b)}\n{wrap(t)}\n' for i, (a, b, t) in enumerate(C)))
print(len(C), 'lines, last', f(C[-1][1]), '| under 0.8 s:', sum(b - a < .8 for a, b, _ in C), '| fastest', round(max(len(t) / (b - a) for a, b, t in C), 1), 'chars/s | overlaps', sum(C[i][1] > C[i + 1][0] for i in range(len(C) - 1)))
