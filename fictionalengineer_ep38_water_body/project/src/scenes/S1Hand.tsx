// S1 A HUMAN MADE OF WATER — ECU of Elias's eyes; the first transformation as a Red papercut (style 24) silhouette;
// then the real thing: his hand turns to water from the fingertips, splits into five streams and reforms; his amazed face.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { WaterHand } from "../components/whand";
import { Title, ramp } from "../styles/ep38/kit";
import { NightCity, Vignette } from "../styles/ep38/time";
import { Drop, PC_BORDER, RedPaper, RedPaperDefs, circleD, petal, rosette, scalloped, waveBand, lerp, sm, hash, clamp } from "../styles/ep38/water";

const W = 1080, H = 1920;
// papercut hand silhouette (a raised open hand)
const HAND_D = "M440,1500 L430,1180 C390,1150 330,1060 300,960 C290,920 330,900 350,930 L420,1040 L400,760 C396,720 446,712 452,752 L480,980 L486,700 C488,660 540,656 544,700 L548,980 L580,730 C586,690 636,694 632,736 L612,1000 L660,800 C670,764 716,774 708,812 L680,1080 C670,1170 640,1200 640,1220 L650,1500 Z";

export const S1Hand: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const A1 = 34, B1 = 104, C1 = 206;
  const titleK = ramp(f, 2, 14) * (1 - ramp(f, 104, 116));
  // papercut: the water line climbs the hand from the fingertips down (cuts turn into wave bands)
  const pk = sm(ramp(f, A1 + 6, B1 - 8));
  const cutTop = 680, cutY = lerp(cutTop, 1520, pk);
  // realistic hand beats
  const g = f - B1;
  const wave = sm(ramp(g, 4, 44));
  const split = g < 54 ? 0 : g < 76 ? sm(ramp(g, 54, 70)) : 1 - sm(ramp(g, 76, 96));
  const curl = [0.1 + 0.08 * Math.sin(g * 0.2), 0.05 + 0.1 * Math.max(0, Math.sin(g * 0.18)), 0.05 + 0.1 * Math.max(0, Math.sin(g * 0.18 + 1)), 0.08 + 0.1 * Math.max(0, Math.sin(g * 0.18 + 2)), 0.12 + 0.1 * Math.max(0, Math.sin(g * 0.18 + 3))];
  const orbit = Math.sin(g * 0.025) * 10;
  return (
    <AbsoluteFill style={{ background: "#0a0f18" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><RedPaperDefs /></defs>
        {f < A1 ? (
          <g>
            <rect width={W} height={H} fill="#121a26" />
            <g transform={`translate(540 960) scale(${3.6 + f * 0.012}) translate(-540 -1020)`}>
              <CelFace who="elias" f={f} x={540} y={1060} s={1} expr="curious" expr2="surprised" mix={sm(ramp(f, 18, 30))} look={[0.1, 0.8]} light="#8fd6ff" id="s1e" />
            </g>
          </g>
        ) : f < B1 ? (
          <RedPaper f={f}>
            <rect width={W} height={H} fill="#fff" />
            <path d={scalloped(84, 180, 996, 1740, 52)} fill="#000" />
            <path d={PC_BORDER} fill="#000" />
            {/* the hand is paper, held inside the window */}
            <path d={HAND_D} fill="#fff" />
            {/* below the water line the hand is cut into water: wave bands, drops and rosettes */}
            <clipPath id="s1-hand"><path d={HAND_D} /></clipPath>
            <g clipPath="url(#s1-hand)">
              {Array.from({ length: 24 }, (_, i) => { const y = cutTop + i * 36; return y < cutY ? <path key={i} d={waveBand(y, 7, 90, 12, f * 0.25 + i)} fill="#000" /> : null; })}
              {Array.from({ length: 10 }, (_, i) => { const y = cutTop + 40 + i * 80; return y < cutY - 30 ? <path key={i} d={petal(400 + ((i * 53) % 260), y, 90, 30, 9)} fill="#000" /> : null; })}
            </g>
            {/* the transformation front: a scalloped seam with falling paper drops */}
            {pk > 0.02 && pk < 0.98 ? <path d={waveBand(cutY, 10, 60, 10, f * 0.4, 280, 760)} fill="#000" /> : null}
            {Array.from({ length: 8 }, (_, i) => { const x = 380 + i * 45, y = cutY + 60 + ((f * 6 + i * 40) % 300); return pk > 0.05 ? <path key={i} d={`M${x},${y - 18} Q${x + 12},${y} ${x},${y + 12} Q${x - 12},${y} ${x},${y - 18} Z`} fill="#fff" /> : null; })}
            <path d={rosette(540, 1640, 18, 40, 12, 12) + circleD(540, 1640, 12)} fill="#000" />
            <path d={waveBand(1560, 12, 120, 18, f * 0.2, 90, 990) + waveBand(1600, 10, 100, 14, f * 0.25 + 2, 90, 990)} fill="#000" />
          </RedPaper>
        ) : f < C1 ? (
          <g>
            <g opacity={0.55}><NightCity f={f} ground={1450} px={-g * 0.6 - 80} id="s1n" /></g>
            <rect width={W} height={H} fill="#0b1626" opacity={0.45} />
            {/* puddle shine at the bottom */}
            <rect y={1500} width={W} height={420} fill="#0d1a2a" opacity={0.6} />
            {Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 120 + 20} y={1520 + (i % 3) * 30} width={60} height={300} fill="#ffcf8a" opacity={0.06} />)}
            <g transform={`translate(540 1000) rotate(${orbit * 0.3}) scale(${1 + Math.sin(g * 0.02) * 0.02} 1) translate(-540 -1000)`}>
              <WaterHand x={560} y={1320} s={2.15} rot={-6 + orbit} curl={curl} f={f} id="s1h" wave={wave} split={split} sleeve="#1d5a5c" drip />
            </g>
            {[[170, 420, 26], [930, 560, 34], [220, 1240, 30], [880, 1200, 22]].map(([x, y, r], i) => <Drop key={i} x={x} y={y + ((f * 1.2 + i * 50) % 160)} r={r} op={0.6} />)}
          </g>
        ) : (
          <g>
            <g opacity={0.5}><NightCity f={f} ground={1450} px={-160} id="s1m" /></g>
            <rect width={W} height={H} fill="#0b1626" opacity={0.45} />
            <CelFace who="elias" f={f} x={540} y={880} s={1.5} expr="amazed" look={[-0.5, 0.6]} turn={0.25} light="#8fd6ff" id="s1a" />
            <WaterHand x={240} y={1700} s={1.4} rot={20} f={f} id="s1h2" wave={1} sleeve="#1d5a5c" drip />
          </g>
        )}
        <Vignette k={0.5} />
        <Title lines={[["WHAT IF YOU COULD TURN", "#ffffff"], ["YOUR ENTIRE BODY", "#ffffff"], ["INTO WATER?", "#7fd8ff"]]} k={titleK} y={230} size={64} />
      </svg>
    </AbsoluteFill>
  );
};
