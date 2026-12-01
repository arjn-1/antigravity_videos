# FictionalEngineer — Ep. 04: What If Aliens Invaded Earth?

A 51.6-second vertical YouTube Short (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, loudness ≈ −14 LUFS) in the **Paper Pop-up** style (Style 25 from `deenukhan/animation-styles`). It is built on the same pop-up book engine as Episodes 01–03. Everything is drawn in code, with no stock footage or image/video AI.

The production brief is in `BRIEF.md`. The story is framed as a hypothetical throughout: it opens with "What if…" and a paper tag reading **A WHAT-IF SCENARIO**, and it makes no predictions.

## Original alien designs (reused in every scene)
- **Mothership** (`Mothership` in `src/popup/shapes.tsx`): a long faceted crystal hull in navy and violet, with a glowing cyan equator ring, moving rows of lights, violet geometric engravings, a central iris that opens and glows, and a hexagonal energy shield.
- **Escorts** (`Escort`): arrowhead craft with a pulsing cyan core.
- **The envoy** (`Alien`): a tall, slender figure with a hexagonal head, three glowing eyes and a cyan chest seam, seen inside the blue beam.

None of these copy an existing film or game design. The nations and flags in Scene 4 are fictional too (plain colours with invented emblems).

## Files
| File | What |
|---|---|
| `whatifwired_ep04_aliens.mp4` | The finished Short, with subtitles burnt in |
| `thumbnail.png` | The mothership looming over Earth, with the title |
| `subtitles.srt` | Subtitles: spoken narration only, nothing else |
| `script.txt` | Narration by scene, with timings |
| `src/` | Remotion source: `Video.tsx`, `scenes/S1Arrival … S6Ending`, `popup/kit.tsx` (book, card and lettering engine), `popup/shapes.tsx` (aliens, Earth, Moon, buildings, cars, TV broadcast, warning sign, monitors, satellites, radar, flags, soldiers, solar system, the reusable `Person`), `components/` |
| `scripts/generate_narration.py` | Kokoro TTS narration (voice `am_michael`) → `public/voiceover.wav`, `src/narration_timing.json`, `subtitles.srt` |
| `scripts/generate_audio_mix.py` | The three audio layers and the mix: `public/music.wav`, `public/sfx.wav`, `public/mix.wav` |
| `render/` | The headless-Chrome frame renderer used to make this MP4. You don't need it if Remotion is installed. |

## Scene timeline
| Scene | Time | Beat |
|---|---|---|
| 1 Arrival | 0.0–7.3 s | "WHAT IF..." in the dark → paper Earth and Moon; the mothership slides out from behind the Moon and grows enormous; its shadow falls on Earth → "WHAT IF ALIENS INVADED EARTH?" → a person looks up as escorts streak in over the city |
| 2 Total panic | 7.3–16.7 s | Emergency broadcasts on every screen → the city under the ships: shadows, searchlights, a warning sign unfolding, cars and running crowds → "THE WORLD GOES INTO PANIC!" → soldiers and radar → crowds staring up |
| 3 First contact | 16.7–23.5 s | A blue beam descends and the three-eyed envoy appears inside it, watched from a distance → "BUT WHAT DO THEY REALLY WANT?" → the lab: monitors, a communication wave from the dish to the ship; the screens turn red for "conquer"; a beam lifts a piece of our planet for "take something" |
| 4 Biggest test | 23.5–35.0 s | A divided globe with fictional flags and forces → borders and flags fold away; leaders gather at one table → "HUMANITY MUST UNITE!" → satellites, radar and a blueprint of the unknown technology → tiny Earth tech next to the enormous ship, which raises a hexagonal shield; question marks |
| 5 Terrifying possibility | 35.0–44.5 s | The fleet circling Earth freezes; the mothership's iris opens and a signal travels down → "WE MAY NOT UNDERSTAND THEIR INTENTIONS." → one person alone under the sky → the fleet reflected in their eye (red on "war") → darkness with only the ship's lights |
| 6 Ending | 44.5–51.6 s | Earth surrounded, with a tiny person on top → "WOULD HUMANITY SURVIVE?" → zoom out to the whole solar system, the book closes → the FictionalEngineer card and tagline |

## Audio
Three separate layers, all synthesised by `scripts/generate_audio_mix.py`, so there are no samples and nothing to license. While the narrator speaks, the voice is about 10–11 dB above each of the other layers.
- **Voice:** Kokoro TTS.
- **Music:** deep and mysterious → a driving suspense ostinato → quiet mystery with a pause before the question → a powerful build → dark, dropping away before the last line → an epic, open ending that fades out.
- **Sound effects:** space ambience, the ship's engine rumble, fleet whooshes, cinematic impacts, emergency tones, sirens, a helicopter, running feet and boots, a deep hum, the energy beam, alien signals, lab and communication beeps, radar pings, the shield's energy, an alien transmission, wind, a deep paper fold and the end-card chime.

## Re-render with Remotion
```bash
npm install
npx remotion studio src/index.ts          # preview
npm run render                            # → out/whatifwired_ep04_aliens.mp4
```
To change the narration: edit `LINES` in `scripts/generate_narration.py`, run it with the Kokoro model folder and the misaki `data` folder, then run `python3 scripts/generate_audio_mix.py .`. All animation cues are read from `src/narration_timing.json`.
