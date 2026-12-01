# FictionalEngineer — Ep. 07: What If Schools Disappeared and AI Taught Everyone?

A 53.3-second vertical YouTube Short (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, loudness ≈ −14 LUFS) in the **Crayon Book** style (Style 10 from `deenukhan/animation-styles`). Everything is drawn in code, with no stock footage or image/video AI.

The production brief is in `BRIEF.md`. The story is hypothetical and shows both sides: what personal AI tutors could do well, and what children could lose without schools.

## The crayon style
The drawing engine in `src/crayon/` adapts the Style 10 reference implementation (`src/styles/drawn/paint.tsx` and `core.ts` in the animation-styles repo, MIT licence):
- **Wax fills:** each shape is coloured with a single continuous zig-zag crayon stroke. A scan-line fill of the polygon is joined end to end, with slight overshoot past the outline like a child colouring in.
- **Wax tooth:** a fractal-noise mask (`feTurbulence` → alpha threshold) leaves the paper showing through the wax, and a low-frequency displacement makes the strokes waver.
- **Colouring-book outlines:** dark ink lines wobble and **boil on threes**, redrawn every third frame with one of three seeds, like the reference.
- **Drawn on in real time:** every object has a `draw` value, so the outline traces on first and then the wax colours it in.
- **Lettering and transitions:** titles are crayon lettering drawn on left to right, and scenes change with a full-page crayon scribble wipe. Everything sits on warm cream paper with grain, and crayon sticks lie at the bottom of the page.

## The cast (`src/crayon/kit.tsx`)
- **`Robot`:** the same friendly AI teacher in every scene. It has a rounded sky-blue body, an antenna bulb, and a screen face with happy, talk, think, wow, sad, question and error expressions.
- **`Kid`:** diverse children and adults (teachers) with simple hand-drawn expressions, the same designs throughout.

## Files
| File | What |
|---|---|
| `whatifwired_ep07_schools_ai.mp4` | The finished Short, with subtitles burnt in |
| `thumbnail.png` | The friendly AI robot with the title |
| `subtitles.srt` | Subtitles: spoken narration only, nothing else |
| `script.txt` | Narration by scene, with timings |
| `src/` | Remotion source: `Video.tsx`, `scenes/S1End … S6Future`, `crayon/core.ts` + `crayon/kit.tsx` (the crayon engine and cast), `components/` (subtitles, crayon end card) |
| `scripts/generate_narration.py` | Kokoro TTS narration (voice `am_michael`) → `public/voiceover.wav`, `src/narration_timing.json`, `subtitles.srt` |
| `scripts/generate_audio_mix.py` | The three audio layers and the mix: `public/music.wav`, `public/sfx.wav`, `public/mix.wav` |
| `render/` | The headless-Chrome frame renderer used to make this MP4. You don't need it if Remotion is installed. |

## Scene timeline
| Scene | Time | Beat |
|---|---|---|
| 1 The end of schools? | 0.0–5.8 s | "WHAT IF..." in crayon on a dark page → a school draws itself in, its bell rings → it squashes into a closed notebook → the AI robot appears with a glowing tablet, surrounded by books, a computer, children and stars → "WHAT IF SCHOOLS DISAPPEARED AND AI TAUGHT EVERYONE?" |
| 2 Your personal AI teacher | 5.8–16.7 s | A child at a desk at home with the robot on a tablet; maths with crayon drawings, planets, a dinosaur and diagrams → a second student learning a language → a third exploring a solar system → "ONE STUDENT. ONE PERSONAL AI TEACHER." → help at any time of day |
| 3 Education changes forever | 16.7–24.6 s | A crayon world map where schools rub out and glowing screens pop up → students learning in a bedroom, a garden and a library → a big AI brain linking to them → mid-video hook "BUT CAN AI REALLY REPLACE SCHOOL?" |
| 4 What students could lose | 24.6–35.1 s | An empty playground, a swing and a lone football → empty desks and a child alone with a tablet → faded memories of friends, teamwork and a teacher's help → "NO CLASSROOMS. NO REAL-LIFE SCHOOL COMMUNITY?" → the robot tries to read a sad child's face, and a big question mark appears |
| 5 The biggest danger | 35.1–44.2 s | The robot teaches "2 + 2 = 5" with an error face and a giant red "?" → "AI IS POWERFUL. BUT NOT PERFECT." → a student with no Wi-Fi looking at a glowing classroom out of reach → a split page and a tilted seesaw → a library, a helper and a shared tablet level it again |
| 6 The future of learning | 44.2–53.3 s | The classroom returns: kids paint, build a robot, experiment, with AI helpers → a human teacher and the robot side by side, high-fiving → "AI TEACHERS OR HUMAN TEACHERS?" → a crayon Earth circled by books, computers and children → the notebook cover slams shut → the FictionalEngineer card |

## Audio
Three separate layers, all synthesised by `scripts/generate_audio_mix.py`, so there are no samples and nothing to license. While the narrator speaks, the voice is about 16–17 dB above each of the other layers.
- **Voice:** Kokoro TTS.
- **Music:** a curious music-box opening → a cheerful, futuristic groove → suspense on "here's the catch" → an emotional, lonely melody → a suspense pulse that turns hopeful → an inspiring, fading ending.
- **Sound effects:** crayon scribbling, a school bell and its distant echo, a paper fold and thud, the robot powering on, magic and sparkles, soft notifications, digital connection pings, a suspense riser and impact, playground wind, faint children, error buzzes, a no-signal tone, classroom sounds, a whoosh, the notebook closing and the end chime.

## Re-render with Remotion
```bash
npm install
npx remotion studio src/index.ts          # preview
npm run render                            # → out/whatifwired_ep07_schools_ai.mp4
```
To change the narration: edit `LINES` in `scripts/generate_narration.py`, run it with the Kokoro model folder and the misaki `data` folder, then run `python3 scripts/generate_audio_mix.py .`. All animation cues are read from `src/narration_timing.json`.
