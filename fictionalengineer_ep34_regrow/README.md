# FictionalEngineer Ep.34 — What If Your Body Could Regrow Anything?

Vertical 1080×1920, 30 fps, ~86.2 s. Kokoro TTS narration (am_eric 0.7 + am_onyx 0.3 blend — the Ep.30 narrator),
subtitles of spoken words only, original music + SFX under the voice.

**Animation styles**: 02 Chalkboard, 08 Hand-drawn pencil sketch, 16 Cel line boil and 21 80s cel anime from
https://github.com/deenukhan/animation-styles (MIT). The repo's SKILL.md, src/catalog.ts and the four style sources were read
and their code reused/extended (reference copies in `project/src/styles/_repo/`); the film's kit is `src/styles/ep34/styles.tsx`:

- **21 80s cel anime** — cels held on threes with registration jitter, hard two-tone shading, ink lines, painted
  backgrounds (displaced noise blobs, the dusk skyline), airbrush blur, the screen-blended bloom pass, 4-point star glints, grain.
- **16 Cel line boil** — the repo's ink(): path points → wobble → tapered brush, re-seeded every 2 frames; plus a light
  boil displacement on character close-ups.
- **08 Pencil sketch** — warm paper, graphite lines drawn twice, clipped hatching, Rough displacement on twos.
- **02 Chalkboard** — slate with smudges and eraser smears, ck-line / ck-side chalk filters, falling dust, vignette,
  wooden frame and tray.

Characters (`src/components/cel.tsx`): Adrian and Dr. Nia with fixed face structures in three views (front, three-quarter,
profile), blended expressions, blinking, eye movement and breathing; Adrian's hand with per-finger curl and fingertip
regrowth. Reference sheets are in `character_reference/`.

Remotion can't be installed offline here, so the same source renders frame by frame in headless Chrome through a small
`remotion` shim (`render/`). The regeneration rules are fictional; nothing graphic is shown.

Deliverables: `whatif_ep34_regrow.mp4`, `thumbnail.png`, `character_reference/`, `audio/voiceover.wav`,
`audio/music.wav`, `audio/sfx.wav`, `subtitles.srt`, `script.txt`, `youtube_title_description.txt`, `BRIEF.md`, `project/`.
