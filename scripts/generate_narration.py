#!/usr/bin/env python3
"""
Generate narration for 'A Field of Gold' using Kokoro TTS (am_michael / warm storytelling voice),
word-level alignment & subtitle generation, and output voiceover.wav, subtitles.srt, and src/narration_timing.json.
"""
import json
import os
import shutil
import tempfile
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro, EspeakConfig
import espeakng_loader

PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.realpath(__file__)))
KIT = os.path.expanduser("~/Documents/claude-animation-skills/kit")
OUT_WAV = os.path.join(PROJECT_DIR, "voiceover.wav")
OUT_SRT = os.path.join(PROJECT_DIR, "subtitles.srt")
OUT_TIMING = os.path.join(PROJECT_DIR, "src", "narration_timing.json")

VOICE = "am_michael"
SPEED = 1.02  # measured, deliberate documentary storytelling pacing
LANG = "en-us"

# 7 story scenes with precise text lines & pauses
STORY_SECTIONS = [
    {
        "id": "SCENE_1",
        "name": "The Hook",
        "lines": [
            ("What if a tiny seed could grow pure gold—", "What if a tiny seed could grow pure GOLD—"),
            ("but only for someone who had never told a lie?", "but only for someone who had NEVER LIED?")
        ],
        "pause_after": 1.10
    },
    {
        "id": "SCENE_2",
        "name": "The Court Gathers",
        "lines": [
            ("One day, Emperor Akbar's court gathered around Birbal.", "One day, Emperor Akbar's court gathered around Birbal.")
        ],
        "pause_after": 1.25
    },
    {
        "id": "SCENE_3",
        "name": "Birbal's Challenge",
        "lines": [
            ("Birbal held up a pouch. 'These magical seeds will grow gold,' he said,", "Birbal held up a pouch: 'These magical seeds will grow GOLD,' he said,"),
            ("'but only when planted by a person who has never lied—not even once.'", "'but only when planted by a person who has NEVER LIED—not even once.'")
        ],
        "pause_after": 1.30
    },
    {
        "id": "SCENE_4",
        "name": "The Silence",
        "lines": [
            ("The courtiers froze.", "The courtiers froze."),
            ("Each remembered a lie. Nobody stepped forward.", "Each remembered a lie. Nobody stepped forward.")
        ],
        "pause_after": 1.35
    },
    {
        "id": "SCENE_5",
        "name": "Even the Emperor",
        "lines": [
            ("Even Akbar fell silent.", "Even Akbar fell silent."),
            ("Had he ever lived a whole life without telling one?", "Had he ever lived a whole life without telling one?")
        ],
        "pause_after": 1.35
    },
    {
        "id": "SCENE_6",
        "name": "The Revelation",
        "lines": [
            ("Birbal smiled. 'The seeds were only a test. Your conscience gave the answer.", "Birbal smiled: 'The seeds were only a test. Your conscience gave the answer."),
            ("No one is perfect—but honesty begins when we admit the truth.'", "No one is perfect—but HONESTY begins when we admit the truth.'")
        ],
        "pause_after": 1.20
    },
    {
        "id": "SCENE_7",
        "name": "Moral",
        "lines": [
            ("Akbar admired the lesson.", "Akbar admired the lesson."),
            ("Moral: Don't pretend to be perfect. Be honest.", "Moral: Don't pretend to be perfect. BE HONEST.")
        ],
        "pause_after": 2.20  # ending hold for title card & final musical chime
    }
]


def trim_silence(samples, sr, thr=0.008, pad_start=0.03, pad_end=0.04):
    idx = np.where(np.abs(samples) > thr)[0]
    if len(idx) == 0:
        return samples
    s = max(0, idx[0] - int(pad_start * sr))
    e = min(len(samples), idx[-1] + int(pad_end * sr))
    return samples[s:e]


def fmt_srt_time(sec):
    ms = int(round(sec * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def main():
    data = espeakng_loader.get_data_path()
    if len(data) > 100:
        short = os.path.join(tempfile.gettempdir(), "kokoro-espeak-ng-data")
        if not os.path.exists(os.path.join(short, "phontab")):
            shutil.rmtree(short, ignore_errors=True)
            shutil.copytree(data, short)
        data = short
    espeak = EspeakConfig(lib_path=espeakng_loader.get_library_path(), data_path=data)
    kokoro = Kokoro(
        os.path.join(KIT, "models/kokoro-v1.0.onnx"),
        os.path.join(KIT, "models/voices-v1.0.bin"),
        espeak_config=espeak,
    )

    sr = 24000
    chunks = []
    # 0.28s lead-in pause for opening visuals
    lead_in = 0.28
    chunks.append(np.zeros(int(lead_in * sr), dtype=np.float32))
    cursor = lead_in

    scene_bounds = {}
    subtitles = []

    for s_idx, sec in enumerate(STORY_SECTIONS):
        sec_id = sec["id"]
        sec_start = cursor
        for l_idx, (spoken_text, sub_text) in enumerate(sec["lines"]):
            clean_speech = spoken_text.replace("—", ", ")
            samples, _ = kokoro.create(clean_speech, voice=VOICE, speed=SPEED, lang=LANG)
            samples = trim_silence(samples, sr)

            dur = len(samples) / sr
            line_start = cursor
            line_end = line_start + dur

            subtitles.append({
                "scene": sec_id,
                "start": round(line_start, 3),
                "end": round(line_end + 0.15, 3),
                "text": sub_text
            })

            chunks.append(samples.astype(np.float32))
            cursor = line_end

            # Pause between lines in the same scene
            if l_idx < len(sec["lines"]) - 1:
                line_pause = 0.38
                chunks.append(np.zeros(int(line_pause * sr), dtype=np.float32))
                cursor += line_pause

        # Pause after scene
        pause_after = sec["pause_after"]
        chunks.append(np.zeros(int(pause_after * sr), dtype=np.float32))
        cursor += pause_after
        scene_bounds[sec_id] = {
            "name": sec["name"],
            "start": round(sec_start, 3),
            "end": round(cursor, 3)
        }

    combined = np.concatenate(chunks)
    peak = float(np.max(np.abs(combined)))
    if peak > 1e-6:
        combined = combined * (0.891 / peak)  # -1.0 dBFS

    sf.write(OUT_WAV, combined, sr, subtype="PCM_16")
    total_dur = len(combined) / sr

    # Write SRT
    with open(OUT_SRT, "w", encoding="utf-8") as f:
        for idx, sub in enumerate(subtitles, 1):
            f.write(f"{idx}\n{fmt_srt_time(sub['start'])} --> {fmt_srt_time(sub['end'])}\n{sub['text']}\n\n")

    timing_payload = {
        "story": "A Field of Gold",
        "voice": VOICE,
        "speed": SPEED,
        "sample_rate": sr,
        "total_duration": round(total_dur, 3),
        "fps": 30,
        "total_frames": int(np.ceil(total_dur * 30)),
        "scenes": scene_bounds,
        "subtitles": subtitles
    }

    with open(OUT_TIMING, "w", encoding="utf-8") as f:
        json.dump(timing_payload, f, indent=2)

    print(f"Generated {OUT_WAV}: Duration = {total_dur:.2f}s, Total Frames = {timing_payload['total_frames']}")
    for sid, b in scene_bounds.items():
        print(f"  {sid} ({b['name']}): {b['start']:.2f}s -> {b['end']:.2f}s")


if __name__ == "__main__":
    main()
