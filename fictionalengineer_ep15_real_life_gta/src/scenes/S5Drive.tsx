// S5 — VEHICLES HAVE GAME CONTROLS (Claymation + HUD).
// Beats: hero walks up to a parked car, owner beside it → "[E] ASK TO BORROW" prompt → owner hands over the
// keys ("Sure, borrow my car…") → VEHICLE SELECTED card → "Okay… now THIS is interesting!" → whip to a
// side-scrolling parallax drive (minimap route, destination marker, traffic, indicator on) → smooth stop at a
// red light, pedestrians cross → "+10 SAFE DRIVING".
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClayDefs } from "../kit/clay";
import { cam, clamp, ease, eio, lerp, pop, ramp } from "../kit/common";
import { GameDefs, GlitchBars, GT, GU, HudLayer, Marker, MissionPop, Prompt } from "../game/ui";
import { Building, CITY, Car, Lamp, NPCS, Road, Shop, TrafficLight, Tree } from "../game/city";
import { Hero } from "../film/hero";
import { wcue } from "../timing";

const L = (l: number, w: number) => wcue(l, w, "S5");

// ---- drive profile (local frames) ---------------------------------------------------------------
const T_GO = 275, T_CRUISE = 330, T_STOP = 572, BRAKE = 56;
const vel = (f: number) => {
  if (f < T_GO) return 0;
  if (f < T_CRUISE) return 24 * ease((f - T_GO) / (T_CRUISE - T_GO));
  if (f < T_STOP - BRAKE) return 24;
  if (f < T_STOP) return 24 * (1 - ease((f - (T_STOP - BRAKE)) / BRAKE)) ;
  return 0;
};
const D: number[] = (() => { const a = [0]; for (let f = 1; f < 900; f++) a.push(a[f - 1] + vel(f)); return a; })();
const dist = (f: number) => D[Math.max(0, Math.min(899, Math.floor(f)))];
const D_END = D[899];
const CAR_X = 440, CAR_S = 0.95, CAR_Y = 1272;
const STOP_X = D_END + CAR_X + 236 * CAR_S + 70; // road-layer x of the stop line

const MID = Array.from({ length: 22 }, (_, i) => ({ x: -300 + i * 380, h: 420 + ((i * 137) % 300), c: [CITY.brick, CITY.teal, CITY.mustard, CITY.plum, CITY.cream, CITY.coral, CITY.navy][i % 7], seed: 30 + i, shop: i % 5 === 2 }));
const FAR = Array.from({ length: 16 }, (_, i) => ({ x: -200 + i * 170, h: 260 + ((i * 97) % 280) }));

const Dots: React.FC<{ x: number; y: number; n: number }> = ({ x, y, n }) => (
  <g>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={x + i * 46} cy={y} r={15} fill={i < n ? GU.yel : "rgba(255,255,255,0.18)"} stroke={i < n ? "#fff7cf" : "rgba(255,255,255,0.4)"} strokeWidth={3} />)}</g>
);

const VehicleCard: React.FC<{ f: number; t0: number; t1: number }> = ({ f, t0, t1 }) => {
  if (f < t0 || f > t1 + 10) return null;
  const k = pop(f - t0, 14) * (1 - ease(ramp(f, t1, t1 + 10)));
  return (
    <g transform={`translate(540 700) scale(${k})`} filter="url(#g-shadow)">
      <rect x={-420} y={-230} width={840} height={440} rx={22} fill={GU.panel} stroke={GU.yel} strokeWidth={5} />
      <rect x={-420} y={-230} width={840} height={86} rx={22} fill={GU.yel} />
      <GT x={0} y={-170} s={58} a="middle" c={GU.ink} big ls={6}>VEHICLE SELECTED</GT>
      {/* tiny car icon */}
      <g transform="translate(-250 -40) scale(0.32)"><path d="M-236,-60 L-232,-150 Q-226,-180 -180,-186 L-120,-190 L-60,-262 Q-40,-282 0,-282 L90,-282 Q130,-282 160,-240 L196,-190 Q236,-184 236,-140 L236,-60 Z" fill={CITY.teal} stroke="#fff" strokeWidth={10} /><circle cx={-140} cy={-46} r={52} fill="#22252c" stroke="#fff" strokeWidth={8} /><circle cx={140} cy={-46} r={52} fill="#22252c" stroke="#fff" strokeWidth={8} /></g>
      <GT x={-120} y={-70} s={52} c={GU.white} ls={3}>VB COMPACT</GT>
      <GT x={-120} y={-28} s={26} c={GU.cy} mono>BORROWED · OWNER: MARCO</GT>
      <GT x={-360} y={40} s={32} c={GU.white} mono>SPEED</GT><Dots x={-130} y={30} n={3} />
      <GT x={-360} y={96} s={32} c={GU.white} mono>HANDLING</GT><Dots x={-130} y={86} n={4} />
      <GT x={-360} y={152} s={32} c={GU.white} mono>SAFETY</GT><Dots x={-130} y={142} n={5} />
      <GT x={290} y={110} s={28} c={GU.grn} mono a="middle">SEATBELT ✓</GT>
      <GT x={290} y={150} s={28} c={GU.grn} mono a="middle">PERMISSION ✓</GT>
    </g>
  );
};

export const S5Drive: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const tPrompt = L(19, 3);
  const tSure = L(20, 0);
  const tCarW = L(20, 3);
  const tPiece = L(20, 10);
  const tOkay = L(21, 0);
  const tRoute = L(22, 9);
  const tMarker = L(22, 18);
  const tYes = L(23, 0);
  const tRed = L(23, 6);
  const tCard = tPiece - 18;
  const tDoor = tOkay + 10;
  const tIn = tDoor + 16;
  const tWhip = 256;

  // ----------------------------------- SHOT A: borrowing the car -----------------------------------
  const shotA = (dx: number) => {
    const walkIn = ease(ramp(f, 0, 62));
    let hx = lerp(-120, 360, walkIn), walk: number | undefined = walkIn < 1 ? f * 0.34 : undefined, mood: React.ComponentProps<typeof Hero>["mood"] = "happy", aL = 12, aR = 12;
    if (f > tPrompt + 20) mood = "confused";
    if (f > tCarW + 14) { mood = "ecstatic"; aR = 120; }
    if (f > tOkay) { mood = "ecstatic"; aR = 140; aL = 40; }
    if (f > tDoor - 6) { const k = ease(ramp(f, tDoor - 6, tIn)); hx = lerp(360, 560, k); walk = k < 1 ? f * 0.34 : undefined; aR = 30; aL = 12; }
    const inCar = f >= tIn;
    const door = clamp(ramp(f, tDoor, tDoor + 8) - ramp(f, tIn, tIn + 8));
    const ownerTalk = f >= tSure && f < tPiece + 10;
    const keyK = ramp(f, tCarW + 2, tCarW + 16);
    const cs = lerp(0.92, 1.06, eio(ramp(f, 0, tWhip)));
    const camT = cam(cs, 640, 960, 540 + dx, 940);
    const driver = inCar ? (
      <g clipPath="url(#s5-win)"><Hero x={50} y={-118} s={0.3} mood="ecstatic" t={f} /><path d="M10,-196 L70,-150" stroke="#2b303a" strokeWidth={10} /></g>
    ) : null;
    return (
      <g>
        <g filter="url(#clay-bg)"><g transform={camT}>
          <rect x={-800} y={-400} width={2700} height={1500} fill="url(#clay-sky)" />
          <Building x={-500} y={1160} w={420} h={760} c={CITY.navy} seed={51} />
          <Building x={-60} y={1160} w={380} h={620} c={CITY.mustard} seed={52} />
          <Shop x={340} y={1160} w={440} h={380} label="GARAGE" awning={CITY.teal} />
          <Building x={800} y={1160} w={420} h={840} c={CITY.brick} seed={53} sign="VB AUTO" />
          <Building x={1240} y={1160} w={400} h={600} c={CITY.plum} seed={54} />
          <rect x={-800} y={1150} width={2700} height={160} fill={CITY.walk} />
          <Road y={1720} h={420} x0={-800} x1={1900} />
          <rect x={-800} y={1720} width={2700} height={1200} fill={CITY.walk} />
          <Tree x={-140} y={1200} s={0.8} />
          <Lamp x={1100} y={1210} s={0.9} />
        </g></g>
        <g transform={camT}>
          <g filter="url(#clay-m)">
            <Car x={640} y={1330} s={0.95} c={CITY.teal} door={door} driver={driver} />
          </g>
          <g filter="url(#clay-m)">
            <Hero x={960} y={1250} s={0.68} mood={ownerTalk ? "happy" : f > tPrompt ? "neutral" : "happy"} talk={ownerTalk} t={f} pal={NPCS[3].pal} hair={NPCS[3].hair} aL={14} aR={f > tCarW - 4 && f < tCarW + 30 ? 95 : 14} flip />
            {!inCar ? <Hero x={hx} y={1250} s={0.7} mood={mood} aL={aL} aR={aR} walk={walk} t={f} /> : null}
          </g>
          {/* keys flying from owner to hero */}
          {keyK > 0 && keyK < 1 ? <g transform={`translate(${lerp(860, 470, keyK)} ${lerp(1010, 1000, keyK) - Math.sin(keyK * Math.PI) * 160}) rotate(${keyK * 720})`}>
            <circle r={20} fill="none" stroke="#ffd23f" strokeWidth={8} /><rect x={14} y={-6} width={50} height={12} rx={4} fill="#ffd23f" /><rect x={48} y={4} width={10} height={14} fill="#ffd23f" />
          </g> : null}
          {f >= tCarW + 16 && f < tDoor ? <g transform={`translate(${hx + 120} ${1250 - 0.7 * 430})`}>
            <circle r={18} fill="none" stroke="#ffd23f" strokeWidth={7} /><rect x={12} y={-5} width={44} height={10} rx={4} fill="#ffd23f" />
          </g> : null}
          <Prompt x={640} y={900} k={ramp(f, tPrompt, tPrompt + 1) * (1 - ramp(f, tSure - 4, tSure))} keyLabel="E" text={f > tSure - 16 ? "ASKING…" : "ASK TO BORROW"} c={f > tSure - 16 ? GU.grn : GU.cy} />
        </g>
      </g>
    );
  };

  // ----------------------------------- SHOT B: the drive -----------------------------------
  const shotB = (dx: number) => {
    const d = dist(f);
    const toLight = STOP_X - d; // screen x of the stop line
    const lightX = toLight + 40;
    const lightState: "red" | "amber" | "green" = f < T_STOP - BRAKE - 20 ? "green" : f < T_STOP - BRAKE + 6 ? "amber" : f < dur - 14 ? "red" : "green";
    const zoomIn = ease(ramp(f, tWhip, tWhip + 40));
    const push = eio(ramp(f, T_STOP - 10, dur));
    const cs = lerp(1.2, 1.0, zoomIn) + push * 0.1;
    const fx = lerp(CAR_X, 540, zoomIn) + push * 140, fy = lerp(1140, 960, zoomIn) + push * 40;
    const bob = vel(f) > 1 ? Math.sin(f * 0.9) * 2 : 0;
    const camT = cam(cs, fx, fy, 540 + dx, 960);
    const blink = f >= T_GO - 10 && f < T_CRUISE + 20 && Math.floor(f / 8) % 2 === 0;
    const oth = (x0: number, sp: number) => ((x0 - d - sp * (f - tWhip)) % 3600 + 3600) % 3600 - 600;
    const pedT = f - (T_STOP + 4);
    const driver = <g clipPath="url(#s5-win)"><Hero x={50} y={-118} s={0.3} mood={f > tYes ? "proud" : "ecstatic"} t={f} /><path d="M10,-196 L70,-150" stroke="#2b303a" strokeWidth={10} /></g>;
    return (
      <g>
        <g filter="url(#clay-bg)"><g transform={camT}>
          <rect x={-600} y={-400} width={2300} height={1500} fill="url(#clay-sky)" />
          {/* far skyline (parallax 0.15) */}
          <g transform={`translate(${-(d * 0.15) % 2720} 0)`}>
            {[0, 2720].map((o) => FAR.map((b, i) => <rect key={`${o}-${i}`} x={b.x + o} y={860 - b.h} width={150} height={b.h} rx={8} fill={i % 2 ? "#9db4c8" : "#b4c7d6"} />))}
          </g>
          {/* mid buildings (parallax 0.5) */}
          <g transform={`translate(${-d * 0.5} 0)`}>
            {MID.filter((b) => b.x - d * 0.5 > -900 && b.x - d * 0.5 < 1700).map((b) => b.shop
              ? <Shop key={b.seed} x={b.x} y={900} w={360} h={340} label="DINER" awning={CITY.coral} />
              : <Building key={b.seed} x={b.x} y={900} w={350} h={b.h} c={b.c} seed={b.seed} />)}
          </g>
          <rect x={-600} y={880} width={2300} height={50} fill={CITY.walk} />
          <Road y={1300} h={380} scroll={d} x0={-600} x1={1700} />
          <rect x={-600} y={1300} width={2300} height={900} fill={CITY.walk} />
          <rect x={-600} y={1300} width={2300} height={16} fill={CITY.curb} />
          {/* zebra crossing + stop line at the light */}
          {lightX > -600 && lightX < 1900 ? <g>
            <rect x={toLight - 14} y={920} width={14} height={380} fill={CITY.white} />
            {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={toLight + 20} y={930 + i * 62} width={220} height={38} fill={CITY.white} />)}
          </g> : null}
          {/* near-side trees/lamps (parallax 1.0) */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map((i) => {
            const x = 200 + i * 520 - d;
            if (x < -500 || x > 1700) return null;
            return i % 2 ? <Lamp key={i} x={x} y={1480} s={0.8} /> : <Tree key={i} x={x} y={1500} s={0.7} c={i % 4 ? CITY.grass : CITY.grassD} />;
          })}
        </g></g>
        <g transform={camT}>
          {/* destination marker on the skyline (parallax 0.15) */}
          <Marker x={760 + (D_END - d) * 0.15} y={860} f={f} s={1} label="HARBOR MARKET" k={ramp(f, tMarker - 4, tMarker + 12)} />
          <g filter="url(#clay-m)">
            {/* oncoming traffic, far lane */}
            <Car x={oth(1800, 9)} y={1100} s={0.72} c={CITY.coral} flip wheel={f * 0.5} />
            <Car x={oth(3300, 9)} y={1100} s={0.72} kind="taxi" flip wheel={f * 0.5} />
            {/* the hero's borrowed car */}
            <g transform={`translate(0 ${bob})`}>
              <Car x={CAR_X} y={CAR_Y} s={CAR_S} c={CITY.teal} wheel={d / 50} driver={driver} />
            </g>
            <TrafficLight x={lightX + 290} y={1330} s={0.85} state={lightState} />
          </g>
          {/* indicator blink on the rear lamp */}
          {blink ? <circle cx={CAR_X - 210} cy={CAR_Y - 150 + bob} r={22} fill="#ffb300" filter="url(#g-glow)" /> : null}
          {/* pedestrians crossing in front of the stopped car */}
          {pedT > 0 ? <g filter="url(#clay-m)">
            {[0, 1].map((i) => {
              const k = clamp((pedT - i * 22) / 110);
              if (k <= 0) return null;
              const y = lerp(900, 1330, k), s = lerp(0.4, 0.62, k);
              return <Hero key={i} x={toLight + 90 + i * 110} y={y} s={s} walk={(pedT - i * 22) * 0.35} mood="happy" t={f} pal={NPCS[i ? 1 : 2].pal} hair={NPCS[i ? 1 : 2].hair} />;
            })}
          </g> : null}
          {/* speed lines while cruising */}
          {vel(f) > 12 ? Array.from({ length: 6 }).map((_, i) => {
            const y = 1000 + i * 45, x = ((-f * 60 + i * 397) % 1400 + 1400) % 1400 - 200;
            return <rect key={i} x={x} y={y} width={160} height={6} rx={3} fill="#fff" opacity={0.5} />;
          }) : null}
        </g>
      </g>
    );
  };

  // transition (whip pan)
  const wk = ease(ramp(f, tWhip - 8, tWhip + 6));
  const showA = f < tWhip + 6, showB = f >= tWhip - 8;
  const d = dist(f);
  const ox = 1000 + d * 0.06;
  const destX = 1000 + D_END * 0.06 + 80;
  const safeK = f - (tRed + 4);

  return (
    <AbsoluteFill style={{ background: "#8fc4e8" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <ClayDefs f={f} /><GameDefs />
          <clipPath id="s5-win"><path d="M-104,-196 L-52,-258 Q-40,-268 -14,-268 L80,-268 Q116,-268 140,-232 L160,-196 Z" /></clipPath>
        </defs>
        {showA ? shotA(-wk * 1300) : null}
        {showB ? shotB((1 - wk) * 1300) : null}
        <HudLayer f={f} hp={1} st={1} stars={0} map={{
          ox, oy: 600, heading: 90 + (f < tWhip ? 0 : Math.sin(f * 0.02) * 3),
          route: f >= tWhip ? [{ x: ox, y: 600 }, { x: destX, y: 600 }, { x: destX, y: 480 }] : undefined,
          markers: f >= tWhip ? [{ dx: destX - ox, dy: -120, c: GU.yel, label: "★", pulse: true }] : [{ dx: 30, dy: -20, c: GU.cy, label: "E" }],
        }} />
        {f >= tWhip && f < T_STOP + 10 ? <g filter="url(#g-shadow)">
          <rect x={700} y={260} width={320} height={110} rx={16} fill={GU.panel} stroke={GU.cy} strokeWidth={3} />
          <GT x={860} y={340} s={74} a="middle" c={GU.white} big>{Math.round(vel(f) * 2.1)}</GT>
          <GT x={1000} y={340} s={24} a="end" c={GU.cy} mono>KM/H</GT>
          {f < T_CRUISE + 20 && Math.floor(f / 8) % 2 === 0 ? <GT x={860} y={410} s={30} a="middle" c="#ffb300" mono>◀ SIGNAL ON</GT> : null}
        </g> : null}
        <VehicleCard f={f} t0={tCard} t1={tWhip - 10} />
        <MissionPop f={f} t0={tRoute - 14} dur={110} tag="MISSION ROUTE" title="DRIVE TO HARBOR MARKET" sub="Follow the yellow line · obey traffic rules" c={GU.yel} y={420} />
        <MissionPop f={f} t0={tRed + 4} dur={dur - tRed} tag="BONUS" title="STOPPED AT RED LIGHT" c={GU.grn} y={420} />
        {safeK > 0 ? <g transform={`translate(540 ${700 - Math.min(safeK, 30) * 2}) scale(${pop(safeK, 14)})`}>
          <GT x={0} y={0} s={96} a="middle" c={GU.grn} big ls={4} stroke="#032a14" glow>+10 SAFE DRIVING</GT>
        </g> : null}
        <GlitchBars f={f} k={clamp(1 - Math.abs(f - tWhip) / 9)} />
      </svg>
    </AbsoluteFill>
  );
};
