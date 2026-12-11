# FictionalEngineer Ep.37 — What If You Could Freeze Time for Everyone Except Yourself?

Vertical 1080×1920, 30 fps, ~89.8 s. Kokoro TTS narration (am_eric 0.7 + am_onyx 0.3 blend — the Ep.30 narrator),
subtitles of spoken words only, original music + SFX under the voice (city ambience cuts out completely while time is stopped).

**Main look**: custom cel-shaded characters (Kai, Aria) and a code-drawn rainy night city (`src/styles/ep37/time.tsx`,
`src/components/cel.tsx`, `src/styles/ep37/mat.tsx`). This is 2D vector animation, not photoreal 3D.

**Repository styles** (https://github.com/deenukhan/animation-styles, MIT; reference copies in `project/src/styles/_repo/`),
adapted to 1080×1920 and used for effects and inserts:

- **23 Cut-out collage** — Rough displacement + paper drop shadow and paper grain: the pedestrians and layered frozen crowds;
  their paper "boil" (moved on threes) stops dead when time stops. Also the torn-paper split between Kai and Aria (S4).
- **31 Silkscreen poster** — salt-mesh ink layers, sunburst rays, misregistration: the time-stop shockwave (S1, S7) and the
  slow-motion restoration wave (S6).
- **39 Memphis diorama** — squiggle/zigzag/checker patterns and extruded laminate blocks: the miniature city with the golden
  dot (Kai) and "TIME: STOPPED / KAI: MOVING" (S3).
- **01 Whiteboard** — marker strokes revealed with the pen following: the stopped clock, frozen figures and Kai's time field (S3).

**Time rules** (`tau` / `isFrozen` in `time.tsx`): a wave travels out from Kai; everything it passes stops at that exact moment
(rain hangs as beads, wheels stop, headlights stay on, people stop mid-step, no blinking). The restoration wave resumes every
object from the exact frozen state (S6 reuses S1's intersection: the paper cup that was falling finishes its fall).

Characters: Kai (26; messy black hair, stubble, navy bomber, black tee, charcoal trousers, white-and-black sneakers, black watch)
and Aria (25; shoulder-length wavy dark-brown hair, burgundy jacket, light grey top, dark jeans, white sneakers, shoulder bag):
front / three-quarter / profile and ten expressions in `character_reference/`, plus frozen-city environment references.

Remotion can't be installed offline here, so the same source renders frame by frame in headless Chrome through a small
`remotion` shim (`render/`).
