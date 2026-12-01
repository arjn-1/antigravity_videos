# FictionalEngineer — Ep. 06: What If the World's Average IQ Suddenly Fell Below 60?

A 53.0-second vertical YouTube Short (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, loudness ≈ −14 LUFS) in the **Paper Pop-up** style (Style 25 from `deenukhan/animation-styles`). It is built on the same pop-up book engine as Episodes 01–05. Everything is drawn in code, with no stock footage or image/video AI.

The production brief is in `BRIEF.md`. The story is a fictional global scenario, not a prediction.

## Handled with care
- **IQ is not worth.** The video treats IQ as one limited measure. It shows systems struggling, not people being mocked.
- **People are shown as capable.** The diverse cast (`CAST` in `src/popup/shapes.tsx`) is shown working, teaching, learning and helping each other. Confusion comes across through the situation: tangled instructions, question-mark warning signs, error screens. There are no exaggerated faces or demeaning behaviour.
- **The answer is cooperation.** The twist is about shared knowledge, clear communication, accessible education and support, not about who is "smart".

## Files
| File | What |
|---|---|
| `whatifwired_ep06_iq_below_60.mp4` | The finished Short, with subtitles burnt in |
| `thumbnail.png` | The glowing "60" over the paper Earth, with the title |
| `subtitles.srt` | Subtitles: spoken narration only, nothing else |
| `script.txt` | Narration by scene, with timings |
| `src/` | Remotion source: `Video.tsx`, `scenes/S1Question … S6Ending`, `popup/kit.tsx` (book, card and lettering engine), `popup/shapes.tsx` (paper brain with dimming neural links, traffic light, rocket, power plant, gears, warning signs, the Earth, the diverse `Person` cast and more), `components/` |
| `scripts/generate_narration.py` | Kokoro TTS narration (voice `am_michael`) → `public/voiceover.wav`, `src/narration_timing.json`, `subtitles.srt` |
| `scripts/generate_audio_mix.py` | The three audio layers and the mix: `public/music.wav`, `public/sfx.wav`, `public/mix.wav` |
| `render/` | The headless-Chrome frame renderer used to make this MP4. You don't need it if Remotion is installed. |

## Scene timeline
| Scene | Time | Beat |
|---|---|---|
| 1 The terrifying question | 0.0–8.3 s | "WHAT IF..." in the dark → a paper Earth ringed with tiny people → a giant glowing "60" pops up and flashes → "WHAT IF THE WORLD'S AVERAGE IQ FELL BELOW 60?" → a paper brain whose neural links dim, and the Earth flickers |
| 2 Breaking down | 8.3–17.2 s | A paper city: traffic lights fault, a train halts, a power-plant control room fills with confusing warnings, workers face a tangled instruction sheet → "MODERN LIFE BECOMES HARDER TO MANAGE!" → transport, electricity, healthcare and communication cards → a world map flashing red |
| 3 The technology problem | 17.2–27.3 s | A lab whose screens turn to errors → a rocket countdown freezes → a satellite drifts → a futuristic city dims → mid-video hook "AND OUR TECHNOLOGY COULD STALL!" and a shutdown |
| 4 Society adapts | 27.3–37.6 s | A classroom where dense textbooks fold away for picture cards, diagrams and hands-on learning → a hospital with simple visual instructions → "SOCIETY MUST ADAPT!" → clear communication, practical training, supportive systems → a globe linked by glowing lines |
| 5 The realisation | 37.6–47.0 s | A city with fewer automated systems → a team working from simple picture instructions; a community garden, a workshop, a support centre → a complex machine vs a simple tool used together → knowledge passed hand to hand → "KNOWLEDGE KEEPS CIVILISATION ALIVE!" as the Earth glows again |
| 6 Ending | 47.0–53.0 s | Communities rebuilding a city on the globe under a glowing brain → "COULD CIVILISATION SURVIVE?" → zoom out into space, the book closes → the FictionalEngineer card and tagline |

## Audio
Three separate layers, all synthesised by `scripts/generate_audio_mix.py`, so there are no samples and nothing to license. While the narrator speaks, the voice is about 12–13 dB above each of the other layers.
- **Voice:** Kokoro TTS.
- **Music:** a mysterious low opening with a hit on "60" → a suspense ostinato → a building pulse that cuts to a deep drone at the shutdown → serious strings that turn hopeful → an inspiring arpeggio build → a hopeful, open ending that fades out.
- **Sound effects:** a deep rumble, paper unfolding, electronic pulses, a title whoosh, a power-down as the brain dims, city traffic and horns, signal beeps, train brakes, warning beeps, computer beeps and error buzzes, a stuck countdown, a mechanical shutdown and impact, classroom murmur, a hospital monitor, soft chimes, workshop taps, birds, sparkles, the book closing and the end chime.

## Re-render with Remotion
```bash
npm install
npx remotion studio src/index.ts          # preview
npm run render                            # → out/whatifwired_ep06_iq_below_60.mp4
```
To change the narration: edit `LINES` in `scripts/generate_narration.py`, run it with the Kokoro model folder and the misaki `data` folder, then run `python3 scripts/generate_audio_mix.py .`. All animation cues are read from `src/narration_timing.json`.
