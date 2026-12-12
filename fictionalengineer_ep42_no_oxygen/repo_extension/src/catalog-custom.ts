// FictionalEngineer custom styles for Ep.42, kept OUT of the original 39-style catalog (src/catalog.ts is untouched).
// Register them by spreading CUSTOM_STYLES where Root.tsx maps STYLES to <Composition>s (or STYLES.push(...CUSTOM_STYLES)).
import type { Style } from "./catalog";
import { AtmosphericVoidCinema, BioelectricLattice } from "./styles/custom/breath/demos";

export const CUSTOM_STYLES: Style[] = [
  { nn: "94", id: "94-atmospheric-void-cinema", name: "Atmospheric Void Cinema", family: "Abstract",
    look: "Glowing O₂ glyphs drifting at several depths through volumetric light shafts; a dissolve front sweeps out from a point and each glyph flares and vanishes, leaving still, cyan-tinted empty space; optional heat-haze distortion. A metaphor, not a measurement.",
    text: "O₂", file: "custom/breath/void.tsx", component: AtmosphericVoidCinema },
  { nn: "95", id: "95-bioelectric-lattice", name: "Bioelectric Lattice", family: "Screens and science",
    look: "A fictional energy network inside a body silhouette: drifting nodes wired to their nearest neighbours, pulsing hubs, bright packets travelling along curved links in blue, cyan and white; activation spreads breadth-first from the chest to hands and feet; dims with low energy.",
    text: "", file: "custom/breath/lattice.tsx", component: BioelectricLattice },
];
