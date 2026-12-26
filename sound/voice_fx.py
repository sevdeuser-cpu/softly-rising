"""Ethereal narrator voice for long-form videos: whispery, wide, echoing, with emphasis on key words.

chain: clean-up -> warmth + air -> breath layer (voice-shaped noise) -> slow chorus (width, shimmer)
       -> emphasis on key words (+gain, echo throws) -> gentle compression -> long airy reverb (bright, pre-delayed)
usage (demo, before/after A/B):  python sound/voice_fx.py videos/<id> --demo open_1,open_2,leo_gift,leo_month
"""
import json, os, re, sys, numpy as np, soundfile as sf
from scipy import signal
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from synth import SR, make_ir, note, pad_voice, env_adsr, lowpass_sweep, place

SIGNS = "aries taurus gemini cancer leo virgo libra scorpio sagittarius capricorn aquarius pisces".split()


def _bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [lo / (SR / 2), hi / (SR / 2)], "band"); return signal.lfilter(b, a, x, axis=0)


def _hp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), "high"); return signal.lfilter(b, a, x, axis=0)


def _env(x, hz=30):
    b, a = signal.butter(1, hz / (SR / 2), "low"); return signal.filtfilt(b, a, np.abs(x))


def _mod_delay(x, base_ms, depth_ms, rate, phase=0.0):
    n = len(x); t = np.arange(n) / SR
    d = (base_ms + depth_ms * np.sin(2 * np.pi * rate * t + phase)) * SR / 1000
    idx = np.arange(n) - d; i0 = np.floor(idx).astype(np.int64); fr = idx - i0
    i0 = np.clip(i0, 0, n - 1); i1 = np.clip(i0 + 1, 0, n - 1)
    return x[i0] * (1 - fr) + x[i1] * fr


def _reverb(x, dur, predelay, wet, bright_hp=None):
    ir = make_ir(dur, predelay=predelay)
    src = _hp(x, bright_hp) if bright_hp else x
    y = np.stack([signal.fftconvolve(src[:, c], ir[:, c])[: len(x)] for c in range(2)], axis=1)
    return y * wet


def key_regex(tl):
    keys = [k.lower() for k in tl.get("keys", [])] + SIGNS
    return re.compile(r"^(" + "|".join(map(re.escape, keys)) + r")$", re.I)


def emphasis_windows(tl, total):
    """(start, end) of every key word, using the word timings (word ends where the next one starts)."""
    K, out = key_regex(tl), []
    for s in tl["segments"]:
        ws = s["words"]
        for j, w in enumerate(ws):
            if K.match(re.sub(r"[^\w']", "", w["w"]).lower()):
                end = ws[j + 1]["t"] if j + 1 < len(ws) else s["end"]
                out.append((w["t"], min(end, total)))
    return out


LAST_GAINS = None


def ethereal(voice, tl, total, amount=1.0, gains=None):
    """gains=(g1, g2) fixes the two normalisation steps, so chunks of one long voice keep the same level."""
    global LAST_GAINS
    n = int(total * SR)
    v = np.pad(voice if voice.ndim == 1 else voice.mean(axis=1), (0, max(0, n - len(voice))))[:n].astype(np.float64)
    v = _hp(v, 90)
    # warmth + air (storyteller), like the Shorts chain but airier
    v = v + 0.30 * _bp(v, 140, 380) + 0.65 * _hp(v, 6000)
    # breath layer: noise shaped by the voice envelope -> extra whisper on every syllable
    rng = np.random.default_rng(7)
    breath = _bp(rng.standard_normal(n), 2500, 9000) * _env(v, 40)
    breath *= 0.55 * np.abs(v).max() / (np.abs(breath).max() + 1e-9)
    v = v + 0.22 * amount * breath
    # stereo: dry center + two slow chorus voices (shimmer, width)
    L = _mod_delay(v, 14, 2.5, 0.23); R = _mod_delay(v, 19, 3.0, 0.17, 1.7)
    st = np.stack([v + 0.24 * amount * L, v + 0.24 * amount * R], axis=1)
    # emphasis: key words a bit louder + echo throws that bloom into the reverb
    gain = np.ones(n); throw = np.zeros(n)
    for a, b in emphasis_windows(tl, total):
        i0, i1 = int(a * SR), int(b * SR); r = max(1, int(.03 * SR))
        w = np.ones(i1 - i0); w[:r] = np.linspace(0, 1, min(r, len(w))); w[-r:] = np.minimum(w[-r:], np.linspace(1, 0, min(r, len(w))))
        gain[i0:i1] += 0.32 * w; throw[i0:i1] = np.maximum(throw[i0:i1], w)
    st *= gain[:, None]
    send = st.mean(axis=1) * throw
    echo = np.zeros((n, 2))
    for k, (dl, g, pan) in enumerate([(0.30, .30, -.6), (0.60, .16, .6), (0.90, .08, -.4)]):
        i = int(dl * SR); e = np.zeros(n); e[i:] = send[: n - i] * g
        echo[:, 0] += e * (1 - pan) / 2 * 1.4; echo[:, 1] += e * (1 + pan) / 2 * 1.4
    echo = lowpass_sweep(_hp(echo, 500), 5000, 5000)
    # gentle compression
    lvl = np.sqrt(signal.filtfilt(*signal.butter(1, 8 / (SR / 2)), st.mean(axis=1) ** 2) + 1e-9)
    thr = np.percentile(lvl[lvl > 1e-4], 70) if np.any(lvl > 1e-4) else 1
    st *= np.where(lvl > thr, (thr / lvl) ** 0.5, 1.0)[:, None]
    g1 = gains[0] if gains else 1 / (np.abs(st).max() + 1e-9)
    st *= g1
    # space: a long, pre-delayed hall on the bright part + a shorter warm room
    hall = _reverb(st + echo * amount, 3.0, 0.05, 0.15 * amount, bright_hp=1200)
    room = _reverb(st, 1.0, 0.012, 0.07)
    out = st * 0.92 + room + hall + echo * 0.2 * amount
    g2 = gains[1] if gains else 0.9 / (np.abs(out).max() + 1e-9)
    LAST_GAINS = (g1, g2)
    return out * g2


def classic(voice, total):
    """The current Shorts voice chain (for A/B)."""
    from synth import reverb
    n = int(total * SR)
    v = np.pad(voice, (0, max(0, n - len(voice))))[:n]
    vst = _hp(np.stack([v, v], axis=1), 90)
    vst = vst + 0.35 * _bp(vst, 140, 380) + 0.45 * _hp(vst, 6500)
    lvl = np.sqrt(signal.filtfilt(*signal.butter(1, 8 / (SR / 2)), vst.mean(axis=1) ** 2) + 1e-9)
    thr = np.percentile(lvl, 70); vst = vst * np.where(lvl > thr, (thr / lvl) ** 0.5, 1.0)[:, None]
    vst = vst / (np.abs(vst).max() + 1e-9) * 0.9
    return reverb(vst, wet=0.12, dur=1.6)[:n]


def demo(d, ids):
    """Cut the given lines out of voice.wav, rebuild a mini timeline, render before/after with a soft pad."""
    parts, t, mini = [np.zeros(int(.5 * SR))], .5, []
    if os.path.exists(f"{d}/timeline.json") and os.path.exists(f"{d}/voice.wav"):
        tl = json.load(open(f"{d}/timeline.json", encoding="utf-8"))
        voice, _ = sf.read(f"{d}/voice.wav", dtype="float32")
        for s in [s for s in tl["segments"] if s["id"] in ids]:
            a = voice[int(s["start"] * SR): int(s["end"] * SR)]; off = t - s["start"]
            mini.append({**s, "start": t, "end": t + len(a) / SR, "words": [{"w": w["w"], "t": w["t"] + off} for w in s["words"]]})
            parts += [a, np.zeros(int(.7 * SR))]; t += len(a) / SR + .7
    else:   # voice still being built: take the finished lines straight from the TTS cache
        import hashlib
        S = json.load(open(f"{d}/script.json", encoding="utf-8")); tl = {"keys": S.get("keys", [])}
        for s in [s for s in S["segments"] if s["id"] in ids]:
            key = hashlib.sha1(f'{S["voice"]}|{S["speed"]}|{s["text"]}'.encode()).hexdigest()[:16]
            a, _ = sf.read(f"{d}/tts_cache/{key}.wav", dtype="float32"); dur = len(a) / SR; ws = s["text"].split()
            w = np.array([len(re.sub(r"[^\w']", "", x)) + 2 + (3 if re.search(r"[.,?!:]$", x) else 0) for x in ws], float)
            st = t + np.concatenate([[0], np.cumsum(w)[:-1]]) / w.sum() * dur
            mini.append({**s, "start": t, "end": t + dur, "words": [{"w": x, "t": float(q)} for x, q in zip(ws, st)]})
            parts += [a, np.zeros(int(.7 * SR))]; t += dur + .7
    parts.append(np.zeros(int(3 * SR))); v = np.concatenate(parts); total = len(v) / SR
    mtl = {"keys": tl.get("keys", []), "segments": mini}
    n = len(v)
    pad = sum(pad_voice(note(x), total, bright=.25) * g for x, g in zip(["D3", "A3", "E4", "F#4"], [.8, .6, .4, .3]))
    pad = (pad * env_adsr(len(pad), 2, .5, .9, 2.5)[:, None])[:n] * .07
    for name, vx in [("before", classic(v, total)), ("after", ethereal(v, mtl, total))]:
        mix = vx[:n] + pad
        sf.write(f"{d}/voice_demo_{name}.wav", (mix / np.abs(mix).max() * .89).astype(np.float32), SR)
    print("wrote", f"{d}/voice_demo_before.wav", f"{d}/voice_demo_after.wav", f"{total:.1f}s")


if __name__ == "__main__":
    if "--demo" in sys.argv:
        demo(sys.argv[1].rstrip("/\\"), sys.argv[sys.argv.index("--demo") + 1].split(","))
