// Ep.33 S4/S5 helpers: the shopping mall and the café (normal 2.5D views), their X-ray glass shots built on
// drawGlass (Style 59), a wiring overlay from the Style-85 board kit, and the eye glow that shows through
// Ethan's closed lids.
import React from "react";
import { Crowd, Person, CAST } from "../../doc/people";
import { SANS } from "../../doc/palette";
import { GlassShot, Solid } from "./glass";
import { box, cyl, once } from "./mesh";
import { RY, RZ, T, chain, personMesh, shelfMesh, tableMesh, wallMesh, booksMesh, plantMesh, lampMesh } from "./props";
import { CircuitDefs, HotRoute, Traces, routeTraces, route } from "../circuit-board/circuit";
import { hash } from "../microscope/micro";

const clamp = (x: number) => Math.max(0, Math.min(1, x));

/* ---------- the mall (normal vision) ---------- */
const SHOPS = [
  { name: "SHOES", c: "#c8553d", g: "#f2d0a4" }, { name: "BOOKS", c: "#3d6fa8", g: "#cfe3f5" }, { name: "CAFÉ", c: "#6a8a3d", g: "#e3f0c8" },
  { name: "TECH", c: "#2a2f3a", g: "#a8e0ff" }, { name: "TOYS", c: "#d9a13d", g: "#fff0c8" }, { name: "STYLE", c: "#8a3d6a", g: "#f5d0e4" },
];
export const MallBG: React.FC<{ f: number; pan?: number; blur?: number; crowd?: boolean; ethan?: boolean; lookT?: number }> = ({ f, pan = 0, blur = 0, crowd = true, ethan = true, lookT = 0 }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="ml-sky" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#cfe2f2" /><stop offset={1} stopColor="#eef3f6" /></linearGradient>
      <linearGradient id="ml-floor" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#d8d2c8" /><stop offset={1} stopColor="#a89e90" /></linearGradient>
      <filter id="ml-blur"><feGaussianBlur stdDeviation={blur} /></filter>
    </defs>
    <g filter={blur > 0 ? "url(#ml-blur)" : undefined}>
      <rect width={1080} height={1920} fill="url(#ml-sky)" />
      {/* skylight ribs */}
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-200 + i * 140 - pan * 0.3} y1={0} x2={-100 + i * 140 - pan * 0.3} y2={300} stroke="#9fb4c6" strokeWidth={6} />)}
      <rect x={-400} y={300} width={1900} height={30} fill="#7d8a96" />
      {/* two levels of shop fronts, parallax by depth */}
      {[0, 1].map((lv) => (
        <g key={lv} transform={`translate(${-pan * (0.6 + lv * 0.1)} 0)`}>
          {Array.from({ length: 9 }).map((_, i) => {
            const sh = SHOPS[(i + lv * 3) % SHOPS.length];
            const x = -300 + i * 260, y = lv === 0 ? 360 : 820, h = lv === 0 ? 380 : 430;
            return (
              <g key={i}>
                <rect x={x} y={y} width={244} height={h} fill={sh.c} />
                <rect x={x + 12} y={y + 70} width={220} height={h - 82} fill={sh.g} opacity={0.85} />
                <rect x={x + 12} y={y + 70} width={220} height={h - 82} fill="#fff" opacity={0.15 + 0.1 * Math.sin(f * 0.03 + i)} />
                {[0, 1, 2].map((k) => <rect key={k} x={x + 30 + k * 66} y={y + h - 120 - (k % 2) * 40} width={44} height={100 + (k % 2) * 40} fill={sh.c} opacity={0.5} />)}
                <text x={x + 122} y={y + 50} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#fff">{sh.name}</text>
              </g>
            );
          })}
          <rect x={-400} y={lv === 0 ? 740 : 1250} width={2600} height={lv === 0 ? 70 : 30} fill="#c9ccd0" />
          {lv === 0 ? <rect x={-400} y={690} width={2600} height={10} fill="#e8eef2" /> : null}
          {lv === 0 ? Array.from({ length: 40 }).map((_, i) => <line key={i} x1={-400 + i * 70} y1={700} x2={-400 + i * 70} y2={740} stroke="#e8eef2" strokeWidth={4} />) : null}
        </g>
      ))}
      {/* escalator */}
      <g transform={`translate(${-pan * 0.75} 0)`}>
        <path d="M640,1260 L940,760 L1010,760 L710,1260 Z" fill="#8a9098" />
        {Array.from({ length: 16 }).map((_, i) => { const u = ((i / 16 + f * 0.006) % 1); return <line key={i} x1={640 + u * 300} y1={1260 - u * 500} x2={710 + u * 300} y2={1260 - u * 500} stroke="#5a6068" strokeWidth={4} />; })}
        <path d="M630,1200 L930,700" stroke="#2a2f36" strokeWidth={10} />
        <path d="M720,1200 L1020,700" stroke="#2a2f36" strokeWidth={10} />
      </g>
      <rect x={0} y={1250} width={1080} height={670} fill="url(#ml-floor)" />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={540 + (i - 5) * 60} y1={1250} x2={540 + (i - 5) * 400 - pan} y2={1920} stroke="#bdb4a6" strokeWidth={3} />)}
      {crowd ? <Crowd x={540 - pan * 0.9} y={1300} w={1300} n={26} rows={3} h={330} seed={33} f={f} walk modern /> : null}
      {crowd ? <Crowd x={300 - pan * 1.1} y={1560} w={900} n={6} rows={1} h={430} seed={34} f={f} walk modern /> : null}
      {ethan ? <Person {...CAST.ethan} x={560} y={1800} h={560} t={f} facing={Math.sin(lookT) * 0.7} mood="worried" /> : null}
    </g>
  </svg>
);

/* ---------- the café (normal vision) ---------- */
export const CafeBG: React.FC<{ f: number; people?: boolean; ethanFacing?: number; mayaMood?: "neutral" | "smile" | "worried" | "stern"; ethanMood?: "neutral" | "smile" | "worried" | "stern"; glow?: number; zoom?: number }> = ({ f, people = true, ethanFacing = 0.6, mayaMood = "smile", ethanMood = "neutral", glow = 0, zoom = 1 }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="cf-wall" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#5a3a2a" /><stop offset={1} stopColor="#3a241a" /></linearGradient>
      <radialGradient id="cf-lamp"><stop offset={0} stopColor="#ffd08a" stopOpacity={0.7} /><stop offset={1} stopColor="#ffd08a" stopOpacity={0} /></radialGradient>
      <radialGradient id="cf-eg"><stop offset={0} stopColor="#e8f8ff" stopOpacity={1} /><stop offset={0.4} stopColor="#7fd4ff" stopOpacity={0.6} /><stop offset={1} stopColor="#3aa0ff" stopOpacity={0} /></radialGradient>
    </defs>
    <g transform={`translate(540 1100) scale(${zoom}) translate(-540 -1100)`}>
      <rect width={1080} height={1920} fill="url(#cf-wall)" />
      {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={(i % 6) * 190 - 40 + (Math.floor(i / 6) % 2) * 95} y={200 + Math.floor(i / 6) * 120} width={180} height={110} fill="#6a4432" opacity={0.35} />)}
      {/* window with the street */}
      <rect x={60} y={360} width={420} height={560} fill="#9fb8cc" />
      <rect x={60} y={720} width={420} height={200} fill="#6a7684" />
      {[0, 1, 2].map((i) => <rect key={i} x={((i * 260 + f * 2) % 700) - 100} y={800} width={140} height={60} rx={14} fill={["#c84a3a", "#3a6aa8", "#e8c060"][i]} opacity={0.8} />)}
      <rect x={60} y={360} width={420} height={560} fill="none" stroke="#2a1a12" strokeWidth={18} />
      <line x1={270} y1={360} x2={270} y2={920} stroke="#2a1a12" strokeWidth={10} />
      {/* counter and espresso machine */}
      <rect x={560} y={820} width={520} height={300} fill="#2e1e16" />
      <rect x={560} y={800} width={520} height={30} fill="#7a5a44" />
      <rect x={760} y={660} width={200} height={140} rx={10} fill="#b8bcc2" />
      <rect x={790} y={700} width={140} height={50} fill="#5a6068" />
      {[600, 660, 1000].map((x, i) => <rect key={i} x={x} y={760} width={34} height={40} rx={4} fill="#efe6da" />)}
      {/* shelves with jars */}
      <rect x={600} y={420} width={420} height={14} fill="#7a5a44" /><rect x={600} y={560} width={420} height={14} fill="#7a5a44" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={612 + (i % 5) * 82} y={i < 5 ? 352 : 492} width={50} height={68} rx={8} fill={["#c89a5a", "#8a5a3a", "#d8c8a8"][i % 3]} />)}
      {/* pendant lamps */}
      {[300, 780].map((x, i) => (
        <g key={i}>
          <line x1={x} y1={0} x2={x} y2={250} stroke="#1a1210" strokeWidth={4} />
          <path d={`M${x - 60},300 L${x - 30},250 L${x + 30},250 L${x + 60},300 Z`} fill="#2a2a2a" />
          <circle cx={x} cy={330} r={260} fill="url(#cf-lamp)" />
        </g>
      ))}
      {people ? (
        <g>
          <Person {...CAST.ethan} x={330} y={2010} h={1000} t={f} facing={ethanFacing} mood={ethanMood} />
          <Person {...CAST.maya} x={770} y={2010} h={950} t={f} facing={-0.6} mood={mayaMood} />
          {glow > 0 ? (
            <g style={{ mixBlendMode: "screen" }}>
              <circle cx={330 + (ethanFacing * 14 - 17) * (1000 / 790)} cy={2010 - 700 * (1000 / 790)} r={34} fill="url(#cf-eg)" opacity={glow} />
              <circle cx={330 + (ethanFacing * 14 + 17) * (1000 / 790)} cy={2010 - 700 * (1000 / 790)} r={34} fill="url(#cf-eg)" opacity={glow} />
            </g>
          ) : null}
        </g>
      ) : null}
      {/* the table in front (hides their legs: they are seated) */}
      <rect x={60} y={1420} width={960} height={44} rx={10} fill="#8a5e40" />
      <rect x={100} y={1464} width={880} height={500} fill="#4a3022" />
      <ellipse cx={440} cy={1412} rx={50} ry={15} fill="#f4efe6" /><rect x={410} y={1354} width={60} height={58} rx={8} fill="#f4efe6" />
      <ellipse cx={660} cy={1412} rx={50} ry={15} fill="#f4efe6" /><rect x={630} y={1354} width={60} height={58} rx={8} fill="#f4efe6" />
      {[0, 1].map((i) => <path key={i} d={`M${440 + i * 220},${1344} q${8 * Math.sin(f * 0.07 + i)},-30 0,-60`} fill="none" stroke="#fff" strokeWidth={5} opacity={0.35} />)}
    </g>
  </svg>
);

/* ---------- X-ray shots ---------- */
const WALL_GAP = 2600;
// Contents of the space between wall i and wall i+1 (pipes, wiring conduits, people, racks).
const layerSolids = (i: number, f: number): Solid[] => {
  const z0 = -i * WALL_GAP - 300, out: Solid[] = [];
  const pipeY = 2300 + (i % 3) * 180;
  out.push({ mesh: once("pipeX", () => cyl(90, 90, 16000, 14)), m: chain(T(8000, pipeY, z0 - 400), RZ(90)), mat: 1, col: [0.55, 0.6, 0.66] });
  out.push({ mesh: once("pipeX2", () => cyl(55, 55, 16000, 12)), m: chain(T(8000, pipeY - 260, z0 - 700), RZ(90)), mat: 1, col: [0.75, 0.42, 0.22] });
  for (let k = 0; k < 3; k++) {
    const x = (hash(i, k, 3) - 0.5) * 7000;
    out.push({ mesh: once("conduit", () => box(-40, 0, -40, 40, 2600, 40)), m: T(x, 0, z0 - 200), mat: 1, col: [0.4, 1.2, 0.7], emit: 0.9, pulse: 0.6 + 0.4 * Math.sin(f * 0.3 + k + i) });
  }
  const walkers = 2 + (i % 2);
  for (let k = 0; k < walkers; k++) {
    const dir = (i + k) % 2 ? 1 : -1;
    const x = ((hash(i, k, 7) * 9000 + dir * f * 22) % 9000 + 9000) % 9000 - 4500;
    out.push({ mesh: personMesh(f * 0.16 + k * 2), m: chain(T(x, 0, z0 - 900 - k * 500), RY(90 * dir)), mat: 1, col: [0.95, 0.62, 0.42], emit: 0.3 });
  }
  if (i % 2 === 0) out.push({ mesh: once("shelf", shelfMesh), m: T(-2600 + i * 400, 0, z0 - 1600), mat: 1, col: [0.45, 0.32, 0.22] });
  else out.push({ mesh: once("tbl", tableMesh), m: T(2000 - i * 300, 0, z0 - 1400), mat: 1, col: [0.5, 0.36, 0.24] });
  return out;
};
// The mall seen through n walls: walls 0..n-1 are glass, wall n is still solid concrete.
export const mallShot = (f: number, n: number, push = 0, shake = 0, key = "s4m"): GlassShot => {
  const solids: Solid[] = [{ mesh: once("mfloor", () => box(-9000, -60, -40000, 9000, 0, 6000)), mat: 1, col: [0.2, 0.2, 0.22] }];
  const glass = [];
  for (let i = 0; i < n; i++) {
    glass.push({ mesh: once("mwall", () => wallMesh(18000, 9000, 220)), m: T(0, 0, -i * WALL_GAP), mat: 3 });
    solids.push(...layerSolids(i, f));
  }
  solids.push({ mesh: once("mwall", () => wallMesh(18000, 9000, 220)), m: T(0, 0, -n * WALL_GAP), mat: 1, col: [0.36, 0.36, 0.38] });
  const jx = shake ? (hash(f, 1) - 0.5) * shake : 0, jy = shake ? (hash(f, 2) - 0.5) * shake : 0;
  return {
    key,
    cam: { target: [jx, 1500 + jy, -3200 - push * 700], elev: 4, yaw: Math.sin(f * 0.012) * 9, dist: 7400 - push * 900, scale: 0.19 },
    solids, glass, solidity: 0, thickNorm: 260, exposure: 0.95, envK: 0.22,
    bg: (u, v, o) => { const k = 0.02 + 0.04 * (1 - v); o[0] = k * 0.7; o[1] = k * 0.9; o[2] = k * 1.3; },
  };
};

// The café's walls turning to glass: kitchen behind the back wall, a storeroom, an empty office upstairs,
// the street outside. Only rooms and objects — nobody up close.
export const cafeShot = (f: number, solidity: number, yaw = 0, key = "s5c"): GlassShot => {
  const solids: Solid[] = [
    { mesh: once("cfloor", () => box(-9000, -60, -12000, 9000, 0, 6000)), mat: 1, col: [0.28, 0.2, 0.15] },
    // kitchen
    { mesh: once("stove", () => box(-800, 0, -400, 800, 900, 400)), m: T(-1800, 0, -2600), mat: 1, col: [0.6, 0.62, 0.66] },
    { mesh: once("flame", () => box(-500, 900, -200, 500, 960, 200)), m: T(-1800, 0, -2600), mat: 1, col: [1.2, 0.5, 0.1], emit: 1.5, pulse: 0.7 + 0.3 * Math.sin(f * 0.5) },
    { mesh: once("fridge", () => box(-450, 0, -400, 450, 2000, 400)), m: T(-3600, 0, -3000), mat: 1, col: [0.8, 0.82, 0.86] },
    { mesh: once("hood", () => box(-700, 2000, -400, 700, 2300, 400)), m: T(-1800, 0, -2600), mat: 1, col: [0.5, 0.52, 0.56] },
    { mesh: once("pipeK", () => cyl(70, 70, 9000, 12)), m: chain(T(4500, 2500, -1900), RZ(90)), mat: 1, col: [0.75, 0.42, 0.22] },
    // storeroom
    ...[0, 1, 2, 3, 4, 5].map((k): Solid => ({ mesh: once("crate", () => box(-300, 0, -300, 300, 500, 300)), m: T(1700 + (k % 3) * 650, Math.floor(k / 3) * 520, -2900 - (k % 2) * 300), mat: 1, col: [0.62, 0.45, 0.28] })),
    { mesh: once("shelfC", shelfMesh), m: T(3600, 0, -3200), mat: 1, col: [0.45, 0.32, 0.22] },
    { mesh: once("booksC", booksMesh), m: T(3600, 980, -3200), mat: 1, col: [0.3, 0.45, 0.7] },
    // office upstairs (empty): desks, a lamp, a plant
    { mesh: once("tblU", tableMesh), m: T(-1500, 3200, -2600), mat: 1, col: [0.5, 0.36, 0.24] },
    { mesh: once("tblU", tableMesh), m: T(1500, 3200, -2600), mat: 1, col: [0.5, 0.36, 0.24] },
    { mesh: once("lampU", lampMesh), m: T(0, 3200, -3200), mat: 1, col: [1.4, 1.0, 0.55], emit: 1.3 },
    { mesh: once("plantU", plantMesh), m: T(3000, 3200, -2800), mat: 1, col: [0.2, 0.5, 0.25] },
    { mesh: once("slabU", () => box(-9000, 3000, -6000, 9000, 3200, -1000)), mat: 1, col: [0.25, 0.25, 0.27] },
    // the street beyond, with a distant figure crossing
    { mesh: once("bldg", () => box(-9000, 0, -9000, 9000, 7000, -8600)), mat: 1, col: [0.3, 0.33, 0.4], emit: 0.15 },
    { mesh: personMesh(f * 0.15), m: chain(T(((f * 18) % 12000) - 6000, 0, -7200), RY(90)), mat: 1, col: [0.7, 0.75, 0.9], emit: 0.3 },
  ];
  const glass = [
    { mesh: once("cwall", () => wallMesh(18000, 3000, 200)), m: T(0, 0, -1600), mat: 3 },
    { mesh: once("cwallS", () => box(-120, 0, -3200, 120, 3000, 0)), m: T(800, 0, -1600), mat: 3 },
    { mesh: once("cwallU", () => wallMesh(18000, 3000, 200)), m: T(0, 3200, -4000), mat: 3 },
    { mesh: once("cwallB", () => wallMesh(18000, 7000, 200)), m: T(0, 0, -5200), mat: 3 },
  ];
  return {
    key,
    cam: { target: [0, 2000, -2800], elev: 6, yaw, dist: 7600, scale: 0.15 },
    solids, glass, solidity, frostCol: [0.42, 0.3, 0.24], thickNorm: 260, exposure: 0.95, envK: 0.22,
    bg: (u, v, o) => { const k = 0.03 + 0.04 * (1 - v); o[0] = k * 0.9; o[1] = k * 0.85; o[2] = k * 1.1; },
  };
};

/* ---------- Style 85 wiring overlay: traces + impulses ---------- */
export const Wiring: React.FC<{ f: number; k: number; seed?: number; id: string; busy?: number }> = ({ f, k, seed = 5, id, busy = 0 }) => {
  if (k <= 0.01) return null;
  const tr = once(`wtr-${seed}`, () => routeTraces(46, seed, [0, 120, 1080, 1800]));
  const mains = once(`wmain-${seed}`, () => [route([60, 300], [1020, 1100], 0.4), route([1000, 220], [90, 1500], 0.6), route([200, 1750], [900, 380], 0.3)]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, mixBlendMode: "screen", opacity: clamp(k) }}>
      <CircuitDefs id={id} />
      <Traces traces={tr} f={f} idle={20 + Math.round(26 * busy)} speed={1 + 2 * busy} />
      {mains.map((d, i) => {
        const per = Math.max(18, 60 - busy * 40);
        const u = ((f + i * 17) % per) / per;
        return <HotRoute key={i} id={id} d={d} head={Math.min(1, u * 1.6)} tail={Math.max(0, u * 1.6 - 0.6)} f={f} w={12} />;
      })}
    </svg>
  );
};

/* ---------- glow that shows through closed lids ---------- */
export const LidGlow: React.FC<{ x: number; y: number; s: number; k: number; f: number; turn?: number }> = ({ x, y, s, k, f, turn = 0 }) =>
  k > 0.01 ? (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, mixBlendMode: "screen" }}>
      <defs><radialGradient id="lg-g"><stop offset={0} stopColor="#e8f8ff" stopOpacity={0.95} /><stop offset={0.35} stopColor="#7fd4ff" stopOpacity={0.55} /><stop offset={1} stopColor="#3aa0ff" stopOpacity={0} /></radialGradient></defs>
      {[-1, 1].map((sd) => (
        <ellipse key={sd} cx={x + (sd * 66 + turn * 26) * s} cy={y + (-30 + Math.sin(f * 0.09) * 2.2 / s) * s} rx={80 * s * (1 + 0.08 * Math.sin(f * 0.4 + sd))} ry={50 * s * (1 + 0.08 * Math.sin(f * 0.4 + sd))} fill="url(#lg-g)" opacity={clamp(k)} />
      ))}
    </svg>
  ) : null;
