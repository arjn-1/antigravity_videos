// S4 — FORCE. MASS. MOMENTUM. (0:35–0:50). Style 52 Math Diagram, extended from the repo's MathDiagram:
// chalk on navy with the 54-px grid, dashed construction lines, draw-on strokes, the yellow hatch for mass,
// equal-time position markers (like the repo's pour markers) and a plotted v(t) with a tracking dot (like h(t)).
// A: he focuses on a box, F appears, the box accelerates, m and p = m·v are labelled.
// B: "the heavier…": the same F on a small box and on a car — big a vs small a (a = F/m), two v(t) lines.
// C: "Of course, that's pure fiction": cross-fade to Style 80, the car levitating in a lidar scan, tagged fictional.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Arrow, M_BG, M_P, M_T, M_W, M_Y, MathDefs, drawOn, label, solid, thin } from "../styles/math-diagram/math";
import { LidarCanvas } from "../styles/lidar-survey/LidarCanvas";
import { Shot, drawLidar } from "../styles/lidar-survey/lidar";
import { RY, T } from "../styles/lidar-survey/mesh";
import { RX, chain } from "../styles/lidar-survey/models";
import { carObjs } from "../styles/lidar-survey/x_s45";
import { flowField } from "../styles/generative-abstract/field";
import { Hud, Title, clamp, lerp, personObjs, ramp, sm } from "../components/tk";
import { wcue } from "../timing";

const ID = "m4";
const GA = 1250; // part A ground
const dash = (k: number) => ({ pathLength: 1, strokeDasharray: `${k} 1.1` });

// Side-view construction figure of the protagonist (facing right): quiff, stand collar, raised right arm.
const Figure: React.FC<{ x: number; g: number; k: number; arm: number }> = ({ x, g, k, arm }) => {
  const hy = g - 430;
  const sx = x + 6, sy = g - 330;
  const a = (-90 + 75 * arm) * (Math.PI / 180) + Math.PI / 2 - Math.PI / 2;
  const ang = lerp(80, 5, arm) * (Math.PI / 180); // arm angle below horizontal
  const ex = sx + Math.cos(ang) * 120, ey = sy + Math.sin(ang) * 120;
  const hx = ex + Math.cos(ang * 0.8) * 110, hyy = ey + Math.sin(ang * 0.8) * 110;
  void a;
  return (
    <g>
      <circle cx={x} cy={hy} r={44} {...solid} {...dash(k)} />
      <path d={`M${x - 40},${hy - 18} Q${x - 10},${hy - 70} ${x + 46},${hy - 46} Q${x + 30},${hy - 34} ${x + 38},${hy - 22}`} {...solid} {...dash(k)} />
      <circle cx={x + 22} cy={hy - 4} r={4} fill={M_W} opacity={k} />
      <path d={`M${x - 14},${hy + 42} L${x - 18},${hy + 74} M${x + 20},${hy + 40} L${x + 22},${hy + 74}`} {...solid} {...dash(k)} />
      <path d={`M${x - 34},${hy + 76} L${x + 34},${hy + 76} L${x + 40},${g - 190} L${x - 40},${g - 190} Z`} {...solid} {...dash(k)} />
      <path d={`M${x - 20},${hy + 76} L${x - 26},${hy + 60} M${x + 22},${hy + 76} L${x + 28},${hy + 60}`} {...solid} strokeWidth={3} opacity={k} />
      <path d={`M${x - 20},${g - 190} L${x - 26},${g} M${x + 20},${g - 190} L${x + 30},${g} M${x - 46},${g} L${x - 2},${g} M${x + 10},${g} L${x + 60},${g}`} {...solid} {...dash(k)} />
      <path d={`M${sx},${sy} L${ex},${ey} L${hx},${hyy}`} {...solid} {...dash(k)} />
      <circle cx={x} cy={g - 260} r={5} fill={M_W} opacity={k} />
    </g>
  );
};

// A car in side elevation (construction outline).
const CarSide: React.FC<{ x: number; g: number; k: number }> = ({ x, g, k }) => (
  <g>
    <path d={`M${x},${g - 40} L${x},${g - 120} L${x + 60},${g - 130} L${x + 120},${g - 200} L${x + 270},${g - 200} L${x + 330},${g - 130} L${x + 400},${g - 120} L${x + 400},${g - 40} Z`} fill={`url(#${ID}-hatchT)`} fillOpacity={0.35} {...solid} {...dash(k)} />
    <circle cx={x + 90} cy={g - 40} r={40} {...solid} {...dash(k)} fill={M_BG} />
    <circle cx={x + 310} cy={g - 40} r={40} {...solid} {...dash(k)} fill={M_BG} />
    <line x1={x + 190} y1={g - 200} x2={x + 190} y2={g - 130} {...solid} strokeWidth={3} opacity={k} />
  </g>
);

// Position of an accelerating body: x0 + ½·a·t², t in frames.
const pos = (x0: number, a: number, t: number) => x0 + 0.5 * a * Math.max(0, t) ** 2;

export const S4Science: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cBrain = wcue(8, 1, "S4");
  const cForce = wcue(8, 7, "S4");
  const cMoves = wcue(8, 9, "S4");
  const cObj = wcue(8, 10, "S4");
  const cHeavy = wcue(9, 2, "S4");
  const cMore = wcue(9, 6, "S4");
  const cFic = wcue(10, 0, "S4") - 6;
  const cReal = wcue(10, 5, "S4");
  const xf = sm(ramp(f, cFic, cFic + 22)); // to lidar
  const A = 1 - sm(ramp(f, cHeavy - 26, cHeavy - 8)); // part A visible
  const B = sm(ramp(f, cHeavy - 10, cHeavy + 8));
  const grid = drawOn(f, -10, 25);
  const fig = drawOn(f, 0, 30);
  // part A: box accelerates from t = cMoves
  const aA = 2 * 330 / (84 * 84);
  const tA = Math.min(f, cHeavy) - cMoves;
  const bx = pos(470, aA, Math.min(tA, 84));
  const vA = aA * clamp(tA, 0, 84);
  const focus = drawOn(f, cBrain, cBrain + 20);
  const Fk = drawOn(f, cForce - 4, cForce + 10);
  const mk = drawOn(f, cMoves - 20, cMoves - 6);
  const pk = drawOn(f, cObj, cObj + 14);
  // plot (top-right): v(t)
  const PX = 610, PY = 860, PW = 360, PH = 230;
  const plotK = drawOn(f, cForce, cForce + 20);
  const tB = f - (cHeavy + 4);
  const aS = 2 * 460 / (70 * 70), aC = aS / 6;
  const vmax = Math.max(aA * 84, aS * 70);
  const vTo = (v: number) => PY - (v / vmax) * PH;
  const tTo = (t: number) => PX + (t / 90) * PW;
  let curveA = "";
  for (let t = 0; t <= clamp(tA, 0, 84); t += 3) curveA += `${t ? "L" : "M"}${tTo(t).toFixed(1)},${vTo(aA * t).toFixed(1)} `;
  const tBc = clamp(tB, 0, 70);
  let curveS = "", curveC = "";
  for (let t = 0; t <= tBc; t += 3) {
    curveS += `${t ? "L" : "M"}${tTo(t).toFixed(1)},${vTo(aS * t).toFixed(1)} `;
    curveC += `${t ? "L" : "M"}${tTo(t).toFixed(1)},${vTo(aC * t).toFixed(1)} `;
  }
  const eqK = sm(ramp(f, cForce + 20, cForce + 36));
  const titleK = ramp(f, 8, 20) * (1 - ramp(f, cReal - 6, cReal + 6));
  // part B rows
  const G1 = 980, G2 = 1235;
  const sbx = pos(170, aS, Math.min(tBc, 70));
  const cbx = pos(150, aC, Math.min(tBc, 70));
  const Bk = drawOn(f, cHeavy - 6, cHeavy + 16);

  // lidar car (part C)
  const bob = Math.sin(f * 0.06) * 60;
  const carY = 1100 + 900 * sm(ramp(f, cFic - 10, cFic + 60)) + bob;
  const base = chain(T(0, carY, 0), RY(-20 + 0.25 * (f - cFic)), RX(Math.sin(f * 0.05) * 2));
  const shot: Shot = {
    key: "s4c",
    cam: { target: [-600, 1500, 0], elev: 4 + 6 * sm(ramp(f, cFic, dur)), yaw: 18 + 0.12 * (f - cFic), dist: 12000, scale: 0.16, shiftY: 90 },
    sensor: [-3000, 4200, 7000],
    sweep: -Math.PI / 2 - 0.1 + Math.sin(f * 0.09) * 0.92,
    occl: { target: [0, 1200, 0], half: 7000 },
    ground: { reach: 9000, vis: sm(ramp(f, cFic - 5, cFic + 25)) },
    beam: 1,
    objs: [
      ...carObjs(base, f * 1.4, { reveal: sm(ramp(f, cFic - 5, cFic + 20)) }),
      ...personObjs({ x: -4200, z: 1200, yaw: 100, lUp: 20, lOut: 14, rUp: 78, rOut: 8 }, { reveal: sm(ramp(f, cFic, cFic + 25)) }),
    ],
  };

  return (
    <AbsoluteFill style={{ background: M_BG }}>
      {xf < 1 ? (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: 1 - xf }}>
          <MathDefs id={ID} />
          <rect width={1080} height={1920} fill={`url(#${ID}-grid)`} opacity={grid} />
          {/* equation */}
          <g opacity={eqK}>
            <text {...label} x={540} y={470} textAnchor="middle" fontSize={104} fill={M_Y}>F = m × a</text>
            <text {...label} x={540} y={540} textAnchor="middle" fontSize={40} fill={M_T} opacity={B}>a = F / m</text>
          </g>
          {/* v(t) plot */}
          <g opacity={plotK}>
            <line x1={PX} y1={PY + 12} x2={PX} y2={PY - PH - 30} stroke={M_W} strokeWidth={3} markerEnd={`url(#${ID}-arr)`} />
            <line x1={PX - 12} y1={PY} x2={PX + PW + 24} y2={PY} stroke={M_W} strokeWidth={3} markerEnd={`url(#${ID}-arr)`} />
            <text {...label} x={PX + 14} y={PY - PH - 20} fontSize={36}>v(t)</text>
            <text {...label} x={PX + PW + 6} y={PY + 42} fontSize={36}>t</text>
          </g>
          <g opacity={A}>
            {curveA ? <path d={curveA} fill="none" stroke={M_Y} strokeWidth={5.5} strokeLinecap="round" /> : null}
            {tA > 0 ? <circle cx={tTo(clamp(tA, 0, 84))} cy={vTo(vA)} r={9} fill={M_BG} stroke={M_Y} strokeWidth={4.5} /> : null}
          </g>
          <g opacity={B}>
            {curveS ? <path d={curveS} fill="none" stroke={M_Y} strokeWidth={5.5} strokeLinecap="round" /> : null}
            {curveC ? <path d={curveC} fill="none" stroke={M_T} strokeWidth={5.5} strokeLinecap="round" /> : null}
            {tB > 0 ? <circle cx={tTo(tBc)} cy={vTo(aS * tBc)} r={9} fill={M_BG} stroke={M_Y} strokeWidth={4.5} /> : null}
            {tB > 0 ? <circle cx={tTo(tBc)} cy={vTo(aC * tBc)} r={9} fill={M_BG} stroke={M_T} strokeWidth={4.5} /> : null}
            {tB > 40 ? <text {...label} x={PX + PW - 60} y={vTo(aS * tBc) + 40} fontSize={30} fill={M_Y}>small m</text> : null}
            {tB > 40 ? <text {...label} x={PX + PW - 60} y={vTo(aC * tBc) - 16} fontSize={30} fill={M_T}>car</text> : null}
          </g>

          {/* PART A */}
          <g opacity={A}>
            <line x1={40} y1={GA} x2={1040} y2={GA} {...thin} />
            <Figure x={210} g={GA} k={fig} arm={sm(ramp(f, cBrain - 6, cBrain + 14))} />
            {/* the brain, and the fictional focus line */}
            <circle cx={210} cy={GA - 440} r={20} fill="none" stroke={M_T} strokeWidth={3.5} opacity={focus} />
            <path d={`M232,${GA - 440} Q${(232 + bx + 60) / 2},${GA - 520} ${bx + 60},${GA - 130}`} fill="none" stroke={M_T} strokeWidth={3} strokeDasharray="10 9" opacity={focus} />
            <text {...label} x={120} y={GA - 500} fontSize={30} fill={M_T} opacity={focus}>fictional force</text>
            {/* equal-time position markers (every 12 frames) */}
            {Array.from({ length: 8 }, (_, i) => i * 12).filter((t) => t <= tA && t <= 84).map((t, i) => (
              <g key={i}>
                <circle cx={pos(470, aA, t) + 60} cy={GA + 34} r={i === 0 ? 9 : 6} fill={i === 0 ? M_BG : M_P} stroke={M_P} strokeWidth={3.5} />
              </g>
            ))}
            {tA > 30 ? <text {...label} x={560} y={GA + 90} fontSize={30} fill={M_P}>equal time steps</text> : null}
            {/* the box: mass m, hatched */}
            <rect x={bx} y={GA - 120} width={120} height={120} fill={`url(#${ID}-hatch)`} fillOpacity={0.7 * mk} {...solid} {...dash(Math.max(mk, fig))} />
            <text {...label} x={bx + 60} y={GA - 46} textAnchor="middle" fontSize={50} fill={M_W} stroke={M_BG} strokeWidth={8} paintOrder="stroke" opacity={mk}>m</text>
            <Arrow id={ID} x1={bx + 128} y1={GA - 60} x2={bx + 270} y2={GA - 60} k={Fk} />
            <text {...label} x={bx + 200} y={GA - 80} fontSize={46} fill={M_Y} opacity={Fk}>F</text>
            {/* momentum p = m·v (pink, length grows with v) */}
            <Arrow id={ID} x1={bx + 60} y1={GA - 160} x2={bx + 60 + 40 + (vA / (aA * 84)) * 180} y2={GA - 160} k={pk} c={M_P} mk="arrP" w={5} />
            <text {...label} x={bx + 40} y={GA - 185} fontSize={38} fill={M_P} opacity={pk}>p = m·v</text>
          </g>

          {/* PART B */}
          <g opacity={B}>
            <line x1={40} y1={G1} x2={1040} y2={G1} {...thin} />
            <line x1={40} y1={G2} x2={1040} y2={G2} {...thin} />
            {Array.from({ length: 6 }, (_, i) => i * 14).filter((t) => t <= tBc).map((t, i) => (
              <circle key={`s${i}`} cx={pos(170, aS, t) + 40} cy={G1 + 30} r={6} fill={M_Y} />
            ))}
            {Array.from({ length: 6 }, (_, i) => i * 14).filter((t) => t <= tBc).map((t, i) => (
              <circle key={`c${i}`} cx={pos(150, aC, t) + 200} cy={G2 + 30} r={6} fill={M_T} />
            ))}
            <rect x={sbx} y={G1 - 80} width={80} height={80} fill={`url(#${ID}-hatch)`} fillOpacity={0.7} {...solid} {...dash(Bk)} />
            <text {...label} x={sbx + 40} y={G1 - 28} textAnchor="middle" fontSize={40} stroke={M_BG} strokeWidth={7} paintOrder="stroke">m</text>
            <Arrow id={ID} x1={sbx + 88} y1={G1 - 40} x2={sbx + 228} y2={G1 - 40} k={Bk} />
            <text {...label} x={sbx + 150} y={G1 - 58} fontSize={40} fill={M_Y} opacity={Bk}>F</text>
            <text {...label} x={60} y={G1 - 110} fontSize={38} fill={M_Y} opacity={Bk}>light: large a</text>
            <CarSide x={cbx} g={G2} k={Bk} />
            <text {...label} x={cbx + 190} y={G2 - 80} textAnchor="middle" fontSize={44} stroke={M_BG} strokeWidth={7} paintOrder="stroke">M</text>
            <Arrow id={ID} x1={cbx + 408} y1={G2 - 90} x2={cbx + 548} y2={G2 - 90} k={Bk} />
            <text {...label} x={cbx + 470} y={G2 - 108} fontSize={40} fill={M_Y} opacity={Bk}>F</text>
            <text {...label} x={60} y={G2 + 75} fontSize={38} fill={M_T} opacity={Bk}>heavy: small a</text>
            <g opacity={drawOn(f, cMore, cMore + 14)}>
              <text {...label} x={540} y={1620} textAnchor="middle" fontSize={40} fill={M_W}>same a for the car needs F × 6</text>
            </g>
          </g>
        </svg>
      ) : null}
      {xf > 0 ? (
        <div style={{ position: "absolute", inset: 0, opacity: xf }}>
          <LidarCanvas f={f} paint={(ctx, t) => {
            const fr = drawLidar(f, t, ctx, shot);
            const c = fr.proj(0, carY + 700, 0);
            flowField(ctx, f, [{ x: c.x, y: c.y, w: 2.8, r: 220, swirl: 1, heat: 0.7 }, { x: c.x, y: c.y + 260, w: 2, r: 260, dy: -1.6, heat: 0.4 }],
              { alpha: 0.5, base: 0.5, mask: (x, y) => Math.max(0, 1 - Math.hypot(x - c.x, y - c.y) / 480) });
          }} />
          <Hud text="FICTIONAL FORCE · NOT REAL PHYSICS" k={ramp(f, cFic + 10, cFic + 24)} x={60} y={120} c="#ff7ba6" />
          <Hud text="VEHICLE · ~1,500 kg · F = m × a STILL APPLIES" k={ramp(f, cFic + 30, cFic + 44)} x={60} y={160} c="#ffd166" />
        </div>
      ) : null}
      <Title lines={[["FORCE. MASS. MOMENTUM.", "#ffd23f"]]} k={titleK} y={250} size={62} />
    </AbsoluteFill>
  );
};
