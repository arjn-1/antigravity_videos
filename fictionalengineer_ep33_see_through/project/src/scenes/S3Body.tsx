// S3 — THE HUMAN BODY REVEALED (0:21–0:33). Ethan raises his hand and looks at it; the skin clears like
// Style-59 glass: bones, then muscles and tendons, then arteries and veins inside it; the camera pushes in and
// a Style-87 liquid boundary drops us into a Style-81 microscope view of red cells flowing in a vessel; then a
// Style-85 board of the nervous system: traces branch from the spine to each fingertip and impulses race up
// to the brain. Code-drawn visualisation, not real medical imaging.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FaceCU } from "../components/faces";
import { lerp, ramp, sm } from "../components/ui";
import { GlassCanvas } from "../styles/glass-product/GlassCanvas";
import { drawGlass } from "../styles/glass-product/glass";
import { ARM_OUTLINE, BRAIN, NERVE_TIPS, Street, handShot } from "../styles/glass-product/x_s23";
import { LiquidReveal } from "../styles/liquid-motion/liquid";
import { Eyepiece } from "../styles/microscope/micro";
import { CircuitDefs, Chip, Impulse, MONO, Sheen, Traces, route, routeTraces } from "../styles/circuit-board/circuit";
import { wcue } from "../timing";

const SS = 0.75;
const Tag: React.FC<{ text: string; k: number; x: number; y: number; to: [number, number]; c?: string }> = ({ text, k, x, y, to, c = "#bfefff" }) =>
  k > 0.01 ? (
    <g opacity={Math.min(1, k)}>
      <line x1={x} y1={y - 10} x2={to[0]} y2={to[1]} stroke={c} strokeWidth={2} opacity={0.7} />
      <circle cx={to[0]} cy={to[1]} r={6} fill={c} />
      <rect x={x - 12} y={y - 40} width={text.length * 19 + 24} height={50} rx={8} fill="#04121c" opacity={0.65} stroke={c} strokeOpacity={0.5} />
      <text x={x} y={y - 6} fontFamily={MONO} fontWeight={700} fontSize={30} letterSpacing={2} fill={c}>{text}</text>
    </g>
  ) : null;

const TRACES = routeTraces(70, 400, [0, 0, 1080, 1920]);
const NERVES = NERVE_TIPS.map(([x, y], i) => {
  const mid: [number, number] = [490 + i * 8, 1120];
  return `${route([x, y], [x + (mid[0] - x) * 0.4, 900], 0.5)} ${route([x + (mid[0] - x) * 0.4, 900], mid, 0.5).replace("M", "L")} L${mid[0]},1500 L${mid[0]},1700`;
});
const SPINE = `M540,1700 L540,1840`;
const UP = `M820,1820 L960,1680 L960,600 L700,${BRAIN[1] + 60} L${BRAIN[0] + 60},${BRAIN[1] + 60}`;

export const S3Body: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cHuman = wcue(5, 6, "S3"), cBones = wcue(6, 0, "S3"), cMus = wcue(6, 1, "S3"), cBlood = wcue(6, 2, "S3"), cVes = wcue(6, 3, "S3"), cNerve = wcue(6, 5, "S3");
  const tHand = 46, tMicro = cBlood - 4, tNerve = cNerve + 18;
  // 1) Ethan looks down at his raised hand
  const face = (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, filter: "blur(10px)", transform: "scale(1.15)" }}><Street f={f} pan={900} peds={false} /></div>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <rect width={1080} height={1920} fill="#0a1220" opacity={0.25} />
        <FaceCU who="ethan" f={f + 500} x={500} y={900} s={2.1} expr="neutral" expr2="surprise" mix={sm(ramp(f, 10, 36))} glow={0.9} look={[0.5, 0.9]} tilt={-6} id="s3f" />
        {/* his hand rising into the bottom of frame */}
        <g transform={`translate(${lerp(820, 760, sm(ramp(f, 0, 30)))} ${lerp(2300, 1500, sm(ramp(f, 0, 30)))}) rotate(-8)`}>
          <rect x={-90} y={60} width={180} height={500} rx={60} fill="#1d2a44" />
          <path d="M-110,60 C-120,-60 -100,-150 -70,-160 L-60,-300 C-58,-330 -20,-330 -18,-300 L-14,-170 L-10,-330 C-8,-360 34,-360 36,-330 L32,-170 L42,-310 C44,-340 84,-338 82,-306 L72,-150 L90,-250 C94,-278 128,-272 124,-244 L104,-80 C100,0 110,40 100,70 Z" fill="#b9805c" />
          <path d="M-110,40 C-170,-20 -190,-80 -170,-100 C-150,-110 -120,-60 -96,-30" fill="#b9805c" />
        </g>
      </svg>
    </AbsoluteFill>
  );
  // 2) the glass hand
  const solidity = 1 - sm(ramp(f, cHuman - 6, cBones + 4));
  const push = sm(ramp(f, tHand, tMicro + 10));
  const layers = { bone: sm(ramp(f, cHuman, cBones + 6)), tendon: sm(ramp(f, cMus - 4, cMus + 8)), vessel: sm(ramp(f, cBlood - 10, cBlood + 2)) };
  const handView = (
    <AbsoluteFill>
      <GlassCanvas f={f} ss={SS} paint={(ctx, t) => drawGlass(f, t, ctx, handShot(f, solidity, push, layers))} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <Tag text="BONE" k={ramp(f, cBones - 2, cBones + 6)} x={90} y={420} to={[470, 640]} />
        <Tag text="MUSCLE" k={ramp(f, cMus - 2, cMus + 6)} x={700} y={1280} to={[620, 1120]} c="#ffb0a8" />
        <Tag text="VESSEL" k={ramp(f, cBlood - 6, cBlood + 2)} x={90} y={1250} to={[430, 1060]} c="#ff8a8a" />
      </svg>
    </AbsoluteFill>
  );
  // 3) microscope: blood cells in a vessel
  const micro = (
    <AbsoluteFill>
      <Eyepiece f={f} specimen="blood" flow={1} lx={540} ly={820} lr={500} focus={Math.max(0, 8 - (f - tMicro) * 0.5)} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <text x={540} y={1420 - 40} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} letterSpacing={4} fill="#cfd6e0" opacity={0.0}>.</text>
        <text x={540} y={250} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} letterSpacing={4} fill="#cfd6e0" opacity={ramp(f, tMicro + 8, tMicro + 18)}>RED BLOOD CELLS · CAPILLARY</text>
      </svg>
    </AbsoluteFill>
  );
  // 4) the nervous system as a circuit board
  const nk = sm(ramp(f, tNerve, tNerve + 30));
  const nerve = (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <CircuitDefs id="s3n" />
      <rect width={1080} height={1920} fill="#0b3b2a" />
      <rect width={1080} height={1920} filter="url(#s3n-weave)" opacity={0.55} />
      <Traces traces={TRACES} f={f} idle={20} />
      <path d={ARM_OUTLINE} fill="#082a1e" stroke="#d9b25a" strokeWidth={7} strokeLinejoin="round" opacity={0.95} />
      {NERVES.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="#d9b25a" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
          <path d={d} fill="none" stroke="#7d5f1f" strokeWidth={4} strokeLinejoin="round" />
          {[0, 1, 2].map((k) => <Impulse key={k} id="s3n" d={d} u={1.1 - (((f - tNerve) * 0.022 + i * 0.17 + k * 0.4) % 1.3)} w={12} col={k % 2 ? "#7fffc8" : "#ffcf6b"} />)}
        </g>
      ))}
      <path d={SPINE} fill="none" stroke="#d9b25a" strokeWidth={14} />
      <path d={UP} fill="none" stroke="#d9b25a" strokeWidth={12} strokeLinejoin="round" />
      {[0, 1].map((k) => <Impulse key={k} id="s3n" d={UP} u={((f - tNerve) * 0.018 + k * 0.5) % 1.2} w={14} col="#ffcf6b" />)}
      {NERVE_TIPS.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={16} fill="#d9b25a" /><circle cx={x} cy={y} r={7} fill="#04100b" /></g>)}
      <g filter={(f - tNerve) % 24 < 8 ? "url(#s3n-glow)" : undefined}><Chip x={BRAIN[0]} y={BRAIN[1]} s={190} label="BRAIN" /></g>
      <text x={150} y={1240} fontFamily={MONO} fontWeight={700} fontSize={30} fill="#eaf4e6" opacity={nk}>NERVES · SIGNALS TO THE BRAIN</text>
      <Sheen id="s3n" f={f - tNerve} t0={20} />
    </svg>
  );
  let view: React.ReactNode;
  if (f < tHand) view = face;
  else if (f < tMicro) view = <LiquidReveal f={f} k={sm(ramp(f, tHand, tHand + 18))} cx={760} cy={1100} a={face} b={handView} id="s3a" />;
  else if (f < tNerve) view = <LiquidReveal f={f} k={sm(ramp(f, tMicro, tMicro + 16))} cx={540} cy={1000} seed={5} a={handView} b={micro} rim="#ffd0c8" id="s3b" />;
  else view = <LiquidReveal f={f} k={sm(ramp(f, tNerve, tNerve + 18))} cx={540} cy={820} seed={8} a={micro} b={nerve} rim="#b6ffdc" id="s3c" />;
  void dur;
  return <AbsoluteFill style={{ background: "#000" }}>{view}</AbsoluteFill>;
};
