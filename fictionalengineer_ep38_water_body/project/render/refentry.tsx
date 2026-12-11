import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { __Frame, __Cfg } from "remotion";
import "../src/fonts";
import { RefSheet } from "../src/scenes/RefSheet";
import { WaterSheet } from "../src/scenes/WaterSheet";
const root = createRoot(document.getElementById("root")!);
const cfg = { fps: 30, width: 1080, height: 1920, durationInFrames: 4 };
(window as any).setFrame = (f: number) => {
  flushSync(() => { root.render(<__Cfg.Provider value={cfg}><__Frame.Provider value={40}>{f === 0 ? <RefSheet who="elias" /> : f === 1 ? <RefSheet who="mira" /> : <WaterSheet page={f - 2} />}</__Frame.Provider></__Cfg.Provider>); });
};
