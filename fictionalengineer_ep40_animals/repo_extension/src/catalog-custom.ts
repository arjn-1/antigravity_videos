// FictionalEngineer custom styles, kept OUT of the original 39-style catalog (src/catalog.ts is untouched).
// To show them in Remotion Studio, add one line to src/catalog.ts:  STYLES.push(...CUSTOM_STYLES);
// (or spread CUSTOM_STYLES where Root.tsx maps STYLES to <Composition>s).
import { glView } from "./styles/3d/view";
import { draw90, draw91 } from "./styles/custom/creature/demos";
import type { Style } from "./catalog";

export const CUSTOM_STYLES: Style[] = [
  { id: "90-creature-morph", nn: "90", name: "Creature Morph Cinematic", family: "3D look",
    look: "One shared 3D rig re-forms between anatomies — fingers to primaries, arms to wings, legs to hind legs — ring by ring, with a warm seam of light at the changing edge. No flash, no dissolve, nothing graphic.",
    text: "", file: "custom/creature/creature.ts", component: glView(draw90, 1) },
  { id: "91-wildlife-documentary", nn: "91", name: "Wildlife Documentary Realism", family: "3D look",
    look: "Procedurally shaded animals (feathers, spotted fur, countershaded skin, camouflaging octopus skin) with real gait cycles, filmed like nature TV: low tracking camera, golden/underwater light, rim light, haze, lower-third captions.",
    text: "", file: "custom/creature/creature.ts", component: glView(draw91, 1) },
];
