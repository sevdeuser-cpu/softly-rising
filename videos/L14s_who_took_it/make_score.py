"""timeline.json + info.json -> score.py (low strings, quick plucks, a hole for the blackout)"""
import json, os, sys, random
D = os.path.dirname(os.path.abspath(__file__)); TL = json.load(open(D + '/timeline.json')); I = json.load(open(sys.argv[1])); T = TL['duration']; b0, b1 = I['dark']; s = {q['id']: q['start'] for q in TL['segments']}; R = random.Random(8); CH, PL = [], []
def sec(a, b, prog, L, pl, br, g):
    n = max(1, round((b - a) / L)); L = (b - a) / n
    for i in range(n):
        c, p = prog[i % len(prog)]; t = a + i * L; CH.append((round(t, 2), c.split(), g, br)); p = p.split()
        if pl:
            st = L / 8; PL.extend((round(t + k * st, 3), p[v], .85 if k % 4 == 0 else .55) for k, v in enumerate([0, 2, 1, None, 3, 2, 0, 1]) if v is not None)
sec(0, b0, [('D2 A2 F3', 'D3 A3 D4 F4'), ('Bb1 F2 D3', 'Bb2 F3 Bb3 D4')], 2.4, 1, 1150, .9)
sec(b0, s['sc'] - .28, [('D2 A2', 'D3 A3 D4 F4')], 3, 0, 500, .4)
sec(s['sc'] - .28, s['vote'] - .25, [('G2 D3 Bb3', 'G3 D4 G4 Bb4'), ('Bb1 F2 D3', 'Bb2 F3 Bb3 D4'), ('A1 E2 C#3', 'A2 E3 A3 C#4')], 2.1, 1, 1200, .9)
sec(s['vote'] - .25, T, [('D2 A2 F3', 'D3 A3 D4 F4'), ('A1 E2 C#3', 'A2 E3 A3 C#4')], 2.3, 1, 1150, .9)
open(D + '/score.py', 'w').write(f"CH={CH}\nPIANO={[(round(b1 + .12, 2), 'D3', .9)]}\nPLUCK={PL}\nFX={sorted((round(t, 2), k, g) for t, k, g in I['cues'])}\nAMB={[(0, round(b0, 2), 'fire', .25), (round(b1, 2), T, 'fire', .2)]}\nPARTS=[0]\n"); print(len(CH), len(PL))
