// Scene 2 — PARADISE NEVER ENDS (Watercolour, style 11).
// One painted garden, framed by three camera set-ups:
//  A  wide establishing: waterfall, river, sun rays, Adam & Eve small on the river path (push in)
//  B  tracking two-shot: the couple walk hand in hand past a grazing deer, a hopping rabbit, birds overhead
//  C  "beauty, abundance and peace": they stop beside a resting lion and a lamb; flowers bloom, butterflies; slow pull back
import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { cam, clamp, ease, eio, lerp, pop, ramp, rng } from "../kit/common";
import { Figure } from "../kit/chars";
import { Prop, birdD, deerParts, flowerParts, lambParts, lionParts, rabbitParts, treeParts } from "../kit/props";
import { Wash, WcDefs, WcPaper, WC_BG } from "../kit/wc";
import { Title } from "../kit/text";
import { LightCut } from "../kit/trans";
import { wcue } from "../timing";
import { Reserve, S23Defs } from "../kit/x_s23";

const S = "S2";
type FlowerSpec = { x: number; y: number; s: number; c: "pink" | "yellow" | "violet" | "white"; ph: number; late: boolean };
const FLOWERS: FlowerSpec[] = (() => {
  const r = rng(202);
  const cols = ["pink", "yellow", "violet", "white"] as const;
  const out: FlowerSpec[] = [];
  for (let i = 0; i < 46; i++) {
    const y = 1150 + r() * 700;
    out.push({ x: -40 + r() * 1160, y, s: 0.5 + ((y - 1150) / 700) * 1.1 + r() * 0.3, c: cols[Math.floor(r() * 4)], ph: r() * 6.28, late: r() < 0.45 });
  }
  return out.sort((a, b) => a.y - b.y);
})();

const BIRDS = [
  { y: 620, sp: 2.6, ph: 0, s: 0.9, x0: -120 }, { y: 680, sp: 2.4, ph: 1.3, s: 0.7, x0: -260 },
  { y: 560, sp: 2.9, ph: 2.1, s: 0.6, x0: -380 }, { y: 720, sp: 2.2, ph: 0.6, s: 0.55, x0: -500 },
];


// Static painted world (sky, hills, cliff, meadow, river, trees). Baked once to public/s2_world.jpg
// by render/s2bake_entry.tsx (4 tiles at 1.6x) so the camera can glide over it cheaply.
export const S2World: React.FC = () => (
  <>
          {/* Sky + sun */}
          <Wash f="s2-bg">
            <rect x={-150} y={-150} width={1380} height={1150} fill="url(#wc-dawn)" />
            <ellipse cx={760} cy={430} rx={150} ry={150} fill="#f7c86a" opacity={0.7} />
            <ellipse cx={260} cy={260} rx={260} ry={60} fill="#b05a9a" opacity={0.22} />
            <ellipse cx={880} cy={640} rx={240} ry={70} fill="#e88a6a" opacity={0.25} />
          </Wash>
          {/* Far hills */}
          <Wash f="s2-bg">
            <path d="M-150,900 C80,760 260,800 420,840 C560,780 700,720 860,800 C980,760 1120,790 1230,820 V1100 H-150 Z" fill="#8fa8c8" opacity={0.75} />
            <path d="M-150,960 C120,860 300,900 520,930 C700,880 880,900 1230,880 V1150 H-150 Z" fill="#7fae7a" opacity={0.8} />
          </Wash>
          {/* Cliff + waterfall */}
          <Wash f="s2-mid">
            <path d="M740,1020 C730,860 760,700 800,560 C840,520 900,500 980,520 C1060,530 1140,560 1230,600 V1060 Z" fill="#9b8ab0" opacity={0.85} />
            <path d="M780,1010 C800,880 820,760 860,640 L900,640 C920,760 930,880 950,1010 Z" fill="#6f9a6a" opacity={0.5} />
            <path d="M836,600 C840,700 834,860 826,1010 L912,1010 C902,860 896,700 900,600 Z" fill="#a9d8ea" />
          </Wash>
          {/* Meadow */}
          <Wash f="s2-bg">
            <path d="M-150,1000 C200,960 600,990 1230,980 V2100 H-150 Z" fill="#9cc46a" opacity={0.85} />
            <path d="M-150,1350 C300,1300 700,1380 1230,1330 V2100 H-150 Z" fill="#6f9e4a" opacity={0.6} />
          </Wash>
          {/* River */}
          <Wash f="s2-mid">
            <path d="M800,1000 C900,1000 960,1040 900,1100 C820,1180 560,1220 420,1300 C280,1380 120,1420 -160,1560 L-160,1700 C120,1560 360,1460 520,1380 C700,1290 1000,1200 1010,1080 C1016,1020 960,990 900,990 Z" fill="url(#wc-water)" opacity={0.9} />
          </Wash>
          {/* Trees */}
          <Prop parts={treeParts("eden", 11, "wc")} mode="wc" x={640} y={1000} s={0.5} filter="url(#wc-obj)" />
          <Prop parts={treeParts("eden", 7, "wc")} mode="wc" x={1060} y={1060} s={0.55} filter="url(#wc-obj)" />
          <Prop parts={treeParts("eden", 4, "wc")} mode="wc" x={90} y={1170} s={1.05} filter="url(#wc-obj)" />
  </>
);

export const S2Paradise: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cB = 122, cC = 250; // shot cuts
  const tEden = wcue(4, 3, S); // "remain"
  const tBeauty = wcue(6, 8, S), tAbund = wcue(6, 9, S), tPeace = wcue(6, 11, S);

  // Couple's path along the river bank
  const stopAt = 300;
  const fw = Math.min(f, stopAt) + Math.max(0, f - stopAt) * 0.0;
  const slow = ease(ramp(f, stopAt - 30, stopAt + 6));
  const cx = 250 + fw * 1.12 - slow * 8;
  const walk = f < stopAt ? f * 0.2 : undefined;
  const feetY = 1192;

  // Camera
  let camT: string;
  if (f < cB) camT = cam(lerp(1.22, 1.38, ease(f / cB)), lerp(560, 520, ease(f / cB)), lerp(1000, 1070, ease(f / cB)), 540, 900);
  else if (f < cC) {
    const k = (f - cB) / (cC - cB);
    camT = cam(lerp(1.85, 2.0, k), cx + 20 + lerp(-40, 30, k), 1020, 540, 900);
  } else {
    const k = eio((f - cC) / (dur - cC - 10));
    camT = cam(lerp(2.3, 1.3, k), lerp(720, 600, k), lerp(1150, 1000, k), 540, lerp(900, 880, k));
  }
  const rayK = 0.55 + 0.2 * Math.sin(f * 0.05);
  const shimmer = f * 0.6;

  return (
    <AbsoluteFill style={{ background: WC_BG }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs><WcDefs se={Math.floor(f / 6) % 3} /><S23Defs se={Math.floor(f / 6) % 3} /></defs>
        <g transform={camT}>
          <image href={staticFile("s2_world.jpg")} x={-150} y={-150} width={1350} height={2400} />
          {f > cC ? (
            <Wash f="wc-soft" opacity={0.55 * ease(ramp(f, tPeace - 50, tPeace + 10))}>
              {["#e88a8a", "#f2c46a", "#a6cf6c", "#7cb8e0", "#a68ad0"].map((c, i) => (
                <path key={i} d={`M${-60 + i * 22},1000 A${640 - i * 22},${560 - i * 22} 0 0,1 ${1140 - i * 22},1000`} fill="none" stroke={c} strokeWidth={24} />
              ))}
            </Wash>
          ) : null}
          <Wash f="wc-fine">
            {[848, 862, 876, 890].map((x, i) => (
              <path key={i} d={`M${x},600 C${x - 2},760 ${x - 6},880 ${x - 8},1010`} fill="none" stroke="#5aa0c8" strokeWidth={5}
                strokeDasharray="40 30" strokeDashoffset={-(shimmer * 7 + i * 17)} opacity={0.7} />
            ))}
          </Wash>
          {/* Mist at the falls and river glints (light pigment, normal blend) */}
          <g filter="url(#wc-soft)" opacity={0.75}>
            <ellipse cx={870} cy={1010} rx={110 + 8 * Math.sin(f * 0.1)} ry={36} fill="#ffffff" />
          </g>
          <g filter="url(#wc-fine)" opacity={0.85}>
            {[0, 1, 2, 3, 4].map((i) => {
              const u = ((shimmer * 0.004 + i * 0.2) % 1);
              const x = u < 0.45 ? lerp(900, 430, u / 0.45) : lerp(430, -100, (u - 0.45) / 0.55);
              const y = u < 0.45 ? lerp(1060, 1300, u / 0.45) : lerp(1300, 1600, (u - 0.45) / 0.55);
              return <path key={i} d={`M${x},${y} l46,-8`} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />;
            })}
          </g>
          {/* Sun rays through the trees */}
          <g opacity={rayK} style={{ mixBlendMode: "screen" }} filter="url(#wc-soft)">
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M${700 + i * 30},${420} L${80 + i * 160},1500 L${200 + i * 170},1500 Z`} fill="url(#wc-ray)" opacity={0.6 - i * 0.08} />
            ))}
          </g>
          {/* Animals */}
          <Prop parts={deerParts("wc", f * 0.05, 0.5 + 0.5 * Math.sin(f * 0.03))} mode="wc" x={470} y={1118} s={0.34} filter="url(#wc-obj)" />
          <Prop parts={rabbitParts("wc", f * 0.25)} mode="wc" x={170 + ((f * 1.2) % 500)} y={1236} s={0.36} filter="url(#wc-obj)" />
          <Reserve>
            <Prop parts={lionParts("wc", f * 0.08)} mode="wc" x={790} y={1238} s={0.46} />
            <Prop parts={lambParts("wc", 0)} mode="wc" x={880} y={1244} s={0.42} flip />
          </Reserve>
          <Prop parts={lionParts("wc", f * 0.08)} mode="wc" x={790} y={1238} s={0.46} filter="url(#wc-obj)" />
          <Prop parts={lambParts("wc", 0)} mode="wc" x={880} y={1244} s={0.42} flip filter="url(#wc-obj)" />
          {/* Adam and Eve, hand in hand */}
          {(() => {
            const pose = (who: "adam" | "eve") => {
              const talk = f > stopAt ? 1 : 0;
              return who === "adam"
                ? { walk, armR: 30, elbR: 6, mouth: (f > tPeace - 6 ? "smile" : "soft") as const, look: talk ? 0.5 : 0.3, blink: (f % 97) < 4 ? 1 : 0 }
                : { walk: walk === undefined ? undefined : walk + Math.PI, armL: 30, elbL: 6, mouth: (f > tBeauty ? "smile" : "soft") as const, look: talk ? -0.5 : 0.2, blink: ((f + 40) % 103) < 4 ? 1 : 0 };
            };
            const s = 0.45;
            const bob = (ph: number) => (walk === undefined ? 0 : -Math.abs(Math.sin(ph)) * 5);
            return (
              <>
                <Reserve>
                  <Figure who="adam" mode="wc" x={cx - 76} y={feetY + bob(walk ?? 0)} s={s} pose={pose("adam")} />
                  <Figure who="eve" mode="wc" x={cx + 76} y={feetY + 4 + bob((walk ?? 0) + 1)} s={s} pose={pose("eve")} />
                </Reserve>
                <Figure who="adam" mode="wc" x={cx - 76} y={feetY + bob(walk ?? 0)} s={s} pose={pose("adam")} filter="url(#wc-fig)" detailFilter="url(#wc-fine)" />
                <Figure who="eve" mode="wc" x={cx + 76} y={feetY + 4 + bob((walk ?? 0) + 1)} s={s} pose={pose("eve")} filter="url(#wc-fig)" detailFilter="url(#wc-fine)" />
              </>
            );
          })()}
          {/* Flowers (late ones bloom on "abundance") */}
          <g style={{ mixBlendMode: "multiply" }} filter="url(#wc-obj)">
            {FLOWERS.map((fl, i) => {
              const k = fl.late ? clamp(pop(f - tAbund - i * 0.6, 14), 0, 1.15) : 1;
              if (k <= 0.01) return null;
              const sway = Math.sin(f * 0.07 + fl.ph);
              return (
                <g key={i} transform={`translate(${fl.x} ${fl.y}) scale(${k}) translate(${-fl.x} ${-fl.y})`}>
                  {flowerParts("wc", fl.x, fl.y, fl.s * 0.55, fl.c, sway).map((p, j) =>
                    p.w ? <path key={j} d={p.d} stroke={p.c} strokeWidth={p.w} fill="none" strokeLinecap="round" /> : <path key={j} d={p.d} fill={p.c} />)}
                </g>
              );
            })}
          </g>
          {/* Butterflies */}
          {f > tBeauty - 20 ? (
            <g style={{ mixBlendMode: "multiply" }} filter="url(#wc-fine)">
              {[0, 1, 2].map((i) => {
                const t = f - tBeauty + 20 + i * 25;
                const x = 720 + i * 70 + Math.sin(t * 0.05 + i) * 60;
                const y = 1140 - i * 26 + Math.sin(t * 0.09 + i * 2) * 30;
                const fl = Math.abs(Math.sin(t * 0.5));
                const c = ["#e98aa2", "#f2c84a", "#9a7ad0"][i];
                return (
                  <g key={i} transform={`translate(${x} ${y})`}>
                    <ellipse cx={-8} cy={-5} rx={10 * fl + 1.5} ry={9} fill={c} transform="rotate(-20 -8 -5)" />
                    <ellipse cx={8} cy={-5} rx={10 * fl + 1.5} ry={9} fill={c} transform="rotate(20 8 -5)" />
                    <ellipse cx={-6} cy={6} rx={6 * fl + 1} ry={5} fill={c} opacity={0.8} />
                    <ellipse cx={6} cy={6} rx={6 * fl + 1} ry={5} fill={c} opacity={0.8} />
                    <path d="M0,-10 V10" stroke="#4a3628" strokeWidth={2.5} />
                  </g>
                );
              })}
            </g>
          ) : null}
          {/* Birds overhead */}
          <g filter="url(#wc-fine)" style={{ mixBlendMode: "multiply" }}>
            {BIRDS.map((b, i) => {
              const x = b.x0 + f * b.sp * 1.4;
              const flap = Math.sin(f * 0.35 + b.ph);
              return <path key={i} d={birdD(flap)} transform={`translate(${x} ${b.y + Math.sin(f * 0.05 + i) * 12}) scale(${b.s})`} fill="none" stroke="#3a4a6a" strokeWidth={6} strokeLinecap="round" />;
            })}
          </g>
        </g>
        <WcPaper opacity={0.42} />
      </svg>
      <Title text="THE GARDEN OF EDEN REMAINS." f={f} from={tEden - 4} to={tEden + 150} look="wc" y={220} size={76} />
      <LightCut f={f} dur={dur} inF={8} />
    </AbsoluteFill>
  );
};
