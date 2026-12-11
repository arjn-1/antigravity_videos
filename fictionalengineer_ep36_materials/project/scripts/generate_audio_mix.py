#!/usr/bin/env python3
"""
FictionalEngineer Ep.20 — procedural score + sound effects, mixed under the Kokoro narration.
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
L = lambda i: W(i, 0)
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
S2_, S3_, S4_, S5_, S6_, S7_ = S["S2"], S["S3"], S["S4"], S["S5"], S["S6"], S["S7"]
def strings(notes, a, b, g, bright=1600, fi=1.5, fo=1.5):
    global music
    music += pad(notes, a, b, g, bright, fi, fo, 0.12)
    music += pad([n + 12 for n in notes[-2:]], a, b, g * 0.35, bright * 1.4, fi * 1.3, fo, 0.2)
F = lambda fr: fr / 30
CUT = S2_ + 0  # placeholder
# S1: mysterious lamp-lit stage (C minor), taiko + gold bells on each material
strings([36, 43, 48, 51, 55], 0.0, S2_ + 0.4, 0.05, 1100, 0.3, 0.8)
addm(taiko(1.4, 44), 0.1, 0.25)
addm(taiko(1.6, 40), F(54), 0.3)
for i, m in enumerate([72, 75, 79]): addm(gbell(m, 2.4), F(100) + i * 0.15, 0.02)
addm(taiko(1.8, 38), F(146), 0.35)
for k, wi in enumerate([1, 2, 4]): addm(gbell([79, 84, 91][k], 2.0), W(1, wi) - 0.05, 0.03)
arp(F(146), S2_ - 0.2, 0.14, [60, 63, 67, 72, 67, 63], 0.012, pluck, 0.3)
# S2: Art Deco testing hall — big brassy saws, stomping taiko, Eb/C minor
strings([36, 43, 48, 51, 55, 58], S2_, S3_ + 0.3, 0.07, 2000, 0.3, 0.6)
four(S2_ + 0.3, S3_ - 0.3, 104, 0.18, 0.05)
arp(S2_ + 0.3, S3_ - 0.3, 0.144, [48, 55, 60, 63, 60, 55], 0.016, saw, 0.13)
addm(taiko(2.0, 36), L(4), 0.3)
music += pad([39, 46, 51, 55], L(4), S3_ + 0.2, 0.05, 700, 0.3, 0.4, 0.1)
# S3: bouncy low-poly playground (Eb major), marimba + plucks
strings([39, 46, 51, 55, 58], S3_, S4_ + 0.3, 0.045, 2600, 0.4, 0.8)
four(S3_ + 0.1, S4_ - 0.3, 124, 0.16, 0.06)
hats(S3_ + 0.34, S4_ - 0.3, 0.242, 0.035)
arp(S3_, S4_ - 0.3, 0.121, [63, 67, 70, 75, 70, 67, 63, 58], 0.022, marimba, 0.3)
# S4: fragile glass (A minor), harp + celesta, a held breath on "terribly wrong"
strings([33, 40, 45, 48, 52], S4_ - 0.1, S5_ + 0.3, 0.055, 900, 0.5, 0.8)
arp(S4_ + 0.3, W(9, 4) - 0.2, 0.3, [69, 72, 76, 81, 76, 72], 0.02, harp, 1.0)
for i, m in enumerate([93, 88, 91, 84]): addm(gbell(m, 2.0), S4_ + 1.2 + i * 0.6, 0.012)
addm(taiko(1.6, 40), W(9, 5), 0.22)
music += pad([45, 52, 57, 60], W(9, 6) + 0.6, S5_ + 0.2, 0.04, 1500, 0.8, 0.6, 0.15)
# S5: crystal chamber (D minor), sparkling bells, woodcut drums
strings([38, 45, 50, 53, 57], S5_ - 0.1, S6_ + 0.3, 0.06, 1400, 0.6, 0.8)
arp(S5_ + 0.3, L(11), 0.2, [74, 77, 81, 86, 81, 77], 0.014, gbell, 0.8)
addm(taiko(1.8, 40), 50.27, 0.3)
bt = 51.0
while bt < S6_ - 0.5: addm(taiko(0.5, 52), bt, 0.08); bt += 0.6
# S6: urgent pulse that runs down (C minor), then the woodcut chart, slower
strings([36, 43, 48, 51, 55], S6_ - 0.1, S7_ + 0.3, 0.06, 1100, 0.4, 0.8)
bt = S6_ + 0.1; k = 0
while bt < S6_ + F(172) - 0.2:
    addm(taiko(0.4, 50), bt, 0.09 * (1 - 0.6 * (bt - S6_) / F(172))); bt += 0.32 + 0.25 * (bt - S6_) / F(172); k += 1
arp(S6_ + 0.1, S6_ + F(168), 0.16, [60, 63, 67, 70, 67, 63], 0.016, saw, 0.12)
arp(S6_ + F(172), S7_ - 0.4, 0.45, [60, 63, 67, 63], 0.02, harp, 1.0)
# S7: suspense rise, golden choice, hit on the cut to black, warm end
CHt = S7_ + F(281); BLt = S7_ + F(351)
strings([36, 43, 48, 51, 55], S7_, CHt, 0.06, 900, 0.6, 0.4)
music += pad([55, 60, 67], S7_ + 1.0, CHt, 0.028, 2400, 2.5, 0.3, 0.3)
bt = S7_ + 0.4
while bt < CHt - 0.2: addm(taiko(0.6, 46), bt, 0.05 + 0.12 * (bt - S7_) / (CHt - S7_)); bt += max(0.3, 0.9 - 0.6 * (bt - S7_) / (CHt - S7_))
strings([39, 46, 51, 55, 58, 63], CHt, BLt + 0.2, 0.08, 2600, 0.3, 0.2)
for i, m in enumerate([75, 79, 82, 87]): addm(gbell(m, 2.6), CHt + 0.1 + i * 0.12, 0.03)
addm(taiko(2.4, 36), BLt, 0.45)
ENDC = BLt + 1.0
strings([39, 46, 51, 55], BLt + 0.3, E, 0.04, 1200, 1.0, 2.0)
for i, m in enumerate([75, 82, 87]): addm(gbell(m, 3.0), S7_ + F(381) + i * 0.2, 0.025)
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

def cheer(dur=1.6, seed=3):
    n = int(dur * SR)
    x = bp(np.random.default_rng(seed).standard_normal(n), 400, 3500)
    return x * np.sin(np.pi * np.arange(n) / n) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * np.arange(n) / SR))
def typewriter(n=12, gap=0.11, seed=0):
    r = np.random.default_rng(seed); out = np.zeros(int((n * gap + 0.6) * SR))
    for k in range(n):
        L_ = int(0.025 * SR); x = bp(r.standard_normal(L_), 1500, 6000) * np.exp(-np.arange(L_) / SR * 160)
        x[: int(0.004 * SR)] += 0.8
        i0 = int((k * gap + r.uniform(-0.02, 0.02)) * SR); out[max(0, i0): max(0, i0) + L_] += x * r.uniform(0.6, 1)
    bell_ = np.sin(2 * np.pi * 2400 * np.arange(int(0.4 * SR)) / SR) * np.exp(-np.arange(int(0.4 * SR)) / SR * 9) * 0.3
    i0 = int((n * gap + 0.05) * SR); out[i0:i0 + len(bell_)] += bell_[: len(out) - i0]
    return out
def press(a, b, g, bpm=150):
    """rotary printing press: rhythmic thump + clatter"""
    n = int((b - a) * SR); out = np.zeros(n); st = 60 / bpm; k = 0
    while k * st < b - a - 0.2:
        x = thud(90, 0.18) * 0.7; i0 = int(k * st * SR); out[i0:i0 + len(x)] += x[: n - i0]
        c_ = bp(rng.standard_normal(int(0.06 * SR)), 2000, 7000) * 0.3; j = i0 + int(st * 0.5 * SR); out[j:j + len(c_)] += c_[: max(0, n - j)]
        k += 1
    return out * g * env(0, b - a, 0.3, 0.4)[: n] if len(env(0, b - a, 0.3, 0.4)) >= n else out * g
def machinery(a, b, g, bpm=120, seed=2):
    n = int((b - a) * SR); r = np.random.default_rng(seed); out = np.zeros(n); st = 60 / bpm; k = 0
    while k * st < b - a - 0.1:
        x = (thud(140, 0.12) * 0.6 + bp(r.standard_normal(int(0.12 * SR)), 800, 3000) * 0.25)
        i0 = int(k * st * SR); out[i0:i0 + len(x)] += x[: n - i0]; k += 1
    t = np.arange(n) / SR
    out += np.sin(2 * np.pi * 50 * t) * 0.08 + bp(r.standard_normal(n), 200, 900) * 0.06
    fade = np.minimum(1, np.minimum(t / 0.6, (b - a - t) / 0.6))
    return out * g * fade
def gavel():
    a_ = thud(110, 0.4) * 0.5; b_ = thud(220, 0.25) * 0.9
    a_[: len(b_)] += b_; return a_
def rain(a, b, g, seed=11):
    n = int((b - a) * SR); x = hp(np.random.default_rng(seed).standard_normal(n), 1500) * 0.5
    t = np.arange(n) / SR; return x * g * np.minimum(1, np.minimum(t / 1.5, (b - a - t) / 1.5))
def march(n=12, gap=0.55, seed=3):
    out = np.zeros(int((n * gap + 0.5) * SR)); r = np.random.default_rng(seed)
    for k in range(n):
        for d in range(6):
            x = thud(r.uniform(80, 120), 0.12) * 0.25; i0 = int((k * gap + r.uniform(0, 0.05)) * SR); out[i0:i0 + len(x)] += x
    return out
def distant_guns(a, b, g, seed=5):
    n = int((b - a) * SR); out = np.zeros(n); r = np.random.default_rng(seed); t_ = 0.5
    while t_ < b - a - 1.5:
        x = lp(boom(1.4, 40), 300) * r.uniform(0.4, 1); i0 = int(t_ * SR); out[i0:i0 + len(x)] += x[: n - i0]; t_ += r.uniform(1.5, 3.5)
    return out * g
SH = lambda sc: S[sc]
def digital(dur=0.35, f0=600, f1=2400):
    n = np.arange(int(dur * SR)) / SR; f = f0 * (f1 / f0) ** (n / dur)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-n * 6) * 0.5
def under_amb(a, b, g, seed=3):
    n = int((b - a) * SR); x = lp(np.random.default_rng(seed).standard_normal(n), 320) * 2.2
    t = np.arange(n) / SR; x *= 0.7 + 0.3 * np.sin(2 * np.pi * 0.15 * t)
    return x * g * np.minimum(1, np.minimum(t / 0.8, (b - a - t) / 0.8))
def bubbles_s(dur=1.5, n=10, seed=0):
    r = np.random.default_rng(seed); out = np.zeros(int(dur * SR))
    for k in range(n):
        L_ = int(r.uniform(0.03, 0.08) * SR); tt = np.arange(L_) / SR; f0 = r.uniform(400, 1400)
        x = np.sin(2 * np.pi * np.cumsum(f0 * (1 + tt * 12)) / SR) * np.exp(-tt * 50)
        i0 = int(r.uniform(0, dur - 0.1) * SR); out[i0:i0 + L_] += x * r.uniform(0.3, 1)
    return out
def splash_s(dur=1.2, seed=4):
    n = int(dur * SR); t = np.arange(n) / SR
    x = bp(np.random.default_rng(seed).standard_normal(n), 300, 6000) * np.exp(-t * 4)
    return x + np.concatenate([bubbles_s(dur * 0.8, 14, seed + 1), np.zeros(n - int(dur * 0.8 * SR))])[:n] * 0.6
def current_s(a, b, g, seed=6):
    n = int((b - a) * SR); t = np.arange(n) / SR
    x = bp(np.random.default_rng(seed).standard_normal(n), 150, 1200) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.4 * t) ** 2)
    return x * g * np.minimum(1, np.minimum(t / 0.6, (b - a - t) / 0.6))
def heartbeat(n=4, gap=0.85):
    out = np.zeros(int((n * gap + 0.4) * SR))
    for k in range(n):
        for d, gg in [(0, 1.0), (0.22, 0.7)]:
            x = thud(55, 0.25) * gg; i0 = int((k * gap + d) * SR); out[i0:i0 + len(x)] += x
    return out
def keyboard(dur=1.5, seed=0):
    r = np.random.default_rng(seed); out = np.zeros(int(dur * SR)); t_ = 0.0
    while t_ < dur - 0.05:
        x = bp(r.standard_normal(int(0.02 * SR)), 2000, 7000) * np.exp(-np.arange(int(0.02 * SR)) / SR * 220) * r.uniform(0.4, 1)
        i0 = int(t_ * SR); out[i0:i0 + len(x)] += x[: len(out) - i0]; t_ += r.uniform(0.05, 0.14)
    return out
def page_turn(seed=0):
    n = int(0.45 * SR); t = np.arange(n) / SR
    return bp(np.random.default_rng(seed).standard_normal(n), 800, 6000) * np.sin(np.pi * t / 0.45) ** 2 * 0.8
def reveal(dur=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f0 * t) for f0 in (880, 1320, 1760, 2640)) * np.exp(-t * 3) * 0.25
    return x + bp(np.random.default_rng(2).standard_normal(n), 3000, 9000) * np.exp(-t * 12) * 0.4
def shutter():
    a_ = thud(900, 0.04) * 0.6; b_ = np.zeros(int(0.12 * SR)); b_[int(0.07 * SR):int(0.07 * SR) + len(a_)] += a_ * 0.8; b_[: len(a_)] += a_; return b_
def neural(dur=0.4, seed=0):
    r = np.random.default_rng(seed); out = np.zeros(int(dur * SR))
    for k in range(6):
        L_ = int(0.03 * SR); tt = np.arange(L_) / SR; x = np.sin(2 * np.pi * r.uniform(1500, 3500) * tt) * np.exp(-tt * 90)
        i0 = int(r.uniform(0, dur - 0.04) * SR); out[i0:i0 + L_] += x * 0.5
    return out
def ticks(a, b, g, step=0.5):
    out = np.zeros(int((b - a) * SR)); k = 0
    while k * step < b - a - 0.05:
        x = tick(); i0 = int(k * step * SR); out[i0:i0 + len(x)] += x * (1 if k % 2 == 0 else 0.7); k += 1
    return out * g
def camflash():
    n = int(0.25 * SR); t = np.arange(n) / SR
    click = np.zeros(n); c_ = thud(1200, 0.03); click[: len(c_)] = c_ * 0.5
    return click + np.sin(2 * np.pi * 3200 * t) * np.exp(-t * 30) * 0.2
def amb(a, b, g, lo, hi, seed=21, mod=0.3):
    n = int((b - a) * SR); tt = np.arange(n) / SR
    x = bp(np.random.default_rng(seed).standard_normal(n), lo, hi) * (0.7 + mod * np.sin(2 * np.pi * 0.25 * tt + seed))
    return x * g * np.minimum(1, np.minimum(tt / 0.3, (b - a - tt) / 0.3))
def tpulse(f0=46, dur=1.4):
    n = int(dur * SR); tt = np.arange(n) / SR
    y = np.sin(2 * np.pi * (f0 + 40 * np.exp(-tt * 6)) * tt) * np.exp(-tt * 2.2) + 0.25 * np.sin(2 * np.pi * f0 * 3 * tt) * np.exp(-tt * 5)
    return y / (np.abs(y).max() + 1e-9)
def metal_sweep(dur=1.2, seed=1):
    # a rising metallic ring + filtered noise: the steel wave travelling
    n = int(dur * SR); tt = np.arange(n) / SR; u = tt / dur
    ring = sum(np.sin(2 * np.pi * np.cumsum(f0 * (1 + 0.6 * u)) / SR) / (k + 1) for k, f0 in enumerate((440, 1187, 2290)))
    y = ring * 0.4 * np.sin(np.pi * u) ** 0.8 + whoosh(dur, 400, 5000)[:n] * 0.6
    return y / (np.abs(y).max() + 1e-9)
def glassy_sweep(dur=1.2, seed=2):
    n = int(dur * SR); tt = np.arange(n) / SR; u = tt / dur
    y = np.sin(2 * np.pi * np.cumsum(1400 + 1600 * u) / SR) * 0.3 * np.sin(np.pi * u) + sparkle(dur, seed)[:n] * 0.6 + whoosh(dur, 1500, 7000)[:n] * 0.4
    return y / (np.abs(y).max() + 1e-9)
def rubber_sweep(dur=1.0):
    n = int(dur * SR); tt = np.arange(n) / SR; u = tt / dur
    y = np.sin(2 * np.pi * np.cumsum(120 + 260 * np.sin(np.pi * u) * (1 + 0.2 * np.sin(2 * np.pi * 9 * tt))) / SR) * np.sin(np.pi * u) + whoosh(dur, 200, 1500)[:n] * 0.5
    return y / (np.abs(y).max() + 1e-9)
def boing(f0=160, dur=0.7):
    n = int(dur * SR); tt = np.arange(n) / SR
    f = f0 * (1 + 0.5 * np.exp(-tt * 6) * np.sin(2 * np.pi * 14 * tt))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 5)
def stamp(): return thud(120, 0.3) * 0.8 + bp(rng.standard_normal(int(0.3 * SR)), 300, 2500)[: int(0.3 * SR)] * np.exp(-np.arange(int(0.3 * SR)) / SR * 30) * 0.5
def sweep_for(m, dur=1.0):
    return {"steel": metal_sweep(dur), "rubber": rubber_sweep(dur), "glass": glassy_sweep(dur), "diamond": glassy_sweep(dur, 5), "stone": whoosh(dur, 100, 900) / 2, "human": revwhoosh(dur, 300, 3000) if 'revwhoosh' in globals() else whoosh(dur, 300, 3000)}[m]
def revwhoosh(dur=1.4, lo=200, hi=3000, seed=1):
    y = whoosh(dur, lo, hi)
    return y[::-1].copy()
def tickrun(a, b, g, step=0.5, rev=False):
    n = int((b - a) * SR); out = np.zeros(n); t = 0.0; k = 0
    while t < b - a - 0.04:
        x = tick(); i0 = int(t * SR); out[i0:i0 + len(x)] += x[: n - i0] * (1 if k % 2 else 0.6); t += step; k += 1
        if rev: step = max(0.06, step * 0.93)
    return out * g
F = lambda fr: fr / 30
# --- S1: lamp flicker, rod creaks, steel spreads up the arm, cut to the hand, four materials
sfx += mono_to_st(crackle(0, F(146), 0.05, 3, 18))
place(sfx, amb(0, F(146), 0.02, 150, 700, 4), 0, 1.0)
place(sfx, creak(1.1, 90, 2), F(10), 0.05)
place(sfx, metal_sweep(1.9), F(54), 0.12)
place(sfx, sparkle(1.0, 3), F(84), 0.05)
place(sfx, whoosh(0.6, 300, 3000), F(140), 0.08)
place(sfx, hammer(1800), F(150), 0.08)
place(sfx, rubber_sweep(0.6), W(1, 1) - 0.13, 0.1)
place(sfx, squish(150), W(1, 1) + 0.2, 0.08)
place(sfx, glassy_sweep(0.6), W(1, 2) - 0.13, 0.08)
place(sfx, glass_hit(1.0), W(1, 2) + 0.2, 0.04)
place(sfx, glassy_sweep(0.7, 7), W(1, 4) - 0.13, 0.08)
place(sfx, sparkle(1.2, 9), W(1, 4) + 0.2, 0.08)
# --- S2/S3 (from the scene builds)
place(sfx, amb(S2_, S3_, 0.025, 80, 600, 7), S2_, 1.0)
sfx += mono_to_st(hum(S2_, S3_, 0.015, 50))
place(sfx, metal_sweep(1.7), 10.67, 0.12)
place(sfx, heavy_step(50), 12.2, 0.3)
place(sfx, boom(1.2, 44), 12.2, 0.12)
place(sfx, creak(1.6, 70, 3), 12.2, 0.05)
place(sfx, heavy_step(70), 13.93, 0.16)
for tt in (14.40, 14.73, 15.13): place(sfx, hammer(2200), tt, 0.08); place(sfx, ping(3000, 0.3), tt + 0.03, 0.03)
place(sfx, heavy_step(60), 17.07, 0.22)
place(sfx, tickrun(17.6, 18.8, 0.06, 0.15, rev=True) if 'tickrun' in globals() else np.zeros(10), 17.6, 1.0)
place(sfx, creak(1.9, 55, 5), 17.53, 0.08)
place(sfx, rumble(17.5, 19.5, 0.05)[int(17.5 * SR):int(19.5 * SR)], 17.5, 1.0)
place(sfx, crack(0.5), 18.07, 0.08)
place(sfx, boom(1.4, 38), 18.07, 0.12)
# S3
place(sfx, amb(S3_, S4_, 0.02, 1500, 5000, 8, 0.4), S3_, 1.0)
place(sfx, rubber_sweep(1.7), 22.03, 0.12)
place(sfx, boing(180, 0.8), 23.8, 0.1)
place(sfx, rubber_sweep(0.5), 25.5, 0.1)
place(sfx, boing(260, 0.4), 26.2, 0.08)
place(sfx, rubber_sweep(0.6)[::-1].copy(), 26.0, 0.05)
for tt in (26.73, 27.80, 28.87, 29.93, 31.00, 32.07): place(sfx, boing(130, 0.7), tt, 0.12); place(sfx, thud(110, 0.15), tt, 0.06)
place(sfx, cheer(1.4, 5), 27.1, 0.02)
# --- S4: glass on the puppet stage
sfx += mono_to_st(crackle(S4_, S5_, 0.04, 5, 16))
place(sfx, glassy_sweep(2.2), 33.6, 0.1)
place(sfx, glass_hit(1.4), 35.7, 0.05)
place(sfx, tpulse(70, 1.6), 36.1, 0.06)
place(sfx, sparkle(1.4, 4), 36.2, 0.05)
place(sfx, thud(260, 0.15), 40.5, 0.1)
place(sfx, crack(0.5), 40.55, 0.1)
place(sfx, crack(0.5), 40.95, 0.07)
place(sfx, crack(0.4), 41.35, 0.05)
place(sfx, stamp(), 41.3, 0.08)
place(sfx, revwhoosh(1.4, 600, 6000), 42.1, 0.08)
place(sfx, sparkle(1.4, 6)[::-1].copy(), 42.2, 0.05)
place(sfx, tpulse(60, 1.2), 43.0, 0.06)
# --- S5: crystal chamber, the chip, woodcut panels
place(sfx, amb(S5_, S6_, 0.02, 100, 500, 17), S5_, 1.0)
place(sfx, glassy_sweep(2.0, 11), 44.6, 0.1)
for k in range(10): place(sfx, gbell(96 + (k * 5) % 7, 0.6), S5_ + 0.4 + k * 1.15, 0.012)
place(sfx, tpulse(46, 1.2), 46.1, 0.1)
place(sfx, whoosh(1.0, 100, 1500), 49.3, 0.1)
place(sfx, glass_hit(1.0), 50.27, 0.08)
place(sfx, ping(3200, 0.5), 50.3, 0.06)
place(sfx, thud(90, 0.4), 50.45, 0.12)
place(sfx, boom(1.2, 50), 50.7, 0.15)
place(sfx, stamp(), 51.0, 0.1)
place(sfx, scrape(0.6), 51.1, 0.05)
place(sfx, hammer(1400), 51.4, 0.09)
place(sfx, crack(0.4), 51.45, 0.06)
place(sfx, stamp(), 52.4, 0.1)
for k, tt in enumerate([52.8, 53.2, 53.6, 54.0]): place(sfx, stamp(), tt, 0.07)
# --- S6: rapid switching drains the meter, then woodcut chart, Leah's steps
SEQ = ["human", "steel", "rubber", "glass", "stone", "diamond", "steel", "glass", "human"]
for k in range(8):
    at = S6_ + F(4 + k * 19)
    place(sfx, sweep_for(SEQ[k + 1], 0.6), at, 0.08)
    place(sfx, power_down(0.4, 300 - k * 20), at + 0.45, 0.03)
place(sfx, amb(S6_, S6_ + F(172), 0.02, 150, 900, 6), S6_, 1.0)
place(sfx, power_down(1.2, 180), S6_ + F(150), 0.06)
place(sfx, stamp(), S6_ + F(172), 0.1)
for i in range(5): place(sfx, stamp(), S6_ + F(172 + 10 + i * 18 + (30 if i >= 3 else 0)), 0.06)
for k in range(3): place(sfx, scribble(0.25, k), W(14, 3) - 0.1 + k * 0.2, 0.05)
for k in range(2): place(sfx, scribble(0.25, k + 5), W(14, 7) - 0.1 + k * 0.2, 0.05)
place(sfx, steps(4, 0.42, 4), S6_ + F(322), 0.07)
# --- S7: orbiting orbs, the crowd-and-repel, the golden choice, cut to black
for i in range(5): place(sfx, gbell([79, 82, 86, 89, 94][i], 1.2), S7_ + F(6 + i * 11), 0.03)
place(sfx, whoosh(1.0, 300, 3000), S7_ + F(96), 0.07)
place(sfx, tpulse(50, 1.2), S7_ + F(126), 0.14)
place(sfx, revwhoosh(0.8, 300, 3000)[::-1].copy(), S7_ + F(128), 0.07)
for wi in (6, 7, 8, 10): place(sfx, ping(2400 + wi * 80, 0.4), W(17, wi), 0.04)
place(sfx, riser(1.0), S7_ + F(281) - 0.9, 0.06)
place(sfx, metal_sweep(1.4), S7_ + F(299), 0.11)
place(sfx, whoosh(1.4, 200, 2500), S7_ + F(321), 0.07)
place(sfx, boom(2.0, 36), S7_ + F(351), 0.3)
place(sfx, bell(2.6, 784), S7_ + F(381), 0.06)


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
