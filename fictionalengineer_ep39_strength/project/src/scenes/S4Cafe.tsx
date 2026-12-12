// S4 THE BIGGEST PROBLEM — café: his fingers close on a paper cup and it collapses (coffee everywhere); confused Marcus;
// Zoe laughing; a handshake he pulls back from; a door whose lever handle bends down in his hand; slow push to his serious face.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand, LOOK } from "../components/cel";
import { ramp } from "../styles/ep39/kit";
import { Body } from "../styles/ep39/mat";
import { Vignette } from "../styles/ep39/time";
import { CafeSet, DoorWithHandle, PaperCup, Hall, lerp, sm } from "../styles/ep39/strength";

const W = 1080, H = 1920;
export const S4Cafe: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const A1 = 76, B1 = 110, C1 = 180, D1 = 250, E1 = 330;
  const reach = sm(ramp(f, 4, 26));
  const squeeze = sm(ramp(f, 30, 44));
  const spill = sm(ramp(f, 36, 64));
  const d = f - C1;
  const offer = sm(ramp(d, 0, 20)), tremble = d > 20 && d < 50 ? Math.sin(d * 2.4) * 6 : 0, pull = sm(ramp(d, 46, 64));
  const e = f - D1;
  const press = sm(ramp(e, 8, 30)), bend = sm(ramp(e, 22, 40));
  return (
    <AbsoluteFill style={{ background: "#120c08" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {f < A1 ? (
          // ECU: the paper cup collapses in his grip
          <g transform={`translate(540 1100) scale(${1.0 + f * 0.003}) translate(-540 -1100)`}>
            <CafeSet px={-40} />
            <rect width={W} height={H} fill="#000" opacity={0.2} />
            <rect x={-20} y={1300} width={W + 40} height={620} fill="#6b4a32" /><rect x={-20} y={1300} width={W + 40} height={20} fill="#8a6446" />
            {spill > 0.5 ? <ellipse cx={560} cy={1330} rx={240 * spill} ry={34 * spill} fill="#4a2e1a" opacity={0.85} /> : null}
            <Hand x={lerp(1080, 860, reach)} y={1180} s={1.3} rot={-96} curl={[0.3 + 0.5 * squeeze, 0.35 + 0.55 * squeeze, 0.38 + 0.55 * squeeze, 0.4 + 0.55 * squeeze, 0.42 + 0.55 * squeeze]} skin={LOOK.marcus.skin} skinS={LOOK.marcus.skinS} />
            <g transform={`translate(${lerp(1080, 860, reach)} 1180) rotate(-96)`}><rect x={-100} y={120} width={200} height={700} rx={40} fill={LOOK.marcus.jacket} stroke="#1e1a17" strokeWidth={6} /></g>
            <PaperCup x={560} y={1300} s={2.2} crush={squeeze} spill={spill} />
            {squeeze > 0.3 ? Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i / 9 - 0.5) * 2.6; const r = 80 + spill * 260; return <ellipse key={i} cx={560 + Math.cos(a) * r} cy={1000 + Math.sin(a) * r * 0.8 + spill * spill * 200} rx={12} ry={16} fill="#6b4a32" opacity={1 - spill * 0.7} />; }) : null}
          </g>
        ) : f < B1 ? (
          <g>
            <CafeSet px={-80} />
            <rect width={W} height={H} fill="#000" opacity={0.25} />
            <CelFace who="marcus" f={f} x={540} y={900} s={1.5} expr="confused" look={[0, 0.7]} turn={0.15} id="s4mc" light="#ffd38a" />
            <g transform="translate(300 1640)"><PaperCup x={0} y={0} s={1.4} crush={1} lid={false} /></g>
          </g>
        ) : f < C1 ? (
          <g>
            <CafeSet px={-20} />
            <rect width={W} height={H} fill="#000" opacity={0.25} />
            <CelFace who="zoe" f={f} x={540} y={900} s={1.5} expr="happy" expr2="excited" mix={0.5 + 0.5 * Math.sin((f - B1) * 0.45)} talk={0.9} look={[-0.3, 0.2]} turn={0.2} id="s4z" light="#ffd38a" />
            {/* laughter shake */}
            <text x={830} y={560} fontFamily="Lilita One" fontSize={70} fill="#ffd38a" opacity={0.0}>ha</text>
          </g>
        ) : f < D1 ? (
          // a handshake he doesn't dare finish
          <g>
            <CafeSet px={-60} />
            <rect width={W} height={H} fill="#000" opacity={0.3} />
            <g transform={`translate(${lerp(-80, 120, offer) - pull * 160 + tremble} 0)`}>
              <rect x={-400} y={940} width={760} height={190} rx={60} fill={LOOK.marcus.jacket} stroke="#1e1a17" strokeWidth={8} transform="rotate(-6 0 1040)" />
              <Hand x={460} y={1030} s={1.25} rot={95} curl={[0.2, 0.15, 0.15, 0.18, 0.2]} skin={LOOK.marcus.skin} skinS={LOOK.marcus.skinS} />
            </g>
            <g transform={`translate(${lerp(1160, 960, offer)} 0)`}>
              <rect x={0} y={1000} width={760} height={180} rx={60} fill={LOOK.zoe.jacket} stroke="#1e1a17" strokeWidth={8} transform="rotate(6 0 1090)" />
              <Hand x={-120} y={1090} s={1.15} rot={-95} curl={[0.2, 0.15, 0.15, 0.18, 0.2]} skin={LOOK.zoe.skin} skinS={LOOK.zoe.skinS} />
            </g>
            <text x={540} y={420} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={60} fill="#ffd23f" opacity={sm(ramp(d, 24, 36)) * (1 - sm(ramp(d, 62, 70)))}>GRIP: 1,000×</text>
          </g>
        ) : f < E1 ? (
          // the door handle bends in his hand
          <g>
            <Hall tone="#2a2420" />
            <DoorWithHandle x={420} y={1000} s={1.0} bend={bend} />
            <g transform={`translate(${600 - 170 * bend * 0.5} ${1000 + press * 30 + bend * 90})`}>
              <g transform={`rotate(${-100 + bend * 30}) scale(0.75)`}><rect x={-100} y={110} width={200} height={900} rx={40} fill={LOOK.marcus.jacket} stroke="#1e1a17" strokeWidth={8} /></g>
              <Hand x={0} y={0} s={0.75} rot={-100 + bend * 30} curl={[0.9, 0.92, 0.94, 0.95, 0.95]} skin={LOOK.marcus.skin} skinS={LOOK.marcus.skinS} back />
            </g>
            <DoorWithHandle x={420} y={1000} s={1.0} bend={bend} handleOnly />
            {bend > 0.2 ? <path d="M600,990 l-30,-30 m40,10 l-10,-40 m30,40 l20,-34" stroke="#fff" strokeWidth={5} opacity={1 - sm(ramp(e, 40, 60))} /> : null}
          </g>
        ) : (
          <g>
            <Hall tone="#2a2420" />
            <rect width={W} height={H} fill="#000" opacity={0.35} />
            <g transform={`translate(540 900) scale(${1 + (f - E1) * 0.005}) translate(-540 -900)`}>
              <CelFace who="marcus" f={f} x={540} y={900} s={1.5} expr="worried" expr2="determined" mix={sm(ramp(f, E1 + 20, E1 + 50))} look={[0, 0.4]} turn={0.1} id="s4ms" light="#ffd38a" />
            </g>
          </g>
        )}
        <Vignette k={0.45} />
      </svg>
    </AbsoluteFill>
  );
};
