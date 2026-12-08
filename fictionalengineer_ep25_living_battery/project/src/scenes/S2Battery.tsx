// S2 — YOUR BODY = A POWER SOURCE? (0:09–0:22). Dark room: he raises a hand and concentrates (meter fills); his
// fingertip on one brass contact sends a tiny arc across the gap to the other; fingertips on the demo device's
// copper pads light a small LED lamp (meter drops); a touch powers a low-power emergency beacon; in the lamp-lit
// room he looks at his hands, amazed. The meter shows the energy is limited.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ElecDefs, DarkRoom, Arc, FingerCharge, EnergyMeter, LEDLamp, Beacon, BigHand, handTips } from "../doc/electric";
import { X23Defs, TerminalBlock, TB, Pool, wristFor } from "../doc/x_s23";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const SKIN = "#b07a56", SLEEVE = "#1e2a44";

export const S2Battery: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cTB = 42;
  const cPulse = wcue(2, 5, "S2");          // "pulses"
  const cLamp = wcue(2, 6, "S2") - 4;       // "light small devices"
  const cEmer = wcue(2, 13, "S2") - 6;      // "emergency equipment"
  const cWide = wcue(3, 0, "S2") - 10;      // "Your body would become…"
  const cBatt = wcue(3, 7, "S2");           // "battery"

  // stored energy: fills while concentrating, drops with each use
  const level =
    f < cTB ? lerp(0.15, 0.62, ease(ramp(f, 4, cTB))) :
    f < cLamp ? lerp(0.62, 0.9, ease(ramp(f, cTB, cPulse - 2))) - 0.08 * ramp(f, cPulse, cPulse + 8) :
    f < cEmer ? lerp(0.82, 0.62, ramp(f, cLamp + 10, cEmer)) :
    f < cWide ? lerp(0.62, 0.52, ramp(f, cEmer + 8, cWide)) : 0.52;
  const titleK = pop(f - 6, 10) * (1 - ramp(f, cLamp - 6, cLamp));

  let shot: React.ReactNode;
  if (f < cTB) {
    const u = ramp(f, 0, cTB);
    const raise = ease(ramp(f, 4, 26));
    const h = 1150, X = 540, Y = 1720;
    const hand = { x: X + 70 * (h / 790) + 20, y: Y - h * 0.98 };
    shot = (
      <g transform={cam(lerp(1.0, 1.12, eio(u)), 540, 1100)}>
        <DarkRoom f={f + 300} />
        <Person {...CAST.volt} x={X} y={Y} h={h} t={f} mood="stern" aR={lerp(8, 168, raise)} eR={lerp(8, -6, raise)} />
        <rect x={-600} y={-600} width={2300} height={3200} fill="#000" opacity={0.35} />
        <FingerCharge x={hand.x} y={hand.y} f={f} k={raise * ease(ramp(f, 14, cTB))} r={22} />
        <Pool x={hand.x} y={hand.y + 200} rx={360} k={raise * ramp(f, 14, cTB)} />
      </g>
    );
  } else if (f < cLamp) {
    // close-up: fingertip on contact A, a tiny arc jumps the gap to contact B
    const u = ramp(f, cTB, cLamp);
    const tb = TB(560, 1250, 1.6);
    const s = 1.05;
    const touch = ease(ramp(f, cTB + 2, cPulse - 6));
    const W0 = wristFor(handTips, 1, tb.a.x - 6, tb.a.y - 16, s, 150, 0.08);
    const wx = lerp(W0.x - 160, W0.x, touch), wy = lerp(W0.y - 220, W0.y, touch);
    const tips = handTips(wx, wy, s, 150, 0.08).tips;
    const fire = (t0: number) => (f >= t0 && f < t0 + 5 ? 1 - (f - t0) / 5 : 0);
    const k = Math.max(fire(cPulse), fire(cPulse + 9) * 0.7, fire(cPulse + 15) * 0.5);
    shot = (
      <g transform={cam(lerp(1.0, 1.08, eio(u)), 560, 1050)}>
        <rect x={-600} y={-600} width={2300} height={3200} fill="#080b12" />
        <rect x={-600} y={1300} width={2300} height={900} fill="#15110e" />
        <rect x={-600} y={1295} width={2300} height={8} fill="#2a221c" />
        <TerminalBlock x={560} y={1290} s={1.6} glow={k} />
        <BigHand x={wx} y={wy} s={s} rot={150} skin={SKIN} sleeve={SLEEVE} glow={0.4 + 0.6 * k} curl={0.1} spread={0.08} />
        <FingerCharge x={tips[1][0]} y={tips[1][1]} f={f} k={0.5 + 0.5 * touch} r={20} />
        <Arc x1={tb.a.x + 20} y1={tb.a.y} x2={tb.b.x - 20} y2={tb.b.y} f={f} k={k} w={3.4} branches={3} hold={1} seed={6} rough={0.9} />
        <Pool x={560} y={1220} rx={420} ry={260} k={k * 2} />
      </g>
    );
  } else if (f < cEmer) {
    // fingertips on the copper pads: current flows along the wire, the LED lamp comes up
    const u = ramp(f, cLamp, cEmer);
    const lampX = 780, lampY = 1300, ls = 1.25;
    const padA = { x: lampX - 175 * ls, y: lampY - 14 * ls }, padB = { x: lampX - 255 * ls, y: lampY - 14 * ls };
    const down = ease(ramp(f, cLamp, cLamp + 14));
    const wx = (padA.x + padB.x) / 2 + 10, wy = lerp(900, 1040, down);
    const tips = handTips(wx, wy, 1.0, 180).tips;
    const on = ease(ramp(f, cLamp + 16, cLamp + 46)) * (0.85 + 0.15 * Math.sin(f * 0.4));
    const spark = f >= cLamp + 14 && f < cLamp + 19 ? 1 - (f - cLamp - 14) / 5 : 0;
    const flow = Array.from({ length: 5 }).map((_, i) => ((f - cLamp) * 0.05 + i / 5) % 1);
    shot = (
      <g transform={cam(lerp(1.15, 1.0, eio(u)), 620, 1080)}>
        <DarkRoom f={f} light={on * 0.6} lx={lampX} ly={lampY - 180} />
        <rect x={-600} y={1300} width={2300} height={30} fill="#2a2420" />
        <rect x={-600} y={1330} width={2300} height={800} fill="#100d0b" />
        <LEDLamp x={lampX} y={lampY} on={on} s={ls} />
        {/* current along the wire (pads → lamp) */}
        {f > cLamp + 14 ? flow.map((p, i) => <circle key={i} cx={lerp(padA.x + 40, lampX - 40 * ls, p)} cy={lampY - 7 * ls} r={6} fill="#bfeaff" opacity={0.8} />) : null}
        <BigHand x={wx} y={wy} s={1.0} rot={180} skin={SKIN} sleeve={SLEEVE} glow={0.6} curl={0.1} spread={0.06} />
        <Arc x1={tips[1][0]} y1={tips[1][1]} x2={padA.x} y2={padA.y} f={f} k={spark} w={2.5} branches={1} seed={3} />
        <Arc x1={tips[2][0]} y1={tips[2][1]} x2={padB.x + 20} y2={padB.y} f={f + 1} k={spark} w={2.5} branches={1} seed={8} />
        <Pool x={lampX} y={lampY - 150} rx={700} c="#ffe8b0" k={on} />
      </g>
    );
  } else if (f < cWide) {
    // emergency beacon (low power) lights from a fingertip touch on its contact
    const u = ramp(f, cEmer, cWide);
    const bx = 620, by = 1250, bs = 2.6;
    const contact = { x: bx - 36 * bs, y: by - 15 * bs };
    const reach = ease(ramp(f, cEmer, cEmer + 12));
    const W0 = wristFor(handTips, 1, contact.x - 4, contact.y, 1.2, 80, 0.07);
    const wx = lerp(W0.x - 160, W0.x, reach), wy = W0.y;
    const tip = handTips(wx, wy, 1.2, 80, 0.07).tips[1];
    const on = ramp(f, cEmer + 14, cEmer + 20);
    const spark = f >= cEmer + 12 && f < cEmer + 17 ? 1 - (f - cEmer - 12) / 5 : 0;
    shot = (
      <g transform={cam(lerp(1.0, 1.08, u), 560, 1080)}>
        <rect x={-600} y={-600} width={2300} height={3200} fill="#07090e" />
        <rect x={-600} y={1250} width={2300} height={900} fill="#16120f" />
        <Beacon x={bx} y={by} on={on} f={f} s={bs} />
        <rect x={contact.x - 6} y={contact.y - 14} width={12} height={28} fill="#c8c8d0" />
        <BigHand x={wx} y={wy} s={1.2} rot={80} skin={SKIN} sleeve={SLEEVE} glow={0.5} curl={0.2} spread={0.07} />
        <Arc x1={tip[0]} y1={tip[1]} x2={contact.x} y2={contact.y} f={f} k={spark} w={3} branches={2} seed={12} />
        <text x={620} y={1330} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={26} letterSpacing={4} fill="#8a96a8">EMERGENCY BEACON · LOW POWER</text>
      </g>
    );
  } else {
    // lamp-lit room: he looks at his hands, amazed
    const u = ramp(f, cWide, dur);
    const h = 1150, X = 540, Y = 1720;
    const glowK = 0.5 + 0.3 * Math.sin(f * 0.3);
    const L = { x: X - 70 * (h / 790) - 60, y: Y - h * 0.62 }, R = { x: X + 70 * (h / 790) + 60, y: Y - h * 0.62 };
    shot = (
      <g transform={cam(lerp(1.0, 1.18, eio(u)), 540, lerp(1150, 1000, eio(u)))}>
        <DarkRoom f={f} light={0.5} lx={160} ly={1100} />
        <LEDLamp x={160} y={1300} on={0.9} s={1.0} />
        <Pool x={160} y={1150} rx={800} c="#ffe8b0" k={0.9} />
        <Person {...CAST.volt} x={X} y={Y} h={h} t={f} mood="smile" aL={22} aR={22} eL={118} eR={118} />
        <FingerCharge x={L.x} y={L.y} f={f} k={glowK} r={18} />
        <FingerCharge x={R.x} y={R.y} f={f + 5} k={glowK} r={18} />
        <Pool x={X} y={Y - h * 0.8} rx={260} k={glowK} />
      </g>
    );
  }

  const meterPulse = 1 + 0.08 * Math.max(0, Math.sin(Math.PI * ramp(f, cBatt - 2, cBatt + 12)));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ElecDefs /><X23Defs /></defs>
        {shot}
        {titleK > 0.01 ? (
          <g transform={`translate(540 270) scale(${pop(f - 6, 10)}) translate(-540 -270)`} opacity={titleK}>
            <text x={540} y={220} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">YOUR BODY =</text>
            <text x={540} y={340} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#8fd8ff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">A POWER SOURCE?</text>
          </g>
        ) : null}
        <EnergyMeter x={540} y={1690} level={level} k={ease(ramp(f, 4, 14))} s={0.85 * meterPulse} />
        <FilmLook f={f} grain={0.05} />
      </svg>
    </AbsoluteFill>
  );
};
