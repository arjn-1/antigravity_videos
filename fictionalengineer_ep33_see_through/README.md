# FictionalEngineer Ep.33 — What If You Could See Through Everything?

Vertical 1080×1920, 30 fps, ~79.7 s. Kokoro TTS narration (am_eric 0.7 + am_onyx 0.3 blend — the Ep.30 narrator),
subtitles of spoken words only, music + SFX + ambience under the voice.

**Animation styles** — Styles 59 (Glass product), 81 (Microscope), 85 (Circuit board) and 87 (Liquid motion) from
https://github.com/deenukhan/animation-styles (MIT). Their source was read and reused/extended (reference copies in
`project/src/styles/_repo/`):

- `src/styles/glass-product/` — `mesh.ts` is the repo's CPU renderer as-is; `glass.ts` extends `draw59` (opaque G-buffer,
  near/far glass passes for thickness, refraction sampling, Schlick fresnel with the three-softbox environment,
  thickness tint, rim, bloom, ACES) to arbitrary contents, frosted→clear walls, and per-shot cameras.
- `src/styles/liquid-motion/liquid.tsx` — the repo's `goo` filter (blur → alpha threshold → specular light) and its
  threshold recipe, used as a moving liquid boundary between normal and X-ray vision.
- `src/styles/microscope/micro.tsx` — the repo eyepiece (knurled ring, focus rack, graticule, field stop, colour
  fringing) and brightfield painting, with a blood-vessel specimen (biconcave red cells, laminar flow).
- `src/styles/circuit-board/circuit.tsx` — the repo's 45° trace router, pads, weave, glow filter, idle signals,
  hot route and chips, used for nerves, brain activity and building/car wiring.
- Characters: `src/components/faces.tsx` (Ethan and Maya close-up faces, 8 blended expressions, blinking, eye
  movement, breathing, eye glow) and `src/doc/people.tsx` (full-body). Reference sheets in `character_reference/`.

Remotion can't be installed offline here, so the same source renders frame by frame in headless Chrome through a small
`remotion` shim (`render/`). Brief runtime target was 80–90 s; narration at natural pace plus scene pauses is 79.7 s.
Visuals are code-drawn effects, not real X-ray or medical imaging.

Deliverables in this folder: `whatif_ep33_see_through.mp4`, `thumbnail.png`, `character_reference/`,
`audio/voiceover.wav`, `audio/music.wav`, `audio/sfx.wav`, `subtitles.srt`, `script.txt`,
`youtube_title_description.txt`, `BRIEF.md`, `project/` (full source).
