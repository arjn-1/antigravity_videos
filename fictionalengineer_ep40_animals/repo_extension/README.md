# FictionalEngineer custom styles 90 · 91 (extension for deenukhan/animation-styles)

Two new reusable styles, added **beside** the repo's 39 built-in styles. Nothing in the original catalog, styles or
3D renderer is modified: copy `src/styles/custom/` and `src/catalog-custom.ts` into the repo and append the entries
where Root.tsx registers compositions (`STYLES.push(...CUSTOM_STYLES)`). They then appear as compositions
`90-creature-morph` and `91-wildlife-documentary`.

| # | Name | Family | What it is |
|---|------|--------|------------|
| 90 | Creature Morph Cinematic | 3D look | One shared 14-part rig (torso, head, 4 limbs, tail, snout/beak, 6 extra arms; elliptical-section tubes). Every form — human, golden eagle, cheetah, bottlenose dolphin, octopus — fills the same rig, so a transformation is a real geometric morph: each ring of each part moves and reshapes on a staged schedule (fingertips → arms → head → torso → legs), materials cross over along the same front with a warm seam of light. No flash, no dissolve, nothing graphic. |
| 91 | Wildlife Documentary Realism | 3D look | Procedural per-pixel materials (contour & flight feathers with golden nape, spotted fur with ringed tail, countershaded dolphin skin, octopus skin with suckers and a camouflage blend), parametric gait cycles (rotary gallop with leg swing/stance, wingbeat & glide, dorsoventral swimming, arm-wave crawl), lighting presets (golden, day, savanna, sea with fog, rock pool, sunset) and SVG environment plates (ranges with parallax, cliffs, savanna, underwater god rays, seabed, bubbles, echolocation, lower-third labels). |

API (`src/styles/custom/creature/creature.ts`): `human()`, `eagle()`, `cheetah()`, `dolphin()`, `octopus()` return a
`Form`; `morph(A, B, t)` / `still(A)`; `xform`, `onGround`, `placeAt`; `drawShot(shot, target, ctx)` renders with a
transparent background so 2D plates can sit behind and in front; `toScreen` maps rig points to the frame for effects
(dust at paw strikes, bubbles at the blowhole).

Honest note: this is CPU-rasterised procedural 3D using the repo's own mesh renderer (`src/styles/3d/mesh.ts`), not a
Blender/PBR pipeline (Blender was not available in the build environment). Anatomy is simplified but proportioned to
the real animals; no human features remain on the finished animals.
