// Ep.20 S2/S3 helpers (vertical 1080x1920): mirror, photo pair, birthday cake, lab screens, billboard,
// cream shelf, stacking towers, hospital corridor, essentials queue, apartment window, population counter.
import React from "react";
import { rng, clamp, ease } from "../kit/common";
import { SANS, SERIF } from "./palette";

export const vis = (f: number, a: number, b: number, fade = 10) => Math.min(clamp((f - a) / fade + 1), clamp((b - f) / fade + 1));

/** soft vertical gradient room/backdrop */
export const Backdrop: React.FC<{ id: string; top: string; bot: string }> = ({ id, top, bot }) => (
  <>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
    <rect x={-600} y={-600} width={2280} height={3120} fill={`url(#${id})`} />
  </>
);

/** Bathroom mirror (frame + reflective glass); children drawn inside the glass (clipped). */
export const Mirror: React.FC<{ x: number; y: number; w: number; h: number; children?: React.ReactNode; f?: number }> = ({ x, y, w, h, children, f = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} rx={30} fill="#c9b27a" />
    <rect x={-w / 2 - 10} y={-h / 2 - 10} width={w + 20} height={h + 20} rx={22} fill="#8a7444" />
    <clipPath id="x23-mirror"><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} /></clipPath>
    <g clipPath="url(#x23-mirror)">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#9fb8c4" />
      {children}
      <path d={`M${-w / 2 + 40 + (f % 200)},${-h / 2} l120,0 l-${h * 0.5},${h} l-120,0 Z`} fill="#fff" opacity={0.12} />
      <path d={`M${-w / 2 + 200},${-h / 2} l40,0 l-${h * 0.5},${h} l-40,0 Z`} fill="#fff" opacity={0.18} />
    </g>
  </g>
);

/** Printed photo held up, with a year caption. children in a 300x360 box. */
export const Photo: React.FC<{ x: number; y: number; rot?: number; year: string; children?: React.ReactNode; s?: number; sepia?: boolean; id: string }> = ({ x, y, rot = 0, year, children, s = 1, sepia, id }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-170} y={-200} width={340} height={470} fill="#000" opacity={0.25} transform="translate(10 14)" />
    <rect x={-170} y={-200} width={340} height={470} fill="#f6f1e6" />
    <clipPath id={`x23p-${id}`}><rect x={-150} y={-180} width={300} height={360} /></clipPath>
    <g clipPath={`url(#x23p-${id})`}>
      <g transform="translate(-150 -180)">{children}</g>
      {sepia ? <rect x={-150} y={-180} width={300} height={360} fill="#a87a3a" opacity={0.28} style={{ mixBlendMode: "multiply" }} /> : null}
    </g>
    <text x={0} y={240} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={44} fill="#2a2018" letterSpacing={4}>{year}</text>
  </g>
);

export const Cake: React.FC<{ x: number; y: number; f: number; s?: number; label?: string }> = ({ x, y, f, s = 1, label = "60" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={250} ry={40} fill="#e8e2d6" />
    <rect x={-200} y={-200} width={400} height={200} fill="#f2d6e0" />
    <ellipse cx={0} cy={-200} rx={200} ry={34} fill="#fbe8ee" />
    <path d="M-200,-150 q25,30 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0" stroke="#e86a9a" strokeWidth={10} fill="none" />
    <text x={0} y={-60} textAnchor="middle" fontFamily={SERIF} fontSize={110} fill="#c94a7a">{label}</text>
    {Array.from({ length: 9 }).map((_, i) => {
      const cx = -160 + i * 40, fl = Math.sin(f * 0.6 + i * 2) * 3;
      return <g key={i}>
        <rect x={cx - 5} y={-280 + (i % 2) * 8} width={10} height={70} fill={["#7fd0ff", "#ffd23f", "#ff8aa8"][i % 3]} />
        <ellipse cx={cx + fl * 0.3} cy={-296 + (i % 2) * 8} rx={8} ry={16} fill="#ffcf5a" />
        <ellipse cx={cx + fl * 0.3} cy={-292 + (i % 2) * 8} rx={4} ry={8} fill="#fff6c8" />
      </g>;
    })}
  </g>
);

/** Lab monitor: calendar age climbing vs biological age flat at 25. k = 0..1 progress. */
export const AgeChart: React.FC<{ x: number; y: number; w?: number; h?: number; k: number; f: number }> = ({ x, y, w = 720, h = 460, k, f }) => {
  const pts = (fn: (u: number) => number) => Array.from({ length: 41 }).map((_, i) => { const u = (i / 40) * k; return `${60 + u * (w - 100)},${h - 60 - fn(u) * (h - 140)}`; }).join(" ");
  const cal = Math.round(25 + k * 75);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-12} y={-12} width={w + 24} height={h + 24} rx={20} fill="#1a2028" />
      <rect x={0} y={0} width={w} height={h} rx={12} fill="#06141c" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M60,${80 + i * 64} H${w - 40}`} stroke="#1f3a48" strokeWidth={2} />)}
      <polyline points={pts((u) => u)} fill="none" stroke="#ff8a5a" strokeWidth={8} strokeLinejoin="round" />
      <polyline points={pts(() => 0.0)} fill="none" stroke="#5affc8" strokeWidth={8} />
      <text x={60} y={50} fontFamily={SANS} fontWeight={800} fontSize={30} fill="#9fe8ff" letterSpacing={3}>PATIENT 0417 · SCAN</text>
      <text x={w - 40} y={h - 80 - k * (h - 140) - 16} textAnchor="end" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#ff8a5a">CALENDAR AGE {cal}</text>
      <text x={w - 40} y={h - 80} textAnchor="end" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#5affc8">BIOLOGICAL AGE 25</text>
      <circle cx={w - 30} cy={30} r={10} fill={Math.floor(f / 10) % 2 ? "#5affc8" : "#0a4a3a"} />
    </g>
  );
};

/** Lab coat scientist silhouette helper colours (use with Person). */
export const LAB = { c: "#f2f4f6", c2: "#3a4a5a" };

/** Giant LED billboard on a pole frame; text lines scroll/pulse. */
export const Billboard: React.FC<{ x: number; y: number; w?: number; h?: number; f: number; lines: string[]; k?: number }> = ({ x, y, w = 900, h = 420, f, lines, k = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 + 60} y={h / 2} width={24} height={700} fill="#2a2e36" />
    <rect x={w / 2 - 84} y={h / 2} width={24} height={700} fill="#2a2e36" />
    <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={18} fill="#14161c" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="#04121c" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="#2fe0ff" opacity={0.06 + 0.04 * Math.sin(f * 0.3)} />
    {lines.map((l, i) => (
      <text key={i} x={0} y={-h / 2 + 130 + i * 130} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={i === 0 ? 74 : 104} fill={i === 0 ? "#9fe8ff" : "#ffd23f"} opacity={clamp(k * 3 - i)} letterSpacing={3}>{l}</text>
    ))}
    {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={-w / 2 + i * (w / 30)} y={h / 2 - 12} width={w / 30 - 6} height={6} fill={(i + Math.floor(f / 3)) % 6 === 0 ? "#ffd23f" : "#1f4a5a"} />)}
  </g>
);

/** Camera flashes popping in a crowd area. */
export const Flashes: React.FC<{ f: number; x: number; y: number; w: number; h: number; seed?: number; n?: number }> = ({ f, x, y, w, h, seed = 4, n = 6 }) => {
  const r = rng(seed);
  return <g>{Array.from({ length: n }).map((_, i) => {
    const px = x + r() * w, py = y + r() * h, per = 18 + Math.floor(r() * 20), ph = Math.floor(r() * per);
    const t = (f + ph) % per;
    if (t > 3) return null;
    return <g key={i} opacity={1 - t / 4}><circle cx={px} cy={py} r={60} fill="#fff" opacity={0.25} /><circle cx={px} cy={py} r={16} fill="#fff" /><path d={`M${px - 50},${py} H${px + 50} M${px},${py - 50} V${py + 50}`} stroke="#fff" strokeWidth={3} /></g>;
  })}</g>;
};

/** Store shelf of fictional AGE-DEFY creams. */
export const CreamShelf: React.FC<{ x: number; y: number; f: number; tagK: number }> = ({ x, y, f, tagK }) => {
  const jar = (cx: number, cy: number, c: string, i: number) => (
    <g key={`${cx}-${cy}`} transform={`translate(${cx} ${cy})`}>
      <rect x={-46} y={-96} width={92} height={96} rx={14} fill={c} />
      <rect x={-50} y={-116} width={100} height={26} rx={8} fill="#e8dcc8" />
      <rect x={-36} y={-70} width={72} height={40} rx={6} fill="#fff" opacity={0.85} />
      <text x={0} y={-44} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={15} fill="#5a3a5a">AGE-DEFY</text>
      <rect x={-40} y={-90} width={10} height={80} fill="#fff" opacity={0.25} />
      {i % 3 === 0 ? <circle cx={30} cy={-20} r={4} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f * 0.2 + i)} /> : null}
    </g>
  );
  const cols = ["#d9a8c8", "#c9b8e8", "#f2c8a8", "#a8d8d0"];
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-520} y={-760} width={1040} height={820} fill="#e9e4dc" />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <rect x={-520} y={-480 + row * 260} width={1040} height={26} fill="#b8aa96" />
          {Array.from({ length: 8 }).map((_, i) => jar(-440 + i * 126, -480 + row * 260, cols[(i + row) % 4], i + row * 8))}
        </g>
      ))}
      <rect x={-520} y={-760} width={1040} height={110} fill="#5a3a5a" />
      <text x={0} y={-690} textAnchor="middle" fontFamily={SERIF} fontSize={62} fill="#fbe8f2">AGE-DEFY · LUXE SERUM</text>
      {tagK > 0 ? (
        <g transform={`translate(160 -330) rotate(${-10 + (1 - ease(tagK)) * -30}) scale(${0.4 + 0.6 * ease(tagK)})`}>
          <rect x={-260} y={-140} width={520} height={280} rx={20} fill="#e8302c" />
          <circle cx={-220} cy={-100} r={14} fill="#fff" />
          <text x={20} y={-40} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={70} fill="#fff">CLEARANCE</text>
          <text x={20} y={80} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={110} fill="#ffe14a">99% OFF</text>
        </g>
      ) : null}
    </g>
  );
};

/** Apartment tower whose floors stack up: floors = current count (fractional = growing). */
export const Tower: React.FC<{ x: number; y: number; w: number; floors: number; c: string; seed?: number; night?: number }> = ({ x, y, w, floors, c, seed = 1, night = 0 }) => {
  const r = rng(seed);
  const n = Math.floor(floors), part = floors - n, fh = 46;
  return (
    <g>
      {Array.from({ length: n + (part > 0 ? 1 : 0) }).map((_, i) => {
        const k = i < n ? 1 : part;
        const yy = y - (i + 1) * fh;
        return <g key={i} opacity={k} transform={`translate(0 ${(1 - k) * -40})`}>
          <rect x={x} y={yy} width={w} height={fh} fill={c} stroke="#000" strokeOpacity={0.12} />
          {Array.from({ length: Math.floor(w / 34) }).map((__, j) => <rect key={j} x={x + 8 + j * 34} y={yy + 12} width={20} height={22} fill={r() < 0.3 + night * 0.4 ? "#ffd98a" : "#8aa8b8"} opacity={0.9} />)}
        </g>;
      })}
      {part > 0 ? <g>
        <path d={`M${x + w / 2},${y - (n + 1) * fh - 10} V${y - (n + 1) * fh - 180} L${x + w / 2 + 120},${y - (n + 1) * fh - 180}`} stroke="#e8a23a" strokeWidth={8} fill="none" />
        <rect x={x + w / 2 + 100} y={y - (n + 1) * fh - 180} width={8} height={60} fill="#555" />
      </g> : null}
    </g>
  );
};

/** Crowded hospital corridor (one-point perspective). Draw people on top. */
export const Corridor: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#d6e2e2" />
    <path d="M0,0 L400,700 L680,700 L1080,0 Z" fill="#eef4f2" />
    <path d="M0,1920 L400,1000 L680,1000 L1080,1920 Z" fill="#9fb4b0" />
    <path d="M0,0 L400,700 L400,1000 L0,1920 Z" fill="#c4d4d2" />
    <path d="M1080,0 L680,700 L680,1000 L1080,1920 Z" fill="#b8cac8" />
    <rect x={400} y={700} width={280} height={300} fill="#f6faf8" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={460 - i * 0} y={0} width={0} height={0} />)}
    {[0.15, 0.4, 0.7].map((u, i) => { const yy = 700 * u; return <rect key={i} x={400 - 400 * (1 - u) + 260} y={yy - 30} width={560 - 400 * u} height={14} fill="#fff" opacity={0.9 * (0.6 + 0.4 * Math.sin(f * 0.1 + i))} />; })}
    {/* beds along the walls */}
    {[0, 1, 2].map((i) => {
      const s = 1 - i * 0.28, xL = 60 + i * 150, xR = 1020 - i * 150, yy = 1700 - i * 300;
      return <g key={i}>
        <g transform={`translate(${xL} ${yy}) scale(${s})`}><rect x={0} y={-60} width={260} height={60} rx={10} fill="#f2f4f6" /><rect x={0} y={-100} width={70} height={40} rx={10} fill="#fff" /><rect x={10} y={0} width={10} height={60} fill="#777" /><rect x={240} y={0} width={10} height={60} fill="#777" /><rect x={70} y={-90} width={180} height={40} rx={14} fill="#7aa8c8" /></g>
        <g transform={`translate(${xR} ${yy}) scale(${-s} ${s})`}><rect x={0} y={-60} width={260} height={60} rx={10} fill="#f2f4f6" /><rect x={0} y={-100} width={70} height={40} rx={10} fill="#fff" /><rect x={10} y={0} width={10} height={60} fill="#777" /><rect x={240} y={0} width={10} height={60} fill="#777" /><rect x={70} y={-90} width={180} height={40} rx={14} fill="#c8a87a" /></g>
      </g>;
    })}
    <rect x={430} y={760} width={220} height={60} rx={8} fill="#2a6a5a" />
    <text x={540} y={803} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={34} fill="#fff">WARD FULL</text>
  </g>
);

/** Store front "ESSENTIALS" with a long queue snaking. */
export const Storefront: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-300} y={-620} width={600} height={620} fill="#d9cfbf" />
    <rect x={-320} y={-680} width={640} height={110} fill="#2f5a3a" />
    <text x={0} y={-608} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={64} fill="#fff" letterSpacing={6}>ESSENTIALS</text>
    <rect x={-240} y={-520} width={200} height={300} fill="#9fcfe8" />
    <rect x={40} y={-520} width={200} height={520} fill="#5a3e2a" />
    <rect x={-240} y={-210} width={200} height={40} fill="#f2e6c4" />
    <text x={-140} y={-182} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={22} fill="#7a2a2a">LIMIT 2 PER PERSON</text>
  </g>
);

/** Population counter with warning icon. value in billions; q = question/uncertain state 0..1. */
export const PopCounter: React.FC<{ x: number; y: number; value: number; f: number; q?: number; k?: number }> = ({ x, y, value, f, q = 0, k = 1 }) => {
  if (k <= 0) return null;
  const warn = Math.floor(f / 8) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y})`} opacity={ease(clamp(k))}>
      <rect x={-470} y={-120} width={940} height={260} rx={24} fill="rgba(10,8,8,0.78)" stroke={q > 0.5 ? "#ffd23f" : "#ff5a4a"} strokeWidth={4} />
      <g transform="translate(-390 -18)">
        <path d="M0,-46 L48,40 L-48,40 Z" fill={warn ? "#ff5a4a" : "#a83a2a"} />
        <rect x={-5} y={-18} width={10} height={36} fill="#fff" /><circle cx={0} cy={28} r={6} fill="#fff" />
      </g>
      <text x={-300} y={-50} fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={5} fill="#ffb0a0">WORLD POPULATION</text>
      <text x={-300} y={48} fontFamily={SANS} fontWeight={900} fontSize={96} fill="#fff">{value.toFixed(1)} BILLION{q > 0.5 ? " ?" : ""}</text>
      <text x={-300} y={104} fontFamily={SANS} fontWeight={700} fontSize={24} letterSpacing={3} fill={q > 0.5 ? "#ffd23f" : "#c9b8b0"}>{q > 0.5 ? "POSSIBLE, NOT CERTAIN" : "IF BIRTHS CONTINUE · ILLUSTRATIVE"}</text>
    </g>
  );
};

/** Apartment window frame (the family looks out through it). */
export const WindowFrame: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <clipPath id="x23-win"><rect x={90} y={260} width={900} height={1040} /></clipPath>
    <g clipPath="url(#x23-win)">{children}</g>
    <rect x={90} y={260} width={900} height={1040} fill="none" stroke="#2a2620" strokeWidth={30} />
    <path d="M540,260 V1300 M90,700 H990" stroke="#2a2620" strokeWidth={16} />
    <rect x={60} y={1290} width={960} height={40} fill="#3a342c" />
  </g>
);
