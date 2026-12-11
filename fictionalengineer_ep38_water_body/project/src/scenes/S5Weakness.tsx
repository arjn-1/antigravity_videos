// S5 THE DEADLY WEAKNESS — a sun-baked rooftop: his water body flows, steams and shrinks, and he pulls it back together;
// Notepad doodle (style 05): HEAT → EVAPORATION, COLD → FREEZING; a freezing night: an icy skin creeps over his water hand and
// stiffens it; he forces himself back to human, exhausted.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { WaterHand } from "../components/whand";
import { ramp } from "../styles/ep38/kit";
import { Body } from "../styles/ep38/mat";
import { Vignette } from "../styles/ep38/time";
import { Drop, Liquid, LiquidDefs, NP, NotepadPage, PG, PenText, Stream, arrowPts, clamp, ellipsePts, hash, lerp, polyPts, sm } from "../styles/ep38/water";

const W = 1080, H = 1920;
const Rooftop: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs>
      <linearGradient id="s5-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9a3c" /><stop offset="0.5" stopColor="#ffc76a" /><stop offset="1" stopColor="#ffe6b0" /></linearGradient>
      <radialGradient id="s5-sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fffbe6" /><stop offset="0.4" stopColor="#ffe08a" stopOpacity={0.9} /><stop offset="1" stopColor="#ffb347" stopOpacity={0} /></radialGradient>
      <filter id="s5-heat" filterUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}><feTurbulence type="turbulence" baseFrequency="0.01 0.05" numOctaves={2} seed={Math.floor(f / 2) % 7} /><feDisplacementMap in="SourceGraphic" scale={14} xChannelSelector="R" yChannelSelector="G" /></filter>
    </defs>
    <rect width={W} height={H} fill="url(#s5-sky)" />
    <circle cx={800} cy={360} r={420} fill="url(#s5-sun)" />
    <circle cx={800} cy={360} r={110} fill="#fffbe6" />
    <g filter="url(#s5-heat)">
      {[[0, 880, 220, 520], [240, 760, 180, 640], [440, 900, 260, 500], [720, 820, 200, 580], [940, 940, 200, 460]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill="#c9824a" opacity={0.55} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={x + 20 + (k % 3) * 60} y={y + 30 + Math.floor(k / 3) * 80} width={30} height={40} fill="#ffe1a8" opacity={0.5} />)}</g>)}
    </g>
    <rect y={1380} width={W} height={540} fill="#b9a089" />
    <rect y={1380} width={W} height={14} fill="#8a7462" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={0} y={1440 + i * 80} width={W} height={3} fill="#9d8670" />)}
    <rect x={60} y={1300} width={160} height={90} fill="#8f8f96" /><rect x={70} y={1310} width={140} height={10} fill="#b5b5bc" />
  </g>
);
const Frozen: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs><linearGradient id="s5-ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1a2e" /><stop offset="0.6" stopColor="#1f3d5e" /><stop offset="1" stopColor="#6d9cc2" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#s5-ice)" />
    {Array.from({ length: 90 }, (_, i) => { const x = (hash(i * 3.3) * W + f * (1 + hash(i) * 2)) % W, y = (hash(i * 7.1) * H + f * (2 + hash(i * 2) * 3)) % H; return <circle key={i} cx={x} cy={y} r={2 + hash(i * 5) * 4} fill="#ffffff" opacity={0.7} />; })}
    <path d="M0,1500 Q270,1450 540,1500 T1080,1480 V1920 H0 Z" fill="#e6f3ff" />
    <path d="M0,1520 Q270,1480 540,1520 T1080,1500" fill="none" stroke="#bcd8ef" strokeWidth={10} />
  </g>
);

export const S5Weakness: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const A1 = 172, B1 = 236, C1 = 352;
  // A: rooftop
  const wv = sm(ramp(f, 4, 30)), col = sm(ramp(f, 30, 56));
  const flow = sm(ramp(f, 54, 130));
  const evap = sm(ramp(f, 80, 150)); // volume lost
  const gather = sm(ramp(f, 140, 168));
  const head = lerp(420, 900, flow), tail = lerp(240, 500, flow);
  const cx = (head + tail) / 2;
  const pts: [number, number][] = Array.from({ length: 24 }, (_, i) => { const x = lerp(lerp(tail, cx, gather), lerp(head, cx, gather), i / 23); return [x, 1460]; });
  const r = (i: number, n: number) => (22 + 56 * col * Math.sin(Math.PI * (i + 0.5) / n)) * (1 - evap * 0.45) * (1 + gather * 0.5) * (1 - (hash(i * 3 + Math.floor(f / 4)) > 0.86 ? evap * 0.6 : 0));
  // B: notepad
  const b = f - A1;
  const pen = (a: number, d: number) => clamp((b - a) / d);
  // C: freezing hand
  const c = f - B1;
  const frost = sm(ramp(c, 10, 70));
  const stiff = 1 - frost * 0.85;
  const curl = [0.3, 0.5, 0.55, 0.6, 0.7].map((k, i) => k * (0.4 + 0.6 * Math.max(0, Math.sin(c * 0.25 * stiff + i))) * (1 - frost * 0.4) + frost * 0.2);
  const shake = frost > 0.4 ? Math.sin(c * 2.3) * 4 * frost : 0;
  // D
  const d = f - C1;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><LiquidDefs id="s5lq" lx={800} ly={360} blur={10} color="#3aa6dc" /><LiquidDefs id="s5lc" lx={300} ly={600} blur={8} color="#9fd4f0" op={0.75} /></defs>
        {f < A1 ? (
          <g>
            <Rooftop f={f} />
            {col < 0.98 ? <g opacity={1 - col * 0.9}><Body who="elias" f={f} x={330} y={1470} s={0.8} from="human" to="water" wave={wv} id="s5b" pose={{ squash: lerp(1, 0.25, col), la: 14, ra: 14 }} expr="determined" mood="determined" /></g> : null}
            <Liquid id="s5lq">{col > 0.02 ? <Stream pts={pts} r={r} f={f} wob={3} /> : null}</Liquid>
            {/* evaporation: droplets lift off and fade into steam */}
            {Array.from({ length: 24 }, (_, i) => {
              const life = 50, t = (f - 70 + i * 7) % life; if (f < 70 + i * 0.5 || flow < 0.1) return null;
              const x = lerp(tail, head, hash(i * 3.7)) + Math.sin(t * 0.2 + i) * 14, y = 1440 - t * 6;
              const k = t / life;
              return <g key={i}><circle cx={x} cy={y} r={7 * (1 - k)} fill="#bfe8ff" opacity={1 - k} /><path d={`M${x},${y - 10} q-14,-30 0,-60 q14,-30 0,-60`} stroke="#ffffff" strokeWidth={10 * (1 - k)} fill="none" opacity={0.45 * k} /></g>;
            })}
            <text x={540} y={260} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={60} fill="#7a2a0a" opacity={sm(ramp(f, 90, 104))}>{`ROOF ${Math.round(lerp(38, 62, sm(ramp(f, 90, 160))))}°C`}</text>
            <text x={540} y={330} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={38} fill="#7a2a0a" opacity={sm(ramp(f, 110, 124))}>{`VOLUME ${Math.round(100 - evap * 22)}%`}</text>
          </g>
        ) : f < B1 ? (
          <g>
            <NotepadPage>
              <PenText x={540} y={250} t="water's weak spots" f={f} size={60} c={NP.blue} />
              {/* heat column */}
              <path d={PG(ellipsePts(300, 520, 70, 70), 3)} stroke={NP.red} strokeWidth={5} fill="none" opacity={pen(0, 8)} />
              {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <path key={i} d={PG(polyPts([[300 + Math.cos(a) * 90, 520 + Math.sin(a) * 90], [300 + Math.cos(a) * 130, 520 + Math.sin(a) * 130]]), i + 5, 1)} stroke={NP.red} strokeWidth={5} fill="none" opacity={pen(4 + i, 2)} />; })}
              <PenText x={300} y={720} t="HEAT" f={f} c={NP.red} size={64} />
              <path d={PG(polyPts([[220, 940], [260, 900], [300, 940], [340, 900], [380, 940]]), 9)} stroke={NP.blue} strokeWidth={5} fill="none" opacity={pen(12, 6)} />
              {arrowPts(300, 900, 300, 790).map((pp, i) => <path key={i} d={PG(pp, 30 + i, 1)} stroke={NP.blue} strokeWidth={5} fill="none" opacity={pen(16, 4)} />)}
              <path d={PG(polyPts([[300, 980], [330, 1040], [300, 1070], [270, 1040], [300, 980]], 8), 12)} stroke={NP.blue} strokeWidth={5} fill="none" opacity={pen(10, 4)} />
              <PenText x={300} y={1160} t="evaporation" f={f} size={50} />
              <PenText x={300} y={1220} t="(you shrink!)" f={f} size={40} c={NP.red} />
              {/* cold column */}
              <path d={PG(polyPts([[780, 440], [780, 600]]), 21) + PG(polyPts([[710, 480], [850, 560]]), 22) + PG(polyPts([[850, 480], [710, 560]]), 23)} stroke={NP.blue} strokeWidth={5} fill="none" opacity={pen(24, 6)} />
              <PenText x={780} y={720} t="COLD" f={f} c={NP.blue} size={64} />
              <path d={PG(polyPts([[700, 900], [860, 900], [860, 1060], [700, 1060], [700, 900]], 10), 26)} stroke={NP.blue} strokeWidth={5} fill="none" opacity={pen(30, 6)} />
              <path d={PG(polyPts([[720, 930], [790, 980], [760, 1040]]), 27) + PG(polyPts([[840, 920], [800, 980]]), 28)} stroke={NP.red} strokeWidth={4} fill="none" opacity={pen(36, 4)} />
              <PenText x={780} y={1160} t="freezing" f={f} size={50} />
              <PenText x={780} y={1220} t="(you stiffen!)" f={f} size={40} c={NP.red} />
              <path d={PG(polyPts([[540, 420], [540, 1260]]), 40)} stroke={NP.blue} strokeWidth={3} fill="none" opacity={0.5 * pen(2, 10)} />
            </NotepadPage>
          </g>
        ) : f < C1 ? (
          <g transform={`translate(${shake} 0)`}>
            <Frozen f={f} />
            <WaterHand x={560} y={1420} s={1.9} rot={-4} curl={curl} f={f} id="s5h" wave={1} frost={frost} sleeve="#1d5a5c" />
            {/* ice crystals growing from the edges */}
            {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; const L = 120 * frost * (0.6 + hash(i) * 0.6); const x = 560 + Math.cos(a) * 280, y = 1000 + Math.sin(a) * 380; return <path key={i} d={`M${x},${y} l${Math.cos(a) * L},${Math.sin(a) * L} M${x + Math.cos(a) * L * 0.5},${y + Math.sin(a) * L * 0.5} l${Math.cos(a + 0.7) * L * 0.4},${Math.sin(a + 0.7) * L * 0.4} M${x + Math.cos(a) * L * 0.5},${y + Math.sin(a) * L * 0.5} l${Math.cos(a - 0.7) * L * 0.4},${Math.sin(a - 0.7) * L * 0.4}`} stroke="#ffffff" strokeWidth={4} opacity={0.6 * frost} />; })}
            <text x={540} y={300} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={60} fill="#dff4ff" opacity={sm(ramp(c, 20, 34))}>{`AIR ${Math.round(lerp(-2, -18, frost))}°C`}</text>
          </g>
        ) : (
          <g>
            <Frozen f={f} />
            <rect width={W} height={H} fill="#0b1a2e" opacity={0.4} />
            <CelFace who="elias" f={f} x={540} y={880} s={1.45} expr="exhausted" sweat={0.6} look={[0, 0.4]} turn={0.15} id="s5f" light="#bfe4ff" />
            {/* breath vapour */}
            {[0, 1].map((k) => { const t = ((d + k * 30) % 60) / 60; return <ellipse key={k} cx={560 + t * 120} cy={1060 - t * 60} rx={30 + t * 90} ry={18 + t * 40} fill="#ffffff" opacity={0.35 * (1 - t)} />; })}
            {/* the last frost melting off his collar */}
            {Array.from({ length: 6 }, (_, i) => <Drop key={i} x={380 + i * 70} y={1300 + ((d * 2 + i * 30) % 200)} r={8} op={0.6} />)}
          </g>
        )}
        <Vignette k={0.45} />
      </svg>
    </AbsoluteFill>
  );
};
