// Ep.23 animal kit (vertical 1080x1920): a golden retriever and an African elephant drawn painterly-realistic
// (natural anatomy, no human faces), the "decoded meaning" tag (a FICTIONAL translation, styled as a clean
// interface label — not a speech bubble), and sound-wave visualisations (airborne arcs, low-frequency rumble rings).
import React from "react";
import { clamp, ease } from "../kit/common";

export const AnimalDefs: React.FC = () => (
  <>
    <linearGradient id="a-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8b068" /><stop offset="1" stopColor="#b8783a" /></linearGradient>
    <linearGradient id="a-goldD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c88a48" /><stop offset="1" stopColor="#8a5428" /></linearGradient>
    <linearGradient id="a-ele" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a8580" /><stop offset="1" stopColor="#5a5550" /></linearGradient>
  </>
);

/**
 * Golden retriever in profile facing right. Feet line at (x,y); s = scale (s=1 → ~360px long, ~300px tall to the ear).
 * pose: "sit" | "stand"; walk = phase (radians-ish, increases while walking/running); bark 0..1 opens the mouth;
 * look = head turn up/down in degrees; tail = wag phase. flip mirrors to face left.
 */
export const Dog: React.FC<{ x: number; y: number; s?: number; pose?: "sit" | "stand"; walk?: number; bark?: number; look?: number; tail?: number; flip?: boolean; breath?: number }> = ({ x, y, s = 1, pose = "stand", walk, bark = 0, look = 0, tail = 0, flip, breath = 0 }) => {
  const sit = pose === "sit";
  const w = walk ?? 0, moving = walk !== undefined;
  const leg = (bx: number, ph: number, front: boolean) => {
    const a = moving ? Math.sin(w + ph) * 26 : 0;
    const len = 120;
    return (
      <g transform={`translate(${bx} ${-118}) rotate(${a})`}>
        <path d={`M-16,0 L16,0 L${front ? 12 : 14},${len * 0.55} L${front ? 10 : 6},${len} L${front ? -10 : -12},${len} L-14,${len * 0.55} Z`} fill="url(#a-goldD)" />
        <ellipse cx={front ? 6 : 0} cy={len} rx={18} ry={9} fill="#9a6232" />
      </g>
    );
  };
  const mouth = clamp(bark);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={190} ry={16} fill="#000" opacity={0.18} />
      {/* tail: feathered */}
      <g transform={`translate(${sit ? -120 : -150} ${sit ? -40 : -190}) rotate(${(sit ? 70 : 20) + Math.sin(tail) * 22})`}>
        <path d="M0,0 C-30,-20 -80,-10 -120,30 C-80,10 -40,20 0,22 Z" fill="url(#a-gold)" />
        <path d="M-20,8 C-50,0 -80,10 -110,34" stroke="#f2c88a" strokeWidth={6} fill="none" opacity={0.6} />
      </g>
      {sit ? (
        <g>
          {/* haunch + sitting body angled up */}
          <ellipse cx={-80} cy={-70} rx={95} ry={75} fill="url(#a-gold)" />
          <path d="M-150,-60 C-140,-190 20,-280 90,-250 C130,-230 120,-120 70,-60 L-60,-20 Z" fill="url(#a-gold)" />
          <path d="M40,-200 C70,-150 70,-90 50,-20 L80,-20 C100,-90 100,-170 70,-220 Z" fill="#f2c88a" opacity={0.5} />
          <path d="M40,-80 L36,0 L64,0 L70,-80 Z" fill="url(#a-goldD)" /><ellipse cx={60} cy={0} rx={20} ry={9} fill="#9a6232" />
          <path d="M80,-80 L82,0 L108,0 L104,-80 Z" fill="url(#a-gold)" /><ellipse cx={102} cy={0} rx={20} ry={9} fill="#9a6232" />
          <ellipse cx={-110} cy={-8} rx={60} ry={14} fill="#a86c34" />
        </g>
      ) : (
        <g transform={`translate(0 ${moving ? Math.abs(Math.sin(w)) * -8 : 0})`}>
          {leg(-110, Math.PI, false)}{leg(80, 0, true)}
          <path d={`M-170,-150 C-170,-230 -60,-${236 + breath * 6} 60,-226 C120,-222 150,-190 140,-140 C130,-100 60,-96 0,-98 C-80,-96 -160,-90 -170,-150 Z`} fill="url(#a-gold)" />
          <path d="M-150,-110 C-100,-90 60,-92 130,-112" stroke="#f2c88a" strokeWidth={10} fill="none" opacity={0.5} />
          {leg(-140, Math.PI * 0.2, false)}{leg(110, Math.PI * 1.2, true)}
        </g>
      )}
      {/* head + neck */}
      <g transform={`translate(${sit ? 90 : 120} ${sit ? -240 : -210}) rotate(${look})`}>
        <path d="M-60,40 C-50,-20 -10,-60 30,-62 L40,10 Z" fill="url(#a-gold)" />
        <path d="M-10,-40 C10,-90 80,-96 110,-60 C130,-40 160,-30 170,-6 C176,10 160,22 140,22 C110,22 60,30 30,30 C0,28 -20,0 -10,-40 Z" fill="url(#a-gold)" />
        {/* lower jaw opens when barking */}
        <g transform={`rotate(${mouth * 22} 60 18)`}>
          <path d="M60,16 C100,20 140,22 160,16 C150,36 110,42 70,34 Z" fill="#c8884a" />
          {mouth > 0.1 ? <path d="M70,18 C110,24 140,24 156,18 L150,28 C120,32 90,30 72,26 Z" fill="#7a2a2a" /> : null}
        </g>
        <path d="M70,-14 C110,-18 150,-14 168,-6" stroke="#a86c34" strokeWidth={3} fill="none" opacity={0.6} />
        <ellipse cx={168} cy={-6} rx={12} ry={10} fill="#2a1a14" />
        {/* eye: dark brown, natural */}
        <ellipse cx={80} cy={-40} rx={10} ry={9} fill="#2a160c" />
        <circle cx={83} cy={-43} r={3} fill="#fff" opacity={0.85} />
        <path d="M66,-52 C76,-58 90,-56 96,-50" stroke="#b07038" strokeWidth={4} fill="none" />
        {/* floppy ear */}
        <path d="M10,-60 C-30,-50 -40,10 -20,50 C0,60 20,40 24,10 C30,-20 30,-50 10,-60 Z" fill="url(#a-goldD)" />
        <path d="M0,-40 C-14,-10 -14,20 -6,40" stroke="#e8b068" strokeWidth={5} fill="none" opacity={0.5} />
      </g>
    </g>
  );
};

/**
 * African elephant in profile facing right. Feet at (x,y); s scale (s=1 → ~620px long, ~520px tall).
 * walk = phase; trunk = curl 0..1 (0 hanging, 1 raised/curled toward something in front); ear = flap phase.
 */
export const Elephant: React.FC<{ x: number; y: number; s?: number; walk?: number; trunk?: number; ear?: number; flip?: boolean; calf?: boolean }> = ({ x, y, s = 1, walk, trunk = 0, ear = 0, flip, calf }) => {
  const w = walk ?? 0, moving = walk !== undefined;
  const leg = (bx: number, ph: number, front: boolean) => {
    const a = moving ? Math.sin(w + ph) * 12 : 0;
    return (
      <g transform={`translate(${bx} -250) rotate(${a})`}>
        <path d={`M-48,0 L48,0 L${front ? 42 : 44},250 L${front ? -42 : -40},250 Z`} fill="url(#a-ele)" />
        <path d="M-44,236 L44,236 L46,250 L-46,250 Z" fill="#4a4540" />
        {[-24, 0, 24].map((t, i) => <ellipse key={i} cx={t} cy={248} rx={9} ry={5} fill="#c8c0b4" />)}
      </g>
    );
  };
  const tc = clamp(trunk);
  const sw = moving ? Math.sin(w * 0.5) * 8 : Math.sin(ear * 0.5) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})${calf ? " scale(0.5)" : ""}`}>
      <ellipse cx={0} cy={6} rx={330} ry={24} fill="#000" opacity={0.18} />
      {leg(-190, Math.PI, false)}{leg(150, 0, true)}
      {/* body */}
      <path d="M-300,-300 C-310,-470 -120,-540 60,-520 C200,-505 270,-440 270,-330 C270,-260 220,-230 150,-230 L-220,-230 C-280,-230 -300,-260 -300,-300 Z" fill="url(#a-ele)" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-260 + i * 55},-300 q10,30 0,60`} stroke="#4a4540" strokeWidth={3} fill="none" opacity={0.35} />)}
      <path d="M-300,-320 C-330,-300 -330,-240 -320,-200" stroke="#5a5550" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M-322,-204 l-8,20 l14,-4 Z" fill="#2a2520" />
      {leg(-150, Math.PI * 0.15, false)}{leg(200, Math.PI * 1.15, true)}
      {/* head */}
      <g transform="translate(250 -400)">
        <path d="M-60,-60 C-20,-140 120,-140 160,-60 C190,0 170,80 120,110 L30,110 C-30,80 -70,10 -60,-60 Z" fill="url(#a-ele)" />
        {/* trunk: hangs down, curls forward with tc */}
        <path d={`M130,60 C${150 + tc * 40},${160 - tc * 60} ${150 + tc * 120},${260 - tc * 200} ${120 + tc * 200},${330 - tc * 330 + sw}`} stroke="url(#a-ele)" strokeWidth={56 - tc * 10} fill="none" strokeLinecap="round" />
        {Array.from({ length: 7 }).map((_, i) => { const u = 0.15 + i * 0.12; const px = 130 + (150 + tc * 120 - 130) * u * 1.4, py = 60 + (260 - tc * 200 - 60) * u * 1.2; return <path key={i} d={`M${px - 18},${py} q18,6 36,0`} stroke="#4a4540" strokeWidth={3} fill="none" opacity={0.45} />; })}
        {/* tusk */}
        <path d="M110,90 C140,140 190,150 220,130 C190,140 150,120 130,84 Z" fill="#efe6d2" />
        <ellipse cx={80} cy={-20} rx={8} ry={7} fill="#1a1612" />
        <path d="M66,-34 q14,-8 28,0" stroke="#3a3530" strokeWidth={3} fill="none" />
        {/* big ear */}
        <g transform={`rotate(${Math.sin(ear) * 10} 0 -40)`}>
          <path d="M10,-100 C-90,-120 -170,-40 -150,80 C-140,160 -60,200 0,150 C30,120 40,40 30,-40 Z" fill="#7a7570" />
          <path d="M0,-80 C-80,-90 -140,-30 -130,70" stroke="#5a5550" strokeWidth={4} fill="none" opacity={0.6} />
        </g>
      </g>
    </g>
  );
};

/**
 * The decoded meaning of an animal's signal (FICTIONAL ability). A clean label with a thin leader line from
 * (ax, ay) — the animal — to the tag at (x, y). k = appear 0..1. Text in quotes, uppercase.
 */
export const Decoded: React.FC<{ x: number; y: number; text: string; k: number; ax?: number; ay?: number; c?: string; w?: number; small?: string }> = ({ x, y, text, k, ax, ay, c = "#7fe8ff", w, small = "DECODED SIGNAL · FICTIONAL" }) => {
  if (k <= 0) return null;
  const kk = ease(clamp(k));
  const W = w ?? Math.max(360, text.length * 30 + 80);
  const shown = text.slice(0, Math.ceil(text.length * clamp(k * 1.6)));
  return (
    <g opacity={kk}>
      {ax !== undefined && ay !== undefined ? <><line x1={ax} y1={ay} x2={x} y2={y + 50} stroke={c} strokeWidth={2.5} strokeDasharray="6 8" opacity={0.8} /><circle cx={ax} cy={ay} r={8} fill={c} /></> : null}
      <g transform={`translate(${x} ${y}) scale(${0.9 + 0.1 * kk})`}>
        <rect x={-W / 2} y={-20} width={W} height={112} rx={16} fill="rgba(6,14,24,0.78)" stroke={c} strokeWidth={2.5} />
        <rect x={-W / 2} y={-20} width={10} height={112} rx={4} fill={c} />
        <text x={0} y={12} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={20} letterSpacing={4} fill={c} opacity={0.9}>{small}</text>
        <text x={0} y={66} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={42} fill="#ffffff">“{shown}”</text>
      </g>
    </g>
  );
};

/** Airborne sound arcs leaving (x,y) toward angle dir (deg); for barks, calls, howls, meows. */
export const SoundArcs: React.FC<{ x: number; y: number; f: number; dir?: number; k?: number; c?: string; spread?: number; n?: number; speed?: number }> = ({ x, y, f, dir = 0, k = 1, c = "#ffffff", spread = 50, n = 4, speed = 1 }) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${dir})`} opacity={clamp(k)}>
      {Array.from({ length: n }).map((_, i) => {
        const u = ((f * 0.04 * speed + i / n) % 1), r = 30 + u * 260;
        const a = (spread * Math.PI) / 180;
        return <path key={i} d={`M${Math.cos(-a) * r},${Math.sin(-a) * r} A${r},${r} 0 0 1 ${Math.cos(a) * r},${Math.sin(a) * r}`} stroke={c} strokeWidth={5 - 3 * u} fill="none" opacity={0.75 * (1 - u)} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Low-frequency rumble: slow wide rings along the ground (elephants), or through water (c, flat). */
export const Rumble: React.FC<{ x: number; y: number; f: number; k?: number; c?: string; flat?: number; maxR?: number }> = ({ x, y, f, k = 1, c = "#ffd98a", flat = 0.25, maxR = 900 }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)}>
      {[0, 1, 2, 3].map((i) => {
        const u = ((f * 0.012 + i / 4) % 1);
        return <ellipse key={i} cx={x} cy={y} rx={40 + u * maxR} ry={(40 + u * maxR) * flat} fill="none" stroke={c} strokeWidth={4} opacity={0.6 * (1 - u)} strokeDasharray="18 10" />;
      })}
    </g>
  );
};

/** Understanding wave between two points (animal → person): a travelling glowing sine ribbon. */
export const Link: React.FC<{ a: { x: number; y: number }; b: { x: number; y: number }; f: number; k?: number; c?: string }> = ({ a, b, f, k = 1, c = "#7fe8ff" }) => {
  if (k <= 0) return null;
  const n = 40, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  let d = "";
  for (let i = 0; i <= n; i++) {
    const u = i / n, amp = Math.sin(u * Math.PI) * 26 * Math.sin(u * 14 - f * 0.4);
    d += `${i ? "L" : "M"}${a.x + dx * u + nx * amp},${a.y + dy * u + ny * amp}`;
  }
  const p = (f * 0.03) % 1;
  return (
    <g opacity={clamp(k)}>
      <path d={d} stroke={c} strokeWidth={10} opacity={0.18} fill="none" />
      <path d={d} stroke={c} strokeWidth={3} opacity={0.9} fill="none" />
      <circle cx={a.x + dx * p} cy={a.y + dy * p} r={9} fill="#fff" />
    </g>
  );
};
