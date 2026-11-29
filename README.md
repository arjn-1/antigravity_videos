# A Field of Gold – Birbal's Clever Test (Akbar & Birbal Series, Ep. 1)

A 56.7-second animated vertical short video (`1080 × 1920`, 30 FPS) based on the classic Indian folktale of Akbar and Birbal.

Built with **Remotion (React + TypeScript + SVG Canvas)**, **Kokoro Neural TTS (Voice: `am_michael`)**, and **Procedural Royal Indian Audio Synthesis (SciPy/NumPy + FFmpeg)**.

---

## 1. Project Deliverables

- `a_field_of_gold.mp4` – Final animated video (`1080×1920`, `30 FPS`, `H.264` + `AAC 48 kHz`, `56.68s`).
- `voiceover.wav` – Kokoro-generated narration audio (`am_michael`, `24 kHz`, normalized to `-1.0 dBFS`).
- `subtitles.srt` – English subtitles with golden keyword highlights synchronized to narration cues.
- `script.txt` – The complete 7-scene narration script.
- `thumbnail.png` – High-contrast 9:16 vertical cover poster (`1080×1920`).
- `src/` – Full editable Remotion animation source code.

---

## 2. Narrative Structure

| Scene | Duration | Beat | Visual Description |
|---|---|---|---|
| **Scene 1** | 0.0s – 7.4s | The Hook | Glowing radiant golden seed, dramatic camera zoom, amazed stick observer. |
| **Scene 2** | 7.4s – 12.6s | The Court Gathers | Imperial Delhi courtroom, Emperor Akbar on throne, Birbal standing with folded arms. |
| **Scene 3** | 12.6s – 24.1s | Birbal's Challenge | Birbal presents golden seed pouch; thought bubble displays imaginary gold-bearing tree. |
| **Scene 4** | 24.1s – 30.7s | The Silence | Courtiers freeze in guilt: one scratches head, one sweats nervously, another hides. |
| **Scene 5** | 30.7s – 37.5s | Even the Emperor | Dramatic close-up on Akbar as his hand slowly lowers in self-reflection. |
| **Scene 6** | 37.5s – 48.7s | The Revelation | Birbal reveals the test; warm golden wisdom aura; Akbar nods in smiling approval. |
| **Scene 7** | 48.7s – 56.7s | Moral | Title card: *"HONESTY IS GREATER THAN PERFECTION."* with resonant royal chime. |

---

## 3. Tech Stack & Dependencies

- **Node.js 18+** & **FFmpeg** (`brew install node ffmpeg`)
- **Python 3.12+** with `kokoro-onnx`, `espeakng-loader`, `soundfile`, `numpy`, `scipy`
- **Remotion 4.0** (React 18 + TypeScript 5)

---

## 4. Re-rendering Instructions

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Regenerate Voiceover & Audio Mix (Optional)
```bash
# Generate voiceover & timing JSON
python3 scripts/generate_narration.py

# Generate royal Indian music & sound effects mix
python3 scripts/generate_audio_mix.py
```

### Step 3: Render Final Video & Thumbnail
```bash
# Render subtitled production MP4
npx remotion render src/index.ts ExplainerVideoSubtitled a_field_of_gold.mp4

# Render thumbnail poster
npx remotion still src/index.ts VideoThumbnail thumbnail.png --frame=0
```
