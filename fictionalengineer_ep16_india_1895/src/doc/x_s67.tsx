// Helpers shared by Ep16 S6 / S7 (assembly chamber with delegates, shot windows, chips).
import React from "react";
import { D, SANS, SERIF } from "./palette";
import { AssemblyHall, assemblySeats } from "./arch";
import { Person, SKIN, Outfit, HeadWear } from "./people";
import { clamp, ease, eout, rng } from "../kit/common";

/** opacity of a shot that lives between frames a and b with crossfades of length fd */
export const win = (f: number, a: number, b: number, fd = 15) => Math.min(ease(clamp((f - a) / fd)), 1 - ease(clamp((f - (b - fd)) / fd)));

const OUT: Outfit[] = ["achkan", "kurta", "achkan", "frock", "kurta", "achkan"];
const HD: HeadWear[] = ["pagri", "topi", "pagri", "none", "cap", "pagri"];
const CL = [D.black, D.cotton, "#3a2e28", D.navy, D.khadi, D.maroon, "#4a4a3a"];

/** Grand chamber full of (fictional) delegates; some stand and gesture when `heat` > 0. */
export const Chamber: React.FC<{ f: number; camX?: number; tone?: "warm" | "cool"; heat?: number; seed?: number }> = ({ f, camX = 0, tone = "warm", heat = 0, seed = 4 }) => {
  const seats = assemblySeats(60, 5);
  const r = rng(seed);
  return (
    <g>
      <AssemblyHall camX={camX} rows={5} f={f} tone={tone} />
      {seats.map((st, i) => {
        const o = Math.floor(r() * OUT.length);
        const up = heat > 0 && r() < 0.25 * heat;
        const g = up ? 70 + Math.sin(f * 0.12 + i) * 35 : 8;
        return (
          <Person key={i} x={st.x + camX} y={st.y + 40 * st.s} h={330 * st.s * (up ? 1 : 0.8)} outfit={OUT[o]} head={HD[o]}
            headC={r() < 0.5 ? D.cotton : CL[Math.floor(r() * CL.length)]} c={CL[Math.floor(r() * CL.length)]} c2={D.cotton}
            skin={OUT[o] === "frock" ? "#e0bc9c" : SKIN[Math.floor(r() * SKIN.length)]} beard={r() < 0.5 ? "mustache" : r() < 0.3 ? "full" : "none"}
            aR={g} lod={st.row >= 3 ? "near" : "far"} talk={up} t={f + i * 5} />
        );
      })}
    </g>
  );
};

/** A small labelled chip that pops in at t0 */
export const Chip: React.FC<{ f: number; t0: number; x: number; y: number; text: string; c?: string; s?: number; a?: "start" | "middle" | "end" }> = ({ f, t0, x, y, text, c = D.alt, s = 30, a = "middle" }) => {
  const k = eout(clamp((f - t0) / 14));
  if (k <= 0) return null;
  const w = text.length * s * 0.68 + 40;
  const x0 = a === "middle" ? -w / 2 : a === "end" ? -w : 0;
  return (
    <g transform={`translate(${x} ${y + (1 - k) * 16})`} opacity={k}>
      <rect x={x0} y={-s - 10} width={w} height={s + 28} rx={6} fill="rgba(10,10,14,0.72)" stroke={c} strokeWidth={2} />
      <text x={x0 + w / 2} y={6} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={s} letterSpacing={2} fill={c}>{text}</text>
    </g>
  );
};

export const Title: React.FC<{ x: number; y: number; text: string; s?: number; c?: string; k?: number }> = ({ x, y, text, s = 90, c = D.text, k = 1 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={SERIF} fontSize={s} fill={c} opacity={k} stroke="#000" strokeOpacity={0.4} strokeWidth={8} paintOrder="stroke" letterSpacing={3}>{text}</text>
);
