#!/usr/bin/env python3
"""
FictionalEngineer Ep.14 — procedural score + sound effects, mixed under the Kokoro narration.
Three separate layers, all synthesised here with NumPy/SciPy (no samples, royalty-free):
  1. voice   public/voiceover.wav
  2. music   mysterious adventure -> playful marimba/pizzicato -> cat suspense -> creepy insect pizz
             -> tense water drums -> curious science arpeggio -> spider sting -> final theme  -> public/music.wav
  3. sfx     magical shrink, deep impacts, heavy scrapes, giant cat steps, purr + growl, ant footsteps,
             insect buzz, droplets + splashes, bird wings, spider skitter, HUD beeps, whooshes -> public/sfx.wav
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

def harp(m, dur=1.4, bright=1.0):
    n = np.arange(int(dur * SR)) / SR
    ph = 2 * np.pi * hz(m) * n
    s = sum(np.sin(h * ph) * (0.6 ** (h - 1)) * np.exp(-n * (2.2 + h * bright)) for h in range(1, 7))
    return s * np.minimum(1, n / 0.003)
def koto(m, dur=1.2):
    n = np.arange(int(dur * SR)) / SR
    f = hz(m) * (1 + 0.012 * np.exp(-n * 18))
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = sum(np.sin(h * ph) * (0.7 ** (h - 1)) * np.exp(-n * (3 + 1.6 * h)) for h in range(1, 9))
    return s * np.minimum(1, n / 0.002)
def taiko(dur=0.9, f0=62):
    n = np.arange(int(dur * SR)) / SR
    f = f0 * (1 + 0.5 * np.exp(-n * 20))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-n * 5) + lp(rng.standard_normal(len(n)), 400) * np.exp(-n * 25) * 0.6
def gbell(m, dur=2.4):
    n = np.arange(int(dur * SR)) / SR
    f0 = hz(m)
    parts = [(1.0, 1.0), (2.0, 0.35), (3.01, 0.2), (4.16, 0.12), (5.43, 0.08)]
    return sum(a * np.sin(2 * np.pi * f0 * r * n) * np.exp(-n * (1.2 + r * 0.8)) for r, a in parts) * np.minimum(1, n / 0.002)
def reverb(x, wet=0.35):
    from scipy.signal import lfilter
    y = np.zeros_like(x)
    for d, g in [(1557, 0.82), (1617, 0.81), (1491, 0.8), (1422, 0.79), (1277, 0.78), (1356, 0.77)]:
        a = np.zeros(d * 2 + 1); a[0] = 1; a[d * 2] = -g
        y += lfilter([1], a, x)
    y = lp(y, 5000) / 6
    return x * (1 - wet) + y * wet * 2.2

S = SC
def saw(m, dur):
    n = np.arange(int(dur * SR)) / SR
    ph = hz(m) * n
    return lp(2 * (ph - np.floor(ph + 0.5)), 1800) * np.exp(-n * 6) * np.minimum(1, n / 0.003)
def marimba(m, dur=0.5):
    n = np.arange(int(dur * SR)) / SR
    return (np.sin(2 * np.pi * hz(m) * n) + 0.3 * np.sin(2 * np.pi * hz(m) * 4 * n) * np.exp(-n * 30)) * np.exp(-n * 9) * np.minimum(1, n / 0.002)
def pizz(m, dur=0.3):
    n = np.arange(int(dur * SR)) / SR
    return sum(np.sin(2 * np.pi * hz(m) * h * n) * (0.5 ** h) for h in range(1, 5)) * np.exp(-n * 14) * np.minimum(1, n / 0.002)
SHR = W(0, 3) + 0.0
# S1: mysterious adventure → magical shrink → playful bounce
music += pad([38, 50, 57, 62, 64], 0.0, SHR + 0.4, 0.06, 1200, 0.2, 0.3, 0.12)
for i, m in enumerate([74, 76, 81, 79]):
    addm(gbell(m, 1.6), 0.3 + i * 0.4, 0.03)
bt, k = SHR + 0.6, 0
while bt < S["S2"] - 0.2:
    addm(marimba([62, 66, 69, 74, 69, 66, 64, 67][k % 8], 0.4), bt, 0.06)
    if k % 2 == 0: addm(pizz([38, 45][(k // 2) % 2], 0.3), bt, 0.12)
    if k % 4 == 2: addm(beat, bt, 0.22)
    bt += 0.2; k += 1
music += pad([50, 57, 62, 66], SHR + 0.5, S["S2"] + 0.2, 0.04, 2400, 0.3, 0.4, 0.15)
# S2: playful, energetic strength theme
bt, k = S["S2"], 0
while bt < S["S3"] - 0.3:
    addm(marimba([67, 71, 74, 79, 74, 71, 72, 76][k % 8], 0.4), bt, 0.055)
    if k % 2 == 0: addm(pizz([43, 50, 48, 50][(k // 2) % 4], 0.3), bt, 0.14)
    if k % 4 == 0: addm(beat, bt, 0.3)
    if k % 4 == 2: addm(taiko(0.4, 120), bt, 0.12)
    bt += 0.19; k += 1
music += pad([43, 55, 62, 67, 71], S["S2"], S["S3"] + 0.2, 0.045, 2600, 0.2, 0.4, 0.2)
# S3: the house jungle — curious, then suspense as the cat approaches
music += pad([40, 52, 59, 64, 66], S["S3"] - 0.1, W(8, 8), 0.055, 1600, 0.3, 0.5, 0.12)
bt, k = S["S3"], 0
while bt < W(8, 8):
    addm(marimba([64, 66, 71, 76, 71, 66][k % 6], 0.4), bt, 0.045); bt += 0.25; k += 1
music += pad([28, 40, 46, 47], W(8, 8), S["S4"] + 0.2, 0.09, 700, 0.5, 0.4, 0.1)
bt = W(8, 8)
while bt < S["S4"] - 0.3:
    addm(beat, bt, 0.34); addm(beat, bt + 0.2, 0.22); bt += 0.75
# S4: insect world — creepy-playful pizzicato suspense
music += pad([33, 45, 52, 55, 58], S["S4"] - 0.1, S["S5"] + 0.2, 0.06, 1200, 0.3, 0.4, 0.1)
bt, k = S["S4"], 0
while bt < S["S5"] - 0.3:
    addm(pizz([57, 60, 63, 62, 58, 57, 55, 58][k % 8], 0.25), bt, 0.08)
    if k % 4 == 0: addm(beat, bt, 0.24)
    bt += 0.22; k += 1
# S5: tense cinematic water danger
music += pad([26, 38, 45, 50, 51], S["S5"] - 0.1, S["S6"] + 0.3, 0.09, 1000, 0.2, 0.5, 0.12)
bt, k = S["S5"] + 0.2, 0
while bt < S["S6"] - 0.4:
    addm(taiko(0.8, 52), bt, 0.32); addm(saw([50, 53, 57, 58][k % 4], 0.2), bt + 0.25, 0.04)
    bt += 0.5; k += 1
music += pad([62, 65, 69], W(15, 13), S["S6"], 0.03, 3000, 2.0, 0.2, 5.0)
# S6: curious science — clean synth arpeggio
music += pad([45, 57, 64, 69, 72], S["S6"] - 0.2, S["S7"] + 0.3, 0.055, 2600, 0.5, 0.6, 0.12)
bt, k = S["S6"], 0
while bt < S["S7"] - 0.3:
    addm(saw([69, 72, 76, 81, 76, 72][k % 6], 0.16), bt, 0.035); bt += 0.15; k += 1
# S7: proud little theme → spider sting → final question + logo sting
music += pad([38, 50, 57, 62, 66], S["S7"] - 0.1, S["S7"] + 1.3, 0.06, 2200, 0.2, 0.2, 0.1)
for i, m in enumerate([62, 66, 69, 74]):
    addm(marimba(m, 0.5), S["S7"] + 0.1 + i * 0.18, 0.06)
music += pad([27, 39, 45, 46, 51], S["S7"] + 1.2, W(20, 0), 0.1, 900, 0.1, 0.3, 0.2)
music += pad([38, 50, 57, 62, 66, 69], W(20, 0), END, 0.07, 2200, 0.5, 1.6, 0.1)
bt, k = W(20, 0) + 0.2, 0
while bt < END - 2.0:
    addm(marimba([62, 66, 69, 74, 69, 66][k % 6], 0.5), bt, 0.04); bt += 0.3; k += 1
for i, m in enumerate([62, 69, 74, 78, 81]):
    addm(harp(m, 2.4), W(20, 17) + 0.2 + i * 0.09, 0.055)
music = reverb(music, 0.28)
music_st = mono_to_st(music)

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

def bike_bell():
    out = np.zeros(int(0.9 * SR))
    for k in range(2):
        b = bell(0.6, 2600) * 0.6 + bell(0.6, 3480) * 0.3
        i0 = int(k * 0.16 * SR); out[i0:i0 + len(b)] += b[: len(out) - i0]
    return out

def steps(n=6, gap=0.38, seed=0):
    out = np.zeros(int((n * gap + 0.3) * SR))
    for k in range(n):
        s = thud(150 + 30 * (k % 2), 0.09) * 0.7
        s[: int(0.05 * SR)] += hp(rng.standard_normal(int(0.05 * SR)), 2000) * np.exp(-np.arange(int(0.05 * SR)) / SR * 60) * 0.2
        i0 = int(k * gap * SR); out[i0:i0 + len(s)] += s[: len(out) - i0]
    return out

def draw_line(dur=0.6, seed=0):
    r = np.random.default_rng(seed)
    n = np.arange(int(dur * SR)) / SR
    return bp(r.standard_normal(len(n)), 2500, 7000) * (0.6 + 0.4 * np.sin(2 * np.pi * 3 * n)) * np.minimum(1, n / 0.03) * np.minimum(1, (dur - n) / 0.05) * 0.6

def flyby(dur=2.5):
    n = np.arange(int(dur * SR)) / SR
    x = lp(rng.standard_normal(len(n)), 900) + 0.3 * np.sin(2 * np.pi * 110 * n * (1.1 - 0.2 * n / dur))
    return x * np.exp(-((n - dur * 0.5) ** 2) * 2.5)

def traffic(a, b, g):
    x = rng.standard_normal(N)
    rumble = lp(x, 180) * 1.2 + bp(x, 300, 900) * 0.3 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.23 * t))
    return rumble * env(a, b, 0.3, 0.02) * g

def monitor(a, b, g):
    out = np.zeros(N)
    tt = a
    while tt < b:
        n = np.arange(int(0.12 * SR)) / SR
        place_mono(out, np.sin(2 * np.pi * 1000 * n) * np.exp(-n * 25), tt); tt += 1.0
    return out * g


def stream(a, b, g, seed=5, lo=600, hi=4000):
    r = np.random.default_rng(seed)
    x = r.standard_normal(N)
    s = bp(x, lo, hi) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * (1.3 + 0.4 * np.sin(2 * np.pi * 0.2 * t)) * t)))
    gl = (r.random(N) > 0.9993) * r.standard_normal(N)
    s += bp(gl, 1500, 5000) * 3
    return s * env(a, b, 1.0, 1.0) * g
def waterfall(a, b, g, seed=6):
    x = np.random.default_rng(seed).standard_normal(N)
    return (lp(x, 900) * 1.4 + bp(x, 1200, 5000) * 0.35) * env(a, b, 1.2, 1.2) * g
def hiss(dur=0.9):
    n = np.arange(int(dur * SR)) / SR
    return hp(rng.standard_normal(len(n)), 3500) * np.minimum(1, n / 0.08) * np.exp(-np.maximum(0, n - 0.3) * 5)
def slither(dur=1.6):
    n = np.arange(int(dur * SR)) / SR
    x = bp(rng.standard_normal(len(n)), 300, 2200) * (0.5 + 0.5 * np.sin(2 * np.pi * 3.2 * n) ** 2)
    return x * np.sin(np.pi * n / dur)
def glass_hit(dur=1.4):
    n = np.arange(int(dur * SR)) / SR
    s = sum(np.sin(2 * np.pi * f * n) * np.exp(-n * d) for f, d in [(2093, 4), (3136, 5), (4699, 7), (6272, 9), (2637, 4.5)])
    return s * 0.3 + hp(rng.standard_normal(len(n)), 5000) * np.exp(-n * 30) * 0.6
def chimes(dur=1.6, seed=1, lo=86, hi=100):
    r = np.random.default_rng(seed)
    out = np.zeros(int(dur * SR) + int(1.0 * SR))
    for k in range(14):
        b = gbell(int(r.integers(lo, hi)), 0.9)
        i0 = int((k / 14) * dur * SR * 0.7 + r.random() * 0.03 * SR)
        out[i0:i0 + len(b)] += b * (0.5 + 0.5 * r.random())
    return out
def rewind(dur=1.3):
    x = np.concatenate([whoosh(dur * 0.6, 300, 4000), whoosh(dur * 0.4, 500, 5000)])
    n = np.arange(len(x)) / SR
    return x[::-1] * (0.7 + 0.3 * np.sin(2 * np.pi * 18 * n)) + np.sin(2 * np.pi * np.cumsum(900 - 600 * n / dur) / SR) * 0.15 * np.sin(np.pi * n / dur)
def brush(dur=0.7):
    n = np.arange(int(dur * SR)) / SR
    return bp(rng.standard_normal(len(n)), 800, 4500) * np.sin(np.pi * n / dur) ** 1.2 * (0.7 + 0.3 * np.sin(2 * np.pi * 9 * n))
def squish(f0=140):
    return thud(f0, 0.18) * 0.6 + bp(rng.standard_normal(int(0.18 * SR)), 300, 1200) * np.exp(-np.arange(int(0.18 * SR)) / SR * 25) * 0.4
def crack(dur=0.5):
    n = np.arange(int(dur * SR)) / SR
    x = hp(rng.standard_normal(len(n)), 2500) * np.exp(-n * 18)
    for k in range(6):
        i0 = int(rng.random() * 0.3 * SR); x[i0:i0 + 200] += rng.standard_normal(200) * 1.5
    return x
def birds(a, b, g, seed=3, rate=1.6):
    r = np.random.default_rng(seed)
    out = np.zeros((2, N))
    tt = a + r.random()
    while tt < b - 0.6:
        place(out, chirp(int(r.integers(2, 6)), 2600 + 1600 * r.random(), 1.0, int(r.integers(0, 999))), tt, g * (0.5 + 0.5 * r.random()), float(r.uniform(-0.7, 0.7)))
        tt += r.exponential(1 / rate) + 0.15
    return out



def crackle(a, b, g, seed=1, rate=40):
    r = np.random.default_rng(seed)
    x = np.zeros(N)
    i0, i1 = int(a * SR), int(min(b, DUR) * SR)
    n = int((b - a) * rate)
    for k in range(n):
        i = int(r.integers(i0, max(i0 + 1, i1 - 400)))
        x[i:i + 300] += r.standard_normal(300) * np.exp(-np.arange(300) / 60) * r.random()
    return hp(x, 2500) * g
def storm(a, b, g, seed=1):
    x = np.random.default_rng(seed).standard_normal(N)
    m = 0.55 + 0.45 * np.sin(2 * np.pi * (0.13 * t + 0.08 * np.sin(2 * np.pi * 0.05 * t)))
    return (bp(x, 250, 1400) * m + hp(x, 3000) * 0.25 * m) * env(a, b, 1.0, 1.0) * g
def rumble(a, b, g, seed=2):
    x = np.random.default_rng(seed).standard_normal(N)
    return lp(x, 90, 4) * 8 * env(a, b, 1.0, 1.0) * g
def skid(dur=1.0):
    n = np.arange(int(dur * SR)) / SR
    f = 1800 - 900 * n / dur
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.3 * np.sin(np.pi * n / dur) + bp(rng.standard_normal(len(n)), 800, 3000) * 0.6 * np.sin(np.pi * n / dur)
def burst(dur=1.2):
    n = np.arange(int(dur * SR)) / SR
    return hp(rng.standard_normal(len(n)), 1500) * np.exp(-n * 3)
def drop_tone(dur=1.6):
    n = np.arange(int(dur * SR)) / SR
    f = 1200 * np.exp(-n * 1.6)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-n * 0.8)
def tick(): return bp(rng.standard_normal(int(0.03 * SR)), 2000, 6000) * np.exp(-np.arange(int(0.03 * SR)) / SR * 120)
def fridge(a, b, g): return mono_to_st(np.sin(2 * np.pi * 60 * t) * 0.5 + np.sin(2 * np.pi * 120 * t) * 0.25) * env(a, b, 0.3, 0.3) * g
def heater(a, b, g, seed=8):
    x = np.random.default_rng(seed).standard_normal(N)
    return (lp(x, 500) * 1.5 + np.sin(2 * np.pi * 50 * t) * 0.3) * env(a, b, 0.6, 0.6) * g


def creak(dur=1.2, f0=90, seed=1):
    r = np.random.default_rng(seed)
    n = np.arange(int(dur * SR)) / SR
    f = f0 * (1 + 0.25 * np.sin(2 * np.pi * (1.5 + r.random()) * n))
    ph = np.cumsum(f) / SR
    saw_ = 2 * (ph - np.floor(ph + 0.5))
    return bp(saw_, 150, 1800) * np.sin(np.pi * n / dur) ** 0.6 * (0.6 + 0.4 * (r.random(len(n)) > 0.3))
def heavy_step(f0=55):
    return thud(f0, 0.5) * 1.2 + lp(rng.standard_normal(int(0.5 * SR)), 300) * np.exp(-np.arange(int(0.5 * SR)) / SR * 12) * 0.6
def news_sting():
    out = np.zeros(int(1.6 * SR))
    for i, m in enumerate([72, 76, 79, 84]):
        b = gbell(m, 1.2); i0 = int(i * 0.09 * SR); out[i0:i0 + len(b)] += b[: len(out) - i0] * 0.6
    return out
def rev_engine(dur=2.0, f0=40):
    n = np.arange(int(dur * SR)) / SR
    f = f0 * (1 + 0.6 * np.abs(np.sin(2 * np.pi * 1.4 * n)))
    ph = np.cumsum(f) / SR
    return lp(2 * (ph - np.floor(ph + 0.5)), 700) * np.sin(np.pi * n / dur)
def jet(dur=2.5):
    n = np.arange(int(dur * SR)) / SR
    return (bp(rng.standard_normal(len(n)), 800, 5000) * 0.6 + np.sin(2 * np.pi * np.cumsum(2400 - 900 * n / dur) / SR) * 0.15) * np.sin(np.pi * n / dur)
def flaps(n=6, gap=0.14):
    out = np.zeros(int((n * gap + 0.3) * SR))
    for k in range(n):
        x = bp(rng.standard_normal(int(0.08 * SR)), 300, 2500) * np.exp(-np.arange(int(0.08 * SR)) / SR * 40)
        i0 = int(k * gap * SR); out[i0:i0 + len(x)] += x
    return out
def scan_beeps(at, n=4, step=0.12, g=0.12, f0=1800):
    for k in range(n): place(sfx, beep(f0 + 300 * (k % 2), 0.06), at + k * step, g)


def hammer(f0=1800):
    n = np.arange(int(0.25 * SR)) / SR
    return (sum(np.sin(2 * np.pi * f0 * r * n) * np.exp(-n * d) for r, d in [(1, 30), (2.7, 40), (4.1, 55)]) * 0.3 + thud(140, 0.25) * 0.6)
def wallet():
    return np.concatenate([rustle(0.25) * 0.6, np.zeros(int(0.05 * SR)), bp(rng.standard_normal(int(0.04 * SR)), 1500, 5000)])
def plop():
    n = np.arange(int(0.2 * SR)) / SR
    return np.sin(2 * np.pi * np.cumsum(500 - 300 * n / 0.2) / SR) * np.exp(-n * 25)
def splosh():
    n = np.arange(int(0.3 * SR)) / SR
    return bp(rng.standard_normal(len(n)), 400, 2500) * np.exp(-n * 14)
def step_soft(): return thud(160, 0.15) * 0.5
def tech(dur=0.6, f0=900):
    n = np.arange(int(dur * SR)) / SR
    f = f0 * (1 + 0.5 * np.sin(2 * np.pi * 6 * n))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-n * 4)


def shrink_fx(dur=1.0):
    n = np.arange(int(dur * SR)) / SR
    f = 2400 * np.exp(-n * 2.4) + 200
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-n * 1.5) * 0.6 + chimes(dur, 3)[: len(n)] * 0.4
def scrape(dur=0.8):
    n = np.arange(int(dur * SR)) / SR
    return bp(rng.standard_normal(len(n)), 200, 1400) * (0.6 + 0.4 * np.sin(2 * np.pi * 13 * n)) * np.sin(np.pi * n / dur)
def growl(dur=1.6):
    n = np.arange(int(dur * SR)) / SR
    x = lp(rng.standard_normal(len(n)), 400) * (0.5 + 0.5 * np.sin(2 * np.pi * 28 * n)) * 3
    x += np.sin(2 * np.pi * (90 + 20 * np.sin(2 * np.pi * 3 * n)) * n) * 0.4
    return x * np.sin(np.pi * n / dur) ** 0.5
def purr(dur=1.6):
    n = np.arange(int(dur * SR)) / SR
    return lp(rng.standard_normal(len(n)), 300) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 24 * n))) * 2.5 * np.sin(np.pi * n / dur)
def tiny_steps(n=12, gap=0.07):
    out = np.zeros(int((n * gap + 0.1) * SR))
    for k in range(n):
        x = hp(rng.standard_normal(int(0.012 * SR)), 3000) * np.exp(-np.arange(int(0.012 * SR)) / SR * 300)
        i0 = int(k * gap * SR); out[i0:i0 + len(x)] += x
    return out
def insects(a, b, g, seed=4):
    x = np.random.default_rng(seed).standard_normal(N)
    m = 0.5 + 0.5 * np.sin(2 * np.pi * 37 * t) * np.sin(2 * np.pi * 0.3 * t)
    return bp(x, 3500, 7000) * m * env(a, b, 0.8, 0.8) * g
def drop(f0=320):
    n = np.arange(int(0.35 * SR)) / SR
    return np.sin(2 * np.pi * np.cumsum(f0 * (1 + 2 * np.exp(-n * 30))) / SR) * np.exp(-n * 10)
def splash(dur=1.0):
    n = np.arange(int(dur * SR)) / SR
    return bp(rng.standard_normal(len(n)), 600, 6000) * np.exp(-n * 5) + thud(80, dur)[: len(n)] * 0.6
def skitter(dur=1.2):
    out = np.zeros(int(dur * SR)); r = np.random.default_rng(9)
    for k in range(int(dur * 28)):
        x = bp(rng.standard_normal(int(0.02 * SR)), 1500, 6000) * np.exp(-np.arange(int(0.02 * SR)) / SR * 200)
        i0 = int(r.random() * (len(out) - len(x))); out[i0:i0 + len(x)] += x * r.random()
    return out

# --- S1: alarm-free morning, the hop, the magical SHRINK + deep impact, the dive, the giant room
sfx += birds(0.0, SHR, 0.04, 2, 1.2)
place(sfx, rustle(0.5), 0.35, 0.18)
place(sfx, whoosh(0.4, 400, 4000), 0.45, 0.2)
place(sfx, thud(110, 0.3), 0.8, 0.3)
place(sfx, shrink_fx(1.0), SHR - 0.05, 0.35)
place(sfx, boom(1.8, 42), SHR + 0.5, 0.55)
place(sfx, whoosh(1.4, 150, 4000), SHR + 0.7, 0.35)
sfx += mono_to_st(rumble(SHR + 0.5, W(2, 0), 0.06))
place(sfx, boom(1.0, 60), W(0, 9) + 0.3, 0.3)
scan_beeps(W(3, 0) - 0.2, 4, 0.1, 0.12)
place(sfx, activate(1.0), W(3, 0), 0.12)
place(sfx, sparkle(1.0, 4), W(3, 6), 0.14)
place(sfx, whoosh(0.6, 300, 4000), S["S2"] - 0.35, 0.25)
# --- S2: heavy lifts, a toy car shove, the giant coin drop + shield push
place(sfx, scrape(1.0), W(4, 2), 0.3)
place(sfx, thud(70, 0.6), W(4, 3) + 0.4, 0.35)
place(sfx, scrape(1.2), W(4, 9), 0.3)
scan_beeps(W(4, 6), 4, 0.1, 0.1)
place(sfx, glass_hit(0.8), W(5, 8) - 0.2, 0.12)
place(sfx, boom(1.0, 60), W(5, 8) - 0.15, 0.4)
place(sfx, scrape(1.0), W(5, 10), 0.3)
place(sfx, whoosh(0.6, 400, 4000), W(6, 0) - 0.2, 0.2)
place(sfx, thud(90, 0.5), W(6, 4), 0.3)
place(sfx, whoosh(0.6, 300, 4000), S["S3"] - 0.35, 0.25)
# --- S3: carpet jungle ambience, crumbs, the cat: giant paw steps, purr, growl, the dash behind a shoe
sfx += mono_to_st(insects(S["S3"], W(8, 8), 0.015, 3))
place(sfx, rustle(0.8), W(8, 1), 0.2)
place(sfx, thud(150, 0.3), W(8, 5) + 0.2, 0.25)
for k in range(3):
    place(sfx, thud(45, 0.8), W(8, 8) + 0.3 + k * 0.6, 0.45)
place(sfx, purr(1.8), W(9, 0) - 0.4, 0.3)
place(sfx, growl(1.6), W(9, 6), 0.45)
place(sfx, boom(1.2, 45), W(9, 7), 0.3)
for k in range(6):
    place(sfx, step_soft(), W(10, 0) + k * 0.15, 0.2)
place(sfx, whoosh(0.5, 400, 4000), W(10, 3), 0.25)
place(sfx, whoosh(0.6, 300, 4000), S["S4"] - 0.35, 0.25)
# --- S4: insect world — ant footsteps, buzzing ambience, the heavy crumb
sfx += mono_to_st(insects(S["S4"], S["S5"], 0.03, 5))
place(sfx, tiny_steps(16, 0.07), S["S4"] + 0.2, 0.35)
place(sfx, tiny_steps(20, 0.06), W(12, 0), 0.3, 0.4)
place(sfx, tiny_steps(20, 0.06), W(12, 7), 0.3, -0.4)
place(sfx, scrape(0.8), W(12, 3), 0.25)
place(sfx, wahwah(1.0), W(13, 0), 0.12)
place(sfx, whoosh(0.6, 300, 4000), S["S5"] - 0.35, 0.25)
# --- S5: droplets, a big splash, surface-tension tech beeps, a bird's wings overhead
place(sfx, drop(360), W(15, 0), 0.4)
place(sfx, drop(280), W(15, 3), 0.4)
place(sfx, splash(1.0), W(15, 4), 0.35)
scan_beeps(W(15, 5), 4, 0.1, 0.1)
place(sfx, drop(220), W(15, 12), 0.45)
place(sfx, splash(1.4), W(15, 13) + 0.1, 0.5)
place(sfx, boom(1.2, 50), W(15, 13) + 0.1, 0.35)
place(sfx, flaps(8, 0.16), W(15, 17), 0.3)
place(sfx, whoosh(1.0, 200, 2500), W(15, 17), 0.25)
place(sfx, drop(300), W(16, 3), 0.3)
place(sfx, whoosh(0.6, 300, 4000), S["S6"] - 0.35, 0.25)
# --- S6: science — HUD beeps, cube morphs, the soft landing, a chill wind
for w_ in [(17, 3), (18, 1), (18, 5), (18, 14)]:
    scan_beeps(W(*w_), 3, 0.08, 0.1)
place(sfx, tech(0.6, 800), W(17, 3), 0.12)
place(sfx, whoosh(1.2, 300, 3000), W(18, 5), 0.25)
place(sfx, thud(200, 0.2), W(18, 9) + 0.3, 0.2)
sfx += mono_to_st(wind(W(18, 13), S["S7"], 0.05, 7))
# --- S7: proud on the leaf, the spider's shadow, skittering legs, the dash, black cut, the end card
sfx += birds(S["S7"], S["S7"] + 1.4, 0.04, 8, 1.4)
place(sfx, skitter(1.4), S["S7"] + 1.0, 0.35, 0.3)
place(sfx, boom(1.8, 38), S["S7"] + 1.2, 0.5)
place(sfx, creak(1.0, 60, 12), S["S7"] + 1.3, 0.2)
place(sfx, whoosh(0.5, 400, 5000), W(19, 0) + 0.1, 0.3)
for k in range(8):
    place(sfx, step_soft(), W(19, 1) + k * 0.12, 0.2)
place(sfx, glass_hit(1.2), W(20, 0) - 0.1, 0.15)
place(sfx, sparkle(1.2, 30), W(20, 17), 0.14)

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
mix = np.stack([voice, voice]) * 1.0 + music_st * 0.55 + sfx * 0.9
g = 0.891 / np.abs(mix).max()
wr("music.wav", music_st); wr("sfx.wav", sfx)
wavfile.write(os.path.join(P, "public", "mix.wav"), SR, ((mix * g).T * 32767).astype(np.int16))

# report: loudness of each layer while the narrator speaks vs. not
speak = duck_env > 0.5
def db(x, m): return 20 * np.log10(np.sqrt(np.mean(x[:, m] ** 2)) + 1e-9)
V = np.stack([voice, voice])
print(f"mix.wav {DUR:.2f}s")
print(f"during speech: voice {db(V, speak):.1f} dB, music {db(music_st * 0.55, speak):.1f} dB, sfx {db(sfx * 0.9, speak):.1f} dB")
print(f"between lines: music {db(music_st * 0.55, ~speak):.1f} dB, sfx {db(sfx * 0.9, ~speak):.1f} dB")
