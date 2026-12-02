// S6 — The science gets weird. Blueprint + Hologram HUD.
// A: full-size vs ant-sized Leo on the blueprint. B: the square-cube law as a shrinking HUD cube with
// surface/mass readouts and two curves. C: blueprint drop test — Leo floats off a table edge with
// "AIR RESISTANCE ↑". D: HUD heat-loss scan with red heat arrows and a falling thermometer.
// E: environmental scale indicators popping in around a tiny Leo, then a glitch out.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BP, BlueprintFrame, Dim, Label, Trace, thin } from "../film/blueprint";
import { HC, HT, HudFrame, HudGraph, HudPanel, Glitch } from "../film/hud";
import { inOut, lerp, ramp, shotAt, springish } from "../film/common";
import { Leo } from "../kit/leo";
import { wcue } from "../timing";

const pop = (f: number, t0: number) => Math.max(0, Math.min(1.15, springish(f - t0, 180, 14)));

const TitleBar: React.FC<{ f: number; on: number; c?: string; bg?: string }> = ({ f, on, c = BP.accent, bg = BP.bg }) => {
  const k = inOut(ramp(f, on, on + 10));
  if (k <= 0) return null;
  return (
    <g opacity={k} transform={`translate(0 ${(1 - k) * -30})`}>
      <rect x={70} y={190} width={940} height={150} rx={14} fill={bg} stroke={c} strokeWidth={4} />
      <text x={540} y={252} textAnchor="middle" fontFamily="Tektur" fontSize={50} fill={c} letterSpacing={3}>THE RULES OF PHYSICS</text>
      <text x={540} y={314} textAnchor="middle" fontFamily="Tektur" fontSize={50} fill={c} letterSpacing={3}>CHANGE AT SMALL SIZES</text>
    </g>
  );
};

// Isometric cube outline of side a (px) with its bottom-front corner at (x, y).
const Cube: React.FC<{ x: number; y: number; a: number; c: string; fill?: number }> = ({ x, y, a, c, fill = 0.12 }) => {
  const dx = a * 0.5, dy = a * 0.35;
  const P = (px: number, py: number) => `${(x + px).toFixed(1)},${(y + py).toFixed(1)}`;
  return (
    <g stroke={c} strokeWidth={4} strokeLinejoin="round">
      <path d={`M${P(0, 0)} L${P(a, 0)} L${P(a, -a)} L${P(0, -a)} Z`} fill={c} fillOpacity={fill} />
      <path d={`M${P(0, -a)} L${P(dx, -a - dy)} L${P(a + dx, -a - dy)} L${P(a, -a)} Z`} fill={c} fillOpacity={fill * 1.6} />
      <path d={`M${P(a, 0)} L${P(a + dx, -dy)} L${P(a + dx, -a - dy)} L${P(a, -a)} Z`} fill={c} fillOpacity={fill * 0.6} />
    </g>
  );
};

export const S6Physics: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cPhys = wcue(17, 3, "S6"), cYoud = wcue(18, 0, "S6"), cFar = wcue(18, 2, "S6"), cFall = wcue(18, 5, "S6"), cDang = wcue(18, 9, "S6");
  const cBut = wcue(18, 10, "S6"), cHeat = wcue(18, 14, "S6"), cChal = wcue(18, 18, "S6"), cFor = wcue(18, 25, "S6");
  const { shot, age } = shotAt(f, [{ a: 0, k: "A" }, { a: cYoud - 2, k: "B" }, { a: cFall - 4, k: "C" }, { a: cBut - 4, k: "D" }, { a: cChal - 4, k: "E" }]);
  const glitch = Math.max(f < 6 ? 1 - f / 6 : 0, ramp(f, dur - 8, dur), shot.k !== "A" && age < 4 ? 1 - age / 4 : 0);

  let scene: React.ReactNode = null;
  if (shot.k === "A") {
    const k = inOut(ramp(f, 2, 40));
    const z = lerp(1, 1.08, ramp(f, 0, cYoud));
    scene = (
      <BlueprintFrame f={f} zoom={z} cx={540} cy={900} title="SCALE STUDY" sheet="SHEET 06" clean={<TitleBar f={f} on={cPhys - 6} />}>
        {/* full-size Leo outline */}
        <g opacity={k}><Leo x={330} y={1180} s={2.3} mode="holo" c={BP.line} face="smile" /></g>
        <Dim a={{ x: 120, y: 1180 }} b={{ x: 120, y: 1180 - 2.3 * 350 }} label="1.7 m" o={inOut(ramp(f, 18, 30))} />
        {/* ground + tiny Leo next to an ant-sized marker */}
        <path d="M80,1180 H1000" {...thin} strokeWidth={4} />
        <g opacity={inOut(ramp(f, 28, 40))}>
          <circle cx={790} cy={1166} r={60} {...thin} strokeDasharray="10 8" />
          <Leo x={790} y={1180} s={0.08} mode="holo" c={BP.accent} />
          <path d="M840,1130 L930,1010" {...thin} />
          <rect x={860} y={930} width={150} height={150} {...thin} strokeWidth={3} />
          <g transform="translate(935 1070)"><Leo x={0} y={0} s={0.38} mode="holo" c={BP.accent} face="grin" /></g>
          <Label x={935} y={915} text="1.5 cm" s={30} c={BP.accent} />
          <Label x={790} y={1240} text="×1/110" s={34} c={BP.accent} />
        </g>
        <Trace d="M560,1180 C600,980 700,960 760,1120" k={ramp(f, 34, 50)} dashed w={3} />
      </BlueprintFrame>
    );
  } else if (shot.k === "B") {
    // square-cube law: side halves twice
    const step = f < cFar + 8 ? 0 : f < cFar + 30 ? 1 : 2;
    const sideK = inOut(ramp(f, cFar + 2, cFar + 14)) + inOut(ramp(f, cFar + 24, cFar + 36));
    const a = 300 / Math.pow(2, sideK);
    const surf = ["×1", "×1/4", "×1/16"][step], mass = ["×1", "×1/8", "×1/64"][step];
    const gp = ramp(f, shot.a + 6, cFall - 6);
    const xs = Array.from({ length: 12 }, (_, i) => 1 - i / 11);
    scene = (
      <HudFrame f={f} zoom={lerp(1.04, 1, ramp(age, 0, 20))}>
        <HT x={540} y={230} s={54} a="middle" c={HC.white} ls={4}>SQUARE–CUBE LAW</HT>
        <HT x={540} y={290} s={28} a="middle" c={HC.dim}>HALVE THE SIZE …</HT>
        <Cube x={540 - a * 0.75} y={820} a={a} c={HC.cy} />
        <HT x={540} y={880} s={34} a="middle" mono c={HC.cy}>SIDE ×{["1", "1/2", "1/4"][step]}</HT>
        <HudPanel x={90} y={930} w={420} h={150} title="SURFACE" c={HC.green}>
          <HT x={300} y={1040} s={70} a="middle" mono c={HC.green} ls={0}>{surf}</HT>
        </HudPanel>
        <HudPanel x={570} y={930} w={420} h={150} title="MASS" c={HC.or}>
          <HT x={780} y={1040} s={70} a="middle" mono c={HC.or} ls={0}>{mass}</HT>
        </HudPanel>
        <HudPanel x={90} y={1110} w={900} h={170} c={HC.cy} fill={0.05}>
          <HudGraph x={130} y={1130} w={820} h={130} pts={xs.map((v) => v * v)} p={gp} c={HC.green} grid={false} />
          <HudGraph x={130} y={1130} w={820} h={130} pts={xs.map((v) => v * v * v)} p={gp} c={HC.or} grid={false} />
          <HT x={960} y={1150} s={22} a="end" c={HC.dim}>SIZE ↓ → MASS FALLS FASTEST</HT>
        </HudPanel>
      </HudFrame>
    );
  } else if (shot.k === "C") {
    // drop test off a table edge
    const t = ramp(f, cFall + 2, cDang + 24);
    const jump = f < cFall + 2 ? 0 : 1;
    const ly = lerp(660, 1170, inOut(t)) - (t < 0.12 ? Math.sin((t / 0.12) * Math.PI) * 40 : 0);
    const lx = lerp(400, 560, t) + Math.sin(f * 0.25) * 8 * jump;
    scene = (
      <BlueprintFrame f={f} zoom={lerp(1.06, 1, ramp(age, 0, 30))} cx={540} cy={900} title="DROP TEST" sheet="SHEET 07" clean={<TitleBar f={f} on={-100} />}>
        {/* table */}
        <Trace d="M80,660 H420 M110,660 V1180 M390,660 V1180 M110,900 H390" k={ramp(age, 0, 14)} />
        <path d="M60,1180 H1020" {...thin} strokeWidth={4} />
        <Dim a={{ x: 470, y: 660 }} b={{ x: 470, y: 1180 }} label="75 cm = 50× HIS HEIGHT" o={inOut(ramp(age, 8, 18))} />
        <g transform={`rotate(${jump ? Math.sin(f * 0.2) * 6 : 0} ${lx} ${ly})`}>
          <Leo x={lx} y={ly} s={0.45} mode="holo" c={BP.accent} face={jump ? "grin" : "proud"} armL={jump ? 150 : 20} armR={jump ? 150 : 20} />
        </g>
        {jump ? (
          <g opacity={inOut(ramp(f, cFall + 6, cFall + 14))}>
            {[-40, 0, 40].map((dx) => <path key={dx} d={`M${lx + dx},${ly + 140} V${ly + 70}`} {...thin} strokeWidth={4} stroke={BP.accent} markerEnd="" />)}
            {[-40, 0, 40].map((dx) => <path key={"h" + dx} d={`M${lx + dx - 12},${ly + 84} L${lx + dx},${ly + 66} L${lx + dx + 12},${ly + 84}`} {...thin} strokeWidth={4} stroke={BP.accent} />)}
            <Label x={lx + 200} y={ly + 30} text="AIR RESISTANCE ↑" s={32} c={BP.accent} />
            <Label x={lx + 200} y={ly + 76} text="WEIGHT: TINY" s={28} />
          </g>
        ) : null}
        <g opacity={inOut(ramp(f, cDang, cDang + 10))}>
          <rect x={560} y={420} width={440} height={110} {...thin} strokeWidth={3} fill={BP.bg} />
          <Label x={780} y={470} text="LANDING: GENTLE" s={34} c={BP.accent} />
          <Label x={780} y={510} text="(MIGHT BE SAFER)" s={24} />
        </g>
      </BlueprintFrame>
    );
  } else if (shot.k === "D") {
    // heat loss
    const tk = ramp(f, cHeat - 4, cChal);
    const temp = lerp(37, 31, inOut(tk));
    scene = (
      <HudFrame f={f} zoom={lerp(1, 1.05, ramp(age, 0, 60))} red={inOut(ramp(f, cHeat, cHeat + 20)) * 0.6}>
        <HT x={540} y={240} s={52} a="middle" c={HC.white} ls={4}>THERMAL SCAN</HT>
        <circle cx={420} cy={860} r={250} fill="none" stroke={HC.dim} strokeWidth={3} strokeDasharray="8 10" />
        <Leo x={420} y={1060} s={1.1} mode="holo" c={HC.cy} face="scared" armL={30} armR={30} />
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2, r0 = 150 + ((f * 4 + i * 20) % 120);
          const x = 420 + Math.cos(a) * r0, y = 860 + Math.sin(a) * r0 * 1.1;
          const op = inOut(ramp(f, cBut + i * 2, cBut + 10 + i * 2));
          return (
            <g key={i} opacity={op}>
              <path d={`M${x},${y} L${x + Math.cos(a) * 60},${y + Math.sin(a) * 66}`} stroke={HC.red} strokeWidth={7} strokeLinecap="round" />
              <circle cx={x + Math.cos(a) * 60} cy={y + Math.sin(a) * 66} r={8} fill={HC.red} />
            </g>
          );
        })}
        {/* thermometer */}
        <g transform="translate(860 500)">
          <rect x={-34} y={0} width={68} height={500} rx={34} fill="none" stroke={HC.cy} strokeWidth={4} />
          <rect x={-18} y={480 - (temp - 25) * 30} width={36} height={(temp - 25) * 30} fill={temp > 34 ? HC.or : HC.red} />
          <circle cx={0} cy={520} r={52} fill={temp > 34 ? HC.or : HC.red} stroke={HC.cy} strokeWidth={4} />
          <HT x={0} y={640} s={48} a="middle" mono c={HC.white} ls={0}>{temp.toFixed(1)}°</HT>
        </g>
        <HudPanel x={110} y={1150} w={600} h={110} title="HEAT LOSS" c={HC.red}>
          <HT x={410} y={1230} s={56} a="middle" mono c={HC.red} ls={0}>×{Math.round(lerp(1, 110, inOut(tk)))} FASTER*</HT>
        </HudPanel>
        <HT x={110} y={1290} s={20} c={HC.dim}>*RELATIVE TO BODY MASS · ROUGH ESTIMATE</HT>
      </HudFrame>
    );
  } else {
    // environmental scale indicators
    const items = [
      { t: cChal - 2, x: 90, y: 360, w: 430, c: HC.cy, a: "RAINDROP", b: "1/4 YOUR HEIGHT" },
      { t: cChal + 18, x: 560, y: 520, w: 430, c: HC.or, a: "HOUSE CAT", b: "≈ 2000× TALLER" },
      { t: cChal + 38, x: 90, y: 700, w: 430, c: HC.green, a: "GRASS BLADE", b: "A 10-STOREY TREE" },
      { t: cChal + 58, x: 560, y: 880, w: 430, c: HC.red, a: "LIGHT BREEZE", b: "A STORM WIND" },
    ];
    scene = (
      <HudFrame f={f} zoom={lerp(1.08, 0.98, ramp(age, 0, dur - shot.a))}>
        {items.map((it, i) => {
          const k = pop(f, it.t);
          if (k <= 0) return null;
          return (
            <g key={i} transform={`translate(${it.x + it.w / 2} ${it.y + 70}) scale(${k}) translate(${-(it.x + it.w / 2)} ${-(it.y + 70)})`}>
              <HudPanel x={it.x} y={it.y} w={it.w} h={140} title={it.a} c={it.c}>
                <HT x={it.x + it.w / 2} y={it.y + 95} s={36} a="middle" c={HC.white} ls={1}>{it.b}</HT>
              </HudPanel>
            </g>
          );
        })}
        <circle cx={540} cy={1180} r={90 + Math.sin(f * 0.2) * 6} fill="none" stroke={HC.cy} strokeWidth={3} strokeDasharray="6 8" />
        <Leo x={540} y={1210} s={0.42} mode="holo" c={HC.cy} face="think" walk={f * 0.2} />
        <HT x={540} y={1110} s={28} a="middle" mono c={HC.cy}>YOU · 1.5 CM</HT>
        <HT x={540} y={250} s={46} a="middle" c={HC.white} ls={3}>A BODY NEVER DESIGNED</HT>
        <HT x={540} y={305} s={46} a="middle" c={HC.or} ls={3}>FOR THIS SCALE</HT>
      </HudFrame>
    );
  }
  return (
    <AbsoluteFill>
      {scene}
      <Glitch f={f} k={glitch} />
    </AbsoluteFill>
  );
};
