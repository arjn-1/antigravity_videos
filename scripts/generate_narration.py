#!/usr/bin/env python3
"""
Generic narration generator template.
Configurable with local TTS or API engines to output narration.wav and narration_timing.json.
"""
import json
import os

SCRIPT_DIR = os.path.dirname(os.path.realpath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
TIMING_PATH = os.path.join(PROJECT_DIR, "src", "narration_timing.json")

# Sample generic 5-stage script
SCRIPT_DATA = {
    "voice": "generic_narrator",
    "speed": 1.12,
    "sample_rate": 24000,
    "total_duration": 52.0,
    "fps": 30,
    "total_frames": 1560,
    "scenes": {
        "HOOK": {"start": 0.0, "end": 6.5},
        "EXAMPLE": {"start": 6.5, "end": 17.5},
        "MECHANISM": {"start": 17.5, "end": 32.0},
        "CONTRAST": {"start": 32.0, "end": 42.0},
        "RESOLUTION": {"start": 42.0, "end": 52.0}
    },
    "subtitles": [
        {"start": 0.3, "end": 3.8, "text": "Have you ever wondered how systems work behind the scenes?"},
        {"start": 4.0, "end": 6.3, "text": "The answer is simpler than most people think."},
        {"start": 6.8, "end": 11.5, "text": "Take an everyday example you encounter all the time."},
        {"start": 11.8, "end": 17.2, "text": "Small unseen factors create massive observable results."},
        {"start": 17.8, "end": 24.5, "text": "Here is the key mechanism driving the entire process."},
        {"start": 25.0, "end": 31.5, "text": "Multiple components coordinate to produce this outcome."},
        {"start": 32.3, "end": 36.8, "text": "Notice the crucial difference between belief and reality."},
        {"start": 37.0, "end": 41.5, "text": "Correlation does not always equal causation."},
        {"start": 42.4, "end": 47.0, "text": "The golden rule: always understand the underlying fundamentals."},
        {"start": 47.5, "end": 51.5, "text": "Follow for more concepts explained simply."}
    ]
}


def main():
    os.makedirs(os.path.dirname(TIMING_PATH), exist_ok=True)
    with open(TIMING_PATH, "w", encoding="utf-8") as f:
        json.dump(SCRIPT_DATA, f, indent=2)
    print(f"Updated timing cues: {TIMING_PATH}")


if __name__ == "__main__":
    main()
