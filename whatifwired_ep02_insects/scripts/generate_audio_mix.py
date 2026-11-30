#!/usr/bin/env python3
"""
WhatIfWired Ep.02 — procedural score + sound effects, mixed under the Kokoro narration.
Three separate layers, all synthesised here with NumPy/SciPy (no samples, royalty-free):
  1. voice   public/voiceover.wav
  2. music   cinematic bed that follows the story's intensity  -> public/music.wav
  3. sfx     bees, birds, wind, paper, whooshes, impacts, falls -> public/sfx.wav
and the final mix -> public/mix.wav (48 kHz stereo, 16-bit). Music and SFX dip under the voice.
"""
import json, os, sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, resample_poly

P = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000
T = json.load(open(os.path.join(P, "src", "narration_timing.json")))
DUR = T["total"]
N = int(DUR * SR)
t = np.arange(N) / SR
rng = np.random.default_rng(11)
W = lambda li, wi: T["lines"][li]["words"][wi]["s"]
SC = {k: v["start"] for k, v in T["scenes"].items()}
SC["S1"] = 0.0
END = DUR


def lp(x, f, o=2): return sosfilt(butter(o, f, "low", fs=SR, output="sos"), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, "high", fs=SR, output="sos"), x)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], "band", fs=SR, output="sos"), x)
def env(a, b, fi=0.5, fo=0.8):
    return np.clip((t - a) / max(fi, 1e-3), 0, 1) * np.clip((b - t) / max(fo, 1e-3), 0, 1)
def place(buf, sig, at, gain=1.0, pan=0.0):
    i = int(max(0, at) * SR); j = min(N, i + len(sig))
    if j > i:
        buf[0, i:j] += sig[: j - i] * gain * (1 - max(0, pan))
        buf[1, i:j] += sig[: j - i] * gain * (1 + min(0, pan))
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def mono_to_st(x, w=0.0): return np.stack([x * (1 - w), x * (1 + w)])

# ======================= 1. MUSIC =======================
def pad(notes, a, b, gain, bright=1200, fi=1.0, fo=1.5, lfo=0.15):
    s = np.zeros(N)
    for k, m in enumerate(notes):
        f = hz(m)
        for d in (-0.12, 0.0, 0.13):
            ph = 2 * np.pi * f * (1 + d / 100) * t + k
            s += (np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.18 * np.sin(3 * ph)) / 3
    s = lp(s, bright) * (0.75 + 0.25 * np.sin(2 * np.pi * lfo * t))
    return s * env(a, b, fi, fo) * gain

music = np.zeros(N)
# S1: mysterious, curious — D minor add9, with a light celesta motif
music += pad([50, 57, 62, 64], 0.0, SC["S2"] + 0.4, 0.085, 1500, 0.4, 0.6)
for i, m in enumerate([74, 77, 81, 79, 77, 74, 72, 74]):
    n = np.arange(int(0.9 * SR)) / SR
    note = (np.sin(2 * np.pi * hz(m) * n) + 0.3 * np.sin(4 * np.pi * hz(m) * n)) * np.exp(-n * 4)
    i0 = int((0.4 + i * 0.55) * SR); music[i0:i0 + len(n)] += note[: max(0, min(len(n), N - i0))] * 0.035
# S2: more suspenseful — add a tense minor second and a slow pulse
music += pad([46, 53, 58, 61], SC["S2"] - 0.2, SC["S3"] + 0.2, 0.09, 1200, 0.6, 0.3)
music += pad([63, 64], SC["S2"] + 3.0, SC["S3"] + 0.2, 0.03, 1800, 2.5, 0.3)
pulse = np.zeros(N)
beat = np.exp(-np.arange(int(0.25 * SR)) / SR * 18) * np.sin(2 * np.pi * 55 * np.arange(int(0.25 * SR)) / SR)
bt = SC["S2"] + 1.0
while bt < SC["S3"] - 0.2:
    i0 = int(bt * SR); pulse[i0:i0 + len(beat)] += beat[: max(0, min(len(beat), N - i0))] * 0.45
    bt += 0.8 - 0.2 * (bt - SC["S2"]) / (SC["S3"] - SC["S2"])
music += pulse
# S3: dark sustained hit
music += pad([38, 45, 50, 51], SC["S3"] - 0.1, SC["S4"] + 0.6, 0.11, 900, 0.2, 0.8)
# S4: low, atmospheric, slowly darkening
music += pad([41, 48, 53, 56], SC["S4"] - 0.2, SC["S5"] + 0.5, 0.085, 800, 1.0, 1.0, 0.08)
tick = hp(rng.standard_normal(int(0.03 * SR)), 2500) * np.exp(-np.arange(int(0.03 * SR)) / SR * 140)
tt = SC["S4"] + 0.5
while tt < SC["S5"] - 0.3:
    i0 = int(tt * SR); music[i0:i0 + len(tick)] += tick[: max(0, min(len(tick), N - i0))] * 0.05
    tt += 0.5
# S5: serious with a gradual build (rising pad + quickening pulse)
build = np.clip((t - SC["S5"]) / (SC["S6"] - SC["S5"]), 0, 1)
music += pad([43, 50, 55, 58], SC["S5"] - 0.2, SC["S6"] + 0.4, 0.07, 900, 0.8, 0.6) * (0.7 + 0.6 * build)
music += pad([67, 70, 74], SC["S5"] + 2.0, SC["S6"] + 0.4, 0.03, 2500, 3.0, 0.5) * build
bt = SC["S5"] + 0.5
while bt < SC["S6"] - 0.2:
    i0 = int(bt * SR); music[i0:i0 + len(beat)] += beat[: max(0, min(len(beat), N - i0))] * 0.35
    bt += 0.75 - 0.35 * (bt - SC["S5"]) / (SC["S6"] - SC["S5"])
# S6: emotional, open — F major 9 with shimmer, fading out smoothly
music += pad([41, 48, 53, 57, 60, 67], SC["S6"] - 0.3, END, 0.08, 1800, 1.0, 2.6)
shimmer = sum(np.sin(2 * np.pi * hz(m) * t) for m in (72, 76, 79, 84)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.6 * t))
music += lp(shimmer, 6000) * env(SC["S6"] + 0.5, END, 1.5, 2.5) * 0.012
music_st = mono_to_st(music)
music_st[0] += hp(music, 200) * 0.1; music_st[1] -= hp(music, 200) * 0.1

# ======================= 2. SOUND EFFECTS =======================
sfx = np.zeros((2, N))

def buzz(dur, f0=200, g=1.0, seed=0):
    r = np.random.default_rng(seed)
    n = np.arange(int(dur * SR)) / SR
    vib = 1 + 0.04 * np.sin(2 * np.pi * (6 + 3 * r.random()) * n) + 0.02 * np.sin(2 * np.pi * 23 * n)
    ph = 2 * np.pi * np.cumsum(f0 * vib) / SR
    saw = sum(np.sin(k * ph) / k for k in range(1, 12))
    am = 0.6 + 0.4 * np.abs(np.sin(2 * np.pi * (0.7 + r.random()) * n)) ** 0.5
    e = np.minimum(1, n / 0.15) * np.minimum(1, (dur - n) / 0.3)
    return bp(saw, 150, 3000) * am * e * g

def chirp(n_syll=3, base=3200, g=1.0, seed=0):
    r = np.random.default_rng(seed)
    out = []
    for k in range(n_syll):
        d = 0.06 + 0.05 * r.random()
        n = np.arange(int(d * SR)) / SR
        f = base * (1 + 0.5 * r.random()) + 1600 * np.sin(np.pi * n / d) * (1 if k % 2 else -0.6)
        s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * n / d) ** 1.5
        out += [s, np.zeros(int((0.03 + 0.05 * r.random()) * SR))]
    return np.concatenate(out) * g

def wind(a, b, g, seed=1):
    r = np.random.default_rng(seed)
    x = r.standard_normal(N)
    w = lp(x, 500) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * t + seed)) + bp(x, 700, 1300) * 0.25 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.21 * t))
    return w * env(a, b, 1.2, 1.2) * g

def whoosh(dur, lo=300, hi=3000):
    n = int(dur * SR); x = rng.standard_normal(n)
    return (lp(x, hi) - lp(x, lo) * 0.6) * np.sin(np.linspace(0, np.pi, n)) ** 1.6

def boom(dur=1.6, f0=58):
    n = np.arange(int(dur * SR)) / SR
    f = f0 * (1 + 0.8 * np.exp(-n * 9))
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-n * 2.6)
    return s + lp(rng.standard_normal(len(n)), 180) * np.exp(-n * 6) * 0.5

def paper(dur=0.35):
    n = int(dur * SR)
    x = bp(rng.standard_normal(n), 1200, 7000)
    e = np.exp(-np.arange(n) / SR * 9) * (1 - np.exp(-np.arange(n) / SR * 200))
    crinkle = (rng.random(n) > 0.985) * rng.standard_normal(n) * 2
    return (x + hp(crinkle, 3000)) * e

def thud(f0=110, dur=0.35):
    n = np.arange(int(dur * SR)) / SR
    return (np.sin(2 * np.pi * f0 * n * (1 - 0.3 * n)) * np.exp(-n * 14) + bp(rng.standard_normal(len(n)), 200, 1500) * np.exp(-n * 30) * 0.4)

def rustle(dur=0.6):
    n = int(dur * SR)
    return bp(rng.standard_normal(n), 2000, 8000) * np.exp(-np.arange(n) / SR * 5) * (rng.random(n) > 0.6)

def riser(dur=1.0):
    n = np.arange(int(dur * SR)) / SR
    return hp(rng.standard_normal(len(n)), 1500) * (n / dur) ** 2.5 + np.sin(2 * np.pi * np.cumsum(200 + 900 * (n / dur) ** 2) / SR) * (n / dur) ** 3 * 0.3

gone = W(0, 7)  # "disappeared"
# --- S1: nature ambience, bees and birds, then the whoosh as every insect peels away
sfx += mono_to_st(wind(0.6, gone + 0.6, 0.05, 2))
for k, (a, pan, f0) in enumerate([(0.9, -0.5, 210), (1.2, 0.5, 245), (1.6, -0.1, 190)]):
    place(sfx, buzz(gone - a + 0.1, f0, seed=k), a, 0.11, pan)
for k, a in enumerate([0.7, 1.6, 2.4]):
    place(sfx, chirp(3, 3000 + 400 * k, seed=k), a, 0.07, [-0.6, 0.6, 0.2][k])
place(sfx, whoosh(1.1, 200, 4500), gone - 0.1, 0.55)
place(sfx, paper(0.7), gone, 0.35)
# "No bees / no butterflies / not even a tiny ant": a short buzz then a paper snap, each time
place(sfx, buzz(0.5, 220, seed=7), W(1, 1) - 0.25, 0.12, -0.5)
for k, at in enumerate([W(1, 1), W(1, 3), W(1, 8)]):
    place(sfx, paper(0.3), at + 0.25, 0.32, [-0.5, 0, 0.5][k])
# confetti pop on "amazing"
place(sfx, paper(0.5), W(2, 1) - 0.05, 0.35)
place(sfx, chirp(2, 4200, seed=9), W(2, 1) + 0.1, 0.06, 0.3)

# --- S2: meadow buzz that vanishes on "problem", soft wind, transitions, farm wind
place(sfx, buzz(W(3, 3) - SC["S2"] + 0.1, 230, seed=12), SC["S2"], 0.11, -0.3)
place(sfx, buzz(W(3, 3) - SC["S2"] + 0.1, 195, seed=13), SC["S2"] + 0.1, 0.09, 0.4)
place(sfx, whoosh(0.6, 400, 5000), W(3, 3) - 0.05, 0.3)
sfx += mono_to_st(wind(W(3, 3), SC["S3"] + 0.3, 0.075, 3))
place(sfx, whoosh(0.7, 300, 3000), W(5, 0) - 0.3, 0.3)
place(sfx, paper(0.4), W(5, 0) - 0.1, 0.3)
for k in range(4):  # apples and almonds dropping
    place(sfx, thud(140 + 20 * k, 0.25), W(5, 4) + 0.3 + k * 0.45, 0.16, [-0.4, 0.4][k % 2])
place(sfx, paper(0.35), W(5, 11), 0.3)
place(sfx, paper(0.35), W(5, 12), 0.3)

# --- S3: a lonely bird call, a riser, then the impact and the pyramid collapsing
place(sfx, chirp(2, 2600, seed=21), SC["S3"] + 0.1, 0.08, 0.5)
place(sfx, riser(0.8), SC["S3"] + 0.05, 0.22)
hit = W(6, 5) + 0.1
place(sfx, boom(2.2, 38), hit, 1.0)
place(sfx, whoosh(0.6, 300, 4000), hit - 0.15, 0.35)
for k in range(4):
    place(sfx, thud(120 - 12 * k, 0.4), hit + 0.4 + k * 0.17, 0.35, [-0.3, 0.3][k % 2])
    place(sfx, paper(0.25), hit + 0.38 + k * 0.17, 0.2)

# --- S4: wind through an emptying forest, bird and bat moments, the crash, falling leaves
sfx += mono_to_st(wind(SC["S4"], END - 4.5, 0.07, 4))
place(sfx, chirp(3, 3400, seed=31), SC["S4"] + 0.1, 0.08, -0.4)
place(sfx, chirp(2, 3800, seed=32), W(7, 1), 0.05, 0.4)
place(sfx, whoosh(0.4, 600, 4000), W(7, 2), 0.18, 0.5)  # bat swoop
for k, at in enumerate([W(7, 7) + 0.2, W(7, 7) + 0.5, W(7, 7) + 0.8]):
    place(sfx, paper(0.2), at, 0.18, [-0.4, 0.4, 0][k])
place(sfx, boom(1.4, 50), W(8, 5) + 0.05, 0.55)
place(sfx, whoosh(0.5, 300, 3000), W(8, 5) - 0.2, 0.25)
lt = W(9, 0) + 0.2
while lt < W(9, 10) + 1.0:
    place(sfx, rustle(0.5), lt, 0.09, float(rng.uniform(-0.6, 0.6)))
    lt += 0.35 + 0.25 * rng.random()
place(sfx, whoosh(1.2, 150, 1500), W(9, 8), 0.3)  # the big zoom-out

# --- S5: paper pops as food disappears, a price-tag ding, the farm's wind, the Earth
for k in range(6):
    place(sfx, paper(0.25), W(10, 4) - 0.1 + k * 0.2, 0.22, [-0.4, 0.4][k % 2])
n = np.arange(int(0.6 * SR)) / SR
place(sfx, (np.sin(2 * np.pi * 1320 * n) + 0.5 * np.sin(2 * np.pi * 1980 * n)) * np.exp(-n * 6), W(10, 5) + 0.1, 0.08)
place(sfx, whoosh(0.8, 200, 2500), W(10, 9) - 0.3, 0.3)
sfx += mono_to_st(wind(W(10, 9), W(11, 4) + 0.3, 0.06, 5))
place(sfx, whoosh(0.9, 150, 1800), W(11, 4) - 0.3, 0.3)
place(sfx, boom(1.2, 60), W(11, 12) + 0.1, 0.4)

# --- S6: quiet — one soft bird, a gentle paper fold as the book closes, a chime for the end card
place(sfx, chirp(2, 3000, seed=41), SC["S6"] + 0.4, 0.05, 0.3)
place(sfx, whoosh(0.8, 150, 1200), W(13, 0) - 0.35, 0.25)
place(sfx, paper(0.8), W(13, 0) - 0.1, 0.3)
place(sfx, thud(80, 0.5), W(13, 0) + 0.35, 0.3)
for i, m in enumerate([81, 86, 88, 93]):
    n = np.arange(int(2.5 * SR)) / SR
    place(sfx, np.sin(2 * np.pi * hz(m) * n) * np.exp(-n * 1.6) * (1 - np.exp(-n * 60)), W(13, 0) + 0.75 + i * 0.07, 0.07)
# paper pop-up sounds at the start of each scene
for k in ["S2", "S3", "S4", "S5", "S6"]:
    place(sfx, paper(0.35), SC[k] - 0.1, 0.25)
place(sfx, paper(0.35), 0.05, 0.3)
place(sfx, paper(0.4), W(0, 2), 0.25)

# ======================= 3. VOICE + MIX =======================
sr_v, v = wavfile.read(os.path.join(P, "public", "voiceover.wav"))
v = resample_poly(v.astype(np.float64) / 32768.0, SR, sr_v)
voice = np.zeros(N); voice[: min(N, len(v))] = v[:N]
rms = np.sqrt(np.maximum(lp(voice ** 2, 6), 0))
duck_env = np.clip(lp(np.clip(rms / 0.03, 0, 1), 3), 0, 1)
music_st *= (1 - 0.85 * duck_env)
sfx *= 0.7 * (1 - 0.72 * duck_env)
# stem files so each layer can be adjusted on its own
peak = 1.0
def wr(name, x):
    y = x / max(1e-6, np.abs(x).max()) * 0.891
    wavfile.write(os.path.join(P, "public", name), SR, (y.T * 32767).astype(np.int16))
mix = np.stack([voice, voice]) * 1.0 + music_st * 0.95 + sfx * 1.0
g = 0.891 / np.abs(mix).max()
wr("music.wav", music_st); wr("sfx.wav", sfx)
wavfile.write(os.path.join(P, "public", "mix.wav"), SR, ((mix * g).T * 32767).astype(np.int16))

# report: loudness of each layer while the narrator speaks vs. not
speak = duck_env > 0.5
def db(x, m): return 20 * np.log10(np.sqrt(np.mean(x[:, m] ** 2)) + 1e-9)
V = np.stack([voice, voice])
print(f"mix.wav {DUR:.2f}s")
print(f"during speech: voice {db(V, speak):.1f} dB, music {db(music_st * 0.95, speak):.1f} dB, sfx {db(sfx, speak):.1f} dB")
print(f"between lines: music {db(music_st * 0.95, ~speak):.1f} dB, sfx {db(sfx, ~speak):.1f} dB")
