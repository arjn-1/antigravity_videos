# FictionalEngineer — Ep. 10: What If Adam and Eve Never Ate the Forbidden Fruit?

A 115-second vertical YouTube Short (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, loudness ≈ −14 LUFS). Everything is drawn in code, with no stock footage or image/video AI.

The production brief is in `BRIEF.md`.

The story is an imaginative, clearly hypothetical alternate history inspired by the Genesis narrative:
- The tree is the Tree of the Knowledge of Good and Evil.
- The fruit is a glowing golden teardrop fruit, not an apple.
- Outcomes are told as "could", "might" and "perhaps"; nothing is presented as doctrine.
- Divine presence appears only as light.
- Adam and Eve wear modest, simple clothing.

The emotional arc: **mystery → paradise → curiosity → alternate history → existential question → two possible futures.**

## Four styles, one film
The film uses four styles from `deenukhan/animation-styles`, each adapted from its reference code in `src/kit/`. None of the styles from earlier episodes appear.

| Style | Used for | Technique (adapted from the reference) |
|---|---|---|
| **11 Watercolour** (dominant): `kit/wc.tsx` | the Eden landscapes, the waterfall and river, the walk away from the tree, the final pull-back | transparent multiply washes, turbulence-warped wet edges, pigment pooling at the rim (blur minus a wider blur), granulation and a lit cold-press paper texture; no outlines |
| **35 Stained glass**: `kit/glass.tsx` | the forbidden tree, the serpent and the fruit, the freeze-and-rewind, the symbols of hardship, the Tree of Life | rose-window panes in lead came (a dark line with a grey core), mottled and seeded glass, coloured bloom spilling past the leading, a moving sun behind the window, an arched stone frame, light pooling on the floor |
| **62 Claymation**: `kit/clay.tsx` | Adam and Eve laughing, walking among the animals, choosing to stay away from the tree, the serpent watching and slipping away | plasticine that "boils" (re-sculpted every 3 frames), fingerprint ridges in the bump map, wrap lighting with a waxy sheen and a soft contact shadow, motion on twos like stop-motion |
| **33 Ukiyo-e**: `kit/uki.tsx` | the grand landscapes, generations and villages, the two possible futures, the diptych and the end card | bokashi graded sky, sumi keylines that wobble slightly with each print, flat colour fields, seigaiha wave patterns, mist bands with squared curls, baren grain and paper fibre |

**The characters (`kit/chars.tsx`)** use one set of shapes in all four styles, so they stay recognisable:
- **Adam:** olive tunic and a short dark beard.
- **Eve:** terracotta dress, and long dark hair with a white flower.
- **The serpent:** teal, with gold diamonds and amber eyes.

## Files
| File | What |
|---|---|
| `fictionalengineer_ep10_forbidden_fruit.mp4` | The finished Short, with subtitles burnt in |
| `thumbnail.png` | Thumbnail frame |
| `subtitles.srt` | Subtitles: spoken narration only, nothing else |
| `script.txt` | Narration by scene, with timings |
| `src/` | Remotion source: `Video.tsx`, `scenes/S1Choice … S7Question`, `kit/` (the four style kits, characters and props), `components/Subtitles.tsx` |
| `scripts/generate_narration.py` | Kokoro TTS narration (voice `am_michael`, slow cinematic storytelling pace, pauses before reveals) → `public/voiceover.wav`, `src/narration_timing.json`, `subtitles.srt` |
| `scripts/generate_audio_mix.py` | The three audio layers and the mix: `public/music.wav`, `public/sfx.wav`, `public/mix.wav` |
| `render/` | The headless-Chrome frame renderer used to make this MP4. You don't need it if Remotion is installed. |

## Scene timeline
| Scene | Time | Beat |
|---|---|---|
| 1 The one choice | 0:00–0:12 | A stained-glass Eden: the glowing tree, one fruit, Eve reaching ("ONE BITE CHANGED EVERYTHING…"). The window freezes just before she touches it, the rings of glass turn back like a clock and her hand withdraws ("BUT WHAT IF THEY NEVER ATE IT?"). The glass melts into watercolour, and Adam and Eve walk away from the tree. |
| 2 Paradise never ends | 0:12–0:25 | Watercolour Eden: a waterfall, a winding river, a deer, a rabbit, a lion resting with a lamb, birds and sun rays. Adam and Eve walk hand in hand ("THE GARDEN OF EDEN REMAINS."). Butterflies, flowers bloom and a faint rainbow appear on "beauty, abundance and peace". |
| 3 No shame. No fear? | 0:25–0:41 | A claymation close-up of the couple laughing, then a walk among clay animals. The serpent watches from the tree. They look at the fruit, shake their heads and turn away ("THE CHOICE WAS DIFFERENT."), and the serpent slides off into the forest. |
| 4 A civilisation? | 0:41–1:01 | A ukiyo-e landscape where Eden spreads and generations live in harmony. A village appears, with a waterwheel, a cart, pottery and a painted scroll ("WOULD HUMAN CIVILISATION EXIST?"). Boats explore upriver, then untouched nature returns. A watercolour wash bleeds over the print: Adam traces the stars and Eve paints on a rock. |
| 5 Suffering and death? | 1:01–1:19 | The forbidden tree glows in a darkened window, and a crack spreads on "death". Four lancets show a withered leaf, an hourglass, a storm and closing gates, then fade. Adam and Eve, in glass, look towards the Tree of Life ("WOULD HUMANS LIVE FOREVER?"). A garden window pulses with light on "possibilities". |
| 6 The biggest twist | 1:19–1:39 | In clay, they stand before the tree again while the serpent watches. Eve turns away and Adam takes her hand, and the garden blazes with light. The reveal is a ukiyo-e split, "TWO POSSIBLE HUMAN FUTURES…": paradise above, and discovery below (a village, pagoda, observatory, lighthouse, bridge and boats), with a history scroll unrolling along the seam. |
| 7 The final question | 1:39–1:55 | A watercolour walk and a long pull-back over paradise ("PARADISE FOREVER?"). It prints into a ukiyo-e diptych of Eden and a world built ("OR A WORLD THAT NEVER EXISTED?", "WHAT DO YOU THINK?"), then the FictionalEngineer end card: "QUESTION REALITY. EXPLORE POSSIBILITIES." |

## Audio
Three separate layers, all synthesised by `scripts/generate_audio_mix.py`, so there are no samples and nothing to license. While the narrator speaks, the voice is about 10–12 dB above each of the other layers, and the effects are mixed to stay clearly audible.
- **Voice:** Kokoro TTS.
- **Music:** a mysterious drone and glass-bell motif → a dead stop at the freeze → a peaceful, magical harp over a Lydian pad → a curious marimba in clay → an adventurous koto and taiko for the woodblock world → suspense with a heartbeat pulse → an emotional, epic swell at the two-futures reveal → a warm final question and the closing sting.
- **Sound effects:** garden wind, birdsong, flowing water and a waterfall, rustling leaves, the serpent's hiss and slither, a glass freeze hit, a rewind, glass chimes, magical glows, clay foley, a brush sweep into watercolour, a pane cracking, gates closing, soft whooshes and deep cinematic impacts.

## Re-render with Remotion
```bash
npm install
npx remotion studio src/index.ts          # preview
npm run render                            # → out/fictionalengineer_ep10_forbidden_fruit.mp4
```
