#!/usr/bin/env python3
"""
WhatIfWired Ep.01 — procedural score + sound effects, ducked under the Kokoro narration.
Everything is synthesised here with NumPy/SciPy (no samples), so it is royalty-free.
Reads  public/voiceover.wav + src/narration_timing.json
Writes public/mix.wav (48 kHz stereo, 16-bit, peak -1 dBFS)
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
rng = np.random.default_rng(7)
W = lambda li, wi: T["lines"][li]["words"][wi]["s"]
SC = {k: v["start"] for k, v in T["scenes"].items()}


def lp(x, f, o=2): return sosfilt(butter(o, f, "low", fs=SR, output="sos"), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, "high", fs=SR, output="sos"), x)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], "band", fs=SR, output="sos"), x)
def env(a, b, fade_in=0.5, fade_out=0.8):
    e = np.clip((t - a) / max(fade_in, 1e-3), 0, 1) * np.clip((b - t) / max(fade_out, 1e-3), 0, 1)
    return e
def place(buf, sig, at, gain=1.0):
    i = int(at * SR)
    j = min(N, i + len(sig))
    if i < N and j > i:
        buf[i:j] += sig[: j - i] * gain
def hz(m): return 440 * 2 ** ((m - 69) / 12)

# ---------------- music ----------------
music = np.zeros(N)

def pad(notes, a, b, gain, bright=1200, fi=1.0, fo=1.5):
    s = np.zeros(N)
    for k, m in enumerate(notes):
        f = hz(m)
        for d in (-0.12, 0.0, 0.13):  # detuned saw-ish stack
            ph = 2 * np.pi * f * (1 + d / 100) * t + k
            s += (np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.18 * np.sin(3 * ph)) / 3
    s = lp(s, bright) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.15 * t))
    return s * env(a, b, fi, fo) * gain

# A-minor suspense bed through the hook and the dying sea
music += pad([45, 52, 57, 60], 0.0, SC["S3"] + 0.3, 0.10, 900, 0.3, 0.4)
# tension rises: add a minor second cluster as the water drains
music += pad([58, 64], SC["S2"] + 0.8, SC["S3"] + 0.2, 0.05, 1400, 1.5, 0.3)
# S4: darker F-minor colour with a ticking ostinato
music += pad([41, 48, 53, 56], SC["S4"] - 0.2, SC["S5"] + 0.5, 0.10, 1000, 0.6, 1.0)
# S5–S6: open, atmospheric D (sus) with a shimmer for the final Earth shot
music += pad([38, 45, 50, 52, 57], SC["S5"] - 0.3, DUR, 0.09, 1600, 1.2, 2.0)
shimmer = sum(np.sin(2 * np.pi * hz(m) * t) for m in (74, 76, 81, 86)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * t))
music += lp(shimmer, 6000) * env(SC["S5"] + 1, DUR, 2.0, 2.0) * 0.012

# low pulse (heartbeat) from the drain to the mid hook
pulse = np.zeros(N)
beat = np.exp(-np.arange(int(0.25 * SR)) / SR * 18) * np.sin(2 * np.pi * 52 * np.arange(int(0.25 * SR)) / SR)
bt = SC["S2"] + 0.3
while bt < SC["S3"] - 0.3:
    place(pulse, beat, bt, 0.5); place(pulse, beat, bt + 0.22, 0.32)
    bt += 0.95 - 0.25 * (bt - SC["S2"]) / (SC["S3"] - SC["S2"])
music += pulse
# ticking clock ostinato in S4
tick = hp(rng.standard_normal(int(0.03 * SR)), 2500) * np.exp(-np.arange(int(0.03 * SR)) / SR * 140)
tt = SC["S4"] + 0.4
k = 0
while tt < SC["S5"] - 0.2:
    place(music, tick, tt, 0.09 if k % 2 == 0 else 0.05)
    tt += 0.25; k += 1
# soft plucks over the cracked world (S5 part B)
for i, m in enumerate([62, 65, 69, 67, 65, 62]):
    n = np.arange(int(1.2 * SR)) / SR
    place(music, np.sin(2 * np.pi * hz(m) * n) * np.exp(-n * 3.5), W(13, 0) + i * 0.55, 0.05)

# ---------------- sound effects ----------------
sfx = np.zeros(N)
# ocean waves during the opening (filtered noise swells)
waves = lp(rng.standard_normal(N), 900) * (0.55 + 0.45 * np.sin(2 * np.pi * 0.28 * t - 1.5) ** 2)
sfx += waves * env(0.0, W(2, 1) + 0.2, 0.6, 0.35) * 0.16

def whoosh(dur, lo=300, hi=3000, g=1.0):
    n = int(dur * SR)
    x = rng.standard_normal(n)
    e = np.sin(np.linspace(0, np.pi, n)) ** 1.6
    a = lp(x, hi) - lp(x, lo) * 0.6
    return a * e * g

def boom(dur=1.6, f0=58, g=1.0):
    n = np.arange(int(dur * SR)) / SR
    f = f0 * (1 + 0.8 * np.exp(-n * 9))
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-n * 2.6)
    s += lp(rng.standard_normal(len(n)), 180) * np.exp(-n * 6) * 0.5
    return s * g

def paper(dur=0.35, g=1.0):
    n = int(dur * SR)
    x = bp(rng.standard_normal(n), 1200, 7000)
    e = np.exp(-np.arange(n) / SR * 9) * (1 - np.exp(-np.arange(n) / SR * 200))
    crinkle = (rng.random(n) > 0.985) * rng.standard_normal(n) * 2
    return (x + hp(crinkle, 3000)) * e * g

def riser(dur=1.0, g=1.0):
    n = np.arange(int(dur * SR)) / SR
    x = rng.standard_normal(len(n))
    s = hp(x, 1500) * (n / dur) ** 2.5
    s += np.sin(2 * np.pi * np.cumsum(200 + 900 * (n / dur) ** 2) / SR) * (n / dur) ** 3 * 0.3
    return s * g

# oceans peel away: big whoosh + paper tearing
place(sfx, whoosh(1.1, 200, 4000), W(2, 1) - 0.15, 0.55)
place(sfx, boom(1.4, 45), W(2, 1) + 0.05, 0.45)
place(sfx, paper(0.6), W(2, 1), 0.35)
# water drains in S2
place(sfx, whoosh(1.6, 150, 2200), W(3, 2) - 0.2, 0.5)
# creatures land on the dry floor
for i in range(5):
    place(sfx, boom(0.4, 90 + i * 10), W(3, 8) - 0.15 + i * 0.09, 0.18)
# reef collapse rumble
place(sfx, lp(rng.standard_normal(int(1.6 * SR)), 140) * np.exp(-np.arange(int(1.6 * SR)) / SR * 2.2), W(5, 5) - 0.1, 0.6)
# mid hook: riser into a deep impact
place(sfx, riser(0.9), SC["S3"] + 0.25, 0.25)
place(sfx, boom(2.2, 38), W(6, 3) + 0.05, 1.0)
place(sfx, whoosh(0.5, 400, 5000), W(6, 3) - 0.1, 0.3)
# paper pop-ups at scene changes and big title cards
for at in [0.05, SC["S2"] - 0.15, SC["S3"] - 0.1, SC["S4"] - 0.15, SC["S5"] - 0.15, W(13, 0) - 0.2, SC["S6"] - 0.1,
           W(0, 2), W(1, 0), W(1, 2), W(9, 0), W(10, 1), W(13, 1) + 0.4]:
    place(sfx, paper(0.3), at, 0.22)
# water-cycle ring tears
place(sfx, paper(0.7), W(7, 7), 0.4)
# three lonely raindrops
for i in range(3):
    n = np.arange(int(0.12 * SR)) / SR
    place(sfx, np.sin(2 * np.pi * (900 - 2500 * n) * n) * np.exp(-n * 40), W(9, 0) + 1.15 + i * 0.43, 0.15)
# book closes, then a soft glowing chime for the channel card
place(sfx, whoosh(0.8, 200, 1500), SC["S6"] + 1.6, 0.25)
place(sfx, boom(0.8, 70), W(15, 0) - 0.35, 0.3)
for i, m in enumerate([81, 86, 88, 93]):
    n = np.arange(int(2.5 * SR)) / SR
    place(sfx, np.sin(2 * np.pi * hz(m) * n) * np.exp(-n * 1.6) * (1 - np.exp(-n * 60)), W(15, 0) + 0.25 + i * 0.07, 0.07)

# ---------------- voice + ducking ----------------
sr_v, v = wavfile.read(os.path.join(P, "public", "voiceover.wav"))
v = v.astype(np.float64) / 32768.0
v = resample_poly(v, SR, sr_v)
voice = np.zeros(N); voice[: min(N, len(v))] = v[:N]
rms = np.sqrt(np.maximum(lp(voice ** 2, 6), 0))
duck_env = np.clip(rms / 0.03, 0, 1)
duck_env = lp(duck_env, 3)  # smooth attack/release
duck = 1 - 0.62 * np.clip(duck_env, 0, 1)

bed = music * duck + sfx * (1 - 0.35 * np.clip(duck_env, 0, 1))
mixL = voice * 1.0 + bed * 0.9
mixR = voice * 1.0 + bed * 0.9
# gentle stereo width for the bed
side = hp(bed, 200) * 0.12
mixL += side; mixR -= side
out = np.stack([mixL, mixR], 1)
out *= 0.891 / np.abs(out).max()
wavfile.write(os.path.join(P, "public", "mix.wav"), SR, (out * 32767).astype(np.int16))
vp = np.abs(voice).max() * 0.891 / np.abs(np.stack([mixL, mixR])).max()
print(f"mix.wav {DUR:.2f}s, voice peak in mix {20*np.log10(vp):.1f} dBFS")
