// S3 — "EVERYONE LOOKS LIKE AN NPC" (Claymation). A plaza full of scripted pedestrians: three identical
// walkers in lockstep, a man bonking into the same pillar forever, someone walking in circles, a man staring at
// a tree, a shopkeeper stuck on one greeting — and PEDESTRIAN 07, whose only line is "Nice weather today."
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClayDefs } from "../kit/clay";
import { cam, clamp, ease, ramp } from "../kit/common";
import { Hero, HeroMood } from "../film/hero";
import { Banner, GameDefs, GlitchBars, GT, GU, HudLayer, Prompt } from "../game/ui";
import { Building, CITY, Lamp, NPCS, Road, Shop, Tree } from "../game/city";
import { DialogBox, kf, NameTag } from "../game/x_s23";
import { wcue } from "../timing";

const FEET = 1262;
const SHOPKEEP = { hoodie: "#3bb54a", hoodieD: "#2a8a36", jeans: "#2b2b2b", hair: "#1b1411", skin: "#c98f66", skinD: "#a8724a" };

export const S3Npc: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = (l: number, w: number) => wcue(l, w, "S3");
  const tNpc = L(7, 9), tHey = L(8, 0), tHeyEnd = L(8, 3) + 10;
  const tNice1 = L(9, 0), tNice1End = L(9, 2) + 16;
  const tSame = L(10, 1), tCircles = L(10, 6), tNoIdea = L(10, 14), tHappEnd = L(10, 18) + 16;
  const tNice2 = L(11, 0), tNice2End = L(11, 2) + 16;
  const tYeah = L(12, 0), tYeahEnd = L(12, 3) + 14;

  // camera keyframes
  const ks: [number, number, number, number][] = [
    [0, 0.7, 1300, 930], [30, 0.6, 1200, 900], [tNpc + 25, 0.6, 1200, 900], [tHey - 4, 1.0, 1540, 1000],
    [tNice1End + 18, 1.0, 1540, 1000], [tSame + 6, 0.95, 330, 1000], [tCircles - 16, 0.95, 330, 1000], [tCircles + 2, 0.9, 820, 1000],
    [tNoIdea - 16, 0.9, 820, 1000], [tNoIdea + 2, 0.95, 2250, 1000], [tHappEnd - 4, 0.95, 2250, 1000], [tNice2 - 6, 1.05, 1540, 1000],
    [tYeah, 1.08, 1540, 1000], [dur, 1.16, 1520, 1010],
  ];
  const camS = kf(f, ks.map((k) => [k[0], k[1]]));
  const camX = kf(f, ks.map((k) => [k[0], k[2]]));
  const camY = kf(f, ks.map((k) => [k[0], k[3]]));
  const camT = cam(camS, camX, camY, 540, 1000);
  const tagS = 0.9 / camS;
  const tagK = ramp(f, tNpc, tNpc + 12);

  // PEDESTRIAN 07 — walks in, delivers his one line, walks off, walks back, delivers it again, walks off again
  const p07 = (): { x: number; walk?: number } => {
    const seg = (a: number, b: number, x0: number, x1: number) => ({ x: x0 + (x1 - x0) * clamp((f - a) / (b - a)), walk: f >= a && f < b ? f * 0.32 : undefined });
    if (f < 120) return seg(30, 120, 2350, 1660);
    if (f < tNice1End + 14) return { x: 1660 };
    if (f < tNice2 - 4 - 70) return seg(tNice1End + 14, tNice1End + 104, 1660, 2700);
    if (f < tNice2 - 4) return seg(tNice2 - 74, tNice2 - 4, 2350, 1660);
    if (f < tYeahEnd + 6) return { x: 1660 };
    return seg(tYeahEnd + 6, tYeahEnd + 96, 1660, 2700);
  };
  const P07 = p07();
  const nTalk = (f >= tNice1 && f < tNice1End) || (f >= tNice2 && f < tNice2End);
  const nTalking = (f >= tNice1 - 6 && f < tNice1End + 8) || (f >= tNice2 - 6 && f < tNice2End + 8);

  // hero
  const wave = f >= tHey - 6 && f < tHeyEnd + 6;
  const hMood: HeroMood = f >= tYeah - 4 ? "sleepy" : f >= tNice2End - 4 ? "confused" : wave ? "happy" : f >= tNice1End ? "confused" : f >= tNice1 ? "happy" : "confused";
  const hAR = wave ? 150 + Math.sin(f * 0.6) * 18 : 14;

  // pillar bonker (60-frame loop)
  const bp = (f % 60) / 60;
  const bonkX = bp < 0.55 ? 1130 - (bp / 0.55) * 85 : bp < 0.7 ? 1045 + ((bp - 0.55) / 0.15) * 85 : 1130;
  const bonkWalk = bp < 0.55 ? f * 0.34 : undefined;
  const bonked = bp >= 0.55 && bp < 0.95;
  // circle walker
  const ca = f * 0.055;
  const cx = 640 + Math.cos(ca) * 130, cy = 1272 + Math.sin(ca) * 34, cs = 0.62 + Math.sin(ca) * 0.05;
  // shopkeeper greeting loop
  const shopTalk = f >= tSame - 30 && f < tCircles + 10;
  const shopPh = (f - (tSame - 30)) % 42;
  const greet = "Welcome to Mini Mart!";

  const npc = (i: number) => ({ pal: NPCS[i].pal, hair: NPCS[i].hair });
  const tags: [number, number, string][] = [
    [P07.x, FEET - 420, "PEDESTRIAN 07"], [bonkX, FEET - 420, "PEDESTRIAN 12"], [cx, cy - 430, "PEDESTRIAN 03"], [2180, FEET - 420, "PEDESTRIAN 21"], [150, 950, "SHOPKEEPER"],
  ];

  return (
    <AbsoluteFill style={{ background: "#8fc4e8" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><ClayDefs f={f} /><GameDefs /></defs>
        <rect width={1080} height={1920} fill="url(#clay-sky)" />
        <g transform={camT}>
          <g transform={`translate(${camX * 0.35} 0)`} opacity={0.55}>
            {[-700, -350, 50, 420, 800, 1200, 1600, 2000].map((x, i) => (
              <rect key={i} x={x} y={1180 - 900 - (i % 3) * 180} width={300} height={900 + (i % 3) * 180} rx={10} fill={i % 2 ? "#a9c7dd" : "#b8d3e4"} />
            ))}
          </g>
        </g>
        {/* static plaza — one clay group, filtered in screen space */}
        <g filter="url(#clay-bg)"><g transform={camT}>
          <Building x={-520} y={1180} w={520} h={900} c={CITY.navy} seed={14} />
          <Shop x={0} y={1180} w={520} h={470} label="MINI MART" awning="#3bb54a" />
          <Building x={520} y={1180} w={400} h={820} c={CITY.brick} seed={15} />
          <Building x={1000} y={1180} w={380} h={940} c={CITY.teal} seed={16} lit={0.25} />
          <Building x={1400} y={1180} w={500} h={760} c={CITY.mustard} seed={17} />
          <Building x={1920} y={1180} w={300} h={1020} c={CITY.plum} seed={18} />
          <rect x={2220} y={980} width={900} height={200} fill={CITY.grassD} />
          <rect x={-700} y={1180} width={3800} height={120} fill={CITY.walk} />
          <Road y={1640} h={340} x0={-700} x1={3100} />
          <rect x={-700} y={1640} width={3800} height={40} fill={CITY.curb} />
          <rect x={-700} y={1680} width={3800} height={140} fill={CITY.walk} />
          <rect x={-700} y={1820} width={3800} height={900} fill={CITY.grass} />
          <Lamp x={1390} y={1200} />
          <Tree x={2420} y={1240} s={1.05} />
          <Tree x={2800} y={1220} s={0.85} c={CITY.grassD} />
          {/* the pillar */}
          <rect x={900} y={760} width={86} height={530} rx={10} fill="#b0583c" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={904} y={790 + i * 70} width={78} height={8} fill="#8a3f2a" />)}
          <rect x={890} y={740} width={106} height={34} rx={8} fill={CITY.curb} />
        </g></g>

        <g transform={camT}>
          {/* identical walkers in lockstep (back of the sidewalk) */}
          <g filter="url(#clay-m)">
            {[0, 1, 2].map((i) => {
              const x = (((f * 3.4 + i * 240) % 3000) + 3000) % 3000 - 500;
              return <Hero key={i} x={x} y={1196} s={0.42} {...npc(3)} walk={f * 0.34} t={f} mood="neutral" look={1} />;
            })}
          </g>
          {/* shopkeeper behind the counter */}
          <g filter="url(#clay-m)">
            <Hero x={150} y={1230} s={0.5} pal={SHOPKEEP} hair="short" mood="happy" t={f} talk={shopTalk && shopPh < 26} aR={shopTalk ? 60 : 14} />
            <rect x={36} y={1090} width={236} height={90} rx={8} fill="#8a5a34" />
            <rect x={30} y={1080} width={248} height={20} rx={6} fill="#a8724a" />
          </g>
          {/* pillar bonker, circle walker, tree starer */}
          <g filter="url(#clay-m)">
            <Hero x={bonkX} y={FEET} s={0.68} {...npc(5)} walk={bonkWalk} t={f} mood={bonked ? "shocked" : "neutral"} look={-1} lean={bonked && bp < 0.75 ? 8 : 0} />
            <Hero x={2180} y={FEET} s={0.68} {...npc(4)} mood="neutral" look={1} t={f + 30} />
            <Hero x={cx} y={cy} s={cs} {...npc(2)} walk={f * 0.3} t={f} mood="neutral" look={-Math.sin(ca)} />
          </g>
          {bonked ? <g transform={`translate(${bonkX} ${FEET - 400})`}>
            {[0, 1, 2].map((i) => { const a = f * 0.25 + (i * Math.PI * 2) / 3; return <path key={i} transform={`translate(${Math.cos(a) * 70} ${Math.sin(a) * 18 - 30})`} d="M0,-16 L5,-5 L16,0 L5,5 L0,16 L-5,5 L-16,0 L-5,-5 Z" fill={GU.yel} />; })}
            {bp < 0.72 ? <GT x={-90} y={-60} s={44} c={GU.yel} big stroke="#1a1200" a="middle">BONK!</GT> : null}
          </g> : null}
          {f >= tNoIdea - 20 ? <g opacity={ramp(f, tNoIdea - 20, tNoIdea)}><GT x={2210} y={FEET - 470 + Math.sin(f * 0.15) * 8} s={60} c={GU.white} big stroke={CITY.ink} a="middle">? ? ?</GT></g> : null}
          {/* PEDESTRIAN 07 + hero */}
          <g filter="url(#clay-m)">
            <Hero x={P07.x} y={FEET} s={0.72} {...npc(0)} walk={P07.walk} t={f} talk={nTalk} mood={nTalking ? "happy" : "neutral"} look={-1} aR={nTalking ? 40 : 14} />
            <Hero x={1420} y={FEET} s={0.75} mood={hMood} t={f} aR={hAR} look={f > 30 ? 1 : 0} />
          </g>
          <Prompt x={1660} y={770} k={ramp(f, tHey + 4, tHey + 10) * (1 - ramp(f, tNice1 - 6, tNice1))} keyLabel="E" text="TALK" />
          <DialogBox x={1640} y={800} k={ramp(f, tNice1 - 4, tNice1 + 4) * (1 - ramp(f, tNice1End + 6, tNice1End + 12))} name="PEDESTRIAN 07" text="Nice weather today." chars={Math.floor((f - tNice1 + 2) * 0.9)} w={600} tail={60} />
          <DialogBox x={1640} y={800} k={ramp(f, tNice2 - 4, tNice2 + 4) * (1 - ramp(f, tNice2End + 6, tNice2End + 12))} name="PEDESTRIAN 07" text="Nice weather today." chars={Math.floor((f - tNice2 + 2) * 0.9)} w={600} tail={60} />
          {f >= tNice2End + 4 && f < tYeahEnd + 30 ? <g opacity={ramp(f, tNice2End + 4, tNice2End + 12)}><GT x={1660} y={700} s={30} c={GU.yel} mono a="middle">DIALOGUE OPTIONS: 1 / 1</GT></g> : null}
          <DialogBox x={330} y={790} k={shopTalk ? ramp(f, tSame - 30, tSame - 22) * (1 - ramp(f, tCircles + 2, tCircles + 10)) : 0} name="SHOPKEEPER" text={greet} chars={Math.floor(shopPh * 1.1)} w={600} c={GU.grn} tail={-140} />
          {tags.map(([x, y, t], i) => <g key={i} transform={`translate(${x} ${y}) scale(${tagS})`}><NameTag x={0} y={0} text={t} k={tagK} c={t === "SHOPKEEPER" ? GU.grn : GU.yel} /></g>)}
          {[0, 1, 2].map((i) => {
            const x = (((f * 3.4 + i * 240) % 3000) + 3000) % 3000 - 500;
            return <g key={i} transform={`translate(${x} 950) scale(${tagS * 0.8})`}><NameTag x={0} y={0} text="PEDESTRIAN 04" k={tagK * (1 - ramp(f, tHey - 30, tHey - 14))} /></g>;
          })}
        </g>

        <HudLayer f={f} money={1250} map={{ ox: camX / 8, f, markers: [] }} />
        <Banner f={f} t0={tNpc - 2} dur={38} text={"NPCs\nEVERYWHERE"} y={640} size={120} c={GU.yel} />
        <GlitchBars f={f} k={1 - ramp(f, 0, 10)} />
        <GlitchBars f={f} k={ease(ramp(f, dur - 10, dur))} />
      </svg>
    </AbsoluteFill>
  );
};
