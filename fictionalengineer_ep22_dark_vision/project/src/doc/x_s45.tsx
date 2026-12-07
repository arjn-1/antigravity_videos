// Ep.22 S4/S5 props: scientific eye cross-section (real optics + the FICTIONAL infrared emitter/sensors),
// a head profile with the optic pathway and a brain, a point-cloud → wireframe "depth picture" of a room,
// object silhouettes for the pulses to hit, a concrete wall cutaway, and limitation scenes (fog street,
// dusty site, rain street, crowded hall, long dark road). No animated filters.
import React from "react";
import { clamp, ease, lerp, rng } from "../kit/common";
import { SANS, SERIF } from "./palette";

export const S45Defs: React.FC = () => (
  <>
    <radialGradient id="x45-vit" cx="0.45" cy="0.5" r="0.55"><stop offset="0" stopColor="#2c2236" /><stop offset="1" stopColor="#120c18" /></radialGradient>
    <radialGradient id="x45-sclera" cx="0.4" cy="0.4" r="0.7"><stop offset="0.7" stopColor="#e6d4c6" /><stop offset="1" stopColor="#b89a88" /></radialGradient>
    <radialGradient id="x45-focus" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff2b0" stopOpacity={0.95} /><stop offset="1" stopColor="#ffcf5a" stopOpacity={0} /></radialGradient>
    <radialGradient id="x45-red" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ff6a50" stopOpacity={0.9} /><stop offset="1" stopColor="#ff3a2a" stopOpacity={0} /></radialGradient>
    <radialGradient id="x45-cyan" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#bff4ff" stopOpacity={0.9} /><stop offset="1" stopColor="#5fd4ff" stopOpacity={0} /></radialGradient>
    <radialGradient id="x45-lab" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#14213a" /><stop offset="1" stopColor="#04070e" /></radialGradient>
    <linearGradient id="x45-road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0f16" /><stop offset="1" stopColor="#2a2e38" /></linearGradient>
    <linearGradient id="x45-range" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#dff6ff" /><stop offset="0.5" stopColor="#6aa8c8" /><stop offset="1" stopColor="#1a2030" /></linearGradient>
    <linearGradient id="x45-far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#05070c" stopOpacity={0.97} /><stop offset="0.45" stopColor="#05070c" stopOpacity={0.6} /><stop offset="1" stopColor="#05070c" stopOpacity={0} /></linearGradient>
    <pattern id="x45-grid" width={60} height={60} patternUnits="userSpaceOnUse"><path d="M60,0 L0,0 0,60" fill="none" stroke="#3a5a8a" strokeWidth={1} opacity={0.35} /></pattern>
  </>
);

/** Lab backdrop: deep blue gradient with a faint grid. */
export const LabBG: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill="url(#x45-lab)" />
    <rect x={-400} y={-400} width={1880} height={2720} fill="url(#x45-grid)" transform={`translate(0 ${(f * 0.4) % 60})`} />
  </g>
);

/** Big serif headline in the top third. */
export const Head: React.FC<{ lines: string[]; k: number; y?: number; size?: number; c?: string; kicker?: string; kc?: string }> = ({ lines, k, y = 250, size = 78, c = "#f4f8ff", kicker, kc = "#9fe8ff" }) => {
  if (k <= 0) return null;
  const kk = ease(clamp(k));
  return (
    <g opacity={kk} transform={`translate(0 ${(1 - kk) * -20})`}>
      {kicker ? <text x={540} y={y - size * 0.95} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} letterSpacing={7} fill={kc}>{kicker}</text> : null}
      {lines.map((l, i) => <text key={i} x={540} y={y + i * size * 1.06} textAnchor="middle" fontFamily={SERIF} fontSize={size} fill={c} stroke="#000" strokeOpacity={0.55} strokeWidth={8} paintOrder="stroke">{l}</text>)}
    </g>
  );
};

/** Small caps label with a thin rule. */
export const Tag: React.FC<{ x: number; y: number; text: string; k?: number; c?: string; size?: number; a?: "start" | "middle" | "end" }> = ({ x, y, text, k = 1, c = "#cfefff", size = 26, a = "middle" }) =>
  k > 0 ? (
    <g opacity={clamp(k)}>
      <text x={x} y={y} textAnchor={a} fontFamily={SANS} fontWeight={800} fontSize={size} letterSpacing={3} fill={c} stroke="#000" strokeOpacity={0.6} strokeWidth={5} paintOrder="stroke">{text}</text>
    </g>
  ) : null;

/**
 * Eye cross-section, cornea facing LEFT. light: visible rays 0..1; fict: fictional emitter ring + sensor band 0..1;
 * glowSensors: returning-signal activity on the sensors 0..1; nerve: optic-nerve pathway glow 0..1.
 */
export const EyeSection: React.FC<{ cx: number; cy: number; R: number; f: number; light?: number; fict?: number; glowSensors?: number; nerve?: number; labels?: number }> = ({ cx, cy, R, f, light = 0, fict = 0, glowSensors = 0, nerve = 0, labels = 0 }) => {
  const fx = cx + R * 0.86, fy = cy; // focal point on retina
  const rays = [-0.36, -0.2, -0.06, 0.08, 0.22, 0.36];
  const retinaA = (deg: number) => [cx + Math.cos((deg * Math.PI) / 180) * R * 0.88, cy + Math.sin((deg * Math.PI) / 180) * R * 0.88];
  const arc = (r0: number, a0: number, a1: number) => {
    const p0 = [cx + Math.cos((a0 * Math.PI) / 180) * r0, cy + Math.sin((a0 * Math.PI) / 180) * r0];
    const p1 = [cx + Math.cos((a1 * Math.PI) / 180) * r0, cy + Math.sin((a1 * Math.PI) / 180) * r0];
    return `M${p0[0]},${p0[1]} A${r0},${r0} 0 0 1 ${p1[0]},${p1[1]}`;
  };
  const lit = clamp(light);
  return (
    <g>
      {/* optic nerve */}
      <path d={`M${cx + R * 0.8},${cy + R * 0.12} C${cx + R * 1.2},${cy + R * 0.2} ${cx + R * 1.45},${cy + R * 0.35} ${cx + R * 1.9},${cy + R * 0.55}`} stroke="#e8c8b0" strokeWidth={R * 0.2} fill="none" strokeLinecap="round" />
      <path d={`M${cx + R * 0.8},${cy + R * 0.12} C${cx + R * 1.2},${cy + R * 0.2} ${cx + R * 1.45},${cy + R * 0.35} ${cx + R * 1.9},${cy + R * 0.55}`} stroke="#c8a890" strokeWidth={R * 0.12} fill="none" strokeLinecap="round" opacity={0.6} />
      {nerve > 0 ? <path d={`M${cx + R * 0.8},${cy + R * 0.12} C${cx + R * 1.2},${cy + R * 0.2} ${cx + R * 1.45},${cy + R * 0.35} ${cx + R * 1.9},${cy + R * 0.55}`} stroke="#9fe8ff" strokeWidth={R * 0.05} fill="none" strokeDasharray={`${R * 0.08} ${R * 0.1}`} strokeDashoffset={-f * 3} opacity={clamp(nerve)} /> : null}
      {/* globe */}
      <circle cx={cx} cy={cy} r={R} fill="url(#x45-sclera)" />
      <circle cx={cx} cy={cy} r={R * 0.92} fill="url(#x45-vit)" />
      {/* choroid + retina */}
      <path d={arc(R * 0.9, -75, 75)} stroke="#5a2a30" strokeWidth={R * 0.04} fill="none" />
      <path d={arc(R * 0.87, -72, 72)} stroke={lit > 0.05 ? "#e86a5a" : "#5a2a34"} strokeWidth={R * 0.035} fill="none" />
      {/* blood vessels on the retina */}
      {[-40, -15, 20, 45].map((a, i) => { const [x, y] = retinaA(a); return <path key={i} d={`M${x},${y} q${-R * 0.12},${R * 0.05} ${-R * 0.2},${(i % 2 ? 1 : -1) * R * 0.1}`} stroke="#9a3a3a" strokeWidth={3} fill="none" opacity={0.6} />; })}
      {/* cornea */}
      <path d={`M${cx - R * 0.72},${cy - R * 0.68} Q${cx - R * 1.32},${cy} ${cx - R * 0.72},${cy + R * 0.68}`} fill="#bfe6ff" fillOpacity={0.18} stroke="#d8f2ff" strokeWidth={4} />
      {/* iris (two bands) */}
      <path d={`M${cx - R * 0.78},${cy - R * 0.62} L${cx - R * 0.78},${cy - R * 0.2} M${cx - R * 0.78},${cy + R * 0.2} L${cx - R * 0.78},${cy + R * 0.62}`} stroke="#7a5432" strokeWidth={R * 0.06} strokeLinecap="round" />
      {/* lens */}
      <ellipse cx={cx - R * 0.62} cy={cy} rx={R * 0.13} ry={R * 0.3} fill="#e8f4ff" fillOpacity={0.55} stroke="#ffffff" strokeWidth={2} />
      {/* visible light rays */}
      {lit > 0 ? (
        <g opacity={lit}>
          {rays.map((d, i) => {
            const y0 = cy + d * R;
            const p = `M${cx - R * 2.6},${y0} L${cx - R * 1.0},${y0} L${cx - R * 0.62},${cy + d * R * 0.8} L${fx},${fy}`;
            return <g key={i}><path d={p} stroke="#ffe48a" strokeWidth={6} fill="none" opacity={0.25} /><path d={p} stroke="#fff3c0" strokeWidth={2.5} fill="none" strokeDasharray="30 24" strokeDashoffset={-f * 4} /></g>;
          })}
          <circle cx={fx} cy={fy} r={R * 0.22} fill="url(#x45-focus)" />
        </g>
      ) : null}
      {/* FICTIONAL emitter ring (deep red nodes around the iris) + sensor band on the retina (cyan) */}
      {fict > 0 ? (
        <g opacity={clamp(fict)}>
          {[-0.58, -0.46, -0.34, 0.34, 0.46, 0.58].map((d, i) => (
            <g key={i}>
              <circle cx={cx - R * 0.7} cy={cy + d * R} r={R * 0.09 * (1 + 0.2 * Math.sin(f * 0.3 + i))} fill="url(#x45-red)" />
              <circle cx={cx - R * 0.7} cy={cy + d * R} r={R * 0.03} fill="#ff8a70" />
            </g>
          ))}
          {Array.from({ length: 11 }).map((_, i) => {
            const a = -60 + i * 12; const [x, y] = retinaA(a);
            const g = clamp(glowSensors) * (0.5 + 0.5 * Math.sin(f * 0.4 + i * 1.3));
            return <g key={`s${i}`}><circle cx={x} cy={y} r={R * (0.05 + 0.06 * g)} fill="url(#x45-cyan)" /><rect x={x - R * 0.018} y={y - R * 0.018} width={R * 0.036} height={R * 0.036} fill="#cff6ff" transform={`rotate(45 ${x} ${y})`} /></g>;
          })}
        </g>
      ) : null}
      {labels > 0 ? (
        <g opacity={clamp(labels)}>
          <Tag x={cx - R * 1.05} y={cy - R * 0.78} text="CORNEA" size={22} a="end" />
          <Tag x={cx - R * 0.6} y={cy + R * 0.48} text="LENS" size={22} />
          <Tag x={cx + R * 0.62} y={cy - R * 0.98} text="RETINA" size={22} />
          <Tag x={cx + R * 1.6} y={cy + R * 0.95} text="OPTIC NERVE" size={22} />
        </g>
      ) : null}
    </g>
  );
};

/** Outlined chair (sensed / echo-lit). k = how lit the outline is (0 = barely visible). */
export const ChairShape: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60,-220 L-60,0 M-60,-90 L60,-90 L60,0 M-60,-220 L-40,-230 M60,-90 L70,-100 M-60,-90 L-40,-110 L80,-110 L60,-90 M80,-110 L80,-20" stroke="#dff6ff" strokeWidth={6} fill="none" strokeLinejoin="round" opacity={0.15 + 0.85 * clamp(k)} />
    <path d="M-60,-220 L-60,-100 L-40,-112 L-40,-230 Z" fill="#9fd8f0" opacity={0.12 * clamp(k)} />
  </g>
);

/** Outlined tree silhouette (sensed / echo-lit). */
export const TreeShape: React.FC<{ x: number; y: number; s?: number; k: number; f?: number }> = ({ x, y, s = 1, k, f = 0 }) => {
  const sw = Math.sin(f * 0.05) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.15 + 0.85 * clamp(k)}>
      <path d="M-14,0 L-10,-200 L10,-200 L14,0 Z" fill="none" stroke="#dff6ff" strokeWidth={5} />
      <path d={`M0,-190 C${-120 + sw},-200 ${-150 + sw},-330 ${-70 + sw},-380 C${-40 + sw},-470 ${60 + sw},-470 ${80 + sw},-390 C${160 + sw},-340 ${130 + sw},-200 0,-190 Z`} fill="#9fd8f0" fillOpacity={0.1} stroke="#dff6ff" strokeWidth={5} />
      <path d={`M0,-200 L${-50 + sw},-300 M0,-230 L${50 + sw},-320`} stroke="#dff6ff" strokeWidth={4} />
    </g>
  );
};

/** Travelling infrared dashes along a straight path from a→b; k fades; dir 1 = outward, -1 = returning. */
export const Beam: React.FC<{ a: [number, number]; b: [number, number]; f: number; k?: number; c?: string; speed?: number; n?: number }> = ({ a, b, f, k = 1, c = "#ff5a48", speed = 0.03, n = 4 }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)}>
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={2} opacity={0.18} />
      {Array.from({ length: n }).map((_, i) => {
        const u = ((f * speed + i / n) % 1);
        const x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u);
        const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
        return <g key={i} transform={`translate(${x} ${y}) rotate(${ang})`}><rect x={-22} y={-3} width={44} height={6} rx={3} fill={c} /><rect x={-34} y={-8} width={68} height={16} rx={8} fill={c} opacity={0.22} /></g>;
      })}
    </g>
  );
};

/** Side-view head (facing LEFT) with translucent skull, brain (visual cortex at the back) and the optic pathway. */
export const HeadProfile: React.FC<{ x: number; y: number; s?: number; f: number; path?: number; cortex?: number }> = ({ x, y, s = 1, f, path = 0, cortex = 0 }) => {
  const r = rng(4);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* head outline (nose to the left) */}
      <path d="M40,-300 C-120,-300 -210,-200 -210,-60 C-210,-10 -225,20 -250,60 C-262,80 -250,92 -228,96 C-232,120 -224,140 -218,150 C-228,170 -214,190 -196,196 C-200,240 -170,270 -110,262 L-80,262 C-70,330 -60,380 -60,420 L150,420 C130,350 170,300 200,240 C260,140 260,-60 200,-170 C160,-250 110,-300 40,-300 Z" fill="#9fd8f0" fillOpacity={0.07} stroke="#bfe8ff" strokeWidth={4} />
      {/* brain */}
      <path d="M-150,-90 C-160,-220 -40,-270 60,-255 C170,-240 225,-150 215,-50 C205,30 150,60 60,55 C-20,52 -120,40 -150,-90 Z" fill="#e8a0b0" fillOpacity={0.22} stroke="#f0b8c4" strokeWidth={3} />
      {Array.from({ length: 9 }).map((_, i) => {
        const cx = -110 + r() * 300, cy = -210 + r() * 230;
        return <path key={i} d={`M${cx},${cy} q20,-24 40,0 q20,24 40,0`} stroke="#f0b8c4" strokeWidth={3} fill="none" opacity={0.6} />;
      })}
      {/* cerebellum */}
      <path d="M120,60 C170,60 205,85 195,120 C180,150 120,150 100,120 Z" fill="#e8a0b0" fillOpacity={0.2} stroke="#f0b8c4" strokeWidth={3} />
      {/* eye */}
      <circle cx={-150} cy={-40} r={30} fill="#f0e6dc" opacity={0.85} />
      <circle cx={-170} cy={-40} r={12} fill="#3a2a1a" />
      {/* optic pathway: eye → back of the brain (visual cortex) */}
      <path d="M-130,-36 C-60,-20 40,-10 120,-20 C170,-26 195,-50 200,-70" stroke="#5fd4ff" strokeWidth={path > 0 ? 7 : 3} fill="none" opacity={0.25 + 0.75 * clamp(path)} />
      {path > 0 ? <path d="M-130,-36 C-60,-20 40,-10 120,-20 C170,-26 195,-50 200,-70" stroke="#e6faff" strokeWidth={4} fill="none" strokeDasharray="18 22" strokeDashoffset={-f * 5} opacity={clamp(path)} /> : null}
      {cortex > 0 ? <circle cx={175} cy={-70} r={70 + 8 * Math.sin(f * 0.3)} fill="url(#x45-cyan)" opacity={clamp(cortex)} /> : null}
    </g>
  );
};

/** Depth picture of a room: k 0..0.5 point cloud appears, 0.5..1 outlines draw in. */
export const WireRoom: React.FC<{ x: number; y: number; w: number; h: number; k: number; f: number }> = ({ x, y, w, h, k, f }) => {
  if (k <= 0) return null;
  const bx = x + w * 0.25, by = y + h * 0.22, bw = w * 0.5, bh = h * 0.45;
  const segs: [number, number, number, number][] = [
    [x, y, bx, by], [x + w, y, bx + bw, by], [x, y + h, bx, by + bh], [x + w, y + h, bx + bw, by + bh],
    [bx, by, bx + bw, by], [bx + bw, by, bx + bw, by + bh], [bx + bw, by + bh, bx, by + bh], [bx, by + bh, bx, by],
    // door on back wall
    [bx + bw * 0.62, by + bh, bx + bw * 0.62, by + bh * 0.25], [bx + bw * 0.62, by + bh * 0.25, bx + bw * 0.86, by + bh * 0.25], [bx + bw * 0.86, by + bh * 0.25, bx + bw * 0.86, by + bh],
    // table
    [x + w * 0.18, y + h * 0.78, x + w * 0.46, y + h * 0.78], [x + w * 0.46, y + h * 0.78, x + w * 0.52, y + h * 0.7], [x + w * 0.52, y + h * 0.7, x + w * 0.26, y + h * 0.7], [x + w * 0.26, y + h * 0.7, x + w * 0.18, y + h * 0.78],
    [x + w * 0.2, y + h * 0.78, x + w * 0.2, y + h * 0.95], [x + w * 0.44, y + h * 0.78, x + w * 0.44, y + h * 0.95],
    // chair
    [x + w * 0.66, y + h * 0.95, x + w * 0.66, y + h * 0.58], [x + w * 0.66, y + h * 0.78, x + w * 0.82, y + h * 0.78], [x + w * 0.82, y + h * 0.78, x + w * 0.82, y + h * 0.95],
  ];
  const r = rng(7);
  const pts = segs.flatMap(([a, b, c, d]) => Array.from({ length: 7 }).map(() => { const u = r(); return [lerp(a, c, u) + (r() - 0.5) * 10, lerp(b, d, u) + (r() - 0.5) * 10, r()] as const; }));
  const pk = clamp(k / 0.5), lk = clamp((k - 0.4) / 0.6);
  return (
    <g>
      {pts.map(([px, py, rr], i) => (rr < pk ? <circle key={i} cx={px} cy={py} r={3} fill="#bff4ff" opacity={(0.5 + 0.5 * Math.sin(f * 0.3 + i)) * (1 - lk * 0.6)} /> : null))}
      {lk > 0 ? segs.map(([a, b, c, d], i) => {
        const len = Math.hypot(c - a, d - b);
        const p = clamp(lk * 1.6 - (i / segs.length) * 0.6);
        return <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="#dff6ff" strokeWidth={3} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} opacity={0.9} />;
      }) : null}
      {lk > 0.6 ? <polygon points={`${bx},${by} ${bx + bw},${by} ${bx + bw},${by + bh} ${bx},${by + bh}`} fill="#5fd4ff" opacity={0.08 * lk} /> : null}
    </g>
  );
};

/** A dark street scene (drawn normally; wrap in <Sensed> for her view). Buildings both sides, lamp posts, cars. */
export const Street: React.FC<{ f: number; wet?: boolean; seed?: number }> = ({ f, wet, seed = 3 }) => {
  const r = rng(seed);
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={2720} fill="#2a3040" />
      {/* buildings left / right in perspective toward a vanishing point at (540, 900) */}
      <path d="M-200,-200 L430,760 L430,1000 L-200,1700 Z" fill="#5a6070" />
      <path d="M1280,-200 L650,760 L650,1000 L1280,1700 Z" fill="#4e5464" />
      {Array.from({ length: 7 }).map((_, i) => { const t = i / 7; const x = lerp(-120, 400, t), y0 = lerp(-50, 780, t), y1 = lerp(1550, 990, t); return <g key={i}><line x1={x} y1={y0} x2={x} y2={y1} stroke="#3a404e" strokeWidth={lerp(10, 2, t)} /><rect x={x + 10 * (1 - t)} y={lerp(300, 840, t)} width={lerp(60, 10, t)} height={lerp(120, 20, t)} fill="#7a8292" /></g>; })}
      {Array.from({ length: 7 }).map((_, i) => { const t = i / 7; const x = lerp(1200, 680, t); return <rect key={i} x={x - lerp(70, 12, t)} y={lerp(300, 840, t)} width={lerp(60, 10, t)} height={lerp(120, 20, t)} fill="#6e7686" />; })}
      {/* road + pavement */}
      <path d="M-200,1700 L430,1000 L650,1000 L1280,1700 L1280,2400 L-200,2400 Z" fill={wet ? "#3a4050" : "#454a56"} />
      <path d="M200,2400 L520,1000 L560,1000 L880,2400 Z" fill="#525866" />
      {Array.from({ length: 6 }).map((_, i) => { const t = (i + ((f * 0.02) % 1)) / 6; const y = lerp(1010, 2200, t * t), w = lerp(4, 30, t * t), hh = lerp(8, 90, t * t); return <rect key={i} x={540 - w / 2} y={y} width={w} height={hh} fill="#c8ccd4" />; })}
      {/* parked car + lamp posts */}
      <g transform="translate(830 1240) scale(1.1)"><path d="M-140,0 L-130,-60 L-70,-110 L60,-110 L120,-60 L150,-50 L150,0 Z" fill="#6a7080" /><circle cx={-80} cy={0} r={34} fill="#22262e" /><circle cx={90} cy={0} r={34} fill="#22262e" /><path d="M-60,-100 L-10,-100 L-10,-62 L-110,-62 Z M5,-100 L55,-100 L100,-62 L5,-62 Z" fill="#9aa4b4" /></g>
      {[[230, 1250, 1], [380, 1060, 0.5], [700, 1060, 0.5]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-6} y={-520} width={12} height={520} fill="#7a8090" /><path d="M0,-520 q60,0 80,30" stroke="#7a8090" strokeWidth={10} fill="none" /><rect x={60} y={-500} width={44} height={16} fill="#9aa0ae" /></g>)}
      {wet ? Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={r() * 1080} cy={1400 + r() * 500} rx={40 + r() * 60} ry={6 + r() * 6} fill="#8a98ac" opacity={0.4 + 0.2 * Math.sin(f * 0.3 + i)} />) : null}
    </g>
  );
};

/** Dusty construction site (drawn normally). */
export const Site: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill="#3a3a40" />
    {/* scaffold frame */}
    {[0, 1, 2, 3].map((i) => <rect key={i} x={120 + i * 220} y={300} width={14} height={1100} fill="#8a8a90" />)}
    {[0, 1, 2, 3, 4].map((i) => <rect key={`h${i}`} x={110} y={330 + i * 230} width={700} height={12} fill="#8a8a90" />)}
    {[0, 1, 2].map((i) => <line key={`d${i}`} x1={130 + i * 220} y1={330 + i * 230} x2={350 + i * 220} y2={560 + i * 230} stroke="#7a7a80" strokeWidth={8} />)}
    <path d="M-400,1400 L1480,1400 L1480,2400 L-400,2400 Z" fill="#6a6258" />
    <path d="M600,1400 Q700,1200 860,1250 Q980,1290 1060,1400 Z" fill="#8a8070" />
    <rect x={160} y={1250} width={260} height={150} fill="#7a6a58" />
    <rect x={180} y={1200} width={220} height={50} fill="#9a8a70" />
    {/* crane arm swinging */}
    <g transform={`translate(900 200) rotate(${Math.sin(f * 0.02) * 6})`}><rect x={-700} y={-10} width={820} height={20} fill="#a89a60" /><line x1={-560} y1={10} x2={-560} y2={480} stroke="#c8c8c8" strokeWidth={3} /><rect x={-600} y={480} width={80} height={60} fill="#7a7a80" /></g>
    <rect x={880} y={180} width={40} height={1220} fill="#a89a60" />
  </g>
);

/** Crowded hall full of moving people (drawn as simple silhouettes, normally coloured). */
export const Hall: React.FC<{ f: number }> = ({ f }) => {
  const r = rng(31);
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={2720} fill="#3a3e4a" />
      <rect x={-400} y={1250} width={1880} height={1400} fill="#4a4e5a" />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={i * 200} y={200} width={40} height={1050} fill="#5a5e6a" />)}
      {Array.from({ length: 28 }).map((_, i) => {
        const row = i % 3, s = 0.55 + row * 0.25, sp = (r() < 0.5 ? -1 : 1) * (1 + r() * 2);
        const x = ((r() * 1500 + f * sp) % 1500 + 1500) % 1500 - 200, y = 1150 + row * 140;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <ellipse cx={0} cy={-330} rx={34} ry={42} fill="#9aa0ac" />
            <path d="M-55,-285 Q0,-300 55,-285 L48,-100 L-48,-100 Z" fill="#7a808c" />
            <path d={`M-28,-100 L${-30 + Math.sin(f * 0.3 + i) * 14},0 M28,-100 L${30 - Math.sin(f * 0.3 + i) * 14},0`} stroke="#6a707c" strokeWidth={26} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

/** Long dark road in one-point perspective; objects placed at depth t (0 near … 1 far). */
export const LongRoad: React.FC<{ f: number }> = ({ f }) => {
  const vx = 540, vy = 820;
  const at = (t: number) => ({ y: lerp(1900, vy, Math.pow(t, 0.55)), s: lerp(1.4, 0.04, Math.pow(t, 0.55)) });
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={2720} fill="#262c38" />
      <path d={`M-400,2300 L${vx - 30},${vy} L${vx + 30},${vy} L1480,2300 Z`} fill="#40465a" />
      <path d={`M-400,${vy + 10} L${vx - 30},${vy} L-400,${vy - 200} Z`} fill="#2e3442" />
      <path d={`M1480,${vy + 10} L${vx + 30},${vy} L1480,${vy - 200} Z`} fill="#2e3442" />
      {Array.from({ length: 14 }).map((_, i) => { const t = ((i + (f * 0.015) % 1) / 14); const a = at(t), b = at(t + 0.025); return <path key={i} d={`M${vx - 10 * a.s},${a.y} L${vx + 10 * a.s},${a.y} L${vx + 10 * b.s},${b.y} L${vx - 10 * b.s},${b.y} Z`} fill="#c8ccd4" />; })}
      {[0.08, 0.22, 0.4, 0.6, 0.8].map((t, i) => {
        const a = at(t), side = i % 2 ? 1 : -1, x = vx + side * 620 * a.s;
        return (
          <g key={i} transform={`translate(${x} ${a.y}) scale(${a.s})`}>
            <rect x={-8} y={-560} width={16} height={560} fill="#8a909e" />
            <path d={`M0,-560 q${-side * 70},0 ${-side * 90},30`} stroke="#8a909e" strokeWidth={12} fill="none" />
            <path d="M-120,0 L-110,-60 L-60,-110 L60,-110 L110,-60 L140,-50 L140,0 Z" transform={`translate(${-side * 260} 0)`} fill="#7a8090" />
            <path d={`M${side * 200},0 L${side * 200},-260 M${side * 120},-260 C${side * 80},-420 ${side * 330},-440 ${side * 300},-260 Z`} stroke="#8a909e" strokeWidth={14} fill="#5a6070" />
          </g>
        );
      })}
    </g>
  );
};
