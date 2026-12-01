#!/usr/bin/env python3
"""
WhatIfWired Ep.08 — procedural score + sound effects, mixed under the Kokoro narration.
Three separate layers, all synthesised here with NumPy/SciPy (no samples, royalty-free):
  1. voice   public/voiceover.wav
  2. music   mysterious -> energetic -> dark -> tense -> futuristic suspense -> hopeful -> mysterious -> uplifting climax  -> public/music.wav
  3. sfx     alarm, countdown, notifications, cash register, coins, projector,
             doors, factory shutdown, trucks, crowds, news stings, glitches, declines   -> public/sfx.wav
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

def pluck(m, dur=0.5):
    n = np.arange(int(dur * SR)) / SR
    ph = 2 * np.pi * hz(m) * n
    return (np.sin(ph) + 0.3 * np.sin(2 * ph)) * np.exp(-n * 7) * np.minimum(1, n / 0.004)

def addm(sig, at, g=1.0):
    i0 = int(at * SR); j = min(N, i0 + len(sig))
    if j > i0: music[i0:j] += sig[: j - i0] * g

music = np.zeros(N)
nb = np.arange(int(0.3 * SR)) / SR
beat = np.exp(-nb * 14) * np.sin(2 * np.pi * 50 * nb)
hat = hp(rng.standard_normal(int(0.05 * SR)), 6000) * np.exp(-np.arange(int(0.05 * SR)) / SR * 80)
snap = bp(rng.standard_normal(int(0.12 * SR)), 1200, 4000) * np.exp(-np.arange(int(0.12 * SR)) / SR * 40)
def groove(a, b, step, seq, g_pl, g_beat, every=2, dur=0.3):
    bt, k = a, 0
    while bt < b - 0.05:
        addm(pluck(seq[k % len(seq)], dur), bt, g_pl)
        if k % every == 0: addm(beat, bt, g_beat)
        bt += step; k += 1
S = SC
# S1: mysterious and suspenseful — low C minor pad, a ticking pulse; lifts on "Sounds amazing"
music += pad([24, 36, 43, 48, 51], 0.0, W(4, 0) + 0.2, 0.085, 800, 0.8, 0.4, 0.08)
bt = 0.2
while bt < W(2, 0):
    addm(pluck(84, 0.12), bt, 0.02); bt += 0.5
addm(stab(36, 1.4), 64 / 30, 0.14)
music += pad([48, 55, 60, 63], W(2, 0), W(4, 0), 0.03, 2400, 0.8, 0.3, 0.3)
music += pad([36, 48, 52, 55, 60], W(4, 0) - 0.1, S["S2"] + 0.3, 0.07, 2000, 0.3, 0.3, 0.2)
# S2: energetic and exciting — C major groove, bouncing plucks, claps
music += pad([36, 48, 52, 55, 60], S["S2"] - 0.1, S["S3"] + 0.2, 0.07, 2200, 0.3, 0.4, 0.25)
groove(S["S2"], S["S3"] - 0.4, 0.24, [72, 76, 79, 84, 79, 76, 81, 79], 0.05, 0.38)
bt, k = S["S2"], 0
while bt < S["S3"] - 0.4:
    if k % 4 == 2: addm(snap, bt, 0.13)
    addm(hat, bt + 0.12, 0.07); bt += 0.24; k += 1
# S3: darker — A minor, slow and hollow
music += pad([33, 45, 48, 52], S["S3"] - 0.1, S["S4"] + 0.3, 0.08, 900, 0.4, 0.4, 0.1)
for i, m in enumerate([69, 67, 64, 65, 64, 60]):
    addm(pluck(m, 1.4), S["S3"] + 0.5 + i * 2.2, 0.04)
# S4: tense — D minor ostinato and drums, building; a riser into the hook, then a held drone in the pause
music += pad([26, 38, 45, 50, 53], S["S4"] - 0.1, W(22, 0), 0.075, 1000, 0.3, 0.3, 0.2)
bt, k = S["S4"], 0
build = lambda x: (x - S["S4"]) / (W(22, 0) - S["S4"])
while bt < W(22, 0) - 0.1:
    addm(stab([50, 50, 53, 50, 57, 50, 53, 52][k % 8], 0.16), bt, 0.05 + 0.02 * build(bt))
    if k % 4 == 0: addm(beat, bt, 0.45)
    bt += 0.21; k += 1
music += pad([26, 38, 44], W(22, 0) - 0.1, S["S5"] + 0.2, 0.08, 500, 0.3, 0.3, 0.05)
music += pad([74, 75], W(22, 2), S["S5"] + 0.1, 0.02, 3000, 0.4, 0.2, 3.0)
# S5: futuristic suspense — synth arpeggio in E minor, a sudden drop on "freezes"
music += pad([28, 40, 47, 52, 55], S["S5"] - 0.1, W(25, 4), 0.07, 1400, 0.3, 0.05, 0.15)
groove(S["S5"], W(25, 4), 0.19, [64, 67, 71, 76, 71, 67], 0.04, 0.3, every=4, dur=0.22)
music += pad([28, 35, 40], W(25, 4) + 0.6, S["S6"] + 0.3, 0.07, 600, 0.8, 0.5, 0.06)
# S6: hopeful — F major, warm plucks rising
music += pad([41, 48, 53, 57, 60], S["S6"] - 0.2, S["S7"] + 0.3, 0.08, 1700, 0.8, 0.5, 0.1)
groove(S["S6"] + 1.0, S["S7"] - 0.3, 0.32, [65, 69, 72, 77, 72, 69], 0.045, 0.25, every=4, dur=0.5)
music += pad([69, 72, 77], W(29, 0), S["S7"] + 0.3, 0.03, 2600, 1.2, 0.4)
# S7: mysterious and cinematic — low B♭ minor drone, bell-like plucks, an impact on "final twist"
music += pad([34, 46, 49, 53], S["S7"] - 0.1, S["S8"] + 0.3, 0.08, 900, 0.3, 0.4, 0.08)
for i, m in enumerate([77, 73, 70, 72, 73, 70, 68, 65]):
    addm(pluck(m, 1.6), W(30, 4) + 0.3 + i * 1.6, 0.04)
addm(stab(34, 1.6), W(30, 4), 0.14)
# S8: uplifting cinematic climax — C → G → Am → F, then a final branded sting
for i, ch in enumerate([[36, 48, 55, 60, 64], [43, 50, 55, 59, 62], [45, 52, 57, 60, 64], [41, 48, 53, 57, 60]]):
    a = S["S8"] - 0.1 + i * 2.2
    music += pad(ch, a, a + 2.6, 0.08, 2200, 0.3, 0.5, 0.1)
music += pad([36, 48, 55, 60, 64, 67], S["S8"] + 8.6, END, 0.085, 2400, 0.3, 1.8, 0.08)
groove(S["S8"], W(36, 3), 0.3, [72, 76, 79, 84], 0.04, 0.28, every=2, dur=0.5)
for i, m in enumerate([72, 79, 84, 88]):
    addm(pluck(m, 1.6), W(36, 3) + 0.75 + i * 0.09, 0.06)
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

def crowd(a, b, g, seed=3, excite=0.0):
    r = np.random.default_rng(seed)
    x = r.standard_normal(N)
    babble = sum(bp(x, f, f * 1.6) * (0.5 + 0.5 * np.sin(2 * np.pi * (2.5 + i * 0.9) * t + i)) for i, f in enumerate((350, 520, 800, 1200)))
    return lp(babble, 2600) * (1 + excite * 0.6 * np.sin(2 * np.pi * 1.3 * t)) * env(a, b, 0.4, 0.5) * g

def train(a, b, g):
    clack = np.zeros(N)
    tt = a
    while tt < b:
        for off in (0.0, 0.09):
            place_mono(clack, thud(160, 0.07), tt + off)
        tt += 0.42
    rumble = lp(rng.standard_normal(N), 120) * 0.8
    return (clack + rumble) * env(a, b, 0.6, 0.8) * g

def place_mono(buf, sig, at):
    i0 = int(at * SR); j = min(N, i0 + len(sig))
    if j > i0: buf[i0:j] += sig[: j - i0]

def chime(seq, at, g, step=0.18):
    for i, m in enumerate(seq):
        n = np.arange(int(1.4 * SR)) / SR
        place(sfx, np.sin(2 * np.pi * hz(m) * n) * np.exp(-n * 3) * (1 - np.exp(-n * 80)), at + i * step, g)

def power_down(dur=1.2, f0=220):
    n = np.arange(int(dur * SR)) / SR
    f = f0 * np.exp(-n * 2.2)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return lp(np.sign(np.sin(ph)) * 0.5 + np.sin(ph), 1500) * np.exp(-n * 1.5) * np.minimum(1, n / 0.01)

def error_buzz(dur=0.35):
    n = np.arange(int(dur * SR)) / SR
    return lp(np.sign(np.sin(2 * np.pi * 110 * n)), 1200) * 0.5 * np.minimum(1, n / 0.01) * np.minimum(1, (dur - n) / 0.03)

def pulse(dur=0.6, f0=80):
    n = np.arange(int(dur * SR)) / SR
    return (np.sin(2 * np.pi * f0 * n) + 0.4 * np.sin(2 * np.pi * f0 * 6 * n) * np.exp(-n * 20)) * np.exp(-n * 5)

def bell(dur=1.6, f0=880):
    n = np.arange(int(dur * SR)) / SR
    parts = [(1.0, 1.0), (2.76, 0.5), (5.4, 0.3), (8.9, 0.15)]
    s = sum(a * np.sin(2 * np.pi * f0 * r * n) * np.exp(-n * (2 + r)) for r, a in parts)
    return s * (0.7 + 0.3 * np.sin(2 * np.pi * 14 * n)) * np.minimum(1, n / 0.003)

def school_bell(dur=1.4):
    out = np.zeros(int(dur * SR))
    for k in range(int(dur / 0.07)):
        b = bell(0.4, 1250) * 0.5
        i0 = int(k * 0.07 * SR); j = min(len(out), i0 + len(b)); out[i0:j] += b[: j - i0]
    return out * np.minimum(1, (dur - np.arange(len(out)) / SR) / 0.3)

def scribble(dur=0.8, seed=0):
    r = np.random.default_rng(seed)
    n = np.arange(int(dur * SR)) / SR
    x = bp(r.standard_normal(len(n)), 1500, 6000)
    zig = np.abs(np.sin(2 * np.pi * (7 + 2 * r.random()) * n)) ** 0.6
    return x * zig * np.minimum(1, n / 0.02) * np.minimum(1, (dur - n) / 0.05)

def notify(f1=1318, f2=1760):
    n = np.arange(int(0.5 * SR)) / SR
    a = np.sin(2 * np.pi * f1 * n) * np.exp(-n * 9) * (n < 0.12)
    b = np.sin(2 * np.pi * f2 * n) * np.exp(-(n - 0.12).clip(0) * 7) * (n >= 0.12)
    return (a + b) * 0.6

def activate(dur=1.0):
    n = np.arange(int(dur * SR)) / SR
    f = 300 * (1 + 4 * n / dur)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * 0.5 + np.sin(3 * ph) * 0.15) * np.minimum(1, n / 0.05) * np.exp(-((n - dur * 0.7) ** 2) * 6)

def kids_far(a, b, g):
    x = rng.standard_normal(N)
    s = bp(x, 700, 2400) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 1.7 * t)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.37 * t)))
    return lp(s, 3000) * env(a, b, 0.8, 0.8) * g

def alarm(dur=1.2):
    n = np.arange(int(dur * SR)) / SR
    on = (np.floor(n * 8) % 2 == 0)
    return np.sign(np.sin(2 * np.pi * 1760 * n)) * 0.3 * on * np.minimum(1, (dur - n) / 0.05)

def register(dur=0.9):
    n = np.arange(int(dur * SR)) / SR
    clack = hp(rng.standard_normal(len(n)), 2000) * np.exp(-n * 60) * 0.8
    ding = bell(dur, 2350) * 0.8
    return clack + ding

def coin(seed=0):
    r = np.random.default_rng(seed)
    out = np.zeros(int(0.7 * SR))
    t0 = 0.0
    for k in range(4):
        n = np.arange(int(0.25 * SR)) / SR
        b = (np.sin(2 * np.pi * (3200 + 600 * r.random()) * n) + 0.5 * np.sin(2 * np.pi * 5300 * n)) * np.exp(-n * 30) * (0.8 ** k)
        i0 = int(t0 * SR); j = min(len(out), i0 + len(b)); out[i0:j] += b[: j - i0]
        t0 += 0.12 * (0.7 ** k)
    return out * 0.5

def door(dur=0.6):
    return thud(90, 0.5) * 0.9 + np.concatenate([np.zeros(int(0.12 * SR)), hp(rng.standard_normal(int(0.08 * SR)), 1500) * np.exp(-np.arange(int(0.08 * SR)) / SR * 50) * 0.5, np.zeros(int(0.4 * SR))])[: int(0.5 * SR)]

def decline():
    n = np.arange(int(0.6 * SR)) / SR
    a = np.sign(np.sin(2 * np.pi * 330 * n)) * (n < 0.18)
    b = np.sign(np.sin(2 * np.pi * 220 * n)) * (n >= 0.22) * (n < 0.5)
    return lp(a + b, 2000) * 0.35

def news_sting():
    out = np.zeros(int(1.2 * SR))
    for i, m in enumerate([76, 79, 84]):
        b = bell(0.6, hz(m)) * 0.5
        i0 = int(i * 0.14 * SR); out[i0:i0 + len(b)] += b[: len(out) - i0]
    return out

def projector(a, b, g):
    clicks = np.zeros(N)
    tt = a
    while tt < b:
        place_mono(clicks, hp(rng.standard_normal(int(0.012 * SR)), 2500) * np.exp(-np.arange(int(0.012 * SR)) / SR * 300), tt)
        tt += 1 / 24
    hiss = hp(rng.standard_normal(N), 3000) * 0.15
    return (clicks + hiss) * env(a, b, 0.3, 0.3) * g

def engine_stop(dur=1.6, f0=42):
    n = np.arange(int(dur * SR)) / SR
    f = f0 * np.maximum(0.2, 1 - n / dur)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return lp(np.sign(np.sin(ph)) * 0.4 + np.sin(ph * 2) * 0.3, 600) * (1 - n / dur)

def engine_start(dur=1.6, f0=40):
    n = np.arange(int(dur * SR)) / SR
    f = f0 * (0.4 + 0.6 * np.minimum(1, n / (dur * 0.6)))
    ph = 2 * np.pi * np.cumsum(f) / SR
    return lp(np.sign(np.sin(ph)) * 0.4 + np.sin(ph * 2) * 0.3, 700) * np.minimum(1, n / 0.1)

# --- ambience beds: the projector under newsreel-heavy scenes, crowds
for a, b in [(0, 2.3), (W(0, 14) - 0.3, W(2, 0)), (S["S3"], S["S5"]), (S["S6"], W(27, 0)), (S["S7"], S["S8"] + 3.0), (W(36, 3) + 0.6, END)]:
    sfx += mono_to_st(projector(a, b, 0.05))

# --- S1: rumble, countdown beeps, alarm, collapsing balances, notifications, the deep impact on "untouched"
sfx += mono_to_st(hum(0.0, W(2, 0), 0.05, 36))
for k in range(4):
    place(sfx, beep(1400 if k < 3 else 700, 0.12 if k < 3 else 0.5), 26 / 30 + k * 0.4, 0.1)
place(sfx, boom(1.4, 44), 64 / 30, 0.5)
place(sfx, whoosh(0.8, 3000, 200), W(0, 7) - 0.3, 0.3)
for k in range(12):
    place(sfx, beep(900 - k * 40, 0.06), W(0, 7) + k * 0.2, 0.05, float(np.sin(k)) * 0.5)
sfx += mono_to_st(crowd(W(0, 14) - 0.2, W(1, 0), 0.05, 3, excite=1.0))
place(sfx, alarm(1.2), W(1, 0) - 0.2, 0.08, 0.4)
place(sfx, notify(), W(1, 1), 0.12)
place(sfx, notify(1568, 2093), W(2, 0) + 0.2, 0.1)
place(sfx, riser(1.0), W(2, 4) - 1.0, 0.2)
place(sfx, boom(2.2, 36), W(2, 4), 0.85)
place(sfx, thud(55, 0.8), W(2, 4), 0.4)
for k in range(6):
    place(sfx, ping(1600 + 150 * k, 0.4), W(3, 0) + 0.3 + k * 0.3, 0.05, [-0.4, 0.4][k % 2])
place(sfx, register(), W(4, 1), 0.2)
place(sfx, sparkle(1.0, 1), W(4, 2), 0.15)

# --- S2: cash registers, coins, celebration, whooshes between luxury visuals
place(sfx, whoosh(0.6, 400, 4000), S["S2"] - 0.2, 0.25)
for k in range(3):
    place(sfx, coin(k), W(5, 1) + k * 0.6, 0.18, [-0.4, 0.4, 0][k])
place(sfx, power_down(1.0, 500), W(6, 4), 0.12)
for k in range(5):
    place(sfx, beep(500 - k * 60, 0.08), W(6, 5) + k * 0.1, 0.05)
place(sfx, notify(), W(7, 4), 0.1)
place(sfx, notify(1397, 1865), W(7, 7), 0.1)
place(sfx, register(), W(8, 0), 0.25)
place(sfx, boom(1.0, 60), W(8, 1), 0.3)
sfx += mono_to_st(crowd(W(8, 0), W(9, 3), 0.05, 4, excite=2.0))
for i, w in enumerate([4, 6, 9, 11]):
    place(sfx, whoosh(0.4, 600, 6000), W(9, w) - 0.1, 0.25, [-0.5, 0.5][i % 2])
    place(sfx, coin(10 + i), W(9, w) + 0.1, 0.12)
place(sfx, engine_start(1.0, 60), W(9, 4), 0.08)

# --- S3: the street, a door closing, shutters, an empty shop, a register error, a low impact
place(sfx, whoosh(0.5, 300, 2500), S["S3"] - 0.2, 0.2)
sfx += mono_to_st(wind(S["S3"], W(15, 0), 0.04, 3))
place(sfx, door(), W(11, 4), 0.4)
place(sfx, whoosh(0.7, 2500, 300), W(11, 4) + 0.1, 0.15)
place(sfx, door(), W(12, 2) + 0.2, 0.25)
place(sfx, decline(), W(13, 2), 0.18)
place(sfx, boom(1.4, 44), W(14, 0), 0.45)
for k in range(3):
    place(sfx, whoosh(0.4, 500, 4000), W(15, [4, 5, 8][k]) - 0.1, 0.18)
place(sfx, power_down(1.2, 300), W(15, 12), 0.15)

# --- S4: factory shutdown, a truck engine stopping, doors, low hits, a riser into the hook, then silence
place(sfx, power_down(1.6, 200), W(16, 1), 0.25)
place(sfx, thud(60, 0.7), W(16, 2), 0.35)
place(sfx, engine_stop(1.8), W(17, 0) + 0.2, 0.3)
place(sfx, decline(), W(17, 3), 0.12)
place(sfx, door(), W(18, 3), 0.3)
sfx += mono_to_st(wind(W(19, 0), W(20, 0), 0.05, 7))
for w in (1, 4):
    place(sfx, boom(1.2, 46), W(20, w), 0.35)
place(sfx, register(), W(20, 8), 0.15)
place(sfx, decline(), W(20, 9), 0.12)
place(sfx, boom(1.8, 38), W(21, 7), 0.6)
place(sfx, paper(0.6), W(21, 7) - 0.3, 0.2)
place(sfx, riser(1.6), W(22, 6) - 1.2, 0.25)
place(sfx, boom(2.4, 32), W(22, 6) + 0.4, 0.8)

# --- S5: futuristic interface sounds, glitches, the transaction failure, a musical drop
for k in range(14):
    place(sfx, beep(1800 + 300 * (k % 4), 0.05), S["S5"] + 0.2 + k * 0.25, 0.05, float(np.sin(k * 1.3)) * 0.5)
place(sfx, activate(0.8), S["S5"] - 0.1, 0.12)
for k in range(4):
    place(sfx, magic(0.8), W(24, 0) - 0.5 + k * 0.9, 0.06, [-0.4, 0.4][k % 2])
for k in range(3):
    place(sfx, error_buzz(0.2), W(25, 4) + k * 0.24, 0.14)
place(sfx, decline(), W(25, 4) + 0.8, 0.22)
place(sfx, boom(1.6, 40), W(25, 4), 0.55)
place(sfx, power_down(1.2, 600), W(25, 7), 0.12)

# --- S6: gentle crowd, trucks starting, factories humming back, warm sparkles
sfx += mono_to_st(crowd(S["S6"] + 0.2, W(27, 0), 0.04, 9, excite=0.3))
place(sfx, sparkle(1.0, 3), W(27, 2), 0.14)
for i, w in enumerate([5, 7, 9, 12]):
    place(sfx, coin(20 + i), W(27, w), 0.1)
    place(sfx, ping(1300 + 200 * i, 0.5), W(27, w) + 0.1, 0.06)
place(sfx, engine_start(1.6), W(27, 8) - 0.1, 0.18)
sfx += mono_to_st(hum(W(27, 7), S["S7"], 0.03, 55))
place(sfx, magic(1.2), W(29, 7) - 0.2, 0.18)
place(sfx, sparkle(1.2, 4), W(29, 7), 0.18)

# --- S7: recovery bustle, the news broadcast transition, a headline impact, interface redesign sounds
sfx += mono_to_st(city(S["S7"], W(31, 0), 0.05))
place(sfx, engine_start(1.2, 50), S["S7"] + 0.4, 0.08)
place(sfx, news_sting(), W(30, 3) - 0.6, 0.12)
place(sfx, boom(1.8, 40), W(30, 4), 0.55)
place(sfx, whoosh(0.6, 300, 3000), W(30, 4) - 0.2, 0.25)
place(sfx, paper(0.6), W(31, 0) - 0.2, 0.2)
for k in range(10):
    place(sfx, beep(1500 + 200 * (k % 3), 0.05), W(31, 7) + k * 0.2, 0.05, float(np.sin(k)) * 0.5)
place(sfx, activate(1.0), W(32, 4), 0.1)
for k in range(2):
    place(sfx, error_buzz(0.12), W(33, 5) + k * 0.2, 0.08)

# --- S8: the rooftop wind and distant city, the freeze-frame impact, the branded sting
sfx += mono_to_st(wind(S["S8"], END - 0.5, 0.04, 8))
sfx += mono_to_st(city(S["S8"], W(34, 7), 0.04))
place(sfx, whoosh(1.0, 200, 2500), S["S8"] - 0.2, 0.2)
place(sfx, boom(1.8, 44), W(34, 7) - 2 / 30, 0.55)
place(sfx, thud(70, 0.5), W(36, 0) - 0.05, 0.3)
place(sfx, news_sting(), W(36, 3) + 0.7, 0.14)
place(sfx, sparkle(1.4, 7), W(36, 3) + 0.8, 0.14)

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
