# FictionalEngineer — Ep. 18: What If Humans Evolved to Breathe Underwater?

A 78-second vertical YouTube Short (1080 × 1920, 30 fps, H.264 + AAC 48 kHz, about −14 LUFS). Everything is drawn in code, with no stock footage and no image/video AI. The production brief is in `BRIEF.md`.

**Look:** a painterly, cinematic underwater-documentary style. It uses depth-graded water, god rays, caustic light, rising bubbles and marine snow. The people have realistic proportions, built on the Ep. 16–17 documentary rig; true photorealistic 3D is not possible in this code-drawn pipeline. The main character is `CAST.explorer` in `src/doc/people.tsx`. His evolved gills are three slits on each side of the neck, behind the jaw, which open and close as he breathes (`gills` prop; close-up `GillCloseUp` in `src/doc/ocean.tsx`).

**Ocean kit (`src/doc/ocean.tsx`):** water by depth, god rays, caustics, bubbles, marine snow, the surface seen from below, fish and schools, turtle, ray, kelp, coral, rocks, `Swimmer` and `GillCloseUp`. Scene helpers are in `src/doc/x_s23.tsx` (domes, tube walkways, kelp farms, netted park) and `x_s45.tsx` (shark, deep-sea life, gauges, body model).

**Science framing:**
- The deep is dangerous: about 4 °C water, pressure rising about 1 atm every 10 m, up to about 1,100 atm at 11,000 m, marked "NOT SURVIVABLE".
- Seawater holds about 5–8 mL of O₂ per litre, against about 210 mL per litre of air (≈30× less). Gills therefore need a very large, thin, folded exchange surface, stronger circulation and salt/water regulation.
- On screen, the change is labelled "FICTIONAL EVOLUTION · LUNGS KEPT FOR LAND", and the end card says "A fictional evolution thought experiment."

## Voice (Kokoro TTS, English)
**Narrator:** a new blended voice made from 70% `am_eric` and 30% `am_onyx`, giving a young, warm, medium-deep male documentary voice. No single built-in voice had gone unused, so this blend is a genuinely new voice. Subtitles show only spoken words, with key words highlighted in aqua.

## Audio
- **Music (synthesised, original):** a mysterious opening that builds to the reveal, uplifting orchestral strings and harp for the reef, an inspiring futuristic pulse for the city with a swell at its reveal, a dark suspense drone for the deep with an impact on the shark, scientific ambient for the biology, and a cinematic climax for the surfacing.
- **Sound effects:** the dive whoosh and splash, underwater ambience, bubbles, currents, deep rumble, machinery and city hum, heartbeat, interface beeps, the surfacing splash, waves, gulls, wind.
- **Mix:** music is about 14 dB and effects about 15 dB under the voice during speech (`scripts/remix_stems.py`).
