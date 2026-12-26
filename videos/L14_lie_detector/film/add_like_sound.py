"""Soft two-note chime under each like/subscribe card (LIKES in film.js). Reads mix_nolike.wav (the untouched mix), writes mix_raw.wav."""
import os, re, sys, shutil, numpy as np, soundfile as sf
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D + '/../../../sound')
import instruments as I
from synth import note
a, b = D + '/mix_raw.wav', D + '/mix_nolike.wav'
if not os.path.exists(b): shutil.copyfile(a, b)
shutil.copyfile(b, a); L = [float(v) for v in re.search(r'LIKES = \[(.*?)\]', open(D + '/film.js', encoding='utf-8').read())[1].split(',')]
with sf.SoundFile(a, 'r+') as f:
    for t in L:
        for dt, n in ((1.12, 'A5'), (2.12, 'D6')):
            x = I.kalimba(note(n), .9); x = np.stack([x, x], 1) if x.ndim == 1 else x; x = x / np.abs(x).max() * .05
            p = int((t + dt) * f.samplerate); f.seek(p); y = f.read(len(x)); f.seek(p); f.write(np.clip(y + x, -.99, .99))
o, n = sf.info(b), sf.info(a); print(L, o.frames == n.frames, n.duration)
