import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { __Frame, __Cfg } from "remotion";
import "../src/fonts";
import { RefSheet } from "../src/scenes/RefSheet";
import { BloomSheet, WeaveSheet } from "../src/scenes/HealSheet";
const root = createRoot(document.getElementById("root")!);
const cfg = { fps: 30, width: 1080, height: 1920, durationInFrames: 5 };
(window as any).setFrame = (f: number) => {
  const el = f === 0 ? <RefSheet who="julian" /> : f === 1 ? <RefSheet who="leila" /> : f === 2 ? <RefSheet who="elder" /> : f === 3 ? <BloomSheet /> : <WeaveSheet />;
  flushSync(() => { root.render(<__Cfg.Provider value={cfg}><__Frame.Provider value={40}>{el}</__Frame.Provider></__Cfg.Provider>); });
};
