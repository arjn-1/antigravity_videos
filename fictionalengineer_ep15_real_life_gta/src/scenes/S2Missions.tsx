// S2 — "YOUR LIFE HAS MISSIONS NOW" (Claymation world + Hologram-HUD game UI).
// The hero steps out of No. 7, missions pop up for everything (breakfast, keys, a parcel), he grabs his keys
// and a coffee on the walk, then completes the side quest of carrying his neighbour's groceries.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClayDefs } from "../kit/clay";
import { cam, clamp, ease, eout, pop, ramp } from "../kit/common";
import { Hero, HeroMood } from "../film/hero";
import { Banner, GameDefs, GlitchBars, GT, GU, HudLayer, Marker, MissionPop, XPBar } from "../game/ui";
import { Building, Car, CITY, Lamp, Parcel, Road, Shop, Tree } from "../game/city";
import { Cup, Glint, GroceryBag, HouseFront, handPos, kf, Keys, PlantPot } from "../game/x_s23";
import { wcue } from "../timing";

const NEIGH = { hoodie: "#b98ab0", hoodieD: "#94688c", jeans: "#6a5a7a", hair: "#dcdcdc", skin: "#f0c6a0", skinD: "#d4a47c", shoe: "#7a4a3a" };
const FEET = 1262;

const Check: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${pop(k * 14, 14)})`}>
    <circle r={30} fill={GU.grn} filter="url(#g-glow)" />
    <path d="M-14,0 L-4,12 L16,-12" fill="none" stroke={GU.ink} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const S2Missions: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const boom = wcue(3, 4, "S2");
  const cBreak = wcue(4, 1, "S2"), cKeys = wcue(4, 4, "S2"), cPack = wcue(4, 7, "S2"), cCoffee = wcue(4, 10, "S2"), cSide = wcue(4, 15, "S2");
  const lDear = wcue(5, 0, "S2"), lDearEnd = wcue(5, 3, "S2") + 14;
  const lFin = wcue(6, 0, "S2"), lFinEnd = wcue(6, 4, "S2") + 24;
  const done = lDearEnd + 4;

  // hero path: out of the door, beat, then walk up the street to the neighbour
  const walkA = boom + 10, walkB = cSide + 46;
  const step = eout(ramp(f, 12, 38));
  const hx = f < walkA ? 480 : f < walkB ? 480 + (f - walkA) * ((1650 - 480) / (walkB - walkA)) : 1650 + ease(ramp(f, walkB, walkB + 14)) * 20;
  const walking = f >= walkA && f < walkB;
  const walkPh = walking ? (f - walkA) * 0.32 : undefined;
  const hy = FEET - (1 - step) * 70;
  const hs = 0.75 - (1 - step) * 0.07;
  const cheer = f >= lFin && f < lFinEnd + 20;
  const jump = cheer ? Math.abs(Math.sin((f - lFin) * 0.28)) * 70 : 0;
  const mood: HeroMood = cheer ? "ecstatic" : f >= boom - 4 && f < boom + 40 ? "shocked" : f >= done ? "proud" : f < 40 ? "sleepy" : "happy";

  // props
  const keysK = ease(ramp(f, cKeys + 4, cKeys + 26));
  const cupK = ease(ramp(f, cCoffee - 2, cCoffee + 18));
  const bagK = ease(ramp(f, walkB + 8, walkB + 30));
  const aLb = cheer ? 150 : 16, aRb = cheer ? 150 : bagK > 0.5 ? 6 : 16;
  const sw = walkPh === undefined ? 0 : Math.sin(walkPh);
  const hl = handPos(-1, aLb + sw * 22), hr = handPos(1, aRb - sw * 22);
  const hold = (
    <g>
      {cupK >= 1 && !cheer ? <Cup x={hl.x} y={hl.y + 40} s={1.2} /> : null}
      {bagK >= 1 && !cheer ? <GroceryBag x={hr.x} y={hr.y + 160} s={1.15} /> : null}
    </g>
  );
  // world-space positions of flying props
  const keyFrom = { x: 905, y: 1140 }, heroHandW = { x: hx + hr.x * hs, y: hy - jump + hr.y * hs };
  const keyP = { x: keyFrom.x + (heroHandW.x - keyFrom.x) * keysK, y: keyFrom.y + (heroHandW.y - keyFrom.y) * keysK - Math.sin(keysK * Math.PI) * 160 };
  const cupFrom = { x: 1180, y: 980 }, cupTo = { x: hx + hl.x * hs, y: hy + (hl.y + 40) * hs };
  const cupP = { x: cupFrom.x + (cupTo.x - cupFrom.x) * cupK, y: cupFrom.y + (cupTo.y - cupFrom.y) * cupK - Math.sin(cupK * Math.PI) * 120 };
  const bagFrom = { x: 1745, y: FEET }, bagTo = { x: hx + hr.x * hs, y: hy + (hr.y + 160) * hs };
  const bagP = { x: bagFrom.x + (bagTo.x - bagFrom.x) * bagK, y: bagFrom.y + (bagTo.y - bagFrom.y) * bagK };

  // camera
  const camS = kf(f, [[0, 1.25], [boom - 6, 1.18], [boom + 6, 0.86], [walkA + 40, 0.95], [walkB, 1.0], [walkB + 30, 1.08], [lFin - 6, 1.08], [lFin + 8, 1.18], [dur - 40, 1.18], [dur, 1.0]]);
  const follow = Math.min(hx + 150, 1760);
  const camX = kf(f, [[0, 480], [boom - 6, 480], [boom + 6, 760]]) * (1 - clamp((f - boom - 6) / 30)) + follow * clamp((f - boom - 6) / 30);
  const camY = kf(f, [[0, 980], [boom + 6, 960], [lFin, 1000]]);
  const shake = f >= boom && f < boom + 10 ? Math.sin(f * 3) * 12 * (1 - (f - boom) / 10) : 0;

  // neighbour
  const nTalk = f >= lDear && f < lDearEnd;
  const nMood: HeroMood = f >= walkB + 10 ? "happy" : "worried";
  const nWave = f >= lFin ? 140 + Math.sin(f * 0.4) * 20 : 14;
  const nHold = f >= walkB + 10;
  const nh = handPos(1, 10);

  // HUD
  const money = 1200 + 50 * ease(ramp(f, done + 6, done + 36));
  const hudK = ease(ramp(f, 0, 14));
  const cardDur = (t0: number) => cSide - 8 - t0;
  const showCheck = (t: number, y: number) => <Check x={60 + 620} y={y + 55} k={ramp(f, t, t + 10)} />;
  const pending = f < done;
  const markers = [
    ...(f < cCoffee + 18 ? [{ dx: (1210 - hx) / 8, dy: -40, c: GU.yel, label: "B" }] : []),
    ...(f >= cPack - 6 ? [{ dx: (1560 - hx) / 8, dy: -40, c: GU.cy, label: "P" }] : []),
    ...(f >= cSide - 6 && pending ? [{ dx: (1820 - hx) / 8, dy: -10, c: GU.pink, label: "!", pulse: true }] : []),
  ];
  const traffic = 2700 - f * 7;

  return (
    <AbsoluteFill style={{ background: "#8fc4e8" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><ClayDefs f={f} /><GameDefs /></defs>
        <rect width={1080} height={1920} fill="url(#clay-sky)" />
        <g transform={`translate(${shake} 0) ${cam(camS, camX, camY, 540, 1000)}`}>
          {/* far skyline (parallax) */}
          <g transform={`translate(${camX * 0.35} 0)`} opacity={0.55}>
            {[-600, -250, 150, 520, 900, 1300, 1700].map((x, i) => (
              <rect key={i} x={x} y={1180 - 900 - (i % 3) * 180} width={300} height={900 + (i % 3) * 180} rx={10} fill={i % 2 ? "#a9c7dd" : "#b8d3e4"} />
            ))}
          </g>
        </g>
        {/* static street — one clay group (filter applied in screen space so its region covers the whole frame) */}
        <g filter="url(#clay-bg)"><g transform={`translate(${shake} 0) ${cam(camS, camX, camY, 540, 1000)}`}>
            <Building x={-420} y={1180} w={560} h={980} c={CITY.navy} seed={4} />
            <HouseFront x={200} y={1180} open={ease(ramp(f, 4, 20))} />
            <Building x={780} y={1180} w={220} h={620} c={CITY.mustard} seed={9} roof={false} />
            <Shop x={1000} y={1180} w={420} h={430} label="CAFE" awning={CITY.coral} />
            <Building x={1440} y={1180} w={380} h={920} c={CITY.teal} seed={5} />
            <rect x={1520} y={1080} width={120} height={100} rx={8} fill="#3a2418" />
            <Building x={1840} y={1180} w={520} h={760} c={CITY.plum} seed={8} lit={0.3} />
            <Building x={2380} y={1180} w={480} h={1000} c={CITY.brick} seed={11} />
            <rect x={-500} y={1180} width={3500} height={110} fill={CITY.walk} />
            <Road y={1640} h={340} x0={-500} x1={3000} />
            <rect x={-500} y={1640} width={3500} height={40} fill={CITY.curb} />
            <rect x={-500} y={1680} width={3500} height={140} fill={CITY.walk} />
            <rect x={-500} y={1820} width={3500} height={900} fill={CITY.grass} />
            <Lamp x={760} y={1200} />
            <Tree x={2340} y={1220} s={0.9} />
            <PlantPot x={900} y={1230} s={0.7} tilt={keysK > 0 && keysK < 1 ? Math.sin(f) * 4 : 0} />
            {f < cPack + 400 ? <Parcel x={1580} y={1190} s={0.8} /> : null}
        </g></g>
        <g transform={`translate(${shake} 0) ${cam(camS, camX, camY, 540, 1000)}`}>
          {/* traffic */}
          <g filter="url(#clay-m)">
            <Car x={traffic} y={1470} s={0.8} kind="taxi" flip wheel={-f * 0.3} />
            <Car x={1250} y={1610} s={0.9} c={CITY.coral} />
          </g>
          {/* world markers */}
          <Marker x={1210} y={1180} f={f} label="BREAKFAST" k={ramp(f, cBreak - 2, cBreak + 10) * (1 - ramp(f, cCoffee + 18, cCoffee + 26))} />
          <Marker x={1580} y={1180} f={f + 20} c={GU.cy} label="PACKAGE" k={ramp(f, cPack - 2, cPack + 10)} s={0.9} />
          <Marker x={1830} y={1180} f={f + 40} c={GU.pink} label="SIDE QUEST" s={0.9} k={ramp(f, cSide - 2, cSide + 10) * (1 - ramp(f, done, done + 8))} />
          {f >= cKeys - 30 && keysK <= 0 ? <Glint x={905} y={1150} f={f} /> : null}
          {/* neighbour + her shopping */}
          <g filter="url(#clay-m)">
            <Hero x={1840} y={FEET} s={0.64} pal={NEIGH} hair="bun" mood={nMood} look={-1} t={f} talk={nTalk} aR={nWave} aL={nHold ? 22 : 30}
              hold={nHold ? <GroceryBag x={-nh.x - 10} y={nh.y + 150} s={1.1} /> : null} />
            {!nHold ? <GroceryBag x={1910} y={FEET} s={0.8} /> : null}
            {bagK < 1 ? <GroceryBag x={bagP.x} y={bagP.y} s={0.8 + bagK * 0.06} /> : null}
          </g>
          {/* hero */}
          <g filter="url(#clay-m)">
            <Hero x={hx} y={hy} s={hs} mood={mood} t={f} walk={walkPh} jump={jump} aL={aLb} aR={aRb} look={f > walkB ? 1 : 0.4} talk={f >= lFin && f < lFinEnd} hold={hold} />
          </g>
          {cupK > 0 && cupK < 1 ? <g filter="url(#clay-s)"><Cup x={cupP.x} y={cupP.y} s={0.9} /></g> : null}
          {keysK > 0 && keysK < 1 ? <g><Keys x={keyP.x} y={keyP.y} s={0.9} rot={keysK * 540} /><Glint x={keyP.x} y={keyP.y} f={f} r={26} /></g> : null}
          {f >= cKeys + 26 && f < cKeys + 56 ? <GT x={heroHandW.x} y={heroHandW.y - 220 - (f - cKeys - 26) * 2} s={40} a="middle" c={GU.yel} big stroke="#1a1200" op={1 - ramp(f, cKeys + 44, cKeys + 56)}>+ KEYS</GT> : null}
          {f >= cCoffee + 18 && f < cCoffee + 48 ? <GT x={cupTo.x} y={cupTo.y - 200 - (f - cCoffee - 18) * 2} s={40} a="middle" c={GU.yel} big stroke="#1a1200" op={1 - ramp(f, cCoffee + 36, cCoffee + 48)}>+ COFFEE</GT> : null}
        </g>

        {/* HUD */}
        <HudLayer f={f} k={hudK} money={money} map={{ ox: hx / 8, oy: 0, markers, f }} />
        <Banner f={f} t0={boom} dur={52} text={"NEW MISSION\nAVAILABLE"} y={760} size={100} />
        <MissionPop f={f} t0={cBreak - 6} dur={cardDur(cBreak - 6)} title="GET BREAKFAST" y={490} w={720} />
        <MissionPop f={f} t0={cKeys - 6} dur={cardDur(cKeys - 6)} title="FIND YOUR LOST KEYS" y={610} w={720} />
        <MissionPop f={f} t0={cPack - 6} dur={cardDur(cPack - 6)} title="DELIVER A PACKAGE" y={730} w={720} c={GU.cy} />
        {f < cSide - 8 ? <>{showCheck(cKeys + 26, 610)}{showCheck(cCoffee + 18, 490)}</> : null}
        <MissionPop f={f} t0={cSide - 4} dur={done - cSide} title="HELP YOUR NEIGHBOUR" sub="Carry her groceries home" tag="SIDE QUEST" c={GU.pink} y={500} w={760} />
        <Banner f={f} t0={done} dur={lFin - done - 6} text="MISSION COMPLETE" sub="+$50   ·   +100 XP   ·   +1 RESPECT" c={GU.grn} y={720} size={96} />
        {f >= done && f < dur - 70 ? <g opacity={ramp(f, done, done + 8) * (1 - ramp(f, dur - 80, dur - 70))}><XPBar x={60} y={500} v={0.3 + 0.45 * ease(ramp(f, done + 8, done + 40))} level={3} /></g> : null}
        <MissionPop f={f} t0={lFinEnd + 6} dur={dur - lFinEnd - 30} title="EXPLORE VISTA BAY" tag="NEXT OBJECTIVE" y={600} w={720} c={GU.cy} />
        <GlitchBars f={f} k={1 - ramp(f, 0, 12)} />
        <GlitchBars f={f} k={ramp(f, dur - 12, dur)} />
      </svg>
    </AbsoluteFill>
  );
};
