// S1 THE IMPOSSIBLE STRENGTH — ECU of Marcus's fingers closing on a gym machine's steel bar; macro of the bar bending into a V;
// his surprised face; he lets go and stares at his hands; low angle on the ruined machine.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand, LOOK } from "../components/cel";
import { Title, ramp } from "../styles/ep39/kit";
import { Body } from "../styles/ep39/mat";
import { Vignette } from "../styles/ep39/time";
import { Gym, Machine, hash, lerp, sm } from "../styles/ep39/strength";

const W = 1080, H = 1920;
// close-up chrome bar (screen space), bending down at the grip
const BigBar: React.FC<{ bend: number; y: number; f: number }> = ({ bend, y, f }) => {
  const sag = 260 * bend;
  const d = `M-200,${y} Q300,${y + sag * 0.15} 460,${y + sag} L620,${y + sag} Q780,${y + sag * 0.15} 1280,${y}`;
  return (
    <g>
      <defs><linearGradient id="bb-ch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.3" stopColor="#c9d1da" /><stop offset="0.55" stopColor="#6c7784" /><stop offset="0.8" stopColor="#2e343b" /><stop offset="1" stopColor="#8994a0" /></linearGradient></defs>
      <path d={d} fill="none" stroke="#0b0d10" strokeWidth={124} strokeLinecap="round" />
      <path d={d} fill="none" stroke="url(#bb-ch)" strokeWidth={110} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#fff" strokeWidth={10} opacity={0.75} transform="translate(0 -36)" />
      {/* knurling */}
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-100 + i * 50},${y - 40} l20,80`} stroke="#3a414a" strokeWidth={3} opacity={0.35} transform={`translate(0 ${i > 10 && i < 20 ? sag * 0.8 : 0})`} />)}
      {bend > 0.1 ? Array.from({ length: 5 }, (_, k) => { const a = Math.max(0, Math.sin((f * 0.4 + k * 1.7) % Math.PI)); return <path key={k} d={`M${470 + k * 34},${y + sag - 54} l6,-22 l6,22 l22,6 l-22,6 l-6,22 l-6,-22 l-22,-6 Z`} fill="#fff" opacity={a} />; }) : null}
    </g>
  );
};

export const S1Gym: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const A1 = 44, B1 = 86, C1 = 112, D1 = 206;
  const titleK = ramp(f, 2, 14) * (1 - ramp(f, 140, 152));
  const grip = sm(ramp(f, 4, 22));
  const bendA = sm(ramp(f, 26, 44)) * 0.35;
  const bendB = lerp(0.35, 1, sm(ramp(f, A1, B1 - 10)));
  const shakeB = f >= A1 && f < B1 ? Math.sin(f * 2.3) * 4 : 0;
  const d = f - C1;
  const release = sm(ramp(d, 4, 22));
  return (
    <AbsoluteFill style={{ background: "#0b0d10" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {f < A1 ? (
          <g transform={`translate(540 980) scale(${1.05 + f * 0.003}) translate(-540 -980)`}>
            <g opacity={0.6}><Gym px={-60} /></g>
            <rect width={W} height={H} fill="#000" opacity={0.45} />
            <BigBar bend={bendA} y={980} f={f} />
            {/* fingers wrap over the bar */}
            <rect x={400} y={1330} width={280} height={700} rx={60} fill={LOOK.marcus.jacket} stroke="#1e1a17" strokeWidth={8} />
            <Hand x={540} y={1340} s={1.25} rot={0} curl={[0.2 + 0.5 * grip, 0.2 + 0.65 * grip, 0.2 + 0.68 * grip, 0.2 + 0.7 * grip, 0.2 + 0.72 * grip]} skin={LOOK.marcus.skin} skinS={LOOK.marcus.skinS} />
          </g>
        ) : f < B1 ? (
          <g transform={`translate(${shakeB} 0)`}>
            <g opacity={0.5}><Gym px={-120} /></g>
            <rect width={W} height={H} fill="#000" opacity={0.5} />
            <g transform={`translate(540 960) scale(1.15) translate(-540 -960)`}>
              <BigBar bend={bendB} y={820} f={f} />
              <Hand x={400} y={1110 + bendB * 150} s={0.95} rot={-8} curl={[0.85, 0.88, 0.9, 0.9, 0.9]} skin={LOOK.marcus.skin} skinS={LOOK.marcus.skinS} />
              <Hand x={690} y={1110 + bendB * 150} s={0.95} rot={8} curl={[0.85, 0.88, 0.9, 0.9, 0.9]} skin={LOOK.marcus.skin} skinS={LOOK.marcus.skinS} />
            </g>
            {/* metal stress lines */}
            {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${420 + i * 40},${930 + bendB * 280} l${(hash(i) - 0.5) * 60},${-40 - hash(i * 3) * 50}`} stroke="#ffffff" strokeWidth={3} opacity={0.5 * bendB} />)}
          </g>
        ) : f < C1 ? (
          <g>
            <Gym px={-30} />
            <rect width={W} height={H} fill="#000" opacity={0.35} />
            <CelFace who="marcus" f={f} x={540} y={900} s={1.55} expr="surprised" look={[0, 0.8]} turn={0.1} id="s1f" light="#ffe6b8" />
          </g>
        ) : f < D1 ? (
          <g>
            <Gym />
            <Machine x={540} y={1500} s={0.9} bend={1} />
            <Body who="marcus" f={f} x={540} y={1840} s={0.86} id="s1b" expr={d < 40 ? "surprised" : "confused"} look={[0, 0.9]} faceTurn={0}
              pose={{ la: lerp(165, 22, release), lb: lerp(10, 115, release), ra: lerp(165, 22, release), rb: lerp(10, 115, release) }} />
          </g>
        ) : (
          // low angle on the damaged equipment
          <g>
            <g transform="translate(540 1920) scale(1.5 1.5) translate(-540 -1920)"><Gym floor={1700} /></g>
            <g transform="translate(540 1900) scale(1.7) translate(-540 -1500)"><Machine x={540} y={1500} s={1} bend={1} /></g>
            <Body who="marcus" f={f} x={860} y={1960} s={0.75} id="s1l" expr="confused" look={[-0.8, -0.4]} faceTurn={0.4} pose={{ la: 30, lb: 60, ra: 14 }} />
          </g>
        )}
        <Vignette k={0.5} />
        <Title lines={[["WHAT IF YOU HAD", "#ffffff"], ["1,000 TIMES YOUR", "#ffd23f"], ["NORMAL STRENGTH?", "#ffffff"]]} k={titleK} y={230} size={68} />
      </svg>
    </AbsoluteFill>
  );
};
