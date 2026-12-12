# FictionalEngineer Ep.40 — What If You Could Transform Into Any Animal on Earth?

Vertical 1080×1920, 30 fps, ~87.3 s. Kokoro TTS narration (am_eric 0.7 + am_onyx 0.3 blend — the Ep.30 narrator),
subtitles of spoken words only, original music + SFX + voice stems in `audio/`.

## Two new custom styles (reusable, registered beside the repo's 39 — originals untouched)

- **90 · Creature Morph Cinematic** — one shared 3D rig for every body. Human, golden eagle, cheetah, bottlenose dolphin
  and octopus all fill the same 14 parts, so each transformation is a real silhouette/anatomy morph: fingertips become
  primaries, arms become wings / forelegs / pectoral fins / octopus arms, the head reshapes, a tail grows from the spine,
  the legs go last. No flash, no dissolve, nothing graphic — only a warm seam of light along the changing edge.
- **91 · Wildlife Documentary Realism** — procedural feather / spotted-fur / countershaded-skin / camouflage-skin
  materials, parametric gait cycles (wingbeat & glide, rotary gallop, dorsoventral swim, arm-wave crawl), nature-TV
  cameras (chase, low tracking, macro eye, top-down tide pool), lighting presets and environment plates (ranges with
  parallax, cliffs, savanna, underwater god rays, seabed, bubbles, echolocation arcs, lower-third labels).

Code: `project/src/styles/ep40/creature/` (used by the film) and `repo_extension/` (the same styles packaged as catalog
entries `90-creature-morph` / `91-wildlife-documentary` for github.com/deenukhan/animation-styles, with demo draws and a
`catalog-custom.ts`; see its README). Animal turnarounds and the four human→animal morph strips are in
`animal_reference/`; Alex and Nina (three views, ten expressions, full body) in `character_reference/`.

**Honest note:** the brief suggested Blender; Blender isn't available in this build environment, so the animals are
real 3D geometry rendered by the repo's CPU rasteriser (`src/styles/3d/mesh.ts`) with procedural shading — a stylised
documentary look, not photoreal PBR fur and feathers. Faces in close-ups are the channel's 2D cel characters.

## Scenes
1. Golden-hour cliff — an eagle sweeps past, Alex's amazed close-up, he spreads his arms and re-forms into an eagle, launch.
2. Chase-cam flight over ranges and a river valley, dive, flare, landing on a midstream rock, macro of the eye.
3. Savanna — crouch → cheetah, low tracking sprint with dust, slows, stops and pants (sprints last seconds).
4. Dive from a sea rock → dolphin (side-on) → underwater god rays, bubbles, two distant dolphins, echolocation clicks, a turn, surfaces to breathe.
5. Tide pool — arms become eight arms; camouflage (colour + texture), pours through a narrow crack, a predator's shadow passes.
6. Human again on a cliff with Nina; montage EAGLE — FLIGHT / CHEETAH — SPEED / DOLPHIN — UNDERWATER LIFE / OCTOPUS — CAMOUFLAGE with draining gauges.
7. Sunset — Nina asks, Alex smiles, becomes the eagle and flies into the sun; pull back; black; WHICH ANIMAL WOULD YOU BECOME?; FictionalEngineer.

Remotion can't be installed offline here, so the same source renders frame by frame in headless Chrome through a small
`remotion` shim (`project/render/`).
