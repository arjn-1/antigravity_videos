// Ep.16 documentary overlay kit: film grain, vignette, letterbox, light shafts, dust, chapter cards,
// REAL / ALTERNATE (fictional) badges, year stamps, typewriter text, and a stylised newspaper.
// All overlays are cheap to render (no animated SVG filters).
import React from "react";
import { D, W, H, SERIF, SANS, MONO } from "./palette";
import { GRAIN } from "./grain";
import { clamp, ease, eout, rng } from "../kit/common";

export const ramp = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
/** camera transform: zoom z about the frame centre, looking at world point (cx, cy) */
export const cam = (z: number, cx: number, cy: number) => `translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`;

export const DocDefs: React.FC = () => (
  <>
    <radialGradient id="d-vig" cx="50%" cy="50%" r="75%">
      <stop offset="0.55" stopColor="#000" stopOpacity={0} />
      <stop offset="1" stopColor="#000" stopOpacity={0.65} />
    </radialGradient>
    <linearGradient id="d-shaft" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff4d8" stopOpacity={0.35} />
      <stop offset="1" stopColor="#fff4d8" stopOpacity={0} />
    </linearGradient>
    <linearGradient id="d-sepia" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#3a2a18" stopOpacity={0.0} />
      <stop offset="1" stopColor="#3a2a18" stopOpacity={0.35} />
    </linearGradient>
    <filter id="d-sepiaF"><feColorMatrix type="matrix" values="0.39 0.77 0.19 0 0  0.35 0.69 0.17 0 0  0.27 0.53 0.13 0 0  0 0 0 1 0" /></filter>
    <filter id="d-mono"><feColorMatrix type="saturate" values="0.15" /></filter>
    <filter id="d-shadow" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx={0} dy={10} stdDeviation={14} floodColor="#000" floodOpacity={0.5} /></filter>
    <pattern id="d-paper" width={256} height={256} patternUnits="userSpaceOnUse">
      <rect width={256} height={256} fill={D.paper} />
      <image href={GRAIN} width={256} height={256} opacity={0.18} style={{ mixBlendMode: "multiply" }} />
    </pattern>
  </>
);

/** Film grain + vignette + gentle flicker. Put last in the SVG. */
export const FilmLook: React.FC<{ f: number; grain?: number; vig?: number; warm?: number }> = ({ f, grain = 0.07, vig = 1, warm = 0 }) => {
  const r = rng(f * 7 + 1);
  const ox = Math.floor(r() * 256), oy = Math.floor(r() * 256);
  return (
    <g pointerEvents="none">
      {warm ? <rect width={W} height={H} fill="#ffb060" opacity={0.08 * warm} style={{ mixBlendMode: "soft-light" }} /> : null}
      <g opacity={grain} style={{ mixBlendMode: "overlay" }}>
        {Array.from({ length: 9 }).map((_, i) =>
          Array.from({ length: 6 }).map((__, j) => <image key={`${i}-${j}`} href={GRAIN} x={i * 256 - ox} y={j * 256 - oy} width={256} height={256} />))}
      </g>
      <rect width={W} height={H} fill="url(#d-vig)" opacity={vig} />
      <rect width={W} height={H} fill="#000" opacity={0.02 + 0.02 * r()} />
    </g>
  );
};

/** Thin cinematic letterbox bars (k 0..1). */
export const Letterbox: React.FC<{ k?: number; h?: number }> = ({ k = 1, h = 70 }) => (
  <g><rect x={0} y={0} width={W} height={h * k} fill="#000" /><rect x={0} y={H - h * k} width={W} height={h * k} fill="#000" /></g>
);

/** Volumetric light shafts from the top-left/right (window light). */
export const Shafts: React.FC<{ x: number; y?: number; n?: number; w?: number; len?: number; ang?: number; op?: number; f?: number }> = ({ x, y = 0, n = 4, w = 90, len = 1100, ang = 18, op = 1, f = 0 }) => (
  <g opacity={op} style={{ mixBlendMode: "screen" }}>
    {Array.from({ length: n }).map((_, i) => (
      <rect key={i} x={x + i * w * 1.8} y={y} width={w} height={len} fill="url(#d-shaft)" opacity={0.6 + 0.4 * Math.sin(f * 0.02 + i)} transform={`rotate(${-ang} ${x + i * w * 1.8} ${y})`} />
    ))}
  </g>
);

/** Floating dust motes (screen space). */
export const Dust: React.FC<{ f: number; n?: number; seed?: number; c?: string; op?: number; area?: [number, number, number, number] }> = ({ f, n = 40, seed = 1, c = "#fff2d0", op = 0.5, area = [0, 0, W, H] }) => {
  const r = rng(seed);
  return (
    <g opacity={op}>
      {Array.from({ length: n }).map((_, i) => {
        const x0 = area[0] + r() * area[2], y0 = area[1] + r() * area[3], sp = 0.2 + r() * 0.5, sz = 1 + r() * 2.5;
        const x = x0 + Math.sin(f * 0.01 * sp + i) * 30 + f * sp * 0.3;
        const y = y0 - f * sp * 0.4;
        return <circle key={i} cx={((x % area[2]) + area[2]) % area[2] + area[0]} cy={((y - area[1]) % area[3] + area[3]) % area[3] + area[1]} r={sz} fill={c} opacity={0.3 + r() * 0.5} />;
      })}
    </g>
  );
};

/** Chapter card: small kicker + big serif title; slides in at t0 and holds for dur frames. */
export const Chapter: React.FC<{ f: number; t0: number; dur?: number; kicker?: string; title: string; x?: number; y?: number; a?: "start" | "middle"; c?: string }> = ({ f, t0, dur = 120, kicker, title, x = 120, y = 210, a = "start", c = D.text }) => {
  const t = f - t0;
  if (t < 0 || t > dur + 20) return null;
  const k = eout(clamp(t / 18)), o = 1 - ease(clamp((t - dur) / 20));
  const lines = title.split("\n");
  return (
    <g opacity={k * o} transform={`translate(${(1 - k) * (a === "start" ? -40 : 0)} 0)`}>
      {kicker ? <text x={x} y={y - 64} textAnchor={a} fontFamily={SANS} fontWeight={800} fontSize={26} letterSpacing={8} fill={D.real} stroke="#000" strokeOpacity={0.6} strokeWidth={5} paintOrder="stroke">{kicker}</text> : null}
      <rect x={a === "start" ? x : x - 60} y={y - 46} width={120 * k} height={3} fill={D.real} />
      {lines.map((l, i) => <text key={i} x={x} y={y + 30 + i * 78} textAnchor={a} fontFamily={SERIF} fontSize={72} fill={c} stroke="#000" strokeOpacity={0.35} strokeWidth={6} paintOrder="stroke">{l}</text>)}
    </g>
  );
};

/** Corner badge that tells viewers which timeline they are watching. */
export const Badge: React.FC<{ kind: "real" | "alt" | "both"; k?: number; x?: number; y?: number }> = ({ kind, k = 1, x = 60, y = 60 }) => {
  if (k <= 0) return null;
  const items = kind === "both" ? (["real", "alt"] as const) : [kind];
  return (
    <g opacity={ease(k)}>
      {items.map((it, i) => {
        const real = it === "real";
        const label = real ? "REAL HISTORY" : "ALTERNATE HISTORY · FICTIONAL";
        const w = real ? 250 : 480;
        const xx = x + (i ? 270 : 0);
        return (
          <g key={it} transform={`translate(${xx} ${y})`}>
            <rect x={0} y={0} width={w} height={44} rx={4} fill="rgba(10,8,6,0.62)" stroke={real ? D.real : D.alt} strokeWidth={2} />
            <circle cx={22} cy={22} r={7} fill={real ? D.real : D.alt} />
            <text x={40} y={30} fontFamily={SANS} fontWeight={700} fontSize={20} letterSpacing={3} fill={real ? D.real : D.alt}>{label}</text>
          </g>
        );
      })}
    </g>
  );
};

/** Big year stamp (e.g. 1895) with a ruled line; k = reveal 0..1. */
export const Year: React.FC<{ year: string; k: number; x?: number; y?: number; s?: number; c?: string; sub?: string }> = ({ year, k, x = W / 2, y = 520, s = 220, c = D.text, sub }) => {
  if (k <= 0) return null;
  return (
    <g opacity={ease(clamp(k * 1.5))} transform={`translate(${x} ${y}) scale(${0.9 + 0.1 * eout(k)})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={SERIF} fontSize={s} fill={c} letterSpacing={s * 0.06} stroke="#000" strokeOpacity={0.3} strokeWidth={8} paintOrder="stroke">{year}</text>
      <rect x={-260 * ease(k)} y={40} width={520 * ease(k)} height={3} fill={D.real} />
      {sub ? <text x={0} y={100} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={10} fill={D.real}>{sub}</text> : null}
    </g>
  );
};

/** Typewriter text: reveals characters between frames a and b. */
export const Typed: React.FC<{ f: number; a: number; b: number; text: string; x: number; y: number; s?: number; c?: string; font?: string; anchor?: "start" | "middle" | "end"; ls?: number; caret?: boolean }> = ({ f, a, b, text, x, y, s = 36, c = D.ink, font = MONO, anchor = "start", ls = 1, caret = true }) => {
  const n = Math.floor(text.length * clamp((f - a) / Math.max(1, b - a)));
  if (f < a) return null;
  return (
    <text x={x} y={y} fontFamily={font} fontSize={s} fill={c} textAnchor={anchor} letterSpacing={ls}>
      {text.slice(0, n)}{caret && n < text.length && Math.floor(f / 8) % 2 === 0 ? "▌" : ""}
    </text>
  );
};

/**
 * Stylised (clearly reconstructed) period newspaper. Centre (x,y), width w.
 * headline may contain "\n". All masthead names are fictional. `stamp` shows a small
 * "ALTERNATE HISTORY — FICTIONAL" stamp when alt=true, "HISTORICAL CONTEXT" otherwise.
 */
export const Newspaper: React.FC<{ x: number; y: number; w?: number; rot?: number; masthead?: string; date?: string; headline: string; sub?: string; alt?: boolean; k?: number; f?: number }> = ({ x, y, w = 900, rot = -2, masthead = "THE INDIAN HERALD", date = "BOMBAY, 1895", headline, sub, alt = true, k = 1, f = 0 }) => {
  if (k <= 0) return null;
  const h = w * 1.25;
  const lines = headline.split("\n");
  const r = rng(11);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.85 + 0.15 * eout(k)})`} opacity={ease(clamp(k * 2))} filter="url(#d-shadow)">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#d-paper)" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#d-sepia)" />
      <text x={0} y={-h / 2 + 110} textAnchor="middle" fontFamily={SERIF} fontSize={w * 0.085} fill={D.ink}>{masthead}</text>
      <rect x={-w / 2 + 40} y={-h / 2 + 135} width={w - 80} height={4} fill={D.ink} />
      <text x={-w / 2 + 40} y={-h / 2 + 168} fontFamily={MONO} fontSize={20} fill={D.ink}>{date}</text>
      <text x={w / 2 - 40} y={-h / 2 + 168} textAnchor="end" fontFamily={MONO} fontSize={20} fill={D.ink}>PRICE ONE ANNA</text>
      <rect x={-w / 2 + 40} y={-h / 2 + 182} width={w - 80} height={2} fill={D.ink} />
      {lines.map((l, i) => <text key={i} x={0} y={-h / 2 + 280 + i * w * 0.095} textAnchor="middle" fontFamily={SERIF} fontSize={w * 0.088} fill={D.ink}>{l}</text>)}
      {sub ? <text x={0} y={-h / 2 + 300 + lines.length * w * 0.095} textAnchor="middle" fontFamily={SERIF} fontSize={w * 0.034} fill={D.ink} fontStyle="italic">{sub}</text> : null}
      {/* columns of body "text" */}
      {Array.from({ length: 3 }).map((_, c) => (
        <g key={c}>
          {Array.from({ length: 22 }).map((__, i) => {
            const yy = -h / 2 + 420 + lines.length * 60 + i * 24;
            if (yy > h / 2 - 60) return null;
            const cw = (w - 120) / 3;
            return <rect key={i} x={-w / 2 + 40 + c * (cw + 20)} y={yy} width={cw * (0.75 + r() * 0.25)} height={9} fill={D.ink} opacity={0.28} />;
          })}
        </g>
      ))}
      <g transform={`translate(${w / 2 - 470} ${h / 2 - 70}) rotate(-6)`}>
        <rect x={-10} y={-34} width={alt ? 440 : 260} height={50} fill="none" stroke={alt ? D.altD : D.redD} strokeWidth={4} />
        <text x={alt ? 210 : 120} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={20} letterSpacing={2} fill={alt ? D.altD : D.redD}>{alt ? "ALTERNATE HISTORY · FICTIONAL" : "HISTORICAL CONTEXT"}</text>
      </g>
      {void f}
    </g>
  );
};

/** Lower-third caption for places/dates ("BOMBAY · 1895 · RECONSTRUCTION"). */
export const Lower: React.FC<{ f: number; t0: number; dur?: number; text: string; sub?: string; x?: number; y?: number }> = ({ f, t0, dur = 120, text, sub, x = 120, y = 820 }) => {
  const t = f - t0;
  if (t < 0 || t > dur + 16) return null;
  const k = eout(clamp(t / 14)), o = 1 - ease(clamp((t - dur) / 16));
  return (
    <g opacity={o}>
      <rect x={x} y={y - 46} width={6} height={sub ? 84 : 56} fill={D.real} />
      <g transform={`translate(${(1 - k) * -30} 0)`} opacity={k}>
        <text x={x + 24} y={y} fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={6} fill={D.text}>{text}</text>
        {sub ? <text x={x + 24} y={y + 34} fontFamily={SANS} fontWeight={500} fontSize={22} letterSpacing={3} fill={D.real}>{sub}</text> : null}
      </g>
    </g>
  );
};

/** Dip-to-black / crossfade helper: opacity of a black rect at the edges of a scene. */
export const Fades: React.FC<{ f: number; dur: number; inF?: number; outF?: number; c?: string }> = ({ f, dur, inF = 14, outF = 14, c = "#000" }) => {
  const o = Math.max(inF ? 1 - clamp(f / inF) : 0, outF ? clamp((f - (dur - outF)) / outF) : 0);
  return o > 0 ? <rect width={W} height={H} fill={c} opacity={o} /> : null;
};
