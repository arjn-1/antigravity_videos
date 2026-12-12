// Ep.27 materialisation kit (vertical 1080x1920).
// <Materialise> turns a cloud of golden/blue particles into an object: particles start scattered (or from given
// source points — air, soil, dust), travel along curved paths (style: spiral | vortex | cloud | stream), land on
// sample points of the object's silhouette, then the solid object resolves (progressive wipe + fade) and the
// particles die out. Objects are drawn centred at (0,0) in their own units; the wrapper places and scales them.
// Objects: Phone, WaterGlass, Tablet, Flashlight, FoodPlate, Backpack, Toolset, Shelter, Bridge, SportsCar
// (partial assembly by part), Spaceship, Machine. Plus Lab (dark futuristic room).
import React from "react";
import { rng, clamp } from "../kit/common";

export const MatterDefs: React.FC = () => (
  <>
    <radialGradient id="m-p" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff6d8" /><stop offset="0.4" stopColor="#ffcf5a" stopOpacity={0.8} /><stop offset="1" stopColor="#ffb02a" stopOpacity={0} /></radialGradient>
    <radialGradient id="m-pb" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#eafaff" /><stop offset="0.4" stopColor="#6fd8ff" stopOpacity={0.8} /><stop offset="1" stopColor="#3a8aff" stopOpacity={0} /></radialGradient>
    <radialGradient id="m-core" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff4d0" stopOpacity={0.7} /><stop offset="1" stopColor="#ffb85a" stopOpacity={0} /></radialGradient>
    <linearGradient id="m-metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2f4f6" /><stop offset="0.45" stopColor="#9aa2aa" /><stop offset="0.55" stopColor="#d8dde2" /><stop offset="1" stopColor="#5a6068" /></linearGradient>
    <linearGradient id="m-dark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a3e46" /><stop offset="1" stopColor="#14161a" /></linearGradient>
    <linearGradient id="m-screen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1a3a6a" /><stop offset="0.5" stopColor="#3a6ac8" /><stop offset="1" stopColor="#8a5ad8" /></linearGradient>
    <linearGradient id="m-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" stopOpacity={0.5} /><stop offset="0.2" stopColor="#dff4ff" stopOpacity={0.15} /><stop offset="0.8" stopColor="#dff4ff" stopOpacity={0.12} /><stop offset="1" stopColor="#ffffff" stopOpacity={0.45} /></linearGradient>
    <linearGradient id="m-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe8ff" stopOpacity={0.6} /><stop offset="1" stopColor="#5aa8d8" stopOpacity={0.55} /></linearGradient>
    <linearGradient id="m-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff5a4a" /><stop offset="0.5" stopColor="#c81e1e" /><stop offset="1" stopColor="#6a0e0e" /></linearGradient>
    <linearGradient id="m-concrete" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8d4cc" /><stop offset="1" stopColor="#a8a49a" /></linearGradient>
    <linearGradient id="m-lab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#06080e" /><stop offset="1" stopColor="#10141e" /></linearGradient>
  </>
);

export type Shape = { kind: "rect"; x: number; y: number; w: number; h: number } | { kind: "ellipse"; cx: number; cy: number; rx: number; ry: number };
/** Sample n points inside the given shapes (object units), weighted by area. */
export const samplePts = (shapes: Shape[], n: number, seed = 1): [number, number][] => {
  const r = rng(seed);
  const areas = shapes.map((s) => (s.kind === "rect" ? s.w * s.h : Math.PI * s.rx * s.ry));
  const tot = areas.reduce((a, b) => a + b, 0);
  const out: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    let t = r() * tot, k = 0;
    while (k < shapes.length - 1 && t > areas[k]) { t -= areas[k]; k++; }
    const s = shapes[k];
    if (s.kind === "rect") out.push([s.x + r() * s.w, s.y + r() * s.h]);
    else { const a = r() * Math.PI * 2, d = Math.sqrt(r()); out.push([s.cx + Math.cos(a) * s.rx * d, s.cy + Math.sin(a) * s.ry * d]); }
  }
  return out;
};

/**
 * Particle → object assembly. Place at (x,y) with scale s. u = 0..1 progress (0 scattered, ~0.7 all landed,
 * 1 solid). style decides the flight path. sources (object units) = where the matter comes from (stream style).
 * stall (0..1) freezes landing beyond that fraction (for an unfinished build). children = the solid object.
 */
export const Materialise: React.FC<{
  x: number; y: number; s?: number; u: number; f: number; shapes: Shape[]; n?: number; seed?: number;
  style?: "spiral" | "vortex" | "cloud" | "stream"; spread?: number; sources?: [number, number][]; blue?: number;
  stall?: number; solidFrom?: number; children?: React.ReactNode; dotR?: number;
}> = ({ x, y, s = 1, u, f, shapes, n = 160, seed = 1, style = "spiral", spread = 600, sources, blue = 0.35, stall = 1, solidFrom = 0.62, children, dotR = 8 }) => {
  const r = rng(seed * 31 + 7);
  const pts = samplePts(shapes, n, seed);
  const uu = Math.min(clamp(u), stall);
  const solid = clamp((uu - solidFrom) / (1 - solidFrom));
  const yMin = Math.min(...shapes.map((sh) => (sh.kind === "rect" ? sh.y : sh.cy - sh.ry)));
  const yMax = Math.max(...shapes.map((sh) => (sh.kind === "rect" ? sh.y + sh.h : sh.cy + sh.ry)));
  const xMin = Math.min(...shapes.map((sh) => (sh.kind === "rect" ? sh.x : sh.cx - sh.rx)));
  const xMax = Math.max(...shapes.map((sh) => (sh.kind === "rect" ? sh.x + sh.w : sh.cx + sh.rx)));
  const wipeY = yMax - (yMax - yMin + 40) * solid;
  const id = `mz${seed}${Math.round(x)}${Math.round(y)}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {children && solid > 0 ? (
        <g>
          <clipPath id={id}><rect x={-5000} y={wipeY} width={10000} height={10000} /></clipPath>
          <g clipPath={solid < 1 ? `url(#${id})` : undefined} opacity={0.35 + 0.65 * solid}>{children}</g>
          {solid < 1 ? <rect x={xMin - 20} y={wipeY - 3 / s} width={xMax - xMin + 40} height={6 / s} fill="#fff2c8" opacity={0.8} /> : null}
        </g>
      ) : null}
      {uu < 1 ? (
        <g style={{ mixBlendMode: "screen" }}>
          {pts.map((p, i) => {
            const delay = r() * 0.35, life = clamp((uu - delay) / 0.4);   // 0 → 1 flight
            const e = life * life * (3 - 2 * life);
            let sx: number, sy: number;
            if (style === "stream" && sources && sources.length) { const so = sources[i % sources.length]; sx = so[0] + (r() - 0.5) * 120; sy = so[1] + (r() - 0.5) * 120; }
            else if (style === "cloud") { sx = p[0] + (r() - 0.5) * 40; sy = p[1] + (r() - 0.5) * 40; }
            else { const a = r() * Math.PI * 2, d = spread * (0.5 + r() * 0.8); sx = Math.cos(a) * d; sy = Math.sin(a) * d; }
            // curved path: rotate around the centre while closing in
            const turn = style === "spiral" ? 2.4 : style === "vortex" ? 4 : style === "stream" ? 0.6 : 0;
            const ang = (1 - e) * (turn + (style === "vortex" ? f * 0.02 : 0));
            const mx = sx + (p[0] - sx) * e, my = sy + (p[1] - sy) * e;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const px = style === "cloud" ? mx : mx * ca - my * sa, py = style === "cloud" ? my : mx * sa + my * ca;
            const fade = 1 - solid;
            const tw = 0.6 + 0.4 * Math.sin(f * 0.4 + i);
            const op = (style === "cloud" ? e : clamp(uu * 4)) * fade * tw;
            if (op <= 0.02) return null;
            return <circle key={i} cx={px} cy={py} r={(dotR / Math.max(0.3, s)) * (1.4 - 0.6 * e)} fill={r() < blue ? "url(#m-pb)" : "url(#m-p)"} opacity={op} />;
          })}
          <circle cx={0} cy={(yMin + yMax) / 2} r={(yMax - yMin) * 0.9} fill="url(#m-core)" opacity={0.5 * Math.sin(Math.PI * clamp(uu)) * (1 - solid)} />
        </g>
      ) : null}
    </g>
  );
};

/** Swirling motes around a hand/point (charging). */
export const Swirl: React.FC<{ x: number; y: number; f: number; k: number; R?: number; n?: number }> = ({ x, y, f, k, R = 120, n = 40 }) => {
  if (k <= 0) return null;
  const r = rng(5);
  return <g opacity={clamp(k)} style={{ mixBlendMode: "screen" }}>{Array.from({ length: n }).map((_, i) => { const a = r() * 6.28 + f * (0.05 + r() * 0.06), d = R * (0.3 + r() * 0.9); return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d * 0.7} r={2 + r() * 4} fill={r() < 0.35 ? "url(#m-pb)" : "url(#m-p)"} />; })}</g>;
};

// ---------------- objects (centred at 0,0) ----------------
export const PHONE_SHAPES: Shape[] = [{ kind: "rect", x: -75, y: -150, w: 150, h: 300 }];
export const Phone: React.FC = () => (
  <g>
    <rect x={-75} y={-150} width={150} height={300} rx={22} fill="url(#m-metal)" />
    <rect x={-68} y={-143} width={136} height={286} rx={18} fill="#0a0c10" />
    <rect x={-62} y={-134} width={124} height={268} rx={14} fill="url(#m-screen)" />
    <rect x={-20} y={-140} width={40} height={8} rx={4} fill="#0a0c10" />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-48 + (i % 3) * 36} y={-100 + Math.floor(i / 3) * 40} width={24} height={24} rx={6} fill="#fff" opacity={0.75} />)}
    <rect x={-62} y={-134} width={124} height={268} rx={14} fill="url(#m-glass)" />
    <rect x={76} y={-80} width={4} height={40} rx={2} fill="#9aa2aa" />
  </g>
);
export const GLASS_SHAPES: Shape[] = [{ kind: "rect", x: -60, y: -150, w: 120, h: 150 }];
export const WaterGlass: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <path d="M-60,-150 L60,-150 L50,0 L-50,0 Z" fill="url(#m-glass)" stroke="#dff4ff" strokeWidth={2} />
    <path d={`M-55,-100 Q0,${-104 + Math.sin(f * 0.3) * 3} 55,-100 L50,-2 L-50,-2 Z`} fill="url(#m-water)" />
    <ellipse cx={0} cy={-100} rx={55} ry={6} fill="#eaf8ff" opacity={0.7} />
    <rect x={-48} y={-140} width={8} height={130} fill="#fff" opacity={0.35} />
  </g>
);
export const TABLET_SHAPES: Shape[] = [{ kind: "rect", x: -170, y: -120, w: 340, h: 240 }];
export const Tablet: React.FC = () => (
  <g>
    <rect x={-170} y={-120} width={340} height={240} rx={20} fill="url(#m-metal)" />
    <rect x={-160} y={-110} width={320} height={220} rx={14} fill="#0a0c10" />
    <rect x={-150} y={-100} width={300} height={200} rx={8} fill="url(#m-screen)" />
    {[0, 1, 2].map((i) => <rect key={i} x={-130} y={-80 + i * 50} width={150 + i * 30} height={18} rx={6} fill="#fff" opacity={0.5} />)}
    <circle cx={90} cy={20} r={40} fill="none" stroke="#7fe8ff" strokeWidth={8} opacity={0.8} />
    <rect x={-150} y={-100} width={300} height={200} rx={8} fill="url(#m-glass)" />
  </g>
);
export const TORCH_SHAPES: Shape[] = [{ kind: "rect", x: -150, y: -30, w: 300, h: 60 }];
export const Flashlight: React.FC<{ on?: number }> = ({ on = 0 }) => (
  <g>
    {on > 0 ? <path d={`M150,-34 L1300,-420 L1300,420 L150,34 Z`} fill="#fff6d8" opacity={0.25 * clamp(on)} style={{ mixBlendMode: "screen" }} /> : null}
    <rect x={-150} y={-24} width={210} height={48} rx={10} fill="url(#m-dark)" />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-130 + i * 18} y={-24} width={6} height={48} fill="#2a2c30" />)}
    <path d="M60,-24 L120,-36 L150,-36 L150,36 L120,36 L60,24 Z" fill="url(#m-metal)" />
    <ellipse cx={150} cy={0} rx={8} ry={34} fill={on > 0 ? "#fffbe8" : "#cfe8f4"} />
    <rect x={-40} y={-30} width={24} height={8} rx={3} fill="#c8862a" />
  </g>
);
export const FOOD_SHAPES: Shape[] = [{ kind: "ellipse", cx: 0, cy: 0, rx: 220, ry: 80 }];
export const FoodPlate: React.FC = () => (
  <g>
    <ellipse cx={0} cy={10} rx={230} ry={84} fill="#e8e4dc" />
    <ellipse cx={0} cy={0} rx={170} ry={58} fill="#f6f2ea" />
    <ellipse cx={-60} cy={-10} rx={70} ry={30} fill="#f2e6c8" />{/* rice */}
    {Array.from({ length: 24 }).map((_, i) => <ellipse key={i} cx={-60 + Math.cos(i) * 50} cy={-12 + Math.sin(i * 1.7) * 18} rx={6} ry={3} fill="#fffaf0" />)}
    <path d="M10,-30 C60,-50 120,-30 120,0 C110,20 40,22 10,8 Z" fill="#b8642a" />{/* grilled */}
    {[0, 1, 2].map((i) => <line key={i} x1={30 + i * 26} y1={-34} x2={20 + i * 26} y2={12} stroke="#6a3010" strokeWidth={5} />)}
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={-20 + i * 30} cy={30} r={14} fill={i % 2 ? "#3a8a2a" : "#e83a2a"} />)}
    <path d="M-150,10 q20,-30 40,0" stroke="#4aa83a" strokeWidth={10} fill="none" />
  </g>
);
export const PACK_SHAPES: Shape[] = [{ kind: "rect", x: -110, y: -150, w: 220, h: 300 }];
export const Backpack: React.FC = () => (
  <g>
    <path d="M-60,-150 C-60,-190 60,-190 60,-150" stroke="#2a2a2a" strokeWidth={12} fill="none" />
    <rect x={-110} y={-150} width={220} height={300} rx={50} fill="#c8562a" />
    <rect x={-80} y={10} width={160} height={110} rx={24} fill="#a8441e" />
    <rect x={-80} y={10} width={160} height={12} fill="#2a2a2a" />
    <rect x={-110} y={-60} width={220} height={10} fill="#8a3414" />
    <circle cx={0} cy={-100} r={10} fill="#e8c86a" />
  </g>
);
export const Toolset: React.FC = () => (
  <g>
    <g transform="rotate(-30)"><rect x={-10} y={-120} width={20} height={150} rx={6} fill="#c8a03a" /><rect x={-50} y={-150} width={100} height={36} rx={8} fill="url(#m-metal)" /></g>
    <g transform="translate(110 0) rotate(25)"><rect x={-8} y={-120} width={16} height={180} rx={6} fill="url(#m-metal)" /><circle cx={0} cy={-120} r={26} fill="none" stroke="url(#m-metal)" strokeWidth={14} /></g>
    <g transform="translate(-110 20) rotate(10)"><rect x={-12} y={-40} width={24} height={110} rx={8} fill="#2a6ac8" /><rect x={-4} y={-140} width={8} height={100} fill="url(#m-metal)" /></g>
  </g>
);

/** Emergency shelter in stages: stage 0..6 (foundation, beams, walls, roof, windows+door, finished). */
export const SHELTER_SHAPES: Shape[] = [{ kind: "rect", x: -300, y: -320, w: 600, h: 320 }];
export const Shelter: React.FC<{ stage?: number }> = ({ stage = 6 }) => (
  <g>
    {stage >= 1 ? <rect x={-320} y={-10} width={640} height={30} fill="url(#m-concrete)" /> : null}
    {stage >= 2 ? [-290, -100, 90, 280].map((x, i) => <rect key={i} x={x} y={-300} width={14} height={290} fill="#6a7078" />) : null}
    {stage >= 3 ? <><rect x={-300} y={-260} width={600} height={250} fill="#e8e2d4" /><rect x={-300} y={-260} width={600} height={12} fill="#c8c2b4" /></> : null}
    {stage >= 4 ? <path d="M-330,-255 Q0,-380 330,-255 L330,-240 Q0,-360 -330,-240 Z" fill="#3a6a8a" /> : null}
    {stage >= 4 ? <path d="M-330,-255 Q0,-380 330,-255" stroke="#2a4a6a" strokeWidth={10} fill="none" /> : null}
    {stage >= 5 ? <><rect x={-40} y={-150} width={80} height={140} fill="#4a5a6a" /><circle cx={25} cy={-80} r={4} fill="#c8c8c8" />{[-220, 140].map((x, i) => <rect key={i} x={x} y={-200} width={80} height={60} fill="#9fd0e8" stroke="#6a7078" strokeWidth={5} />)}</> : null}
    {stage >= 6 ? <><rect x={-110} y={-240} width={220} height={30} rx={6} fill="#fff" /><text x={0} y={-218} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={20} fill="#c81e1e">EMERGENCY SHELTER</text></> : null}
  </g>
);

/** Bridge section (one span) — draws pylons, deck and cables; k = how much of the deck exists (0..1, left→right). */
export const BRIDGE_SHAPES: Shape[] = [{ kind: "rect", x: -600, y: -400, w: 1200, h: 460 }];
export const Bridge: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <g>
    {[-420, 420].map((x, i) => <g key={i}><rect x={x - 30} y={-400} width={60} height={460} fill="url(#m-concrete)" /><rect x={x - 40} y={-410} width={80} height={20} fill="#b8b4aa" /></g>)}
    <rect x={-600} y={-20} width={1200 * k} height={40} fill="#5a6068" />
    <rect x={-600} y={-30} width={1200 * k} height={10} fill="#8a9098" />
    {Array.from({ length: 14 }).map((_, i) => { const x = -580 + i * 88; if (x > -600 + 1200 * k) return null; const px = x < 0 ? -420 : 420; return <line key={i} x1={px} y1={-390} x2={x} y2={-25} stroke="#d8dde2" strokeWidth={3} />; })}
  </g>
);

/** Futuristic sports car; parts = how many of [chassis, wheels, body, windows, interior/lights] exist (0..5). */
export const CAR_SHAPES: Shape[] = [{ kind: "rect", x: -340, y: -150, w: 680, h: 160 }];
export const SportsCar: React.FC<{ parts?: number }> = ({ parts = 5 }) => (
  <g>
    {parts >= 1 ? <><rect x={-320} y={-40} width={640} height={24} rx={8} fill="#2a2c30" /><rect x={-250} y={-70} width={500} height={30} fill="#3a3e46" />{[-180, 0, 180].map((x, i) => <rect key={i} x={x - 4} y={-90} width={8} height={60} fill="#5a6068" />)}</> : null}
    {parts >= 2 ? [-220, 220].map((x, i) => <g key={i}><circle cx={x} cy={0} r={58} fill="#141414" /><circle cx={x} cy={0} r={34} fill="url(#m-metal)" />{Array.from({ length: 5 }).map((_, j) => <line key={j} x1={x} y1={0} x2={x + Math.cos(j * 1.256) * 32} y2={Math.sin(j * 1.256) * 32} stroke="#5a6068" strokeWidth={5} />)}</g>) : null}
    {parts >= 3 ? <path d="M-340,-20 C-340,-70 -300,-80 -220,-90 L-120,-140 C-40,-160 80,-160 150,-130 L260,-90 C320,-80 340,-60 340,-20 L280,-20 A60,60 0 0 0 160,-20 L-160,-20 A60,60 0 0 0 -280,-20 Z" fill="url(#m-red)" /> : null}
    {parts >= 4 ? <path d="M-100,-130 C-40,-150 70,-150 130,-125 L200,-92 L-170,-92 Z" fill="#1a2a3a" opacity={0.85} /> : null}
    {parts >= 4 ? <path d="M-90,-128 C-30,-144 40,-144 90,-130" stroke="#fff" strokeWidth={4} opacity={0.5} fill="none" /> : null}
    {parts >= 5 ? <><rect x={300} y={-70} width={36} height={12} rx={4} fill="#fff6d8" /><rect x={-336} y={-66} width={30} height={10} rx={4} fill="#ff3a2a" /><rect x={-40} y={-118} width={40} height={20} rx={4} fill="#2a2a2a" /></> : null}
  </g>
);

export const SHIP_SHAPES: Shape[] = [{ kind: "rect", x: -420, y: -140, w: 840, h: 280 }];
export const Spaceship: React.FC = () => (
  <g>
    <path d="M-420,0 L-260,-120 L300,-80 L420,0 L300,80 L-260,120 Z" fill="url(#m-metal)" />
    <path d="M-260,-120 L300,-80 L420,0 L-420,0 Z" fill="#ffffff" opacity={0.15} />
    {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={-300 + i * 64} y1={-100 + Math.abs(i - 5) * 3} x2={-300 + i * 64} y2={100 - Math.abs(i - 5) * 3} stroke="#6a7078" strokeWidth={2} />)}
    <path d="M160,-40 L300,-20 L300,20 L160,40 Z" fill="#1a2a3a" />
    {[-60, 60].map((y, i) => <g key={i}><rect x={-470} y={y - 26} width={80} height={52} rx={10} fill="url(#m-dark)" /><ellipse cx={-470} cy={y} rx={14} ry={22} fill="#7fd8ff" /></g>)}
    <path d="M-100,-110 L0,-220 L80,-210 L60,-95 Z" fill="#9aa2aa" /><path d="M-100,110 L0,220 L80,210 L60,95 Z" fill="#6a7078" />
  </g>
);

export const MACHINE_SHAPES: Shape[] = [{ kind: "rect", x: -360, y: -360, w: 720, h: 420 }];
export const Machine: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect x={-360} y={-200} width={720} height={260} rx={20} fill="url(#m-dark)" />
    <rect x={-300} y={-360} width={180} height={170} rx={10} fill="url(#m-metal)" />
    <circle cx={120} cy={-230} r={110} fill="none" stroke="url(#m-metal)" strokeWidth={30} />
    <g transform={`rotate(${f * 2} 120 -230)`}>{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={110} y={-340} width={20} height={40} fill="#9aa2aa" transform={`rotate(${i * 45} 120 -230)`} />)}</g>
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-330 + i * 110} y={-150} width={80} height={14} rx={5} fill={i % 2 ? "#5fe0ff" : "#ffcf5a"} opacity={0.6 + 0.4 * Math.sin(f * 0.1 + i)} />)}
  </g>
);

/** Dark futuristic room/lab with a central platform. */
export const Lab27: React.FC<{ f: number; glow?: number }> = ({ f, glow = 0 }) => {
  const r = rng(27);
  return (
    <g>
      <rect x={-1400} y={-1400} width={3900} height={4800} fill="url(#m-lab)" />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-700 + i * 220} y={200} width={8} height={1300} fill="#1a2030" />)}
      {Array.from({ length: 12 }).map((_, i) => <rect key={`l${i}`} x={-690 + i * 220} y={300 + r() * 900} width={4} height={80 + r() * 200} fill={i % 2 ? "#5fe0ff" : "#ffcf5a"} opacity={0.25 + 0.15 * Math.sin(f * 0.05 + i)} />)}
      <rect x={-1400} y={1500} width={3900} height={1800} fill="#080a10" />
      <ellipse cx={540} cy={1520} rx={420} ry={60} fill="#141a26" stroke="#2a3a4a" strokeWidth={4} />
      <ellipse cx={540} cy={1520} rx={380} ry={50} fill="none" stroke="#ffcf5a" strokeWidth={2} opacity={0.3 + 0.5 * glow} />
      {glow > 0 ? <ellipse cx={540} cy={1000} rx={700} ry={900} fill="url(#m-core)" opacity={0.25 * clamp(glow)} style={{ mixBlendMode: "screen" }} /> : null}
    </g>
  );
};
