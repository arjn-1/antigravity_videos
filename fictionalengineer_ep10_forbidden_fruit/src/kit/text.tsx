import React from "react";
import { ease, pop, ramp } from "./common";

// On-screen title card text (separate from subtitles). Sits in the top safe area.
export type TitleLook = "wc" | "glass" | "clay" | "uki";
const LOOK: Record<TitleLook, { color: string; stroke: string; shadow: string; accent: string }> = {
  wc: { color: "#22345a", stroke: "#fffaf0", shadow: "0 4px 22px rgba(255,250,240,0.95)", accent: "#c8643c" },
  glass: { color: "#ffd86a", stroke: "#101014", shadow: "0 0 30px rgba(255,190,80,0.9), 0 6px 0 #101014", accent: "#ffd24a" },
  clay: { color: "#fffaf0", stroke: "#3a2214", shadow: "0 8px 0 rgba(58,34,20,0.6)", accent: "#ffd24a" },
  uki: { color: "#1d1a17", stroke: "#efe2c5", shadow: "0 0 0 transparent", accent: "#c6452c" },
};

export const Title: React.FC<{ text: string; f: number; from: number; to: number; look: TitleLook; y?: number; size?: number; sub?: string }> = ({
  text, f, from, to, look, y = 230, size = 74, sub,
}) => {
  if (f < from || f > to + 12) return null;
  const L = LOOK[look];
  const k = pop(f - from, 18);
  const out = 1 - ease(ramp(f, to, to + 12));
  const words = text.split(" ");
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: y, textAlign: "center", opacity: Math.min(1, (f - from) / 6) * out }}>
      <div style={{
        fontFamily: "Gloock", fontSize: size, lineHeight: 1.08, letterSpacing: 3, color: L.color,
        WebkitTextStroke: `${look === "uki" ? 9 : 13}px ${L.stroke}`, paintOrder: "stroke fill", textShadow: L.shadow,
        transform: `scale(${0.8 + 0.2 * k})`,
      }}>
        {words.map((w, i) => {
          const kk = ease(ramp(f, from + i * 3, from + i * 3 + 10));
          return (
            <span key={i} style={{ display: "inline-block", margin: "0 0.16em", opacity: kk, transform: `translateY(${(1 - kk) * 26}px)` }}>{w}</span>
          );
        })}
      </div>
      {sub ? <div style={{ marginTop: 10, fontFamily: "Montserrat", fontWeight: 800, fontSize: 30, letterSpacing: 6, color: L.accent }}>{sub}</div> : null}
      {look === "uki" ? (
        <div style={{ margin: "14px auto 0", width: 120 * k, height: 8, background: L.accent }} />
      ) : null}
    </div>
  );
};
