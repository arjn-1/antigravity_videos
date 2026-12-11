# FictionalEngineer Ep.38 — What If You Could Turn Your Entire Body Into Water?

Vertical 1080×1920, 30 fps, ~88.5 s. Kokoro TTS narration (am_eric 0.7 + am_onyx 0.3 blend — the Ep.30 narrator),
subtitles of spoken words only, original music + SFX under the voice.

**Main look**: custom cel-shaded characters (Elias, Mira) with a code-drawn liquid renderer (`src/styles/ep38/water.tsx`:
metaball merging + specular point light + rim + translucent body, droplets, splashes, ripples), a water material for the
full body with moving ripples, caustics and sliding drops (`src/styles/ep38/mat.tsx`), and a water hand that turns from the
fingertips, splits into five streams and reforms (`src/components/whand.tsx`). This is 2D vector animation with filter-based
liquid shading, not a 3D fluid simulation.

**Repository styles** (https://github.com/deenukhan/animation-styles, MIT; reference copies in `project/src/styles/_repo/`),
adapted to 1080×1920 and used for inserts and transitions:

- **24 Red papercut** — one red sheet as a mask (paper/cuts), candlelight behind, scalloped window, fibre + edge-glow filter:
  the first transformation of the hand (S1) and the layered wave transition before the gate (S2).
- **17 Flat vector** — FV palette, clean blocks without outlines: "CHANGE YOUR SHAPE" (S3) and "ONE BODY. TWO FORMS." (S4).
- **05 Notepad doodle** — lined spiral notebook, blue/red ballpoint wobble lines re-drawn on threes: heat → evaporation,
  cold → freezing (S5).
- **64 Pixel art RPG** — a small framebuffer with the repo's 24-colour palette, stepped sprite movement and a dialogue box:
  the ~2.5 s pipe maze (S3).

Rules kept on screen: constant volume (puddles and streams hold the same mass; evaporation visibly shrinks it), streams stay
connected and must reunite to rebuild the body, rebuilding goes legs → torso → arms → face, heat evaporates and cold
freezes, and each transformation costs energy.

Characters: Elias (26; thick wavy black hair, stubble, dark teal jacket, black tee, charcoal trousers, dark sneakers, black
watch) and Mira (25; shoulder-length wavy dark-brown hair, lavender jacket, white top, dark-blue jeans, white sneakers):
three views and ten expressions in `character_reference/`, plus water-transformation references in `water_reference/`.

Remotion can't be installed offline here, so the same source renders frame by frame in headless Chrome through a small
`remotion` shim (`render/`).
