"""timeline.json + info.json (cues from the engine) -> score.py. usage: make_score.py <info.json>"""
import json, os, sys, random
D = os.path.dirname(os.path.abspath(__file__)); TL = json.load(open(D + '/timeline.json')); I = json.load(open(sys.argv[1])); T = TL['duration']; G = {s['id']: s for s in TL['segments']}; s = lambda k: G[k]['start']; e = lambda k: G[k]['end']; R = random.Random(5)
Dm = [('D2 A2 F3', 'D3 A3 D4 F4'), ('Bb1 F2 D3', 'Bb2 F3 Bb3 D4'), ('G2 D3 Bb3', 'G3 D4 G4 Bb4'), ('A1 E2 C#3', 'A2 E3 A3 C#4')]
Low = [('D2 A2', 'D3 A3 D4 F4'), ('Eb2 Bb2', 'Eb3 Bb3 Eb4 G4'), ('D2 A2', 'D3 A3 D4 F4'), ('C2 G2', 'C3 G3 C4 Eb4')]
Warm = [('Bb1 F2 D3', 'Bb2 F3 Bb3 D4'), ('F2 C3 A3', 'F3 C4 F4 A4'), ('G2 D3 Bb3', 'G3 D4 G4 Bb4'), ('Eb2 Bb2 G3', 'Eb3 Bb3 Eb4 G4')]
Maj = [('F2 C3 A3', 'F3 C4 F4 A4'), ('D2 A2 F3', 'D3 A3 D4 F4'), ('Bb1 F2 D3', 'Bb2 F3 Bb3 D4'), ('C2 G2 E3', 'C3 G3 C4 E4')]
# start, chords, chord length, pluck (0 none, 1 light, 2 quick), piano every n chords, brightness
SEC = [(0, Dm, 5, 2, 0, 1100), (s('h2') - .4, Warm, 6, 1, 1, 1050), (s('h5') - .3, Dm, 5, 2, 0, 1150), (s('p1') - .6, Maj, 5, 2, 0, 1200), (s('p6') - .4, Warm, 7, 0, 1, 950),
       (s('v1') - 1, Dm, 6, 0, 1, 900), (s('v4') - .4, Dm, 5, 1, 0, 1000), (s('v10') - .3, Low, 8, 0, 1, 750), (s('v12') - .3, Maj, 6.5, 1, 1, 1100), (s('v15') - .3, Warm, 7, 0, 1, 1000),
       (s('g1') - 1, Maj, 4.6, 2, 0, 1300), (s('g5') - .4, Dm, 6, 1, 1, 950), (s('g7') - .4, Low, 7, 0, 1, 800), (s('g9') - .3, Maj, 5, 2, 0, 1200), (s('g14') - .8, Warm, 7.5, 0, 1, 950), (s('u1') - .5, Maj, 6, 1, 1, 1100), (s('m1') - .8, Warm, 6, 1, 0, 1000),
       (s('a1') - .8, Dm, 4.6, 2, 0, 1200), (s('a2') - .4, Low, 7, 0, 1, 800), (s('a5') - .4, Dm, 6.5, 0, 1, 900), (s('a7') - .4, Maj, 6, 1, 1, 1150), (s('a11') - .3, Warm, 6.5, 0, 1, 950), (s('a12') - .5, Maj, 7, 1, 1, 1050),
       (s('l1') - 1, Low, 7, 0, 1, 750), (s('l4') - .3, Maj, 5, 2, 0, 1250), (s('l7') - .4, Dm, 6.5, 0, 1, 900), (s('l9') - .3, Warm, 6.5, 1, 1, 1000), (s('l13') - .5, Maj, 7.5, 0, 1, 1000), (s('l15') - .5, Warm, 7, 1, 1, 1050),
       (s('q1') - 1, Low, 7.5, 0, 0, 650), (s('q6') - .3, Dm, 6.5, 1, 1, 950), (s('q9') - .4, Low, 7.5, 0, 1, 780), (s('q12') - .4, Warm, 6.5, 0, 1, 1000), (s('q14') - .4, Maj, 6, 1, 1, 1200), (s('q18') - .6, Warm, 7.5, 0, 1, 1000),
       (s('e1') - 1, Maj, 5, 2, 0, 1250), (s('f1') - .5, Warm, 6.5, 1, 1, 1000), (s('f4') - .5, Maj, 7, 0, 1, 1050)]
CH, PI, PL = [], [], []
for (a, prog, L, pk, pn, br), b in zip(SEC, [x[0] for x in SEC[1:]] + [T]):
    n = max(1, round((b - a) / L)); L = (b - a) / n
    for i in range(n):
        c, p = prog[i % 4]; t = a + i * L; CH.append((round(t, 2), c.split(), .9 if br > 700 else .55, br)); p = p.split()
        if pn and i % pn == 0: PI += [(round(t + .1, 2), p[2], .8), (round(t + L * .52, 2), p[3 if i % 2 else 1], .55)]
        if pk:
            st = L / (16 if pk == 2 else 8); pat = [0, 1, 2, None, 3, 2, None, 1] if pk == 2 else [0, None, 2, 3, None, 2, 1, None]
            PL += [(round(t + k * st, 3), p[pat[k % 8]], (.8 if k % 4 == 0 else .5) * (1 if pk == 2 else .8)) for k in range(16 if pk == 2 else 8) if pat[k % 8] is not None and R.random() > .08]
a5 = max(e('a1') + .3, s('a2') - .6)      # the train stands still from the emergency brake until Aries is on the step
AMB = [(0, s('h2') - .4, 'rail', .16), (s('h2') - .4, s('h3') - .3, 'crowd', .1), (s('h3') - .3, s('v1') - .3, 'rail', .3), (s('v1') - .3, s('g1') - .6, 'rail', .1), (s('g1') - .6, a5, 'rail', .3), (s('l1') - .4, s('l15') - .4, 'rail', .26), (s('l16'), s('q18') - .4, 'rail', .26), (s('e1') - .4, T, 'rail', .28),
       (0, T, 'wind', .13), (s('g1') - .4, s('g4') + 2, 'crowd', .07), (s('l6') - .3, s('l7'), 'crowd', .1), (s('l13') - .3, s('l15'), 'hum', .2), (s('q12') - .3, s('q14') - .3, 'crowd', .06), (s('q15') - .3, s('q16') - .3, 'crowd', .08)]
# long ambience cut into stretches so each mix part stays small
PARTS = [0]; keys = [s(k) - .4 for k in G if G[k].get('pre', 0) >= .3]
for t in keys:
    if t - PARTS[-1] >= 50 and T - t > 25: PARTS.append(round(t, 2))
amb = []
for a, b, k, g in AMB:
    cut = [a] + [p for p in PARTS if a < p < b] + [b]; amb += [(round(u, 2), round(v, 2), k, g) for u, v in zip(cut, cut[1:]) if v - u > 2.6]
FX = sorted((round(t, 2), k, g) for t, k, g in I['cues'] if 0 <= t < T - 1)
open(D + '/score.py', 'w').write(f'CH={CH}\nPIANO={PI}\nPLUCK={PL}\nFX={FX}\nAMB={amb}\nPARTS={PARTS}\n'); print(len(CH), 'chords', len(PL), 'plucks', len(FX), 'fx', len(PARTS), 'parts')
