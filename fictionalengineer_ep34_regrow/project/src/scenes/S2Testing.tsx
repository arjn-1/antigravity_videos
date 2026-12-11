// S2 — TESTING THE POWER (0:09–0:20). Style 21 80s cel at dusk, cels held on threes with registration jitter and
// a bloom pass; a brief Style 08 pencil transition at the end. Adrian's old scar fades on "disappear"; he turns his
// hand over and flexes it; grips a mug; smiles; Dr. Nia lights up; on "blueprint" the hand is redrawn in graphite.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand } from "../components/cel";
import { CelMug, PencilArm } from "../components/x_s23";
import { CelBloom, CelDefs, CelGrain, DuskRoom, Motes, PencilDefs, PencilPaper, Star4, celJit, held3, lerp, ramp, sm } from "../styles/ep34/styles";
import { wcue } from "../timing";

export const S2Testing: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const hf = held3(f);
  const j = celJit(f);
  const cDis = wcue(2, 5, "S2"); // "disappear"
  const cBody = wcue(3, 0, "S2");
  const cBlue = wcue(3, 14, "S2"); // "blueprint"
  const B0 = cBody - 14, C0 = B0 + 50, D0 = C0 + 36, E0 = D0 + 30, F0 = Math.min(E0 + 26, cBlue + 2);
  let shot: React.ReactNode = null;
  if (hf < B0) {
    // A: the back of his hand, the old scar fading
    const scar = 1 - sm(ramp(hf, cDis - 8, cDis + 30));
    const g = Math.sin(Math.PI * ramp(hf, cDis - 14, cDis + 40));
    const push = sm(ramp(f, 0, B0)) * 0.12;
    const sx = 540, sy = 1300;
    const s = 2.0 + push;
    const scarX = sx + (-10) * s, scarY = sy + (-95) * s;
    shot = (
      <g>
        <DuskRoom f={f} dark={0.25} />
        <g transform={`translate(${j.x} ${j.y})`}>
          <Hand x={sx} y={sy} s={s} rot={-4} back watch scar={scar} curl={[0.12, 0.04 + 0.03 * Math.sin(hf * 0.05), 0.02, 0.05, 0.1]} spread={0.35} glow={g * 0.6} />
        </g>
        {g > 0 ? (
          <g style={{ mixBlendMode: "screen" }}>
            <ellipse cx={scarX} cy={scarY} rx={150} ry={80} fill="#bfe8ff" opacity={0.35 * g} />
            {Array.from({ length: 18 }, (_, i) => {
              const a = (i / 18) * Math.PI * 2 + i, r = 220 * (1 - ramp(hf, cDis - 14 + (i % 5) * 3, cDis + 24));
              return r > 2 ? <circle key={i} cx={scarX + Math.cos(a) * r} cy={scarY + Math.sin(a) * r * 0.6} r={5} fill="#e8f8ff" opacity={g} /> : null;
            })}
          </g>
        ) : null}
        {g > 0.3 ? <g filter="url(#an-glint)" style={{ mixBlendMode: "screen" }}>
          <Star4 x={scarX + 70} y={scarY - 30} s={0.5 * g} rot={f * 0.8} />
          <Star4 x={scarX - 90} y={scarY + 20} s={0.32 * g} rot={22} />
        </g> : null}
      </g>
    );
  } else if (hf < C0) {
    // B: he turns the hand over, then flexes the fingers
    const t = sm(ramp(hf, B0, B0 + 24));
    const c = Math.cos(Math.PI * t);
    const flex = ramp(hf, B0 + 22, C0);
    const curl = [0, 1, 2, 3, 4].map((i) => 0.5 - 0.5 * Math.cos(Math.max(0, flex * 2 - i * 0.12) * Math.PI * 2));
    shot = (
      <g>
        <DuskRoom f={f} dark={0.3} />
        <g transform={`translate(${540 + j.x} ${j.y}) scale(${Math.max(0.12, Math.abs(c))} 1) translate(-540 0)`}>
          <Hand x={540} y={1290} s={1.9} back={t < 0.5} watch curl={curl.map((v) => v * 0.8)} spread={0.3 + 0.2 * Math.sin(flex * 6)} />
        </g>
      </g>
    );
  } else if (hf < D0) {
    // C: his hand grips a mug
    const k = sm(ramp(hf, C0, C0 + 12));
    shot = (
      <g>
        <DuskRoom f={f} dark={0.35} />
        <g transform={`translate(${j.x} ${j.y})`}>
          <CelMug x={630} y={1060} s={1.25} />
          <Hand x={480} y={1330} s={1.55} rot={10} back watch curl={[0.35, 0.78 * k, 0.8 * k, 0.78 * k, 0.75 * k]} spread={0.15} />
        </g>
      </g>
    );
  } else if (hf < E0) {
    // D: his face — the smile arrives
    shot = (
      <g>
        <DuskRoom f={f} dark={0.4} />
        <g transform={`translate(${j.x} ${j.y})`}>
          <CelFace who="adrian" f={hf} x={540} y={900} s={1.9} expr="neutral" expr2="smile" mix={sm(ramp(hf, D0, D0 + 18))} look={[lerp(0, 0.8, ramp(hf, D0 + 14, E0)), 0.1]} boil light="#ffb38a" id="s2a" />
        </g>
      </g>
    );
  } else {
    // E: he looks to Dr. Nia — she lights up
    shot = (
      <g>
        <DuskRoom f={f} dark={0.4} />
        <g transform={`translate(${j.x} ${j.y})`}>
          <CelFace who="nia" f={hf} x={560} y={900} s={1.9} turn={0.45} expr="surprised" expr2="excited" mix={sm(ramp(hf, E0 + 4, E0 + 20))} look={[-0.6, 0.1]} boil light="#ffb38a" id="s2n" />
        </g>
      </g>
    );
  }
  // F: pencil construction sketch wipes in from the top on "blueprint"
  const wipe = sm(ramp(f, F0, F0 + 10));
  const pf = f - F0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <CelDefs f={f} />
          <PencilDefs f={f} />
          <clipPath id="s2-wipe"><rect x={0} y={0} width={1080} height={1920 * wipe} /></clipPath>
        </defs>
        {wipe < 1 ? (
          <g>
            <g id="s2scene">
              {shot}
              <Motes f={f} />
            </g>
            <CelBloom href="s2scene" />
            <CelGrain />
          </g>
        ) : null}
        {wipe > 0 ? (
          <g clipPath="url(#s2-wipe)">
            <PencilPaper />
            <PencilArm x={540} y={1060} s={1.5} f={f} id="s2p" reveal={sm(ramp(pf, 0, 26))}
              L={{ outline: 1, bones: sm(ramp(pf, 16, 44)), muscle: 0, nerves: 0, vessels: 0, skin: 0, blue: sm(ramp(pf, 30, 56)) }} />
            <path d={`M0,${1920 * wipe} L1080,${1920 * wipe}`} stroke="#39352f" strokeWidth={4} opacity={wipe < 1 ? 0.6 : 0} />
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
