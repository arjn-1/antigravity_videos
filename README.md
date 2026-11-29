# Antigravity Video Production Framework

A generic, automated pipeline for creating high-retention vertical animated explainer videos (9:16, 1080x1920, 30 FPS). Designed for YouTube Shorts, Instagram Reels, and TikTok.

---

## 1. System Architecture

```
antigravity_videos/
├── scripts/
│   ├── generate_narration.py    # Text-to-Speech synthesis & word timing alignment
│   └── generate_audio_mix.py    # Procedural scoring, sound effects & sidechain ducking
├── src/
│   ├── components/              # Motion graphic primitives (cards, maps, badges, atmosphere)
│   ├── scenes/                  # Five-beat documentary storytelling scenes
│   ├── Root.tsx                 # Remotion compositions registration
│   ├── Video.tsx                # Master timeline & audio synchronization
│   └── narration_timing.json    # Exact cue points generated from TTS
├── public/                      # Static assets & webfonts
└── remotion.config.ts           # Video encoding & browser settings
```

---

## 2. Storytelling & Narrative Structure

Videos follow a high-retention 50–55 second structure:

| Segment | Timing | Objective | Visual Focus |
|---|---|---|---|
| **Scene 1: Hook** | 0–5s | Pattern interruption, high curiosity gap | Fast camera zoom, bold kinetic typography |
| **Scene 2: Relatable Example** | 5–18s | Concrete scenario audience relates to | Interactive illustration, animated counters |
| **Scene 3: Deep Dive / Core Mechanism** | 18–35s | Explain root cause or operational steps | 2.5D infographic cards, connecting flow lines |
| **Scene 4: Misconception or Transformation** | 35–45s | Contrast common belief vs reality | Flowchart, comparison split, magnifying inspect |
| **Scene 5: Resolution & CTA** | 45–55s | Big takeaway & action prompt | Macro view (map/ecosystem), pulse CTA |

---

## 3. Tech Stack & Prerequisites

- **Video Engine:** [Remotion](https://www.remotion.dev/) (React, TypeScript, SVG, CSS Keyframes)
- **Voiceover Engine:** Kokoro TTS / Local ONNX Neural Voices
- **Audio Processing:** SciPy, NumPy, FFmpeg
- **Node.js:** 18+
- **Python:** 3.10+

### Recommended System Dependencies (macOS)
```bash
brew install node ffmpeg python@3.12
```

---

## 4. Quickstart Guide

### 4.1 Install Node Dependencies
```bash
npm install
```

### 4.2 Generate Audio & Timings
1. Write or update your narration text in `scripts/generate_narration.py`.
2. Run the voice synthesis script:
   ```bash
   python3 scripts/generate_narration.py
   ```
   This outputs `src/narration_timing.json` with timestamped cues.
3. Run the procedural audio mixing script:
   ```bash
   python3 scripts/generate_audio_mix.py
   ```
   This generates `public/mix.wav` with sidechain ducking under the voice.

### 4.3 Live Preview (Remotion Studio)
```bash
npm run studio
```
Opens interactive playback at `http://localhost:3000`.

### 4.4 Render Production Videos
```bash
# Render clean MP4 (no burn-in subtitles)
npm run render

# Render subtitled MP4 (mobile-optimized captions)
npm run render:subtitled

# Render vertical thumbnail cover (1080x1920)
npm run render:thumb
```

---

## 5. Safe Area & Mobile Guidelines

- **Resolution:** 1080 × 1920 (9:16 vertical)
- **Top Margin:** Keep critical text below 220px (platform header & story rings).
- **Bottom Margin:** Keep critical text above 420px (engagement icons, captions, audio title).
- **Side Margins:** Maintain at least 80px padding from left and right edges.
- **Pacing:** Introduce a camera shift, highlight, or graphic change every 2–4 seconds.
