# FictionalEngineer — Ep. 13: What If Money Never Existed?

A 90-second vertical YouTube Short (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, about −14 LUFS). Everything is drawn in code, with no stock footage or image/video AI. It is an alternate-history thought experiment, not a prediction. The production brief is in `BRIEF.md`.

## Style: 33 Ukiyo-e, throughout
The look follows `src/kit/uki.tsx`:
- bokashi (graded) skies;
- sumi keylines re-seeded every 3 frames, like successive prints;
- flat colour fields;
- seigaiha wave patterns;
- mist bands;
- baren grain and paper fibre.

`src/kit/people.tsx` adds woodblock people: period robes with an obi, aprons, coats and modern jackets, plus kasa hats, headbands, helmets and crowns, and expressive faces whose mouths move when they speak.

The hero **Kai** (indigo jacket, ochre scarf) travels through every scene.

## Voices (Kokoro TTS, English only)
| Role | Voice |
|---|---|
| Narrator: curious, witty | `am_liam` (new; Ep. 12's narrator was `am_fenrir`) |
| Kai | `am_echo` |
| Farmer | `am_adam` |
| Shoemaker | `bm_lewis` |
| Engineer | `bm_daniel` |
| Worker | `am_onyx` |
| Neighbour | `af_heart` |
| Citizen | `bf_isabella` |

Subtitles contain only spoken words: the narration and the dialogue.

## Scenes
1. **A world without money (0:00–0:12):**
   - Kai holds bread at a breakfast stall and pats his empty pockets.
   - The shot pulls back to a woodblock city. His wallet is empty, and the bank becomes a plain building.
   - Coins, notes, cards and tap-to-pay waves dissolve into petals, and the price tag flies off.
   - Kai asks, "Wait! You mean I can't even buy breakfast?"
2. **The world of barter (0:12–0:29):**
   - A bustling market where bread is swapped for vegetables.
   - The farmer offers ten potatoes; the shoemaker points at his own pile of potatoes.
   - "THE BARTER PROBLEM": a loop of wants that never closes.
3. **How would big things work? (0:29–0:44):**
   - Vignettes of a clinic, a school and a workshop.
   - A giant bridge build with about 70 workers, cranes and food carts.
   - A community agreement scroll with no money in it.
   - "We need a hundred workers!" "…what do we get in return?" ("WHO GETS WHAT?")
4. **Would life become better? (0:44–0:57):**
   - A community garden, sharing, roof repairs, a doctor and a teacher.
   - "Take what you need!"
   - A lantern festival, and the line "Sounds like paradise, right?"
5. **The dark side (0:57–1:11):**
   - The twist arrives with a great wave.
   - A lit palace over people in shadow.
   - A fight over the last rice sack, a crowned leader on a guarded warehouse, and silk refused at the medicine cabinet.
   - "Who decided YOU get to control all the food?" ("NO MONEY DOESN'T MEAN NO POWER")
6. **Would technology still exist? (1:11–1:22):**
   - A lab and a workshop with gears, solar panels and a flying machine.
   - A long scroll pan from a village to a future city, with a maglev tram, wind turbines and a waterwheel generator.
7. **The final question (1:22–1:30):**
   - A split screen of a cooperative festival against a walled, resource-controlled society.
   - The view zooms out to the whole world on a woodblock sea: "PARADISE OR CHAOS?"
   - Hanging-scroll end card: FictionalEngineer, "QUESTION REALITY. EXPLORE POSSIBILITIES."

## Economics, kept honest
- Barter's limit is shown: you need someone who wants exactly what you have.
- Societies could also use shared allocation, obligations and labour arrangements.
- Scarcity remains, and power and inequality can exist without currency.
- Technology can still advance through organised cooperation.

## Audio
All three layers are synthesised in `scripts/generate_audio_mix.py`. While the narrator speaks, the voice sits about 14 dB above the music and 16 dB above the effects.

**Music, scene by scene:**
- curious koto;
- a lively market theme with shamisen, taiko and flute;
- work-song drums for the construction;
- warm koto and flute for the sharing scene;
- dark in-scale drums for the twist;
- a futuristic arpeggio for technology;
- a dramatic ending.

**Sound effects:** morning city, wallet, magical coins vanishing, market crowd, vegetable and fish exchanges, potatoes, construction hammering, footsteps, crowd talk, impacts, futuristic tech and whooshes.

## Re-render with Remotion
```bash
npm install
npx remotion studio src/index.ts
npm run render        # → out/fictionalengineer_ep13_no_money.mp4
```
