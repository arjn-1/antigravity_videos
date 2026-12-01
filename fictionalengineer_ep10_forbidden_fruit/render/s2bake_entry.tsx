import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { __Frame, __Cfg } from "remotion";
import { S2World } from "../src/scenes/S2Paradise";
import { WcDefs, WC_BG } from "../src/kit/wc";
import { S23Defs } from "../src/kit/x_s23";
const root = createRoot(document.getElementById("root")!);
const cfg = { fps: 30, width: 1080, height: 1920, durationInFrames: 10 };
const Tile: React.FC<{ q: number }> = ({ q }) => {
  const qx = q % 2, qy = Math.floor(q / 2);
  return (
    <div style={{ position: "absolute", inset: 0, background: WC_BG }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs><WcDefs se={0} /><S23Defs se={0} /></defs>
        <g transform={`scale(1.6) translate(${150 - qx * 675} ${150 - qy * 1200})`}><S2World /></g>
      </svg>
    </div>
  );
};
(window as any).setFrame = (f: number) => {
  flushSync(() => { root.render(<__Cfg.Provider value={cfg}><__Frame.Provider value={f}><Tile q={f} /></__Frame.Provider></__Cfg.Provider>); });
};
