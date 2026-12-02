import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, timing } from "../timing";
const springish = (t: number, stiff = 170, damp = 13) => {
  if (t <= 0) return 0;
  let x = 0, v = 0;
  const dt = 1 / 120;
  const n = Math.round(t * 4);
  for (let i = 0; i < n; i++) {
    v += (-stiff * (x - 1) - damp * v) * dt;
    x += v * dt;
  }
  return x;
};

// Short subtitle chunks, synced to the narration. {WORDS} in braces are highlighted.
const CHUNKS = timing.lines.flatMap((l) => l.chunks.map((c) => ({ ...c, lineEnd: l.end })));
const COLORS = ["#ffd23f", "#ffd23f"];

export const Subtitles: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  let idx = -1;
  for (let i = 0; i < CHUNKS.length; i++) {
    const next = CHUNKS[i + 1];
    const until = Math.min(next ? next.s : 1e9, CHUNKS[i].e + 0.45);
    if (t >= CHUNKS[i].s - 0.03 && t < until) idx = i;
  }
  if (idx < 0) return null;
  const c = CHUNKS[idx];
  const local = f - Math.round((c.s - 0.03) * FPS);
  const k = springish(local, 260, 16);
  const hasHi = c.text.includes("{");
  const parts = c.text.split(/(\{[^}]*\})/).filter(Boolean);
  let hiCount = 0;
  CHUNKS.slice(0, idx).forEach((p) => { hiCount += (p.text.match(/\{/g) || []).length; });
  return (
    <div style={{
      position: "absolute", left: 70, right: 70, top: 1300, height: 230,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{
        transform: `scale(${0.55 + 0.45 * k}) translateY(${(1 - Math.min(1, k)) * 30}px)`,
        opacity: Math.min(1, local / 3 + 0.2),
        textAlign: "center", fontFamily: "Montserrat", fontWeight: 900, fontSize: 70, lineHeight: 1.12,
        letterSpacing: 0.5, textTransform: "uppercase", color: "#ffffff", whiteSpace: "pre-wrap",
        WebkitTextStroke: "13px #0b1220", paintOrder: "stroke fill",
        textShadow: "0 8px 0 rgba(5,10,18,0.55)",
      }}>
        {parts.map((p, i) => {
          if (p.startsWith("{")) {
            const col = COLORS[(hiCount++) % 2];
            const kk = springish(local - 2, 300, 12);
            return (
              <span key={i} style={{ color: col, display: "inline-block", margin: "0 0.38em", transform: `scale(${hasHi ? 0.85 + 0.2 * kk : 1})`, fontSize: 78 }}>
                {p.slice(1, -1)}
              </span>
            );
          }
          return <span key={i}>{p.trim()}</span>;
        })}
      </div>
    </div>
  );
};
