"""Cinematic documentary score (all synthesized): low strings, sparse piano, scene ambience, deep hits. usage: python sound/design_cinema.py <dir>
Reads score.py in <dir>: CH = [(start, [notes])], PIANO = [(t, note, gain)], FX = [(t, kind, gain)], AMB = [(a, b, kind, gain)]
optionally PLUCK = [(t, note, gain)] (light nylon/kalimba notes) and PARTS = [0, t1, t2…] (silent gaps): long films are mixed part by part to fit in small RAM."""
import sys, os, json, runpy, numpy as np, soundfile as sf
from scipy import signal
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from synth import SR, note, sub_bloom, sparkle_cloud, reverb, place, stereo
import instruments as I, voice_fx
D = sys.argv[1]; TL = json.load(open(f'{D}/timeline.json', encoding='utf-8')); T = TL['duration']; N = int(T * SR); S = runpy.run_path(f'{D}/score.py'); R = np.random.default_rng(3)
def lp(x, f): return signal.sosfilt(signal.butter(2, f / (SR / 2), 'low', output='sos'), x, axis=0)
def hp(x, f): return signal.sosfilt(signal.butter(2, f / (SR / 2), 'high', output='sos'), x, axis=0)
def strings(f, dur, bright):
    """small string section: 5 detuned bowed voices with slow vibrato"""
    n = int(dur * SR); t = np.arange(n) / SR; o = np.zeros((n, 2))
    for v in range(5):
        ph = 2 * np.pi * f * 2 ** (R.uniform(-7, 7) / 1200) * t + .0035 * f / 5 * np.sin(2 * np.pi * R.uniform(4.2, 5.4) * t + R.random() * 6) * np.minimum(1, t / 2)
        x = sum(np.sin(k * ph + R.random()) / k ** 1.25 for k in range(1, 12) if k * f < 6000); p = R.uniform(.25, .75); o += x[:, None] * [np.sqrt(1 - p), np.sqrt(p)]
    e = np.minimum(1, t / 1.8) ** 1.5 * np.minimum(1, (dur - t) / 2.2) ** 1.5
    return lp(o, bright) * e[:, None] * .2
def clink(f):      # plate
    t = np.arange(int(.5 * SR)) / SR; x = sum(q * np.sin(2 * np.pi * f * k * t) * np.exp(-t * d) for k, q, d in ((1, .5, 16), (2.71, .4, 24), (5.1, .25, 40), (7.6, .12, 60))); x[:60] += R.standard_normal(60) * .3; return stereo(x, R.uniform(-.3, .3))
rms = lambda x, mask: np.sqrt(np.mean(x[mask] ** 2))
def vo(a, n):   # narrator read piece by piece (low-RAM PCs)
    x, _ = sf.read(f'{D}/voice.wav', dtype='float32', start=a, frames=n, always_2d=False); return np.pad(x, (0, n - len(x)))
def part(A, B, tail):
    """one stretch of film, A..B seconds -> voice (n, 2) and bed (n + tail, 2)"""
    n = int((B - A) * SR); m = np.zeros((n + 8 * SR, 2)); inn = lambda t: A <= t < B; CH = S['CH']
    for (a, ns, g, br), b in zip(CH, [c[0] for c in CH[1:]] + [T]):
        if inn(a):
            for i, nn in enumerate(ns): m = place(m, strings(note(nn), b - a + 2.2, br) * g * (.9 if i == 0 else .55), max(0, a - A - .6))
    for t, nn, g in S['PIANO']:
        if inn(t): m = place(m, I.lowpiano(note(nn), 5.0, pan=R.uniform(-.3, .3)) * g * .16, t - A)
    for t, nn, g in S.get('PLUCK', []):
        if inn(t): m = place(m, (I.pluck(note(nn), 1.3) + .5 * I.kalimba(note(nn), 1.3)) * g * .16, t - A)
    for t, k, g in S['FX']:
        if inn(t):
            x = {'hit': lambda: lp(I.boom(), 900), 'sub': lambda: sub_bloom(44, 4., amp=.5), 'bowl': lambda: I.bowl(note('D4'), 8.) * .35, 'dust': lambda: sparkle_cloud(2.4, density=22, fmin=2600, fmax=7000, seed=int(t)) * .5,
                 'swell': lambda: lp(I.swell(2.2), 3000), 'heart': lambda: I.heartbeat(), 'paper': lambda: I.rustle(.5), 'whoosh': lambda: I.swell(.7), 'ding': lambda: I.celesta(note('A5'), 1.8) * .3, 'pop': lambda: I.kalimba(note('D5'), .8) * .35, 'clink': lambda: clink(1500 + 900 * (t * 7.3 % 1)), 'key': lambda: hp(I.rustle(.05), 1500) * .5, 'blip': lambda: I.kalimba(note('A5'), .5) * .3}[k](); m = place(m, x * g, t - A)
    L = n + int(tail * SR); m = reverb(m[:n + 4 * SR], wet=.34, dur=3.4); m = np.pad(m, ((0, max(0, L - len(m))), (0, 0)))[:L]
    if tail: m[-int(2 * SR):] *= np.linspace(1, 0, int(2 * SR))[:, None]
    for a, b, k, g in S['AMB']:
        if not inn(a): continue
        q = int((b - a) * SR); t = np.arange(q) / SR; w = R.standard_normal((q, 2))
        if k == 'sea': x = lp(w, 700) * (.35 + .65 * np.sin(np.pi * t / 4.2) ** 2)[:, None] * .5
        elif k == 'fire': x = lp(w, 300) * .22; c = (R.random(q) < 14 / SR) * R.uniform(.3, 1, q); x += np.stack([signal.lfilter([1], [1, -.985], c * R.standard_normal(q))] * 2, 1) * .25
        elif k == 'crowd':      # soft room murmur: several syllable-rate voices of band noise
            x = sum(signal.sosfilt(signal.butter(2, [f / (SR / 2), 1.9 * f / (SR / 2)], 'band', output='sos'), w * R.uniform(.5, 1), axis=0) * (np.clip(np.sin(2 * np.pi * r * t + 4 * np.sin(.7 * t + f) + f), 0, 1) ** 1.5)[:, None] for f, r in ((230, 2.1), (380, 2.9), (520, 1.7), (760, 3.6)))
        elif k == 'hum': x = lp(w, 260) * .12 + (.05 * np.sin(2 * np.pi * 100 * t) + .025 * np.sin(2 * np.pi * 200 * t))[:, None]      # kitchen fridge
        elif k == 'road': x = lp(w, 330) * (.8 + .2 * np.sin(1.3 * t))[:, None] * .8 + hp(lp(w, 1800), 700) * (np.clip(np.sin(2 * np.pi * t / 1.9), 0, 1) ** 4)[:, None] * .3      # car interior, passing cars
        elif k == 'rail':      # night train from inside: soft rumble + the double knock of the rail joints
            u = np.arange(int(.22 * SR)) / SR; kn = (np.sin(2 * np.pi * 88 * u) * np.exp(-u * 26) + .22 * R.standard_normal(len(u)) * np.exp(-u * 90))[:, None]; x = lp(w, 170) * .9
            for j in np.arange(.4, b - a - .8, 1.42):
                for d, h in ((0, .5), (.17, .38)): i0 = int((j + d + .012 * R.standard_normal()) * SR); x[i0:i0 + len(kn)] += kn * h
        else: x = hp(lp(w, 600), 120) * (.6 + .4 * np.sin(t * .5))[:, None] * .4
        x *= (np.minimum(1, t / 1.2) * np.minimum(1, (b - a - t) / 1.2))[:, None]; s = int((a - A) * SR); x = x[:L - s]; m[s:s + len(x)] += x * g
    v = vo(int(A * SR), n).astype(float); sg = [dict(s, start=s['start'] - A, end=s['end'] - A, words=[dict(w, t=w['t'] - A) for w in s['words']]) for s in TL['segments'] if inn(s['start'])]
    V = voice_fx.ethereal(v, {'keys': [], 'segments': sg}, B - A); V = (V if V.ndim == 2 else np.stack([V, V], 1))[:n]; V = np.pad(V, ((0, n - len(V)), (0, 0)))
    on = np.abs(v) > .02; V *= .1 / rms(V, on); m *= .1 * 10 ** (-11 / 20) / rms(m[:n], on)      # narrator at one level everywhere, bed 11 dB under
    env = signal.filtfilt(*signal.butter(1, 1.4 / (SR / 2)), np.convolve(on.astype(float), np.ones(2400) / 2400, 'same')); g = 1.55 - .6 * np.clip(env * 1.6, 0, 1)      # breathes up in the pauses
    m *= np.pad(g, (0, L - n), mode='edge')[:, None]; return V, m
X = np.lib.format.open_memmap(f'{D}/_mix.npy', 'w+', np.float32, (N, 2)); PA = S.get('PARTS', [0])
for A, B in zip(PA, PA[1:] + [T]):
    V, m = part(A, B, 5. if B < T else 0); i = int(A * SR); V = V[:N - i]; m = m[:N - i]; X[i:i + len(V)] += V; X[i:i + len(m)] += m; print(f'part {A:.0f}-{B:.0f}s', flush=True); del V, m
k = int(1.2 * SR); X[-k:] *= (np.linspace(1, 0, k)[:, None] ** 1.3).astype(np.float32); pk = max(float(np.abs(X[i:i + SR * 30]).max()) for i in range(0, N, SR * 30)); bad = False
with sf.SoundFile(f'{D}/mix_raw.wav', 'w', SR, 2, 'PCM_16') as F:
    for i in range(0, N, SR * 30): y = np.tanh(X[i:i + SR * 30] / pk * 1.15) * .8; bad |= bool(np.isnan(y).any()); F.write(y)
del X; os.remove(f'{D}/_mix.npy'); print('mix', T, 'nan' if bad else 'ok')
