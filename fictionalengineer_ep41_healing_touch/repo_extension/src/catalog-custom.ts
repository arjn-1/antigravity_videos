// FictionalEngineer custom styles for Ep.41, kept OUT of the original 39-style catalog (src/catalog.ts is untouched).
// Register them by spreading CUSTOM_STYLES where Root.tsx maps STYLES to <Composition>s (or STYLES.push(...CUSTOM_STYLES)).
// (Ep.40's styles 90/91 live in the Ep.40 extension; numbers 92/93 are free in the original board of 92+.)
import type { Style } from "./catalog";
import { CellularWeave, HealingAuraBloom } from "./styles/custom/healing/demos";

export const CUSTOM_STYLES: Style[] = [
  { nn: "92", id: "92-healing-aura-bloom", name: "Healing Aura Bloom", family: "Abstract",
    look: "Warm golden contact light with controlled lens glow, slow elliptical pulse rings, motes that drift out and flow along a path through the affected area, fingertip glints; brightness follows the healer's energy and fades without leaving marks.",
    text: "", file: "custom/healing/aura.tsx", component: HealingAuraBloom },
  { nn: "93", id: "93-cellular-weave", name: "Cellular Weave", family: "Screens and science",
    look: "An abstract, symbolic hex weave of glowing nodes and links: a disordered patch re-forms as golden energy runs out along branching pathways from an entry point; cyan → white → gold; optional translucent human silhouette; dims with low energy.",
    text: "", file: "custom/healing/weave.tsx", component: CellularWeave },
];
