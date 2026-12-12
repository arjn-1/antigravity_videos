import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { __Frame, __Cfg } from "remotion";
import "../src/fonts";
import { RefSheet } from "../src/scenes/RefSheet";
import { AnimalSheet, MorphSheet } from "../src/scenes/AnimalSheet";
const root = createRoot(document.getElementById("root")!);
const cfg = { fps: 30, width: 1080, height: 1920, durationInFrames: 11 };
const A = ["human", "eagle", "cheetah", "dolphin", "octopus"] as const;
const M = ["eagle", "cheetah", "dolphin", "octopus"] as const;
(window as any).setFrame = (f: number) => {
  const el = f === 0 ? <RefSheet who="alex" /> : f === 1 ? <RefSheet who="nina" /> : f < 7 ? <AnimalSheet which={A[f - 2]} /> : <MorphSheet to={M[f - 7]} />;
  flushSync(() => { root.render(<__Cfg.Provider value={cfg}><__Frame.Provider value={40}>{el}</__Frame.Provider></__Cfg.Provider>); });
};
