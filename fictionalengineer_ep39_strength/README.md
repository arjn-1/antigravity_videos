# FictionalEngineer Ep.39 — What If You Had 1,000 Times Your Normal Strength?

Vertical 1080×1920, 30 fps, ~90.0 s. Kokoro TTS narration (am_eric 0.7 + am_onyx 0.3 blend — the Ep.30 narrator),
subtitles of spoken words only, original music + SFX under the voice.

**Main look**: custom cel-shaded characters (Marcus, Zoe, a site worker) and code-drawn sets with deformable props
(`src/styles/ep39/strength.tsx`): a gym-machine bar that bends into a V, a paper cup that collapses and spills, a lever
door handle that bends, a car with separate wheels whose suspension droops when lifted, a flexing steel I-beam, a steel
training weight. Lifted objects ride on his hands (their height is computed from his hand positions), so nothing floats.
This is 2D vector animation, not photoreal 3D.

**Repository styles** (https://github.com/deenukhan/animation-styles, MIT; reference copies in `project/src/styles/_repo/`):

- **22 Stick figure** — the repo's white round-headed figure (IK limbs, blink, brows, shirt) adapted to a split-screen
  comparison: NORMAL STRENGTH (straining with a dumbbell) vs 1,000× STRONGER (a whole bus overhead) (S3).
- **58 Brick toy** — the repo's CPU brick renderer (draw58: voxelizer with brick runs and studs, L58 sun with soft shadow
  map, dome occlusion, Fresnel spec, ACES present) building a new 1080×1920 miniature: a brick minifigure crouches and lifts
  a brick car above a brick road (`src/styles/ep39/3d/bricks.ts`, S3).

Rules kept on screen: he can lift huge loads but runs at a human pace (a cyclist overtakes him), he tires (energy bar), and
everyday objects break unless he controls his grip; the rescue shows the responsible use of the power (nobody hurt).

Characters: Marcus (26; wavy dark-brown hair, hazel-brown eyes, stubble, olive bomber, black tee, charcoal trousers, black
sneakers, black watch) and Zoe (25; shoulder-length wavy dark hair, rust-orange jacket, white top, dark-blue jeans, white
sneakers): three views and eleven expressions in `character_reference/`; prop deformation states and the brick miniature in
`strength_reference/`.

Remotion can't be installed offline here, so the same source renders frame by frame in headless Chrome through a small
`remotion` shim (`render/`).
