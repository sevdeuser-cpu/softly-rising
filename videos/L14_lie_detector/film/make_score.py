"""timeline.json + info.json (cues from the engine) -> score.py. usage: make_score.py <info.json>"""
import json, os, sys, random
D = os.path.dirname(os.path.abspath(__file__)); TL = json.load(open(D + '/timeline.json')); I = json.load(open(sys.argv[1])); T = TL['duration']; G = {s['id']: s for s in TL['segments']}; s = lambda k: G[k]['start']; e = lambda k: G[k]['end']; R = random.Random(5)
Dm = [('D2 A2 F3', 'D3 A3 D4 F4'), ('Bb1 F2 D3', 'Bb2 F3 Bb3 D4'), ('G2 D3 Bb3', 'G3 D4 G4 Bb4'), ('A1 E2 C#3', 'A2 E3 A3 C#4')]
Low = [('D2 A2', 'D3 A3 D4 F4'), ('Eb2 Bb2', 'Eb3 Bb3 Eb4 G4'), ('D2 A2', 'D3 A3 D4 F4'), ('C2 G2', 'C3 G3 C4 Eb4')]
Warm = [('Bb1 F2 D3', 'Bb2 F3 Bb3 D4'), ('F2 C3 A3', 'F3 C4 F4 A4'), ('G2 D3 Bb3', 'G3 D4 G4 Bb4'), ('Eb2 Bb2 G3', 'Eb3 Bb3 Eb4 G4')]
Maj = [('F2 C3 A3', 'F3 C4 F4 A4'), ('D2 A2 F3', 'D3 A3 D4 F4'), ('Bb1 F2 D3', 'Bb2 F3 Bb3 D4'), ('C2 G2 E3', 'C3 G3 C4 E4')]
# start, chords, chord length, pluck (0 none, 1 light, 2 quick), piano every n chords, brightness
SEC = [(0, Dm, 4.6, 2, 0, 1150), (s('dark'), Low, 5, 0, 1, 800), (s('aries') - .2, Dm, 4.6, 2, 0, 1150), (s('fell'), Low, 6, 0, 1, 900), (s('vote'), Dm, 4.6, 2, 0, 1150), (s('a1') - 1.6, Dm, 5.2, 2, 0, 1100), (s('b1') - .6, Dm, 5.2, 1, 2, 1100), (s('s1') - .5, Low, 9, 0, 0, 600), (s('u1') - .5, Warm, 7, 0, 1, 1000),
       (s('w1') - 1, Dm, 4.4, 2, 0, 1250), (s('w9') - .8, Warm, 6.5, 0, 1, 1000), (s('w11') - .2, Dm, 5, 2, 0, 1100), (s('u2') - .5, Warm, 7, 0, 1, 1000), (s('q1') - 1, Low, 7.5, 0, 1, 800), (s('q5') - .3, Dm, 5.2, 1, 0, 1000), (s('q10') - .4, Low, 8, 0, 0, 650), (s('q18') - .3, Low, 6.5, 0, 1, 850),
       (s('t1') - .4, Warm, 7.5, 0, 1, 850), (s('t4') - .4, Dm, 5.2, 1, 0, 1000), (s('t7') - .3, Warm, 7, 0, 1, 950), (s('r1') - 1, Low, 7.5, 0, 1, 800), (s('r5') - .5, Warm, 7.5, 0, 1, 1000), (s('k0') - 1, Dm, 4.6, 2, 0, 1250), (s('k1') - .4, Maj, 5, 2, 1, 1350), (s('m0') - .3, Maj, 4.6, 2, 0, 1250), (s('z1') - .5, Maj, 5.5, 1, 1, 1150), (s('z3') - .4, Warm, 7, 0, 1, 1100)]
CH, PI, PL = [], [], []
for (a, prog, L, pk, pn, br), b in zip(SEC, [x[0] for x in SEC[1:]] + [T]):
    n = max(1, round((b - a) / L)); L = (b - a) / n
    for i in range(n):
        c, p = prog[i % 4]; t = a + i * L; CH.append((round(t, 2), c.split(), .9 if br > 700 else .55, br)); p = p.split()
        if pn and i % pn == 0: PI += [(round(t + .1, 2), p[2], .8), (round(t + L * .52, 2), p[3 if i % 2 else 1], .55)]
        if pk:
            st = L / (16 if pk == 2 else 8); pat = [0, 1, 2, None, 3, 2, None, 1] if pk == 2 else [0, None, 2, 3, None, 2, 1, None]
            PL += [(round(t + k * st, 3), p[pat[k % 8]], (.8 if k % 4 == 0 else .5) * (1 if pk == 2 else .8)) for k in range(16 if pk == 2 else 8) if pat[k % 8] is not None and R.random() > .08]
qu = [(s('s2') + 3, s('s6')), (s('q13'), s('q18') - .4)]
off = lambda t: any(a < t < b for a, b in qu)
PI = [p for p in PI if not off(p[0])]; PL = [p for p in PL if not off(p[0])]
d0, d1 = I['dark']; q0, q1 = s('q14') + .75, s('q18') - .35
AMB = [(0, d0, 'fire', .25), (d1, q0, 'fire', .2), (q1, T, 'fire', .22), (0, T, 'wind', .15), (3, d0, 'crowd', .07), (s('a1') - 1.5, s('a8') - 1, 'crowd', .07), (s('w4'), s('w5'), 'crowd', .12), (s('w9'), s('w10'), 'crowd', .05), (s('r8'), s('k0'), 'crowd', .06), (s('z3'), T, 'crowd', .08)]
# long ambience cut into stretches so each mix part stays small
PARTS = [0]; keys = [s(k) - .4 for k in G if G[k].get('pre', 0) >= .3]
for t in keys:
    if t - PARTS[-1] >= 50 and T - t > 25: PARTS.append(round(t, 2))
amb = []
for a, b, k, g in AMB:
    cut = [a] + [p for p in PARTS if a < p < b] + [b]; amb += [(round(u, 2), round(v, 2), k, g) for u, v in zip(cut, cut[1:]) if v - u > 2.6]
FX = sorted((round(t, 2), k, g) for t, k, g in I['cues'] if 0 <= t < T - 1)
open(D + '/score.py', 'w').write(f'CH={CH}\nPIANO={PI}\nPLUCK={PL}\nFX={FX}\nAMB={amb}\nPARTS={PARTS}\n'); print(len(CH), 'chords', len(PL), 'plucks', len(FX), 'fx', len(PARTS), 'parts')
