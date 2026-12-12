# FictionalEngineer Ep.42 — What If You Never Needed Oxygen to Stay Alive?

Vertical 1080×1920, 30 fps, ~88.1 s. Kokoro TTS narration (am_eric 0.7 + am_onyx 0.3 blend — the Ep.30 narrator),
subtitles of spoken words only, original music, SFX and voice stems in `audio/`.

## Two new custom styles (reusable, beside the repo's 39 — originals untouched)
- **94 · Atmospheric Void Cinema** — O₂ glyphs as a metaphor for air, drifting through light shafts; a dissolve front
  empties the space (the lake, the thin mountain air, the sealed chamber). Not a measurement.
- **95 · Bioelectric Lattice** — Theo's fictional energy network: a living web of nodes and pulsing hubs that switches on
  from the chest outward and keeps running with no O₂ around; labelled on screen as fiction, not real biology.

Code: `project/src/styles/ep42/void.tsx`, `lattice.tsx` (+ `world.tsx` environments, `env.tsx` plates) and
`repo_extension/` (catalog entries `94-atmospheric-void-cinema` / `95-bioelectric-lattice` for
github.com/deenukhan/animation-styles). Style sheets in `style_reference/`; underwater and mountain environment frames in
`environment_reference/`.

## Characters
Theo (26; thick wavy dark-brown hair, hazel-brown eyes, light stubble, navy outdoor jacket, charcoal tee, dark-grey
trousers, black hiking shoes, black watch) and Nora (25; shoulder-length wavy dark-brown hair, deep-brown eyes, teal
outdoor jacket, cream top, dark-blue trousers, hiking shoes, small backpack): front / three-quarter / profile, full body
and twelve expressions in `character_reference/`; two researchers in the facility.

**Honest note:** the brief asks for realistic 3D characters and environments. There is no 3D character pipeline (or
Blender) in this build environment, so the people are the channel's detailed 2D cel characters (consistent faces,
blinking, breathing, talking mouths, blended expressions) and the reef, mountains and lab are layered, animated 2D plates
with parallax, light rays, caustics, particles and depth-of-field blur.

## Rules kept on screen
Theo stays in shallow water; Nora surfaces for air, he doesn't. On the mountain the air is thin but "the cold is still
real" (jacket, frost, wind). The chamber is a supervised, illustrative demo with an abstract O₂ indicator — no method is
shown. The lattice still needs energy from food, water and rest. Heat, pressure, toxic substances and radiation are shown
as real dangers: no oxygen needed ≠ indestructible.

## Scenes
1. Alpine lake → both jump in → O₂ glyphs fade underwater → Nora signals "up" → Theo keeps exploring → his calm smile.
2. Reef tracking with fish schools, a fish across the lens, under a rock arch, a little cave, his relaxed face, up toward the light where Nora floats.
3. Above the clouds — thinning glyphs, a windy rocky trail, Nora out of breath, Theo walking on, at the viewpoint, her disbelief.
4. Research facility — the O₂ display falls to NONE, glyphs dissolve in the sealed chamber, Theo walks and smiles, observers amazed, the lattice still running, push-in to his eyes.
5. Bioelectric Lattice — activation; NORMAL HUMAN · OXYGEN REQUIRED vs FICTIONAL SUPERPOWER · OXYGEN NOT REQUIRED; food, water, rest still needed.
6. Four warnings close in; desert heat, deep pressure, toxic, radiation; back in the lab: no oxygen needed ≠ indestructible.
7. Back underwater, up through the surface to Nora, the camera rises over the lake, black, the question, FictionalEngineer.

Remotion can't be installed offline here, so the same source renders frame by frame in headless Chrome through a small
`remotion` shim (`project/render/`).
