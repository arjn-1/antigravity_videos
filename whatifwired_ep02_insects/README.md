# FictionalEngineer — Ep. 02: What If All Insects Disappeared From Earth?

A 53.8-second vertical YouTube Short (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, loudness ≈ −14 LUFS) in the **Paper Pop-up** style (Style 25 from `deenukhan/animation-styles`). It is built on the same pop-up book engine as Episode 01: cardstock layers stand up in CSS 3D, with cream die-cut edges, fold lines, drop shadows and paper grain. Everything is drawn in code. No stock footage or image/video AI was used.

The production brief is in `BRIEF.md`.

## Files
| File | What |
|---|---|
| `whatifwired_ep02_insects.mp4` | The finished Short, with subtitles burnt in |
| `thumbnail.png` | The "ALL INSECTS DISAPPEARED FROM EARTH?" moment |
| `subtitles.srt` | Subtitles: spoken narration only, nothing else |
| `script.txt` | Narration by scene, with timings |
| `src/` | Remotion source: `Video.tsx` (timeline), `scenes/S1…S6`, `popup/kit.tsx` (book, card and paper-lettering engine), `popup/shapes.tsx` (Earth, flowers, bees, butterflies, ants, birds, frog, bat, hedgehog, fruit trees, grain, farmer, table food…), `components/Subtitles.tsx`, `components/Logo.tsx` |
| `scripts/generate_narration.py` | Kokoro TTS narration (voice `am_michael`) → `public/voiceover.wav`, `src/narration_timing.json`, `subtitles.srt` |
| `scripts/generate_audio_mix.py` | Builds the three audio layers and the mix: `public/music.wav`, `public/sfx.wav`, `public/mix.wav` |
| `public/` | Fonts (Lilita One, Montserrat; SIL Open Font License) and the audio files above |
| `render/` | The headless-Chrome frame renderer used to make this MP4. You don't need it if Remotion is installed. |

## Scene timeline
| Scene | Time | Beat |
|---|---|---|
| 1 Opening hook | 0.0–9.2 s | "WHAT IF..." unfolds in the dark → paper Earth with a flower meadow, bees, butterflies and marching ants → every insect peels away → "ALL INSECTS DISAPPEARED FROM EARTH?" → crossed-out bee, butterfly and ant badges → confetti on "AMAZING?" |
| 2 First warning | 9.2–19.2 s | Flowers with pollinators that vanish → a pollen trail with no one to carry it, crossed out → a farmer as apples and almonds thin out and berries wilt → "NO POLLINATORS. FEWER CROPS." |
| 3 Mid hook | 19.2–21.8 s | A bird and a frog search an empty forest → the food-chain pyramid: its insect layer peels away and every layer above falls → "AND THE FOOD CHAIN STARTS COLLAPSING!" |
| 4 Nature falls apart | 21.8–36.7 s | Bird, frog, bat, hedgehog and lizard searching (question marks) → a thinning flock, a row of frogs and a crashing graph → dead leaves pile up, the nutrient-cycle ring slows and greys → zoom-out over a sick forest |
| 5 Big twist | 36.7–47.3 s | A dinner table emptying while the price tag climbs → "HUMANITY WOULD FEEL IT TOO." → the farmer by damaged crops, where only wind-pollinated grain survives → the paper Earth getting damaged |
| 6 Ending | 47.3–53.8 s | One flower alone, with a butterfly's outline that fades → "A WORLD WITHOUT INSECTS." → zoom out to Earth, the book closes → the FictionalEngineer card and tagline |

## Audio
Everything is synthesised by `scripts/generate_audio_mix.py`, so there are no samples and nothing to license. There are three layers. During narration, the music sits about 10 dB below the voice and the sound effects about 9 dB below.
- **Voice:** Kokoro TTS.
- **Music:** a mysterious opening → suspense with a pulse → a dark hit at the mid hook → a low atmospheric bed → a serious build → an open, emotional fade-out.
- **Sound effects:** bees buzzing, birds chirping, gentle wind, paper unfolding and folding, whooshes, cinematic impacts, falling and collapsing thuds, leaf rustles, a price-tag ding and the end-card chime.

## Re-render with Remotion
```bash
npm install
npx remotion studio src/index.ts          # preview
npm run render                            # → out/whatifwired_ep02_insects.mp4
```
To change the narration: edit `LINES` in `scripts/generate_narration.py` and run it with the Kokoro model folder (`kokoro-v1.0.onnx`, `voices-v1.0.bin`, `config.json`) and the misaki `data` folder, then run `python3 scripts/generate_audio_mix.py .`. All scene cues are read from `src/narration_timing.json`, so the animation follows the new timing.
