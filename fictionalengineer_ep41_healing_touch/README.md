# FictionalEngineer Ep.41 — What If You Could Heal Anyone With Just One Touch?

Vertical 1080×1920, 30 fps, ~89.1 s. Kokoro TTS narration (am_eric 0.7 + am_onyx 0.3 blend — the Ep.30 narrator),
subtitles of spoken words only (speech-bubble dialogue is on screen, not in the subtitles), original music, SFX and
voice stems in `audio/`.

## Two new custom styles (reusable, beside the repo's 39 — originals untouched)
- **92 · Healing Aura Bloom** — warm golden contact light with controlled lens glow, slow pulse rings, motes that drift
  and flow along the injured area, fingertip glints; brightness follows Julian's energy; fades leaving no marks.
- **93 · Cellular Weave** — an abstract, symbolic hex weave: disorder re-forms as golden energy runs out along branching
  pathways; translucent silhouette mode; dims as energy drains. Labelled on screen as fictional, not real biology.

Code: `project/src/styles/ep41/heal/` (aura.tsx, weave.tsx, sets.tsx) and `repo_extension/` (the same styles packaged as
catalog entries `92-healing-aura-bloom` / `93-cellular-weave` for github.com/deenukhan/animation-styles). Stage sheets
for both are in `healing_reference/`.

## Characters
Julian (26; thick wavy dark-brown hair, hazel-brown eyes, light stubble, navy jacket, light-grey tee, charcoal trousers,
white-and-black sneakers, black watch), Leila (25; shoulder-length wavy dark-brown hair, deep-brown eyes, dusty-blue
jacket, cream top, dark trousers, white sneakers, shoulder bag) and the elderly man (short silver hair, brown jacket):
front / three-quarter / profile, full body and the requested expressions in `character_reference/`. Supporting cast:
the cyclist, a runner, an athlete, a paramedic and her patient, the child.

**Honest note:** the brief asks for realistic 3D characters. There is no 3D character pipeline (or Blender) in this
build environment, so the people are the channel's detailed 2D cel-shaded characters (consistent faces, blinking,
breathing, talking mouths, blended expressions), and the "camera" language — ECUs, macro hand shots, push-ins, rack
focus, pull-backs — is done in the 2D compositions.

## Rules kept on screen
He always asks first; the light comes from his hand only when he chooses; one person at a time; minor injuries are
quick, serious ones cost far more (side-by-side weave + meters); each healing drains his meter (87% → 12%) until only a
flicker comes; he can't heal the seriously ill woman — the paramedic keeps caring for her; nobody keeps any glow or mark.
Nothing graphic: soreness is only a faint warm tint that fades.

## Scenes
1. Fallen cyclist — ECU worried eyes, "Can I help?", the first golden bloom on his wrist, Julian staring at his fingers.
2. Park with Leila — sceptical, "May I? Your wrist…", the pulse, she turns her wrist freely, amazed.
3. Cellular Weave — energy through a silhouette, reconstruction, MINOR vs SERIOUS energy, RECOVERY.
4. The elderly man's knee; he stands and walks; montage of three more people helped.
5. The price — meter drops with each healing, dimming weave, sweat, Leila's concern, a faint flicker, he sits.
6. A paramedic with a seriously unwell woman — a faint light that fades; proper care continues; Leila's hand on his shoulder.
7. Sunset — a child's scraped knee, a small warm light, smiles, pull-back, the question, FictionalEngineer.

Remotion can't be installed offline here, so the same source renders frame by frame in headless Chrome through a small
`remotion` shim (`project/render/`).
