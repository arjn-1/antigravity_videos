// Scene 6 — THE BIGGEST TWIST (Claymation -> Ukiyo-e).
// Clay: Eve looks at the fruit, turns away; Adam joins her and takes her hand; the garden glows.
// Ukiyo-e: an ink seam splits the print into two futures — paradise kept above, a world of
// discovery below — and a scroll of human history unrolls along the seam.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Figure, Fruit, FruitGlowDef, Serpent, serpentSpine } from "../kit/chars";
import { ClayDefs, twos } from "../kit/clay";
import { H, W, blob, cam, clamp, ease, eio, eout, lerp, pop, ramp, stepF } from "../kit/common";
import { Prop, deerParts, flowerParts, lambParts, treeParts } from "../kit/props";
import { Title } from "../kit/text";
import { LightCut } from "../kit/trans";
import { Mountain, UK, UK_MIST, UkiDefs, UkiPrint, WaveCrest, ink } from "../kit/uki";
import { Boat, Bridge, Cartouche, Crane, Lighthouse, Observatory, Pagoda, Seal, Terraces, Village } from "../kit/x_s67";

const CUT = 272; // clay -> ukiyo-e

/* ---------------- Claymation part ---------------- */
const ClayGarden: React.FC<{ f: number }> = ({ f }) => {
  const t = twos(f);
  // Shots: A wide (0-110), B close on Eve + fruit (110-186), C wide, they join (186-272)
  const shotB = t >= 110 && t < 186;
  const camT = shotB
    ? cam(lerp(1.9, 2.05, ramp(t, 110, 186)), 470, 790, 540, 840)
    : t < 110
      ? cam(lerp(1.12, 1.0, eio(ramp(t, 0, 110))), 540, 960, 540, 960)
      : cam(lerp(1.0, 1.08, eio(ramp(t, 186, 272))), 540, 980, 540, 960);
  // Eve: looks at the fruit, then turns away (from "necessarily", ~154)
  const turn = ease(ramp(t, 150, 166));
  const eveLook = lerp(0.9, -0.85, turn) * (t > 232 ? 0.2 : 1) + (t > 232 ? 0.7 : 0);
  const eveX = lerp(330, 300, eio(ramp(t, 186, 220)));
  // Adam walks over to her and takes her hand
  const walkK = eio(ramp(t, 188, 226));
  const adamX = lerp(800, 714, walkK);
  const walking = t > 188 && t < 226;
  const reach = eio(ramp(t, 214, 236));
  const fruitGlow = 0.7 + 0.3 * Math.sin(t * 0.18) + (t < 150 ? 0.2 : 0);
  // Serpent: slides in far right (0-70), watches, retreats after Eve turns away
  const sIn = eout(ramp(t, 6, 70)), sOut = ein2(ramp(t, 168, 230));
  const sx = 880 + (1 - sIn) * 320 + sOut * 340;
  const glow = ease(ramp(f, 226, 268));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <ClayDefs f={f} />
        <FruitGlowDef />
        <radialGradient id="s6-burst" gradientUnits="userSpaceOnUse" cx={620} cy={760} r={1300}>
          <stop offset="0" stopColor="#fffbe6" stopOpacity={1} />
          <stop offset="0.35" stopColor="#ffe7a0" stopOpacity={0.75} />
          <stop offset="1" stopColor="#ffd070" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#clay-sky)" />
      <g transform={camT}>
        <g filter="url(#clay-l)"><circle cx={880} cy={430} r={78} fill="#f6cf4a" /></g>
        <g filter="url(#clay-bg)">
          <path d={blob(220, 1110, 420, 150, 61, 10, 0.1)} fill="#8cc07a" />
          <path d={blob(900, 1100, 380, 130, 62, 10, 0.1)} fill="#7fb56c" />
          <path d={blob(560, 1060, 300, 90, 63, 9, 0.1)} fill="#9acb84" />
          <rect x={-60} y={1110} width={W + 120} height={860} fill="#6fae4e" />
          <path d={blob(160, 1560, 360, 110, 64, 10, 0.12)} fill="#5f9e44" />
          <path d={blob(900, 1620, 340, 120, 65, 10, 0.12)} fill="#5f9e44" />
        </g>
        <Prop parts={treeParts("forbidden", 3, "clay")} mode="clay" x={560} y={1170} s={1.25} filter="url(#clay-l)" />
        <g filter="url(#clay-s)">
          <Fruit x={640} y={800} s={0.85} mode="clay" glow={0} />
        </g>
        <circle cx={640} cy={800} r={150} fill="url(#fruitGlow)" opacity={fruitGlow * (1 - glow * 0.5)} style={{ mixBlendMode: "screen" }} />
        <Serpent spine={serpentSpine(sx + 170, 1112, sx, 1090, 10, 1.6, t * 0.25, 28)} mode="clay" w={28} headA={-25 + Math.sin(t * 0.2) * 6}
          tongue={Math.sin(t * 0.5) > 0.4 ? 0.8 : 0} filter="url(#clay-s)" />
        <g filter="url(#clay-s)">
        {[[90, 1300, "pink"], [190, 1360, "yellow"], [930, 1330, "violet"], [1010, 1280, "white"], [760, 1380, "pink"], [420, 1400, "yellow"], [120, 1640, "violet"], [330, 1720, "pink"], [600, 1680, "white"], [860, 1740, "yellow"], [980, 1620, "pink"]].map(([x, y, c], i) => (
          <Prop key={i} parts={flowerParts("clay", 0, 0, 1.3, c as "pink", Math.sin(t * 0.15 + i))} mode="clay" x={x as number} y={y as number} />
        ))}
        </g>
        <Prop parts={lambParts("clay", 0)} mode="clay" x={120} y={1220} s={0.9} filter="url(#clay-m)" />
        <Figure who="eve" mode="clay" x={eveX} y={1250} s={1.0} filter="url(#clay-m)"
          pose={{ look: eveLook, brow: t < 150 ? 0.6 : 0, mouth: t < 150 ? "o" : t > 236 ? "smile" : "soft", blink: t % 52 < 4 ? 1 : 0, armR: lerp(10, 40, reach), elbR: lerp(8, 10, reach), armL: 8 }} />
        <Figure who="adam" mode="clay" x={adamX} y={1252} s={1.0} filter="url(#clay-m)"
          pose={{ walk: walking ? t * 0.32 : undefined, look: t < 186 ? -0.6 : t > 236 ? -0.3 : -0.8, mouth: t > 230 ? "smile" : "soft", blink: (t + 20) % 60 < 4 ? 1 : 0, armL: lerp(10, 40, reach), elbL: lerp(8, 10, reach), armR: 10 }} />
      </g>
      <rect width={W} height={H} fill="url(#clay-vig)" opacity={1 - glow} />
      <rect width={W} height={H} fill="url(#s6-burst)" opacity={glow} style={{ mixBlendMode: "screen" }} />
      <rect width={W} height={H} fill="#fff8e4" opacity={ease(ramp(f, 252, 270))} />
    </svg>
  );
};
function ein2(x: number) { return Math.pow(clamp(x), 2); }

/* ---------------- Ukiyo-e part ---------------- */
const seamY = (x: number) => 1000 - (220 * x) / 1080;
const SEAM_A = (Math.atan2(-220, 1080) * 180) / Math.PI;

const Paradise: React.FC<{ s: number }> = ({ s }) => (
  <g>
    <rect width={W} height={1100} fill={UK.cream} />
    <rect width={W} height={1000} fill="url(#uk-sky)" />
    <rect y={560} width={W} height={440} fill="url(#uk-dusk)" />
    <circle cx={830} cy={470} r={82} fill={UK.ver} />
    {UK_MIST.slice(0, 2).map((d, i) => (
      <g key={i} transform={`translate(${(i ? -1 : 1) * (s * 0.4 % 160) - 40} ${i ? 120 : 220})`}>
        <path d={d} fill={UK.cream} opacity={0.95} /><path d={d} {...ink} strokeWidth={2.5} opacity={0.6} />
      </g>
    ))}
    <Mountain x={320} y={950} w={780} h={480} />
    <path d="M-20,1000 Q200,830 420,880 Q640,920 820,830 Q980,760 1100,800 V1100 H-20 Z" fill="url(#uk-hill)" />
    <path d="M-20,1000 Q200,830 420,880 Q640,920 820,830 Q980,760 1100,800" {...ink} strokeWidth={3} />
    <Prop parts={treeParts("pine", 4, "uki")} mode="uki" x={130} y={985} s={0.95} />
    <Prop parts={treeParts("pine", 5, "uki")} mode="uki" x={930} y={850} s={0.62} flip />
    <Prop parts={treeParts("eden", 9, "uki")} mode="uki" x={760} y={890} s={0.42} />
    <Prop parts={deerParts("uki", s * 0.2, 0.6)} mode="uki" x={300} y={952} s={0.45} />
    <Prop parts={lambParts("uki")} mode="uki" x={640} y={925} s={0.42} />
    <Figure who="eve" mode="uki" x={470} y={945} s={0.3} pose={{ armR: 40, elbR: 10, mouth: "smile" }} />
    <Figure who="adam" mode="uki" x={470 + 124} y={942} s={0.3} pose={{ armL: 40, elbL: 10, mouth: "smile" }} />
    {[0, 1, 2].map((i) => (
      <Crane key={i} x={((s * 2.2 + i * 260) % 1400) - 200} y={600 + i * 46} s={0.8} flap={Math.sin(stepF(s, 3) * 0.25 + i) * 0.8 + 0.2} />
    ))}
  </g>
);

const Discovery: React.FC<{ s: number }> = ({ s }) => {
  const st = stepF(s, 3);
  const drift = (st * 0.6) % 92;
  return (
    <g>
      <rect y={700} width={W} height={1300} fill={UK.cream} />
      <path d="M-20,640 L1100,420 V900 H-20 Z" fill={UK.cream} />
      <circle cx={180} cy={860} r={40} fill="#f2c45a" opacity={0.9} />
      <g transform={`translate(${-drift} 0)`}><rect x={0} y={1060} width={W + 200} height={900} fill="url(#uk-sei)" /></g>
      <path d="M-20,1068 Q300,1050 540,1060 Q800,1070 1100,1046" {...ink} strokeWidth={3} />
      {/* Land strip under the seam */}
      <path d="M-20,1010 L1100,780 V1000 Q980,1020 900,1060 Q700,1080 520,1070 Q300,1080 160,1110 Q60,1130 -20,1120 Z" fill="#d7c08a" />
      <Terraces x={-30} y={1110} w={330} h={220} />
      <Village x={420} y={1010} s={0.8} lit={1} />
      <Pagoda x={600} y={1010} s={0.62} />
      <Observatory x={780} y={995} s={0.75} tilt={-40 + Math.sin(st * 0.02) * 8} />
      <path d="M-20,1010 L1100,780 V1000 Q980,1020 900,1060 Q700,1080 520,1070 Q300,1080 160,1110 Q60,1130 -20,1120 Z" {...ink} strokeWidth={3} />
      <Lighthouse x={980} y={1010} s={0.8} beam={st * 0.05} />
      <Bridge x={300} y={1150} w={260} />
      <Boat x={((st * 1.4 + 120) % 1300) - 120} y={1240} s={0.8} rock={Math.sin(st * 0.12) * 4} />
      <Boat x={((st * 1.0 + 760) % 1300) - 120} y={1205} s={0.55} rock={Math.sin(st * 0.12 + 1) * 4} />
      <Boat x={((st * 1.8 + 500) % 1400) - 160} y={1700} s={1.2} rock={Math.sin(st * 0.1 + 2) * 5} />
      <WaveCrest x={170} y={1820} s={1.3} />
      <WaveCrest x={930} y={1880} s={1.1} flip />
    </g>
  );
};

// A scroll of history unrolling along the seam: fire, wheel, boat, book, star.
const HistoryScroll: React.FC<{ k: number }> = ({ k }) => {
  if (k <= 0) return null;
  const L = 1150 * k;
  const icons = [
    <path key="fire" d="M0,14 C-14,6 -10,-8 0,-18 C2,-8 12,-6 8,6 C12,2 14,8 10,14 Z" fill={UK.ver} stroke={UK.sumi} strokeWidth={2} />,
    <g key="wheel"><circle r={15} fill="none" stroke={UK.sumi} strokeWidth={3} /><path d="M-15,0 H15 M0,-15 V15 M-10,-10 L10,10 M10,-10 L-10,10" stroke={UK.sumi} strokeWidth={2} /></g>,
    <path key="boat" d="M-16,6 Q0,16 16,6 L12,0 H-12 Z M0,0 V-18 L12,-2 H0" fill={UK.tan} stroke={UK.sumi} strokeWidth={2} />,
    <path key="book" d="M-16,-10 Q-8,-14 0,-10 Q8,-14 16,-10 V12 Q8,8 0,12 Q-8,8 -16,12 Z M0,-10 V12" fill={UK.cream} stroke={UK.sumi} strokeWidth={2} />,
    <path key="star" d="M0,-16 L4,-5 L16,-5 L6,2 L10,14 L0,7 L-10,14 L-6,2 L-16,-5 L-4,-5 Z" fill={UK.ochre} stroke={UK.sumi} strokeWidth={2} />,
  ];
  return (
    <g transform={`translate(-40 ${seamY(-40)}) rotate(${SEAM_A})`}>
      <rect x={0} y={-30} width={L} height={60} fill={UK.cream} stroke={UK.sumi} strokeWidth={3} />
      <path d={`M0,-20 H${L} M0,20 H${L}`} stroke={UK.ochre} strokeWidth={3} />
      {icons.map((ic, i) => {
        const x = 170 + i * 200;
        return x < L - 30 ? <g key={i} transform={`translate(${x} 0) scale(${clamp((L - x) / 60)})`}>{ic}</g> : null;
      })}
      <rect x={L - 10} y={-40} width={26} height={80} rx={10} fill={UK.tan} stroke={UK.sumi} strokeWidth={3} />
    </g>
  );
};

const UkiReveal: React.FC<{ f: number }> = ({ f }) => {
  const s = f - CUT; // local uki time
  const sf = stepF(s, 3);
  const seamK = eout(ramp(s, 4, 26));
  const topK = eout(ramp(s, 20, 56)), botK = eout(ramp(s, 28, 66));
  const zoom = lerp(1.14, 1.0, eio(ramp(s, 0, 300)));
  const hT = topK * 1150, hB = botK * 1150;
  const topClip = `M-200,${seamY(-200)} L1300,${seamY(1300)} L1300,${seamY(1300) - hT} L-200,${seamY(-200) - hT} Z`;
  const botClip = `M-200,${seamY(-200)} L1300,${seamY(1300)} L1300,${seamY(1300) + hB} L-200,${seamY(-200) + hB} Z`;
  const fadeIn = ease(ramp(s, 0, 14));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <UkiDefs f={f} />
        <clipPath id="s6-top"><path d={topClip} /></clipPath>
        <clipPath id="s6-bot"><path d={botClip} /></clipPath>
      </defs>
      <rect width={W} height={H} fill={UK.cream} />
      <g transform={cam(zoom, 540, 960)}>
        <g clipPath="url(#s6-top)"><g filter="url(#uk-line)"><Paradise s={sf} /></g></g>
        <g clipPath="url(#s6-bot)"><g filter="url(#uk-line)"><Discovery s={sf} /></g></g>
        {/* The ink seam */}
        <g filter="url(#uk-line)">
          <path d={`M-200,${seamY(-200)} L1300,${seamY(1300)}`} stroke={UK.sumi} strokeWidth={16} strokeLinecap="round"
            strokeDasharray="1700" strokeDashoffset={1700 * (1 - seamK)} />
          <HistoryScroll k={eio(ramp(s, 148, 214))} />
        </g>
        <Cartouche x={64} y={400} text="PARADISE" k={eout(ramp(s, 50, 80))} />
        <Cartouche x={960} y={1560} text="DISCOVERY" k={eout(ramp(s, 58, 88))} red />
        <g transform={`translate(540 ${seamY(540)}) scale(${pop(s - 36, 14)})`}>{s > 36 ? <Seal x={0} y={0} s={0.9} /> : null}</g>
      </g>
      <UkiPrint />
      <rect width={W} height={H} fill="#fff8e4" opacity={1 - fadeIn} />
    </svg>
  );
};

export const S6Twist: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#efe2c5" }}>
      {f < CUT ? <ClayGarden f={f} /> : <UkiReveal f={f} />}
      <Title text="THE BIGGEST TWIST" f={f} from={8} to={96} look="clay" />
      <Title text="TWO POSSIBLE HUMAN FUTURES..." f={f} from={300} to={560} look="uki" y={210} size={70} />
      <LightCut f={f} dur={dur} />
    </AbsoluteFill>
  );
};
