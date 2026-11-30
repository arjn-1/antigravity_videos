#!/usr/bin/env python3
"""
WhatIfWired Ep.03 — procedural score + sound effects, mixed under the Kokoro narration.
Three separate layers, all synthesised here with NumPy/SciPy (no samples, royalty-free):
  1. voice   public/voiceover.wav
  2. music   curious -> cheerful -> suspense -> build -> inspiring  -> public/music.wav
  3. sfx     birds, magic glow, sun activation, sparkles, whooshes,
             paper, city, impact, charging, clouds, low-energy     -> public/sfx.wav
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

def pluck(m, dur=0.5, g=1.0):
    n = np.arange(int(dur * SR)) / SR
    return (np.sin(2 * np.pi * hz(m) * n) + 0.4 * np.sin(4 * np.pi * hz(m) * n) + 0.15 * np.sin(6 * np.pi * hz(m) * n)) * np.exp(-n * 6) * g

def addm(sig, at, g=1.0):
    i0 = int(at * SR); j = min(N, i0 + len(sig))
    if j > i0: music[i0:j] += sig[: j - i0] * g

music = np.zeros(N)
# S1: mysterious, curious (A minor add9) with a soft celesta motif; brightens to C major when the person turns green
music += pad([45, 52, 57, 59], 0.0, W(0, 8) + 0.6, 0.085, 1500, 0.4, 0.8)
music += pad([48, 55, 60, 64], W(0, 8), SC["S2"] + 0.4, 0.075, 1800, 0.8, 0.5)
for i, m in enumerate([76, 79, 83, 81, 79, 76]):
    addm(pluck(m, 0.9, 0.5), 0.3 + i * 0.5, 0.07)
# S2: cheerful and upbeat — C major plucked ostinato over a warm pad
music += pad([48, 55, 60, 64, 67], SC["S2"] - 0.2, SC["S3"] + 0.4, 0.06, 2000, 0.4, 0.6)
seq = [72, 76, 79, 76, 74, 77, 81, 77]
bt, k = SC["S2"] + 0.1, 0
while bt < SC["S3"] + 1.4:
    addm(pluck(seq[k % 8], 0.35), bt, 0.06)
    if k % 4 == 0: addm(pluck(48 if (k // 4) % 2 == 0 else 53, 0.6), bt, 0.09)
    bt += 0.24; k += 1
# S3: cheerful turns suspenseful on "the problem" — minor drone + pulse
music += pad([45, 52, 57, 58], W(5, 0) - 0.2, SC["S4"] + 0.6, 0.095, 1000, 0.4, 0.6)
beat = np.exp(-np.arange(int(0.25 * SR)) / SR * 18) * np.sin(2 * np.pi * 55 * np.arange(int(0.25 * SR)) / SR)
bt = W(5, 3) + 0.6
while bt < SC["S5"] - 0.3:
    addm(beat, bt, 0.38); bt += 0.75
# S4: suspenseful bed with a ticking clock
music += pad([41, 48, 53, 56], SC["S4"] - 0.2, SC["S5"] + 0.6, 0.085, 900, 0.8, 1.0, 0.1)
tick = hp(rng.standard_normal(int(0.03 * SR)), 2500) * np.exp(-np.arange(int(0.03 * SR)) / SR * 140)
tt = SC["S4"] + 0.4
while tt < SC["S5"] - 0.2:
    addm(tick, tt, 0.05); tt += 0.5
# S5: builds towards the ending (rising pad, quickening pulse)
build = np.clip((t - SC["S5"]) / (SC["S6"] - SC["S5"]), 0, 1)
music += pad([43, 50, 55, 59], SC["S5"] - 0.2, SC["S6"] + 0.4, 0.07, 1200, 0.8, 0.6) * (0.7 + 0.6 * build)
bt = SC["S5"] + 0.3
while bt < SC["S6"] - 0.2:
    addm(beat, bt, 0.3); bt += 0.7 - 0.3 * (bt - SC["S5"]) / (SC["S6"] - SC["S5"])
# S6: inspiring, open — F major 9 rising to C, shimmer, smooth fade
music += pad([41, 48, 53, 57, 60, 67], SC["S6"] - 0.3, END, 0.085, 2000, 1.0, 2.6)
for i, m in enumerate([72, 76, 79, 84, 79, 81]):
    addm(pluck(m, 1.2, 0.8), SC["S6"] + 0.3 + i * 0.45, 0.06)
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

def magic(dur=1.2):
    # a rising glassy glissando with sparkly overtones: "turning green" / "sunlight activation"
    n = np.arange(int(dur * SR)) / SR
    f = 600 * 2 ** (2.2 * n / dur)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.6 + np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR) * 0.3
    trem = 0.6 + 0.4 * np.sin(2 * np.pi * 14 * n)
    return s * trem * np.sin(np.pi * n / dur) ** 0.8

def sparkle(dur=0.8, seed=0):
    r = np.random.default_rng(seed)
    out = np.zeros(int(dur * SR))
    for k in range(7):
        m = int(r.integers(84, 100)); d = 0.25
        n = np.arange(int(d * SR)) / SR
        note = np.sin(2 * np.pi * hz(m) * n) * np.exp(-n * 14)
        i0 = int(r.random() * (len(out) - len(n)))
        out[i0:i0 + len(n)] += note
    return out

def charge(dur=1.2, up=True):
    n = np.arange(int(dur * SR)) / SR
    f = (180 + 420 * (n / dur) ** 1.3) if up else (600 - 480 * (n / dur))
    sq = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR))
    return lp(sq, 2500) * np.minimum(1, n / 0.05) * np.minimum(1, (dur - n) / 0.15)

def wahwah(g=1.0):
    # the comic "low battery" descending trombone-ish slide
    out = []
    for k, (f0, d) in enumerate([(330, 0.28), (311, 0.28), (294, 0.28), (277, 0.7)]):
        n = np.arange(int(d * SR)) / SR
        f = f0 * (1 - (0.06 * n / d if k == 3 else 0)) * (1 + 0.012 * np.sin(2 * np.pi * 6 * n) * (k == 3))
        ph = 2 * np.pi * np.cumsum(f) / SR
        s = sum(np.sin(h * ph) / h for h in range(1, 8))
        out.append(lp(s, 1600) * np.minimum(1, n / 0.02) * np.minimum(1, (d - n) / 0.06))
    return np.concatenate(out) * g

def city(a, b, g):
    x = rng.standard_normal(N)
    hum = lp(x, 250) * 0.8 + bp(x, 400, 1200) * 0.2 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.3 * t))
    return hum * env(a, b, 0.8, 0.8) * g

def horn(dur=0.35):
    n = np.arange(int(dur * SR)) / SR
    return lp(np.sign(np.sin(2 * np.pi * 415 * n)) + np.sign(np.sin(2 * np.pi * 523 * n)), 1800) * np.minimum(1, n / 0.02) * np.minimum(1, (dur - n) / 0.05) * 0.5

# --- S1: soft morning birds, paper unfolding, the glow as the person turns green, a whoosh under the title
sfx += mono_to_st(wind(0.6, SC["S2"] + 0.3, 0.035, 2))
for k, a in enumerate([0.7, 1.5, 2.6, 3.6, 4.4]):
    place(sfx, chirp(3, 3000 + 300 * k, seed=k), a, 0.065, [-0.6, 0.6, 0.2, -0.3, 0.4][k])
place(sfx, paper(0.4), 0.05, 0.3)
place(sfx, paper(0.5), 0.8, 0.28)
place(sfx, whoosh(0.9, 250, 4500), W(0, 2) - 0.2, 0.45)
place(sfx, magic(1.6), W(0, 8) - 0.2, 0.22)
place(sfx, sparkle(1.2, 1), W(0, 10), 0.14)
for k, at in enumerate([W(1, 1), W(1, 3), W(1, 5)]):
    place(sfx, paper(0.3), at + 0.25, 0.3, [-0.5, 0, 0.5][k])

# --- S2: plates sliding, birds outside, sunlight activation, sparkles, the sugar, sunbathing
place(sfx, paper(0.4), SC["S2"] - 0.1, 0.28)
place(sfx, whoosh(0.4, 600, 3500), SC["S2"] + 0.65, 0.25, 0.4)
place(sfx, thud(220, 0.25), SC["S2"] + 1.0, 0.12, 0.4)
place(sfx, chirp(3, 3400, seed=11), SC["S2"] + 1.8, 0.06, -0.5)
place(sfx, chirp(2, 3800, seed=12), SC["S2"] + 3.3, 0.05, 0.5)
place(sfx, charge(0.9) * 0.5 + magic(0.9) * 0.6, SC["S2"] + 1.75, 0.16)
place(sfx, sparkle(1.0, 2), SC["S2"] + 2.4, 0.12)
place(sfx, magic(0.6), W(2, 9), 0.1, -0.5)
place(sfx, whoosh(0.5, 400, 2500), W(2, 11), 0.18, -0.4)
place(sfx, sparkle(1.0, 3), W(2, 14), 0.18, 0.4)
place(sfx, paper(0.4), W(3, 0) - 0.15, 0.28)
place(sfx, sparkle(1.2, 4), W(3, 1), 0.15)

# --- S3: city ambience with a horn, then the impact on "the problem", paper objects shifting
sfx += mono_to_st(city(SC["S3"], W(5, 3) + 0.6, 0.06))
sfx += mono_to_st(wind(SC["S3"], SC["S4"], 0.035, 6))
place(sfx, horn(0.3), SC["S3"] + 0.6, 0.05, 0.6)
place(sfx, horn(0.25), SC["S3"] + 1.0, 0.04, -0.6)
place(sfx, riser(0.9), W(5, 0) - 0.3, 0.2)
place(sfx, boom(2.0, 40), W(5, 3), 0.95)
place(sfx, whoosh(0.5, 300, 4000), W(5, 3) - 0.15, 0.3)
for k in range(3):
    place(sfx, paper(0.3), W(5, 3) + 0.3 + k * 0.2, 0.22, [-0.4, 0.4, 0][k])
place(sfx, whoosh(0.6, 300, 2500), W(6, 0) - 0.4, 0.25)
place(sfx, charge(0.6), W(6, 3), 0.08)                          # the "needed" bar shoots up
place(sfx, charge(0.3), W(6, 6), 0.06)                          # the tiny "skin" bar

# --- S4: "Why?", leaves rustling, the magnifier, the meter charging then stopping, burning, the plate
place(sfx, whoosh(0.5, 300, 3500), SC["S4"] - 0.05, 0.3)
place(sfx, rustle(0.8), W(8, 0), 0.1, -0.3)
place(sfx, magic(0.7), W(8, 2), 0.1, 0.4)
place(sfx, paper(0.35), W(9, 0) - 0.3, 0.28)
place(sfx, charge(1.4), W(9, 0) + 0.1, 0.12)
place(sfx, charge(0.9, up=False), W(9, 2) + 0.35, 0.12)          # descending tone: the meter stops
place(sfx, whoosh(0.8, 200, 2200), W(9, 3), 0.25)               # the comparison
for k in range(2):
    place(sfx, paper(0.25), W(9, 9) + k * 0.2, 0.22, [-0.3, 0.3][k])
fire = bp(rng.standard_normal(int(2.2 * SR)), 300, 3000) * (rng.random(int(2.2 * SR)) > 0.7)
place(sfx, fire * np.sin(np.linspace(0, np.pi, len(fire))), W(9, 12), 0.08)
place(sfx, boom(1.0, 70), W(9, 12) + 0.1, 0.3)
place(sfx, charge(1.0, up=False), W(9, 13), 0.1)
place(sfx, paper(0.35), W(9, 14) + 0.1, 0.25)

# --- S5: clouds roll in, low-energy "wah-wah", running to the food, the split screen
place(sfx, whoosh(1.2, 150, 1500), SC["S5"] + 0.1, 0.35)
sfx += mono_to_st(wind(SC["S5"], W(10, 7), 0.05, 7))
place(sfx, wahwah(), SC["S5"] + 1.0, 0.11)
for k in range(5):
    place(sfx, thud(160, 0.15), W(10, 5) + k * 0.12, 0.08, [-0.3, 0.3][k % 2])
place(sfx, charge(0.8), W(10, 8), 0.07)
place(sfx, paper(0.45), W(11, 0) - 0.25, 0.3)
place(sfx, sparkle(1.0, 5), W(11, 0) + 0.2, 0.12, -0.5)
place(sfx, paper(0.35), W(11, 6), 0.25)

# --- S6: gentle birds, the wink sparkle, the book folding shut, the end-card chime
place(sfx, paper(0.4), SC["S6"] - 0.1, 0.28)
place(sfx, chirp(2, 3200, seed=41), SC["S6"] + 0.3, 0.05, 0.4)
place(sfx, sparkle(0.6, 6), W(12, 3) - 0.1, 0.16, 0.5)
place(sfx, whoosh(0.9, 150, 1500), W(12, 3) + 0.6, 0.28)
place(sfx, paper(0.8), W(13, 0) - 0.1, 0.3)
place(sfx, thud(80, 0.5), W(13, 0) + 0.45, 0.3)
for i, m in enumerate([81, 86, 88, 93]):
    n = np.arange(int(2.5 * SR)) / SR
    place(sfx, np.sin(2 * np.pi * hz(m) * n) * np.exp(-n * 1.6) * (1 - np.exp(-n * 60)), W(13, 0) + 0.85 + i * 0.07, 0.07)
place(sfx, sparkle(1.4, 7), W(13, 0) + 1.0, 0.1)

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
