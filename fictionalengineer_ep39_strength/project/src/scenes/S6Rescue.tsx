// S6 A REAL TEST OF STRENGTH — a steel beam has fallen across a site access opening with a worker (unhurt) behind it;
// Marcus runs over (at ordinary speed), grips the beam's end at a solid point and raises it; the worker crawls out;
// close-up of his hands carrying the load; he sets it down on secure blocks; the worker is safe; Zoe arrives.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand, LOOK } from "../components/cel";
import { ramp } from "../styles/ep39/kit";
import { Body, handWorld, joints } from "../styles/ep39/mat";
import { Vignette } from "../styles/ep39/time";
import { Dust, HardHat, IBeam, Site, lerp, sm } from "../styles/ep39/strength";

const W = 1080, H = 1920;
const G = 1560;
const PIV = { x: 930, y: G - 150 }; // the beam's far end rests on rubble
const Opening: React.FC = () => (
  <g>
    <rect x={480} y={G - 560} width={600} height={560} fill="#7a7068" stroke="#4a423a" strokeWidth={8} />
    <rect x={560} y={G - 440} width={360} height={440} fill="#1c1a18" />
    <text x={740} y={G - 470} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#f2c94c">ACCESS 2</text>
    <rect x={880} y={G - 150} width={140} height={150} fill="#6a6258" /><rect x={900} y={G - 190} width={90} height={50} fill="#5a5248" />
  </g>
);
const Worker: React.FC<{ f: number; x: number; y: number; s: number; pose: any; expr: any; look?: [number, number] }> = ({ f, x, y, s, pose, expr, look }) => {
  const j = joints(pose, "worker");
  const lean = ((pose.lean ?? 0) * Math.PI) / 180;
  const hx = x + s * (j.head.x * Math.cos(lean) - (j.head.y - 92) * Math.sin(lean)), hy = y + s * (j.head.x * Math.sin(lean) + (j.head.y - 92) * Math.cos(lean));
  return (
    <g>
      <Body who="worker" f={f} x={x} y={y} s={s} id={`wk${Math.round(x)}`} expr={expr} look={look ?? [0.6, 0]} faceTurn={0.4} pose={pose} />
      <g transform={`rotate(${pose.lean ?? 0} ${hx} ${hy})`}><HardHat x={hx} y={hy} s={s * 0.95} /></g>
      {/* hi-vis stripes */}
      <g transform={`translate(${x} ${y}) rotate(${pose.lean ?? 0}) scale(${s})`}><rect x={-80} y={j.shY + 120} width={160} height={16} fill="#e8f0f0" opacity={0.85} /><rect x={-80} y={j.shY + 170} width={160} height={16} fill="#e8f0f0" opacity={0.85} /></g>
    </g>
  );
};

export const S6Rescue: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const A1 = 74, B1 = 112, C1 = 276, D1 = 330, E1 = 404;
  // A: Marcus runs in at an ordinary pace
  const runK = sm(ramp(f, 10, 70));
  const ph = f * 0.42, run = Math.sin(ph);
  // C: the lift
  const c = f - B1;
  const grab = sm(ramp(c, 0, 20));
  const lift = sm(ramp(c, 16, 70));
  const poseM = { crouch: 0.5 * (1 - lift) * grab, la: lerp(lerp(20, 95, grab), 165, lift), ra: lerp(lerp(20, 95, grab), 165, lift), lb: lerp(10, 6, lift), rb: lerp(10, 6, lift), ll: 12, rl: 12 };
  const MX = 330;
  const hM = handWorld(poseM, "r", MX, G, 0.9);
  const endY = Math.min(G - 150, hM.y + 10);
  const beamEnd = { x: hM.x + 20, y: endY };
  const crawl = sm(ramp(c, 70, 150));
  // E: lowering onto blocks
  const e = f - D1;
  const lower = sm(ramp(e, 6, 50));
  const poseE = { crouch: 0.3 * lower, la: lerp(165, 120, lower), ra: lerp(165, 120, lower), lb: 6, rb: 6, ll: 12, rl: 12 };
  const hE = handWorld(poseE, "r", MX, G, 0.9);
  const blockTop = G - 300;
  const endE = { x: hE.x + 20, y: lower > 0.95 ? blockTop : Math.min(blockTop, hE.y + 10) };
  const Beam: React.FC<{ end: { x: number; y: number } }> = ({ end }) => {
    const mx = (end.x + PIV.x) / 2, my = (end.y + PIV.y) / 2, L = Math.hypot(PIV.x - end.x, PIV.y - end.y) + 120;
    const ang = (Math.atan2(PIV.y - end.y, PIV.x - end.x) * 180) / Math.PI;
    return <IBeam x={mx} y={my} L={L} tilt={ang} flex={6} h={80} />;
  };
  return (
    <AbsoluteFill style={{ background: "#e8a85c" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {f < A1 ? (
          <g>
            <Site ground={G} f={f} px={-runK * 40} />
            <Opening />
            <Worker f={0} x={740} y={G} s={0.7} pose={{ crouch: 0.6, la: 60, lb: 60, ra: 110, rb: 20 }} expr="worried" look={[-0.7, 0]} />
            <Beam end={{ x: 300, y: G - 150 }} />
            <Body who="marcus" f={f} x={lerp(-160, 230, runK)} y={G + Math.abs(run) * -12} s={0.9} id="s6r" expr="worried" look={[0.9, 0]} faceTurn={0.5}
              pose={{ ll: 4 + run * 22 * (1 - sm(ramp(f, 60, 70))), rl: 4 - run * 22 * (1 - sm(ramp(f, 60, 70))), la: 20 - run * 30, ra: 20 + run * 30, lb: 60, rb: 60, lean: 4 }} />
            <text x={540} y={250} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#5a1a0a" opacity={sm(ramp(f, 20, 30))}>CRANE: 20 MIN AWAY</text>
          </g>
        ) : f < B1 ? (
          <g>
            <Site ground={1500} f={f} px={-60} />
            <rect width={W} height={H} fill="#000" opacity={0.15} />
            <CelFace who="marcus" f={f} x={540} y={900} s={1.5} expr="determined" look={[0.5, 0.3]} turn={0.25} id="s6d" light="#ffd9a0" />
          </g>
        ) : f < C1 ? (
          <g transform={`translate(${c > 16 && c < 40 ? Math.sin(c * 2) * 4 : 0} 0)`}>
            <g transform="translate(540 1920) scale(1.08) translate(-540 -1920)">
              <Site ground={G} f={f} px={-40} />
              <Opening />
              <Worker f={crawl > 0.01 ? f : 0} x={lerp(740, 470, crawl)} y={G + lerp(0, 120, crawl)} s={lerp(0.7, 0.8, crawl)} pose={{ crouch: 0.8, lean: lerp(0, -30, crawl), la: 60 + Math.sin(f * 0.4) * 20 * crawl, lb: 60, ra: 60 - Math.sin(f * 0.4) * 20 * crawl, rb: 60, ll: 20, rl: 20 }} expr={crawl > 0.8 ? "happy" : "worried"} look={[-0.8, -0.2]} />
              <Beam end={beamEnd} />
              <Dust x={beamEnd.x} y={G} t={c - 16} n={10} spread={180} c="#b9a890" />
              <Body who="marcus" f={f} x={MX} y={G} s={0.9} id="s6l" expr={lift > 0.5 ? "determined" : "worried"} look={[0.3, -0.6]} faceTurn={0.3} pose={poseM} />
            </g>
          </g>
        ) : f < D1 ? (
          // close-up: his hands carry the beam's end
          <g>
            <Site ground={1700} f={f} px={-80} />
            <rect width={W} height={H} fill="#000" opacity={0.2} />
            <IBeam x={540} y={760} L={1500} tilt={-8} flex={4} h={210} />
            <rect x={180} y={1060} width={240} height={900} rx={60} fill={LOOK.marcus.jacket} stroke="#1e1a17" strokeWidth={8} />
            <rect x={660} y={1000} width={240} height={960} rx={60} fill={LOOK.marcus.jacket} stroke="#1e1a17" strokeWidth={8} />
            <Hand x={300} y={1040} s={1.25} rot={-6} curl={[0.55, 0.62, 0.64, 0.66, 0.68]} skin={LOOK.marcus.skin} skinS={LOOK.marcus.skinS} />
            <Hand x={780} y={980} s={1.25} rot={4} curl={[0.55, 0.62, 0.64, 0.66, 0.68]} skin={LOOK.marcus.skin} skinS={LOOK.marcus.skinS} />
            {/* veins of effort: tendon lines */}
            {[300, 780].map((x, i) => <path key={i} d={`M${x - 30},${1150 - i * 60} l10,90 M${x + 20},${1150 - i * 60} l-6,100`} stroke={LOOK.marcus.skinS} strokeWidth={5} opacity={0.6} />)}
          </g>
        ) : f < E1 ? (
          <g>
            <Site ground={G} f={f} px={-40} />
            <Opening />
            {/* secure blocks under the beam end */}
            <rect x={hE.x - 70} y={blockTop} width={160} height={G - blockTop} fill="#c9a227" stroke="#5a4a10" strokeWidth={6} />
            {Array.from({ length: 4 }, (_, i) => <rect key={i} x={hE.x - 70} y={blockTop + i * 75} width={160} height={6} fill="#5a4a10" />)}
            <Beam end={endE} />
            <Body who="marcus" f={f} x={MX} y={G} s={0.9} id="s6e" expr={lower > 0.9 ? "exhausted" : "determined"} sweat={lower} look={[0.3, -0.3]} faceTurn={0.3} pose={poseE} />
            <Worker f={f} x={110} y={G + 160} s={0.72} pose={{ la: 30, ra: 140, rb: 20 }} expr="happy" look={[0.8, 0]} />
          </g>
        ) : (
          <g>
            <Site ground={1500} f={f} px={-100} />
            <rect width={W} height={H} fill="#000" opacity={0.15} />
            <CelFace who="zoe" f={f} x={330} y={860} s={0.85} expr="worried" expr2="happy" mix={sm(ramp(f, E1 + 6, E1 + 30))} look={[0.6, 0]} turn={0.4} id="s6z" light="#ffd9a0" />
            <CelFace who="marcus" f={f} x={790} y={900} s={0.85} expr="exhausted" expr2="happy" mix={sm(ramp(f, E1 + 24, E1 + 50))} sweat={0.6} look={[-0.6, 0]} turn={0.4} id="s6m" light="#ffd9a0" />
          </g>
        )}
        <Vignette k={0.4} />
      </svg>
    </AbsoluteFill>
  );
};
