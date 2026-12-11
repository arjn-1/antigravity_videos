// S7 THE FINAL QUESTION — night lake: Elias looks at his reflection; his face turns to water and the reflection ripples;
// he becomes water and glides across the surface; the camera rises to an aerial view where the water gathers into a glowing
// human silhouette in the centre; cut to black; the question; FictionalEngineer.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { ramp } from "../styles/ep38/kit";
import { Body } from "../styles/ep38/mat";
import { Vignette } from "../styles/ep38/time";
import { Drop, Liquid, LiquidDefs, Ripples, Stream, clamp, hash, lerp, sm } from "../styles/ep38/water";

const W = 1080, H = 1920;
const SANS = "Montserrat";
const Night: React.FC<{ f: number; shore?: number }> = ({ f, shore = 1180 }) => (
  <g>
    <defs>
      <linearGradient id="s7-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050a18" /><stop offset="1" stopColor="#1a2d52" /></linearGradient>
      <linearGradient id="s7-lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14254a" /><stop offset="1" stopColor="#050a18" /></linearGradient>
      <radialGradient id="s7-moon" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fdf6e0" /><stop offset="0.3" stopColor="#f3e9c6" stopOpacity={0.6} /><stop offset="1" stopColor="#f3e9c6" stopOpacity={0} /></radialGradient>
    </defs>
    <rect width={W} height={shore} fill="url(#s7-sky)" />
    {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={hash(i * 3.1) * W} cy={hash(i * 7.3) * shore * 0.8} r={1 + hash(i) * 2} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(f * 0.05 + i))} />)}
    <circle cx={760} cy={340} r={260} fill="url(#s7-moon)" />
    <circle cx={760} cy={340} r={70} fill="#fdf6e0" />
    <path d={`M0,${shore - 120} L120,${shore - 200} L260,${shore - 150} L420,${shore - 260} L600,${shore - 170} L780,${shore - 240} L940,${shore - 160} L1080,${shore - 210} V${shore} H0 Z`} fill="#0a1426" />
    <rect y={shore} width={W} height={H - shore} fill="url(#s7-lake)" />
    {/* moon path on the water */}
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={760 - 60 + Math.sin(f * 0.08 + i) * 20 - i * 3} y={shore + 20 + i * 44} width={120 + i * 6} height={6} rx={3} fill="#fdf6e0" opacity={0.5 - i * 0.025} />)}
  </g>
);

export const S7Lake: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const A1 = 80, B1 = 156, BLACK = 262, END = 322;
  // A: reflection
  const faceW = sm(ramp(f, 24, 70));
  // B: full transformation and glide
  const b = f - A1;
  const wv = sm(ramp(b, 0, 22)), col = sm(ramp(b, 18, 38));
  const glide = sm(ramp(b, 34, 76));
  // C: aerial
  const c = f - B1;
  const spiral = sm(ramp(c, 0, 60));
  const glow = sm(ramp(c, 50, 90));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <LiquidDefs id="s7lq" lx={760} ly={340} blur={10} color="#5fc8f0" op={0.7} />
          <filter id="s7-ripple" filterUnits="userSpaceOnUse" x={0} y={960} width={W} height={960}><feTurbulence type="fractalNoise" baseFrequency="0.004 0.05" numOctaves={2} seed={Math.floor(f / 2) % 9} /><feDisplacementMap in="SourceGraphic" scale={10 + 40 * faceW} xChannelSelector="R" yChannelSelector="G" /></filter>
          <radialGradient id="s7-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#bfefff" stopOpacity={0.9} /><stop offset="0.5" stopColor="#5fc8f0" stopOpacity={0.35} /><stop offset="1" stopColor="#5fc8f0" stopOpacity={0} /></radialGradient>
        </defs>
        {f < A1 ? (
          <g>
            <Night f={f} shore={960} />
            {/* Elias above, his reflection below; the face turns to water from the chin up */}
            <g>
              <CelFace who="elias" f={f} x={540} y={560} s={1.05} expr="curious" expr2="amazed" mix={faceW} look={[0, 0.9]} turn={0.1} id="s7e" light="#bfe4ff" />
              <mask id="s7-fm" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={960}><rect x={0} y={lerp(960, 200, faceW)} width={W} height={960} fill="#fff" /></mask>
              <g mask="url(#s7-fm)">
                <ellipse cx={540} cy={560} rx={240} ry={300} fill="#5fc8f0" opacity={0.45} style={{ mixBlendMode: "screen" }} />
                {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M300,${300 + i * 70 + ((f * 2 + i * 13) % 70)} q60,-14 120,0 t120,0 t120,0 t120,0`} stroke="#e6f8ff" strokeWidth={3} fill="none" opacity={0.45} />)}
              </g>
              <path d={`M0,${lerp(960, 200, faceW)} H${W}`} stroke="#e6f8ff" strokeWidth={4} opacity={faceW > 0.02 && faceW < 0.98 ? 0.8 : 0} />
            </g>
            <g filter="url(#s7-ripple)">
              <g transform="translate(0 1920) scale(1 -1)" opacity={0.55}>
                <CelFace who="elias" f={f} x={540} y={560} s={1.05} expr="curious" look={[0, -0.9]} turn={0.1} id="s7r" light="#bfe4ff" />
              </g>
            </g>
            <rect y={960} width={W} height={960} fill="#0b1a36" opacity={0.35} />
            <Ripples x={540} y={1140} t={f - 30} sx={2.4} sy={0.22} c="#bfe4ff" n={4} life={50} />
            <Drop x={540} y={lerp(1000, 1130, clamp((f - 10) / 20))} r={10} op={f < 30 ? 1 : 0} />
          </g>
        ) : f < B1 ? (
          <g>
            <Night f={f} />
            {col < 0.98 ? <g opacity={1 - col * 0.9}><Body who="elias" f={f} x={260} y={1190} s={0.72} from="human" to="water" wave={wv} id="s7b" pose={{ squash: lerp(1, 0.25, col), la: lerp(14, 40, col), ra: lerp(14, 40, col) }} expr="curious" mood="neutral" /></g> : null}
            <Liquid id="s7lq">
              {col > 0.02 ? <Stream pts={Array.from({ length: 24 }, (_, i) => { const t = i / 23; const x = lerp(lerp(200, 520, glide), lerp(330, 1000, glide), t); return [x, 1200 + Math.sin(x * 0.012 + f * 0.1) * 10 + t * 120 * glide] as [number, number]; })} r={(i, n) => 12 + 26 * col * Math.sin(Math.PI * (i + 0.5) / n)} f={f} wob={3} /> : null}
            </Liquid>
            {[0, 1, 2].map((k) => <Ripples key={k} x={lerp(330, 900, glide) - k * 160} y={1230 + k * 30} t={b - 34 - k * 8} sx={2} sy={0.15} c="#bfe4ff" life={60} />)}
            <path d={`M${lerp(330, 1000, glide) - 400},${1260 + 60 * glide} L${lerp(330, 1000, glide)},${1220 + 120 * glide}`} stroke="#bfefff" strokeWidth={4} opacity={0.35 * glide} />
          </g>
        ) : f < BLACK ? (
          // aerial: the camera has risen; the stream spirals to the centre and stands up as a glowing figure
          <g>
            <rect width={W} height={H} fill="#040814" />
            <g transform={`translate(540 960) scale(${lerp(1.3, 1, sm(ramp(c, 0, 40)))}) translate(-540 -960)`}>
              <ellipse cx={540} cy={960} rx={500} ry={760} fill="#0c1a36" />
              <ellipse cx={540} cy={960} rx={500} ry={760} fill="none" stroke="#1d2f52" strokeWidth={30} />
              {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={hash(i * 2.3) * W} cy={hash(i * 5.1) * H} r={1.5} fill="#fff" opacity={0.3} />)}
              <ellipse cx={700} cy={560} rx={80} ry={80} fill="#fdf6e0" opacity={0.25} />
              {Array.from({ length: 6 }, (_, k) => { const r = ((c * 3 + k * 60) % 360); return <ellipse key={k} cx={540} cy={960} rx={r} ry={r * 1.1} fill="none" stroke="#bfe4ff" strokeWidth={3} opacity={(1 - r / 360) * 0.4 * glow} />; })}
              <Liquid id="s7lq">
                {spiral < 0.98 ? <Stream pts={Array.from({ length: 110 }, (_, i) => { const t = i / 109; const a = (t * 2.2 + spiral * 2.4) * Math.PI; const rr = lerp(420, 0, spiral) * (1 - t * 0.6); return [540 + Math.cos(a) * rr, 960 + Math.sin(a) * rr * 1.3] as [number, number]; })} r={(i, n) => 18 + 12 * (1 - i / n)} f={f} wob={2} /> : null}
                <circle cx={540} cy={960} r={30 + 50 * spiral * (1 - glow * 0.5)} fill="#fff" />
              </Liquid>
              <circle cx={540} cy={960} r={380} fill="url(#s7-glow)" opacity={glow} />
              <g opacity={glow}>
                <Body who="elias" f={f} x={540} y={1180} s={0.42} from="water" to="water" id="s7g" mood="neutral" pose={{ la: 40, ra: 40 }} />
              </g>
            </g>
          </g>
        ) : (
          <g>
            <rect width={W} height={H} fill="#020306" />
            <g opacity={sm(ramp(f, BLACK + 4, BLACK + 16))} transform={`translate(540 820) scale(${0.92 + 0.08 * sm(ramp(f, BLACK + 4, BLACK + 20))}) translate(-540 -820)`}>
              <text x={540} y={760} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={84} fill="#ffffff">WOULD YOU BECOME</text>
              <text x={540} y={870} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={84} fill="#5fd0ff">WATER FOREVER?</text>
              <g transform="translate(540 990)"><path d="M0,-50 C30,-10 44,14 44,30 A44,44 0 0,1 -44,30 C-44,14 -30,-10 0,-50 Z" fill="#5fc8f0" opacity={0.85} /><ellipse cx={-14} cy={14} rx={8} ry={14} fill="#fff" opacity={0.8} /></g>
            </g>
            <g opacity={sm(ramp(f, END, END + 14))}>
              <text x={540} y={1300} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={70}><tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan></text>
              <text x={540} y={1360} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={5} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
              <text x={540} y={1700} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} fill="#7d8798">A fictional "what if". The superpower's rules are invented for the story.</text>
              <text x={540} y={1732} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={20} fill="#5d6a80">Styles 24 · 17 · 05 · 64 from deenukhan/animation-styles (MIT)</text>
            </g>
          </g>
        )}
        {f < BLACK ? <Vignette k={0.5} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
