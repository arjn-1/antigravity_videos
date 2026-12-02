# FictionalEngineer — Ep. 14: What If You Shrank to the Size of an Ant… but Kept Your Human Strength?

An ~89-second vertical YouTube Short (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, about −14 LUFS). Everything is drawn in code, with no stock footage and no image or video AI.

It is a thought experiment. Keeping full human force at ant size is stated as a **fictional rule**, not as real biology. The physics of the tiny world (square-cube law, air resistance, surface tension, heat loss) is presented realistically. The production brief is in `BRIEF.md`.

## Styles
| Style | Used for |
|---|---|
| **62 Claymation** (`src/kit/clay.tsx`) | the bedroom shrink and giant bed, the carpet jungle, biscuit mountain, the cat, the ant neighbourhood, the spider on the leaf |
| **84 Hologram HUD** (`src/film/hud.tsx`) | height scan (175 cm → 1.8 cm next to an ant), force readouts, surface tension, splash data, square-cube graphs, thermal scan, threat alert, end card |
| **51 Sticker Explainer** (`src/film/sticker.tsx`) | sugar-cube lift, toy-car shove, giant-coin shield, ant strength callouts |
| **06 Blueprint** (`src/film/blueprint.tsx`) | raindrop vs you, full-size vs tiny human (×1/110), drop test with air resistance |

The hero is **Leo**, defined in `src/kit/leo.tsx`: brown hair, a teal hoodie with a yellow bolt, navy shorts and red sneakers. He is a single shape set drawn three ways (clay, sticker and hologram), so he stays the same character across all four styles.

## Voices (Kokoro TTS, English only)
- **Narrator:** `af_bella`, an energetic young female adventure storyteller. This is new; Ep. 12 used `am_fenrir` and Ep. 13 used `am_liam`.
- **Leo:** `am_eric`.

Subtitles contain only the spoken narration and dialogue.

## Files
| File | What |
|---|---|
| `fictionalengineer_ep14_ant_sized.mp4` | The finished Short, with subtitles burnt in |
| `thumbnail.png`, `subtitles.srt`, `script.txt`, `youtube_title_description.txt` | Thumbnail, subtitles, script with speakers, and the YouTube title and description |
| `src/` | Remotion source: `scenes/S1Shrink … S7Spider`, plus the kits listed above |
| `scripts/generate_narration.py`, `scripts/generate_audio_mix.py` | Kokoro narration; synthesised music and sound effects plus the mix |
| `render/` | The headless-Chrome frame renderer used to make this MP4 |

## Audio
**Music:**
- mysterious adventure at the open;
- playful marimba and pizzicato for the shrink and strength scenes;
- suspense as the cat appears;
- creepy pizzicato for the insects;
- tense drums for the water;
- a curious synth arpeggio for the science;
- a spider sting, then the closing theme.

**Sound effects:** magical shrink, deep impacts, heavy scrapes, giant cat steps, purr and growl, ant footsteps, insect buzz, droplets and splashes, bird wings, spider skitter, HUD beeps and whooshes.

## Re-render with Remotion
```bash
npm install
npx remotion studio src/index.ts
npm run render        # → out/fictionalengineer_ep14_ant_sized.mp4
```
