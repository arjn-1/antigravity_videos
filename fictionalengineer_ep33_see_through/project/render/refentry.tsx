import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { __Frame, __Cfg } from "remotion";
import "../src/fonts";
import { RefSheet } from "../src/scenes/RefSheet";
const root = createRoot(document.getElementById("root")!);
const cfg = { fps: 30, width: 1080, height: 1920, durationInFrames: 2 };
(window as any).setFrame = (f: number) => {
  flushSync(() => { root.render(<__Cfg.Provider value={cfg}><__Frame.Provider value={40}><RefSheet dur={2} who={f === 0 ? "ethan" : "maya"} /></__Frame.Provider></__Cfg.Provider>); });
};
