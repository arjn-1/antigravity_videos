// S4 NOBODY CAN HEAR YOU — a frozen plaza at night. Kai finds Aria holding a coffee, waves, calls her name: nothing.
// His grin fades. A torn cut-out-collage split (style 23) separates his living colour from her paper-still world; slow orbit.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand, LOOK } from "../components/cel";
import { ramp } from "../styles/ep37/kit";
import { Body, handWorld } from "../styles/ep37/mat";
import { BigDrop, CutDefs, FreezeGrade, NightCity, PaperGrain, PaperPerson, Rain, Vignette, lerp, sm, clamp, hash } from "../styles/ep37/time";
import { CoffeeCup, FZ, Plaza, tornEdge } from "../components/x_s45";

const W = 1080, H = 1920;
const ARIA_POSE = { la: 52, lb: 96, ra: 8, rb: 10, ll: 3, rl: 5 };

// The frozen plaza (background people as paper cut-outs, rain hanging)
const PlazaBg: React.FC<{ f: number; px?: number; dim?: number }> = ({ f, px = 0, dim = 0 }) => (
  <g>
    <NightCity f={0} ground={1180} px={px} id="s4c" />
    <Plaza y0={1250} px={px} />
    <g transform={`translate(${px * 0.7} 0)`}>
      <PaperPerson x={130} y={1330} s={0.42} t={40} pose="umbrella" coat="#3d6b4f" seed={11} frozen />
      <PaperPerson x={330} y={1310} s={0.36} t={52} pose="talk" coat="#8a3a5a" seed={12} frozen flip />
      <PaperPerson x={410} y={1310} s={0.36} t={20} pose="hands" coat="#2c4a7a" seed={13} frozen />
      <PaperPerson x={980} y={1340} s={0.44} t={70} pose="phone" coat="#7a5a2a" seed={14} frozen flip />
    </g>
    <Rain f={f} waves={FZ} n={150} seed={41} size={0.9} op={0.75} />
    {dim > 0 ? <rect width={W} height={H} fill="#060a12" opacity={dim} /> : null}
  </g>
);

export const S4Unreachable: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const kaiSkin = LOOK.kai.skin, kaiSkinS = LOOK.kai.skinS;
  // ---------------- A: plaza wide, Kai walks up to Aria (0–96) ----------------
  const A = f < 96;
  const walkK = sm(ramp(f, 0, 70));
  const kaiX = lerp(-120, 380, walkK);
  const stride = f < 70 ? Math.sin(f * 0.33) : 0;
  const kaiPoseA = { ll: 4 + stride * 10, rl: 4 - stride * 10, la: 10 - stride * 9, ra: 10 + stride * 9, lb: 12, rb: 12 };
  const ariaX = 720;
  // ---------------- B: close on Aria's frozen face, Kai's hand waving (96–162) ----------------
  const B = f >= 96 && f < 162;
  const g = f - 96;
  const waveX = 540 + Math.sin(g * 0.32) * 190 * sm(ramp(g, 4, 14)) * (1 - sm(ramp(g, 52, 64)));
  // ---------------- C: Kai calls her name, grin fades (162–218) ----------------
  const C = f >= 162 && f < 218;
  const c = f - 162;
  // ---------------- D: torn-paper split (218–300) ----------------
  const D = f >= 218 && f < 300;
  const d = f - 218;
  const gap = sm(ramp(d, 10, 70)) * 70;
  // ---------------- E: slow orbit around both (300–dur) ----------------
  const E = f >= 300;
  const e = f - 300;
  const th = -0.5 + e * 0.012;
  const kaiZ = Math.cos(th), ariaZ = Math.cos(th + Math.PI);
  const kx = 540 + Math.sin(th) * 230, ax = 540 + Math.sin(th + Math.PI) * 230;
  const lower = sm(ramp(e, 6, 40));
  return (
    <AbsoluteFill style={{ background: "#05080e" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><CutDefs seed={3} /></defs>
        {A ? (
          <g transform={`translate(540 1300) scale(${1 + f * 0.0012}) translate(-540 -1300)`}>
            <PlazaBg f={f} px={-f * 0.6} />
            {/* Aria, frozen mid-sip, coffee in hand */}
            <Body who="aria" f={0} x={ariaX} y={1860} s={0.84} pose={ARIA_POSE} expr="happy" look={[0.3, 0.1]} faceTurn={0.2} id="s4a" />
            {(() => { const hw = handWorld(ARIA_POSE, "l", ariaX, 1860, 0.84, "aria"); return <CoffeeCup x={hw.x} y={hw.y - 26} s={1.15} />; })()}
            <Body who="kai" f={f} x={kaiX} y={1890} s={0.86} pose={kaiPoseA} expr={f < 60 ? "excited" : "happy"} look={[0.7, 0]} faceTurn={0.45} id="s4k" />
            <FreezeGrade k={1} />
          </g>
        ) : null}
        {B ? (
          <g>
            <g transform={`translate(${-g * 0.8} 0) scale(1.6)`}><PlazaBg f={f} dim={0.35} /></g>
            {/* Aria's face: eyes open, perfectly still (fixed frame, no blink, no breath) */}
            <CelFace who="aria" f={0} x={540} y={900} s={1.6} expr="happy" blink={0} look={[0.3, 0.1]} turn={0.15} id="s4af" />
            {/* drops hanging between them */}
            {[[170, 520, 34], [880, 640, 26], [300, 1300, 40], [820, 1180, 22]].map(([x, y, r], i) => <BigDrop key={i} x={x - g * 0.4} y={y} r={r} />)}
            {/* Kai's hand waving in front of her eyes */}
            <g opacity={sm(ramp(g, 0, 6)) * (1 - sm(ramp(g, 58, 66)))}>
              <rect x={waveX - 80} y={1470} width={160} height={600} rx={40} fill={LOOK.kai.jacket} stroke="#1e1a17" strokeWidth={6} transform={`rotate(${(waveX - 540) * 0.03} ${waveX} 1470)`} />
              <Hand x={waveX} y={1480} s={1.05} rot={(waveX - 540) * 0.03} curl={[0.1, 0, 0, 0, 0.05]} spread={0.8} skin={kaiSkin} skinS={kaiSkinS} watch />
            </g>
            <FreezeGrade k={1} />
          </g>
        ) : null}
        {C ? (
          <g>
            <g transform={`translate(${-200 - c * 0.5} -200) scale(1.5)`}><PlazaBg f={f} dim={0.45} /></g>
            {/* Aria out of focus behind, frozen */}
            <g opacity={0.5} filter="url(#s4blur)">
              <Body who="aria" f={0} x={880} y={2200} s={1.2} pose={ARIA_POSE} expr="happy" faceTurn={-0.3} id="s4ab" />
            </g>
            <defs><filter id="s4blur" filterUnits="userSpaceOnUse" x={-3000} y={-3000} width={7000} height={7000}><feGaussianBlur stdDeviation={8} /></filter></defs>
            <CelFace who="kai" f={f} x={460} y={920} s={1.55} expr={c < 22 ? "happy" : "confused"} expr2="worried" mix={sm(ramp(c, 26, 50))}
              talk={c < 24 ? 1 : 0} turn={0.55} look={[0.8, 0]} light="#9fdcff" id="s4kc" />
            {[[120, 380, 30], [960, 1260, 44], [200, 1400, 24]].map(([x, y, r], i) => <BigDrop key={i} x={x} y={y} r={r} />)}
            <FreezeGrade k={1} />
          </g>
        ) : null}
        {D ? (
          <g>
            {/* right half: Aria's frozen world pulled apart as a paper cut-out layer */}
            <g transform={`translate(${gap * 0.6} 0)`}>
              <clipPath id="s4tr"><path d={tornEdge(560, 50, 7, 1)} /></clipPath>
              <g clipPath="url(#s4tr)">
                <rect width={W} height={H} fill="#cbbfa8" />
                <g filter="url(#co-a)" opacity={0.92}>
                  <g style={{ filter: "grayscale(0.85) sepia(0.25)" }}>
                    <CelFace who="aria" f={0} x={800} y={880} s={1.25} expr="happy" blink={0} turn={-0.35} look={[-0.2, 0]} id="s4ad" />
                  </g>
                </g>
                {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={600 + hash(i) * 480} cy={hash(i + 9) * 1900} r={3 + hash(i + 3) * 4} fill="#fffaf0" opacity={0.7} />)}
                <PaperGrain op={0.55} />
              </g>
              <path d={tornEdge(560, 50, 7, 1)} fill="none" stroke="#f4ede0" strokeWidth={14} />
            </g>
            {/* left half: Kai, alive, in colour */}
            <g transform={`translate(${-gap * 0.4} 0)`}>
              <clipPath id="s4tl"><path d={tornEdge(560, 50, 7, -1)} /></clipPath>
              <g clipPath="url(#s4tl)">
                <rect width={W} height={H} fill="#0d1626" />
                <g transform="translate(-300 -200) scale(1.3)" opacity={0.6}><PlazaBg f={f} /></g>
                <CelFace who="kai" f={f} x={300} y={900} s={1.25} expr="worried" expr2="lonely" mix={sm(ramp(d, 30, 70))} turn={0.6} look={[0.9, 0.05]} light="#9fdcff" id="s4kd" />
              </g>
              <path d={tornEdge(560, 50, 7, -1)} fill="none" stroke="#f4ede0" strokeWidth={10} opacity={0.9} />
            </g>
            <rect x={0} y={0} width={W} height={H} fill="none" />
          </g>
        ) : null}
        {E ? (
          <g transform={`translate(540 1200) scale(${1.25 - e * 0.0012}) translate(-540 -1200)`}>
            <PlazaBg f={f} px={Math.sin(th) * -160} />
            {[
              { z: ariaZ, el: <g key="a"><Body who="aria" f={0} x={ax} y={1800 + ariaZ * 40} s={0.78 * (1 + ariaZ * 0.12)} pose={ARIA_POSE} expr="happy" faceTurn={clamp(-Math.sin(th) * 0.8, -0.6, 0.6)} look={[0.3, 0.1]} id="s4ae" />{(() => { const hw = handWorld(ARIA_POSE, "l", ax, 1800 + ariaZ * 40, 0.78 * (1 + ariaZ * 0.12), "aria"); return <CoffeeCup x={hw.x} y={hw.y - 24} s={1.05 * (1 + ariaZ * 0.12)} />; })()}</g> },
              { z: kaiZ, el: <Body key="k" who="kai" f={f} x={kx} y={1800 + kaiZ * 40} s={0.8 * (1 + kaiZ * 0.12)} pose={{ ra: lerp(70, 10, lower), rb: lerp(40, 12, lower), la: 10, lb: 12 }} expr="lonely" look={[Math.sin(th) > 0 ? -0.7 : 0.7, 0.05]} faceTurn={clamp(Math.sin(th) * 0.8, -0.6, 0.6)} id="s4ke" /> },
            ].sort((a, b) => a.z - b.z).map((o) => o.el)}
            {[[100, 500, 40], [980, 700, 30], [880, 1350, 50]].map(([x, y, r], i) => <BigDrop key={i} x={x + Math.sin(th) * -90 * (i + 1)} y={y} r={r} />)}
            <FreezeGrade k={1} />
          </g>
        ) : null}
        <Vignette k={0.55} />
        <PaperGrain op={0.1} />
        <rect width={W} height={H} fill="#000" opacity={ramp(f, dur - 8, dur) * 0.6} />
      </svg>
    </AbsoluteFill>
  );
};
