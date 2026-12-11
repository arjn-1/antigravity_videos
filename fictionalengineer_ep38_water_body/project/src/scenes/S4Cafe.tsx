// S4 THE HUMAN BODY HAS DISAPPEARED — a quiet café with Mira; his hand becomes a clear stream that curls around her finger;
// she's amazed; he turns fully to water and reforms beside her; he looks at his liquid hand; Flat vector (style 17) diagram:
// ONE BODY. TWO FORMS.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand, LOOK } from "../components/cel";
import { WaterHand } from "../components/whand";
import { ramp } from "../styles/ep38/kit";
import { Body } from "../styles/ep38/mat";
import { NightCity, Vignette } from "../styles/ep38/time";
import { Drop, FV, FVPerson, Liquid, LiquidDefs, Ripples, Stream, clamp, lerp, sm } from "../styles/ep38/water";

const W = 1080, H = 1920;
export const Cafe: React.FC<{ f: number; px?: number }> = ({ f, px = 0 }) => (
  <g>
    <rect width={W} height={H} fill="#2e211a" />
    <g transform={`translate(${px} 0)`}>
      {/* windows onto the evening street */}
      {[80, 620].map((x, i) => (
        <g key={i}>
          <clipPath id={`cafe-w${i}`}><rect x={x} y={260} width={420} height={720} rx={8} /></clipPath>
          <g clipPath={`url(#cafe-w${i})`}><g transform={`translate(${x - 300} -360) scale(1)`}><NightCity f={f} ground={1300} id={`cw${i}`} /></g></g>
          <rect x={x} y={260} width={420} height={720} rx={8} fill="none" stroke="#5a3e2c" strokeWidth={18} />
          <path d={`M${x + 210},260 V980 M${x},620 H${x + 420}`} stroke="#5a3e2c" strokeWidth={10} />
        </g>
      ))}
      {[260, 540, 820].map((x, i) => (
        <g key={i}>
          <line x1={x} y1={0} x2={x} y2={150} stroke="#111" strokeWidth={4} />
          <path d={`M${x - 60},200 Q${x},120 ${x + 60},200 Z`} fill="#c9a24a" />
          <ellipse cx={x} cy={210} rx={140} ry={90} fill="#ffd38a" opacity={0.12} />
        </g>
      ))}
    </g>
    <rect y={1040} width={W} height={880} fill="#3b2a20" />
    <rect y={1040} width={W} height={10} fill="#5e4330" />
  </g>
);

export const S4Cafe: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const A1 = 96, B1 = 150, C1 = 246, D1 = 300;
  const a = f;
  const wave = sm(ramp(a, 10, 40));
  const reach = sm(ramp(a, 40, 70));
  // Mira's fingertip in the scene
  const mf = { x: lerp(980, 640, reach), y: lerp(1420, 1330, reach) };
  const curl = sm(ramp(a, 62, 90));
  // C: wide — turn, collapse, flow, reform beside her
  const c = f - B1;
  const cw = sm(ramp(c, 0, 22)), col = sm(ramp(c, 18, 40)), flow = sm(ramp(c, 36, 66)), rise = sm(ramp(c, 60, 84)), skin = sm(ramp(c, 80, 96));
  return (
    <AbsoluteFill style={{ background: "#120c08" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><LiquidDefs id="s4lq" lx={500} ly={600} blur={9} color="#56b8e6" /></defs>
        {f < A1 ? (
          <g>
            <Cafe f={f} />
            <CelFace who="elias" f={f} x={300} y={720} s={0.95} expr={a < 50 ? "happy" : "curious"} look={[0.5, 0.6]} turn={0.4} id="s4e" light="#ffd38a" />
            <CelFace who="mira" f={f} x={790} y={740} s={0.92} expr={a < 40 ? "curious" : "amazed"} look={[-0.6, 0.6]} turn={0.4} id="s4m" light="#ffd38a" />
            {/* the table */}
            <rect x={-20} y={1200} width={W + 40} height={720} fill="#6b4a32" />
            <rect x={-20} y={1200} width={W + 40} height={22} fill="#8a6446" />
            <g transform="translate(860 1250)"><path d="M-46,-80 L46,-80 L38,40 L-38,40 Z" fill="#f4efe6" stroke="#2a2018" strokeWidth={4} /><rect x={-50} y={-96} width={100} height={20} rx={5} fill="#5a3e2c" /></g>
            <WaterHand x={430} y={1470} s={1.25} rot={70} f={f} id="s4h" wave={wave} split={0} sleeve="#1d5a5c" drip={false} />
            {/* the stream wraps around her fingertip */}
            {curl > 0.01 ? <Liquid id="s4lq">
              <Stream pts={Array.from({ length: 22 }, (_, i) => { const t = (i / 21) * curl; const ang = t * Math.PI * 2.2; const x = lerp(700, mf.x, Math.min(1, t * 3)) + Math.cos(ang) * 44 * Math.min(1, t * 2); const y = lerp(1340, mf.y, Math.min(1, t * 3)) + Math.sin(ang) * 30 * Math.min(1, t * 2); return [x, y]; })} r={14} f={f} wob={2} />
            </Liquid> : null}
            <g transform={`translate(${mf.x} ${mf.y}) rotate(-110) scale(0.9)`}><Hand x={0} y={0} s={1} curl={[0.6, 0, 0.7, 0.8, 0.8]} skin={LOOK.mira.skin} skinS={LOOK.mira.skinS} /></g>
            <g transform={`translate(${mf.x} ${mf.y}) rotate(-110) scale(0.9)`}><rect x={-100} y={120} width={200} height={700} rx={40} fill={LOOK.mira.jacket} stroke="#1e1a17" strokeWidth={6} /></g>
          </g>
        ) : f < B1 ? (
          <g>
            <Cafe f={f} px={-60} />
            <rect width={W} height={H} fill="#000" opacity={0.25} />
            <CelFace who="mira" f={f} x={540} y={900} s={1.5} expr="amazed" expr2="happy" mix={sm(ramp(f, A1 + 24, A1 + 44))} look={[-0.3, 0.6]} turn={0.2} id="s4mc" light="#ffd38a" />
            {[[180, 1500, 16], [900, 1420, 12], [260, 400, 10]].map(([x, y, r], i) => <Drop key={i} x={x} y={y + ((f * 1.4 + i * 40) % 100)} r={r} op={0.7} />)}
          </g>
        ) : f < C1 ? (
          <g>
            <Cafe f={f} px={-30} />
            <rect x={0} y={1180} width={W} height={20} fill="#5e4330" />
            <Body who="mira" f={f} x={780} y={1820} s={0.78} expr="amazed" look={[-0.8, 0]} faceTurn={0.4} id="s4mb" pose={{ la: 20, ra: 12, lb: 40 }} />
            {col < 0.98 ? <g opacity={1 - col * 0.9}><Body who="elias" f={f} x={250} y={1820} s={0.8} from="human" to="water" wave={cw} id="s4eb" pose={{ squash: lerp(1, 0.25, col), la: lerp(12, 40, col), ra: lerp(12, 40, col) }} expr="happy" mood="happy" /></g> : null}
            <Liquid id="s4lq">
              {col > 0.02 && rise < 0.9 ? <Stream pts={Array.from({ length: 22 }, (_, i) => [lerp(lerp(180, 470, flow), lerp(330, 600, flow), i / 21), 1810] as [number, number])} r={(i, n) => (14 + 34 * col * Math.sin(Math.PI * (i + 0.5) / n)) * (1 - rise)} f={f} wob={3} /> : null}
            </Liquid>
            <Ripples x={540} y={1812} t={c - 60} sx={1.6} sy={0.12} />
            {rise > 0.01 ? <g>
              <mask id="s4-rise" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}><rect x={0} y={1820 - 820 * rise - 60} width={W} height={H} fill="#fff" /></mask>
              <g mask="url(#s4-rise)"><Body who="elias" f={f} x={540} y={1820} s={0.8} from="water" to="human" wave={skin} src={[0, -10]} id="s4r" expr="happy" mood="happy" look={[0.8, 0]} faceTurn={0.4} /></g>
            </g> : null}
          </g>
        ) : f < D1 ? (
          <g>
            <Cafe f={f} px={-80} />
            <rect width={W} height={H} fill="#000" opacity={0.3} />
            <CelFace who="elias" f={f} x={600} y={820} s={1.3} expr="curious" expr2="worried" mix={sm(ramp(f, C1 + 20, C1 + 44))} look={[-0.5, 0.7]} turn={0.3} id="s4ec" light="#8fd6ff" />
            <WaterHand x={330} y={1560} s={1.5} rot={25} f={f} id="s4h2" wave={1} sleeve="#1d5a5c" drip />
          </g>
        ) : (
          // Flat vector: one body, two forms
          (() => {
            const g = f - D1;
            const k = [sm(ramp(g, 4, 14)), sm(ramp(g, 12, 22)), sm(ramp(g, 20, 30)), sm(ramp(g, 28, 38))];
            return <g>
              <rect width={W} height={H} fill={FV.bg} />
              <circle cx={540} cy={980} r={500} fill={FV.halo} />
              <rect y={1240} width={W} height={H - 1240} fill={FV.table} />
              <rect y={1240} width={W} height={18} fill={FV.edge} />
              {[0, 1, 2, 3].map((i) => <g key={i} opacity={k[i]} transform={`translate(0 ${(1 - k[i]) * 40})`}>
                <FVPerson x={150 + i * 260} y={1230} s={0.78} liquid={[0, 0.5, 1, 0][i]} f={f} tint={i === 1 || i === 2 ? "water" : "human"} />
                {i < 3 ? <path d={`M${240 + i * 260},1000 h50 l-14,-14 M${290 + i * 260},1000 l-14,14`} stroke={FV.kettle} strokeWidth={10} strokeLinecap="round" fill="none" /> : null}
                <text x={150 + i * 260} y={1330} textAnchor="middle" fontFamily="Lilita One" fontSize={36} fill={FV.steam}>{["HUMAN", "CHANGING", "WATER", "HUMAN"][i]}</text>
              </g>)}
              <text x={540} y={420} textAnchor="middle" fontFamily="Lilita One" fontSize={96} fill="#ffffff" opacity={sm(ramp(g, 30, 42))}>ONE BODY.</text>
              <text x={540} y={530} textAnchor="middle" fontFamily="Lilita One" fontSize={96} fill={FV.kettle} opacity={sm(ramp(g, 36, 48))}>TWO FORMS.</text>
            </g>;
          })()
        )}
        <Vignette k={0.45} />
      </svg>
    </AbsoluteFill>
  );
};
