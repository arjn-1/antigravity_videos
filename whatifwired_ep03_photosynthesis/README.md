# FictionalEngineer — Ep. 03: What If Humans Could Photosynthesize Like Plants?

A 51.0-second vertical YouTube Short (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, loudness ≈ −14 LUFS) in the **Paper Pop-up** style (Style 25 from `deenukhan/animation-styles`). It is built on the same pop-up book engine as Episodes 01–02, with one paper character who stays the same in every scene: the person who turns leafy green. Everything is drawn in code, with no stock footage or image/video AI.

The production brief is in `BRIEF.md`.

**The science, kept honest:** photosynthetic skin is presented as an imaginary ability, not something human bodies can do. The video's conclusion is that sunlight might help, but our bodies need far more energy than skin could capture, so we'd still need food.

## Files
| File | What |
|---|---|
| `whatifwired_ep03_photosynthesis.mp4` | The finished Short, with subtitles burnt in |
| `thumbnail.png` | The glowing green person under the sun, with the title |
| `subtitles.srt` | Subtitles: spoken narration only, nothing else |
| `script.txt` | Narration by scene, with timings |
| `src/` | Remotion source: `Video.tsx`, `scenes/S1…S6`, `popup/kit.tsx` (book, card and lettering engine), `popup/shapes.tsx` (the reusable `Person` with green, leaves, glow, tired, sitting and arm poses; `Beams`, `Arrow`, `Meter`, `Bar`, `Magnifier`, `Badge`, `Icon`, `PotPlant`, `Building`, Earth, sun, trees, food), `components/Subtitles.tsx`, `components/Logo.tsx` |
| `scripts/generate_narration.py` | Kokoro TTS narration (voice `am_michael`) → `public/voiceover.wav`, `src/narration_timing.json`, `subtitles.srt` |
| `scripts/generate_audio_mix.py` | The three audio layers and the mix: `public/music.wav`, `public/sfx.wav`, `public/mix.wav` |
| `render/` | The headless-Chrome frame renderer used to make this MP4. You don't need it if Remotion is installed. |

## Scene timeline
| Scene | Time | Beat |
|---|---|---|
| 1 Big hook | 0.0–7.9 s | "WHAT IF..." in the dark → a paper person under a paper sun; beams fall, leaves sprout, skin turns glowing green → "WHAT IF HUMANS COULD PHOTOSYNTHESIZE?" → crossed-out cooking, groceries and breakfast badges |
| 2 Goodbye, food? | 7.9–17.0 s | Waking with a yawn and pushing breakfast aside → outside under the sun: sunlight arrows, a magnifier on the leaf-like skin structures, water and CO₂ in, sugar out → lying on a beach towel: "JUST ADD SUNLIGHT!" |
| 3 The world changes | 17.0–25.7 s | A paper city soaking up sun (rooftop sunbather, park, an empty CAFE and MARKET) → the impact: "BUT THERE'S A HUGE PROBLEM!" → a bar chart: the energy NEEDED towers over what SKIN could make |
| 4 Science twist | 25.7–37.4 s | "WHY?" → a broad-leafed plant and its light-catching structures → the person's energy meter rises a little and stops; a leafy plant beside them shows the surface-area gap; brain and muscles burn energy; the meter drains, they tire and look at food → "NOT ENOUGH ENERGY!" |
| 5 Reality check | 37.4–45.2 s | Clouds cover the sun, the meter empties, "z z" → a dash to the table to eat → split screen: plant on sunlight alone vs. person eating in the sun → "SUNLIGHT ALONE WOULDN'T BE ENOUGH!" |
| 6 Ending | 45.2–51.0 s | Lunch under a tree while the little potted plant winks → "WOULD YOU STILL EAT FOOD?" → zoom out to the paper Earth, the book closes → the FictionalEngineer card and tagline |

## Audio
Three separate layers, all synthesised by `scripts/generate_audio_mix.py`, so there are no samples and nothing to license. While the narrator speaks, the voice is about 12–13 dB above each of the other layers.
- **Voice:** Kokoro TTS.
- **Music:** curious → cheerful plucked ostinato → suspense pulse on the problem → ticking bed → build → inspiring, open ending with a smooth fade.
- **Sound effects:** morning birds, paper unfolding and folding, a magical glow when the skin turns green, sunlight activation, sparkles, whooshes, city hum and horns, a cinematic impact, an energy charge and a descending tone, crackling burn, a cloud-cover whoosh, a comic low-energy "wah-wah", and the end-card chime.

## Re-render with Remotion
```bash
npm install
npx remotion studio src/index.ts          # preview
npm run render                            # → out/whatifwired_ep03_photosynthesis.mp4
```
To change the narration: edit `LINES` in `scripts/generate_narration.py`, run it with the Kokoro model folder and the misaki `data` folder, then run `python3 scripts/generate_audio_mix.py .`. All animation cues are read from `src/narration_timing.json`.
