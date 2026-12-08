// S4 — INSPIRED BY ELECTRIC EELS (0:35–0:51). A real electric eel in a dark river, its electric organ glowing
// along the body as it discharges; push into his palm and into a FICTIONAL organ: stacked electrocyte-like cells,
// ions across membranes, a nerve signal firing them together, small voltages adding up, a pulse travelling to his
// hand. Then REAL nerves: tiny ~0.1 V action potentials — far too weak for sparks.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ElecDefs, Arc, BigHand, handTips } from "../doc/electric";
import { OceanDefs, Water, GodRays, Bubbles, Snow, Kelp, Rocks } from "../doc/ocean";
import { X45Defs, Eel, ElectrocyteStack, Neuron, Scope } from "../doc/x_s45";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const SKIN = "#b07a56", SLEEVE = "#1e2a44";

const Label: React.FC<{ y: number; text: string; k: number; c?: string; size?: number }> = ({ y, text, k, c = "#9fe8ff", size = 30 }) =>
  k > 0 ? (
    <g opacity={k}>
      <rect x={540 - (text.length * size * 0.36 + 40)} y={y - size - 8} width={(text.length * size * 0.36 + 40) * 2} height={size + 30} rx={12} fill="rgba(4,8,14,0.72)" stroke={c} strokeWidth={2} />
      <text x={540} y={y + 2} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={size} letterSpacing={2} fill={c}>{text}</text>
    </g>
  ) : null;

export const S4Eel: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cEels = wcue(6, 5, "S4");
  const cIn = wcue(7, 0, "S4") - 10;
  const cTissue = cIn + 30;
  const cElec = wcue(7, 3, "S4");
  const cFire = wcue(7, 5, "S4");
  const cAdd = wcue(7, 6, "S4");
  const cPulse = wcue(7, 10, "S4");
  const cZap = wcue(7, 13, "S4");
  const cNerve = wcue(8, 0, "S4") - 8;
  const cStrong = wcue(8, 8, "S4");
  const titleK = pop(f - 8, 10) * (1 - ramp(f, cIn + 10, cIn + 20));

  let shot: React.ReactNode;
  let overlay: React.ReactNode = null;
  if (f < cIn) {
    const u = f / cIn;
    const pulse = f >= cEels - 2 && f < cEels + 30 ? Math.max(0, 1 - Math.abs(f - (cEels + 4)) / 10) + (f > cEels + 14 && f < cEels + 24 ? 0.6 : 0) : 0;
    const ex = lerp(380, 60, u);
    shot = (
      <g transform={cam(lerp(1.05, 1.2, u), 540, 960)}>
        <Water id="o" />
        <GodRays f={f} k={0.25} id="o" n={5} />
        <Snow f={f} n={70} op={0.4} />
        <Kelp x={-40} y={1800} h={900} f={f} seed={2} c="#1a3a22" />
        <Kelp x={1040} y={1800} h={1100} f={f} seed={5} c="#163220" />
        <Rocks y={1640} c="#1a2a1e" seed={6} amp={90} />
        <Eel x={ex} y={900} len={880} f={f} organ={ease(ramp(f, 30, 60))} pulse={pulse} />
        {pulse > 0.3 ? [0, 1, 2].map((i) => <Arc key={i} x1={ex + 200 + i * 200} y1={930} x2={ex + 260 + i * 200} y2={1010 + i * 20} f={f + i} k={pulse} w={2} branches={1} seed={i + 3} />) : null}
        <Bubbles f={f} x={ex + 20} y={890} n={8} seed={3} />
        <rect x={-600} y={-600} width={2300} height={3200} fill="#0a1a08" opacity={0.35} />
      </g>
    );
    overlay = <Label y={1230} text="REAL: ELECTRIC EEL · ELECTRIC ORGAN" k={ease(ramp(f, cEels - 10, cEels + 4))} c="#bff0ff" size={30} />;
  } else if (f < cTissue) {
    // push into his palm; circle wipe into the tissue
    const u = eio(ramp(f, cIn, cTissue));
    shot = (
      <g>
        <g transform={cam(lerp(1, 7, u), 560, 1080)}>
          <rect x={-500} y={-500} width={2100} height={2900} fill="#07090f" />
          <BigHand x={560} y={1330} s={2.0} rot={-6} skin={SKIN} sleeve={SLEEVE} />
        </g>
        <clipPath id="s4w"><circle cx={540} cy={960} r={1200 * ramp(f, cIn + 14, cTissue)} /></clipPath>
        <g clipPath="url(#s4w)">
          <rect x={0} y={0} width={1080} height={1920} fill="#14040a" />
          <ElectrocyteStack cx={540} cy={720} w={760} h={480} f={f} charge={1} ions={1} />
        </g>
      </g>
    );
  } else if (f < cNerve) {
    const fire = f >= cFire && f < cFire + 45 ? (f - cFire) / 45 : -1;
    const fire2 = f >= cZap - 20 && f < cZap + 10 ? (f - (cZap - 20)) / 30 : -1;
    const nCells = Math.round(lerp(0, 4000, ease(ramp(f, cAdd, cPulse))));
    const volts = Math.round(nCells * 0.15);
    const pu = ramp(f, cPulse, cZap);
    // pathway from the organ down to the hand on the right
    const path = (t: number) => {
      const p0 = { x: 920, y: 720 }, p1 = { x: 1040, y: 900 }, p2 = { x: 840, y: 1000 };
      return { x: (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * p1.x + t * t * p2.x, y: (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * p1.y + t * t * p2.y };
    };
    const hand = handTips(780, 1330, 0.62, -10);
    const zapK = f >= cZap && f < cZap + 16 ? 1 - (f - cZap) / 16 : 0;
    const pp = path(pu);
    shot = (
      <g transform={cam(lerp(1.0, 1.04, ramp(f, cTissue, cNerve)), 540, 960)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#14040a" />
        {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={(i * 173) % 1100} cy={(i * 331) % 1900} rx={120} ry={60} fill="#2a0a12" opacity={0.6} />)}
        <ElectrocyteStack cx={480} cy={720} w={760} h={480} f={f} fire={Math.max(fire, fire2)} charge={1} ions={1 - 0.6 * ramp(f, cFire, cFire + 10)} />
        {/* nerve running over the stack */}
        <path d="M60,440 C300,420 600,460 900,430" stroke="#e8d8a0" strokeWidth={10} fill="none" opacity={0.8} />
        {fire >= 0 ? <circle cx={60 + 840 * fire} cy={440 - 5} r={18} fill="#ffffff" /> : null}
        {fire >= 0 ? <circle cx={60 + 840 * fire} cy={440 - 5} r={44} fill="#ffe08a" opacity={0.4} /> : null}
        <text x={60} y={415} fontFamily={SANS} fontWeight={700} fontSize={22} letterSpacing={3} fill="#e8d8a0" opacity={ease(ramp(f, cFire - 10, cFire))}>NERVE SIGNAL</text>
        {/* pathway to the hand */}
        <path d="M920,720 Q1040,900 840,1000" stroke="#7a3a4a" strokeWidth={22} fill="none" strokeLinecap="round" />
        {pu > 0 && pu < 1 ? <><circle cx={pp.x} cy={pp.y} r={20} fill="#ffffff" /><circle cx={pp.x} cy={pp.y} r={54} fill="#9fe8ff" opacity={0.4} /></> : null}
        <BigHand x={780} y={1330} s={0.62} rot={-10} skin={SKIN} sleeve={SLEEVE} glow={zapK + 0.3 * pu} />
        <Arc x1={hand.tips[1][0]} y1={hand.tips[1][1]} x2={hand.tips[2][0]} y2={hand.tips[2][1] - 4} f={f} k={zapK} w={3} branches={3} rough={1.6} hold={1} />
      </g>
    );
    overlay = (
      <g>
        <Label y={240} text="FICTIONAL ORGAN · NOT IN REAL HUMANS" k={ease(ramp(f, cTissue, cTissue + 10))} c="#ffd0d8" size={30} />
        <Label y={320} text="ELECTROCYTE-LIKE CELLS" k={ease(ramp(f, cElec - 4, cElec + 6))} c="#9fe8ff" size={28} />
        {f >= cAdd - 4 ? (
          <g opacity={ease(ramp(f, cAdd - 4, cAdd + 6))}>
            <rect x={40} y={1030} width={560} height={200} rx={18} fill="rgba(4,8,14,0.8)" stroke="#9fe8ff" strokeWidth={2} />
            <text x={70} y={1080} fontFamily={SANS} fontWeight={700} fontSize={24} fill="#cfe8ff">≈ 0.15 V PER CELL ×</text>
            <text x={70} y={1140} fontFamily={SANS} fontWeight={800} fontSize={48} fill="#ffffff">{nCells.toLocaleString("en-US")} CELLS</text>
            <text x={70} y={1200} fontFamily={SANS} fontWeight={800} fontSize={40} fill="#9fe8ff">= {volts} V PULSE</text>
          </g>
        ) : null}
        <text x={540} y={1270} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} fill="#cfd8e4" opacity={ease(ramp(f, cPulse, cPulse + 10))}>Real eels stack thousands of cells to reach several hundred volts.</text>
      </g>
    );
  } else {
    const u = ramp(f, cNerve, dur);
    const spikes = [cNerve + 6, cNerve + 30, cNerve + 52, cNerve + 70, cNerve + 95, cNerve + 112];
    const blips = spikes.map((s) => (f - s) / 40);
    const cmpK = ease(ramp(f, cStrong - 14, cStrong));
    shot = (
      <g transform={cam(lerp(1.0, 1.05, u), 540, 960)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#0a1410" />
        {Array.from({ length: 10 }).map((_, i) => <ellipse key={i} cx={(i * 211) % 1100} cy={300 + ((i * 377) % 900)} rx={150} ry={70} fill="#12221a" opacity={0.7} />)}
        <g opacity={1 - cmpK * 0.85}><Neuron x={240} y={560} x2={960} y2={880} blips={blips} /></g>
        <Scope x={90} y={1000} w={900} h={260} f={f} spikes={spikes} amp={0.55} label="NERVE IMPULSE ≈ 0.1 V" />
        {cmpK > 0 ? (
          <g opacity={cmpK}>
            <text x={120} y={500} fontFamily={SANS} fontWeight={700} fontSize={28} fill="#cfe8ff">PEAK VOLTAGE</text>
            <text x={120} y={580} fontFamily={SANS} fontWeight={700} fontSize={26} fill="#7fffa0">HUMAN NERVE</text>
            <rect x={420} y={550} width={6} height={40} fill="#7fffa0" />
            <text x={440} y={582} fontFamily={SANS} fontWeight={800} fontSize={30} fill="#7fffa0">0.1 V</text>
            <text x={120} y={680} fontFamily={SANS} fontWeight={700} fontSize={26} fill="#9fe8ff">ELECTRIC EEL</text>
            <rect x={420} y={650} width={540 * ease(ramp(f, cStrong - 14, cStrong + 10))} height={40} fill="#9fe8ff" />
            <text x={440} y={760} fontFamily={SANS} fontWeight={800} fontSize={30} fill="#9fe8ff">UP TO ~600 V</text>
          </g>
        ) : null}
      </g>
    );
    overlay = <Label y={250} text="REAL: NERVE SIGNALS ≈ 0.1 V · FAR TOO WEAK FOR SPARKS" k={ease(ramp(f, cNerve + 4, cNerve + 14))} c="#7fffa0" size={24} />;
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ElecDefs /><X45Defs /><OceanDefs d={0.75} id="o" /></defs>
        {shot}
        {overlay}
        {titleK > 0 ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={100} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">INSPIRED BY</text>
            <text x={540} y={345} textAnchor="middle" fontFamily={SERIF} fontSize={100} fill="#8fd8ff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">ELECTRIC EELS</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
      </svg>
    </AbsoluteFill>
  );
};
