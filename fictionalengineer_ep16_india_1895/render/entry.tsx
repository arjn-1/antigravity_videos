import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { __Frame, __Cfg } from "remotion";
import { Video } from "../src/Video";
import { timing, FPS } from "../src/timing";

const root = createRoot(document.getElementById("root")!);
const cfg = { fps: FPS, width: 1920, height: 1080, durationInFrames: timing.frames };
(window as any).totalFrames = timing.frames;
(window as any).setFrame = (f: number) => {
  flushSync(() => {
    root.render(
      <__Cfg.Provider value={cfg}>
        <__Frame.Provider value={f}>
          <Video />
        </__Frame.Provider>
      </__Cfg.Provider>,
    );
  });
};
