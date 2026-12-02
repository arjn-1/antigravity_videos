#!/usr/bin/env python3
"""
FictionalEngineer Ep.15 — procedural score + sound effects, mixed under the Kokoro narration.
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
E = END
def kick(bt, g=0.3): addm(beat, bt, g)
def hats(a, b, step, g=0.05):
    bt = a
    while bt < b - 0.02: addm(hat, bt, g); bt += step
def arp(a, b, step, seq, g, fn=None, dur=0.18):
    bt, k = a, 0
    while bt < b - 0.05:
        addm((fn or saw)(seq[k % len(seq)], dur), bt, g); bt += step; k += 1
def four(a, b, bpm, g=0.28, snapg=0.0):
    st = 60 / bpm; bt, k = a, 0
    while bt < b - 0.05:
        kick(bt, g)
        if snapg and k % 2 == 1: addm(snap, bt, snapg)
        bt += st; k += 1
GTA0 = W(0, 11) + 0.2           # the freeze
FR1 = GTA0 + 1.0
# S1: mysterious electronic atmosphere -> freeze (music cuts) -> boot-up build
music += pad([38, 45, 50, 53, 57], 0.0, GTA0, 0.06, 1400, 0.3, 0.05, 0.12)
arp(1.2, GTA0, 0.24, [62, 65, 69, 72, 69, 65], 0.022)
four(2.4, GTA0, 70, 0.18)
music += pad([41, 48, 53, 57, 60, 64], FR1, S["S2"] + 0.3, 0.05, 2200, 0.6, 0.3, 0.2)
arp(FR1 + 0.2, S["S2"] - 0.1, 0.125, [65, 69, 72, 77, 72, 69, 72, 76], 0.022)
four(FR1 + 1.0, S["S2"] - 0.1, 120, 0.22)
# S2: upbeat electronic adventure (major, 120 bpm, arp + hats + bass)
music += pad([43, 50, 55, 59, 62], S["S2"], S["S3"] + 0.2, 0.04, 2600, 0.2, 0.4, 0.2)
four(S["S2"], S["S3"] - 0.2, 120, 0.26, 0.12)
hats(S["S2"] + 0.25, S["S3"] - 0.2, 0.5, 0.06)
arp(S["S2"], S["S3"] - 0.2, 0.125, [67, 71, 74, 79, 74, 71, 72, 76], 0.024)
arp(S["S2"], S["S3"] - 0.2, 0.5, [31, 31, 36, 38], 0.12, pizz, 0.4)
# S3: playful, quirky (marimba + pizzicato, swung)
music += pad([48, 55, 60, 64], S["S3"], S["S4"] + 0.2, 0.03, 2000, 0.3, 0.4, 0.2)
bt, k = S["S3"], 0
while bt < S["S4"] - 0.3:
    addm(marimba([72, 76, 79, 76, 74, 77, 81, 77][k % 8], 0.4), bt, 0.05)
    if k % 2 == 0: addm(pizz([36, 43, 41, 43][(k // 2) % 4], 0.3), bt, 0.13)
    if k % 4 == 3: addm(snap, bt, 0.08)
    bt += 0.21 if k % 2 == 0 else 0.15; k += 1
# S4: high-energy cinematic tension (minor, fast taiko + saw stabs + 16th hats)
music += pad([33, 45, 52, 56], S["S4"] - 0.1, S["S5"] + 0.2, 0.07, 1100, 0.2, 0.4, 0.3)
bt, k = S["S4"] + 0.3, 0
while bt < S["S5"] - 0.3:
    if k % 4 == 0: addm(taiko(0.6, 58), bt, 0.3)
    if k % 8 == 6: addm(taiko(0.4, 90), bt, 0.18)
    if k % 2 == 0: addm(saw([57, 57, 60, 59, 57, 64, 63, 59][(k // 2) % 8], 0.12), bt, 0.03)
    addm(hat, bt, 0.04)
    bt += 0.125; k += 1
# S5: energetic driving action (128 bpm, bass saw, snaps) -> calm at the red light
DRV = W(21, 0)
music += pad([40, 47, 52, 56, 59], S["S5"], S["S6"] + 0.2, 0.04, 2200, 0.3, 0.4, 0.2)
arp(S["S5"], DRV, 0.25, [64, 67, 71, 67], 0.02, marimba, 0.4)
four(DRV, W(23, 0), 128, 0.28, 0.12)
hats(DRV + 0.23, W(23, 0), 0.234, 0.05)
arp(DRV, W(23, 0), 0.117, [40, 40, 52, 40, 43, 43, 55, 45], 0.05)
arp(DRV, W(23, 0), 0.234, [71, 76, 79, 83, 79, 76], 0.018)
arp(W(23, 0), S["S6"] - 0.2, 0.3, [64, 67, 71, 74], 0.03, marimba, 0.5)
# S6: playful upbeat (bouncy marimba + snaps, 112 bpm)
music += pad([45, 52, 57, 61, 64], S["S6"], S["S7"] + 0.2, 0.035, 2400, 0.3, 0.4, 0.2)
four(S["S6"] + 0.2, S["S7"] - 0.2, 112, 0.22, 0.1)
arp(S["S6"] + 0.2, S["S7"] - 0.2, 0.134, [69, 73, 76, 81, 78, 76, 73, 71], 0.045, marimba, 0.35)
arp(S["S6"] + 0.2, S["S7"] - 0.2, 0.536, [33, 40, 38, 40], 0.12, pizz, 0.4)
# S7: light funky shop groove
music += pad([41, 48, 53, 57, 60], S["S7"], S["S8"] + 0.3, 0.035, 2200, 0.3, 0.8, 0.2)
four(S["S7"] + 0.2, W(32, 0), 100, 0.2, 0.1)
arp(S["S7"] + 0.2, W(32, 0), 0.3, [65, 69, 72, 69, 67, 70], 0.03, pluck, 0.4)
arp(S["S7"] + 0.2, W(32, 0), 0.6, [29, 36, 34, 36], 0.12, pizz, 0.4)
# S8: serious atmospheric (no beat, low pad, sparse harp)
music += pad([36, 43, 48, 51, 55], S["S8"] - 0.2, S["S9"] + 0.5, 0.05, 900, 1.2, 1.0, 0.06)
for i, m in enumerate([67, 63, 62, 60, 63, 58, 60]):
    addm(harp(m, 2.4, 0.6), S["S8"] + 2.5 + i * 2.7, 0.035)
# S9: cinematic, hopeful wide shot (pads + harp arpeggios + bells)
music += pad([41, 48, 53, 57, 60, 64], S["S9"], S["S10"] + 0.4, 0.05, 2400, 1.5, 0.6, 0.08)
arp(S["S9"] + 1.0, S["S10"] - 0.3, 0.3, [65, 69, 72, 76, 72, 69], 0.03, harp, 1.2)
for i, m in enumerate([77, 81, 84]):
    addm(gbell(m, 2.4), W(39, 5) + i * 0.5, 0.025)
# S10: suspense -> freeze -> end sting
music += pad([38, 45, 50, 53, 56], S["S10"], E, 0.06, 1500, 0.4, 1.6, 0.25)
FRZ = W(42, 4) + 0.33
arp(S["S10"], FRZ, 0.125, [62, 65, 69, 74], 0.02)
ENDC = W(43, 0) + 1.27
for i, m in enumerate([62, 69, 74, 78, 81]):
    addm(harp(m, 2.4), ENDC + 0.1 + i * 0.09, 0.055)
addm(gbell(86, 3.0), ENDC + 0.6, 0.03)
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

def glitch_snd(dur=0.4, seed=0):
    r = np.random.default_rng(seed); n = int(dur * SR); out = np.zeros(n)
    for k in range(int(dur * 30)):
        L = int(r.uniform(0.005, 0.03) * SR); i0 = int(r.random() * (n - L))
        f0 = r.choice([200, 800, 1600, 3200])
        out[i0:i0 + L] += np.sign(np.sin(2 * np.pi * f0 * np.arange(L) / SR)) * r.uniform(0.3, 1)
    return lp(out, 7000) * 0.6
def levelup():
    out = np.zeros(int(1.2 * SR))
    for i, m in enumerate([72, 76, 79, 84, 88]):
        x = stab(m, 0.4) * 0.8; i0 = int(i * 0.07 * SR); out[i0:i0 + len(x)] += x
    return out + chimes(1.2, 5)[: len(out)] * 0.3
def keys_jingle():
    out = np.zeros(int(0.6 * SR)); r = np.random.default_rng(4)
    for k in range(10):
        n = np.arange(int(0.12 * SR)) / SR
        x = sum(np.sin(2 * np.pi * r.uniform(3000, 7000) * n) for _ in range(3)) * np.exp(-n * 40)
        i0 = int(r.random() * 0.45 * SR); out[i0:i0 + len(x)] += x * 0.3
    return out
def bark():
    n = np.arange(int(0.18 * SR)) / SR
    f = 520 * np.exp(-n * 4)
    return (np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.4 + bp(rng.standard_normal(len(n)), 500, 2500) * 0.5) * np.sin(np.pi * n / 0.18)
def rolls(n=10, dur=1.6):
    out = np.zeros(int(dur * SR)); r = np.random.default_rng(6)
    for k in range(n):
        x = thud(r.uniform(160, 260), 0.15) * 0.5; i0 = int(r.random() * (len(out) - len(x))); out[i0:i0 + len(x)] += x
    return out
def boot(dur=1.0):
    n = np.arange(int(dur * SR)) / SR
    f = 120 * 2 ** (n / dur * 4)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, n * 3) * np.exp(-np.maximum(0, n - dur * 0.8) * 20) * 0.5
def tape_stop(dur=0.7, f0=320):
    n = np.arange(int(dur * SR)) / SR
    f = f0 * (1 - n / dur) ** 2 + 20
    return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.25 * (1 - n / dur)
def indicator(n=6, gap=0.4):
    out = np.zeros(int((n * gap + 0.1) * SR))
    for k in range(n):
        x = bp(rng.standard_normal(int(0.02 * SR)), 1500, 4000) * np.exp(-np.arange(int(0.02 * SR)) / SR * 150)
        i0 = int(k * gap * SR); out[i0:i0 + len(x)] += x * (1 if k % 2 == 0 else 0.6)
    return out
def heartbeat(n=4, gap=0.9):
    out = np.zeros(int((n * gap + 0.4) * SR))
    for k in range(n):
        for d, g in [(0, 1.0), (0.22, 0.7)]:
            x = thud(55, 0.25) * g; i0 = int((k * gap + d) * SR); out[i0:i0 + len(x)] += x
    return out
def cheer(dur=1.6, seed=3):
    n = int(dur * SR)
    x = bp(np.random.default_rng(seed).standard_normal(n), 400, 3500)
    return x * np.sin(np.pi * np.arange(n) / n) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * np.arange(n) / SR))

# --- S1: alarm, glitch hook, the one-second freeze, HUD boot (map / health / mission), banner
place(sfx, glitch_snd(0.35, 1), 0.0, 0.5)
place(sfx, boom(1.0, 60), 0.15, 0.35)
place(sfx, alarm(1.2), 0.25, 0.12)
place(sfx, rustle(0.6), 1.3, 0.2)
place(sfx, whoosh(0.4, 400, 4000), 2.2, 0.2)
place(sfx, glitch_snd(0.4, 2), GTA0 - 0.1, 0.5)
place(sfx, tape_stop(0.7), GTA0, 0.35)
place(sfx, boot(0.9), GTA0 + 0.1, 0.25)
place(sfx, glitch_snd(0.3, 3), FR1 - 0.05, 0.45)
place(sfx, activate(1.0), FR1, 0.2)
place(sfx, boom(1.4, 48), FR1 + 0.05, 0.45)
place(sfx, notify(), W(1, 1) - 0.05, 0.25)
scan_beeps(W(1, 4), 4, 0.08, 0.14)
place(sfx, notify(1568, 2093), W(1, 13) - 0.1, 0.3)
place(sfx, whoosh(0.5, 300, 4000), W(2, 0) - 0.3, 0.2)
place(sfx, glitch_snd(0.4, 4), S["S2"] - 0.4, 0.4)
# --- S2: door, footsteps, city morning, mission pings, keys, parcel, grocery help, mission complete
sfx += mono_to_st(city(S["S2"], S["S3"] + 0.3, 0.05))
sfx += birds(S["S2"], S["S3"], 0.03, 3, 1.4)
place(sfx, door(0.6), S["S2"] + 0.2, 0.3)
place(sfx, steps(8, 0.36, 1), S["S2"] + 0.8, 0.25)
place(sfx, notify(), W(3, 4) + 0.1, 0.3)
for w_ in [(4, 1), (4, 6), (4, 9)]:
    place(sfx, notify(1318, 1760), W(*w_) - 0.05, 0.22)
place(sfx, keys_jingle(), W(4, 4) + 0.2, 0.3)
place(sfx, thud(150, 0.3), W(4, 7) + 0.4, 0.25)
place(sfx, notify(1568, 2093), W(4, 15), 0.25)
place(sfx, rustle(0.8), W(5, 0) - 0.8, 0.25)
place(sfx, steps(5, 0.4, 2), W(5, 0) - 1.4, 0.2)
place(sfx, levelup(), W(6, 0) - 0.6, 0.3)
place(sfx, coin(1), W(6, 0) - 0.3, 0.25)
place(sfx, glitch_snd(0.4, 5), S["S3"] - 0.35, 0.35)
# --- S3: NPC ambience, looping footsteps, the wall bonks, talk prompt
sfx += mono_to_st(crowd(S["S3"], S["S4"], 0.035, 4))
sfx += mono_to_st(city(S["S3"], S["S4"], 0.03))
for k in range(9):
    place(sfx, steps(3, 0.36, 10 + k), S["S3"] + 0.4 + k * 2.1, 0.14, -0.3)
for k in range(8):
    place(sfx, thud(120, 0.3), S["S3"] + 1.6 + k * 2.3, 0.28, 0.4)
place(sfx, notify(1046, 1318), W(8, 0) + 0.6, 0.22)
place(sfx, beep(1400, 0.08), W(9, 0) - 0.15, 0.15)
place(sfx, beep(1400, 0.08), W(11, 0) - 0.15, 0.15)
place(sfx, wahwah(1.0), W(12, 2) + 0.4, 0.1)
place(sfx, whoosh(0.6, 300, 4000), S["S4"] - 0.35, 0.25)
# --- S4: apples tumble, the star, sirens + helicopter, the news sting, hiding, paying, cleared
sfx += mono_to_st(city(S["S4"], S["S5"], 0.03))
place(sfx, thud(140, 0.3), W(14, 2) - 0.2, 0.35)
place(sfx, rolls(14, 1.8), W(14, 2), 0.4)
place(sfx, error_buzz(0.35), W(14, 7) - 0.1, 0.18)
place(sfx, boom(1.0, 70), W(14, 7), 0.35)
place(sfx, notify(880, 659), W(14, 8), 0.25)
sfx += mono_to_st(siren(W(15, 0), W(16, 0), 0.07))
place(sfx, news_sting(), W(16, 0) - 0.5, 0.3)
sfx += mono_to_st(siren(W(17, 0) - 0.4, W(18, 0) + 0.6, 0.12))
sfx += mono_to_st(helicopter(W(17, 3) - 0.6, W(18, 0) + 0.8, 0.09))
sfx += mono_to_st(engine(W(17, 0), W(18, 0), 0.06))
place(sfx, skid(1.0), W(17, 10) - 0.3, 0.2)
place(sfx, whoosh(0.5, 400, 4000), W(17, 12), 0.25)
place(sfx, coin(2), W(18, 4) + 0.2, 0.3)
place(sfx, register(0.9), W(18, 5) + 0.3, 0.25)
place(sfx, activate(1.0), W(18, 6) + 0.4, 0.15)
place(sfx, glitch_snd(0.4, 6), S["S5"] - 0.35, 0.3)
# --- S5: prompt, keys, menu, engine start, the drive, indicator, red light stop, bonus
sfx += mono_to_st(city(S["S5"], S["S6"], 0.03))
place(sfx, notify(1046, 1568), W(19, 1) - 0.1, 0.25)
place(sfx, keys_jingle(), W(20, 3), 0.3)
for k in range(4): place(sfx, tick(), W(21, 0) - 0.4 + k * 0.15, 0.35)
place(sfx, notify(1318, 1976), W(21, 4) + 0.2, 0.25)
place(sfx, door(0.6), W(21, 4) + 0.5, 0.25)
place(sfx, engine_start(1.6), W(22, 0) - 0.6, 0.35)
sfx += mono_to_st(engine(W(22, 0) + 0.6, W(23, 3), 0.12, 40))
place(sfx, whoosh(1.0, 200, 2500), W(22, 8), 0.25)
place(sfx, flyby(2.5), W(22, 14), 0.2)
place(sfx, indicator(6, 0.4), W(22, 20), 0.2)
place(sfx, skid(1.0), W(23, 4) - 0.1, 0.08)
place(sfx, engine_stop(1.6), W(23, 4), 0.15)
sfx += mono_to_st(engine(W(23, 5), S["S6"] - 0.3, 0.05, 36))
place(sfx, steps(6, 0.3, 4), W(23, 6), 0.18)
place(sfx, levelup(), W(23, 6) + 0.6, 0.22)
place(sfx, glitch_snd(0.4, 7), S["S6"] - 0.35, 0.3)
# --- S6: random-event stings, the dog, a bike bell, the dance-off, the street fair crowd
sfx += mono_to_st(crowd(S["S6"], S["S7"], 0.035, 6))
place(sfx, boom(1.0, 60), W(24, 5) - 0.1, 0.3)
place(sfx, notify(1568, 2093), W(24, 5), 0.3)
place(sfx, bark(), W(25, 1) + 0.1, 0.35)
place(sfx, bark(), W(25, 1) + 0.4, 0.3)
place(sfx, bike_bell(), W(25, 6), 0.25)
place(sfx, notify(1318, 1760), W(25, 8), 0.2)
place(sfx, notify(1568, 2093), W(25, 17), 0.22)
place(sfx, glass_hit(0.8), W(26, 0) - 0.2, 0.15)
place(sfx, cheer(1.8, 4), W(26, 3) + 0.2, 0.2)
place(sfx, bark(), W(27, 6) + 0.3, 0.3)
place(sfx, wahwah(1.0), W(27, 6) + 0.6, 0.1)
place(sfx, glitch_snd(0.4, 8), S["S7"] - 0.35, 0.3)
# --- S7: wallet beeps, rewards + level up, register, declined, rent sting
scan_beeps(S["S7"] + 0.3, 4, 0.1, 0.12)
place(sfx, coin(3), W(28, 2), 0.3)
place(sfx, coin(4), W(28, 2) + 0.25, 0.25)
place(sfx, levelup(), W(28, 9) - 0.1, 0.28)
place(sfx, register(0.9), W(29, 0) - 0.4, 0.25)
place(sfx, beep(1800, 0.08), W(30, 0) - 0.5, 0.2)
place(sfx, decline(), W(30, 0) - 0.1, 0.35)
place(sfx, error_buzz(0.35), W(31, 7), 0.2)
place(sfx, draw_line(0.6, 2), W(32, 2), 0.15)
place(sfx, glass_hit(0.8), W(32, 4), 0.12)
place(sfx, wahwah(1.0), W(32, 11) + 0.2, 0.16)
place(sfx, power_down(1.2, 220), S["S8"] - 0.6, 0.15)
# --- S8: the city goes quiet; a fall, a heartbeat, the UI powering down, a real moment
sfx += mono_to_st(city(S["S8"], S["S9"], 0.035))
sfx += mono_to_st(crowd(S["S8"], W(35, 0), 0.02, 8))
place(sfx, thud(70, 0.5), W(34, 2) - 0.2, 0.35)
place(sfx, steps(4, 0.45, 5), W(34, 5), 0.18)
place(sfx, steps(6, 0.18, 6), W(35, 0) - 1.0, 0.25)
place(sfx, power_down(1.4, 300), W(35, 3), 0.25)
place(sfx, glitch_snd(0.3, 9), W(35, 3) - 0.1, 0.2)
place(sfx, heartbeat(4, 0.9), W(36, 0), 0.25)
place(sfx, rustle(0.7), W(37, 0) - 0.8, 0.15)
place(sfx, whoosh(1.0, 200, 2000), S["S9"] - 0.6, 0.15)
# --- S9: golden-hour rooftop: wind, distant city, birds, the holographic map unfolding
sfx += mono_to_st(wind(S["S9"], S["S10"], 0.04, 9))
sfx += mono_to_st(city(S["S9"], S["S10"], 0.025))
sfx += birds(S["S9"], S["S9"] + 6, 0.03, 5, 1.0)
place(sfx, boot(1.0), W(39, 3), 0.15)
place(sfx, sparkle(1.2, 12), W(39, 5), 0.18)
for k in range(5): place(sfx, beep(1600 + 200 * k, 0.06), W(39, 9) + k * 0.25, 0.1)
place(sfx, sparkle(1.0, 13), W(40, 11), 0.14)
# --- S10: final mission ping, PRESS START, the freeze, the end card
place(sfx, notify(1318, 1976), W(42, 0) - 0.2, 0.3)
place(sfx, riser(1.2), W(42, 0), 0.15)
place(sfx, boom(1.0, 70), W(42, 4) - 0.1, 0.3)
place(sfx, tape_stop(0.6, 400), FRZ, 0.3)
place(sfx, glitch_snd(0.3, 10), FRZ - 0.05, 0.35)
place(sfx, glitch_snd(0.3, 11), ENDC - 0.2, 0.3)
place(sfx, sparkle(1.2, 30), ENDC + 0.4, 0.16)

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
