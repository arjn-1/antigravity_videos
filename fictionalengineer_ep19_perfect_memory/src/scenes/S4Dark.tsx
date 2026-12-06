// S4 — THE DARK SIDE OF REMEMBERING (0:34.5–0:50). Night, a dim room, an old concert ticket triggers a
// vivid memory; awkward / argument / failure / heartbreak fragments appear on their words and multiply until she
// holds her head; on line 9 a sharp "YESTERDAY" memory snaps in close as if happening "just now".
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Chapter, cam, ramp, Dust } from "../doc/kit";
import { ArchDefs } from "../doc/arch";
import { MemDefs, MemFrame, Threads, Shards } from "../doc/memory";
import { Person, CAST } from "../doc/people";
import { NightRoom, TableLamp, Sofa, Ticket, VAwkward, VArgument, VFailure, VHeartbreak, VYesterday } from "../doc/x_s45";
import { SANS } from "../doc/palette";
import { ease, eio, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";

export const S4Dark: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cProb = wcue(7, 3, "S4");
  const cEmb = wcue(8, 4, "S4");
  const cPain = wcue(8, 6, "S4");
  const cThings = wcue(8, 9, "S4");
  const cLeave = wcue(8, 14, "S4");
  const cYest = wcue(9, 1, "S4");
  const cJust = wcue(9, 8, "S4");
  // camera: settle on her, push to the ticket, pull back, slow push as memories crowd in
  const tick = eio(ramp(f, cProb - 6, cProb + 22)) * (1 - eio(ramp(f, cEmb - 30, cEmb - 4)));
  const crowd = eio(ramp(f, cLeave, cYest));
  const z = lerp(1.0, 1.04, f / dur) + tick * 0.6 + crowd * 0.1;
  const cx = lerp(540, 560, tick), cy = lerp(900, 1180, tick) - crowd * 40;
  const shake = crowd > 0 ? Math.sin(f * 1.7) * 4 * crowd * (1 - ramp(f, cJust + 10, cJust + 30)) : 0;
  const hold = ease(ramp(f, cLeave - 10, cLeave + 24));
  const yk = ramp(f, cYest - 2, cYest + 10);
  const flash = f >= cJust && f < cJust + 6 ? 1 - (f - cJust) / 6 : 0;
  const r = rng(31);
  const extras = Array.from({ length: 22 }).map((_, i) => ({ x: 80 + r() * 920, y: 300 + r() * 1000, rot: (r() - 0.5) * 30, w: 140 + r() * 120, t: cThings + 6 + i * 5, v: i % 4 }));
  const V = [VAwkward, VArgument, VFailure, VHeartbreak];
  return (
    <AbsoluteFill style={{ background: "#070a12" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ArchDefs /><MemDefs /></defs>
        <g transform={`translate(${shake} 0) ${cam(z, cx, cy)}`}>
          <NightRoom f={f} lampK={1 - 0.4 * crowd} />
          <TableLamp x={130} y={1180} k={1 - 0.4 * crowd} />
          <Sofa y={1300} />
          <Person {...CAST.memo} x={560} y={1640} h={1000} t={f} facing={tick > 0.3 ? 0.2 : -0.2}
            mood={f < cEmb ? "neutral" : "worried"} aL={lerp(12, 150, hold)} eL={lerp(30, 135, hold)} aR={lerp(14, 150, hold)} eR={lerp(30, 135, hold)} />
          {/* seat cushion in front of her lap */}
          <rect x={-20} y={1190} width={1120} height={240} rx={60} fill="#33405e" />
          <rect x={-60} y={1400} width={1200} height={600} fill="#0d1320" />
          {/* coffee table + the ticket that triggers it all */}
          <rect x={300} y={1300} width={520} height={34} rx={10} fill="#3a2a1e" />
          <Ticket x={560} y={1262} s={0.55} rot={-6} glow={ramp(f, cProb - 4, cProb + 12) * (1 - ramp(f, cEmb + 10, cEmb + 40))} />
          <ellipse cx={720} cy={1286} rx={40} ry={12} fill="#c9c2b4" />
          <rect x={690} y={1236} width={60} height={50} rx={8} fill="#e8e2d6" />
        </g>
        {/* cold blue grade */}
        <rect width={1080} height={1920} fill="#0a1a3a" opacity={0.25 + 0.15 * crowd} style={{ mixBlendMode: "multiply" }} />
        {/* the multiplying fragments */}
        {extras.map((e, i) => {
          const Comp = V[e.v];
          const k = ramp(f, e.t, e.t + 8) * (1 - yk * 0.6);
          return k > 0 ? <MemFrame key={i} id={`s4x${i}`} x={e.x} y={e.y} w={e.w} h={e.w * 0.72} rot={e.rot} k={k} tone="dim" f={f}><Comp w={e.w} h={e.w * 0.72} f={f} /></MemFrame> : null;
        })}
        <MemFrame id="s4a" x={250} y={520} w={380} h={270} rot={-7} k={pop(f - cEmb, 12) * (1 - yk * 0.5)} tone="cold" f={f} label="AWKWARD"><VAwkward w={380} h={270} f={f} /></MemFrame>
        <MemFrame id="s4b" x={830} y={600} w={360} h={260} rot={6} k={pop(f - cPain, 12) * (1 - yk * 0.5)} tone="cold" f={f} label="ARGUMENT"><VArgument w={360} h={260} f={f} /></MemFrame>
        <MemFrame id="s4c" x={210} y={1110} w={300} h={220} rot={5} k={pop(f - cThings, 12) * (1 - yk * 0.5)} tone="cold" f={f} label="FAILURE"><VFailure w={300} h={220} f={f} /></MemFrame>
        <MemFrame id="s4d" x={870} y={1120} w={300} h={220} rot={-5} k={pop(f - cLeave + 4, 12) * (1 - yk * 0.5)} tone="cold" f={f} label="HEARTBREAK"><VHeartbreak w={300} h={220} f={f} /></MemFrame>
        <Threads pts={[{ x: 250, y: 520 }, { x: 830, y: 600 }, { x: 210, y: 1110 }, { x: 870, y: 1120 }].filter((_, i) => f > [cEmb, cPain, cThings, cLeave][i])} from={{ x: 560, y: 780 }} f={f} c="#8fd0ff" k={1 - yk * 0.7} />
        <Shards f={f} cx={560} cy={800} r={560} n={50} c="#9fd8ff" op={0.35 + 0.35 * crowd} />
        {/* "YESTERDAY" snaps in close, sharp */}
        {yk > 0 ? (
          <g>
            <rect width={1080} height={1920} fill="#000" opacity={0.35 * yk} />
            <MemFrame id="s4y" x={540} y={600} w={800} h={560} rot={-2} k={pop(f - cYest + 2, 10)} tone="warm" f={f}>
              <VYesterday w={800} h={560} f={f} />
            </MemFrame>
            <text x={540} y={250} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={44} letterSpacing={10} fill="#ffe3a8" opacity={ease(yk)} stroke="#000" strokeOpacity={0.5} strokeWidth={6} paintOrder="stroke">YESTERDAY</text>
            {f > cJust - 2 ? <text x={540} y={1010} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={58} letterSpacing={8} fill="#fff" transform={`translate(0 0) scale(1)`} opacity={ease(ramp(f, cJust - 2, cJust + 6))} stroke="#000" strokeOpacity={0.6} strokeWidth={8} paintOrder="stroke">…OR JUST NOW?</text> : null}
          </g>
        ) : null}
        <Chapter f={f} t0={cProb - 20} dur={cEmb - cProb + 10} title={"WHAT IF YOU\nCOULDN'T FORGET?"} kicker="THE DARK SIDE" x={540} y={230} a="middle" />
        <Dust f={f} n={24} op={0.2} c="#a8c8ff" />
        {flash > 0 ? <rect width={1080} height={1920} fill="#fff" opacity={0.7 * flash} /> : null}
        <FilmLook f={f} grain={0.07} />
        {f < 10 ? <rect width={1080} height={1920} fill="#000" opacity={1 - f / 10} /> : null}
        {f > dur - 10 ? <rect width={1080} height={1920} fill="#000" opacity={(f - (dur - 10)) / 10} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
