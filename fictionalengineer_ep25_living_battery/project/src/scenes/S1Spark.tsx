// S1 — HUMANS BECOME LIVING BATTERIES! (0:00–0:09). Dark room; his hand reaches for the metal door handle — a
// bright blue spark jumps fingertip → metal; he jerks back. Extreme close-up of his fingers: faint threads crawl
// over the skin, the glow at his fingertips grows. Then an arc between his two hands lights his face.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ElecDefs, DarkRoom, DOOR_HANDLE, Arc, FingerCharge, SkinThreads, BigHand, handTips } from "../doc/electric";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const SKIN = "#b07a56", SLEEVE = "#1e2a44";

export const S1Spark: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const SP = 20;                                   // the first spark
  const cCU = 50;                                  // finger close-up
  const cFace = wcue(1, 4, "S1") - 4;              // "using nothing but your own hands"
  const titleK = pop(f - 28, 10);

  let shot: React.ReactNode;
  let flash = 0;
  if (f < cCU) {
    // hand enters from the left toward the handle, then recoils after the spark
    const reach = ease(ramp(f, 0, SP));
    const recoil = ease(ramp(f, SP + 2, SP + 9));
    const wx = lerp(-180, DOOR_HANDLE.x - 300, reach) - recoil * 220;
    const wy = DOOR_HANDLE.y + 60 + recoil * 40;
    const s = 0.75;
    const { tips } = handTips(wx, wy, s, 80);
    const tip = tips[1];
    const sparkK = f >= SP && f < SP + 6 ? 1 - (f - SP) / 6 : 0;
    flash = f >= SP && f < SP + 3 ? 1 - (f - SP) / 3 : 0;
    shot = (
      <g transform={cam(lerp(1.5, 1.7, f / cCU), DOOR_HANDLE.x - 80, DOOR_HANDLE.y)}>
        <DarkRoom f={f} light={sparkK} lx={DOOR_HANDLE.x} ly={DOOR_HANDLE.y} />
        <BigHand x={wx} y={wy} s={s} rot={80} skin={SKIN} sleeve={SLEEVE} glow={sparkK} spread={0.08} curl={0.15} />
        <Arc x1={tip[0]} y1={tip[1]} x2={DOOR_HANDLE.x - 22} y2={DOOR_HANDLE.y} f={f} k={sparkK} w={5} branches={6} hold={1} seed={2} rough={0.9} />
      </g>
    );
  } else if (f < cFace) {
    const u = ramp(f, cCU, cFace);
    const s = lerp(1.9, 2.1, u);
    const wx = 560, wy = 1330;
    const { tips } = handTips(wx, wy, s, -6);
    const g = ease(ramp(f, cCU + 10, cFace - 10));
    // threads along the index & middle fingers toward the palm
    const path = (t: [number, number]): [number, number][] => [t, [lerp(t[0], wx, 0.35), lerp(t[1], wy - 230 * s, 0.35)], [lerp(t[0], wx, 0.7), lerp(t[1], wy - 150 * s, 0.7)], [wx + 10, wy - 120 * s]];
    shot = (
      <g transform={cam(lerp(1.0, 1.08, u), 540, 960)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#07090f" />
        <BigHand x={wx} y={wy} s={s} rot={-6} skin={SKIN} sleeve={SLEEVE} glow={g} />
        <SkinThreads path={path(tips[1])} f={f} k={0.6 * ease(ramp(f, cCU + 4, cCU + 14))} w={1.6} />
        <SkinThreads path={path(tips[2])} f={f + 7} k={0.6 * ease(ramp(f, cCU + 12, cCU + 22))} w={1.6} />
        {tips.map((t, i) => <FingerCharge key={i} x={t[0]} y={t[1] + 10} f={f + i * 3} k={g} r={30} />)}
      </g>
    );
  } else {
    // his face lit by an arc jumping between the fingertips of both hands
    const u = ramp(f, cFace, dur);
    const k = 0.75 + 0.25 * Math.sin(f * 0.9);
    const L = handTips(300, 1320, 1.0, 40), R = handTips(780, 1320, 1.0, -40);
    shot = (
      <g transform={cam(lerp(1.0, 1.1, eio(u)), 540, 1000)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#05070c" />
        <g transform="translate(540 3480) scale(1)"><Person {...CAST.volt} x={0} y={0} h={3300} t={f} mood="neutral" /></g>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#000" opacity={0.55} />
        <ellipse cx={540} cy={900} rx={520} ry={620} fill="#5ab8ff" opacity={0.16 * k} style={{ mixBlendMode: "screen" }} />
        <BigHand x={300} y={1320} s={1.0} rot={40} skin={SKIN} sleeve={SLEEVE} glow={k} />
        <BigHand x={780} y={1320} s={1.0} rot={-40} skin={SKIN} sleeve={SLEEVE} glow={k} />
        <Arc x1={L.tips[3][0]} y1={L.tips[3][1]} x2={R.tips[0][0]} y2={R.tips[0][1]} f={f} k={k} w={4.5} branches={5} seed={4} />
        <Arc x1={L.tips[2][0]} y1={L.tips[2][1]} x2={R.tips[1][0]} y2={R.tips[1][1]} f={f + 1} k={k * 0.6} w={2} branches={2} seed={9} />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ElecDefs /></defs>
        {shot}
        {titleK > 0 && f < cFace ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`}>
            <text x={540} y={220} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">HUMANS BECOME</text>
            <text x={540} y={335} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#8fd8ff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">LIVING BATTERIES!</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        {flash > 0 ? <rect width={1080} height={1920} fill="#dff4ff" opacity={0.7 * flash} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
