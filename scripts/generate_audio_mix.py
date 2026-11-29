#!/usr/bin/env python3
"""
Generate Royal Indian court-inspired procedural underscore + synchronized sound effects,
apply automatic sidechain ducking under the Kokoro voiceover, and output public/mix.wav.
"""
import json
import os
import numpy as np
import soundfile as sf
from scipy import signal

PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.realpath(__file__)))
TIMING_PATH = os.path.join(PROJECT_DIR, "src", "narration_timing.json")
VO_PATH = os.path.join(PROJECT_DIR, "voiceover.wav")
OUT_MIX = os.path.join(PROJECT_DIR, "public", "mix.wav")

SR = 48000
rng = np.random.default_rng(108)


def T(n):
    return np.arange(n, dtype=np.float64) / SR


def lp(x, cutoff, order=2):
    b, a = signal.butter(order, min(cutoff / (SR / 2), 0.98), "low")
    return signal.lfilter(b, a, x)


def hp(x, cutoff, order=2):
    b, a = signal.butter(order, max(cutoff / (SR / 2), 0.001), "high")
    return signal.lfilter(b, a, x)


def bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [max(lo / (SR / 2), 0.001), min(hi / (SR / 2), 0.98)], "band")
    return signal.lfilter(b, a, x)


def place(buf, x, at_sec, gain=1.0):
    i = int(at_sec * SR)
    if i >= len(buf):
        return
    if i < 0:
        x = x[-i:]
        i = 0
    j = min(len(buf), i + len(x))
    if j > i:
        buf[i:j] += x[: j - i] * gain


# --- SOUND EFFECTS ---

def dramatic_opening_boom(dur=1.4):
    """Deep royal palace gong/boom with resonant shimmer for Scene 1 Hook"""
    n = int(dur * SR)
    t = T(n)
    f0 = 65.0
    freq = f0 * (1.0 + 1.2 * np.exp(-t * 16.0))
    sub = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * 3.5)
    harm = (
        0.4 * np.sin(2 * np.pi * 130.0 * t) * np.exp(-t * 4.0)
        + 0.25 * np.sin(2 * np.pi * 195.0 * t) * np.exp(-t * 5.0)
    )
    punch = lp(rng.standard_normal(n), 450) * np.exp(-t * 22.0) * 0.5
    return (sub * 0.9 + harm + punch) * np.minimum(1.0, t / 0.006)


def magical_seed_sparkle(dur=1.2):
    """High pitch cascading sparkle for golden seeds"""
    n = int(dur * SR)
    out = np.zeros(n)
    freqs = [1760.0, 2093.0, 2637.0, 3136.0, 4186.0, 5274.0]
    for idx, f in enumerate(freqs):
        at = idx * 0.08
        fn = int(0.55 * SR)
        t = T(fn)
        bell = (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 2.02 * t)) * np.exp(-t * 6.5)
        place(out, bell * 0.35, at)
    return out


def whoosh(dur=0.35, rising=True):
    n = int(dur * SR)
    t = T(n)
    noise = rng.standard_normal(n)
    lo = bp(noise, 220, 1000)
    hi = bp(noise, 1200, 4800)
    k = np.linspace(0.0, 1.0, n) if rising else np.linspace(1.0, 0.0, n)
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.3
    return (lo * (1.0 - k) + hi * k) * env * 1.1


def awkward_silence_tock(dur=0.25):
    """Subtle wooden block / hesitant courtier tock"""
    n = int(dur * SR)
    t = T(n)
    f = 480.0 * (1.0 + 0.4 * np.exp(-t * 60.0))
    wood = np.sin(2 * np.pi * f * t) * np.exp(-t * 32.0)
    noise = bp(rng.standard_normal(n), 1200, 3800) * np.exp(-t * 40.0) * 0.3
    return (wood + noise) * 0.6


def royal_sitar_pluck(f, dur=0.8):
    """Indian classical modal pluck (Raga Bhairav / Bilawal flavor)"""
    n = int(dur * SR)
    t = T(n)
    # Fundamental + rich metallic upper partials typical of Indian wire strings
    p1 = np.sin(2 * np.pi * f * t) * np.exp(-t * 3.8)
    p2 = 0.55 * np.sin(2 * np.pi * f * 2.0 * t) * np.exp(-t * 5.2)
    p3 = 0.35 * np.sin(2 * np.pi * f * 3.01 * t) * np.exp(-t * 7.5)
    p4 = 0.20 * np.sin(2 * np.pi * f * 4.02 * t) * np.exp(-t * 9.5)
    jawari_buzz = 0.15 * np.sin(2 * np.pi * f * 1.5 * t) * np.sin(2 * np.pi * 32.0 * t) * np.exp(-t * 4.5)
    return (p1 + p2 + p3 + p4 + jawari_buzz) * np.minimum(1.0, t / 0.005)


def tabla_bayal(dur=0.65, f0=82.0):
    """Soft warm Indian bass drum modulation"""
    n = int(dur * SR)
    t = T(n)
    # Bass pitch bend up then down
    freq = f0 * (1.0 + 0.35 * np.sin(np.pi * np.clip(t / 0.35, 0, 1)))
    tone = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * 4.2)
    slap = lp(rng.standard_normal(n), 650) * np.exp(-t * 35.0) * 0.25
    return (tone + slap) * np.minimum(1.0, t / 0.008)


def tabla_dayan(dur=0.35, f=293.66):
    """Crisp high pitched tabla ring (Na sound)"""
    n = int(dur * SR)
    t = T(n)
    ring = (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.89 * t)) * np.exp(-t * 9.5)
    chatti = hp(rng.standard_normal(n), 3200) * np.exp(-t * 45.0) * 0.3
    return (ring + chatti) * np.minimum(1.0, t / 0.003)


def gentle_ending_chime(dur=2.4):
    """Peaceful resonant moral chime (D major / flute harmonic)"""
    n = int(dur * SR)
    t = T(n)
    harmonics = [587.33, 880.0, 1174.66, 1479.98, 1760.0]
    out = np.zeros(n)
    for idx, freq in enumerate(harmonics):
        amp = 1.0 / (idx + 1.2)
        out += amp * np.sin(2 * np.pi * freq * t) * np.exp(-t * (1.8 + idx * 0.5))
    return out * np.minimum(1.0, t / 0.01) * 0.45


def midi_to_hz(m):
    return 440.0 * (2.0 ** ((m - 69.0) / 12.0))


def build_royal_music(dur_sec):
    n = int(dur_sec * SR)
    left = np.zeros(n, dtype=np.float64)
    right = np.zeros(n, dtype=np.float64)

    # D Indian royal mode (D, E, F#, G, A, B, C#) - Raga Bilawal
    notes = [50, 52, 54, 55, 57, 59, 61, 62, 64, 66]  # D3 to F#4

    # 1. Warm tanpura drone (D2, A2, D3)
    t_all = T(n)
    drone_f = [73.42, 110.0, 146.83, 220.0]
    tanpura = np.zeros(n)
    for idx, df in enumerate(drone_f):
        tanpura += (0.07 / (idx + 1)) * np.sin(2 * np.pi * df * t_all + idx)
    # Gentle breathing envelope
    tanpura *= (0.75 + 0.25 * np.sin(2 * np.pi * 0.18 * t_all))
    left += lp(tanpura, 450)
    right += lp(tanpura, 450)

    # 2. Gentle acoustic Indian plucks & rhythmic motifs
    bpm = 88.0
    beat = 60.0 / bpm
    step = 0
    t_cur = 1.2

    # Melodic motifs that evolve across the story
    patterns = [
        [0, 2, 4, 7],      # D, F#, A, D
        [7, 5, 4, 2],      # D, B, A, F#
        [2, 3, 5, 4],      # F#, G, B, A
        [0, 4, 7, 9],      # D, A, D, E
    ]

    while t_cur < dur_sec - 1.5:
        p = patterns[(step // 8) % len(patterns)]
        note_idx = p[step % len(p)]
        f = midi_to_hz(notes[note_idx])
        pluck = royal_sitar_pluck(f, dur=beat * 1.5)

        # Pan back and forth slightly
        pan_l = 0.65 if step % 2 == 0 else 0.4
        pan_r = 0.4 if step % 2 == 0 else 0.65
        place(left, pluck, t_cur, 0.22 * pan_l)
        place(right, pluck, t_cur, 0.22 * pan_r)

        # Subtle soft tabla pulses on select beats
        if step % 4 == 0:
            bayal = tabla_bayal()
            place(left, bayal, t_cur, 0.32)
            place(right, bayal, t_cur, 0.32)
        elif step % 4 == 2:
            dayan = tabla_dayan()
            place(left, dayan, t_cur, 0.20)
            place(right, dayan, t_cur, 0.20)

        t_cur += beat / 2.0
        step += 1

    return np.stack([left, right], axis=1)


def main():
    timing = json.load(open(TIMING_PATH, encoding="utf-8"))
    vo_raw, vo_sr = sf.read(VO_PATH, dtype="float64")
    if vo_raw.ndim > 1:
        vo_raw = np.mean(vo_raw, axis=1)

    # Resample 24 kHz Kokoro voice to 48 kHz
    vo = signal.resample_poly(vo_raw, SR // 1000, vo_sr // 1000)
    dur_sec = len(vo) / SR
    n = len(vo)

    scenes = timing["scenes"]

    # Build stereo SFX layer
    sfx_l = np.zeros(n, dtype=np.float64)
    sfx_r = np.zeros(n, dtype=np.float64)

    def add_sfx(sig, at, gain=0.45, pan=0.0):
        lg = gain * (1.0 - max(0.0, pan))
        rg = gain * (1.0 + min(0.0, pan))
        place(sfx_l, sig, at, lg)
        place(sfx_r, sig, at, rg)

    # --- SCENE 1: The Hook ---
    add_sfx(dramatic_opening_boom(1.8), 0.15, 0.70)
    add_sfx(magical_seed_sparkle(1.5), 0.85, 0.55)
    add_sfx(whoosh(0.38, rising=True), scenes["SCENE_1"]["end"] - 0.25, 0.35)

    # --- SCENE 2: The Court Gathers ---
    s2 = scenes["SCENE_2"]["start"]
    add_sfx(tabla_bayal(0.8, 75.0), s2 + 0.3, 0.45)
    add_sfx(whoosh(0.35, rising=True), scenes["SCENE_2"]["end"] - 0.25, 0.35)

    # --- SCENE 3: Birbal's Challenge ---
    s3 = scenes["SCENE_3"]["start"]
    add_sfx(magical_seed_sparkle(1.8), s3 + 1.2, 0.60)
    add_sfx(royal_sitar_pluck(587.33, 1.2), s3 + 2.8, 0.50)
    add_sfx(magical_seed_sparkle(1.4), s3 + 6.2, 0.45)

    # --- SCENE 4: The Silence (Awkward pauses & guilt) ---
    s4 = scenes["SCENE_4"]["start"]
    add_sfx(awkward_silence_tock(), s4 + 0.6, 0.55, -0.3)
    add_sfx(awkward_silence_tock(), s4 + 1.9, 0.55, 0.3)
    add_sfx(awkward_silence_tock(), s4 + 3.8, 0.60, 0.0)

    # --- SCENE 5: Even the Emperor ---
    s5 = scenes["SCENE_5"]["start"]
    add_sfx(whoosh(0.55, rising=False), s5 + 0.2, 0.40)
    add_sfx(awkward_silence_tock(), s5 + 2.2, 0.50)
    add_sfx(tabla_bayal(0.7, 70.0), s5 + 4.1, 0.45)

    # --- SCENE 6: The Revelation (Warm truth & approval) ---
    s6 = scenes["SCENE_6"]["start"]
    add_sfx(magical_seed_sparkle(1.6), s6 + 0.4, 0.50)
    add_sfx(royal_sitar_pluck(440.0, 1.0), s6 + 4.2, 0.45)
    add_sfx(tabla_dayan(0.4), s6 + 6.5, 0.35)

    # --- SCENE 7: Moral (Pleasant ending & chime) ---
    s7 = scenes["SCENE_7"]["start"]
    add_sfx(gentle_ending_chime(3.5), s7 + 1.8, 0.65)
    add_sfx(tabla_bayal(1.0, 65.0), s7 + 2.0, 0.40)

    sfx = np.stack([sfx_l, sfx_r], axis=1)

    # Build music
    music = build_royal_music(dur_sec)

    # Sidechain Ducking: Voice activity envelope
    win = int(0.06 * SR)
    vo_energy = np.convolve(vo ** 2, np.ones(win) / win, mode="same")
    vo_rms = np.sqrt(np.maximum(0.0, vo_energy))
    b_env, a_env = signal.butter(1, 3.2 / (SR / 2), "low")
    smooth_env = signal.lfilter(b_env, a_env, np.clip(vo_rms / 0.04, 0.0, 1.0))

    # Duck music from 0.42 down to 0.12 when voice is speaking
    duck_gain = 0.42 - 0.30 * np.clip(smooth_env, 0.0, 1.0)
    music_ducked = music * duck_gain[:, None]

    # Voice centered and loud (narration takes priority)
    vo_stereo = np.stack([vo, vo], axis=1) * 1.05

    mix = vo_stereo + music_ducked + sfx * 0.55

    # Peak normalize to -1.0 dBFS (0.891)
    peak = float(np.max(np.abs(mix)))
    if peak > 1e-6:
        mix = mix * (0.891 / peak)

    os.makedirs(os.path.dirname(OUT_MIX), exist_ok=True)
    sf.write(OUT_MIX, mix, SR, subtype="PCM_16")
    print(f"Generated {OUT_MIX} ({dur_sec:.2f}s @ {SR} Hz, peak={np.max(np.abs(mix)):.3f})")


if __name__ == "__main__":
    main()
