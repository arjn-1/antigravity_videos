// Ep38 water kit: a shaded liquid renderer (metaball "goo" + specular lighting + rim, translucent), splash/drip helpers,
// and the four repo styles adapted to 1080×1920:
//   Style 24 Red papercut (paper.tsx RedPapercut): one red sheet as a mask, paper = white / cuts = black, candlelight behind,
//            scalloped windows, petals/diamonds/rosettes, pc-sheet fibre + edge-glow filter.
//   Style 17 Flat vector (toon.tsx FlatVector): FV palette, clean blocks without outlines, halo circle, gentle drift.
//   Style 05 Notepad doodle (boards.tsx Notepad): lined spiral notebook, blue/red ballpoint wobble lines, re-drawn on threes.
//   Style 64 Pixel art RPG (pixel.tsx PixelRPG): a small framebuffer with a fixed 24-colour palette, upscaled; dialogue box.
import React from "react";
import { clamp, hash, lerp, sm, W, H } from "./kit";

/* ======================= liquid renderer ======================= */
// Shapes drawn white inside <Liquid> melt together (blur + alpha threshold), then get a translucent water body,
// a specular highlight from a point light, a bright rim and a darker inner edge.
export const LiquidDefs: React.FC<{ id?: string; color?: string; op?: number; lx?: number; ly?: number; blur?: number; tint?: string }> = ({ id = "lq", color = "#2f9bd6", op = 0.62, lx = 300, ly = -300, blur = 11, tint = "#0b4f7e" }) => (
  <filter id={id} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x={-200} y={-200} width={W + 400} height={H + 400} colorInterpolationFilters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation={blur} result="b" />
    <feColorMatrix in="b" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 24 -11" result="shape" />
    <feFlood floodColor={color} floodOpacity={op} />
    <feComposite in2="shape" operator="in" result="body" />
    <feMorphology in="shape" operator="erode" radius={9} result="core" />
    <feGaussianBlur in="core" stdDeviation={10} result="coreb" />
    <feComposite in="shape" in2="coreb" operator="out" result="edge" />
    <feFlood floodColor={tint} floodOpacity={0.55} />
    <feComposite in2="edge" operator="in" result="edgec" />
    <feGaussianBlur in="shape" stdDeviation={7} result="sb" />
    <feSpecularLighting in="sb" surfaceScale={9} specularConstant={1.15} specularExponent={26} lightingColor="#ffffff" result="spec">
      <fePointLight x={lx} y={ly} z={520} />
    </feSpecularLighting>
    <feComposite in="spec" in2="shape" operator="in" result="spec2" />
    <feMorphology in="shape" operator="erode" radius={2.5} result="er" />
    <feComposite in="shape" in2="er" operator="out" result="rim" />
    <feFlood floodColor="#e9f9ff" floodOpacity={0.95} />
    <feComposite in2="rim" operator="in" result="rimc" />
    <feMerge><feMergeNode in="body" /><feMergeNode in="edgec" /><feMergeNode in="spec2" /><feMergeNode in="rimc" /></feMerge>
  </filter>
);
export const Liquid: React.FC<{ id?: string; children: React.ReactNode; op?: number }> = ({ id = "lq", children, op = 1 }) => (
  <g filter={`url(#${id})`} opacity={op}>{children}</g>
);
// blob chain along a polyline (a connected stream), radius per point
export const Stream: React.FC<{ pts: [number, number][]; r: number | ((i: number, n: number) => number); f?: number; wob?: number }> = ({ pts, r, f = 0, wob = 6 }) => (
  <g>
    {pts.map(([x, y], i) => {
      const rr = typeof r === "number" ? r : r(i, pts.length);
      return rr > 0.5 ? <circle key={i} cx={x + Math.sin(f * 0.21 + i * 1.7) * wob} cy={y + Math.cos(f * 0.17 + i * 1.3) * wob * 0.6} r={rr} fill="#fff" /> : null;
    })}
  </g>
);
export const pathPts = (d: (t: number) => [number, number], n: number, t0 = 0, t1 = 1): [number, number][] => Array.from({ length: n }, (_, i) => d(lerp(t0, t1, i / Math.max(1, n - 1))));
// splash droplets (ballistic) from (x,y) at frame f since t0
export const Splash: React.FC<{ x: number; y: number; t: number; n?: number; seed?: number; speed?: number; g?: number; size?: number; life?: number }> = ({ x, y, t, n = 14, seed = 1, speed = 14, g = 0.9, size = 9, life = 30 }) => {
  if (t < 0 || t > life) return null;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const a = -Math.PI / 2 + (hash(seed + i * 3.1) - 0.5) * 2.4, v = speed * (0.5 + hash(seed * 7 + i) * 0.8);
        const px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + 0.5 * g * t * t;
        const r = size * (0.5 + hash(i * 9 + seed) * 0.7) * (1 - t / life * 0.6);
        return <circle key={i} cx={px} cy={py} r={r} fill="#fff" />;
      })}
    </g>
  );
};
// Plain (unfiltered) droplet with highlight, for crisp foreground drops
export const Drop: React.FC<{ x: number; y: number; r: number; op?: number }> = ({ x, y, r, op = 1 }) => (
  <g opacity={op}>
    <ellipse cx={x} cy={y} rx={r * 0.8} ry={r} fill="#7fd0f5" opacity={0.45} stroke="#e6f8ff" strokeWidth={Math.max(1.2, r * 0.08)} />
    <ellipse cx={x - r * 0.25} cy={y - r * 0.35} rx={r * 0.18} ry={r * 0.26} fill="#fff" />
  </g>
);
// concentric ripples on a surface
export const Ripples: React.FC<{ x: number; y: number; t: number; n?: number; sx?: number; sy?: number; c?: string; life?: number }> = ({ x, y, t, n = 3, sx = 1, sy = 0.32, c = "#d8f4ff", life = 60 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const tt = t - i * 10; if (tt < 0 || tt > life) return null; const r = tt * 6; return <ellipse key={i} cx={x} cy={y} rx={r * sx} ry={r * sy} fill="none" stroke={c} strokeWidth={3} opacity={(1 - tt / life) * 0.8} />; })}</g>
);

/* ======================= Style 24 Red papercut ======================= */
export const petal = (x: number, y: number, deg: number, len: number, wid: number) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  const tip = [x + c * len, y + s * len], m1 = [x + c * len * 0.5 - s * wid, y + s * len * 0.5 + c * wid], m2 = [x + c * len * 0.5 + s * wid, y + s * len * 0.5 - c * wid];
  return `M${x.toFixed(1)},${y.toFixed(1)} Q${m1[0].toFixed(1)},${m1[1].toFixed(1)} ${tip[0].toFixed(1)},${tip[1].toFixed(1)} Q${m2[0].toFixed(1)},${m2[1].toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)} Z `;
};
export const diamond = (x: number, y: number, w: number, h: number) => `M${x},${y - h} L${x + w},${y} L${x},${y + h} L${x - w},${y} Z `;
export const circleD = (x: number, y: number, r: number) => `M${x - r},${y} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0 `;
export const rosette = (cx: number, cy: number, r0: number, len: number, wid: number, n: number) => { let d = ""; for (let i = 0; i < n; i++) { const deg = (i / n) * 360, a = (deg * Math.PI) / 180; d += petal(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, deg, len, wid); } return d; };
export const scalloped = (x0: number, y0: number, x1: number, y1: number, step: number) => {
  const nx = Math.round((x1 - x0) / step), ny = Math.round((y1 - y0) / step), sx = (x1 - x0) / nx, sy = (y1 - y0) / ny, r = step / 2;
  let d = `M${x0},${y0} `;
  for (let i = 1; i <= nx; i++) d += `A${r},${r} 0 0 1 ${x0 + sx * i},${y0} `;
  for (let i = 1; i <= ny; i++) d += `A${r},${r} 0 0 1 ${x1},${y0 + sy * i} `;
  for (let i = 1; i <= nx; i++) d += `A${r},${r} 0 0 1 ${x1 - sx * i},${y1} `;
  for (let i = 1; i <= ny; i++) d += `A${r},${r} 0 0 1 ${x0},${y1 - sy * i} `;
  return d + "Z";
};
// wave band cut: a band of water between two sine edges, phase t
export const waveBand = (y: number, amp: number, len: number, th: number, ph: number, x0 = -60, x1 = W + 60) => {
  let top = `M${x0},${y} `, bot = "";
  for (let x = x0; x <= x1; x += 20) top += `L${x},${(y + Math.sin(x / len * Math.PI * 2 + ph) * amp).toFixed(1)} `;
  for (let x = x1; x >= x0; x -= 20) bot += `L${x},${(y + th + Math.sin(x / len * Math.PI * 2 + ph + 0.8) * amp * 0.7).toFixed(1)} `;
  return top + bot + "Z ";
};
export const RedPaperDefs: React.FC<{ id?: string }> = ({ id = "pc" }) => (
  <>
    <radialGradient id={`${id}-light`} gradientUnits="userSpaceOnUse" cx={560} cy={820} r={1200}>
      <stop offset="0%" stopColor="#fff6d4" /><stop offset="48%" stopColor="#ffd98a" /><stop offset="100%" stopColor="#ef9630" />
    </radialGradient>
    <radialGradient id={`${id}-red`} gradientUnits="userSpaceOnUse" cx={540} cy={900} r={1300}>
      <stop offset="0%" stopColor="#e11c26" /><stop offset="70%" stopColor="#c10f1a" /><stop offset="100%" stopColor="#8d0a13" />
    </radialGradient>
    <filter id={`${id}-sheet`} filterUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
      <feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>
      <feGaussianBlur in="inv" stdDeviation={7} result="b" />
      <feFlood floodColor="#ffa24a" floodOpacity={0.95} />
      <feComposite in2="b" operator="in" result="g" />
      <feComposite in="g" in2="SourceAlpha" operator="in" result="edge" />
      <feTurbulence type="fractalNoise" baseFrequency="0.018 0.32" numOctaves={3} seed={9} />
      <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0  0 0 0 0 0.02  0 0 0 1.6 -0.68" />
      <feComposite in2="SourceAlpha" operator="in" result="fibre" />
      <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="fibre" /><feMergeNode in="edge" /></feMerge>
    </filter>
  </>
);
// The red sheet: `cuts` (white = paper, black = cut away) inside a mask; candlelight shows through the holes.
export const RedPaper: React.FC<{ id?: string; children: React.ReactNode; f: number }> = ({ id = "pc", children, f }) => {
  const flame = 0.9 + 0.1 * Math.sin(f * 0.33) * Math.sin(f * 0.13);
  return (
    <g>
      <rect width={W} height={H} fill={`url(#${id}-light)`} />
      <rect width={W} height={H} fill="#ef9630" opacity={(1 - flame) * 1.5} />
      <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>{children}</mask>
      <g filter={`url(#${id}-sheet)`}><rect width={W} height={H} fill={`url(#${id}-red)`} mask={`url(#${id}-mask)`} /></g>
    </g>
  );
};
// decorative papercut border for the portrait frame
export const PC_BORDER = (() => {
  let d = "";
  for (let y = 30; y < H; y += 42) { d += diamond(38, y, 11, 16); d += diamond(W - 38, y, 11, 16); }
  for (let x = 96; x < W - 80; x += 88) { d += petal(x, 104, -90, 0, 0) + rosette(x, 70, 0, 26, 9, 6) + circleD(x + 44, 40, 9); d += rosette(x, H - 70, 0, 26, 9, 6) + circleD(x + 44, H - 40, 9); }
  return d;
})();

/* ======================= Style 17 Flat vector ======================= */
export const FV = { bg: "#3f37c9", halo: "#4f46e0", table: "#2a2391", edge: "#ff7b5f", kettle: "#ffd166", dark: "#1b1668", cup: "#f26b3a", leaf: "#2ed3a7", leafD: "#16a884", steam: "#cfcbff", water: "#4cc9f0", waterD: "#1f9ed1", waterL: "#a8e8ff", skin: "#d9925e", jacket: "#1d8f8f" };
// a flat-vector person silhouette; `liquid` 0..1 morphs it into a droplet-shaped water body
export const FVPerson: React.FC<{ x: number; y: number; s?: number; liquid?: number; f: number; tint?: "human" | "water" }> = ({ x, y, s = 1, liquid = 0, f, tint = "human" }) => {
  const L = clamp(liquid);
  const wob = Math.sin(f * 0.15) * 6 * L;
  const isW = tint === "water" || L > 0.5;
  const body = isW ? FV.water : FV.jacket, head = isW ? FV.waterL : FV.skin, legs = isW ? FV.waterD : FV.dark;
  // morph: human (head + torso + legs) → teardrop
  const headY = lerp(-330, -200, L), headR = lerp(58, 40, L);
  const torso = `M${lerp(-80, -110, L) + wob},${lerp(-250, -150, L)} Q0,${lerp(-290, -330, L)} ${lerp(80, 110, L) - wob},${lerp(-250, -150, L)} L${lerp(70, 150, L)},${lerp(-80, -20, L)} Q0,${lerp(-60, 30, L)} ${lerp(-70, -150, L)},${lerp(-80, -20, L)} Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={lerp(110, 190, L)} ry={18} fill={FV.dark} opacity={0.5} />
      <g opacity={1 - L}>
        <rect x={-62} y={-100} width={46} height={100} rx={20} fill={legs} />
        <rect x={16} y={-100} width={46} height={100} rx={20} fill={legs} />
      </g>
      <path d={torso} fill={body} />
      {L > 0.3 ? <ellipse cx={-30} cy={-120} rx={22} ry={40} fill="#ffffff" opacity={0.35 * L} /> : null}
      <circle cx={0} cy={headY} r={headR} fill={head} />
      {L < 0.5 ? <path d={`M-58,${headY - 14} Q0,${headY - 90} 58,${headY - 14} Q30,${headY - 50} -58,${headY - 14} Z`} fill="#141416" opacity={1 - L * 2} /> : null}
      {/* the mind stays: a small glowing core */}
      <circle cx={0} cy={headY} r={14} fill={FV.kettle} opacity={L} />
    </g>
  );
};

/* ======================= Style 05 Notepad doodle ======================= */
type Pt = { x: number; y: number };
export const wobble = (pts: Pt[], seed: number, amp: number, wave = 11) => pts.map((p, i) => ({ x: p.x + Math.sin(i * 0.9 + seed * 1.7) * amp * (0.5 + hash(seed + i) * 0.5), y: p.y + Math.cos(i * 1.1 + seed * 2.3) * amp * (0.5 + hash(seed * 3 + i) * 0.5) * (wave / 11) }));
export const lineD = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ") + " ";
export const PG = (pts: Pt[], seed: number, passes = 2, amp = 2.5) => { let d = ""; for (let i = 0; i < passes; i++) d += lineD(wobble(pts, seed + i * 7, amp)); return d; };
export const ellipsePts = (cx: number, cy: number, rx: number, ry: number, n = 28): Pt[] => Array.from({ length: n + 1 }, (_, i) => ({ x: cx + Math.cos((i / n) * Math.PI * 2) * rx, y: cy + Math.sin((i / n) * Math.PI * 2) * ry }));
export const polyPts = (pts: [number, number][], step = 14): Pt[] => {
  const out: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / step)); for (let k = 0; k < n; k++) out.push({ x: lerp(x0, x1, k / n), y: lerp(y0, y1, k / n) }); }
  out.push({ x: pts[pts.length - 1][0], y: pts[pts.length - 1][1] });
  return out;
};
export const arrowPts = (x0: number, y0: number, x1: number, y1: number): Pt[][] => {
  const a = Math.atan2(y1 - y0, x1 - x0), h = 26;
  return [polyPts([[x0, y0], [x1, y1]]), polyPts([[x1 - Math.cos(a - 0.5) * h, y1 - Math.sin(a - 0.5) * h], [x1, y1], [x1 - Math.cos(a + 0.5) * h, y1 - Math.sin(a + 0.5) * h]], 8)];
};
export const NP = { paper: "#fbf9f0", rule: "#9fc0e6", margin: "#e77b82", blue: "#2243b8", red: "#cf2438" };
export const NotepadPage: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect width={W} height={H} fill={NP.paper} />
    {Array.from({ length: 30 }, (_, i) => <line key={i} x1={0} x2={W} y1={200 + i * 60} y2={200 + i * 60} stroke={NP.rule} strokeWidth={2.6} />)}
    <line x1={126} x2={126} y1={0} y2={H} stroke={NP.margin} strokeWidth={3} />
    <line x1={136} x2={136} y1={0} y2={H} stroke={NP.margin} strokeWidth={1.6} opacity={0.7} />
    <defs><linearGradient id="np-ring" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6b6f78" /><stop offset="0.5" stopColor="#eef0f4" /><stop offset="1" stopColor="#6b6f78" /></linearGradient></defs>
    <rect width={W} height={94} fill="#d7d3c5" />
    <rect y={88} width={W} height={8} fill="#000" opacity={0.18} />
    {Array.from({ length: 11 }, (_, i) => <g key={i} transform={`translate(${70 + i * 94} 0)`}><ellipse cx={0} cy={118} rx={16} ry={13} fill="#3a3a3f" /><rect x={-8} y={18} width={16} height={100} rx={8} fill="url(#np-ring)" /></g>)}
    {children}
  </g>
);
// ballpoint text, wobbled on threes
export const PenText: React.FC<{ x: number; y: number; t: string; f: number; c?: string; size?: number; anchor?: "middle" | "start" }> = ({ x, y, t, f, c = NP.blue, size = 52, anchor = "middle" }) => {
  const sf = Math.floor(f / 3);
  return <text x={x + (hash(sf) - 0.5) * 2} y={y + (hash(sf + 9) - 0.5) * 2} textAnchor={anchor} fontFamily="Caveat, Lilita One" fontWeight={700} fontSize={size} fill={c} transform={`rotate(${(hash(sf + 3) - 0.5) * 1.2} ${x} ${y})`}>{t}</text>;
};

/* ======================= Style 64 Pixel art RPG ======================= */
export const PX_HEX = ["#15101f", "#2c2140", "#4b3763", "#6e5a8a", "#9a86ad", "#3e2421", "#6b3b2a", "#a05f35", "#d2924f", "#f5c96a", "#fff1c9", "#7d2f1e", "#b3532c", "#df8545", "#5a2d10", "#a8601f", "#e0a042", "#1f4a72", "#3f85ad", "#8fd6df", "#eafcff", "#d1382f", "#ffe27a", "#101b45"];
export const PX_FONT: Record<string, string> = {
  A: "010101111101101", B: "110101110101110", C: "011100100100011", D: "110101101101110", E: "111100110100111", F: "111100110100100", G: "011100101101011", H: "101101111101101", I: "111010010010111", J: "001001001101010",
  K: "101101110101101", L: "100100100100111", M: "101111111101101", N: "110101101101101", O: "010101101101010", P: "110101110100100", Q: "010101101110011", R: "110101110101101", S: "011100010001110", T: "111010010010010",
  U: "101101101101111", V: "101101101101010", W: "101101111111101", X: "101101010101101", Y: "101101010010010", Z: "111001010100111", "!": "010010010000010", ".": "000000000000010", " ": "000000000000000", "'": "010010000000000",
};
// Draw a framebuffer (GW×GH palette indices) to a data URL in the browser (headless Chrome renders it), upscaled with pixelated rendering.
export const fbToURL = (fb: Uint8Array, gw: number, gh: number) => {
  if (typeof document === "undefined") return "";
  const c = document.createElement("canvas"); c.width = gw; c.height = gh;
  const ctx = c.getContext("2d")!; const img = ctx.createImageData(gw, gh);
  for (let i = 0; i < gw * gh; i++) { const h = PX_HEX[fb[i]]; img.data[i * 4] = parseInt(h.slice(1, 3), 16); img.data[i * 4 + 1] = parseInt(h.slice(3, 5), 16); img.data[i * 4 + 2] = parseInt(h.slice(5, 7), 16); img.data[i * 4 + 3] = 255; }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL("image/png");
};
export { clamp, hash, lerp, sm };
