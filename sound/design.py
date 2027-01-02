"""Generic score builder: timeline.json + voice.wav -> full sound design mix (mix.wav).

Layers: dreamy chord bed (changes per segment), wind air, stardust, transition whooshes,
per-segment bell accents (rising pentatonic), hook bloom, signature sting on the end card,
voice-driven ducking, then master.
"""
import json, os, sys
import numpy as np, soundfile as sf
from scipy import signal
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from synth import (SR, note, pad_voice, fm_bell, sparkle_cloud, air_swell, sub_bloom, lowpass_sweep,
                   env_adsr, reverb, place, stereo, rng)
from signature import signature, HIT
import instruments as I

CHORDS = [  # D major, soft & suspended voicings
    ["D3", "A3", "E4", "F#4", "C#5"],   # Dmaj9
    ["B2", "F#3", "D4", "E4", "A4"],    # Bm11
    ["G2", "D3", "B3", "F#4", "A4"],    # Gmaj9
    ["A2", "E3", "D4", "F#4", "B4"],    # A6sus
]
BELLS = ["D5", "E5", "F#5", "A5", "B5", "D6", "E6", "F#6", "A5", "B5", "D6", "E6"]


def chord_bed(timeline, total):
    bed = np.zeros((int(total * SR), 2))
    bounds = [0.0] + [s["start"] for s in timeline["segments"][1:]] + [total]
    for i in range(len(bounds) - 1):
        a, b = bounds[i], bounds[i + 1]
        dur = (b - a) + 1.2                      # overlap for crossfade
        ch = CHORDS[i % len(CHORDS)]
        x = sum(pad_voice(note(n), dur, bright=0.3) * g for n, g in zip(ch, [0.9, 0.7, 0.5, 0.4, 0.3]))
        x = lowpass_sweep(x, 900, 1800)
        e = env_adsr(len(x), 0.9, 0.3, 0.85, 1.2, curve=2)
        bed = place(bed, x * e[:, None], max(0, a - 0.3))
    return bed


def whoosh(dur=0.75):
    n = int(dur * SR)
    noise = rng.standard_normal((n, 2))
    x = lowpass_sweep(noise, 400, 9000)
    b, a = signal.butter(2, 300 / (SR / 2), "high"); x = signal.lfilter(b, a, x, axis=0)
    e = (np.linspace(0, 1, n) ** 2.2) * (1 - np.linspace(0, 1, n) ** 12)
    pan = np.linspace(-0.6, 0.6, n)
    return np.stack([x[:, 0] * e * (1 - pan) / 2, x[:, 1] * e * (1 + pan) / 2], axis=1) * 0.5


def riser(dur=0.7):
    """Tonal + noise swell that resolves on the cut."""
    n = int(dur * SR); t = np.arange(n) / SR
    f = 300 * (2400 / 300) ** (t / dur)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.25 + np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR) * 0.12
    x = stereo(tone) + lowpass_sweep(rng.standard_normal((n, 2)), 600, 12000) * 0.4
    return x * (np.linspace(0, 1, n) ** 2.6)[:, None] * 0.45


def impact():
    """Soft cinematic hit: sub thump + airy click, tuned to stay gentle."""
    n = int(1.2 * SR); t = np.arange(n) / SR
    f = 55 + 70 * np.exp(-t * 18)
    thump = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5.5)
    click = rng.standard_normal(n) * np.exp(-t * 60) * 0.35
    b, a = signal.butter(2, 3000 / (SR / 2), "low"); click = signal.lfilter(b, a, click)
    return stereo(thump * 0.55 + click)


def voice_envelope(voice, total):
    v = np.abs(voice if voice.ndim == 1 else voice.mean(axis=1))
    v = np.pad(v, (0, max(0, int(total * SR) - len(v))))[: int(total * SR)]
    b, a = signal.butter(1, 4 / (SR / 2), "low")
    env = signal.filtfilt(b, a, v)
    env = np.clip(env / (np.percentile(env, 95) + 1e-9), 0, 1)
    return env


def legacy_layers(tl, total, n, music, fx):
    """The original 001–016 sound world (style 'rising')."""

    # bed + air + stardust
    music += chord_bed(tl, total)[:n] * 0.16
    music += sparkle_cloud(total, start=0.5, density=3.5, seed=11)[:n] * 0.5
    wind = rng.standard_normal((n, 2))
    b, a = signal.butter(2, [180 / (SR / 2), 900 / (SR / 2)], "band")
    music += signal.lfilter(b, a, wind, axis=0) * 0.012

    segs = tl["segments"]
    # hook: low bloom + first bell right on frame 1
    fx = place(fx, sub_bloom(note("D2"), 3.0, amp=0.32), 0.0)
    fx = place(fx, fm_bell(note("A5"), 3.0, index=1.8, decay=2.4) * 0.30, 0.05)
    fx = place(fx, sparkle_cloud(1.6, density=24, seed=2) * 0.7, 0.0)

    k = 0
    for i, s in enumerate(segs[1:], start=1):
        cut = s["start"] - 0.12                       # visual transition lands here
        fx = place(fx, riser(0.6) * 0.8, max(0, cut - 0.6))
        fx = place(fx, whoosh(0.55), max(0, cut - 0.32))
        fx = place(fx, impact() * 0.55, cut)
        if s.get("day") or s.get("title"):                                  # rising bell per day
            fx = place(fx, fm_bell(note(BELLS[k]), 3.0, index=2.0, decay=2.4, pan=(-0.3 if k % 2 else 0.3)) * 0.30, s["start"] - 0.02)
            fx = place(fx, sparkle_cloud(1.2, density=20, fmin=3000, fmax=7000, seed=20 + k) * 0.55, s["start"])
            k += 1

    return music, fx


# ---------- style profiles (2026-12-01): each style has its own key, instruments, ambience, cut sound ----------
def _ch(*names): return [note(x) for x in names]
PROFILES = {
    "moonlight": dict(chords=[_ch("A2", "E3", "C4", "G4", "B4"), _ch("F2", "C3", "A3", "E4", "G4"), _ch("C3", "G3", "B3", "E4", "G4"), _ch("G2", "D3", "B3", "E4", "A4")],
                      pad=(0.25, 500, 1100, 0.13), arp=("musicbox", 0.46, 2, 0.08), amb="waves", cut="moon", hook="moon", accent=("musicbox", 2, 0.22)),
    "cosmic": dict(chords=[_ch("E2", "B2", "G#3", "D#4", "F#4"), _ch("C#3", "G#3", "B3", "E4", "F#4"), _ch("A2", "E3", "G#3", "C#4", "D#4"), _ch("B2", "F#3", "E4", "G#4", "C#5")],
                   pad=(0.35, 900, 2200, 0.12), arp=("pluck", 0.19, 1, 0.06), amb="crickets", cut="cosmic", hook="cosmic", accent=("celesta", 2, 0.22), sparkle=2.0),
    "ember": dict(chords=[_ch("C2", "G2", "D#3", "A#3", "D4"), _ch("G#1", "D#2", "C3", "G3"), _ch("D#2", "A#2", "G3", "D4"), _ch("A#1", "F2", "D3", "G3")],
                  pad=(0.2, 350, 800, 0.17), arp=None, pulse=(1.0, 0.55), amb="crackle", cut="ember", hook="ember", accent=("lowpiano", 1, 0.3)),
    "healing": dict(chords=[_ch("F2", "C3", "A3", "E4"), _ch("D2", "A2", "F3", "C4", "E4"), _ch("A#1", "F2", "D3", "A3", "C4"), _ch("C2", "G2", "D3", "G3")],
                    pad=(0.3, 700, 1500, 0.13), arp=("kalimba", 0.62, 2, 0.09), amb="rain", cut="healing", hook="healing", accent=("kalimba", 2, 0.2)),
    "dawn": dict(chords=[_ch("G2", "D3", "A3", "B3"), _ch("E2", "B2", "D3", "G3"), _ch("C3", "G3", "B3", "D4"), _ch("D2", "A2", "D3", "G3")],
                 pad=(0.4, 1000, 2600, 0.09), arp=("pluck", 0.25, 1, 0.12), amb="birds", cut="dawn", hook="dawn", accent=("pluck", 1, 0.25)),
    "frost": dict(chords=[_ch("B1", "F#2", "D3", "A3", "C#4"), _ch("G1", "D2", "B2", "F#3"), _ch("D2", "A2", "C#3", "F#3"), _ch("A1", "E2", "C#3", "F#3")],
                  pad=(0.3, 900, 2400, 0.12), arp=("glock", 0.5, 2, 0.07), amb="winter", cut="frost", hook="frost", accent=("glock", 2, 0.22), sparkle=2.5),
}
ARP_PATTERN = [0, 2, 4, 1, 3, 2, 4, 3]


def _strum(inst, freqs, gap=0.035, amp=1.0):
    L = max(len(inst(f)) for f in freqs) + int(gap * len(freqs) * SR)
    out = np.zeros((L, 2))
    for k, f in enumerate(freqs):
        x = inst(f, pan=-.5 + k / max(1, len(freqs) - 1)) * amp
        i = int(k * gap * SR); out[i:i + len(x)] += x
    return out


def cut_sound(kind, fx, cut):
    if kind == "moon":
        fx = place(fx, I.swell(.8) * .9, max(0, cut - .75)); fx = place(fx, I.rustle(.7) * .35, max(0, cut - .25))
    elif kind == "cosmic":
        fx = place(fx, I.gliss(note("E5"), up=True) * .3, max(0, cut - .3))
    elif kind == "ember":
        fx = place(fx, I.swell(.6) * .5, max(0, cut - .55)); fx = place(fx, I.boom() * .5, cut)
    elif kind == "healing":
        fx = place(fx, I.chimes(5, note("F5"), seed=int(cut * 10)) * .32, max(0, cut - .1))
    elif kind == "dawn":
        fx = place(fx, I.shimmer_up(.8) * .9, max(0, cut - .7))
    elif kind == "frost":
        fx = place(fx, I.jingle(1.0, seed=int(cut * 10)) * 1.0, max(0, cut - .35))
    return fx


def hook_sound(kind, fx):
    if kind == "moon":
        fx = place(fx, sub_bloom(note("A1"), 3.0, amp=.3), 0); fx = place(fx, _strum(I.musicbox, _ch("A5", "C6", "E6"), .12) * .35, .05)
    elif kind == "cosmic":
        fx = place(fx, sub_bloom(note("E2"), 3.0, amp=.3), 0); fx = place(fx, I.gliss(note("E4"), steps=12, dt=.04) * .4, 0)
    elif kind == "ember":
        fx = place(fx, I.heartbeat(.9), 0); fx = place(fx, I.heartbeat(.9), .9); fx = place(fx, I.boom() * .6, .05)
    elif kind == "healing":
        fx = place(fx, I.bowl(note("F4")) * .55, 0)
    elif kind == "dawn":
        fx = place(fx, _strum(I.pluck, _ch("G3", "D4", "G4", "B4", "D5"), .04) * .45, .05); fx = place(fx, I.shimmer_up(1.2) * .8, 0)
    elif kind == "frost":
        fx = place(fx, sub_bloom(note("B1"), 3.0, amp=.3), 0); fx = place(fx, I.jingle(1.4) * 1.1, 0); fx = place(fx, I.glock(note("B5")) * .3, .3)
    return fx


def _script_key(tl, k):
    d = tl.get("_dir")
    try: return json.load(open(f"{d}/script.json")).get(k) if d else None
    except Exception: return None


def styled_layers(tl, total, n, P):
    music = np.zeros((n, 2)); fx = np.zeros((n, 2))
    segs = tl["segments"]
    bounds = [0.0] + [s["start"] for s in segs[1:]] + [total]
    bright, f0, f1, pg = P["pad"]
    bed = np.zeros((n, 2)); arp = np.zeros((n, 2))
    for i in range(len(bounds) - 1):
        a, b = bounds[i], bounds[i + 1]
        ch = P["chords"][i % len(P["chords"])]
        dur = (b - a) + 1.2
        x = sum(pad_voice(f, dur, bright=bright) * g for f, g in zip(ch, [0.9, 0.7, 0.5, 0.4, 0.3]))
        x = lowpass_sweep(x, f0, f1) * env_adsr(int(dur * SR), 0.9, 0.3, 0.85, 1.2, curve=2)[:, None]
        bed = place(bed, x, max(0, a - 0.3))
        if P.get("arp"):
            inst, dt, octv, ag = P["arp"]
            notes = sorted(ch)[1:] if len(ch) > 3 else sorted(ch)
            k, t0 = 0, a
            while t0 < b - 0.1:
                f = notes[ARP_PATTERN[k % len(ARP_PATTERN)] % len(notes)] * (2 ** octv)
                v = (0.75 + 0.25 * np.sin(k * 1.7)) * (1.15 if k % 4 == 0 else 1)
                arp = place(arp, I.INSTR[inst](f, pan=0.5 * np.sin(k * .9)) * v * ag, t0)
                k += 1; t0 += dt
    music += bed[:n] * pg + arp[:n]
    music += I.AMB[P["amb"]](total)[:n]
    if P.get("sparkle"):
        music += sparkle_cloud(total, start=0.5, density=P["sparkle"], seed=11)[:n] * 0.5
    if P.get("pulse"):
        per, g = P["pulse"]; t0 = 0.0
        while t0 < total - 6:
            fx = place(fx, I.heartbeat(g * 0.45), t0); t0 += per
    fx = hook_sound(P["hook"], fx)
    inst, octv, accg = P["accent"]; k = 0
    soft = _script_key(tl, "cut_fx") == "varied"
    for j, s in enumerate(segs[1:]):
        cut = s["start"] - 0.12
        if soft:   # long videos: no repeating transition sound; a quiet, varied touch only on every third cut
            if j % 3 == 0:
                kind = ["healing", "moon", "dawn"][(j // 3) % 3]
                fx = place(fx, cut_sound(kind, np.zeros_like(fx), cut) * .35, 0)
        else:
            fx = cut_sound(P["cut"], fx, cut)
        if s.get("day") or s.get("title"):
            ch = P["chords"][k % len(P["chords"])]
            f = sorted(ch)[-1 - (k % 2)] * (2 ** octv)
            fx = place(fx, I.INSTR[inst](f, pan=(-0.3 if k % 2 else 0.3)) * accg, s["start"] - 0.02)
            k += 1
    return music[:n] * 0.6, fx[:n] * 0.42   # sits ~8 dB under the voice, like 001–016


def build(d):
    tl = json.load(open(f"{d}/timeline.json"))
    voice, vsr = sf.read(f"{d}/voice.wav", dtype="float32")
    assert vsr == SR
    if tl.get("style", "ambient") != "ambient":          # format engines (chat/tarot/goldink/countdown/calendar/pick)
        return build_styled(d, tl, voice, tl["style"])
    total = tl["duration"]
    n = int(total * SR)
    music = np.zeros((n, 2))
    fx = np.zeros((n, 2))
    segs = tl["segments"]
    style = (tl.get("look") or {}).get("style") or "rising"
    if style in PROFILES:
        music, fx = styled_layers(tl, total, n, PROFILES[style])
    else:
        music, fx = legacy_layers(tl, total, n, music, fx)

    # end card signature: bell lands HIT seconds after start (v2 loop videos: no sting, the bed runs to the last frame)
    cta_end = segs[-1]["end"]
    sig_start = cta_end + 0.25
    if tl.get("ending") == "loop":
        sig_start = total + 99
    else:
        sig = signature(total=max(2.5, total - sig_start))
        music_end = sig_start  # fade bed under the sting
        fade = np.ones(n); i0 = int(music_end * SR); fade[i0:] = np.linspace(1, 0.15, n - i0) if n > i0 else 1
        music *= fade[:, None]
        fx = place(fx, sig * 0.55, sig_start)

    # space
    music = reverb(music, wet=0.3, dur=3.0)[:n]
    fx = reverb(fx, wet=0.32, dur=3.4)[:n]

    # ducking: music -9 dB under voice, fx -4 dB
    env = voice_envelope(voice, total)
    duck_m = 1 - 0.65 * env
    duck_f = 1 - 0.35 * env
    v = np.pad(voice, (0, max(0, n - len(voice))))[:n]
    vst = np.stack([v, v], axis=1)
    # voice polish: gentle high-pass + presence + a whisper of room
    b, a = signal.butter(2, 90 / (SR / 2), "high"); vst = signal.lfilter(b, a, vst, axis=0)
    # storyteller tone: warmth (low-mids) + air (breathy highs), then gentle compression
    b, a = signal.butter(2, [140 / (SR / 2), 380 / (SR / 2)], "band"); warm = signal.lfilter(b, a, vst, axis=0)
    b, a = signal.butter(2, 6500 / (SR / 2), "high"); air = signal.lfilter(b, a, vst, axis=0)
    vst = vst + 0.35 * warm + 0.45 * air
    lvl = np.sqrt(signal.filtfilt(*signal.butter(1, 8 / (SR / 2)), vst.mean(axis=1) ** 2) + 1e-9)
    thr = np.percentile(lvl, 70); gain = np.where(lvl > thr, (thr / lvl) ** 0.5, 1.0)
    vst = vst * gain[:, None]
    vst = vst / (np.abs(vst).max() + 1e-9) * 0.9
    vst = reverb(vst, wet=0.12, dur=1.6)[:n]

    mix = vst * 1.0 + music * duck_m[:, None] + fx * duck_f[:, None]
    mix = np.tanh(mix * 1.1) / np.tanh(1.1)
    mix *= 0.89 / (np.abs(mix).max() + 1e-9)
    sf.write(f"{d}/mix.wav", mix.astype(np.float32), SR)
    sf.write(f"{d}/music_only.wav", ((music * duck_m[:, None] + fx * duck_f[:, None]) * 0.89 / (np.abs(mix).max() + 1e-9)).astype(np.float32), SR)
    return {"total": total, "sig_start": sig_start, "sig_hit": sig_start + HIT}



# ---------------- alternative sound styles ----------------
def kick(amp=1.0):
    n = int(.4 * SR); t = np.arange(n) / SR
    f = 45 + 80 * np.exp(-t * 30)
    return stereo(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * amp)

def clap(amp=1.0):
    n = int(.25 * SR); t = np.arange(n) / SR
    env = np.zeros(n)
    for o in (0, .012, .024): env += np.exp(-np.clip(t - o, 0, None) * 40) * (t >= o)
    x = rng.standard_normal(n) * env
    b, a = signal.butter(2, [900 / (SR / 2), 3200 / (SR / 2)], "band")
    return stereo(signal.lfilter(b, a, x) * amp * .8)

def hat(amp=1.0, pan=.2):
    n = int(.06 * SR); t = np.arange(n) / SR
    b, a = signal.butter(2, 7000 / (SR / 2), "high")
    return stereo(signal.lfilter(b, a, rng.standard_normal(n)) * np.exp(-t * 90) * amp * .35, pan)

def pluck(freq, dur=.7, amp=.3, pan=0):
    n = int(dur * SR); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * freq * h * t) / h ** 1.4 for h in range(1, 6)) * np.exp(-t * 6)
    return stereo(x * amp * (1 - np.exp(-t * 600)), pan)

def pop(amp=1.0):
    n = int(.12 * SR); t = np.arange(n) / SR
    f = 900 * np.exp(-t * 18) + 500
    return stereo(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 35) * amp)

def tick(amp=1.0):
    n = int(.03 * SR); t = np.arange(n) / SR
    b, a = signal.butter(2, 2500 / (SR / 2), "high")
    return stereo(signal.lfilter(b, a, rng.standard_normal(n)) * np.exp(-t * 200) * amp * .25, rng.uniform(-.3, .3))

def ping(freq=1320, amp=1.0):
    return fm_bell(freq, .8, ratio=2.0, index=.8, decay=.5) * amp

def card_flip(amp=1.0):
    n = int(.22 * SR); t = np.arange(n) / SR
    b, a = signal.butter(2, [1500 / (SR / 2), 7000 / (SR / 2)], "band")
    sw = signal.lfilter(b, a, rng.standard_normal(n)) * np.sin(np.pi * np.clip(t / .16, 0, 1)) * .5
    th = np.sin(2 * np.pi * 70 * t) * np.exp(-t * 30) * (t > .14)
    return stereo((sw + th) * amp)

def drone(total):
    n = int(total * SR); t = np.arange(n) / SR
    x = np.zeros(n)
    for f, g in ((note("D2"), .5), (note("A2"), .35), (note("D3"), .2), (note("F3"), .08)):
        x += np.sin(2 * np.pi * f * t + np.sin(2 * np.pi * .07 * t) * 2) * g
    x *= .6 + .4 * np.sin(2 * np.pi * .05 * t)
    wind = rng.standard_normal((n, 2))
    b, a = signal.butter(2, [120 / (SR / 2), 600 / (SR / 2)], "band")
    return stereo(x) * .5 + signal.lfilter(b, a, wind, axis=0) * .02

def beat_bed(total, bpm=92):
    n = int(total * SR); out = np.zeros((n, 2)); bt = 60 / bpm
    chords = [["D4", "F#4", "A4", "C#5"], ["B3", "D4", "F#4", "A4"], ["G3", "B3", "D4", "F#4"], ["A3", "C#4", "E4", "G4"]]
    k = 0; t0 = .0
    while t0 < total - .5:
        bar = k // 4
        if k % 4 in (0,): out = place(out, kick(.9), t0)
        if k % 8 == 5: out = place(out, kick(.6), t0 + bt * .5)
        if k % 4 in (1, 3): out = place(out, clap(.55), t0)
        out = place(out, hat(.5, .3), t0); out = place(out, hat(.3, -.3), t0 + bt / 2)
        if k % 4 == 0:
            for j, nm in enumerate(chords[bar % 4]): out = place(out, pluck(note(nm), 1.4, .07, (j - 1.5) * .3), t0 + j * .012)
        k += 1; t0 += bt
    return out



def crash(amp=1.0):
    n = int(1.6 * SR); t = np.arange(n) / SR
    b, a = signal.butter(2, 4000 / (SR / 2), "high")
    return stereo(signal.lfilter(b, a, rng.standard_normal(n)) * np.exp(-t * 2.8) * amp * .35)

def drum_roll(dur=.8, amp=1.0):
    out = np.zeros((int(dur * SR) + int(.3 * SR), 2)); k = 0; t0 = 0.0
    while t0 < dur:
        g = (t0 / dur) ** 1.5
        out = place(out, clap(.12 + .5 * g), t0); k += 1; t0 += max(.035, .11 - .08 * t0 / dur)
    return out * amp

def pen_scratch(dur=1.4, amp=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    b, a = signal.butter(2, [2500 / (SR / 2), 8000 / (SR / 2)], "band")
    x = signal.lfilter(b, a, rng.standard_normal(n)) * (.5 + .5 * np.abs(np.sin(2 * np.pi * 5.5 * t))) * np.sin(np.pi * t / dur)
    return stereo(x * amp * .12, rng.uniform(-.4, .4))

def ink_drop(amp=1.0):
    n = int(.6 * SR); t = np.arange(n) / SR
    f = 600 * np.exp(-t * 9) + 180
    return stereo(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) * amp * .4)

def music_box(total, seed=5):
    r = np.random.default_rng(seed); n = int(total * SR); out = np.zeros((n, 2))
    scale = ["D5", "E5", "F#5", "A5", "B5", "D6", "E6", "F#6"]; t0 = .4
    while t0 < total - 1:
        out = place(out, fm_bell(note(scale[r.integers(0, len(scale))]), 2.2, ratio=3.0, index=.6, decay=1.6, pan=r.uniform(-.6, .6)) * .12, t0)
        t0 += r.choice([.43, .43, .86])
    return out


def build_styled(d, tl, voice, style):
    tl["_dir"] = d
    total = tl["duration"]; n = int(total * SR); segs = tl["segments"]
    music = np.zeros((n, 2)); fx = np.zeros((n, 2))
    if style in PROFILES:   # look-style worlds (kalimba/rain, music box/waves…) also drive the format engines
        music, fx = styled_layers(tl, total, n, PROFILES[style])
        if tl.get("format") == "editorial":   # rubber stamp lands 0.45 s into every date
            for s_ in segs[1:]:
                if s_.get("day"):
                    fx = place(fx, kick(.7), s_["start"] + .45); fx = place(fx, ink_drop(.5), s_["start"] + .47)
    elif style == "beat":
        music += beat_bed(total)[:n] * .55
        nits = max(1, sum(1 for s in segs if s.get("sign")))
        for k in range(nits): fx = place(fx, ping(1320 if k % 2 else 1568, .18), .35 + k * .16)
        for s in segs[1:]:
            fx = place(fx, whoosh(.35) * .6, max(0, s["start"] - .32))
            if s.get("msg"):
                for j in range(6): fx = place(fx, tick(.9), s["start"] + .02 + j * .06)
                fx = place(fx, pop(.5), s["start"] + .45)
            if s.get("msgs"):   # multi-message chat: same timing as format_chat.html chatMulti()
                D = s["end"] - s["start"]; m = len(s["msgs"])
                for i, msg in enumerate(s["msgs"]):
                    t0 = s["start"] + .2 + i * (D - 1.4) / m
                    if msg.startswith("> "): fx = place(fx, pop(.45) * .8, t0); fx = place(fx, whoosh(.2) * .3, t0)
                    else:
                        for j in range(6): fx = place(fx, tick(.9), t0 + .02 + j * .07)
                        fx = place(fx, pop(.5), t0 + .5)
    elif style == "pulse":   # countdown: ticking clock, drum roll into a big hit on every reveal
        bt = .5; t0 = .0
        while t0 < total - .5:
            music = place(music, tick(.5), t0); music = place(music, kick(.18), t0) if int(t0 / bt) % 2 == 0 else music; t0 += bt
        music += chord_bed(tl, total)[:n] * .08
        fx = place(fx, riser(1.2) * .9, 0); fx = place(fx, impact() * .7, 1.2)
        for s_ in segs[1:]:
            if s_.get("title"):
                fx = place(fx, drum_roll(.75, .9), max(0, s_["start"] - .8))
                for f_, at in ((kick(1.0), 0), (clap(.7), 0), (crash(1.0), 0), (sub_bloom(note("D1"), 1.2, amp=.5), 0)): fx = place(fx, f_, s_["start"] - .02 + at)
            else:
                fx = place(fx, whoosh(.5) * .7, max(0, s_["start"] - .4))
    elif style == "ink":       # gold ink: music box, pen scratching while lines draw, ink drops
        music += music_box(total)[:n] * .9 + chord_bed(tl, total)[:n] * .07
        fx = place(fx, pen_scratch(2.0, .9), .2)
        for s_ in segs[1:]:
            fx = place(fx, whoosh(.45) * .5, max(0, s_["start"] - .35))
            if (tl.get("format") == "calendar" and s_.get("sign")) or (tl.get("format") == "stamps" and s_.get("date")):   # wax-seal / postmark lands 0.45 s in
                fx = place(fx, pen_scratch(.5, .8), s_["start"] + .3)
                fx = place(fx, kick(.75) + clap(.25)[:int(.4 * SR)] if False else kick(.75), s_["start"] + .45)
                fx = place(fx, ink_drop(.6), s_["start"] + .47)
                fx = place(fx, sparkle_cloud(.8, density=18, fmin=2500, fmax=6000, seed=50 + int(s_["start"] * 10)) * .5, s_["start"] + .5)
            else:
                fx = place(fx, ink_drop(.8), s_["start"])
                fx = place(fx, pen_scratch(1.6, 1.0), s_["start"] + .15)
    elif style == "pick":    # pick-a-card: drone + heartbeat ticks on the countdown, flip + hit on reveals
        music += drone(total)[:n] * .45 + chord_bed(tl, total)[:n] * .06
        fx = place(fx, impact() * .55, 0.02)
        for s in segs[1:]:
            if s["id"] == "wait":
                for j in range(3): fx = place(fx, kick(.9), s["start"] + j * (s["end"] - s["start"]) / 3); fx = place(fx, tick(.9), s["start"] + j * (s["end"] - s["start"]) / 3)
            elif s.get("title"):
                fx = place(fx, whoosh(.5) * .6, max(0, s["start"] - .35)); fx = place(fx, card_flip(.9), s["start"] + .05)
                fx = place(fx, sub_bloom(note("D1"), 1.0, amp=.4), s["start"] + .3)
                fx = place(fx, sparkle_cloud(.9, density=16, fmin=2500, fmax=6000, seed=int(s["start"] * 10)) * .5, s["start"] + .3)
            else: fx = place(fx, whoosh(.5) * .6, max(0, s["start"] - .35))
    else:  # mystic
        music += drone(total)[:n] * .5
        music += sparkle_cloud(total, start=.5, density=1.5, fmin=1500, fmax=3500, seed=31)[:n] * .4
        fx = place(fx, fm_bell(note("D3"), 4, ratio=1.4, index=1.2, decay=3) * .35, .05)
        for i, s in enumerate(segs[1:]):
            if tl.get("format") == "howto":   # watercolour how-to: brush swish per step, ticks per row, bloom on the result
                fx = place(fx, whoosh(.5) * .5, max(0, s["start"] - .3))
                for j, _ in enumerate(s.get("rows") or []):
                    fx = place(fx, tick(.8), s["start"] + .35 + j * .9); fx = place(fx, pop(.35), s["start"] + .85 + j * .9)
                if s.get("result"):
                    D = s["end"] - s["start"]
                    fx = place(fx, sub_bloom(note("D1"), 1.4, amp=.45), s["start"] + D * .42)
                    fx = place(fx, sparkle_cloud(1.0, density=18, fmin=2500, fmax=6000, seed=77) * .5, s["start"] + D * .42)
                continue
            fx = place(fx, card_flip(.8), max(0, s["start"] - .25))
            if s.get("title"):
                fx = place(fx, fm_bell(note(["D4", "F4", "A4", "C5"][i % 4]), 3, ratio=1.4, index=1.0, decay=2.4) * .2, s["start"] + .55)
    sig_start = segs[-1]["end"] + .25
    if tl.get("ending") == "loop":   # v2 loop: no sting, no end card; bed keeps running so the loop is seamless
        sig_start = total + 99
    else:
        sig = signature(total=max(2.5, total - sig_start))
        fade = np.ones(n); i0 = int(sig_start * SR)
        if n > i0: fade[i0:] = np.linspace(1, .15, n - i0)
        music *= fade[:, None]; fx = place(fx, sig * .55, sig_start)
    music = reverb(music, wet=.18 if style == "beat" else .4, dur=2.2 if style == "beat" else 4)[:n]
    fx = reverb(fx, wet=.2, dur=2.5)[:n]
    env = voice_envelope(voice, total)
    v = np.pad(voice, (0, max(0, n - len(voice))))[:n]; vst = np.stack([v, v], axis=1)
    b, a = signal.butter(2, 90 / (SR / 2), "high"); vst = signal.lfilter(b, a, vst, axis=0)
    vst = vst / (np.abs(vst).max() + 1e-9) * .9
    vst = reverb(vst, wet=.06 if style == "beat" else .16, dur=1.4)[:n]
    mix = vst + music * (1 - .55 * env)[:, None] + fx * (1 - .25 * env)[:, None]
    mix = np.tanh(mix * 1.1) / np.tanh(1.1); mix *= .89 / (np.abs(mix).max() + 1e-9)
    sf.write(f"{d}/mix.wav", mix.astype(np.float32), SR)
    return {"total": total, "sig_start": sig_start, "sig_hit": sig_start + HIT}

if __name__ == "__main__":
    info = build(sys.argv[1])
    json.dump(info, open(f"{sys.argv[1]}/sound_info.json", "w"))
    print(info)
