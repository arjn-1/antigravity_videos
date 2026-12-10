// S2 — YOU KNOW WHAT COMES NEXT! (0:09–0:22). Café: a cool echo shows his cup falling and shattering (+00:04) — he
// slides it back from the edge (avoid accidents); the echo shows rain in the window — he picks up his umbrella
// before it starts (unexpected events). A friend arrives: an echo bubble "Want to grab lunch at one?" appears before
// she says it — then she says exactly that. Street: his future self walks one step ahead of him.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TimeDefs, CityIntersection } from "../doc/timefreeze";
import { FutureDefs, Echo, VisionRing } from "../doc/future";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { lerp, eio, pop } from "../kit/common";
import { wcue } from "../timing";
import { Cafe, Table, Cup, Bubble, Chip, Title } from "../doc/x_s23";

const Umbrella: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 ? null : (
  <g opacity={k} transform={`translate(${x} ${y})`}>
    <line x1={0} y1={-260} x2={0} y2={60} stroke="#1a1a1a" strokeWidth={8} />
    <path d="M0,60 q0,30 -26,30" fill="none" stroke="#1a1a1a" strokeWidth={8} />
    <path d="M-26,-260 Q-40,-120 -10,-20 L10,-20 Q40,-120 26,-260 Z" fill="#2a4a8a" />
  </g>
);

export const S2Next: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cAvoid = wcue(2, 2, "S2"), cPrep = wcue(2, 4, "S2"), cUnexp = wcue(2, 6, "S2");
  const cFriend = wcue(3, 0, "S2") - 8, cKnow = wcue(3, 2, "S2"), cSay = wcue(3, 8, "S2");
  const cStreet = wcue(4, 0, "S2") - 6, cStep = wcue(4, 4, "S2");
  const HX = 300, HY = 1900, HH = 920;            // him in the café
  const headY = HY - HH * 0.873;
  let shot: React.ReactNode;
  let overlay: React.ReactNode = null;

  if (f < cStreet) {
    // --- café ---
    const moveU = eio(ramp(f, cAvoid + 10, cAvoid + 24));
    const cupX = f < cFriend ? lerp(860, 650, moveU) : 650;
    const rainEcho = ramp(f, cPrep, cPrep + 10) * (1 - ramp(f, cUnexp + 34, cUnexp + 44));
    const rainReal = ramp(f, cUnexp + 30, cUnexp + 44);
    const umb = ramp(f, cUnexp + 4, cUnexp + 14);
    const friendIn = ramp(f, cFriend, cFriend + 18);
    const fx = lerp(1250, 830, eio(friendIn));
    const echoCup = ramp(f, 6, 14) * (1 - ramp(f, cAvoid + 18, cAvoid + 30));
    const fall = ramp(f, 14, 34);
    const z = f < cFriend ? lerp(1.18, 1.1, ramp(f, 0, cFriend)) : lerp(1.1, 1.04, ramp(f, cFriend, cStreet));
    const cx = f < cFriend ? 620 : 600, cy = f < cFriend ? 1250 : 1200;
    const knowIt = f >= cSay + 12;
    shot = (
      <g transform={cam(z, cx, cy)}>
        <Cafe t={f} rainK={rainReal} />
        {/* echo: rain in the window, before it starts */}
        {rainEcho > 0 && rainReal < 1 ? <g clipPath="url(#s2-win)" filter="url(#fu-cool)" opacity={0.8 * rainEcho * (1 - rainReal)}><Cafe t={f + 300} rainK={1} /></g> : null}
        <Table x={650} y={1300} />
        {/* echo: the cup tipping off the edge and shattering */}
        <Echo render={(t) => (t < 34 ? <Cup x={860} y={1300} fall={ramp(t, 14, 34)} /> : <Cup x={860} y={1300} shatter={ramp(t, 34, 46)} />)} t={f < 14 ? 14 : 14 + (f - 14) * 1.1} k={echoCup} f={f} trails={2} gap={2} broken={ramp(f, cAvoid + 14, cAvoid + 30)} />
        <Cup x={cupX} y={1300} />
        <Person {...CAST.foresight} x={HX} y={HY} h={HH} t={f} aR={f < cFriend ? 14 + 160 * Math.sin(Math.PI * moveU) : 14} eR={30} mood={knowIt ? "smile" : "neutral"} talk={f > cSay + 16 && f < cSay + 40} />
        <Umbrella x={HX - 150} y={HY - 330} k={umb} />
        {friendIn > 0 ? <Person outfit="modern" x={fx} y={HY} h={880} c="#2a7a6a" c2="#2a2a40" skin="#c89a74" hair="#2a1a10" hairLong t={f} flip walk={friendIn < 1 ? f * 0.3 : undefined} talk={f >= cSay - 50 && f < cSay + 6} mood="smile" /> : null}
        <VisionRing x={HX + 10} y={headY} s={1.3} f={f} k={ramp(f, 2, 10) * (1 - ramp(f, cAvoid + 30, cAvoid + 44)) + ramp(f, cFriend + 10, cFriend + 18) * (1 - ramp(f, cSay - 4, cSay + 6))} />
      </g>
    );
    // chips / bubbles in screen space
    overlay = (
      <g>
        <Chip x={830} y={720} text="+00:04" k={echoCup * (f < cAvoid + 14 ? 1 : 0)} />
        {f >= cAvoid + 24 && f < cPrep + 14 ? <g opacity={pop(f - cAvoid - 24, 8)}><Chip x={830} y={720} text="AVOIDED ✓" k={1} c="#7fffb0" /></g> : null}
        <Chip x={540} y={560} text="+00:10 · RAIN" k={rainEcho * (1 - rainReal)} />
        <Bubble x={640} y={640} text="Want to grab lunch at one?" k={ramp(f, cFriend + 16, cFriend + 24) * (1 - ramp(f, cKnow + 30, cKnow + 38))} tx={800} ty={860} echo size={42} />
        <Chip x={640} y={540} text="+00:03" k={ramp(f, cFriend + 16, cFriend + 24) * (1 - ramp(f, cKnow + 30, cKnow + 38))} />
        <Bubble x={640} y={640} text="Want to grab lunch at one?" k={pop(f - (cKnow + 32), 8)} tx={800} ty={860} size={42} />
        {f >= cSay + 10 ? <Bubble x={420} y={820} text="I knew you'd ask!" k={pop(f - cSay - 10, 8)} tx={330} ty={980} size={40} /> : null}
      </g>
    );
  } else {
    // --- street: his future self, one step ahead ---
    const g = f - cStreet;
    const sx = 140 + g * 3.2;
    const me = (t: number, x: number) => <Person {...CAST.foresight} x={x} y={1830} h={640} t={t} walk={t * 0.25} mood="smile" />;
    shot = (
      <g transform={cam(lerp(1.0, 1.08, eio(ramp(f, cStreet, dur))), 560, 1150)}>
        <CityIntersection t={f} hy={1100} rain={false} />
        <Echo render={(t) => me(t, 140 + (t - cStreet) * 3.2)} t={f + 50} k={ramp(f, cStreet + 8, cStreet + 18)} f={f} trails={3} gap={4} />
        {me(f, sx)}
      </g>
    );
    const ex = 140 + (g + 50) * 3.2;
    overlay = (
      <g>
        <Chip x={ex * 1.0} y={1100} text="+1 STEP" k={ramp(f, cStreet + 14, cStreet + 22)} />
        <Title y={300} text="ONE STEP" k={pop(f - cStep + 6, 10)} size={96} />
        <Title y={410} text="AHEAD!" k={pop(f - cStep, 10)} size={96} c="#9fe0ff" />
      </g>
    );
  }

  const titleK = f < cFriend ? pop(f - 4, 10) * (1 - ramp(f, cFriend - 14, cFriend - 2)) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><TimeDefs /><FutureDefs /><clipPath id="s2-win"><rect x={90} y={420} width={900} height={760} /></clipPath></defs>
        {shot}
        {overlay}
        {titleK > 0 ? <g>
          <Title y={230} text="YOU KNOW WHAT" k={titleK} size={82} />
          <Title y={330} text="COMES NEXT!" k={titleK} size={82} c="#9fe0ff" />
        </g> : null}
        <FilmLook f={f} grain={0.04} />
        {(f >= cStreet && f < cStreet + 3) ? <rect width={1080} height={1920} fill="#fff" opacity={0.6} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
