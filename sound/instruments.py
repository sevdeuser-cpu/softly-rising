"""Extra instruments, ambiences and transition sounds for the style system (2026-12-01).

Each style in design.py picks its own bed instrument, ambience, cut sound and accent from here,
so no two styles share the same sound world. Everything is synthesized (no samples).
All functions return stereo float arrays (n, 2) at SR.
"""
import numpy as np
from scipy import signal
from synth import SR, t_axis, stereo, fm_bell, sparkle_cloud, air_swell, lowpass_sweep, env_adsr

R = np.random.default_rng(7)


def _bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [lo / (SR / 2), min(hi, SR * .45) / (SR / 2)], "band")
    return signal.lfilter(b, a, x, axis=0)


def _lp(x, fc, order=2):
    b, a = signal.butter(order, fc / (SR / 2), "low")
    return signal.lfilter(b, a, x, axis=0)


def _partials(f, dur, parts, decay, attack=0.002, pan=0.0):
    t = t_axis(dur)
    x = sum(a * np.sin(2 * np.pi * f * r * t + R.random() * 6) * np.exp(-t * decay * dm) for r, a, dm in parts)
    x = x * np.minimum(1, t / attack)
    return stereo(x, pan)


# ---------- tonal instruments ----------
def pluck(f, dur=2.4, bright=.55, pan=0.0):
    """Nylon-guitar / harp pluck: harmonic series, upper harmonics die first, tiny finger noise."""
    parts = [(k, (bright ** (k - 1)) / k ** .8, 1 + .55 * k) for k in range(1, 11)]
    x = _partials(f, dur, parts, 1.3, attack=.003, pan=pan)
    n = int(.02 * SR); x[:n] += stereo(_bp(R.standard_normal(n), 1500, 6000) * np.linspace(1, 0, n) * .15, pan)
    return x


def musicbox(f, dur=2.6, pan=0.0):
    return _partials(f, dur, [(1, 1, 1), (3.0, .2, 2.2), (5.9, .09, 3.5), (9.1, .04, 5)], 1.25, pan=pan)


def kalimba(f, dur=2.6, pan=0.0):
    x = _partials(f, dur, [(1, 1, 1), (5.4, .28, 3.5), (11.6, .07, 6)], 1.7, attack=.0015, pan=pan)
    n = int(.008 * SR); x[:n] += stereo(R.standard_normal(n) * np.linspace(.2, 0, n), pan)
    return x


def glock(f, dur=2.2, pan=0.0):
    return _partials(f, dur, [(1, 1, 1), (2.76, .38, 1.5), (5.4, .16, 2.4), (8.9, .05, 3.5)], 1.15, attack=.001, pan=pan)


def celesta(f, dur=2.4, pan=0.0):
    return _partials(f, dur, [(1, 1, 1), (2.0, .25, 1.6), (4.0, .12, 2.6)], 1.4, attack=.002, pan=pan)


def bowl(f, dur=9.0, pan=0.0):
    """Singing bowl: inharmonic partials in detuned pairs → slow beating, very long ring."""
    t = t_axis(dur)
    x = np.zeros_like(t)
    for r, a, dm in [(1, 1, 1), (1.0035, .8, 1), (2.71, .5, 1.3), (2.716, .4, 1.3), (5.12, .22, 1.9), (8.3, .08, 2.6)]:
        x += a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * .32 * dm)
    x *= (1 - np.exp(-t * 60))
    return stereo(x * .5, pan)


def lowpiano(f, dur=4.0, pan=0.0):
    parts = [(k * (1 + .0004 * k * k), 1 / k ** 1.4, .7 + .45 * k) for k in range(1, 9)]
    x = _partials(f, dur, parts, 1.0, attack=.004, pan=pan)
    n = int(.03 * SR); x[:n] += stereo(_lp(R.standard_normal(n), 1800) * np.linspace(.3, 0, n), pan)
    return x


INSTR = {"pluck": pluck, "musicbox": musicbox, "kalimba": kalimba, "glock": glock, "celesta": celesta,
         "bowl": bowl, "lowpiano": lowpiano}


# ---------- one-shots ----------
def heartbeat(amp=1.0):
    """lub-dub, felt more than heard."""
    n = int(1.0 * SR); out = np.zeros(n)
    for t0, g in [(0, 1.0), (.28, .7)]:
        tt = np.arange(int(.35 * SR)) / SR
        f = 58 - 18 * tt / .35
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 16) * g
        i = int(t0 * SR); out[i:i + len(x)] += x
    return stereo(_lp(out, 200) * amp)


def boom():
    """Deep soft cinematic boom (no click)."""
    t = t_axis(3.0)
    f = 38 + 30 * np.exp(-t * 6)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.4) * (1 - np.exp(-t * 80))
    x += _lp(R.standard_normal(len(t)), 260) * np.exp(-t * 3) * .5
    return stereo(x * .7)


def rustle(dur=.7):
    """Paper / page turn: grainy band-passed noise."""
    n = int(dur * SR)
    grains = (R.random(n) < .004).astype(float)
    env = np.convolve(grains, np.exp(-np.arange(int(.012 * SR)) / (.003 * SR)), "same")
    shape = np.sin(np.linspace(0, np.pi, n)) ** .7
    x = _bp(R.standard_normal((n, 2)), 1800, 7500) * (env * shape)[:, None] * 1.8
    x += _bp(R.standard_normal((n, 2)), 600, 3000) * (shape * .08)[:, None]
    return x


def chimes(n=6, root=880.0, seed=3):
    """Wind chimes: a small cluster of high bells, staggered."""
    r = np.random.default_rng(seed)
    scale = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4]
    out = np.zeros((int(3.2 * SR), 2))
    for k in range(n):
        f = root * scale[r.integers(len(scale))]
        x = fm_bell(f, 2.4, ratio=2.8, index=1.2, decay=1.6, pan=r.uniform(-.8, .8)) * r.uniform(.4, .8)
        i = int((k * .09 + r.random() * .05) * SR); out[i:i + len(x)] += x[:len(out) - i]
    return out


def jingle(dur=1.1, seed=5):
    """Sleigh-bell shimmer: many tiny metallic hits, thinning out."""
    r = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros((n, 2))
    for k in range(46):
        t0 = (r.random() ** 1.8) * (dur - .15)
        L = int(.12 * SR); tt = np.arange(L) / SR
        f = r.uniform(5200, 8800)
        g = (np.sin(2 * np.pi * f * tt) + .5 * np.sin(2 * np.pi * f * 1.48 * tt)) * np.exp(-tt * 45)
        i = int(t0 * SR); out[i:i + L] += stereo(g * r.uniform(.03, .09), r.uniform(-.7, .7))[:n - i]
    return out


def gliss(root=440.0, up=True, steps=9, dt=.045, seed=2):
    """Harp glissando over a lydian scale."""
    scale = [1, 9 / 8, 5 / 4, 45 / 32, 3 / 2, 5 / 3, 15 / 8, 2, 9 / 4, 5 / 2, 45 / 16, 3]
    seq = scale[:steps] if up else scale[:steps][::-1]
    out = np.zeros((int((steps * dt + 2.4) * SR), 2))
    for k, m in enumerate(seq):
        x = pluck(root * m, 2.2, bright=.45, pan=-.6 + 1.2 * k / steps) * (.55 + .45 * k / steps)
        i = int(k * dt * SR); out[i:i + len(x)] += x
    return out


def shimmer_up(dur=.9):
    return air_swell(dur, 800, 9000, amp=.06) + sparkle_cloud(dur + .3, density=40, fmin=3500, fmax=8000, seed=12)[:int(dur * SR)] * .7


def swell(dur=.8):
    return air_swell(dur, 200, 2500, amp=.08)


# ---------- ambiences (whole-video beds) ----------
def amb_wind(total):
    return _bp(R.standard_normal((int(total * SR), 2)), 180, 900) * .012


def amb_waves(total):
    n = int(total * SR); t = np.arange(n) / SR
    surf = _lp(R.standard_normal((n, 2)), 700)
    env = (.25 + .75 * (.5 + .5 * np.sin(2 * np.pi * t[:, None] / 7.5 + np.array([[0, .8]])))) ** 2
    hiss = _bp(R.standard_normal((n, 2)), 3000, 9000) * (env * .25)
    return (surf * env + hiss) * .028


def amb_rain(total):
    n = int(total * SR)
    x = _bp(R.standard_normal((n, 2)), 900, 7000) * .011
    drops = (R.random((n, 2)) < 0.0009).astype(float) * R.uniform(.2, 1, (n, 2))
    x += _bp(drops, 2500, 9000) * .32
    return x


def amb_crickets(total):
    n = int(total * SR); t = np.arange(n) / SR
    out = np.zeros((n, 2))
    for f, rate, ph, pan in [(4400, 2.1, 0, -.6), (4900, 1.7, 1.3, .6)]:
        gate = (np.sin(2 * np.pi * 28 * t) > .2) * (np.sin(2 * np.pi * rate * t + ph) > .55)
        g = _lp(gate.astype(float), 300)
        out += stereo(np.sin(2 * np.pi * f * t) * g * .006, pan)
    return out


def amb_crackle(total):
    n = int(total * SR)
    pops = (R.random(n) < 0.00012).astype(float) * R.uniform(.3, 1, n)
    x = _bp(np.convolve(pops, np.exp(-np.arange(200) / 25), "same"), 800, 6000) * .5
    rumble = _lp(R.standard_normal(n), 120) * .05
    return stereo(x + rumble) * .5


def amb_birds(total, seed=4):
    r = np.random.default_rng(seed)
    n = int(total * SR); out = np.zeros((n, 2)); t0 = .8
    while t0 < total - 1:
        pan = r.uniform(-.8, .8); f0 = r.uniform(2600, 4200)
        for k in range(r.integers(2, 5)):
            L = int(r.uniform(.06, .14) * SR); tt = np.arange(L) / SR
            f = f0 * (1 + .35 * np.sin(np.pi * tt / tt[-1])) * r.uniform(.95, 1.1)
            g = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / tt[-1]) ** 2
            i = int((t0 + k * .17) * SR)
            if i + L < n: out[i:i + L] += stereo(g * .035, pan)
        t0 += r.uniform(1.6, 4.5)
    return out


def amb_winter(total):
    n = int(total * SR); t = np.arange(n) / SR
    w = _bp(R.standard_normal((n, 2)), 250, 1600)
    env = .5 + .5 * np.sin(2 * np.pi * t[:, None] / 9 + np.array([[0, 1.1]]))
    return w * (.01 + .022 * env)


AMB = {"wind": amb_wind, "waves": amb_waves, "rain": amb_rain, "crickets": amb_crickets, "crackle": amb_crackle,
       "birds": amb_birds, "winter": amb_winter}
