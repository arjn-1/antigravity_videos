// S3 THE WORLD ABOVE THE CLOUDS — aerial over snow peaks with clouds below; the O₂ glyphs thin out (Atmospheric Void as
// "thin air"); a rocky trail in strong wind: Nora stops, hands on knees, breathing hard; Theo keeps walking; he stands at
// a viewpoint above the clouds; Nora's disbelief. (He's still cold — the jacket and the frost stay.)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { Body } from "../styles/ep42/mat";
import { Clouds, Label, Ranges, Sky, Vignette, lerp, ramp, sm, ridge, hash } from "../styles/ep42/env";
import { Snow, WindStreaks } from "../styles/ep42/world";
import { VoidCanvas } from "../styles/ep42/void";
import { Blur, BlurDefs } from "../styles/ep42/sets";

const W = 1080, H = 1920;
const B = 52, C = 150, D = 218, E = 300, F = 344;
const Peaks: React.FC<{ f: number; pan: number; lift?: number; id: string }> = ({ f, pan, lift = 0, id }) => {
  const L = [
    { y: 900, amp: 520, scale: 260, c: "#8a9ab4", sharp: 0.75, seed: 81, par: 0.1, snow: 640 },
    { y: 1080, amp: 420, scale: 220, c: "#5e6e88", sharp: 0.7, seed: 83, par: 0.22, snow: 820 },
  ];
  return (
    <g>
      <Sky id={id} stops={[[0, "#1e4a8a"], [0.45, "#6a9ad0"], [0.7, "#d8e8f4"]]} sun={{ x: 820, y: 360, r: 40, c: "#fffbe8", glow: "#ffffff", k: 0.6 }} />
      {L.map((l, i) => { const d = ridge(l.y + lift * l.par, l.amp, l.scale, l.seed, pan * l.par, l.sharp); return <g key={i}><path d={d} fill={l.c} /><Snow d={d} line={l.snow + lift * l.par} id={`${id}s${i}`} /></g>; })}
      <Clouds f={f} y={1180 + lift * 0.3} c="#ffffff" op={0.85} speed={0.8} seed={12} n={10} />
      <Clouds f={f} y={1260 + lift * 0.35} c="#eef4fa" op={0.9} speed={1.2} seed={15} n={10} />
    </g>
  );
};
const Trail: React.FC<{ f: number; pan: number }> = ({ f, pan }) => (
  <g>
    <path d={ridge(1300, 200, 300, 91, pan * 0.5, 0.3)} fill="#4a4e58" />
    <Snow d={ridge(1300, 200, 300, 91, pan * 0.5, 0.3)} line={1230} id="trs" />
    <path d={`M-60,1920 L-60,1500 ${Array.from({ length: 30 }, (_, i) => `L${i * 40},${1460 + Math.sin(i * 0.8 + pan * 0.01) * 14 + i * 6}`).join(" ")} L1200,1700 L1200,1920 Z`} fill="#6a6258" />
    {Array.from({ length: 24 }, (_, i) => { const x = ((hash(i) * 1400 - pan) % 1400 + 1400) % 1400 - 160; const y = 1560 + hash(i * 3) * 340; return <ellipse key={i} cx={x} cy={y} rx={20 + hash(i * 5) * 40} ry={10 + hash(i * 7) * 16} fill={i % 2 ? "#4a443c" : "#8a8276"} />; })}
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={((hash(i * 9) * 1300 - pan) % 1300 + 1300) % 1300} cy={1500 + hash(i * 11) * 400} r={6 + hash(i) * 10} fill="#f4f8fc" opacity={0.8} />)}
  </g>
);
export const S3Mountain: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  let body: React.ReactNode = null;
  let voidFx: any[] = [];
  if (f < B) {
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Peaks f={f} pan={f * 3} lift={lerp(300, 0, sm(ramp(f, 0, B)))} id="s3a" />
        <Label x={70} y={300} t="ABOVE THE CLOUDS" sub="THE AIR GETS VERY THIN" k={sm(ramp(f, 10, 22))} c="#9fe6ff" />
        <Vignette k={0.4} id="s3v0" />
      </svg>
    );
    voidFx = [{ presence: 1 - 0.75 * sm(ramp(f, 4, 48)), n: 60, origin: { x: 540, y: 400 }, drift: [0.8, -0.2], color: [220, 245, 255] }];
  } else if (f < C) {
    const lf = f - B;
    const walk = lf * 2.6;
    const stop = sm(ramp(lf, 34, 50));
    const sw = (k: number) => Math.sin(f * 0.22 + k) * 14;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Peaks f={f} pan={walk * 0.3} id="s3b" />
        <Trail f={f} pan={walk} />
        <Body who="nora" f={f} x={lerp(380, 360, stop)} y={1700} s={0.6} id="s3n" pose={{ crouch: stop * 0.5, lean: stop * 14, la: lerp(10 + sw(0) * 0.6, 40, stop), lb: lerp(10, 60, stop), ra: lerp(10 - sw(0) * 0.6, 40, stop), rb: lerp(10, 60, stop), ll: 4 + sw(1) * 0.5 * (1 - stop), rl: 4 - sw(1) * 0.5 * (1 - stop) }} expr="exhausted" look={[0.7, 0.2]} faceTurn={0.4} sweat={stop} />
        <Body who="theo" f={f} x={600 + lf * 1.6} y={1650 - lf * 0.6} s={0.62} id="s3t" pose={{ lean: 6, la: 10 - sw(0.5) * 0.5, ra: 10 + sw(0.5) * 0.5, ll: 4 - sw(1.5) * 0.6, rl: 4 + sw(1.5) * 0.6 }} expr="determined" look={[0.8, -0.2]} faceTurn={0.5} />
        <WindStreaks f={f} k={0.7} />
        <Vignette k={0.4} id="s3v1" />
      </svg>
    );
    voidFx = [{ presence: 0.25, n: 40, origin: { x: 540, y: 400 }, drift: [2, -0.1], color: [220, 245, 255] }];
  } else if (f < D) {
    const lf = f - C;
    const pant = Math.max(0, Math.sin(f * 0.45));
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={8}><Peaks f={f} pan={200} id="s3c" /></Blur>
        <CelFace who="nora" f={f} x={540} y={1000} s={1.6} expr="exhausted" look={[0.6, -0.2]} turn={0.3} talk={0.8} sweat={0.5} id="s3nf" />
        {/* cold breath vapour */}
        {Array.from({ length: 4 }, (_, i) => { const t = ((lf + i * 9) % 36) / 36; return <ellipse key={i} cx={600 + t * 160} cy={1180 - t * 60} rx={30 + t * 70} ry={18 + t * 40} fill="#ffffff" opacity={(1 - t) * 0.35 * pant} />; })}
        <WindStreaks f={f} k={0.6} n={30} />
        <Vignette k={0.55} id="s3v2" />
      </svg>
    );
  } else if (f < E) {
    const lf = f - D;
    const pan = lf * 1.5;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g transform={`translate(540 1100) scale(${lerp(1.15, 1, sm(ramp(lf, 0, 80)))}) translate(-540 -1100)`}>
          <Peaks f={f} pan={600 + pan} id="s3d" />
          <path d="M260,1920 L300,1560 Q420,1480 600,1500 Q720,1520 780,1600 L820,1920 Z" fill="#3e3a38" />
          <Snow d="M260,1920 L300,1560 Q420,1480 600,1500 Q720,1520 780,1600 L820,1920 Z" line={1540} id="s3dl" />
          <Body who="theo" f={f} x={540} y={1520} s={0.42} id="s3td" pose={{ la: 8 + Math.sin(f * 0.3) * 3, ra: 8 }} expr="smile" look={[0, 0]} faceTurn={0} />
        </g>
        <WindStreaks f={f} k={0.6} />
        <Label x={70} y={300} t="THIN AIR — NO PROBLEM" sub="THE COLD IS STILL REAL" k={sm(ramp(lf, 10, 22))} c="#9fe6ff" />
        <Vignette k={0.4} id="s3v3" />
      </svg>
    );
  } else if (f < F) {
    const lf = f - E;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={8}><Peaks f={f} pan={300} id="s3e" /></Blur>
        <CelFace who="nora" f={f} x={540} y={1000} s={1.6} expr="confused" expr2="amazed" mix={sm(ramp(lf, 6, 26))} look={[0.6, -0.3]} turn={0.35} id="s3nf2" />
        <WindStreaks f={f} k={0.5} n={24} />
        <Vignette k={0.55} id="s3v4" />
      </svg>
    );
  } else {
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={8}><Peaks f={f} pan={700} id="s3f" /></Blur>
        <CelFace who="theo" f={f} x={540} y={1000} s={1.6} expr="smile" expr2="happy" mix={0.3} look={[-0.6, 0]} turn={-0.3} id="s3tf" />
        <WindStreaks f={f} k={0.5} n={24} />
        <Vignette k={0.55} id="s3v5" />
      </svg>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {body}
      <VoidCanvas f={f} fx={voidFx} />
    </AbsoluteFill>
  );
};
