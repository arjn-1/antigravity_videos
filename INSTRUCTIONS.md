# Step-by-Step Operations & Production Manual

This guide outlines how to build, test, and render new vertical video explainer topics using the Antigravity Video Production Framework.

---

## 1. Directory Layout

```
antigravity_videos/
├── scripts/
│   ├── generate_narration.py    # Generates speech WAV, subtitles (.srt), and timestamp JSON
│   └── generate_audio_mix.py    # Synthesizes music, triggers SFX, ducks background score
├── src/
│   ├── components/
│   │   ├── Atmosphere.tsx       # Radial gradients, grid perspective, moving dust motes
│   │   ├── Subtitles.tsx        # Dynamic animated speech bubble subtitles
│   │   └── Thumbnail.tsx        # High-contrast poster layout
│   ├── scenes/
│   │   ├── Scene1Hook.tsx
│   │   ├── Scene2RelatableExample.tsx
│   │   ├── Scene3CoreMechanism.tsx
│   │   ├── Scene4Contrast.tsx
│   │   └── Scene5Resolution.tsx
│   ├── Video.tsx                # Master timeline sequenced from narration_timing.json
│   ├── Root.tsx                 # Remotion root configuration
│   └── index.ts                 # Entry point
```

---

## 2. Writing a New Topic Script

Keep the script concise (100–120 words for ~50 seconds). Segment into 5 logical beats:

1. **Hook:** Bold question or counterintuitive statement.
2. **Relatable Example:** Familiar everyday scenario.
3. **Core Mechanism:** What actually happens behind the scenes.
4. **Contrast / Reality Check:** Clarify common misconception.
5. **Resolution:** Core rule or takeaway + call to action.

Save your lines in `scripts/generate_narration.py`.

---

## 3. Running Narration & Audio Pipeline

```bash
# 1. Run Text-to-Speech
python3 scripts/generate_narration.py

# 2. Run Sound Engine & Ducking Mix
python3 scripts/generate_audio_mix.py
```

### Audio Quality Standards:
- **Speech Peak:** Normalised to `-1.0 dBFS`.
- **Music Ducking:** Automatically drops by ~70% during active speech.
- **Sample Rate:** `48,000 Hz`, 16-bit PCM stereo output (`public/mix.wav`).

---

## 4. Visual Motion Principles

1. **Continuous Camera Drift:**
   Always apply subtle scaling (`interpolate(frame, [0, dur], [1.0, 1.08])`) or slight pans to prevent static frames.
2. **Spring Physics for Elements:**
   Use Remotion's `spring()` with `damping: 14`, `stiffness: 180` for natural pop-in animations.
3. **High Contrast Color Hierarchy:**
   - Dark background: Deep slate / navy (`#070B14`, `#0F172A`).
   - Accents: Emerald (`#10B981`), Amber (`#F59E0B`), Red alert (`#EF4444`).
   - Text: White (`#F8FAFC`) with dark text-shadows for legibility.

---

## 5. Rendering & Quality Checklist

Before publishing, verify:
- [ ] Duration is under 60 seconds (target: 50–55s).
- [ ] No key typography intersects the top 220px or bottom 420px.
- [ ] Audio waveform does not clip (`max_volume <= -1.0 dB`).
- [ ] Captions align with spoken phonemes.

Run renders:
```bash
npx remotion render src/index.ts ExplainerVideo out/final_video.mp4
npx remotion render src/index.ts ExplainerVideoSubtitled out/final_video_subtitled.mp4
npx remotion still src/index.ts VideoThumbnail out/thumbnail.png --frame=0
```
