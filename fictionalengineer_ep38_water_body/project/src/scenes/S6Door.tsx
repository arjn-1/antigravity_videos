// S6 THE MOST DIFFICULT TRANSFORMATION — a heavy shutter door slams with Mira on the other side; Elias, exhausted,
// concentrates; the transformation stutters; he flows under the door and spreads into separate streams; he pulls them back
// together in slow motion and rebuilds himself; deep breath; Mira is relieved.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { ramp } from "../styles/ep38/kit";
import { Body } from "../styles/ep38/mat";
import { Vignette } from "../styles/ep38/time";
import { Drop, Liquid, LiquidDefs, Ripples, Stream, clamp, hash, lerp, sm } from "../styles/ep38/water";

const W = 1080, H = 1920;
const FLOOR = 1600, DX = 560, GAP = 46;
const Corridor: React.FC<{ tone?: string }> = ({ tone = "#1a2230" }) => (
  <g>
    <rect width={W} height={H} fill={tone} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={0} y={200 + i * 230} width={W} height={4} fill="#253045" />)}
    {[180, 540, 900].map((x, i) => <g key={i}><rect x={x - 70} y={120} width={140} height={22} rx={6} fill="#e6f2ff" /><path d={`M${x - 70},142 L${x - 220},700 L${x + 220},700 L${x + 70},142 Z`} fill="#e6f2ff" opacity={0.05} /></g>)}
    <rect y={FLOOR} width={W} height={H - FLOOR} fill="#2a3446" />
    <rect y={FLOOR} width={W} height={6} fill="#56657d" />
    <rect y={FLOOR + 6} width={W} height={200} fill="#8fb8d8" opacity={0.06} />
  </g>
);
// heavy shutter door, side-on, closing downward to a gap
const Door: React.FC<{ close: number }> = ({ close }) => {
  const bottom = lerp(700, FLOOR - GAP, close);
  return (
    <g>
      <rect x={DX - 70} y={240} width={140} height={bottom - 240} fill="#4a5566" stroke="#1a2028" strokeWidth={8} />
      {Array.from({ length: Math.floor((bottom - 260) / 40) }, (_, i) => <rect key={i} x={DX - 70} y={260 + i * 40} width={140} height={6} fill="#2e3846" />)}
      <rect x={DX - 84} y={bottom - 20} width={168} height={20} fill="#2a3240" />
      <rect x={DX - 90} y={200} width={180} height={50} fill="#353f4e" />
      <path d={`M${DX - 70},300 L${DX + 70},380 M${DX - 70},380 L${DX + 70},300`} stroke="#f2c94c" strokeWidth={8} opacity={0.5} />
    </g>
  );
};

export const S6Door: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const A1 = 52, B1 = 96, C1 = 206, D1 = 304;
  const close = sm(ramp(f, 4, 34));
  const slam = f >= 34 && f < 44 ? Math.sin(f * 2.4) * (44 - f) * 1.4 : 0;
  // C: struggling transformation + flow under the door + dispersal
  const c = f - B1;
  const wv = clamp(sm(ramp(c, 0, 40)) - 0.15 * Math.max(0, Math.sin(c * 0.35)) * (c < 40 ? 1 : 0));
  const col = sm(ramp(c, 34, 60));
  const flow = sm(ramp(c, 56, 100));
  const ex = 260;
  const head = lerp(ex + 60, 820, flow), tail = lerp(ex - 60, 640, sm(ramp(c, 70, 108)));
  // D: other side, streams spread, then gather
  const d = f - C1;
  const spread = sm(ramp(d, 0, 24)) * (1 - sm(ramp(d, 30, 70)));
  const rise = sm(ramp(d, 60, 86)), skin = sm(ramp(d, 82, 98));
  const RX = 800;
  const branches = 5;
  return (
    <AbsoluteFill style={{ background: "#0a0f18" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><LiquidDefs id="s6lq" lx={540} ly={300} blur={10} /></defs>
        {f < A1 ? (
          <g transform={`translate(0 ${slam})`}>
            <Corridor />
            {/* Mira on the far side, seen as the door comes down */}
            <Body who="mira" f={f} x={820} y={FLOOR} s={0.82} expr="worried" look={[-0.8, 0]} faceTurn={0.4} id="s6m" pose={{ la: lerp(14, 60, close), lb: 30 }} />
            <Door close={close} />
            <Body who="elias" f={f} x={260} y={FLOOR} s={0.86} expr={close > 0.8 ? "frightened" : "worried"} look={[0.8, 0]} faceTurn={0.4} id="s6e" pose={{ ra: lerp(14, 70, close), rb: 10 }} />
          </g>
        ) : f < B1 ? (
          <g>
            <Corridor tone="#141b27" />
            <CelFace who="elias" f={f} x={540} y={880} s={1.5} expr="determined" expr2="exhausted" mix={0.35 + 0.15 * Math.sin(f * 0.3)} sweat={0.8} look={[0.4, 0.7]} turn={0.25} id="s6c" light="#bfe4ff" />
          </g>
        ) : f < C1 ? (
          <g>
            <Corridor />
            {col < 0.98 ? <g opacity={1 - col * 0.9}><Body who="elias" f={f} x={ex} y={FLOOR} s={0.86} from="human" to="water" wave={wv} id="s6b" pose={{ squash: lerp(1, 0.25, col), la: lerp(14, 40, col), ra: lerp(14, 40, col) }} expr="exhausted" mood="tired" /></g> : null}
            <Liquid id="s6lq">
              {col > 0.02 ? <Stream pts={Array.from({ length: 26 }, (_, i) => [lerp(tail, head, i / 25), FLOOR - 8] as [number, number])} r={(i, n) => { const x = lerp(tail, head, i / (n - 1)); return (16 + 40 * col * Math.sin(Math.PI * (i + 0.5) / n)) * (Math.abs(x - DX) < 80 ? 0.45 : 1); }} f={f} wob={4} /> : null}
            </Liquid>
            <Door close={1} />
            <text x={540} y={300} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill="#cfe6ff" opacity={sm(ramp(c, 6, 16)) * (1 - sm(ramp(c, 60, 70)))}>{`ENERGY ${Math.round(lerp(34, 21, sm(ramp(c, 0, 50))))}%`}</text>
          </g>
        ) : f < D1 ? (
          <g>
            <Corridor tone="#16202c" />
            <Body who="mira" f={f} x={960} y={FLOOR} s={0.82} expr={rise > 0.5 ? "happy" : "worried"} look={[-0.9, 0.3]} faceTurn={0.5} id="s6m2" pose={{ la: 30, lb: 40 }} />
            {/* separate streams fan out across the floor, then he pulls them back together */}
            <Liquid id="s6lq">
              {Array.from({ length: branches }, (_, b) => {
                const ang = (b - (branches - 1) / 2) * 0.55;
                const len = 80 + 340 * spread;
                const pts: [number, number][] = Array.from({ length: 12 }, (_, i) => { const t = i / 11; return [RX - 220 + Math.cos(ang) * len * t + 220 * (1 - spread) * t, FLOOR - 10 + Math.sin(ang) * len * t * 0.35]; });
                return rise < 0.9 ? <Stream key={b} pts={pts} r={(i, n) => (12 + 10 * (1 - i / n)) * (1 - rise)} f={f + b * 9} wob={4} /> : null;
              })}
              <ellipse cx={RX} cy={FLOOR - 10} rx={(40 + 140 * (1 - spread)) * (1 - rise * 0.6)} ry={22 + 10 * (1 - spread)} fill="#fff" />
            </Liquid>
            <Ripples x={RX} y={FLOOR - 4} t={d - 34} sx={1.8} sy={0.12} />
            {rise > 0.01 ? <g>
              <mask id="s6-rise" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}><rect x={0} y={FLOOR - 880 * rise - 60} width={W} height={H} fill="#fff" /></mask>
              <g mask="url(#s6-rise)"><Body who="elias" f={f} x={RX} y={FLOOR} s={0.86} from="water" to="human" wave={skin} src={[0, -10]} id="s6r" expr="exhausted" mood="tired" look={[0.8, 0]} faceTurn={0.4} /></g>
            </g> : null}
            <g opacity={0.9}><Door close={1} /></g>
            {Array.from({ length: 8 }, (_, i) => { const t = clamp((d - 34 - i * 3) / 30); return t > 0 && t < 1 ? <Drop key={i} x={lerp(RX - 300 + i * 70, RX, sm(t))} y={FLOOR - 20 - Math.sin(t * Math.PI) * 60} r={8} /> : null; })}
          </g>
        ) : (
          <g>
            <Corridor tone="#141b27" />
            <CelFace who="elias" f={f} x={290} y={820} s={0.78} expr="exhausted" expr2="happy" mix={sm(ramp(f, D1 + 30, D1 + 60))} look={[0.6, 0]} turn={0.4} id="s6ef" light="#bfe4ff" />
            <CelFace who="mira" f={f} x={800} y={860} s={0.76} expr="worried" expr2="happy" mix={sm(ramp(f, D1 + 10, D1 + 34))} look={[-0.6, 0]} turn={0.4} id="s6mf" light="#ffd38a" />
            {/* deep breath */}
            {[0].map((k) => { const t = clamp((f - D1 - 4) / 40); return <ellipse key={k} cx={420 + t * 80} cy={960 - t * 30} rx={20 + t * 50} ry={12 + t * 20} fill="#ffffff" opacity={0.25 * Math.sin(t * Math.PI)} />; })}
          </g>
        )}
        <Vignette k={0.45} />
      </svg>
    </AbsoluteFill>
  );
};
