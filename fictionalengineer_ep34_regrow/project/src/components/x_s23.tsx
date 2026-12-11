// Ep.34 S2/S3 helpers: Adrian's forearm + hand as a layered anatomical drawing (Style 08 pencil, or a translucent
// Style 21 cel "3D" version), chalk label tags (Style 02), and a cel mug. Purely diagrammatic, non-graphic.
import React from "react";
import { fingerPts, LOOK } from "./cel";
import { AN, CHALK, GRAPHITE, hatch } from "../styles/ep34/styles";

type Pt = { x: number; y: number };
const WIDTH = [48, 44, 45, 42, 36];
export const PALM = "M-96,-10 C-110,-80 -104,-150 -86,-196 C-40,-224 60,-226 92,-204 C112,-160 124,-100 118,-40 C112,-6 80,12 0,14 C-60,14 -90,8 -96,-10 Z";
export const FOREARM = "M-84,0 C-96,140 -104,300 -118,560 L118,560 C108,300 98,140 84,0 Z";
const pd = (pts: Pt[]) => pts.map((q, k) => `${k ? "L" : "M"}${q.x.toFixed(1)},${q.y.toFixed(1)}`).join("");
const off = (pts: Pt[], d: number): Pt[] => pts.map((p, i) => {
  const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
  const dx = b.x - a.x, dy = b.y - a.y, m = Math.hypot(dx, dy) || 1;
  return { x: p.x - (dy / m) * d, y: p.y + (dx / m) * d };
});
const shrink = (a: Pt, b: Pt, t: number): [Pt, Pt] => [{ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }, { x: b.x - (b.x - a.x) * t, y: b.y - (b.y - a.y) * t }];

export type Layers = { outline: number; bones: number; muscle: number; nerves: number; vessels: number; skin: number; blue?: number; pulse?: number[] };
const dashP = (k: number) => ({ pathLength: 1, strokeDasharray: `${Math.max(0, k)} 2` });

// The shared geometry (local frame: wrist at 0,0, fingers toward −y, forearm down to y 560).
export const armGeom = (curl: number[], spread = 0.45) => {
  const fingers = [0, 1, 2, 3, 4].map((i) => fingerPts(i, curl[i] ?? 0, spread));
  const bases: Pt[] = [{ x: 60, y: -30 }, { x: 46, y: -40 }, { x: 14, y: -44 }, { x: -20, y: -40 }, { x: -52, y: -34 }];
  return { fingers, bases };
};

/* Style 08: graphite on paper, a transparent silhouette with layers drawn inside it. */
export const PencilArm: React.FC<{ x: number; y: number; s: number; f: number; L: Layers; curl?: number[]; id: string; reveal?: number }> = ({ x, y, s, f, L, curl = [0.1, 0, 0, 0, 0.05], id, reveal = 1 }) => {
  const { fingers, bases } = armGeom(curl);
  const paper = "#efe6d3";
  const skinC = "#e7b48c";
  const fillC = L.skin > 0 ? skinC : paper;
  const sf = Math.floor(f / 2) * 2;
  const blue = "#3f7fd0", white = "#ffffff";
  const ink = (w: number, c = GRAPHITE) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });
  const revY = 600 - reveal * 1300; // outline reveals from the elbow up
  return (
    <g>
    <g filter="url(#pn-a)">
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <clipPath id={`${id}-rev`}><rect x={-400} y={revY} width={800} height={1400} /></clipPath>
        <clipPath id={`${id}-arm`}><path d={FOREARM} /><path d={PALM} /></clipPath>
      </defs>
      <g>
        {/* silhouette: ink strokes under paper fills = one clean union outline, drawn twice (offset) like the repo */}
        <g clipPath={`url(#${id}-rev)`} opacity={L.outline > 0 ? 1 : 0}>
          <g transform="translate(3 -2)" opacity={0.45}>
            {fingers.map((p, i) => <path key={i} d={pd(p)} {...ink(WIDTH[i] + 7)} />)}
            <path d={PALM} {...ink(7)} /><path d={FOREARM} {...ink(7)} />
          </g>
          {fingers.map((p, i) => <path key={i} d={pd(p)} {...ink(WIDTH[i] + 7)} />)}
          <path d={PALM} {...ink(7)} /><path d={FOREARM} {...ink(7)} />
          {fingers.map((p, i) => <path key={i} d={pd(p)} {...ink(WIDTH[i], paper)} />)}
          <path d={PALM} fill={paper} /><path d={FOREARM} fill={paper} />
          {L.skin > 0 ? (
            <g opacity={L.skin * 0.85}>
              {fingers.map((p, i) => <path key={i} d={pd(p)} {...ink(WIDTH[i], fillC)} />)}
              <path d={PALM} fill={fillC} /><path d={FOREARM} fill={fillC} />
              <path d={hatch(20, 130, -200, 540, 13, 30)} {...ink(2.4)} opacity={0.35} clipPath={`url(#${id}-arm)`} />
            </g>
          ) : null}
        </g>
        {/* 2 muscle: long hatched spindles in the forearm, thenar and hypothenar pads */}
        {L.muscle > 0 ? (
          <g opacity={Math.min(1, L.muscle * 1.5)}>
            <defs>
              <clipPath id={`${id}-mus`}>
                {[[-46, 300, 36, 230, -3], [0, 280, 34, 250, 0], [46, 300, 36, 230, 3], [-70, 140, 22, 120, -6], [70, 150, 22, 120, 6]].map(([cx, cy, rx, ry, r], i) => (
                  <ellipse key={i} cx={cx} cy={cy + (1 - Math.min(1, L.muscle)) * 60} rx={rx} ry={ry * Math.min(1, L.muscle)} transform={`rotate(${r} ${cx} ${cy})`} />
                ))}
                <ellipse cx={58} cy={-60} rx={42} ry={58} transform="rotate(-25 58 -60)" />
                <ellipse cx={-70} cy={-80} rx={28} ry={66} />
              </clipPath>
            </defs>
            <g clipPath={`url(#${id}-mus)`}>
              <rect x={-150} y={-200} width={300} height={760} fill="#c9764a" opacity={0.42} />
              <path d={hatch(-160, 180, -200, 560, 11, 20)} {...ink(2.6)} opacity={0.55} />
            </g>
            {[[-46, 300, 36, 230, -3], [0, 280, 34, 250, 0], [46, 300, 36, 230, 3]].map(([cx, cy, rx, ry, r], i) => (
              <ellipse key={i} cx={cx} cy={cy + (1 - Math.min(1, L.muscle)) * 60} rx={rx} ry={ry * Math.min(1, L.muscle)} transform={`rotate(${r} ${cx} ${cy})`} {...ink(3)} opacity={0.7} />
            ))}
          </g>
        ) : null}
        {/* 1 framework: bones as pencil capsules, metacarpals, carpals, radius and ulna */}
        {L.bones > 0 ? (
          <g>
            {[[-40, 20, -48, 520], [40, 20, 50, 520]].map(([x0, y0, x1, y1], i) => (
              <g key={i}>
                <path d={`M${x0},${y0} C${x0 - 6},200 ${x1 + 6},380 ${x1},${y1}`} {...ink(13)} {...dashP(L.bones)} opacity={0.75} />
                <path d={`M${x0},${y0} C${x0 - 6},200 ${x1 + 6},380 ${x1},${y1}`} {...ink(7, paper)} {...dashP(L.bones)} />
              </g>
            ))}
            {L.bones > 0.3 ? [[-40, -14], [-12, -18], [16, -16], [42, -12], [-26, 0], [6, 2], [32, 0]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r={11} fill={paper} stroke={GRAPHITE} strokeWidth={3} opacity={Math.min(1, (L.bones - 0.3) * 3)} />
            )) : null}
            {fingers.map((p, i) => {
              const k = Math.max(0, Math.min(1, L.bones * 1.4 - i * 0.08));
              const segs: [Pt, Pt][] = [shrink(bases[i], p[0], 0.08), ...p.slice(0, 3).map((a, j) => shrink(a, p[j + 1], 0.12))];
              return segs.map(([a, b], j) => (
                <g key={`${i}-${j}`} opacity={k > j / 4 ? 1 : 0}>
                  <path d={`M${a.x},${a.y} L${b.x},${b.y}`} {...ink(j === 0 ? 12 : 11)} opacity={0.75} />
                  <path d={`M${a.x},${a.y} L${b.x},${b.y}`} {...ink(5, paper)} />
                </g>
              ));
            })}
            {/* white/blue highlights on the framework */}
            <g opacity={(L.blue ?? 0) * L.bones}>
              {fingers.map((p, i) => <path key={i} d={pd(p)} {...ink(3, white)} transform="translate(-4 0)" />)}
            </g>
          </g>
        ) : null}
        {/* 4 vessels: thin warm-red branching lines (diagram, not anatomy-graphic) */}
        {L.vessels > 0 ? (
          <g {...ink(3.2, "#b8453a")} opacity={0.85}>
            <path d="M-20,560 C-24,400 -30,200 -36,40 C-40,-20 -60,-60 -80,-90" {...dashP(L.vessels)} />
            <path d="M24,560 C30,400 34,200 40,40 C44,-20 70,-40 90,-60" {...dashP(L.vessels)} />
            <path d="M-80,-90 C-40,-130 40,-130 90,-60" {...dashP(L.vessels)} />
            {fingers.map((p, i) => <path key={i} d={pd([{ x: p[0].x, y: p[0].y + 70 }, ...off(p, -WIDTH[i] * 0.22)])} {...dashP(Math.max(0, L.vessels * 1.3 - 0.3))} />)}
          </g>
        ) : null}
        {/* 3 nerves: blue-white fine pathways, with travelling glints */}
        {L.nerves > 0 ? (
          <g>
            {[{ x: 0, d: 0 }].map(() => null)}
            {fingers.map((p, i) => {
              const path = pd([{ x: (i - 2) * 6, y: 560 }, { x: (i - 2) * 10, y: 260 }, { x: (i - 2) * 20, y: 0 }, bases[i], ...off(p, WIDTH[i] * 0.2)]);
              return (
                <g key={i}>
                  <path d={path} {...ink(4.5, blue)} {...dashP(L.nerves)} opacity={0.85} />
                  <path d={path} {...ink(1.6, white)} {...dashP(L.nerves)} />
                  {L.nerves > 0.95 ? <path d={path} fill="none" stroke="#e8f6ff" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray="0.04 0.96" strokeDashoffset={-((sf * 0.012 + i * 0.17) % 1)} /> : null}
                </g>
              );
            })}
          </g>
        ) : null}
      </g>
    </g>
    </g>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* "blueprint" blue wash: blue-white highlight lines (unfiltered, crisp) */}
      {(L.blue ?? 0) > 0 ? (
        <g opacity={L.blue} style={{ mixBlendMode: "multiply" }}>
          <path d={PALM} fill="none" stroke={blue} strokeWidth={3} strokeDasharray="10 8" transform="translate(-10 -8) scale(1.06)" />
          <path d={FOREARM} fill="none" stroke={blue} strokeWidth={3} strokeDasharray="10 8" transform="translate(-10 -8) scale(1.04 1.01)" />
        </g>
      ) : null}
    </g>
    </g>
  );
};

/* Style 21 version: the same arm as a translucent cel object with its layers visible inside. */
export const CelArm3D: React.FC<{ x: number; y: number; s: number; f: number; turn: number; curl?: number[]; glow?: number }> = ({ x, y, s, f, turn, curl = [0.1, 0.05, 0, 0.05, 0.1], glow = 1 }) => {
  const { fingers, bases } = armGeom(curl);
  const Lk = LOOK.adrian;
  const sx = 0.72 + 0.28 * Math.cos(turn);
  const ink = (w: number, c: string = AN.line) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sx} ${s}) skewY(${Math.sin(turn) * 4})`}>
      <g opacity={0.95}>
        {fingers.map((p, i) => <path key={i} d={pd(p)} {...ink(WIDTH[i] + 9)} />)}
        <path d={PALM} {...ink(9)} /><path d={FOREARM} {...ink(9)} />
        {fingers.map((p, i) => <path key={i} d={pd(p)} {...ink(WIDTH[i], "#2a3a6a")} />)}
        <path d={PALM} fill="#2a3a6a" /><path d={FOREARM} fill="#2a3a6a" />
      </g>
      {/* translucent skin: back half shaded, a hard cel highlight */}
      <g opacity={0.45}>
        {fingers.map((p, i) => <path key={i} d={pd(p)} {...ink(WIDTH[i] - 2, Lk.skin)} />)}
        <path d={PALM} fill={Lk.skin} /><path d={FOREARM} fill={Lk.skin} />
      </g>
      <path d="M40,0 C60,140 70,300 80,560 L118,560 C108,300 98,140 84,0 Z" fill={Lk.skinS} opacity={0.35} />
      {/* muscle bands */}
      {[[-46, 300, 34, 220], [0, 280, 32, 240], [46, 300, 34, 220]].map(([cx, cy, rx, ry], i) => <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="#ff8fa6" opacity={0.3} stroke={AN.line} strokeWidth={2.5} />)}
      {/* bones, white with a blue edge */}
      {[[-40, 20, -48, 520], [40, 20, 50, 520]].map(([x0, y0, x1, y1], i) => <path key={i} d={`M${x0},${y0} C${x0 - 6},200 ${x1 + 6},380 ${x1},${y1}`} {...ink(12, "#f4fbff")} opacity={0.9} />)}
      {fingers.map((p, i) => [shrink(bases[i], p[0], 0.08), ...p.slice(0, 3).map((a, j) => shrink(a, p[j + 1], 0.12))].map(([a, b], j) => (
        <path key={`${i}-${j}`} d={`M${a.x},${a.y} L${b.x},${b.y}`} {...ink(10, "#f4fbff")} opacity={0.9} />
      )))}
      {/* nerves: glowing cyan with sparks */}
      {fingers.map((p, i) => {
        const path = pd([{ x: (i - 2) * 6, y: 560 }, { x: (i - 2) * 10, y: 260 }, { x: (i - 2) * 20, y: 0 }, bases[i], ...off(p, WIDTH[i] * 0.2)]);
        return (
          <g key={i}>
            <path d={path} {...ink(5, "#7fe0ff")} opacity={0.9 * glow} />
            <path d={path} fill="none" stroke="#ffffff" strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray="0.05 0.95" strokeDashoffset={-((f * 0.015 + i * 0.2) % 1)} opacity={glow} />
          </g>
        );
      })}
      {/* outline on top */}
      <g opacity={0.9}>
        {fingers.map((p, i) => <path key={i} d={pd(p)} fill="none" stroke={AN.glow} strokeWidth={2} strokeLinecap="round" transform="translate(-6 0)" opacity={0.6} />)}
        <path d={PALM} fill="none" stroke={AN.line} strokeWidth={4} />
      </g>
    </g>
  );
};

/* Style 02: a small slate tag with chalk lettering. */
export const ChalkTag: React.FC<{ x: number; y: number; n: number; text: string; k: number; c?: string; hot?: number }> = ({ x, y, n, text, k, c = CHALK.white, hot = 0 }) =>
  k > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${0.9 + 0.1 * Math.min(1, k) + hot * 0.08})`} opacity={Math.min(1, k)}>
      <rect x={-6} y={-6} width={262} height={78} rx={10} fill="#6b4324" />
      <rect x={0} y={0} width={250} height={66} rx={6} fill="#1b2925" />
      <rect x={0} y={0} width={250} height={66} rx={6} filter="url(#ck-smudge)" opacity={0.18} />
      <g filter="url(#ck-line)">
        <circle cx={34} cy={33} r={20} fill="none" stroke={CHALK.yellow} strokeWidth={4} />
        <text x={34} y={44} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={800} fontSize={28} fill={CHALK.yellow}>{n}</text>
        <text x={68} y={45} fontFamily="'Montserrat', sans-serif" fontWeight={800} fontSize={23} letterSpacing={1} fill={hot > 0.3 ? CHALK.yellow : c}>{text}</text>
      </g>
      {hot > 0 ? <rect x={-6} y={-6} width={262} height={78} rx={10} fill="none" stroke={CHALK.yellow} strokeWidth={4} opacity={hot} /> : null}
    </g>
  ) : null;

/* A cel mug held in the hand. */
export const CelMug: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M110,-120 C190,-120 190,0 110,0" fill="none" stroke={AN.line} strokeWidth={34} strokeLinecap="round" />
    <path d="M110,-120 C190,-120 190,0 110,0" fill="none" stroke="#d65a4a" strokeWidth={22} strokeLinecap="round" />
    <path d="M-120,-200 L120,-200 L110,60 Q0,80 -110,60 Z" fill="#d65a4a" stroke={AN.line} strokeWidth={5} />
    <path d="M40,-200 L120,-200 L110,60 Q70,70 30,70 Z" fill="#8f2f34" />
    <path d="M-90,-180 L-70,-180 L-74,30 L-92,26 Z" fill="#ffc4b4" />
    <ellipse cx={0} cy={-200} rx={120} ry={22} fill="#3b1a12" stroke={AN.line} strokeWidth={5} />
  </g>
);
