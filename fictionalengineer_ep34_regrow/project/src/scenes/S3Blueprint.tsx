// S3 — HOW WOULD REGENERATION WORK? (0:20–0:34). Style 08 pencil on warm paper, drawn on twos: a transparent
// silhouette of Adrian's forearm and hand rebuilds in five layers, each tagged with a Style 02 chalk label.
// Then the same arm as a translucent Style 21 cel object turning in the lab light, then Adrian flexing his new hand.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand } from "../components/cel";
import { CelArm3D, ChalkTag, PencilArm } from "../components/x_s23";
import { CHALK, CelBloom, CelDefs, CelGrain, CelLab, ChalkDefs, GRAPHITE, Motes, PencilDefs, PencilPaper, Star4, celJit, held3, lerp, ramp, sm } from "../styles/ep34/styles";
import { wcue } from "../timing";

export const S3Blueprint: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sf = Math.floor(f / 2) * 2; // pencil on twos
  const cBlue = wcue(4, 7, "S3"); // "blueprint"
  const cReb = wcue(4, 8, "S3"); // "rebuilding"
  const cLay = wcue(4, 10, "S3"); // "layer"
  const cLay2 = wcue(4, 12, "S3"); // "…layer"
  const cBones = wcue(5, 0, "S3"), cMus = wcue(5, 1, "S3"), cNer = wcue(5, 2, "S3"), cSkin = wcue(5, 4, "S3");
  const C3D = cSkin + 22, CHERO = C3D + 48;
  const L = {
    outline: 1,
    bones: sm(ramp(sf, cReb - 6, cReb + 34)),
    muscle: sm(ramp(sf, cLay - 6, cLay + 30)),
    nerves: sm(ramp(sf, cLay2 - 4, cLay2 + 36)),
    vessels: sm(ramp(sf, cLay2 + 30, cBones + 6)),
    skin: sm(ramp(sf, cSkin - 4, cSkin + 18)),
    blue: 0.6 * sm(ramp(sf, cBlue - 10, cBlue + 14)),
  };
  const hot = (c: number) => Math.sin(Math.PI * ramp(f, c - 2, c + 18));
  const tags: [string, number, number, string][] = [
    ["FRAMEWORK", L.bones, hot(cBones), CHALK.white],
    ["MUSCLE", L.muscle, hot(cMus), CHALK.orange],
    ["NERVES", L.nerves, hot(cNer), CHALK.blue],
    ["VESSELS", L.vessels, 0, CHALK.pink],
    ["SKIN", L.skin, hot(cSkin), CHALK.yellow],
  ];
  const pencilOp = 1 - sm(ramp(f, C3D - 4, C3D + 6));
  // leader lines from each tag to its layer (hand-local → screen: x 540 + X*1.5, y 1060 + Y*1.5)
  const targets = [[540 + 45 * 1.5, 1060 + 300 * 1.5], [540 - 46 * 1.5, 1060 + 260 * 1.5], [540 + 30 * 1.5, 1060 - 260 * 1.5], [540 - 70 * 1.5, 1060 - 100 * 1.5], [540 + 100 * 1.5, 1060 - 40 * 1.5]];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <PencilDefs f={f} />
          <ChalkDefs f={f} />
          <CelDefs f={f} />
        </defs>
        {pencilOp > 0 ? (
          <g opacity={pencilOp}>
            <PencilPaper />
            {/* faint blueprint grid in blue pencil */}
            <g opacity={L.blue * 0.5} filter="url(#pn-b)">
              {Array.from({ length: 14 }, (_, i) => <path key={`v${i}`} d={`M${60 + i * 74},120 L${60 + i * 74},1340`} stroke="#4a86d0" strokeWidth={2} />)}
              {Array.from({ length: 17 }, (_, i) => <path key={`h${i}`} d={`M40,${140 + i * 74} L1040,${140 + i * 74}`} stroke="#4a86d0" strokeWidth={2} />)}
            </g>
            <PencilArm x={540} y={1060} s={1.5} f={f} id="s3p" L={L} reveal={1} curl={[0.1, 0, 0, 0, 0.05]} />
            {/* leaders + chalk tags, left/right columns clear of the arm */}
            <g filter="url(#pn-b)">
              {tags.map(([, k], i) => {
                const left = i % 2 === 1;
                const tx = left ? 296 : 790, ty = 520 + i * 150 + 33;
                const [gx, gy] = targets[i];
                return k > 0.05 ? <path key={i} d={`M${tx},${ty} L${gx},${gy}`} stroke={GRAPHITE} strokeWidth={2.5} strokeDasharray="6 7" opacity={0.7 * Math.min(1, k * 2)} fill="none" /> : null;
              })}
            </g>
            {tags.map(([t, k, h, c], i) => {
              const left = i % 2 === 1;
              return <ChalkTag key={t} x={left ? 34 : 790} y={520 + i * 150} n={i + 1} text={t} k={Math.min(1, k * 2.5)} c={c} hot={h} />;
            })}
            {/* title in graphite + blue */}
            <g filter="url(#pn-a)" opacity={sm(ramp(f, cLay - 10, cLay + 6))}>
              <text x={540} y={250} textAnchor="middle" fontFamily="'Archivo Black', sans-serif" fontSize={74} fill="none" stroke={GRAPHITE} strokeWidth={3}>LAYER BY LAYER</text>
              <text x={540} y={250} textAnchor="middle" fontFamily="'Archivo Black', sans-serif" fontSize={74} fill="#4a86d0" opacity={0.55}>LAYER BY LAYER</text>
            </g>
            <text x={540} y={140} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight={700} fontSize={22} letterSpacing={4} fill="#6a6458" opacity={0.8}>FICTIONAL BLUEPRINT · NOT REAL BIOLOGY</text>
            {L.skin > 0.5 ? <g filter="url(#an-glint)" style={{ mixBlendMode: "screen" }}><Star4 x={540 + 70 * 1.5} y={1060 - 400 * 1.5} s={0.45 * Math.sin(Math.PI * ramp(f, cSkin + 6, cSkin + 26))} rot={f} c="#bfe8ff" /></g> : null}
          </g>
        ) : null}
        {/* translucent cel arm, turning in the lab light */}
        {f >= C3D - 4 && f < CHERO + 4 ? (
          <g opacity={sm(ramp(f, C3D - 4, C3D + 6)) * (1 - sm(ramp(f, CHERO - 2, CHERO + 4)))}>
            <g id="s3arm">
              <CelLab f={f} glowY={820} />
              <CelArm3D x={540} y={1000} s={1.45} f={f} turn={lerp(-0.9, 0.9, ramp(f, C3D, CHERO))} curl={[0.1, 0.05 + 0.1 * Math.sin(held3(f) * 0.2), 0, 0.05, 0.1]} />
              <Motes f={f} c="#bfe8ff" />
            </g>
            <CelBloom href="s3arm" />
            <CelGrain />
          </g>
        ) : null}
        {/* Adrian flexing his rebuilt hand */}
        {f >= CHERO - 2 ? (() => {
          const hf = held3(f), j = celJit(f);
          const flex = ramp(hf, CHERO, dur);
          const curl = [0, 1, 2, 3, 4].map((i) => 0.45 - 0.45 * Math.cos(Math.max(0, flex * 2.2 - i * 0.1) * Math.PI * 2));
          return (
            <g opacity={sm(ramp(f, CHERO - 2, CHERO + 4))}>
              <g id="s3hero">
                <CelLab f={f} glowY={1000} />
                <g transform={`translate(${j.x} ${j.y})`}>
                  <CelFace who="adrian" f={hf} x={370} y={760} s={1.3} expr="surprised" expr2="smile" mix={sm(ramp(hf, CHERO + 10, CHERO + 34))} look={[0.7, 0.6]} turn={0.3} light="#7fd8ff" boil id="s3a" />
                  <Hand x={810} y={1360} s={1.35} rot={-14} watch curl={curl} spread={0.35 + 0.15 * Math.sin(flex * 7)} glow={0.35 * (1 - flex)} />
                </g>
                <Motes f={f} c="#bfe8ff" />
              </g>
              <CelBloom href="s3hero" />
              <CelGrain />
            </g>
          );
        })() : null}
      </svg>
    </AbsoluteFill>
  );
};
