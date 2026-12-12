// S6 THE BIGGEST MISUNDERSTANDING — the lab goes dim and four warnings close in around Theo; quick examples: a scorching
// desert (heat haze), the deep sea with a pressure warning, a toxic-substance warning, a radiation sign; his face as he
// understands; back in the normal lab, beside Nora: no oxygen needed ≠ invincible.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { Body } from "../styles/ep42/mat";
import { Underwater, Vignette, lerp, ramp, sm, ridge, hash } from "../styles/ep42/env";
import { Hazard, Lab } from "../styles/ep42/world";
import { VoidDefs } from "../styles/ep42/void";
import { Blur, BlurDefs } from "../styles/ep42/sets";

const W = 1080, H = 1920, SANS = "Montserrat";
const EX = [104, 134, 164, 194], FACE = 252, BACK = 340;
const HZ: { k: "heat" | "pressure" | "toxic" | "radiation"; t: string; x: number; y: number; c: string }[] = [
  { k: "heat", t: "EXTREME HEAT", x: 230, y: 520, c: "#ff7a2a" },
  { k: "pressure", t: "CRUSHING PRESSURE", x: 850, y: 520, c: "#4a8aff" },
  { k: "toxic", t: "TOXIC SUBSTANCES", x: 230, y: 1500, c: "#9ae030" },
  { k: "radiation", t: "RADIATION", x: 850, y: 1500, c: "#ffd23f" },
];
const Caption: React.FC<{ t: string; c: string; k: number }> = ({ t, c, k }) => (
  <g opacity={k} transform={`translate(540 380) scale(${0.9 + 0.1 * k}) translate(-540 -380)`}>
    <rect x={140} y={320} width={800} height={110} rx={20} fill="#05070c" opacity={0.75} stroke={c} strokeWidth={4} />
    <text x={540} y={396} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={54} letterSpacing={3} fill={c}>{t}</text>
  </g>
);
export const S6Dangers: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  let body: React.ReactNode = null;
  if (f < EX[0]) {
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Lab f={f} tone="#05080c" />
        <rect width={W} height={H} fill="#100406" opacity={0.35 * sm(ramp(f, 0, 30))} />
        <Body who="theo" f={f} x={540} y={1290} s={0.62} id="s6t0" expr="curious" expr2="worried" mix={sm(ramp(f, 50, 90))} look={[Math.sin(f * 0.05) * 0.8, -0.3]} faceTurn={Math.sin(f * 0.05) * 0.4} />
        {HZ.map((h, i) => { const k = sm(ramp(f, 46 + i * 10, 58 + i * 10)); return <g key={i} opacity={k} transform={`translate(${lerp(540, h.x, k)} ${lerp(960, h.y, k)}) scale(${0.5 + 0.5 * k}) translate(${-h.x} ${-h.y})`}><Hazard kind={h.k} x={h.x} y={h.y} s={0.9} f={f} /><text x={h.x} y={h.y + 150} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={34} fill="#fff" stroke="#02040a" strokeWidth={6} paintOrder="stroke">{h.t}</text></g>; })}
        <Vignette k={0.6} id="s6v0" />
      </svg>
    );
  } else if (f < FACE) {
    const i = f < EX[1] ? 0 : f < EX[2] ? 1 : f < EX[3] ? 2 : 3;
    const lf = f - EX[i];
    const h = HZ[i];
    const z = 1 + lf * 0.003;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <VoidDefs f={f} k={i === 0 ? 1 : 0} id="s6heat" />
        <g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}>
          {i === 0 ? <g filter="url(#s6heat)">
            <defs><linearGradient id="s6d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9a40" /><stop offset="0.5" stopColor="#ffd890" /><stop offset="1" stopColor="#e8a050" /></linearGradient></defs>
            <rect width={W} height={H} fill="url(#s6d)" />
            <circle cx={760} cy={520} r={120} fill="#fff6d0" />
            <path d={ridge(1200, 160, 280, 101, 0)} fill="#e0a050" /><path d={ridge(1400, 200, 340, 103, 0)} fill="#c88038" /><path d={ridge(1620, 160, 300, 105, 0)} fill="#a86a2e" />
          </g> : null}
          {i === 1 ? <g>
            <Underwater f={f} id="s6u" />
            <rect width={W} height={H} fill="#020814" opacity={0.75} />
            {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={hash(k) * W} cy={hash(k * 3) * H} r={1.5 + hash(k * 5) * 2} fill="#9fe6ff" opacity={0.4} />)}
            <g transform="translate(540 1200)"><rect x={-260} y={-90} width={520} height={180} rx={20} fill="#06101c" stroke="#4a8aff" strokeWidth={4} /><text x={0} y={-20} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={28} letterSpacing={3} fill="#7fb8ff">DEPTH</text><text x={0} y={50} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={58} fill="#fff">{`${Math.round(lerp(200, 3000, sm(ramp(lf, 0, 28))))} M`}</text></g>
          </g> : null}
          {i === 2 ? <g>
            <rect width={W} height={H} fill="#1a2412" />
            <rect y={1300} width={W} height={620} fill="#2a3420" />
            {[260, 540, 820].map((x, k) => <g key={k} transform={`translate(${x} 1300)`}><rect x={-110} y={-320} width={220} height={320} rx={20} fill="#c8a020" stroke="#1e1a17" strokeWidth={6} /><rect x={-110} y={-230} width={220} height={16} fill="#8a6a10" /><rect x={-110} y={-110} width={220} height={16} fill="#8a6a10" /><g transform="translate(0 -170) scale(0.45)"><Hazard kind="toxic" x={0} y={0} f={f} /></g></g>)}
            <rect width={W} height={H} fill="#9ae030" opacity={0.08 + 0.04 * Math.sin(f * 0.2)} />
          </g> : null}
          {i === 3 ? <g>
            <rect width={W} height={H} fill="#141208" />
            <circle cx={540} cy={1000} r={420} fill="#ffd23f" opacity={0.08 + 0.05 * Math.sin(f * 0.3)} />
            <g transform="translate(540 1040) scale(2.6)"><Hazard kind="radiation" x={0} y={0} f={f} /></g>
          </g> : null}
          {i !== 3 ? <Hazard kind={h.k} x={540} y={i === 2 ? 760 : 820} s={0.8} f={f} /> : null}
        </g>
        <Caption t={h.t} c={h.c} k={sm(ramp(lf, 0, 6))} />
        <Vignette k={0.55} id={`s6ve${i}`} />
      </svg>
    );
  } else if (f < BACK) {
    const lf = f - FACE;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={8}><Lab f={f} tone="#05080c" /></Blur>
        <rect width={W} height={H} fill="#100406" opacity={0.3} />
        <CelFace who="theo" f={f} x={540} y={1000} s={1.65} expr="worried" expr2="determined" mix={sm(ramp(lf, 40, 70))} look={[0.2, 0.3]} id="s6tf" light="#ff9a7a" />
        <Vignette k={0.6} id="s6v2" />
      </svg>
    );
  } else {
    const lf = f - BACK;
    const walk = sm(ramp(lf, 0, 60));
    const sw = Math.sin(f * 0.22) * 12 * (1 - walk);
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Lab f={f} />
        <Body who="theo" f={f} x={lerp(540, 430, walk)} y={lerp(1290, 1720, walk)} s={lerp(0.62, 0.74, walk)} id="s6t3" expr="smile" look={[0.8, 0]} faceTurn={0.5} pose={{ ll: 4 + sw, rl: 4 - sw, la: 10 - sw, ra: 10 + sw }} />
        <Body who="nora" f={f} x={720} y={1720} s={0.7} id="s6n3" expr="smile" look={[-0.8, 0]} faceTurn={-0.5} />
        <g opacity={sm(ramp(lf, 20, 34))}>
          <rect x={90} y={260} width={900} height={190} rx={24} fill="#05070c" opacity={0.75} />
          <text x={540} y={340} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={52} fill="#7fe8ff">NO OXYGEN NEEDED</text>
          <text x={540} y={410} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={52} fill="#fff">≠ INDESTRUCTIBLE</text>
        </g>
        {HZ.map((h, i) => <g key={i} opacity={sm(ramp(lf, 40 + i * 6, 50 + i * 6))}><Hazard kind={h.k} x={210 + i * 220} y={560} s={0.42} f={f} /></g>)}
        <Vignette k={0.45} id="s6v3" />
      </svg>
    );
  }
  return <AbsoluteFill style={{ background: "#000" }}>{body}</AbsoluteFill>;
};
