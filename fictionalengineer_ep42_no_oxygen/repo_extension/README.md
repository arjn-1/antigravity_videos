# FictionalEngineer custom styles 94 · 95 (extension for deenukhan/animation-styles)

Two new reusable styles beside the repo's 39 built-in styles (nothing original is modified). Copy
`src/styles/custom/breath/` and `src/catalog-custom.ts` into the repo and spread `CUSTOM_STYLES` where Root.tsx registers
compositions; they appear as `94-atmospheric-void-cinema` and `95-bioelectric-lattice`.

| # | Name | What it is | API |
|---|------|------------|-----|
| 94 | Atmospheric Void Cinema | O₂ glyph particles at several depths (size / blur / brightness by depth) drifting through volumetric shafts. `presence` drives a dissolve front from `origin`: glyphs flare, shrink to sparks and vanish; the emptied space gets a dashed front ring and a cyan tint. `<VoidDefs>` adds an animated heat-haze / water distortion filter for the plate behind. A storytelling metaphor only. | `drawVoid(ctx, f, { presence, origin, n, shafts, tint, drift, x0..y1 })`, `<VoidCanvas>`, `<VoidDefs>` |
| 95 | Bioelectric Lattice | A fictional energy network inside a body silhouette: Poisson-spaced nodes with organic drift, each linked to its 3 nearest neighbours with curved links; hubs pulse; packets travel along live links; `activation` spreads breadth-first from a core point; `energy` dims; `zoom` pushes in. Not real biology. | `drawLattice(ctx, f, { x0..y1, activation, energy, core, n, seed, outline, zoom })`, `<LatticeCanvas>` |
