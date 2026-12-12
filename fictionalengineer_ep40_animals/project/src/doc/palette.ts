// Ep.16 documentary palette — warm, painterly, period-appropriate (1890s India) with a cool
// "alternate timeline" accent. Canvas is 1920x1080. Subtitles live at y 900–1040: keep key labels above 880.
export const W = 1080, H = 1920;
export const D = {
  // light & sky
  skyDawn0: "#2a3550", skyDawn1: "#c98a5a", skyDawn2: "#f2c98a",
  skyDay0: "#7fa6c4", skyDay1: "#cfdde0", skyDay2: "#efe2c4",
  skyDusk0: "#1e2238", skyDusk1: "#8a4a4a", skyDusk2: "#e8a060",
  haze: "#e9d6b0", hazeCool: "#b9c7cf",
  sun: "#fff1c8",
  // stone & architecture (Indo-Saracenic sandstone, whitewash, brick)
  sand: "#d9b98a", sandL: "#ead2a8", sandD: "#a8835a", sandDD: "#7a5a3a",
  red: "#a8503a", redD: "#7a3626", white: "#efe6d4", whiteD: "#c9bea8",
  stone: "#9a9488", stoneD: "#6a655c", slate: "#4a4e56",
  wood: "#6a4428", woodD: "#4a2e1a", iron: "#2a2c30", brass: "#c9a24a",
  // land
  earth: "#b08a5a", earthD: "#7a5a38", dust: "#d8bf94", field: "#9aa05a", fieldD: "#6a7a3a", green: "#5a7a3a", greenD: "#3a5228",
  water: "#6a8a9a", waterD: "#45606e",
  // cloth
  cotton: "#efe8da", khadi: "#e2d6bc", indigo: "#2f3f6a", saffron: "#d98a2a", maroon: "#7a2a2a", ochre: "#c98a2a", black: "#23211f",
  britRed: "#8a2a2a", khaki: "#a8946a", navy: "#22304a",
  // ink, paper, UI
  ink: "#1c1712", paper: "#efe3c6", paperD: "#d6c49c", sepia: "#7a5a38",
  real: "#d9c08a",      // REAL HISTORY accent (aged gold)
  alt: "#6fc3d9",       // ALTERNATE (fictional) accent (cool cyan)
  altD: "#2f7f99",
  text: "#f4ecd8",
};
export const SERIF = "Gloock, Georgia, serif";
export const SANS = "Montserrat, sans-serif";
export const MONO = "'JetBrains Mono', monospace";
