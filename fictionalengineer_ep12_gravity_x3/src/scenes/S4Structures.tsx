// S4 — Can buildings survive? Blueprint → Hologram HUD.
// A skyscraper is drafted and its loads triple; a bridge deck sags; an engineer finds a crack; the
// blueprint lines lift off into a hologram stress simulation where one older tower bends and cracks while
// reinforced ones stand; then a scientist explains that everything now carries three times the weight.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { inOut, lerp, ramp, rnd, shotAt, springish } from "../film/common";
import { Arrow, BP, BlueprintFrame, Dim, Label, Trace } from "../film/blueprint";
import { HC, HT, HudFrame, HudPanel } from "../film/hud";
import { BPBridge, BPEngineer, BPTower, HoloScientist, HoloTower } from "../x_s45";
import { fr, sceneFrom, timing, wcue } from "../timing";

const down = (x: number, y0: number, y1: number, draw: number, w = 3.4) => (
  <Arrow d={`M${x},${y0} L${x},${y1}`} end={{ x, y: y1, a: Math.PI / 2 }} draw={draw} w={w} />
);

const Stamp: React.FC<{ f: number; t0: number }> = ({ f, t0 }) => {
  const k = springish(f - t0, 220, 14);
  if (f < t0) return null;
  return (
    <g transform={`translate(540 300) scale(${0.6 + 0.4 * Math.min(1.15, k)}) rotate(-3) translate(-540 -300)`} opacity={Math.min(1, (f - t0) / 4)}>
      <rect x={110} y={200} width={860} height={190} fill={BP.bg} stroke={BP.accent} strokeWidth={7} />
      <rect x={124} y={214} width={832} height={162} fill="none" stroke={BP.accent} strokeWidth={2.5} />
      <text x={540} y={282} textAnchor="middle" fontFamily="Archivo Black" fontSize={62} fill={BP.accent}>3X GRAVITY =</text>
      <text x={540} y={352} textAnchor="middle" fontFamily="Archivo Black" fontSize={46} fill={BP.line}>EXTREME STRUCTURAL STRESS</text>
    </g>
  );
};

export const S4Structures: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S4");
  const cStress = c(11, 7), cFail = c(12, 3), cDesign = c(12, 8), cForces = c(12, 11);
  const cThis = c(13, 0), cEvery = c(13, 6), cThree = c(13, 10);
  const SH = [{ a: 0 }, { a: 46 }, { a: 96 }, { a: 174 }, { a: cThis }, { a: cEvery - 4 }];
  const { i, age } = shotAt(f, SH);

  // ---------- A: skyscraper drafted, loads 1G → 3G ----------
  if (i === 0) {
    const k = inOut(ramp(age, 0, 26));
    const g3 = ramp(age, 26, 36);
    return (
      <BlueprintFrame f={f} zoom={lerp(1.0, 1.1, age / 46)} cx={540} cy={760} title="STRUCTURAL LOAD 3G" sheet="SHEET 01 · TOWER">
        <BPTower x={540} y={1240} k={k} />
        {k > 0.7 ? [400, 540, 680].map((x, j) => <g key={j}>{down(x, 230, 350, ramp(age, 18 + j * 2, 26 + j * 2), 4)}</g>) : null}
        {g3 > 0 ? [330, 440, 640, 750].map((x, j) => <g key={j}>{down(x, 240, 350, ramp(age, 28 + j, 34 + j), 7)}</g>) : null}
        {g3 > 0 ? [400, 540, 680].map((x, j) => <g key={"b" + j}>{down(x, 220, 360, 1, 9)}</g>) : null}
        <Label x={540} y={195} text={g3 > 0.5 ? "LOAD  ×3" : "LOAD  1G"} s={g3 > 0.5 ? 64 : 46} c={g3 > 0.5 ? BP.accent : BP.line} />
        {k > 0.9 ? <Dim a={{ x: 300, y: 1290 }} b={{ x: 780, y: 1290 }} label="W 300" o={1} /> : null}
        {k > 0.9 ? <Dim a={{ x: 840, y: 1240 }} b={{ x: 840, y: 380 }} label="H 860" o={1} /> : null}
      </BlueprintFrame>
    );
  }
  // ---------- B: bridge deck sags under 3× load ----------
  if (i === 1) {
    const k = inOut(ramp(age, 0, 18));
    const sag = lerp(6, 70, inOut(ramp(f, cStress - 20, cStress + 8)));
    return (
      <BlueprintFrame f={f} zoom={lerp(1.0, 1.08, age / 50)} cx={540} cy={860} title="BRIDGE DECK 3G" sheet="SHEET 02 · SPAN">
        <BPBridge y={720} sag={sag} k={k} />
        {k > 0.8 ? [220, 380, 540, 700, 860].map((x, j) => {
          const t = (x - 90) / 900, dy = 4 * t * (1 - t) * sag;
          return <g key={j}>{down(x, 470, 700 + dy, ramp(age, 14 + j * 2, 22 + j * 2), sag > 40 ? 8 : 4)}</g>;
        }) : null}
        {sag > 20 ? <Dim a={{ x: 540, y: 1100 }} b={{ x: 540, y: 1100 + sag * 1.4 }} label={`δ ×${(sag / 23).toFixed(1)}`} /> : null}
        <Label x={540} y={430} text="DECK LOAD ×3" s={52} c={sag > 40 ? BP.accent : BP.line} o={k} />
        {[{ x: 300, w: 110 }, { x: 600, w: 150 }].map((b, j) => {
          const t = (b.x - 90) / 900, dy = 4 * t * (1 - t) * sag;
          return <rect key={j} x={b.x - b.w / 2} y={650 + dy} width={b.w} height={64} fill="none" stroke={BP.line} strokeWidth={4} opacity={k > 0.9 ? 1 : 0} />;
        })}
      </BlueprintFrame>
    );
  }
  // ---------- C: engineer inspects a crack spreading in a column ----------
  if (i === 2) {
    const crack = inOut(ramp(f, cFail - 6, cFail + 24));
    const shake = crack > 0 && crack < 1 ? (rnd(f) - 0.5) * 6 : 0;
    return (
      <BlueprintFrame f={f} zoom={lerp(1.1, 1.25, age / 80)} cx={560} cy={880} title="SITE INSPECTION" sheet="SHEET 03 · COLUMN C4"
        clean={<Stamp f={f} t0={SH[2].a + 6} />}>
        <g transform={`translate(${shake} 0)`}>
          <Trace d="M560,1250 V560 M720,1250 V560 M520,560 H760 M520,520 H760 V560 M520,520 V560" k={ramp(age, 0, 16)} w={6} />
          <Trace d="M480,1250 H900" k={ramp(age, 0, 12)} w={5} />
          <Trace d="M640,600 l-20,90 l34,60 l-40,110 l30,80 l-26,120 l22,90" k={crack} w={6} c={BP.accent} />
          <Trace d="M624,690 l-50,30 M654,750 l46,24 M614,860 l-48,10 M644,940 l40,40" k={crack * 1.2 - 0.3} w={4} c={BP.accent} />
        </g>
        <BPEngineer x={330} y={1250} s={1.05} k={ramp(age, 4, 24)} point={inOut(ramp(f, cFail - 10, cFail + 6))} />
        {crack > 0.2 ? <path d={`M420,${980} L${560},${700 + crack * 200}`} stroke={BP.accent} strokeWidth={2} strokeDasharray="10 10" opacity={0.8} /> : null}
        {crack > 0.5 ? <Label x={790} y={760} text="CRACK" s={40} c={BP.accent} /> : null}
        {crack > 0.5 ? <Label x={790} y={805} text="STRESS > LIMIT" s={26} c={BP.accent} /> : null}
      </BlueprintFrame>
    );
  }
  // ---------- D: blueprint lifts off into a hologram stress simulation ----------
  if (i === 3) {
    const lift = inOut(ramp(age, 0, 18));
    const stress = inOut(ramp(f, cDesign - 30, cForces));
    const bend = inOut(ramp(f, cDesign - 4, cForces + 14));
    const towers = (bp: boolean) => (
      <g>
        {bp ? (
          [{ x: 230, h: 620 }, { x: 540, h: 820 }, { x: 850, h: 680 }].map((t, j) => <BPTower key={j} x={t.x} y={1220} w={200} h={t.h} k={1} floors={10} />)
        ) : (
          <>
            <HoloTower x={230} y={1220} w={200} h={620} stress={stress * 0.45} ok label="REINFORCED ✓" />
            <HoloTower x={540} y={1220} w={200} h={820} stress={stress} bend={bend} label={bend > 0.3 ? "OLD DESIGN ✕" : "STRESS ▲"} />
            <HoloTower x={850} y={1220} w={200} h={680} stress={stress * 0.55} ok label="REINFORCED ✓" />
          </>
        )}
      </g>
    );
    return (
      <AbsoluteFill>
        {lift < 1 ? (
          <AbsoluteFill style={{ opacity: 1 - lift }}>
            <BlueprintFrame f={f} title="STRESS MODEL" sheet="SHEET 04 · SIM">
              <g transform={`translate(0 ${-lift * 40})`}>{towers(true)}</g>
            </BlueprintFrame>
          </AbsoluteFill>
        ) : null}
        <AbsoluteFill style={{ opacity: lift }}>
          <HudFrame f={f} zoom={lerp(1.0, 1.06, age / 60)} cx={540} cy={900}>
            <g transform={`translate(0 ${(1 - lift) * -40})`}>{towers(false)}</g>
            <path d="M60,1222 H1020" stroke={HC.cy} strokeWidth={3} />
            {Array.from({ length: 12 }, (_, j) => <path key={j} d={`M${80 + j * 80},1222 l-30,36`} stroke={HC.dim} strokeWidth={2} />)}
            <HudPanel x={90} y={150} w={900} h={150} title="SIM · LOAD ×3">
              <HT x={130} y={240} s={40} c={HC.white}>MAX STRESS</HT>
              <HT x={950} y={240} s={56} a="end" mono c={stress > 0.7 ? HC.red : stress > 0.35 ? HC.or : HC.cy}>{Math.round(100 + stress * 200)}%</HT>
              <rect x={130} y={262} width={820 * stress} height={14} fill={stress > 0.7 ? HC.red : HC.or} />
            </HudPanel>
            {[0, 1, 2, 3, 4].map((j) => <g key={j}>{(() => { const x = 300 + j * 120; const y0 = 340 + ((f * 6 + j * 40) % 90); return <path d={`M${x},${y0} v60 l-14,-16 M${x},${y0 + 60} l14,-16`} stroke={HC.or} strokeWidth={5} fill="none" opacity={0.7} />; })()}</g>)}
          </HudFrame>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  // ---------- E1/E2: the scientist explains ----------
  const ws = timing.lines[13].words.map((w) => ({ s: fr(w.s) - sceneFrom("S4"), e: fr(w.e) - sceneFrom("S4") }));
  const speaking = ws.some((w) => f >= w.s && f <= w.e);
  const talk = speaking ? 0.3 + 0.7 * Math.abs(Math.sin(f * 0.85)) : 0;
  const blink = f % 70 > 66;
  if (i === 4) {
    const k = springish(age, 160, 15);
    return (
      <HudFrame f={f} zoom={lerp(1.0, 1.08, age / 80)} cx={540} cy={760}>
        <HudPanel x={110} y={220} w={860} h={980} title="LIVE · GRAVITY LAB">
          <g transform={`translate(540 640) scale(${0.85 + 0.15 * Math.min(1, k)}) translate(-540 -640)`}>
            <HoloScientist x={540} y={600} s={1.5} talk={talk} blink={blink} />
          </g>
          <HT x={150} y={1170} s={30} c={HC.or}>● REC</HT>
          <HT x={930} y={1170} s={30} a="end" c={HC.dim} mono>CH-03 · 3.00 G</HT>
        </HudPanel>
        <HT x={540} y={150} s={44} a="middle" c={HC.white}>NOT JUST A HUMAN PROBLEM</HT>
      </HudFrame>
    );
  }
  // E2: everything ×3
  const items = [
    { t: "PERSON", a: "70 KG", b: "210 KG" },
    { t: "CAR", a: "1.5 T", b: "4.5 T" },
    { t: "WATER TANK", a: "10 T", b: "30 T" },
    { t: "BRIDGE DECK", a: "LOAD 1×", b: "LOAD 3×" },
  ];
  const big = springish(f - cThree, 200, 12);
  return (
    <HudFrame f={f} zoom={lerp(1.0, 1.05, age / 100)} cx={540} cy={760} red={f > cThree ? 0.4 : 0}>
      <HudPanel x={90} y={170} w={330} h={380} title="LIVE">
        <HoloScientist x={255} y={340} s={0.75} talk={talk} blink={blink} />
      </HudPanel>
      <HT x={720} y={300} s={40} a="middle" c={HC.white}>EVERYTHING</HT>
      <HT x={720} y={360} s={40} a="middle" c={HC.white}>WEIGHS</HT>
      <HT x={720} y={470} s={110} a="middle" c={HC.or} mono>×3</HT>
      {items.map((it, j) => {
        const k = springish(f - (cEvery + j * 6), 180, 14);
        if (k <= 0) return null;
        const y = 620 + j * 150;
        const done = f > cEvery + j * 6 + 18;
        return (
          <g key={j} transform={`translate(${(1 - Math.min(1, k)) * 300} 0)`} opacity={Math.min(1, k)}>
            <HudPanel x={90} y={y} w={900} h={120} c={done ? HC.or : HC.cy}>
              <HT x={130} y={y + 75} s={36} c={HC.white}>{it.t}</HT>
              <HT x={600} y={y + 75} s={38} a="end" mono c={HC.cy}>{it.a}</HT>
              <HT x={650} y={y + 75} s={38} a="middle" c={HC.dim}>→</HT>
              <HT x={950} y={y + 75} s={42} a="end" mono c={done ? HC.or : HC.cy}>{done ? it.b : it.a}</HT>
            </HudPanel>
          </g>
        );
      })}
      {f > cThree ? (
        <g transform={`translate(540 760) scale(${0.4 + 0.6 * Math.min(1.1, big)}) translate(-540 -760)`} opacity={Math.max(0, 1 - ramp(f, cThree + 24, cThree + 34))}>
          <HT x={540} y={830} s={260} a="middle" c={HC.red} mono>×3</HT>
        </g>
      ) : null}
    </HudFrame>
  );
};
