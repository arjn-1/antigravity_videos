// S3 — THE WILD HAS A LANGUAGE (lines 5–7). Tracking shot of an elephant herd on the golden savanna (mother
// touches her calf with her trunk; low-frequency rumble rings) · a wolf howls on a forest ridge at dusk and others
// answer from far away · macro honeycomb: a forager's waggle dance points the way to food. Decoded tags are the
// FICTIONAL translation; a small caption keeps the real science straight.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { AnimalDefs, Elephant, Decoded, SoundArcs, Rumble } from "../doc/animals";
import { X23Defs, Savanna, Ridge, Wolf, Bee, Comb } from "../doc/x_s23";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp } from "../kit/common";
import { wcue } from "../timing";

const Title: React.FC<{ k: number }> = ({ k }) => (k > 0 ? (
  <g opacity={k}>
    <text x={540} y={210} textAnchor="middle" fontFamily={SERIF} fontSize={84} fill="#fff" stroke="#1a120a" strokeOpacity={0.55} strokeWidth={9} paintOrder="stroke">THE WILD HAS</text>
    <text x={540} y={300} textAnchor="middle" fontFamily={SERIF} fontSize={84} fill="#ffe2a0" stroke="#1a120a" strokeOpacity={0.55} strokeWidth={9} paintOrder="stroke">A LANGUAGE</text>
  </g>
) : null);

export const S3Wild: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cW = wcue(6, 0, "S3") - 6;
  const cB = wcue(7, 0, "S3") - 6;
  const titleK = ease(ramp(f, 0, 10)) * (1 - ease(ramp(f, wcue(5, 2, "S3") - 14, wcue(5, 2, "S3") - 4)));

  let shot: React.ReactNode, tag: React.ReactNode = null;
  if (f < cW) {
    // elephant herd, side-tracking shot
    const touch = wcue(5, 3, "S3");
    const trunk = ease(ramp(f, touch - 8, touch + 12)) * (1 - ease(ramp(f, touch + 40, touch + 60)));
    const sc = 0.82;
    shot = (
      <g transform={cam(lerp(1.0, 1.06, ramp(f, 0, cW)), 540, 1420)}>
        <Savanna f={f} pan={f * 7} horizon={1060} />
        <Elephant x={180} y={1300} s={0.42} walk={f * 0.13 + 1} ear={f * 0.08} trunk={0.1} />
        <Elephant x={860} y={1270} s={0.38} walk={f * 0.13 + 2.5} ear={f * 0.07 + 1} />
        <Rumble x={520} y={1860} f={f} k={0.8} maxR={1100} flat={0.18} />
        <Rumble x={180} y={1300} f={f + 30} k={0.5} maxR={500} flat={0.2} />
        <Elephant x={420} y={1880} s={sc} walk={f * 0.13} ear={f * 0.1} trunk={0.15 + trunk * 0.75} />
        <Elephant x={790} y={1900} s={sc} calf walk={f * 0.2 + 1} ear={f * 0.15} trunk={0.1} />
      </g>
    );
    tag = <Decoded x={540} y={380} text="STAY CLOSE TO THE HERD." k={ramp(f, wcue(5, 2, "S3") - 4, wcue(5, 2, "S3") + 10)} ax={540 + (420 + 250 * sc - 540) * lerp(1.0, 1.06, ramp(f, 0, cW))} ay={960 + (1880 - 470 * sc - 1420) * lerp(1.0, 1.06, ramp(f, 0, cW))} c="#ffd98a" />;
  } else if (f < cB) {
    // wolves at dusk: one howls on the ridge, others answer from the far ridge
    const g = f - cW, L = cB - cW;
    const howl = ease(ramp(g, 4, 14)) * (1 - ease(ramp(g, L - 14, L - 4)));
    const answer = wcue(6, 4, "S3");
    const ans = ease(ramp(f, answer - 4, answer + 6));
    const s = 0.9, wx = 330 - g * 0.3, wy = 1080;
    const mx = wx + 213 * s, my = wy - 328 * s;
    shot = (
      <g transform={cam(lerp(1.08, 1.0, ramp(g, 0, L)), 540 + g * 0.3, 870)}>
        <Ridge f={f} ridgeY={1180} />
        <Wolf x={860} y={930} s={0.22} dark={1} howl={ans} flip />
        <Wolf x={960} y={945} s={0.18} dark={1} howl={ans * 0.8} flip />
        <SoundArcs x={845} y={862} f={f} dir={-110} k={ans * 0.8} spread={40} n={3} c="#ffe2c8" speed={0.8} />
        <Wolf x={wx} y={wy} s={s} dark={0} howl={howl} />
        <SoundArcs x={mx} y={my} f={f} dir={-60} k={howl} spread={45} c="#ffe2c8" />
        <Wolf x={wx - 170} y={wy + 130} s={0.8} dark={0} walk={g * 0.25} />
      </g>
    );
    tag = <Decoded x={540} y={380} text="DANGER NEAR OUR TERRITORY." k={ramp(f, wcue(6, 6, "S3") - 8, wcue(6, 6, "S3") + 8)} ax={540 + (mx - (540 + g * 0.3)) * lerp(1.08, 1.0, ramp(g, 0, L))} ay={960 + (my - 870) * lerp(1.08, 1.0, ramp(g, 0, L))} c="#ffb38a" />;
  } else {
    // macro honeycomb: waggle dance
    const g = f - cB, L = dur - cB;
    const cyc = 66, u = (g % cyc) / cyc, side = Math.floor(g / cyc) % 2 ? 1 : -1;
    const A = { x: 420, y: 1120 }, B = { x: 680, y: 900 };
    const ang = Math.atan2(B.y - A.y, B.x - A.x);
    let bx: number, by: number, rot: number, wag = 0;
    if (u < 0.55) {
      const t = u / 0.55; bx = lerp(A.x, B.x, t); by = lerp(A.y, B.y, t); rot = (ang * 180) / Math.PI; wag = g * 1.6;
      bx += Math.sin(g * 1.6) * 10 * Math.sin(ang); by -= Math.sin(g * 1.6) * 10 * Math.cos(ang);
    } else {
      const t = (u - 0.55) / 0.45;
      const cx = (A.x + B.x) / 2, cy = (A.y + B.y) / 2, R = Math.hypot(B.x - A.x, B.y - A.y) / 2 * 0.9;
      const th = ang + side * Math.PI * t;
      bx = cx + Math.cos(th) * R; by = cy + Math.sin(th) * R;
      rot = ((th + side * Math.PI / 2) * 180) / Math.PI;
    }
    const trailK = ease(ramp(f, wcue(7, 3, "S3") - 6, wcue(7, 3, "S3") + 10));
    const ex = B.x + (B.x - A.x) * 1.6, ey = B.y + (B.y - A.y) * 1.6;
    const watchers = [
      { x: 300, y: 980, r: -20 }, { x: 760, y: 1120, r: 200 }, { x: 560, y: 1230, r: -90 }, { x: 820, y: 820, r: 160 }, { x: 330, y: 1250, r: -40 },
    ];
    shot = (
      <g transform={cam(lerp(1.18, 1.0, eio(ramp(g, 0, L))), 560, 1000)}>
        <rect x={-400} y={-400} width={1900} height={2800} fill="#6a3a08" />
        <Comb r={60} ox={-((g * 0.4) % 104)} />
        <rect x={-400} y={-400} width={1900} height={2800} fill="#3a1e04" opacity={0.18} />
        {/* direction trail of the waggle run, extended toward the food */}
        <g opacity={trailK}>
          <line x1={A.x} y1={A.y} x2={ex} y2={ey} stroke="#fff4c8" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" />
          <path d={`M${ex},${ey} l${-34 * Math.cos(ang - 0.5)},${-34 * Math.sin(ang - 0.5)} M${ex},${ey} l${-34 * Math.cos(ang + 0.5)},${-34 * Math.sin(ang + 0.5)}`} stroke="#fff4c8" strokeWidth={6} strokeLinecap="round" />
          <g transform={`translate(${ex + 40} ${ey - 60})`}>
            <circle r={58} fill="rgba(20,30,10,0.6)" stroke="#fff4c8" strokeWidth={3} />
            {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={Math.cos(i * 1.256) * 18} cy={Math.sin(i * 1.256) * 18} rx={16} ry={9} transform={`rotate(${i * 72} ${Math.cos(i * 1.256) * 18} ${Math.sin(i * 1.256) * 18})`} fill="#ff8ab0" />)}
            <circle r={10} fill="#ffd23a" />
          </g>
          <text x={A.x - 60} y={A.y + 150} fontFamily={SANS} fontWeight={700} fontSize={24} letterSpacing={2} fill="#fff4c8">WAGGLE RUN = DIRECTION</text>
        </g>
        {watchers.map((w, i) => <Bee key={i} x={w.x + Math.sin(f * 0.05 + i) * 6} y={w.y} s={1.0} rot={w.r + Math.sin(f * 0.07 + i) * 8} buzz={f * 2 + i} />)}
        <Bee x={bx} y={by} s={1.15} rot={rot} wag={wag} buzz={f * 3} />
      </g>
    );
    tag = <Decoded x={540} y={380} text="FOOD THIS WAY." k={ramp(f, wcue(7, 6, "S3") - 6, wcue(7, 6, "S3") + 8)} ax={540 + (ex - 560) * lerp(1.18, 1.0, eio(ramp(g, 0, L)))} ay={960 + (ey - 1000) * lerp(1.18, 1.0, eio(ramp(g, 0, L)))} c="#ffe08a" />;
  }

  const capK = ease(ramp(f, 10, 24));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><AnimalDefs /><X23Defs /></defs>
        {shot}
        <Title k={titleK} />
        {tag}
        <g opacity={capK * 0.95}>
          <rect x={150} y={1740} width={780} height={48} rx={24} fill="rgba(8,10,14,0.62)" />
          <text x={540} y={1772} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={21} letterSpacing={1.5} fill="#e8eef4">REAL: elephants rumble · wolves howl · bees waggle-dance</text>
        </g>
        <FilmLook f={f} grain={0.05} warm={f < cW ? 0.3 : 0} />
        {[cW, cB].map((c, i) => (f >= c && f < c + 5 ? <rect key={i} width={1080} height={1920} fill="#fff6e0" opacity={0.4 * (1 - (f - c) / 5)} /> : null))}
      </svg>
    </AbsoluteFill>
  );
};
