# FictionalEngineer — Ep. 17: What If Humans Never Needed to Sleep?

A 78-second vertical YouTube Short (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, about −14 LUFS). Everything is drawn in code, with no stock footage and no image/video AI. The production brief is in `BRIEF.md`.

**Look:** a painterly, cinematic science-documentary style, built from the Ep. 16 documentary kits adapted to vertical. It has realistically proportioned people, time-lapse skies from day to night, neon night cities, film grain and vignette, and a stylised scientific brain. True photorealistic 3D is not possible in this code-drawn pipeline. The main character is the same rig in every scene (`CAST.hero` in `src/doc/people.tsx`).

**Science framing:** the brain scene labels "REAL SCIENCE · REAL HUMANS NEED SLEEP" (memory, learning, brain function, physical health) separately from "FICTIONAL · IMAGINED BIOLOGY". The end card adds "A fictional thought experiment. Real humans need sleep."

## Voices (Kokoro TTS, English)
- **Narrator:** `am_echo`, a new youthful male science-documentary voice. Previous narrators were Ep. 12 `am_fenrir`, 13 `am_liam`, 14 `af_bella`, 15 `am_onyx` and 16 `bm_george`.
- **Main character's line** ("Wait… does this mean weekends disappear too?"): `am_adam`, shown in italics in the subtitles.

## Scenes
1. The big discovery: the 7:00 AM alarm, a time-lapse to midnight, a spinning clock, "NO MORE SLEEP?", "+8 HOURS".
2. 24 hours of productivity: desk to night, studying, treadmill and tablet at 2–3 AM, a night-shift factory, a 24h dial.
3. The world never sleeps: neon streets, a midnight restaurant, cinema, a 2 AM stadium match, a night metro, a world clock map, midnight that "feels like 3 PM".
4. But there's a catch: billboards, piling notifications, a family whose schedules never overlap, a spinning clock, SAT/SUN flipping to WORK.
5. The brain: what sleep really does, then the fictional evolved system, then "more time isn't always a better life".
6. The final twist: a rooftop over a city that never goes dark, a freeze on "WOULD YOU GIVE UP SLEEP FOREVER?", and the end card.

## Audio
- **Music (synthesised, original):** a mysterious electronic opening, an energetic futuristic beat, upbeat cinematic electronica, dark tension, scientific ambient, and a suspense ending with a final impact.
- **Sound effects:** alarm, clock ticking, digital sweeps, keyboard, notifications, factory machinery, traffic, crowd, cheers, metro, interface beeps, wind, the final impact.
- **Mix:** `scripts/remix_stems.py` sets the stem balance, with music 14 dB and effects 16 dB under the voice during speech.
