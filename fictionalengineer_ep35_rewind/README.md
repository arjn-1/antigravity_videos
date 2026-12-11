# FictionalEngineer Ep.35 — What If You Could Turn Back Time by 24 Hours?

Vertical 1080×1920, 30 fps, ~85.2 s. Kokoro TTS narration (am_eric 0.7 + am_onyx 0.3 blend — the Ep.30 narrator),
subtitles of spoken words only, original music + SFX under the voice.

**Animation styles**: 09 Urban sketch, 13 One line, 29 Engraving and 70 Silent film from
https://github.com/deenukhan/animation-styles (MIT). The repo's SKILL.md, src/catalog.ts and the four style sources were read
and their code reused/extended (reference copies in `project/src/styles/_repo/`); the film's kit is `src/styles/ep35/kit.tsx`:

- **09 Urban sketch** — sketchbook paper, the us-w watercolour filter (displaced edges, darkened rims, granulation,
  blotchy coverage) under fineliner lines that overshoot corners and skip (sk/facet), drawn on threes; locations.
- **13 One line** — one unbroken glowing gold line with a pen dot at its head: the time wave, the backwards trail
  around the dial, the timelines that split.
- **29 Engraving** — the repo's tone-picture → fine-line conversion (each part cut along its own form, cross-hatching
  in the darks), guilloché rosettes; here gold lines on black for Noah's watch, the clockwork and the countdown.
- **70 Silent film** — monochrome silver, gate weave, flicker, oval matte, iris, grain/scratches/flecks, intertitle card;
  only for the rewind and the memory flashback.

Characters (`src/components/cel.tsx`, `walker.tsx`): Noah and Maya with fixed face structures in three views, eight
expressions, blinking, eye movement and breathing; full-body walkers with the same profile heads. Noah's watch
(`src/components/watch.tsx`) has a dark circular dial and is the recurring symbol. Reference sheets: `character_reference/`.

Rules kept: the world goes back exactly 24 hours to the same clock time (8:17 PM), only Noah remembers, the watch is
ready again only after a full 24 hours, and changes create different outcomes.

Remotion can't be installed offline here, so the same source renders frame by frame in headless Chrome through a small
`remotion` shim (`render/`).

Deliverables: `whatif_ep35_rewind.mp4`, `thumbnail.png`, `character_reference/`, `audio/voiceover.wav`, `audio/music.wav`,
`audio/sfx.wav`, `subtitles.srt`, `script.txt`, `youtube_title_description.txt`, `BRIEF.md`, `project/`.
