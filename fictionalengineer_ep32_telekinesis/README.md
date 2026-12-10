# FictionalEngineer Ep.32 — What If You Could Move Anything With Just Your Mind?

Vertical 1080×1920, 30 fps, ~78.5 s. Kokoro TTS narration (am_eric 0.7 + am_onyx 0.3 blend, same narrator as
Ep.21–31), subtitles of spoken words only, music + SFX under the voice.

**Animation styles:** only Styles 80 (Lidar survey), 89 (Generative abstract) and 52 (Math diagram) from
https://github.com/deenukhan/animation-styles (MIT). The repo's README, SKILL.md and the three style sources
were read, and their code was reused and extended (reference copies in `project/src/styles/_repo/`):

- `src/styles/lidar-survey/` — `mesh.ts` is the repo's CPU renderer copied as-is; `lidar.ts` extends `draw80`
  (sampled return points, sensor occlusion map, the repo's height ramp, sweep pulse, elevation banding, ground
  rings, beam, bloom, present) to many objects, a moving camera, scan-in, tint and shake; `models.ts` builds the
  protagonist and the objects with the repo's lathe/tube/box helpers.
- `src/styles/generative-abstract/field.ts` — extends `generate()` (the stroke lattice, blue→gold heat, additive
  particles, jets, steam strands, assembling/bursting clouds) with any number of force sources and an instability term.
- `src/styles/math-diagram/math.tsx` — the MathDiagram palette, grid, hatch, markers, construction strokes and labels.

Notes: Remotion itself can't be installed offline here, so the same source is rendered frame by frame in headless
Chrome through a small `remotion` shim (`render/`). STIX Two Text (Google Fonts) isn't available offline, so maths
labels fall back to DejaVu Serif Italic. Brief duration target was 82–85 s; the natural-pace narration is 78.5 s
(within the 75–90 s range), so it wasn't sped up or padded.

- `whatif_ep32_telekinesis.mp4`: final video
- `thumbnail.png`, `script.txt`, `youtube_title_description.txt`, `BRIEF.md`
- `project/`: full source (src/scenes, src/components, src/styles, scripts, public)

Accuracy: telekinesis is shown as fictional; F = m × a, inertia and momentum are respected; heavy loads move slowly,
the falling structure lands on an empty pad; nobody is hurt.
