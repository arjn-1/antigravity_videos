// S3 — BIOLOGICAL ELECTRICITY! (0:22–0:35). Montage: walking a blacked-out stairwell with a small emergency light he
// powers through its grip contacts; a rescue worker's low-power beacon blinks to life at his touch; an isolated lab
// demo where a pulse travels along a circuit trace to a display; and finally calm control — tiny arcs between his
// fingertips that vanish the instant he relaxes. The energy meter keeps dropping: it's only a little electricity.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ElecDefs, Arc, FingerCharge, EnergyMeter, Beacon, BigHand, handTips } from "../doc/electric";
import { X23Defs, Stairwell, HandLight, Apparatus, Pool, rightHand, wristFor } from "../doc/x_s23";
import { NightDefs, NightCity } from "../doc/night";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const SKIN = "#b07a56", SLEEVE = "#1e2a44";

export const S3Uses: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cBeacon = wcue(4, 7, "S3") + 4;     // after "blackout"
  const cLab = wcue(5, 2, "S3") - 4;        // "could provide a little electricity"
  const cCalm = wcue(5, 9, "S3") - 14;      // "when the world suddenly goes dark"
  const cRelax = wcue(5, 12, "S3") + 2;     // "dark" → arcs vanish

  const level =
    f < cBeacon ? lerp(0.52, 0.45, ramp(f, 0, cBeacon)) :
    f < cLab ? lerp(0.45, 0.38, ramp(f, cBeacon + 12, cLab)) :
    f < cCalm ? lerp(0.38, 0.3, ramp(f, cLab + 10, cCalm)) :
    lerp(0.3, 0.27, ramp(f, cCalm, cRelax));
  const titleK = pop(f - 6, 10) * (1 - ramp(f, cBeacon - 8, cBeacon));

  let shot: React.ReactNode;
  if (f < cBeacon) {
    // stairwell blackout walk with a hand-powered emergency light
    const u = ramp(f, 0, cBeacon);
    const h = 980, X = 470, Y = 1700, walk = f * 0.22;
    const aR = 28, eR = -70;
    const hp = rightHand(X, Y, h, aR, eR, false, walk);
    const on = ease(ramp(f, 6, 18)) * (0.9 + 0.1 * Math.sin(f * 0.7));
    shot = (
      <g transform={cam(lerp(1.05, 1.15, eio(u)), 560, 1150)}>
        <Stairwell f={f} scroll={f * 4} />
        <rect x={-1200} y={-1200} width={3500} height={4400} fill="#000" opacity={0.55} />
        <Pool x={hp.x + 380} y={hp.y + 60} rx={520} ry={360} c="#fff0c8" k={on} />
        <Person {...CAST.volt} x={X} y={Y} h={h} t={f} walk={walk} mood="neutral" aR={aR} eR={eR} />
        <HandLight x={hp.x + 8} y={hp.y - 6} on={on} s={1.1} ang={18} />
        <FingerCharge x={hp.x} y={hp.y} f={f} k={0.45} r={14} />
        <text x={540} y={1850} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={22} letterSpacing={3} fill="#8a96a8">SMALL LED LIGHT · POWERED THROUGH ITS GRIP CONTACTS</text>
      </g>
    );
  } else if (f < cLab) {
    // rescue worker's beacon — his fingertip on its contact makes it blink
    const u = ramp(f, cBeacon, cLab);
    const bx = 560, by = 1180, bs = 2.4;
    const contact = { x: bx + 36 * bs, y: by - 15 * bs };
    const reach = ease(ramp(f, cBeacon, cBeacon + 12));
    const W0 = wristFor(handTips, 2, contact.x + 4, contact.y, 1.15, -80, 0.07);
    const wx = lerp(W0.x + 160, W0.x, reach), wy = W0.y;
    const tip = handTips(wx, wy, 1.15, -80, 0.07).tips[2];
    const on = ramp(f, cBeacon + 14, cBeacon + 18);
    const spark = f >= cBeacon + 12 && f < cBeacon + 17 ? 1 - (f - cBeacon - 12) / 5 : 0;
    shot = (
      <g transform={cam(lerp(1.08, 0.98, eio(u)), 560, 1050)}>
        <NightCity f={f} lights={0} baseY={1100} near />
        <rect x={-600} y={-600} width={2300} height={3200} fill="#000" opacity={0.45} />
        {/* rescue worker: hi-vis sleeve + gloved hand holding the beacon from below */}
        <BigHand x={bx - 40} y={by + 330} s={1.25} rot={-8} skin="#2a2a2e" sleeve="#e8d82a" curl={0.55} spread={0.05} />
        <rect x={bx - 210} y={by + 400} width={330} height={22} fill="#d8dce0" opacity={0.85} transform={`rotate(-8 ${bx - 40} ${by + 330})`} />
        <Beacon x={bx} y={by} on={on} f={f} s={bs} />
        <rect x={contact.x - 6} y={contact.y - 14} width={12} height={28} fill="#c8c8d0" />
        <BigHand x={wx} y={wy} s={1.15} rot={-80} skin={SKIN} sleeve={SLEEVE} glow={0.5} curl={0.2} spread={0.07} />
        <Arc x1={tip[0]} y1={tip[1]} x2={contact.x} y2={contact.y} f={f} k={spark} w={3} branches={2} seed={21} />
        <text x={540} y={1850} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={22} letterSpacing={3} fill="#8a96a8">RESCUE BEACON · SPECIALLY DESIGNED · LOW POWER</text>
      </g>
    );
  } else if (f < cCalm) {
    // isolated lab demo: touch the input electrode → pulse along the trace → display
    const u = ramp(f, cLab, cCalm);
    const touch = ease(ramp(f, cLab, cLab + 10));
    const W0 = wristFor(handTips, 1, 214, 1150, 1.0, 62, 0.06);
    const wx = lerp(W0.x - 140, W0.x, touch), wy = W0.y;
    const tip = handTips(wx, wy, 1.0, 62, 0.06).tips[1];
    const spark = f >= cLab + 10 && f < cLab + 15 ? 1 - (f - cLab - 10) / 5 : 0;
    const pulse = f < cLab + 14 ? -1 : ramp(f, cLab + 14, cLab + 56);
    const disp = ease(ramp(f, cLab + 56, cLab + 64));
    shot = (
      <g transform={cam(lerp(1.0, 1.06, eio(u)), 560, 1040)}>
        <Apparatus f={f} pulse={pulse >= 1 ? -1 : pulse} disp={disp} />
        <BigHand x={wx} y={wy} s={1.0} rot={62} skin={SKIN} sleeve={SLEEVE} glow={0.4 + spark} curl={0.25} spread={0.06} />
        <Arc x1={tip[0]} y1={tip[1]} x2={210} y2={1150} f={f} k={spark} w={3} branches={2} seed={31} />
        <Pool x={210} y={1150} rx={300} k={spark * 2} />
      </g>
    );
  } else {
    // calm control: tiny arcs hop between fingertips, gone the instant he relaxes
    const u = ramp(f, cCalm, dur);
    const relax = ease(ramp(f, cRelax, cRelax + 8));
    const live = f < cRelax ? 1 : 0;
    const lower = eio(ramp(f, cRelax + 18, cRelax + 50));
    const wx = 560, wy = 1330 + lower * 900, s = 1.5;
    const { tips } = handTips(wx, wy, s, -4, 0.15);
    shot = (
      <g transform={cam(lerp(1.0, 1.07, eio(u)), 540, 960)}>
        <rect x={-600} y={-600} width={2300} height={3200} fill="#05070c" />
        <rect x={60} y={260} width={420} height={560} fill="#0c1220" stroke="#1a2232" strokeWidth={10} />
        {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={90 + (i % 5) * 76} y={520 + Math.floor(i / 5) * 90} width={44} height={60} fill="#141a28" />)}
        <g transform="translate(600 3420)"><Person {...CAST.volt} x={0} y={0} h={3300} t={f} mood={lower > 0.5 ? "smile" : "neutral"} /></g>
        <rect x={-600} y={-600} width={2300} height={3200} fill="#000" opacity={0.6 - 0.2 * lower} />
        <Pool x={wx} y={tips[1][1] - 40} rx={420} ry={300} k={live * (0.7 + 0.3 * Math.sin(f * 0.8))} />
        <BigHand x={wx} y={wy} s={s} rot={-4} skin={SKIN} sleeve={SLEEVE} glow={live * 0.7} curl={relax * 0.5} spread={0.15} />
        {live ? tips.slice(0, 3).map((t, i) => (
          <Arc key={i} x1={t[0]} y1={t[1] + 6} x2={tips[i + 1][0]} y2={tips[i + 1][1] + 6} f={f + i} k={0.55 + 0.45 * Math.abs(Math.sin(f * 0.5 + i))} w={1.8} branches={1} seed={40 + i} rough={1.0} />
        )) : null}
        {live ? tips.map((t, i) => <FingerCharge key={`c${i}`} x={t[0]} y={t[1] + 6} f={f + i * 2} k={0.6} r={16} />) : null}
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ElecDefs /><X23Defs /><NightDefs /></defs>
        {shot}
        {titleK > 0.01 ? (
          <g transform={`translate(540 270) scale(${pop(f - 6, 10)}) translate(-540 -270)`} opacity={titleK}>
            <text x={540} y={220} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">BIOLOGICAL</text>
            <text x={540} y={340} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#8fd8ff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">ELECTRICITY!</text>
          </g>
        ) : null}
        <EnergyMeter x={540} y={1615} level={level} k={1} s={0.7} />
        <FilmLook f={f} grain={0.05} />
        {/* quick cut flashes between shots */}
        {[cBeacon, cLab, cCalm].some((c) => f >= c && f < c + 2) ? <rect width={1080} height={1920} fill="#bfe8ff" opacity={0.35} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
