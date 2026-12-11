# FictionalEngineer Ep.36 — What If You Could Turn Your Body Into Any Material?

Vertical 1080×1920, 30 fps, ~86.1 s. Kokoro TTS narration (am_eric 0.7 + am_onyx 0.3 blend — the Ep.30 narrator),
subtitles of spoken words only, original music + SFX under the voice.

**Animation styles**: 57 Low-poly island, 34 Art Deco, 28 Woodcut and 27 Shadow puppet from
https://github.com/deenukhan/animation-styles (MIT). The repo's style sources were read and their code reused/extended to
1080×1920 (reference copies in `project/src/styles/_repo/`); the film's kit is `src/styles/ep36/mat.tsx`:

- **57 Low-poly island** — flat-shaded faceted triangles with draw57's L57 sun, ambient/sky terms and per-face colour
  jitter: the rubber playground (S3), the crystal chamber and the diamond body (S5).
- **34 Art Deco** — gold on black/emerald, shimmering gold gradient, stepped arch frame, sunburst fans and chevrons:
  the steel testing hall (S2), the energy meter (S6) and the final choice (S7).
- **28 Woodcut** — ink/paper palette, gouge wedges, the wc-ink displacement + grain filter held on threes: the
  hardness-vs-toughness panel (S5) and the "wrong material at the wrong moment" chart (S6).
- **27 Shadow puppet** — lamp-lit cloth with weave and flicker, black jointed leather puppets with pins, rods and
  petal/diamond perforations: the opening (S1), the glass scene with light refraction (S4) and Rayan's silhouette (S7).

Transformations are a continuous wave that travels across the body from a source point (a bright seam with sparks),
never a flash that hides the change (`Body` in `mat.tsx`). Steel is silver/chrome with only thin gold Art Deco seams.
No material is shown as indestructible: steel gets heavy, glass cracks, diamond chips. Non-graphic throughout.

Characters (`src/components/cel.tsx` + `Body`): Rayan (26; curly dark-brown hair, black fitted jacket, maroon tee,
charcoal jeans, black sneakers, dark watch) and Leah (25; shoulder-length wavy dark hair, forest-green jacket, cream top,
dark-blue jeans, white sneakers), front / three-quarter / profile with ten expressions. Reference sheets:
`character_reference/` (including the material transformation references).

Remotion can't be installed offline here, so the same source renders frame by frame in headless Chrome through a small
`remotion` shim (`render/`).

Deliverables: `whatif_ep36_materials.mp4`, `thumbnail.png`, `character_reference/`, `audio/voiceover.wav`,
`audio/music.wav`, `audio/sfx.wav`, `subtitles.srt`, `script.txt`, `youtube_title_description.txt`, `BRIEF.md`, `project/`.
