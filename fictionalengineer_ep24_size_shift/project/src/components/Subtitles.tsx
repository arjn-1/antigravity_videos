// Documentary subtitles (16:9): white text, dark outline + soft shadow, bottom safe area,
// one spoken chunk at a time (only spoken words). The fictional Premier's line is italic.
import React from "react";
import { useCurrentFrame } from "remotion";
import timing from "../narration_timing.json";

const FPS = 30;
const CHUNKS = timing.lines.flatMap((l) => l.chunks.map((c) => ({ ...c, lineEnd: l.end, dlg: false })));

export const Subtitles: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const i = CHUNKS.findIndex((c, k) => {
    const next = CHUNKS[k + 1];
    const end = Math.min(c.e + 0.45, next ? next.s - 0.02 : c.e + 0.45, c.lineEnd + 0.45);
    return t >= c.s - 0.05 && t < end;
  });
  if (i < 0) return null;
  const c = CHUNKS[i];
  const k = Math.min(1, (t - (c.s - 0.05)) / 0.12);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 400, display: "flex", justifyContent: "center", pointerEvents: "none" }}>
      <div style={{
        maxWidth: 940, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: 58, lineHeight: 1.22,
        color: "#ffffff", fontStyle: c.dlg ? "italic" : "normal", opacity: k,
        WebkitTextStroke: "9px rgba(0,0,0,0.85)", paintOrder: "stroke fill", textShadow: "0 3px 10px rgba(0,0,0,0.7)",
      }}>{c.text.split(/(\{[^}]*\})/).map((p, i) => p.startsWith("{") ? <span key={i} style={{ color: "#7fe8ff" }}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>)}</div>
    </div>
  );
};
