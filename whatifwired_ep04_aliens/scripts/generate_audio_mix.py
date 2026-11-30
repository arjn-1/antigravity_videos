#!/usr/bin/env python3
"""
WhatIfWired Ep.04 — procedural score + sound effects, mixed under the Kokoro narration.
Three separate layers, all synthesised here with NumPy/SciPy (no samples, royalty-free):
  1. voice   public/voiceover.wav
  2. music   deep mystery -> panic -> quiet mystery -> build -> dark -> epic  -> public/music.wav
  3. sfx     space ambience, engines, sirens, helicopter, alien signals, beam,
             radar, beeps, shield, transmission, impacts, whooshes, paper   -> public/sfx.wav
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

def stab(m, dur=0.22):
    n = np.arange(int(dur * SR)) / SR
    ph = 2 * np.pi * hz(m) * n
    return lp(sum(np.sin(h * ph) / h for h in range(1, 9)), 2400) * np.exp(-n * 9)

def addm(sig, at, g=1.0):
    i0 = int(at * SR); j = min(N, i0 + len(sig))
    if j > i0: music[i0:j] += sig[: j - i0] * g

music = np.zeros(N)
beat = np.exp(-np.arange(int(0.3 * SR)) / SR * 14) * np.sin(2 * np.pi * 48 * np.arange(int(0.3 * SR)) / SR)
# S1: deep, slow, mysterious (C minor with a low pedal)
music += pad([24, 36, 43, 48, 51], 0.0, SC["S2"] + 0.5, 0.1, 700, 0.8, 0.8, 0.07)
music += pad([63, 67], W(1, 7) - 0.5, SC["S2"] + 0.5, 0.03, 2200, 1.0, 0.5)
# S2: suspenseful "orchestral" — minor strings with a driving staccato ostinato and a drum
music += pad([38, 45, 50, 53, 57], SC["S2"] - 0.2, SC["S3"] + 0.3, 0.085, 1300, 0.4, 0.4, 0.3)
bt, k = SC["S2"], 0
seq = [50, 50, 53, 50, 55, 50, 53, 52]
while bt < SC["S3"] - 0.1:
    addm(stab(seq[k % 8]), bt, 0.07)
    if k % 4 == 0: addm(beat, bt, 0.5)
    bt += 0.2; k += 1
# S3: quieter and more mysterious; a pause before the question
music += pad([41, 48, 56, 60], SC["S3"], W(6, 0) - 0.15, 0.06, 1000, 0.6, 0.3, 0.1)
music += pad([41, 48, 56, 61], W(6, 0) + 0.1, SC["S4"] + 0.3, 0.06, 1100, 0.6, 0.4, 0.1)
# S4: powerful build — rising pads, quickening drums
build = np.clip((t - SC["S4"]) / (SC["S5"] - SC["S4"]), 0, 1)
music += pad([36, 43, 48, 51, 55], SC["S4"] - 0.2, SC["S5"] + 0.4, 0.07, 1200, 0.6, 0.6) * (0.7 + 0.7 * build)
music += pad([67, 70, 75], SC["S4"] + 2.0, SC["S5"] + 0.4, 0.03, 2500, 2.5, 0.5) * build
bt = SC["S4"] + 0.2
while bt < SC["S5"] - 0.2:
    addm(beat, bt, 0.45); bt += 0.6 - 0.25 * (bt - SC["S4"]) / (SC["S5"] - SC["S4"])
# S5: dark; drops away before the final line
music += pad([31, 38, 43, 46], SC["S5"] - 0.2, W(11, 0) - 0.1, 0.09, 700, 0.6, 0.3, 0.08)
music += pad([31, 38, 44], W(11, 6) - 0.2, SC["S6"] + 0.3, 0.05, 600, 0.4, 0.5, 0.08)
# S6: epic, open ending (C major -> F lydian shimmer), fading out dramatically
music += pad([36, 43, 48, 52, 55, 62], SC["S6"] - 0.2, END, 0.09, 2000, 0.8, 2.8)
for i, m in enumerate([60, 67, 72, 74, 76, 79]):
    addm(stab(m, 1.2), SC["S6"] + 0.3 + i * 0.5, 0.05)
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

def space(a, b, g):
    x = rng.standard_normal(N)
    d = lp(x, 120) * 2.5 + bp(x, 2000, 6000) * 0.05 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.07 * t))
    return d * env(a, b, 1.5, 1.5) * g

def engine(a, b, g, f0=38):
    s = np.sin(2 * np.pi * f0 * t) + 0.5 * np.sin(2 * np.pi * f0 * 2.01 * t) + 0.3 * np.sign(np.sin(2 * np.pi * f0 * 0.5 * t))
    s = lp(s, 300) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.4 * t)) + lp(rng.standard_normal(N), 90) * 0.6
    return s * env(a, b, 1.0, 1.0) * g

def siren(a, b, g):
    fr = 700 + 350 * np.sin(2 * np.pi * 0.25 * (t - a))
    s = np.sin(2 * np.pi * np.cumsum(fr) / SR)
    return bp(s, 400, 2500) * env(a, b, 0.8, 0.8) * g

def helicopter(a, b, g):
    chop = (np.sin(2 * np.pi * 11 * t) > 0.6).astype(float)
    chop = lp(chop, 60)
    return lp(rng.standard_normal(N), 400) * chop * 3 * env(a, b, 0.8, 0.8) * g

def alien_signal(dur=1.2, seed=0):
    r = np.random.default_rng(seed)
    n = np.arange(int(dur * SR)) / SR
    steps = np.repeat(r.integers(0, 6, int(dur * 12) + 1), int(SR / 12))[: len(n)]
    f = 400 * 2 ** (steps / 6)
    mod = np.sin(2 * np.pi * 37 * n)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR + 2.5 * mod)
    return s * (0.6 + 0.4 * np.sin(2 * np.pi * 6 * n)) * np.minimum(1, n / 0.05) * np.minimum(1, (dur - n) / 0.1)

def beam_snd(dur=1.6):
    n = np.arange(int(dur * SR)) / SR
    s = sum(np.sin(2 * np.pi * (220 * h + 40 * n / dur * h) * n) / h for h in (1, 1.5, 2, 3))
    return s * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * n)) * np.sin(np.pi * n / dur) ** 0.7

def ping(f0=1400, dur=0.5):
    n = np.arange(int(dur * SR)) / SR
    return np.sin(2 * np.pi * f0 * n) * np.exp(-n * 7)

def beep(f0=1800, dur=0.08):
    n = np.arange(int(dur * SR)) / SR
    return np.sign(np.sin(2 * np.pi * f0 * n)) * 0.5 * np.minimum(1, (dur - n) / 0.01)

def hum(a, b, g, f0=55):
    s = np.sin(2 * np.pi * f0 * t) + 0.4 * np.sin(2 * np.pi * f0 * 3 * t) + 0.2 * np.sin(2 * np.pi * f0 * 5.02 * t)
    return s * (0.8 + 0.2 * np.sin(2 * np.pi * 3 * t)) * env(a, b, 0.6, 0.6) * g

# --- S1: space ambience, the ship's engine rumble, whoosh as the fleet appears, impact on the title
sfx += mono_to_st(space(0.0, SC["S2"] + 0.4, 0.16))
sfx += mono_to_st(engine(W(0, 2) - 0.4, SC["S2"] + 0.3, 0.12))
place(sfx, paper(0.4), 0.05, 0.3)
place(sfx, whoosh(1.1, 150, 3500), W(0, 2) - 0.5, 0.45)
place(sfx, boom(2.0, 40), W(0, 4), 0.8)
place(sfx, paper(0.4), W(1, 0) - 0.2, 0.28)
place(sfx, whoosh(1.2, 200, 4500), W(1, 7) - 0.2, 0.5)
for k in range(4):
    place(sfx, whoosh(0.5, 600, 5000), W(1, 9) - 0.1 + k * 0.12, 0.2, [-0.6, 0.6, -0.3, 0.3][k])
place(sfx, boom(1.5, 45), W(1, 9) + 0.15, 0.55)

# --- S2: emergency tones on the TVs, sirens, helicopters, distant ship rumble, running crowds
place(sfx, paper(0.4), SC["S2"] - 0.1, 0.28)
for k in range(3):
    place(sfx, beep(960, 0.25) * 0.6 + beep(1440, 0.25) * 0.4, SC["S2"] + 0.2 + k * 0.45, 0.08)
sfx += mono_to_st(siren(W(3, 0) - 0.3, SC["S3"] + 0.2, 0.09), 0.2)
sfx += mono_to_st(helicopter(W(4, 0) - 0.5, SC["S3"] + 0.2, 0.08), -0.3)
sfx += mono_to_st(engine(W(3, 0), SC["S3"] + 0.2, 0.05, 32))
place(sfx, paper(0.6), W(3, 1), 0.3)                         # the warning sign unfolds
place(sfx, whoosh(0.5, 400, 3000), W(3, 0) - 0.2, 0.22)
for k in range(8):
    place(sfx, thud(180 + 20 * (k % 3), 0.12), W(3, 1) + 0.3 + k * 0.18, 0.06, [-0.5, 0.5][k % 2])
for k in range(6):
    place(sfx, thud(140, 0.15), W(4, 0) + 0.2 + k * 0.3, 0.07)   # boots
place(sfx, boom(1.2, 50), W(4, 13), 0.4)

# --- S3: deep hum, the energy beam, alien signals, a hush before the question, lab beeps
sfx += mono_to_st(hum(SC["S3"], W(6, 0), 0.05))
place(sfx, beam_snd(1.6), SC["S3"] + 0.1, 0.12)
place(sfx, alien_signal(1.4, 1), SC["S3"] + 0.8, 0.07, 0.4)
place(sfx, paper(0.4), W(6, 0) - 0.25, 0.28)
for k in range(10):
    place(sfx, beep(1600 + 200 * (k % 3), 0.06), W(6, 0) + 0.2 + k * 0.32, 0.05, [-0.4, 0.4][k % 2])
place(sfx, alien_signal(1.0, 2), W(6, 4), 0.08, -0.3)
place(sfx, whoosh(0.5, 300, 3000), W(6, 5) - 0.1, 0.22)
place(sfx, boom(0.9, 70), W(6, 5) + 0.05, 0.3)
place(sfx, beam_snd(1.4), W(6, 8), 0.1)

# --- S4: paper folds as flags go, radar pulses, communication beeps, the shield's energy
place(sfx, paper(0.4), SC["S4"] - 0.1, 0.28)
for k in range(4):
    place(sfx, paper(0.3), W(7, 6) + k * 0.12, 0.2, [-0.5, 0.5, -0.2, 0.2][k])
place(sfx, paper(0.45), W(8, 0) - 0.2, 0.28)
rt = W(8, 0)
while rt < W(8, 7):
    place(sfx, ping(1400, 0.5), rt, 0.07); rt += 0.9
for k in range(12):
    place(sfx, beep(2000 + 300 * (k % 4), 0.05), W(8, 2) + k * 0.22, 0.05, float(np.sin(k)) * 0.5)
place(sfx, whoosh(0.8, 200, 2000), W(8, 7) - 0.2, 0.28)
sfx += mono_to_st(hum(W(8, 7), SC["S5"] + 0.2, 0.05, 41))
place(sfx, beam_snd(1.2) * 0.7 + whoosh(1.2, 500, 6000) * 0.5, W(8, 13) - 0.1, 0.2)
place(sfx, boom(1.0, 60), W(8, 17), 0.3)

# --- S5: deep vibration, the fleet stops (impact), the transmission, a lonely wind, the low hit
sfx += mono_to_st(engine(SC["S5"], W(11, 0), 0.09, 30))
place(sfx, boom(1.8, 36), W(9, 2) + 0.15, 0.75)
place(sfx, beam_snd(1.5), W(10, 0), 0.1)
place(sfx, alien_signal(2.0, 5), W(10, 4) - 0.2, 0.09)
sfx += mono_to_st(wind(W(11, 0) - 0.2, W(11, 10), 0.05, 9))
place(sfx, whoosh(0.6, 200, 2500), W(11, 5) - 0.4, 0.25)
place(sfx, boom(2.0, 34), W(11, 5) + 0.05, 0.7)
sfx += mono_to_st(hum(W(11, 10) - 0.3, SC["S6"] + 0.4, 0.04, 49))

# --- S6: soft ship ambience, the deep paper fold of the closing book, the end chime
sfx += mono_to_st(space(SC["S6"], END - 1.0, 0.1))
place(sfx, paper(0.4), SC["S6"] - 0.1, 0.28)
place(sfx, whoosh(1.0, 150, 1500), W(12, 4) + 0.6, 0.3)
place(sfx, paper(0.9), W(13, 0) - 0.1, 0.32)
place(sfx, thud(70, 0.6), W(13, 0) + 0.55, 0.4)
for i, m in enumerate([81, 86, 88, 93]):
    n = np.arange(int(2.5 * SR)) / SR
    place(sfx, np.sin(2 * np.pi * hz(m) * n) * np.exp(-n * 1.6) * (1 - np.exp(-n * 60)), W(13, 0) + 0.85 + i * 0.07, 0.07)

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
mix = np.stack([voice, voice]) * 1.0 + music_st * 0.6 + sfx * 0.7
g = 0.891 / np.abs(mix).max()
wr("music.wav", music_st); wr("sfx.wav", sfx)
wavfile.write(os.path.join(P, "public", "mix.wav"), SR, ((mix * g).T * 32767).astype(np.int16))

# report: loudness of each layer while the narrator speaks vs. not
speak = duck_env > 0.5
def db(x, m): return 20 * np.log10(np.sqrt(np.mean(x[:, m] ** 2)) + 1e-9)
V = np.stack([voice, voice])
print(f"mix.wav {DUR:.2f}s")
print(f"during speech: voice {db(V, speak):.1f} dB, music {db(music_st * 0.6, speak):.1f} dB, sfx {db(sfx * 0.7, speak):.1f} dB")
print(f"between lines: music {db(music_st * 0.6, ~speak):.1f} dB, sfx {db(sfx * 0.7, ~speak):.1f} dB")
