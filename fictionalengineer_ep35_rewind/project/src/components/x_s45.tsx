// Ep.35 helpers for S4 and S5 (urban sketch street, crossing, car, rain, phone, bus, café, clock).
import React from "react";
import { GOLD, INK, OneLine, P, Pt, Wash, InkLayer, hash, lerp, sk, skBox, scanHatch } from "../styles/ep35/kit";

const round = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

// ---------- the crossing street (camera looking along the zebra crossing) ----------
// Far kerb y≈1060, road to y≈1330, near kerb/pavement below. Buildings behind.
export const ROAD = { far: 1060, near: 1330 };
export const Buildings: React.FC<{ se: number; day?: boolean; dx?: number }> = ({ se, day = false, dx = 0 }) => {
  const blds = [[-60, 260, 200], [130, 420, 190], [310, 180, 230], [530, 360, 170], [690, 240, 220], [900, 400, 230]];
  return (
    <g transform={`translate(${dx} 0)`}>
      <Wash>
        <path d="M0,0 H1080 V700 H0 Z" fill={day ? "#7fb2dc" : "#2c3c66"} opacity={0.8} />
        {blds.map(([x, y, w], i) => <path key={i} d={`M${x},${y} H${x + w} V${ROAD.far} H${x} Z`} fill={day ? ["#d9a26a", "#c97b56", "#e2c07e", "#9fb07c", "#c98e6a", "#b9a28a"][i] : ["#4a4a6a", "#3a4060", "#55506a", "#40485e", "#4c4462", "#3c4a5c"][i]} opacity={0.85} />)}
      </Wash>
      <InkLayer>
        {blds.map(([x, y, w], i) => (
          <g key={i}>
            <path d={skBox(x, y, x + w, ROAD.far, i * 7 + se)} stroke={INK} strokeWidth={3} {...round} />
            {Array.from({ length: Math.floor((ROAD.far - y - 120) / 120) }, (_, r) => Array.from({ length: Math.floor((w - 30) / 60) }, (_, c) => {
              const wx = x + 22 + c * 60, wy = y + 40 + r * 120;
              const lit = hash(i * 31 + r * 7 + c) > (day ? 2 : 0.45);
              return <g key={`${r}-${c}`}>
                {lit ? <rect x={wx} y={wy} width={34} height={56} fill="#ffd77a" opacity={0.75} /> : null}
                <path d={skBox(wx, wy, wx + 34, wy + 56, i * 100 + r * 10 + c + se)} stroke={INK} strokeWidth={2} {...round} />
              </g>;
            }))}
          </g>
        ))}
      </InkLayer>
    </g>
  );
};
export const Street: React.FC<{ se: number; day?: boolean; zebra?: boolean; wet?: boolean }> = ({ se, day = false, zebra = true, wet = false }) => (
  <g>
    <Wash>
      <path d={`M0,${ROAD.far} H1080 V${ROAD.near} H0 Z`} fill={day ? "#8c8f96" : "#3a3f4c"} opacity={0.9} />
      <path d={`M0,${ROAD.near} H1080 V1920 H0 Z`} fill={day ? "#c9b89a" : "#545866"} opacity={0.8} />
      <path d={`M0,${ROAD.far - 40} H1080 V${ROAD.far} H0 Z`} fill={day ? "#c9b89a" : "#545866"} opacity={0.8} />
      {wet ? <path d={`M0,${ROAD.far + 20} H1080 V${ROAD.near - 10} H0 Z`} fill="#ffd77a" opacity={0.12} /> : null}
    </Wash>
    <InkLayer>
      <path d={sk([P(0, ROAD.far), P(1080, ROAD.far)], 3 + se)} stroke={INK} strokeWidth={3.5} {...round} />
      <path d={sk([P(0, ROAD.near), P(1080, ROAD.near)], 5 + se)} stroke={INK} strokeWidth={4} {...round} />
      <path d={sk([P(0, ROAD.near + 26), P(1080, ROAD.near + 26)], 7 + se)} stroke={INK} strokeWidth={2.4} {...round} />
      {zebra ? Array.from({ length: 6 }, (_, i) => {
        const y0 = ROAD.far + 12 + i * 46, y1 = y0 + 26;
        const k = (y0 - ROAD.far) / (ROAD.near - ROAD.far);
        const xl = lerp(470, 380, k), xr = lerp(610, 700, k);
        return <g key={i}><path d={`M${xl},${y0} H${xr} V${y1} H${xl} Z`} fill="#f4efe4" opacity={0.85} /><path d={skBox(xl, y0, xr, y1, i * 13 + se)} stroke={INK} strokeWidth={2} {...round} /></g>;
      }) : null}
      <path d={scanHatch([P(0, ROAD.near + 30), P(1080, ROAD.near + 30), P(1080, 1920), P(0, 1920)], 34, 20)} stroke={INK} strokeWidth={1.4} opacity={0.25} {...round} />
      {/* street lamp + traffic light */}
      <path d={sk([P(900, ROAD.far), P(900, 620), P(820, 590)], 11 + se)} stroke={INK} strokeWidth={5} {...round} />
      <path d={skBox(160, 760, 200, 880, 21 + se)} stroke={INK} strokeWidth={3} {...round} />
      <path d={sk([P(180, 880), P(180, ROAD.far)], 23 + se)} stroke={INK} strokeWidth={4} {...round} />
    </InkLayer>
    <circle cx={180} cy={790} r={12} fill={day ? "#7ac46a" : "#e04a3a"} />
    {!day ? <circle cx={820} cy={596} r={80} fill="#ffd77a" opacity={0.2} /> : null}
  </g>
);

// A car seen side-on, moving left; headlights to the left. x = front bumper, y = ground.
export const Car: React.FC<{ x: number; y: number; s?: number; se: number; lights?: number; col?: string; brake?: number }> = ({ x, y, s = 1, se, lights = 0, col = "#b8452e", brake = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${brake * -2.5})`}>
    {lights > 0 ? <path d="M0,-90 L-520,-170 L-520,10 Z" fill="#fff3c0" opacity={0.35 * lights} /> : null}
    <Wash><path d="M0,-40 L10,-110 L90,-130 L150,-200 L330,-205 L420,-130 L470,-120 L470,-40 Z" fill={col} opacity={0.95} /></Wash>
    <InkLayer>
      <path d={sk([P(0, -40), P(10, -110), P(90, -130), P(150, -200), P(330, -205), P(420, -130), P(470, -120), P(470, -40), P(0, -40)], 61 + se)} stroke={INK} strokeWidth={4} {...round} />
      <path d={sk([P(110, -128), P(165, -188), P(240, -190), P(240, -128), P(110, -128)], 63 + se)} stroke={INK} strokeWidth={3} {...round} />
      <path d={sk([P(255, -128), P(255, -190), P(320, -190), P(390, -128), P(255, -128)], 65 + se)} stroke={INK} strokeWidth={3} {...round} />
    </InkLayer>
    <path d="M110,-128 L165,-188 L240,-190 L240,-128 Z M255,-128 L255,-190 L320,-190 L390,-128 Z" fill="#cfe3f0" opacity={0.6} />
    {[90, 380].map((cx) => <g key={cx}><circle cx={cx} cy={-30} r={44} fill="#1d1c20" stroke={INK} strokeWidth={4} /><circle cx={cx} cy={-30} r={18} fill="#9a9aa0" /></g>)}
    <ellipse cx={8} cy={-92} rx={14} ry={10} fill="#fff8d8" opacity={0.6 + 0.4 * lights} />
    {brake > 0 ? <rect x={455} y={-110} width={16} height={16} fill="#ff3a2a" opacity={brake} /> : null}
  </g>
);
export const Rain: React.FC<{ f: number; n?: number; hold?: boolean; up?: boolean; op?: number }> = ({ f, n = 140, hold = false, op = 0.55 }) => (
  <g opacity={op}>
    {Array.from({ length: n }, (_, i) => {
      const t = hold ? 0.3 : f * 0.045;
      const x = hash(i * 3.1) * 1180 - 50;
      const y = ((hash(i * 7.7) + t * (0.8 + hash(i) * 0.4)) % 1) * 2000 - 40;
      return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 46} stroke="#dfe8f6" strokeWidth={2.2} strokeLinecap="round" />;
    })}
  </g>
);
export const Skid: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <g opacity={0.6}><path d={`M${x0},${y - 8} L${x1},${y - 8} M${x0 + 290},${y - 4} L${x1 + 290},${y - 4}`} stroke="#141414" strokeWidth={6} strokeLinecap="round" /></g>
);

// ---------- phone close-up ----------
export const Phone: React.FC<{ f: number; x?: number; y?: number; s?: number; msgs: { me: boolean; text: string; k: number }[]; typing?: string; typingK?: number; notif?: number; glow?: number }> = ({ x = 540, y = 820, s = 1, msgs, typing = "", typingK = 0, notif = 0, glow = 0 }) => {
  const w = 560, h = 1060;
  const shownType = typing.slice(0, Math.floor(typing.length * typingK));
  let yy = 260;
  return (
    <g transform={`translate(${x - (w / 2) * s} ${y - (h / 2) * s}) scale(${s})`}>
      {glow > 0 ? <rect x={-60} y={-60} width={w + 120} height={h + 120} rx={110} fill="#bfe0ff" opacity={0.25 * glow} /> : null}
      <rect x={0} y={0} width={w} height={h} rx={64} fill="#16171b" stroke={INK} strokeWidth={6} />
      <rect x={22} y={22} width={w - 44} height={h - 44} rx={46} fill="#f4f1ea" />
      <rect x={210} y={36} width={140} height={26} rx={13} fill="#16171b" />
      <rect x={22} y={80} width={w - 44} height={120} fill="#e6e1d6" />
      <circle cx={86} cy={140} r={34} fill="#7fa6cf" stroke={INK} strokeWidth={3} />
      <text x={86} y={152} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={32} fill="#fff">M</text>
      <text x={140} y={134} fontFamily="Montserrat" fontWeight={800} fontSize={32} fill="#1e1a17">Maya</text>
      <text x={140} y={170} fontFamily="Montserrat" fontWeight={600} fontSize={22} fill="#6a6258">online</text>
      {msgs.map((m, i) => {
        if (m.k <= 0.01) return null;
        const lines = wrap(m.text, 20);
        const bh = 30 + lines.length * 40;
        const bw = Math.min(420, 40 + Math.max(...lines.map((l) => l.length)) * 19);
        const bx = m.me ? w - 46 - bw : 46;
        const by = yy;
        yy += bh + 26;
        return (
          <g key={i} opacity={m.k} transform={`translate(0 ${(1 - m.k) * 30})`}>
            <rect x={bx} y={by} width={bw} height={bh} rx={26} fill={m.me ? "#e8b84a" : "#ffffff"} stroke={INK} strokeWidth={3} />
            {lines.map((l, j) => <text key={j} x={bx + 22} y={by + 48 + j * 40} fontFamily="Montserrat" fontWeight={700} fontSize={32} fill="#1e1a17">{l}</text>)}
          </g>
        );
      })}
      {/* input bar */}
      <rect x={40} y={h - 150} width={w - 80} height={84} rx={42} fill="#fff" stroke={INK} strokeWidth={3} />
      <text x={70} y={h - 96} fontFamily="Montserrat" fontWeight={600} fontSize={26} fill={shownType ? "#1e1a17" : "#9a9288"}>{shownType ? lastChars(shownType, 26) : "Message"}{shownType && typingK < 1 ? "|" : ""}</text>
      {notif > 0 ? (
        <g opacity={notif} transform={`translate(0 ${(1 - notif) * -60})`}>
          <rect x={40} y={90} width={w - 80} height={110} rx={28} fill="#ffffff" stroke={INK} strokeWidth={3} />
          <text x={70} y={138} fontFamily="Montserrat" fontWeight={800} fontSize={26} fill="#1e1a17">Maya</text>
          <text x={70} y={176} fontFamily="Montserrat" fontWeight={600} fontSize={24} fill="#3a3430">Same place tomorrow?</text>
        </g>
      ) : null}
    </g>
  );
};
const lastChars = (s: string, n: number) => (s.length > n ? "…" + s.slice(s.length - n) : s);
export const wrap = (t: string, n: number) => {
  const out: string[] = [];
  let cur = "";
  for (const w of t.split(" ")) { if ((cur + " " + w).trim().length > n) { out.push(cur.trim()); cur = w; } else cur += " " + w; }
  if (cur.trim()) out.push(cur.trim());
  return out;
};

// ---------- small "changes" vignettes ----------
export const Branch: React.FC<{ x: number; y: number; k: number; f: number; w?: number }> = ({ x, y, k, w = 420 }) => {
  // a golden one-line timeline that splits into two strands
  const main: Pt[] = Array.from({ length: 80 }, (_, i) => P(x - w / 2 + (i / 79) * w * 0.5, y + Math.sin(i * 0.15) * 6));
  const up: Pt[] = Array.from({ length: 80 }, (_, i) => P(x + (i / 79) * w * 0.5, y - (i / 79) ** 1.4 * 90));
  const dn: Pt[] = Array.from({ length: 80 }, (_, i) => P(x + (i / 79) * w * 0.5, y + (i / 79) ** 1.4 * 90));
  return (
    <g>
      <OneLine pts={main} b={Math.min(1, k * 2)} w={7} />
      {k > 0.5 ? <OneLine pts={up} b={(k - 0.5) * 2} w={6} op={0.45} c="#f2e6c4" /> : null}
      {k > 0.5 ? <OneLine pts={dn} b={(k - 0.5) * 2} w={7} c={GOLD} /> : null}
    </g>
  );
};
export const Bus: React.FC<{ x: number; y: number; num: string; se: number; col?: string }> = ({ x, y, num, se, col = "#d9a23a" }) => (
  <g transform={`translate(${x} ${y})`}>
    <Wash><path d="M0,-330 H760 V-40 H0 Z" fill={col} opacity={0.95} /></Wash>
    <InkLayer>
      <path d={skBox(0, -330, 760, -40, 81 + se)} stroke={INK} strokeWidth={4} {...round} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={skBox(110 + i * 125, -290, 210 + i * 125, -190, 90 + i + se)} stroke={INK} strokeWidth={3} {...round} />)}
    </InkLayer>
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={110 + i * 125} y={-290} width={100} height={100} fill="#cfe3f0" opacity={0.7} />)}
    <rect x={10} y={-310} width={80} height={60} fill="#1d1c20" />
    <text x={50} y={-266} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight={800} fontSize={40} fill="#ffcf5a">{num}</text>
    {[140, 620].map((cx) => <g key={cx}><circle cx={cx} cy={-30} r={50} fill="#1d1c20" stroke={INK} strokeWidth={4} /><circle cx={cx} cy={-30} r={20} fill="#9a9aa0" /></g>)}
  </g>
);
export const Clock: React.FC<{ x: number; y: number; r: number; h: number; m: number; se: number }> = ({ x, y, r, h, m, se }) => {
  const ha = ((h % 12) + m / 60) / 12 * Math.PI * 2, ma = (m / 60) * Math.PI * 2;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#f4efe4" />
      <InkLayer><path d={sk(Array.from({ length: 25 }, (_, i) => P(x + Math.cos((i / 24) * 6.283) * r, y + Math.sin((i / 24) * 6.283) * r)), 101 + se)} stroke={INK} strokeWidth={4} {...round} /></InkLayer>
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={x + Math.sin(a) * r * 0.8} y1={y - Math.cos(a) * r * 0.8} x2={x + Math.sin(a) * r * 0.92} y2={y - Math.cos(a) * r * 0.92} stroke={INK} strokeWidth={4} />; })}
      <line x1={x} y1={y} x2={x + Math.sin(ha) * r * 0.5} y2={y - Math.cos(ha) * r * 0.5} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + Math.sin(ma) * r * 0.78} y2={y - Math.cos(ma) * r * 0.78} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <circle cx={x} cy={y} r={8} fill={INK} />
    </g>
  );
};
