# FictionalEngineer — Ep. 09: What If Every Car, Train and Plane Disappeared?

An 87.6-second vertical YouTube Short (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, loudness ≈ −14 LUFS). Everything is drawn in code, with no stock footage or image/video AI.

The production brief is in `BRIEF.md`. The scenario is hypothetical: consequences are told as "could" and "might", and no statistics are invented.

The emotional arc: **shock → confusion → global crisis → surprise → adaptation → final question.**

## Four styles, one film
The film uses four styles from `deenukhan/animation-styles`, each re-implemented from its reference code in `src/film/`. No other styles appear.

| Style | Used for | Technique (from the reference) |
|---|---|---|
| **71 Newsreel** (primary): `film/news.tsx` | the disappearance, stranded crowds, hospitals, headlines, the empty highway, the end card | sepia palette; handheld punch-ins on twos; flicker, vignette, grain, scratches and flecks; slanted headline banners; spinning newspapers; cream diagonal wipes; sepia cars, buses, motorbikes, trains and planes that "poof" away |
| **84 Hologram HUD**: `film/hud.tsx` | the global transport map, routes going dark, departure boards, hospital supply gauges, alerts, the connected-cities network | cyan glow, dot grid, scanlines, corner brackets, mono readouts, panels, gauges, graphs, red alarm states, glitches; also layered over newsreel shots |
| **51 Sticker Explainer**: `film/sticker.tsx` | the food crisis, the surprise upside, communities sharing locally | die-cut stickers with thick white borders (morphology-dilate filter) and shadows, slap-in overshoot on twos, word stickers and burst badges |
| **06 Blueprint**: `film/blueprint.tsx` | the adaptation plans: walking routes, a bicycle, a handcart, a new local network | blueprint blue with a fine and a major grid; mottled paper; a chalky line mask; centre lines, dimension lines with arrowheads, a title block; every line is traced on as it's drafted |

**The hero (`film/hero.tsx`)** is the same young adult as in Episode 8: an orange hoodie, spiky dark hair and an expressive face. In newsreel shots he is the only colour in a sepia world. In sticker shots he is a full-colour sticker. In blueprint shots he is redrawn as a white technical line drawing (`<Hero bp/>`) with the same proportions, hair and hoodie, so he is recognisable in every style.

## Files
| File | What |
|---|---|
| `whatifwired_ep09_no_vehicles.mp4` | The finished Short, with subtitles burnt in |
| `thumbnail.png` | Thumbnail frame |
| `subtitles.srt` | Subtitles: spoken narration only, nothing else |
| `script.txt` | Narration by scene, with timings |
| `src/` | Remotion source: `Video.tsx`, `scenes/S1Vanish … S7Question`, `film/` (the four style kits and the hero), `components/Subtitles.tsx` |
| `scripts/generate_narration.py` | Kokoro TTS narration (voice `am_michael`, relaxed storytelling pace, pauses before reveals) → `public/voiceover.wav`, `src/narration_timing.json`, `subtitles.srt` |
| `scripts/generate_audio_mix.py` | The three audio layers and the mix: `public/music.wav`, `public/sfx.wav`, `public/mix.wav` |
| `render/` | The headless-Chrome frame renderer used to make this MP4. You don't need it if Remotion is installed. |

## Scene timeline
| Scene | Time | Beat |
|---|---|---|
| 1 The great disappearance | 0:00–0:10 | A busy sepia city of cars, buses and motorbikes → a train → planes overhead → everything vanishes at once (flash, poofs, a beat of visual silence) → you alone on the road: "EVERY VEHICLE. GONE!" → quick cuts: roads, railways and airports, all empty |
| 2 The world stops | 0:10–0:23 | A hologram transport map where routes go dark one by one and counters drop to zero: "GLOBAL TRANSPORTATION: ZERO" → departures board, all CANCELLED → the rail network goes dark → stranded crowds at a bus stop and a station → "CITIES CUT OFF" → isolated cities, with the hook "WHO DELIVERS FOOD?" |
| 3 The food crisis | 0:23–0:36 | "REAL DISASTER" → the truck sticker poofs: "NO TRUCKS. NO DELIVERIES." → supermarket shelves empty item by item, a family searching → a farmer and "FARM → ? → MARKET" → an empty warehouse → the supply chain snaps |
| 4 Hospitals in trouble | 0:36–0:49 | An empty ambulance bay: "EVEN HOSPITALS ARE AFFECTED!" → supply gauges turn red → a doctor at an almost empty cabinet → a stretcher carried on foot → a long walk from a village to the hospital → a worldwide emergency alert |
| 5 An unexpected benefit | 0:49–1:02 | Grey smog floods with colour: "BUT THERE'S A SURPRISE…" → fewer engines, cleaner air, birds return → the noise meter drops → trees, children playing in the road, you cycling, a crossing full of walkers |
| 6 How would humanity survive? | 1:02–1:15 | Blueprint "PLAN B": "HUMANITY MUST ADAPT!" → walking routes, a bicycle and a handcart drafted with dimensions → a new local network linking farm, market, homes and clinic → stickers: neighbours passing crates, carts and cyclists, "SHARE LOCALLY!" |
| 7 The final twist | 1:15–1:28 | You alone on a huge empty highway: "COULD THE WORLD SURVIVE?" → a hologram map of how connected cities are, which reshapes into local loops on "redesign" → a slow pull-back: "WHAT WOULD YOU DO?" → the FictionalEngineer title card |

## Audio
Three separate layers, all synthesised by `scripts/generate_audio_mix.py`, so there are no samples and nothing to license. While the narrator speaks, the voice is about 11–12 dB above each of the other layers. The effects are mixed to stay clearly audible.
- **Voice:** Kokoro TTS.
- **Music:** mysterious → total silence at the vanish, then a cinematic impact drone → a tense ostinato → a darker building pulse → a strong suspense build into the mood change → an uplifting groove → a hopeful, driving rhythm → cinematic suspense and a closing sting.
- **Sound effects:** city traffic and horns, a passing train and a plane flyby, a magical vanish whoosh and impact, wind on empty streets, footsteps, digital alerts and error buzzes, station chimes and a crowd, a news sting, power-downs, a stalling truck engine, supermarket bustle, a hospital monitor, a distant siren, an alarm, a riser, birds, children playing, bicycle bells, blueprint pencil drawing, community bustle, hologram pings and the closing sting.

## Re-render with Remotion
```bash
npm install
npx remotion studio src/index.ts          # preview
npm run render                            # → out/whatifwired_ep09_no_vehicles.mp4
```
