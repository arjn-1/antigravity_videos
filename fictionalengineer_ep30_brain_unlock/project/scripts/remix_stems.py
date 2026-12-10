# Rebalance the saved stems (voiceover / music / sfx) without re-synthesising.
import numpy as np, sys, os
from scipy.io import wavfile
from scipy.signal import resample_poly, butter, sosfilt
P = sys.argv[1] if len(sys.argv) > 1 else "."
SR = 48000
def rd(n):
    sr, x = wavfile.read(os.path.join(P, "public", n)); x = x.astype(np.float64) / 32768.0
    if sr != SR: x = resample_poly(x, SR, sr, axis=0)
    return x if x.ndim == 2 else np.stack([x, x], 1)
v, m, s = rd("voiceover.wav"), rd("music.wav"), rd("sfx.wav")
N = max(len(v), len(m), len(s))
pad = lambda x: np.pad(x, ((0, N - len(x)), (0, 0)))
v, m, s = pad(v), pad(m), pad(s)
rms = np.sqrt(np.maximum(sosfilt(butter(2, 6, "low", fs=SR, output="sos"), v[:, 0] ** 2), 0))
speak = rms > 0.02
db = lambda x, k: 20 * np.log10(np.sqrt(np.mean(x[k] ** 2)) + 1e-9)
vd = db(v, speak)
T_MUSIC, T_SFX_SPEAK = float(sys.argv[2]), float(sys.argv[3])   # dB below the voice while it speaks
gm = 10 ** ((vd - T_MUSIC - db(m, speak)) / 20)
gs = 10 ** ((vd - T_SFX_SPEAK - db(s, speak)) / 20)
mix = v + m * gm + s * gs
mix *= 0.891 / np.abs(mix).max()
wavfile.write(os.path.join(P, "public", "mix.wav"), SR, (mix * 32767).astype(np.int16))
print(f"voice {vd:.1f} | music {db(m*gm, speak):.1f} speak / {db(m*gm, ~speak):.1f} gaps | sfx {db(s*gs, speak):.1f} speak / {db(s*gs, ~speak):.1f} gaps")
