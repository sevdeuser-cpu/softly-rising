"""Temporary local TTS (Kokoro) until Google Cloud TTS key is available."""
import os, sys, hashlib, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "models") + os.sep
_k = None
def tts(text, voice="af_heart", speed=0.92):
    global _k
    C = os.environ.get("TTS_CACHE")   # folder of finished sentences: a long script that stops can continue where it was
    f = C and os.path.join(C, hashlib.md5(f"{voice}|{speed}|{text}".encode()).hexdigest() + ".npz")
    if f and os.path.exists(f): z = np.load(f); return z["a"], int(z["sr"])
    if _k is None: _k = Kokoro(M + "kokoro-v1.0.onnx", M + "voices-v1.0.bin")
    lang = "en-gb" if isinstance(voice, str) and voice.split(":")[0].startswith("b") else "en-us"
    if ":" in voice:   # blend, e.g. "af_nicole:0.7,af_heart:0.3"
        parts = [v.split(":") for v in voice.split(",")]
        voice = sum(_k.get_voice_style(n) * float(w) for n, w in parts)
    a, sr = _k.create(text, voice=voice, speed=speed, lang=lang)
    a = np.asarray(a, dtype=np.float32)
    if f: os.makedirs(C, exist_ok=True); np.savez(f + ".tmp.npz", a=a, sr=sr); os.replace(f + ".tmp.npz", f)
    return a, sr
if __name__ == "__main__":
    a, sr = tts(sys.argv[1], sys.argv[2]); sf.write(sys.argv[3], a, sr); print(len(a)/sr)
