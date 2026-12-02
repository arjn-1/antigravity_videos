# FictionalEngineer — Ep. 11: What If Everything on Earth Suddenly Froze?

A 60-second vertical YouTube Short (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, ≈ −14 LUFS). Everything is drawn in code, with no stock footage or image/video AI. The production brief is in `BRIEF.md`.

## Style
The whole video uses **Style 10, Crayon Book**, from `deenukhan/animation-styles`:
- **Kit:** `src/crayon/kit.tsx` and `core.ts`.
- **Lines:** colouring-book ink outlines that "boil" (re-trace every 3 frames).
- **Colour and paper:** waxy zig-zag fills masked by a wax-tooth noise filter, on warm cream paper.
- **Transitions:** crayon scribble wipes between scenes.

**Freezing effects, `src/crayon/ice.tsx`:** everything is drawn in the same crayon language:
- crayon snowflakes and falling snow;
- waxy frost creeping in from the frame edges, with ink ice-crystal branches;
- icicles, snow caps and cracks that draw themselves;
- an icy wave front;
- a giant crayon thermometer;
- frost-able buildings, cars and trees, and winter hats and scarves.

**Cast:** Maya (orange top, puff hair) and her Mom and Dad recur throughout.

## Files
| File | What |
|---|---|
| `fictionalengineer_ep11_great_freeze.mp4` | The finished Short, with subtitles burnt in |
| `thumbnail.png` | Thumbnail frame |
| `subtitles.srt` | Subtitles: spoken narration only |
| `script.txt` | Narration by scene, with timings |
| `youtube_title_description.txt` | YouTube title and description |
| `src/` | Remotion source: `Video.tsx`, `scenes/S1Freeze … S6Question`, `crayon/` (kit, ice effects, scene props), `components/Subtitles.tsx` |
| `scripts/generate_narration.py` | Kokoro TTS narration (voice `am_michael`) → `public/voiceover.wav`, `src/narration_timing.json`, `subtitles.srt` |
| `scripts/generate_audio_mix.py` | The three audio layers and the mix: `public/music.wav`, `public/sfx.wav`, `public/mix.wav` |
| `render/` | The headless-Chrome frame renderer used to make this MP4. You don't need it if Remotion is installed. |

## Scene timeline
| Scene | Time | Beat |
|---|---|---|
| 1 The freezing begins | 0:00–0:06.7 | The video opens on a shock frame: frost slams in and "THE GREAT FREEZE!" cracks across the screen. The frost shatters away to a lively crayon city with cars, people and birds. An icy wave then sweeps across, frosting buildings, roads, trees, cars and people, while a giant thermometer plunges from 24 °C to −48 °C. |
| 2 Cities turn into ice | 0:06.7–0:17.6 | Skyscrapers turn into ice sculptures. A car spins out on the slippery road, other cars are buried in snow, and Dad slips. A pipe freezes and bursts. The family huddles under one blanket by a frosted window, then a wide dusk shot shows the frozen city. |
| 3 What happens to nature? | 0:17.6–0:27.9 | A snowy forest with a shivering deer. A bird pecks frozen ground beside an empty feeder, and a fox and a rabbit hunt for shelter. An icy wave kills the crops. A lake ices over from the shore, then a wide frozen valley ("NATURE IN CRISIS"). |
| 4 Oceans and food crisis | 0:27.9–0:37.1 | Supermarket shelves empty, a "SOLD OUT" sign appears and the title reads "FOOD CRISIS!". The family stares into a nearly empty fridge. Ice plates spread across the ocean *surface* while fish still swim below, and a fishing boat gets trapped. A snowed-in farm and a stuck food truck get a red "X". |
| 5 Can humanity survive? | 0:37.1–0:48.5 | Underground, people gather round a glowing heater. Scientists watch a temperature graph trend down. A cutaway shows warm bunkers under the snow, and Maya tends a greenhouse under pink grow-lights. The camera pulls back to a frozen Earth with one warm glow, "HOW LONG?" and a ticking clock. |
| 6 Final twist and question | 0:48.5–1:00 | A white-and-blue crayon Earth in space. City lights sprout on "rebuild", then flicker out as ice swallows the globe on "frozen world forever". "COULD YOU SURVIVE THE GREAT FREEZE?" appears, frost slams in and cracks, and the FictionalEngineer end card shows "QUESTION REALITY. EXPLORE POSSIBILITIES." |

## Audio
There are three separate layers, all synthesised by `scripts/generate_audio_mix.py`, so there are no samples. While the narrator speaks, the voice is about 11 dB above both the music and the effects.
- **Voice:** Kokoro TTS.
- **Music:** a mysterious shock open, then a tension pulse that keeps building, cold eerie bells, crisis drums, a warm atmospheric shelter theme, and a dramatic slam with a final chord.
- **Sound effects:** cold wind, a snowstorm, icy cracking, frost-spreading crackle, glass and ice hits, a car skid, a pipe burst, a heater hum, instrument beeps, a ticking clock, a low rumble and deep cinematic impacts.

## Re-render with Remotion
```bash
npm install
npx remotion studio src/index.ts          # preview
npm run render                            # → out/fictionalengineer_ep11_great_freeze.mp4
```
