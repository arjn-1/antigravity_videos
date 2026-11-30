// Paper pop-up kit, adapted from animation-styles Style 25 (Paper pop-up):
// a real fold in CSS 3D — cards stand at depth z on the page and lean down flat as the book closes.
import React, { createContext, useContext, useId } from "react";

export const W = 1080;
export const H = 1920;
export const LH = 1100; // height of a standing card; its base (the fold) is at y = LH

export const PU = {
  ink: "#27313d", card: "#fbf6ea", cardD: "#e9dfc9", fold: "#b9ad97",
  page: "#16404f", pageL: "#245e70", cover: "#7a2a22",
  sun: "#f6c453", orange: "#ee8a3c", red: "#d4483a", redD: "#a8302a",
  ocean: "#1f8fc0", oceanL: "#46b8de", oceanD: "#0f5f8a", deep: "#0c3b5a", turq: "#2ec4b6",
  leaf: "#3f9b78", leafD: "#2a7459", leafL: "#69bf7f",
  sand: "#d7ae6e", sandD: "#b88a4e", mud: "#8a6440", mudD: "#6b4a2e",
  rock: "#7b746c", rockD: "#57514b", navy: "#0b1626", space: "#070d1a",
  coralO: "#f2784b", coralP: "#e85d8f", coralV: "#8e6bd1", coralY: "#f4c14f",
  whale: "#3d5a73", whaleL: "#7f9db3", shark: "#6f8796", sharkL: "#c9d5dc",
  dryGrass: "#c9a04c", cyan: "#3fe0ff", yellow: "#ffd43b",
};

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const noise = (t: number, seed = 0) => {
  const i = Math.floor(t);
  const u = t - i;
  const k = u * u * (3 - 2 * u);
  return hash(i + seed * 57) * (1 - k) + hash(i + 1 + seed * 57) * k;
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const mixColor = (a: string, b: string, t: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  const k = Math.max(0, Math.min(1, t));
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join("");
};

// ---------- the book ----------
const BookCtx = createContext({ open: 1, bright: 1 });

export const Book: React.FC<{
  open: number; // 0 = closed flat, 1 = fully popped up
  cam?: number; yaw?: number; zoom?: number; x?: number; y?: number; top?: number;
  back?: React.ReactNode; // drawn inside the back page (x 58..1022, y 112..1100)
  backFill?: string;
  floor?: React.ReactNode; // drawn on the floor page (0..1008 x 0..526)
  floorFill?: string;
  hideBook?: boolean; // only the cards, no pages (for floating objects in space)
  children?: React.ReactNode;
}> = ({ open, cam = -19, yaw = 0, zoom = 1, x = 0, y = 0, top = 300, back, backFill = PU.page, floor, floorFill = PU.pageL, hideBook, children }) => {
  const bright = 0.72 + 0.28 * Math.min(1, Math.max(0, open));
  const lean = -88 * (1 - open) + 4 * open;
  // Two stages share one camera: the pages (floor, cover, back page) and, drawn over them, the
  // standing cards. Keeping the horizontal page planes out of the cards' 3D context avoids Chrome
  // depth-sorting errors when the camera zooms in (cards always stand on top of the page anyway).
  const stage = (content: React.ReactNode) => (
    <div style={{ position: "absolute", left: 0, top, width: W, height: 1350, perspective: 2300, perspectiveOrigin: "50% 36%", transformOrigin: "50% 70%", transform: `translate(${x}px, ${y}px)` }}>
        <div style={{
          position: "absolute", left: 0, top: 0, width: W, height: LH, transformStyle: "preserve-3d",
          transformOrigin: `50% ${LH}px`,
          transform: `translateY(-150px) rotateX(${cam}deg) rotateY(${yaw}deg) scale(${0.8 * zoom})`,
        }}>
          {content}
        </div>
      </div>
  );
  return (
    <BookCtx.Provider value={{ open, bright }}>
      {hideBook ? null : stage(<>
              <div style={{ position: "absolute", left: 14, top: LH, width: W - 28, height: 560, transformOrigin: "50% 0", transform: "translateZ(-8px) rotateX(90deg)", background: PU.cover, borderRadius: "0 0 16px 16px" }} />
              <div style={{ position: "absolute", left: 36, top: LH, width: W - 72, height: 526, transformOrigin: "50% 0", transform: "rotateX(90deg)", background: PU.card }}>
                <svg viewBox={`0 0 ${W - 72} 526`} width={W - 72} height={526} style={{ position: "absolute", inset: 0 }}>
                  <defs>
                    <linearGradient id="bk-gut" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#000" stopOpacity={0.4} /><stop offset="14%" stopColor="#000" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <rect x={22} y={12} width={W - 116} height={492} fill={floorFill} rx={8} />
                  {floor ?? Array.from({ length: 60 }, (_, i) => (
                    <circle key={i} cx={46 + (i % 12) * 80} cy={40 + Math.floor(i / 12) * 94 + (i % 2) * 34} r={7} fill={PU.page} opacity={0.6} />
                  ))}
                  {[100, 230, 360].map((z) => (
                    <path key={z} d={`M70,${z} h${W - 212}`} stroke={PU.fold} strokeWidth={3} strokeDasharray="12 9" opacity={0.35} />
                  ))}
                  <rect width={W - 72} height={526} fill="url(#bk-gut)" />
                </svg>
              </div>
              <div style={{
                position: "absolute", left: 0, top: 0, width: W, height: LH, transformOrigin: "50% 100%",
                transform: `rotateX(${lean}deg)`,
              }}>
                <svg viewBox={`0 0 ${W} ${LH}`} width={W} height={LH} style={{ position: "absolute", inset: 0 }}>
                  <rect x={14} y={70} width={W - 28} height={LH - 70} fill={PU.cover} rx={14} />
                  <rect x={36} y={92} width={W - 72} height={LH - 92} fill={PU.card} />
                  <rect x={58} y={112} width={W - 116} height={LH - 130} fill={backFill} />
                  <svg x={58} y={112} width={W - 116} height={LH - 112} viewBox={`58 112 ${W - 116} ${LH - 112}`} overflow="hidden">
                    {back}
                  </svg>
                  <rect x={36} y={LH - 40} width={W - 72} height={40} fill="#000" opacity={0.28} />
                  <rect x={14} y={70} width={W - 28} height={LH - 70} fill="#000" opacity={1 - bright} />
                </svg>
              </div>
      </>)}
      {stage(children)}
    </BookCtx.Provider>
  );
};

// A standing card at depth z. rise: 0 = folded flat on the page, 1 = standing.
// tf: extra CSS transform after the fold (for peeling, sliding, flying away).
export const Card: React.FC<{
  z: number; rise?: number; shadow?: boolean; tf?: string; origin?: string; opacity?: number;
  filter?: string; children?: React.ReactNode;
}> = ({ z, rise = 1, shadow = true, tf = "", origin = "50% 100%", opacity = 1, filter = "", children }) => {
  const { open, bright } = useContext(BookCtx);
  const id = "cf" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const r = Math.max(-0.2, Math.min(1.2, rise)) * Math.min(1, Math.max(0, open));
  const lean = -90 * (1 - r) + 4 * Math.min(1, r);
  opacity *= Math.min(1, Math.max(0, (r - 0.3) * 6)); // a card lying folded disappears into the page
  if (opacity <= 0.001) return null;
  // Shadow and page brightness are done inside the SVG (an SVG filter), not with CSS filters:
  // CSS filters on 3D-transformed layers get culled by Chrome when the camera zooms in.
  return (
    <div style={{
      position: "absolute", left: 0, top: 0, width: W, height: LH,
      transformOrigin: origin,
      transform: `translateZ(${z}px) rotateX(${lean}deg) ${tf}`,
      opacity,
      ...(filter ? { filter } : {}),
    }}>
      <svg viewBox={`0 0 ${W} ${LH}`} width={W} height={LH} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <defs>
          <filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
            <feComponentTransfer in="SourceGraphic" result="lit">
              <feFuncR type="linear" slope={bright} /><feFuncG type="linear" slope={bright} /><feFuncB type="linear" slope={bright} />
            </feComponentTransfer>
            {shadow ? (
              <>
                <feGaussianBlur in="SourceAlpha" stdDeviation={6} result="b" />
                <feOffset in="b" dx={-7} dy={9} result="o" />
                <feFlood floodColor="#0a141e" floodOpacity={0.42} />
                <feComposite in2="o" operator="in" result="sh" />
                <feMerge><feMergeNode in="sh" /><feMergeNode in="lit" /></feMerge>
              </>
            ) : null}
          </filter>
        </defs>
        <g filter={`url(#${id})`}>{children}</g>
      </svg>
    </div>
  );
};

export const edge = { stroke: PU.card, strokeWidth: 12, strokeLinejoin: "round", strokeLinecap: "round" } as const;

// Die-cut paper lettering: a cream card outline, the coloured letters, and a soft card shadow.
export const PaperText: React.FC<{
  x: number; y: number; size: number; fill: string; children: React.ReactNode;
  anchor?: "start" | "middle" | "end"; edgeW?: number; edgeColor?: string; spacing?: number; shadow?: boolean; font?: string; weight?: number;
}> = ({ x, y, size, fill, children, anchor = "middle", edgeW, edgeColor = PU.card, spacing = 1, shadow = true, font = "Lilita One", weight = 400 }) => {
  const ew = edgeW ?? size * 0.22;
  const common = { x, y, fontSize: size, fontFamily: font, fontWeight: weight, textAnchor: anchor, letterSpacing: spacing, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  return (
    <g>
      {shadow ? <text {...common} transform={`translate(${size * 0.05} ${size * 0.09})`} fill="#06101a" stroke="#06101a" strokeWidth={ew} opacity={0.45}>{children}</text> : null}
      <text {...common} fill={edgeColor} stroke={edgeColor} strokeWidth={ew}>{children}</text>
      <text {...common} fill={fill} stroke={PU.ink} strokeWidth={size * 0.025} paintOrder="stroke">{children}</text>
      <text {...common} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={size * 0.02} transform={`translate(${-size * 0.015} ${-size * 0.02})`}>{children}</text>
    </g>
  );
};

// A line of paper lettering that unfolds up from a flat page (2D overlay, own perspective).
export const PopLine: React.FC<{
  f: number; inAt: number; outAt?: number; y: number; size: number; fill: string; text: string;
  fps?: number; tilt?: number; outDur?: number; edgeColor?: string; skew?: number; x?: number; strikeAt?: number; strikeW?: number;
}> = ({ f, inAt, outAt = 1e9, y, size, fill, text, tilt = 0, outDur = 8, edgeColor, skew = 0, x = W / 2, strikeAt, strikeW = 0 }) => {
  if (f < inAt || f > outAt + outDur) return null;
  const k = springish(f - inAt);
  const out = Math.min(1, Math.max(0, (f - outAt) / outDur));
  const ang = -100 * (1 - k) + 100 * out * out;
  const sc = 0.6 + 0.4 * k;
  const h = size * 1.7;
  return (
    <div style={{ position: "absolute", left: 0, top: y - h * 0.8, width: W, height: h, perspective: 1100, perspectiveOrigin: "50% 120%" }}>
      <div style={{
        position: "absolute", inset: 0, transformOrigin: "50% 85%",
        transform: `rotateX(${ang}deg) scale(${sc}) rotate(${tilt}deg) skewX(${skew}deg)`,
        filter: `brightness(${0.75 + 0.25 * Math.min(1, k)})`,
      }}>
        <svg viewBox={`0 0 ${W} ${h}`} width={W} height={h} style={{ overflow: "visible" }}>
          <PaperText x={x} y={h * 0.78} size={size} fill={fill} edgeColor={edgeColor}>{text}</PaperText>
          {strikeAt !== undefined && f >= strikeAt ? (() => {
            const s = Math.min(1, springish(f - strikeAt, 300, 18));
            const x0 = x - strikeW / 2;
            return (
              <g transform={`rotate(-4 ${x} ${h * 0.55})`}>
                <rect x={x0 - 6} y={h * 0.5 - 6} width={strikeW * s + 12} height={size * 0.22 + 12} rx={8} fill={PU.card} />
                <rect x={x0} y={h * 0.5} width={strikeW * s} height={size * 0.22} rx={5} fill={PU.red} />
              </g>
            );
          })() : null}
        </svg>
      </div>
    </div>
  );
};

// A damped spring 0 → 1 with a little overshoot, in frames (deterministic).
export const springish = (t: number, stiff = 170, damp = 13) => {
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

// ---------- path helpers ----------
export const blob = (cx: number, cy: number, r: number, seed: number, n = 9, amp = 0.32, sx = 1, sy = 1) => {
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const rr = r * (1 - amp / 2 + amp * hash(seed * 31 + i));
    return [cx + Math.cos(a) * rr * sx, cy + Math.sin(a) * rr * sy];
  });
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)} `;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)} `;
  }
  return d + "Z";
};

export const wavePath = (x0: number, x1: number, y: number, amp: number, wl: number, phase: number, bottom: number) => {
  let d = `M${x0},${bottom} L${x0},${y} `;
  for (let x = x0; x <= x1 + 1; x += 12) {
    d += `L${x},${(y + Math.sin((x / wl) * Math.PI * 2 + phase) * amp).toFixed(1)} `;
  }
  return d + `L${x1},${bottom} Z`;
};

export const crackPath = (x: number, y: number, len: number, ang: number, seed: number, segs = 6) => {
  let d = `M${x},${y} `;
  let cx = x, cy = y, a = ang;
  for (let i = 0; i < segs; i++) {
    a += (hash(seed * 13 + i) - 0.5) * 1.1;
    cx += Math.cos(a) * (len / segs);
    cy += Math.sin(a) * (len / segs) * 0.45;
    d += `L${cx.toFixed(1)},${cy.toFixed(1)} `;
  }
  return d;
};
