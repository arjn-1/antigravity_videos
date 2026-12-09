// S4 — MATTER. REARRANGED. (0:35–0:52). Push into one glowing particle in his palm → microscopic world.
// "Matter doesn't come from nothing" (∅ → ? crossed out, real conservation of matter). Atoms are pulled in from
// labelled sources (air, water, soil/dust, recycled), sorted by element, and a FICTIONAL field rearranges the metal
// atoms into a crystal lattice while the unused ones drift back out; the lattice becomes a wrench, and the camera
// pulls back out as the wrench materialises in his hand. Closing statement: not creating — rearranging.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { MatterDefs, Materialise, Swirl, Lab27 } from "../doc/matter";
import { BigHand } from "../doc/electric";
import { X45Defs, Atom, MicroBG, Wrench, WRENCH_SHAPES, Pill, ELEM } from "../doc/x_s45";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF, SANS } from "../doc/palette";
import { ease, eio, lerp, pop, rng, clamp } from "../kit/common";
import { wcue } from "../timing";

const SKIN = "#9a6a46", SLEEVE = "#e8e6e0";

// Sources (corners of the micro frame) and their elements
const SOURCES = [
  { name: "AIR", sub: "N · O · C", x: 220, y: 560, els: ["N", "N", "O", "C", "N", "O"] },
  { name: "WATER", sub: "H · O", x: 860, y: 560, els: ["H", "H", "O", "H", "O", "H"] },
  { name: "SOIL · DUST", sub: "Si · Fe · Al", x: 220, y: 1230, els: ["Si", "Fe", "Al", "Fe", "Si", "Fe"] },
  { name: "RECYCLED", sub: "metals · plastics", x: 860, y: 1230, els: ["Fe", "Cu", "Al", "Fe", "C", "Fe"] },
];
type A = { el: string; sx: number; sy: number; gx: number; gy: number; lx: number; ly: number; metal: boolean; ox: number; oy: number };
const ATOMS: A[] = (() => {
  const r = rng(271);
  const list: A[] = [];
  SOURCES.forEach((s) => { for (let k = 0; k < 6; k++) s.els.forEach((el) => list.push({ el, sx: s.x + (r() - 0.5) * 260, sy: s.y + (r() - 0.5) * 200, gx: 0, gy: 0, lx: 0, ly: 0, metal: ["Fe", "Al", "Cu"].includes(el), ox: 0, oy: 0 })); });
  // sorted groups (by element) around the centre
  const groups = ["N", "O", "C", "H", "Si", "Fe", "Al", "Cu"];
  const gpos: Record<string, [number, number]> = {};
  groups.forEach((g, i) => { const a = (i / groups.length) * Math.PI * 2 - Math.PI / 2; gpos[g] = [540 + Math.cos(a) * 290, 900 + Math.sin(a) * 290]; });
  const cnt: Record<string, number> = {};
  // lattice slots (a body-centred-ish grid) for metals
  const slots: [number, number][] = [];
  for (let row = 0; row < 8; row++) for (let col = 0; col < 7; col++) slots.push([540 + (col - 3) * 62 + (row % 2) * 31, 900 + (row - 3.5) * 54]);
  let si = 0;
  list.forEach((a) => {
    const n = (cnt[a.el] = (cnt[a.el] || 0) + 1);
    const ring = Math.floor((n - 1) / 6), ang = ((n - 1) % 6) * 1.047 + ring * 0.5;
    a.gx = gpos[a.el][0] + Math.cos(ang) * (26 + ring * 30); a.gy = gpos[a.el][1] + Math.sin(ang) * (26 + ring * 30);
    if (a.metal && si < slots.length) { a.lx = slots[si][0]; a.ly = slots[si][1]; si++; }
    else { const b = r() * Math.PI * 2; a.lx = 540 + Math.cos(b) * 900; a.ly = 900 + Math.sin(b) * 1100; a.metal = false; }
    a.ox = r() * 6.28; a.oy = r() * 6.28;
  });
  return list;
})();

export const S4Secret: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cIn = 40;                                    // inside the particle
  const cNothing = wcue(7, 8, "S4");                 // "nothing"
  const cAtoms = wcue(8, 4, "S4");                   // "atoms" → collect
  const cSort = wcue(8, 6, "S4");                    // "nearby materials" → sorted
  const cRe = wcue(8, 9, "S4");                      // "rearrange"
  const cNew = wcue(8, 14, "S4");                    // "new" → wrench outline
  const cOut = cNew + 6;                             // pull back out
  const cStmt = wcue(9, 0, "S4") - 6;                // statement graphic
  const titleK = pop(f - (cIn + 4), 10);

  let shot: React.ReactNode;
  if (f < cIn) {
    const u = eio(ramp(f, 0, cIn));
    const z = Math.exp(Math.log(1) + Math.log(14) * u);
    const px = 540, py = 1180;
    shot = (
      <g transform={cam(z, px, lerp(1050, py, u))}>
        <Lab27 f={f} glow={0.4} />
        <rect x={-500} y={-500} width={2100} height={2900} fill="#000" opacity={0.3} />
        <BigHand x={540} y={1560} s={1.5} rot={0} skin={SKIN} sleeve={SLEEVE} curl={0.2} spread={0.08} />
        <Swirl x={px} y={py} f={f} k={1 - u} R={70} n={24} />
        <circle cx={px} cy={py} r={26} fill="url(#m-core)" />
        <circle cx={px} cy={py} r={8} fill="#fff6d8" />
      </g>
    );
  } else if (f < cOut) {
    const z = lerp(1.15, 1.0, ramp(f, cIn, cIn + 30));
    const col = ease(ramp(f, cAtoms - 6, cSort + 6));          // source → group
    const lat = ease(ramp(f, cRe, cRe + 50));                   // group → lattice
    const toWrench = ease(ramp(f, cNew - 10, cOut));            // lattice glows as a wrench outline
    const nothingK = ramp(f, cIn + 6, cIn + 18) * (1 - ramp(f, cAtoms - 20, cAtoms - 8));
    const crossK = ramp(f, cNothing - 4, cNothing + 6);
    const srcK = ramp(f, cAtoms - 30, cAtoms - 14) * (1 - ramp(f, cRe, cRe + 14));
    const fieldK = ramp(f, cRe - 4, cRe + 8);
    shot = (
      <g transform={cam(z, 540, 960)}>
        <MicroBG f={f} />
        {/* ∅ → ? crossed out */}
        {nothingK > 0 ? (
          <g opacity={nothingK}>
            <text x={540} y={960} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={170} fill="#dfe8f4">∅ → ?</text>
            <line x1={300} y1={1000} x2={300 + 480 * crossK} y2={830} stroke="#ff4a3a" strokeWidth={18} strokeLinecap="round" />
            <Pill x={540} y={1150} text="CONSERVATION OF MATTER — REAL" k={crossK} c="#7fe8ff" fs={26} />
            <text x={540} y={1240} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#aeb8c8" opacity={crossK}>atoms aren't made from nothing</text>
          </g>
        ) : null}
        {/* source labels */}
        {SOURCES.map((s, i) => <Pill key={i} x={s.x < 540 ? 290 : 790} y={s.y < 900 ? s.y - 150 : s.y + 140} text={`${s.name}: ${s.sub}`} k={srcK} c="#ffcf5a" fs={20} />)}
        {/* fictional field ring */}
        {fieldK > 0 ? (
          <g opacity={fieldK * (1 - toWrench * 0.5)}>
            <circle cx={540} cy={900} r={360 + 10 * Math.sin(f * 0.2)} fill="url(#x45-field)" />
            <circle cx={540} cy={900} r={360} fill="none" stroke="#ffcf5a" strokeWidth={3} strokeDasharray="14 12" strokeDashoffset={-f * 2} opacity={0.7} />
            <Pill x={540} y={480} text="FICTIONAL MATTER FIELD" k={1} c="#ffcf5a" fs={22} />
          </g>
        ) : null}
        {/* bonds in the lattice */}
        {lat > 0.6 ? (
          <g opacity={(lat - 0.6) / 0.4}>
            {ATOMS.filter((a) => a.metal).map((a, i, arr) => arr.slice(i + 1).filter((b) => Math.hypot(a.lx - b.lx, a.ly - b.ly) < 72).map((b, j) => <line key={`${i}-${j}`} x1={a.lx} y1={a.ly} x2={b.lx} y2={b.ly} stroke="#ffd9a0" strokeWidth={4} opacity={0.7} />))}
          </g>
        ) : null}
        {/* atoms */}
        {f >= cAtoms - 30 ? ATOMS.map((a, i) => {
          const jx = Math.sin(f * 0.08 + a.ox) * 10 * (1 - lat), jy = Math.cos(f * 0.07 + a.oy) * 10 * (1 - lat);
          let x = lerp(a.sx, a.gx, col), y = lerp(a.sy, a.gy, col);
          x = lerp(x, a.lx, lat); y = lerp(y, a.ly, lat);
          const op = ramp(f, cAtoms - 30, cAtoms - 14) * (a.metal ? 1 : 1 - lat * 0.9);
          return <Atom key={i} x={x + jx} y={y + jy} el={a.el} s={0.9} op={op} glow={a.metal ? toWrench : 0} />;
        }) : null}
        {/* sorted-group labels */}
        {col > 0.8 && lat < 0.3 ? Object.keys(ELEM).map((el, i) => {
          const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
          return <text key={el} x={540 + Math.cos(a) * 440} y={900 + Math.sin(a) * 440 + 10} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill={ELEM[el].c} opacity={(col - 0.8) * 5 * (1 - lat / 0.3)}>{el}</text>;
        }) : null}
        <Pill x={540} y={1260} text="SORTED BY ELEMENT" k={(col > 0.9 ? 1 : 0) * (1 - ramp(f, cRe, cRe + 10))} c="#7fe8ff" fs={22} />
        <Pill x={540} y={1260} text="METAL ATOMS → CRYSTAL LATTICE" k={ramp(f, cRe + 40, cRe + 52)} c="#ffd9a0" fs={22} />
        {/* wrench silhouette emerging from the lattice */}
        {toWrench > 0 ? <g opacity={toWrench * 0.55} transform="translate(540 900) scale(0.95)"><g opacity={0.6}><Wrench /></g></g> : null}
      </g>
    );
  } else if (f < cStmt) {
    const u = ramp(f, cOut, cStmt);
    const z = Math.exp(Math.log(7) * (1 - eio(ramp(f, cOut, cOut + 14))));
    shot = (
      <g transform={cam(z, 540, lerp(1060, 960, eio(u)))}>
        <Lab27 f={f} glow={0.5} />
        <rect x={-500} y={-500} width={2100} height={2900} fill="#000" opacity={0.25} />
        <BigHand x={540} y={1560} s={1.5} rot={0} skin={SKIN} sleeve={SLEEVE} curl={0.25} spread={0.08} />
        <Materialise x={540} y={1060} s={0.9} u={ramp(f, cOut - 4, cStmt - 10)} f={f} shapes={WRENCH_SHAPES} n={200} seed={14} style="cloud" solidFrom={0.35}>
          <Wrench />
        </Materialise>
      </g>
    );
  } else {
    const u = ramp(f, cStmt, dur);
    const k1 = pop(f - cStmt, 10), k2 = pop(f - (wcue(9, 4, "S4") - 4), 10);
    const strike = ramp(f, wcue(9, 3, "S4") + 4, wcue(9, 3, "S4") + 12);
    const re = eio(ramp(f, wcue(9, 5, "S4"), wcue(9, 5, "S4") + 30));
    shot = (
      <g transform={cam(lerp(1.0, 1.04, u), 540, 960)}>
        <MicroBG f={f} />
        {/* the same atoms: a loose pile on the left rearranged into a neat lattice on the right */}
        {ATOMS.filter((a) => a.metal).map((a, i) => {
          const r = rng(i + 3);
          const px = 300 + (r() - 0.5) * 300, py = 1060 + (r() - 0.5) * 140;
          const x = lerp(px, (a.lx - 540) * 0.7 + 760, re), y = lerp(py, (a.ly - 900) * 0.7 + 1060, re);
          return <Atom key={i} x={x} y={y} el={a.el} s={0.6} op={ramp(f, cStmt, cStmt + 10)} />;
        })}
        <g opacity={k1} transform={`translate(540 640) scale(${k1}) translate(-540 -640)`}>
          <text x={540} y={620} textAnchor="middle" fontFamily={SERIF} fontSize={78} fill="#dfe8f4" stroke="#000" strokeOpacity={0.5} strokeWidth={8} paintOrder="stroke">NOT CREATING MATTER</text>
          <line x1={140} y1={596} x2={140 + 800 * strike} y2={596} stroke="#ff4a3a" strokeWidth={10} strokeLinecap="round" />
        </g>
        <g opacity={k2} transform={`translate(540 760) scale(${k2}) translate(-540 -760)`}>
          <text x={540} y={770} textAnchor="middle" fontFamily={SERIF} fontSize={92} fill="#ffd23f" stroke="#000" strokeOpacity={0.5} strokeWidth={8} paintOrder="stroke">REARRANGING IT</text>
        </g>
        <text x={540} y={1690} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#aeb8c8" opacity={ramp(f, cStmt + 20, cStmt + 34)}>Air can't supply every element —</text>
        <text x={540} y={1728} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#aeb8c8" opacity={ramp(f, cStmt + 20, cStmt + 34)}>a car needs metals, rubber, glass…</text>
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><MatterDefs /><X45Defs /></defs>
        {shot}
        {titleK > 0 && f < cStmt ? (
          <g transform={`translate(540 230) scale(${titleK}) translate(-540 -230)`} opacity={f > cIn ? 1 : 0}>
            <text x={540} y={250} textAnchor="middle" fontFamily={SERIF} fontSize={78} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">MATTER. <tspan fill="#ffd23f">REARRANGED.</tspan></text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        {(f >= cIn - 3 && f < cIn + 3) ? <rect width={1080} height={1920} fill="#fff6d8" opacity={1 - Math.abs(f - cIn) / 3} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
