// S1 — The one choice that changed everything. Stained glass → watercolour.
// A rose window holds the garden in glass: the tree, one glowing fruit, Eve reaching. Just before
// she touches it the window freezes, the rings of glass turn back like a clock, her hand withdraws,
// and the glass melts into a watercolour garden where Adam and Eve step away from the tree.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Figure, Fruit, FruitGlowDef, Serpent, serpentSpine } from "../kit/chars";
import { H, W, blob, cam, clamp, ease, eio, eout, lerp, ramp } from "../kit/common";
import { ARCH, ArchFrame, Came, GL, GlassDefs, GlassLight, GlassWall, Shards, rosePanes } from "../kit/glass";
import { Prop, flowerParts, treeParts } from "../kit/props";
import { Title } from "../kit/text";
import { LightCut } from "../kit/trans";
import { Wash, WcDefs, WcPaper, WC_BG } from "../kit/wc";
import { wcue } from "../timing";

const FX = 455, FY = 770; // the fruit, centre of the rose window
const PANES = rosePanes(FX, FY, 3501, (ri, up, r) => {
  if (ri === 0) return GL.gold;
  if (ri === 1) return r < 0.6 ? GL.gold : GL.red;
  if (up > 0.35) return r < 0.5 ? GL.blue : r < 0.75 ? GL.violet : GL.teal;
  if (up < -0.3) return r < 0.6 ? GL.green : GL.red;
  return r < 0.2 ? GL.red : r < 0.4 ? GL.violet : r < 0.5 ? GL.gold : GL.blue;
});
const RINGS = Array.from(new Set(PANES.map((p) => p.ring)));
const TREE_G = treeParts("forbidden", 7, "glass");
const TREE_W = treeParts("forbidden", 7, "wc");
const CANOPY = TREE_G.filter((p, i) => i >= 3 && i < 10 && !p.w).map((p) => p.d).join(" ");

export const S1Choice: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cBut = wcue(1, 0, "S1"); // "But what if..."
  const cNever = wcue(1, 7, "S1");
  const cWalk = wcue(2, 4, "S1"); // "walked away"
  const FREEZE = cBut - 12;
  const REW0 = cBut, REW1 = cBut + 44;
  // Eve's reach: slow approach, freeze, then rewind
  const reach = f < FREEZE ? eio(ramp(f, 30, FREEZE)) : f < REW0 ? 1 : 1 - eio(ramp(f, REW0, REW1));
  const live = f < FREEZE ? f : f < REW0 ? FREEZE : FREEZE - (f - REW0) * 1.6; // time runs backwards in the rewind
  const frozen = f >= FREEZE && f < REW0;
  const rewind = ease(ramp(f, REW0, REW1)) * (1 - ease(ramp(f, REW1, REW1 + 10)));
  // glass → watercolour melt
  const melt = eio(ramp(f, REW1 - 6, REW1 + 40));
  const glassOn = melt < 1;
  const wcOn = melt > 0;
  // camera on the window: slow push to the fruit, a punch at the freeze
  const z = lerp(1, 1.22, eio(ramp(f, 0, FREEZE))) + (frozen ? 0.04 * Math.exp(-(f - FREEZE) / 4) : 0) - 0.18 * eio(ramp(f, REW0, REW1 + 30));
  const shake = frozen ? Math.sin(f * 3.1) * 3 * Math.exp(-(f - FREEZE) / 5) : 0;
  const lx = lerp(260, 760, ramp(live, 0, 200)), ly = lerp(260, 520, ramp(live, 0, 200));
  const armA = lerp(18, 128, reach), elb = lerp(6, -18, reach);
  // serpent coiled on the branch, head following the hand
  const sph = live * 0.05;
  const spine = serpentSpine(250, 690, 345, 600, 14, 1.2, sph);

  return (
    <AbsoluteFill style={{ background: "#14110f" }}>
      {glassOn ? (
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, opacity: 1 - ease(ramp(f, REW1 + 10, REW1 + 40)) }}>
          <defs>
            <GlassDefs lx={lx} ly={ly} />
            <FruitGlowDef />
          </defs>
          <g transform={`translate(${shake} 0) ${cam(z, FX + 60, FY + 120, W / 2, 900)}`}>
            <GlassWall />
            <g opacity={0.75} filter="url(#gl-bloom)">
              <g clipPath="url(#gl-arch)">{PANES.map((p, i) => <path key={i} d={p.d} fill={p.c} />)}</g>
            </g>
            <g clipPath="url(#gl-arch)">
              {RINGS.map((ri) => {
                const rot = -rewind * (ri % 2 ? 1 : -1) * (12 + ri * 6) * Math.sin(Math.PI * ramp(f, REW0, REW1));
                return (
                  <g key={ri} transform={`rotate(${rot} ${FX} ${FY})`}>
                    {PANES.filter((p) => p.ring === ri).map((p, i) => (
                      <path key={i} d={p.d} fill={p.c} opacity={0.82 + 0.18 * Math.sin(live * 0.07 + p.ph)} />
                    ))}
                    <Came d={PANES.filter((p) => p.ring === ri).map((p) => p.d).join(" ")} w={9} />
                  </g>
                );
              })}
              {/* The tree, cut from darker glass */}
              <g transform="translate(330 1290) scale(1.45)">
                <g>
                  {TREE_G.map((p, i) => p.w ? (
                    <g key={i}><path d={p.d} fill="none" stroke="#101014" strokeWidth={p.w + 14} strokeLinecap="round" /><path d={p.d} fill="none" stroke={p.c} strokeWidth={p.w} strokeLinecap="round" /></g>
                  ) : (
                    <path key={i} d={p.d} fill={p.c} opacity={p.op} stroke={p.detail ? undefined : "#101014"} strokeWidth={7} strokeLinejoin="round" />
                  ))}
                </g>
              </g>
              <g transform="translate(330 1290) scale(1.45)"><Shards id="s1-can" d={CANOPY} seed={11} n={6} box={[-300, -660, 300, -150]} w={4} /><Shards id="s1-trk" d={TREE_G[0].d} seed={5} n={3} box={[-60, -320, 60, 0]} w={4} /></g>
              <Serpent spine={spine} mode="glass" w={40} headA={-30 + reach * 25} tongue={Math.max(0, Math.sin(live * 0.25)) * (reach > 0.3 ? 1 : 0)} />
              {/* fruit */}
              <g>
                <circle cx={FX} cy={FY} r={150 + 20 * Math.sin(live * 0.12)} fill="url(#fruitGlow)" opacity={0.8 + 0.2 * reach} />
                <Fruit x={FX} y={FY} s={1.15} mode="glass" glow={0} />
              </g>
              {/* Eve reaching */}
              <Figure who="eve" mode="glass" x={770} y={1340} s={1.08}
                pose={{ armL: armA, elbL: elb, armR: 14, look: -0.7 * reach - 0.2, mouth: reach > 0.6 ? "o" : "soft", brow: reach * 0.6, blink: (live % 90) > 86 ? 1 : 0 }} />
              <GlassLight />
            </g>
            <ArchFrame />
            <rect x={60} y={1420} width={960} height={26} fill="#2a241e" stroke="#0b0b0e" strokeWidth={6} />
            <g opacity={0.5} filter="url(#gl-bloom)" style={{ mixBlendMode: "screen" }} transform="translate(0 1460) scale(1 0.32) translate(0 -540)">
              <g clipPath="url(#gl-arch)">{PANES.map((p, i) => <path key={i} d={p.d} fill={p.c} />)}</g>
            </g>
          </g>
          {/* the freeze: a cold white flash and a still frame */}
          {frozen ? <rect width={W} height={H} fill="#e8f4ff" opacity={0.55 * Math.exp(-(f - FREEZE) / 3)} /> : null}
          {f >= FREEZE && f < REW1 ? (
            <g opacity={0.85} transform="translate(90 1180)">
              {/* rewind mark, leaded like the window */}
              {frozen ? (
                <g><rect x={0} y={0} width={22} height={70} fill="#fff6d8" stroke="#101014" strokeWidth={6} /><rect x={40} y={0} width={22} height={70} fill="#fff6d8" stroke="#101014" strokeWidth={6} /></g>
              ) : (
                <g><path d="M60,0 L60,70 L20,35 Z M100,0 L100,70 L60,35 Z" fill="#fff6d8" stroke="#101014" strokeWidth={6} strokeLinejoin="round" /></g>
              )}
            </g>
          ) : null}
        </svg>
      ) : null}

      {wcOn ? <WcGarden f={f} melt={melt} cWalk={cWalk} cNever={cNever} /> : null}

      <Title text="ONE BITE CHANGED EVERYTHING..." f={f} from={14} to={FREEZE - 4} look="glass" y={200} size={70} />
      <Title text="BUT WHAT IF THEY NEVER ATE IT?" f={f} from={cBut + 2} to={dur - 30} look={f < REW1 + 20 ? "glass" : "wc"} y={200} size={70} />
      <LightCut f={f} dur={dur} inF={0} outF={0} />
    </AbsoluteFill>
  );
};

// The same moment repainted in watercolour; the paint blooms outward from the fruit.
const WcGarden: React.FC<{ f: number; melt: number; cWalk: number; cNever: number }> = ({ f, melt, cWalk }) => {
  const se = Math.floor(f / 6) % 3;
  const R = 40 + melt * 1500;
  // Adam and Eve turn from the tree, then walk away into the light
  const t0 = cWalk - 34;
  const wk = clamp((f - t0) / 70);
  const walking = f > t0;
  const ph = walking ? (f - t0) * 0.2 : undefined;
  const dx = eout(wk) * 300 + Math.max(0, f - t0 - 70) * 2.2;
  const zoom = lerp(1.12, 1, eio(ramp(f, 230, 374)));
  const look = walking ? 0.5 : lerp(-0.6, 0.2, ramp(f, 236, t0));
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <WcDefs se={se} />
        <FruitGlowDef />
        <mask id="s1-melt" maskUnits="userSpaceOnUse" x={-300} y={-300} width={W + 600} height={H + 600}>
          <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#000" />
          <g filter="url(#wc-bleed)"><circle cx={FX} cy={FY} r={R} fill="#fff" /></g>
          {melt > 0.9 ? <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#fff" opacity={(melt - 0.9) * 10} /> : null}
        </mask>
      </defs>
      <g mask="url(#s1-melt)">
        <rect width={W} height={H} fill={WC_BG} />
        <g transform={cam(zoom, 540, 960)}>
          <Wash>
            <rect x={-60} y={-60} width={W + 120} height={1220} fill="url(#wc-dawn)" />
            <circle cx={850} cy={560} r={120} fill="#f7c95a" opacity={0.75} />
            <ellipse cx={300} cy={420} rx={260} ry={60} fill="#e6a0b4" opacity={0.35} />
          </Wash>
          <Wash f="wc-mid">
            <path d="M-60,1010 C160,900 330,950 520,900 C720,850 900,930 1140,880 L1140,1200 L-60,1200 Z" fill="#7f9fc0" opacity={0.6} />
            <path d="M-60,1090 C200,1020 420,1070 640,1030 C820,1000 960,1040 1140,1010 L1140,1300 L-60,1300 Z" fill="#8fb870" opacity={0.75} />
          </Wash>
          <Wash>
            <rect x={-60} y={1180} width={W + 120} height={820} fill="#7fae5a" />
            <ellipse cx={330} cy={1300} rx={260} ry={46} fill="#3d6a34" opacity={0.6} />
          </Wash>
          {/* sun shafts */}
          <g style={{ mixBlendMode: "screen" }} opacity={0.5 + 0.15 * Math.sin(f * 0.05)}>
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M${760 + i * 40},360 L${300 + i * 140},1300 L${380 + i * 150},1300 Z`} fill="url(#wc-ray)" opacity={0.35} />
            ))}
          </g>
          <Prop parts={TREE_W} mode="wc" x={330} y={1290} s={1.45} filter="url(#wc-obj)" />
          <g style={{ mixBlendMode: "screen" }}><circle cx={FX} cy={FY} r={170 + 20 * Math.sin(f * 0.12)} fill="url(#fruitGlow)" /></g>
          <g filter="url(#wc-obj)" style={{ mixBlendMode: "multiply" }}><Fruit x={FX} y={FY} s={1.15} mode="wc" glow={0} /></g>
          {[[120, 1330, "pink"], [210, 1370, "yellow"], [620, 1320, "violet"], [930, 1350, "pink"], [1010, 1310, "white"], [520, 1400, "yellow"]].map(([x, y, c], i) => (
            <Prop key={i} parts={flowerParts("wc", x as number, y as number, 1.2, c as "pink", Math.sin(f * 0.06 + i))} mode="wc" filter="url(#wc-obj)" />
          ))}
          {/* foreground meadow below the action */}
          <Wash f="wc-mid">
            <path d="M-60,1560 C200,1500 420,1560 640,1520 C840,1490 960,1540 1140,1510 L1140,2000 L-60,2000 Z" fill="#4f8a44" opacity={0.7} />
            <ellipse cx={200} cy={1720} rx={300} ry={80} fill="#2f6a34" opacity={0.4} />
          </Wash>
          {[[60, 1680, "pink"], [170, 1760, "white"], [300, 1650, "yellow"], [420, 1800, "violet"], [700, 1700, "pink"], [820, 1790, "yellow"], [960, 1680, "violet"], [1040, 1780, "white"]].map(([x, y, c], i) => (
            <Prop key={"fg" + i} parts={flowerParts("wc", x as number, y as number, 2.2, c as "pink", Math.sin(f * 0.05 + i * 1.7))} mode="wc" filter="url(#wc-obj)" />
          ))}
          <Figure who="adam" mode="wc" x={600 + dx} y={1290} s={0.98} filter="url(#wc-fig)" detailFilter="url(#wc-fine)"
            pose={{ walk: ph, look, mouth: walking ? "smile" : "soft", armR: walking ? 12 : 10, armL: walking ? 12 : 10 }} />
          <Figure who="eve" mode="wc" x={760 + dx * 0.96} y={1300} s={0.96} filter="url(#wc-fig)" detailFilter="url(#wc-fine)"
            pose={{ walk: ph === undefined ? undefined : ph + 1.3, look, mouth: walking ? "smile" : "soft", blink: (f % 80) > 76 ? 1 : 0 }} />
        </g>
        <WcPaper />
      </g>
    </svg>
  );
};
