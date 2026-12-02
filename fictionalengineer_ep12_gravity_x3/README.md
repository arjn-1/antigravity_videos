# FictionalEngineer — Ep. 12: What If Earth's Gravity Suddenly Became 3 Times Stronger?

A ~63-second vertical YouTube Short: 1080 × 1920, 30 fps, H.264 video, AAC 48 kHz audio, about −14 LUFS. Everything is drawn in code; no stock footage and no image or video AI. The production brief is in `BRIEF.md`.

## Styles (Paper Pop-up not used)
| Style | Used for | Kit |
|---|---|---|
| **10 Crayon Book** | the opening bedroom, Sam's struggles (bed, scale, stairs, backpack, floor), the tired coffee ending | `src/crayon/` |
| **84 Hologram HUD** | the gravity meter climbing 1G → 3G, the body scan showing mass unchanged and weight ×3, the stress simulation, the lab, the gravity chart, the spinning 3G Earth, the end card | `src/film/hud.tsx` |
| **71 Newsreel** | the BREAKING NEWS broadcast with the anchor, cars that can't accelerate, grounded flights, sinking birds, and the emergency city | `src/film/news.tsx` |
| **06 Blueprint** | the skyscraper under ×3 load, the sagging bridge, the engineer inspecting a crack; the blueprint then lifts into a hologram stress simulation | `src/film/blueprint.tsx` |

The hero, **Sam**, wears an orange shirt and blue jeans. He appears in crayon, in sepia newsreel (with only his shirt in colour) and as a hologram wireframe.

## Voices: Kokoro TTS, English only
| Role | Voice |
|---|---|
| Narrator | `am_fenrir`, an energetic young male storyteller (a new voice; earlier episodes used `am_michael`) |
| Sam | `am_puck` |
| News anchor | `bf_emma` |
| Scientist | `bm_george` |

Subtitles contain only the spoken narration and dialogue.

**Science note:** the script keeps mass and weight separate. A 70 kg person keeps 70 kg of mass, but under 3G they feel the weight of 210 kg. Structures fail only where they aren't designed for the load, and the simulation shows the reinforced towers standing.

## Files
| File | What |
|---|---|
| `fictionalengineer_ep12_gravity_x3.mp4` | The finished Short, with subtitles burnt in |
| `thumbnail.png`, `subtitles.srt`, `script.txt` (with speakers), `youtube_title_description.txt` | |
| `src/` | Remotion source: `Video.tsx`, `scenes/S1Wake … S6Question`, the kits listed above |
| `scripts/generate_narration.py` | Multi-voice Kokoro narration → `public/voiceover.wav`, `src/narration_timing.json`, `subtitles.srt` |
| `scripts/generate_audio_mix.py` | Music and sound effects, mixed under the voice → `public/music.wav`, `public/sfx.wav`, `public/mix.wav` |
| `render/` | The headless-Chrome frame renderer used to make this MP4. You don't need it if Remotion is installed. |

## Audio
**Music:**
1. A mysterious electronic arpeggio.
2. A heavy, comic groove while Sam struggles.
3. Energetic chaos drums for the global chaos.
4. Structural tension for the buildings.
5. A hopeful, atmospheric section for adaptation.
6. A dramatic freeze hit and a final chord.

**Sound effects:** an alarm, a gravity-activation rumble, deep impacts, heavy footsteps, slamming weight blocks, a dropped backpack, a news sting, sirens, straining engines, a jet, flapping birds, structural creaking and cracking, hologram beeps and whooshes.

## Re-render with Remotion
```bash
npm install
npx remotion studio src/index.ts
npm run render        # → out/fictionalengineer_ep12_gravity_x3.mp4
```
