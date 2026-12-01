# FictionalEngineer — Ep. 01: What If All the Oceans Suddenly Disappeared?

A 52.2-second vertical YouTube Short (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, loudness ≈ −14 LUFS) in the **Paper Pop-up** style (Style 25 from `deenukhan/animation-styles`): every scene is a pop-up book page, with cardstock layers standing up in CSS 3D, cream die-cut edges, fold lines, drop shadows and paper grain. Everything is drawn in code. No stock footage or image/video AI was used.

## Files
| File | What |
|---|---|
| `whatifwired_ep01_oceans.mp4` | The finished Short, with subtitles burnt in |
| `thumbnail.png` | A frame from the "RIGHT NOW!" peel moment (6.0 s) |
| `subtitles.srt` | The same subtitles as a separate track, in case you want to upload it too |
| `script.txt` | Narration by scene, with timings |
| `src/` | Remotion source: `Video.tsx` (timeline), `scenes/S1…S6`, `popup/kit.tsx` (book, card, paper-lettering engine), `popup/shapes.tsx` (Earth, whale, shark, coral, fish, trees, human…), `components/Subtitles.tsx` |
| `scripts/generate_narration.py` | Kokoro TTS narration (voice `am_michael`) → `public/voiceover.wav`, `src/narration_timing.json`, `subtitles.srt` |
| `scripts/generate_audio_mix.py` | Procedural suspense score + SFX (waves, whooshes, impact, paper pops, chime), ducked under the voice → `public/mix.wav` |
| `public/` | Voiceover, final mix, fonts (Lilita One, Montserrat, both under the SIL Open Font License) |
| `render/` | A headless-Chrome frame renderer used to make this MP4 where npm wasn't available. You don't need it if Remotion is installed. |

## Scene timeline
| Scene | Time | Beat |
|---|---|---|
| 1 Hook | 0.0–7.3 s | "WHAT IF..." unfolds in the dark → paper Earth pops up → headline → the four ocean layers peel off on "RIGHT NOW!" |
| 2 Catastrophe | 7.3–16.4 s | Paper reef with whale, shark and fish → the water drains → creatures stranded, coral bleaches and folds flat |
| 3 Mid hook | 16.4–19.4 s | Pull-back to the dry Earth, "BUT THAT'S NOT THE WORST PART!" with an impact |
| 4 Planet changes | 19.4–34.0 s | The water-cycle ring tears apart, clouds shrink, a rain cloud squeezes out three drops, the lake shrinks, trees and fields dry, the thermometer climbs |
| 5 Twist | 34.0–45.9 s | Earth in space with O₂ bubbles from the old ocean basins, which burst → a lone paper figure on cracked ground as the sun rises, "A WORLD WITHOUT OCEANS." |
| 6 Ending | 45.9–52.2 s | The pop-up book folds shut → the glowing "FictionalEngineer" card and tagline |

## Re-render with Remotion
```bash
npm install
npx remotion studio src/index.ts          # preview
npm run render                            # → out/whatifwired_ep01_oceans.mp4
```
To change the narration: edit `LINES` in `scripts/generate_narration.py` and run it with the Kokoro model folder (`kokoro-v1.0.onnx`, `voices-v1.0.bin`, `config.json`) and the misaki `data` folder (used for the phonemes), then run `python3 scripts/generate_audio_mix.py .`. All scene cues are read from `src/narration_timing.json`, so the animation follows the new timing.

Note: when you zoom the camera, keep the floor and back pages in their own 3D stage, as `Book` in `popup/kit.tsx` does. If they share one 3D context with the standing cards, Chrome sorts the depths wrongly once the camera is past about 1.1×.
