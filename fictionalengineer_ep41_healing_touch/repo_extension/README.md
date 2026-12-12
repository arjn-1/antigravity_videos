# FictionalEngineer custom styles 92 · 93 (extension for deenukhan/animation-styles)

Two new reusable styles, added **beside** the repo's 39 built-in styles — nothing in the original catalog or styles is
modified. Copy `src/styles/custom/healing/` and `src/catalog-custom.ts` into the repo and spread `CUSTOM_STYLES` where
Root.tsx registers compositions; they appear as `92-healing-aura-bloom` and `93-cellular-weave`.

| # | Name | What it is | API |
|---|------|------------|-----|
| 92 | Healing Aura Bloom | Warm golden contact light: soft core with controlled lens glow and a faint anamorphic streak, slow elliptical pulse rings (one every 34 frames), motes that drift out and others that flow along a path through the affected area with light trails, fingertip glints. `energy` dims and thins it; `k` fades it out with nothing left behind. Never covers faces. | `drawBloom(ctx, f, { x, y, k, t0, energy, path, flow, tips, size })`, `drawMotes()`, `<AuraCanvas>` |
| 93 | Cellular Weave | Abstract, symbolic inner view: a jittered hex lattice of nodes and links. Damage is shown only as disorder (scattered nodes, broken links). Energy enters at a point and runs out along branching pathways; as the front passes, nodes converge back and links re-light cyan → white → gold. Optional translucent human silhouette (pathways grow only inside it), zoom about the entry, energy-dependent dimming. Explicitly not real biology. | `drawWeave(ctx, f, { x0, y0, x1, y1, cell, entry, front, flow, damage, energy, silhouette, zoom })`, `<WeaveCanvas>` |

Both are plain Canvas2D, deterministic in the frame number, transparent, so they layer over any style's plates.
