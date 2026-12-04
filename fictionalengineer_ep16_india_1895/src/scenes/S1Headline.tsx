// S1 — THE HISTORY THAT NEVER HAPPENED (0:00–0:26). Aerial 1890s countryside with a steam train →
// a bazaar → a colonial secretariat → Westminster at dusk → the map of India with 1895 → the
// (fictional, stamped) newspaper headline → the map splits into REAL / ALTERNATE timelines.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Newspaper, Badge, Year, Lower, Dust, cam, ramp, Letterbox } from "../doc/kit";
import { ArchDefs, Sky, Hills, Ground, SteamTrain, Track, NeemTree, Palm, Village, MarketStreet, ColonialBuilding, Parliament, Banyan, Haystack } from "../doc/arch";
import { Crowd, Person, CAST } from "../doc/people";
import { IndiaMap, SplitTimeline } from "../doc/map";
import { D, SERIF, SANS } from "../doc/palette";
import { clamp, ease, eio, lerp } from "../kit/common";
import { wcue } from "../timing";

const vis = (f: number, a: number, b: number, fade = 15) => Math.min(clamp((f - a) / fade + 1), clamp((b - f) / fade + 1));

export const S1Headline: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cBrit = wcue(1, 0, "S1");
  const cNot = wcue(2, 0, "S1");
  const c1947 = wcue(2, 2, "S1");
  const cFifty = wcue(2, 11, "S1");
  const cNext = wcue(3, 0, "S1");
  const A1 = 150, B1 = 235, C1 = cBrit - 6, D1 = cBrit + 84, E1 = cNot, F1 = cNext - 8;
  const vA = vis(f, -20, A1), vB = vis(f, A1, B1), vC = vis(f, B1, C1), vD = vis(f, C1, D1), vE = vis(f, D1, E1), vF = vis(f, E1, F1), vG = vis(f, F1, dur + 30);
  return (
    <AbsoluteFill style={{ background: "#0d0b09" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs><DocDefs /><ArchDefs /></defs>

        {/* A — aerial countryside at dawn, a steam train crossing the plains */}
        {vA > 0 ? <g opacity={vA}>
          <g transform={cam(lerp(1.12, 1.0, eio(f / A1)), 960 + f * 0.5, 560)}>
            <Sky tone="dawn" sun={{ x: 1500, y: 330 }} drift={f * 0.3} />
            <Hills y={560} c={D.greenD} haze={0.65} seed={3} amp={70} layers={3} />
            <Ground y={600} c={D.field} />
            <path d="M-100,760 Q500,690 980,730 T2100,700 L2100,800 Q1400,770 900,790 T-100,820 Z" fill={D.water} opacity={0.85} />
            {[0, 1, 2, 3, 4].map((i) => <Haystack key={i} x={200 + i * 380} y={660 + (i % 2) * 20} s={0.5} haze={0.3} />)}
            {[0, 1, 2, 3, 4, 5].map((i) => <Palm key={i} x={100 + i * 340} y={640} s={0.55} haze={0.35} sway={Math.sin(f * 0.03 + i) * 2} />)}
            <Village x={1450} y={650} s={0.5} haze={0.3} />
            <Track y={900} x0={-300} x1={2300} />
            <SteamTrain x={-500 + f * 7} y={900} s={1.0} f={f} wheelPhase={f * 0.35} cars={4} />
            <NeemTree x={1750} y={1040} s={1.3} sway={Math.sin(f * 0.04) * 3} />
            <Banyan x={150} y={1060} s={1.2} />
          </g>
          <Dust f={f} n={30} op={0.35} />
          <Lower f={f} t0={20} dur={130} text="BRITISH INDIA · 1890s" sub="ILLUSTRATED RECONSTRUCTION" />
        </g> : null}

        {/* B — a bustling bazaar */}
        {vB > 0 ? <g opacity={vB}>
          <g transform={cam(lerp(1.0, 1.08, eio(ramp(f, A1 - 15, B1 + 15))), 960 - (f - A1) * 0.6, 540)}>
            <Sky tone="day" />
            <MarketStreet x={960} y={860} s={1.1} seed={4} n={7} f={f} />
            <Ground y={860} c={D.dust} />
            <Crowd x={-100} y={1000} w={2200} n={26} rows={3} h={300} f={f} walk seed={7} />
          </g>
          <Lower f={f} t0={A1 + 10} dur={100} text="A BAZAAR" sub="ILLUSTRATED RECONSTRUCTION" />
        </g> : null}

        {/* C — colonial administration */}
        {vC > 0 ? <g opacity={vC}>
          <g transform={cam(lerp(1.15, 1.0, eio(ramp(f, B1 - 15, C1 + 15))), 960, 560)}>
            <Sky tone="day" sun={{ x: 300, y: 200 }} />
            <Ground y={880} c={D.dust} />
            <ColonialBuilding x={960} y={880} s={1.0} variant="secretariat" flag />
            <Crowd x={200} y={980} w={1500} n={12} rows={2} h={180} f={f} walk seed={9} />
          </g>
          <Lower f={f} t0={B1 + 10} dur={90} text="COLONIAL ADMINISTRATION" sub="ILLUSTRATED RECONSTRUCTION" />
        </g> : null}

        {/* D — Westminster at dusk */}
        {vD > 0 ? <g opacity={vD}>
          <g transform={cam(lerp(1.0, 1.12, eio(ramp(f, C1 - 15, D1 + 15))), 960, 560)}>
            <Sky tone="dusk" sun={{ x: 1600, y: 620 }} />
            <path d="M-100,860 H2100 V1200 H-100 Z" fill={D.waterD} />
            <Parliament x={900} y={860} s={1.0} lightOn />
            <path d="M-100,870 H2100" stroke="#f2c98a" strokeWidth={3} opacity={0.4} />
          </g>
          <Lower f={f} t0={C1 + 10} dur={70} text="LONDON · 1895" sub="ILLUSTRATED RECONSTRUCTION" />
        </g> : null}

        {/* E — the map, 1895 */}
        {vE > 0 ? <g opacity={vE}>
          <rect width={1920} height={1080} fill="#1a1712" />
          <g transform={cam(lerp(1.0, 1.15, eio(ramp(f, D1 - 15, E1 + 15))), 960, 540)}>
            <IndiaMap x={1320} y={540} s={0.95} f={f} rails={ramp(f, D1, E1)} id="s1m" />
          </g>
          <Year year="1895" k={ramp(f, D1 + 6, D1 + 30)} x={420} y={560} s={200} sub="A DIFFERENT DECISION?" />
        </g> : null}

        {/* F — the headline */}
        {vF > 0 ? <g opacity={vF}>
          <rect width={1920} height={1080} fill="#16120d" />
          <g transform={cam(lerp(0.8, 1.45, eio(ramp(f, E1, F1))), 960, lerp(540, 400, eio(ramp(f, E1, F1))))}>
            <Newspaper x={960} y={600} w={900} rot={-2} headline={"BRITAIN GRANTS INDIA\nSELF-GOVERNMENT!"} sub="An Indian legislature and cabinet to govern domestic affairs" date="BOMBAY, 1895" k={ramp(f, E1, E1 + 20)} f={f} />
          </g>
          {/* "Not in 1947" — the real date, struck through */}
          {f > c1947 - 4 ? <g opacity={1 - ramp(f, cFifty + 20, cFifty + 40)}>
            <rect x={1340} y={130} width={460} height={190} rx={8} fill="rgba(10,8,6,0.7)" stroke={D.real} strokeWidth={2} />
            <text x={1570} y={190} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={22} letterSpacing={5} fill={D.real}>REAL INDEPENDENCE</text>
            <text x={1570} y={285} textAnchor="middle" fontFamily={SERIF} fontSize={92} fill={D.text}>1947</text>
            <path d={`M1450,255 L${1450 + 240 * ease(ramp(f, c1947 + 6, c1947 + 20))},${255 - 20 * ease(ramp(f, c1947 + 6, c1947 + 20))}`} stroke="#c94a3a" strokeWidth={9} strokeLinecap="round" />
          </g> : null}
          {f > cFifty - 4 ? <g opacity={ease(ramp(f, cFifty - 4, cFifty + 10))}>
            <rect x={120} y={130} width={420} height={110} rx={8} fill="rgba(10,8,6,0.7)" stroke={D.alt} strokeWidth={2} />
            <text x={330} y={202} textAnchor="middle" fontFamily={SERIF} fontSize={58} fill={D.alt}>52 years earlier</text>
          </g> : null}
          <Badge kind="alt" k={ramp(f, E1 + 10, E1 + 30)} y={960 - 900} x={60} />
        </g> : null}

        {/* G — the timeline splits */}
        {vG > 0 ? <g opacity={vG}>
          <rect width={1920} height={1080} fill="#14110c" />
          <SplitTimeline f={f} k={ease(ramp(f, F1 + 6, F1 + 40))} y={600} s={0.68} />
          <g opacity={ease(ramp(f, F1 + 20, F1 + 40))}>
            <text x={960} y={92} textAnchor="middle" fontFamily={SERIF} fontSize={66} fill={D.text} letterSpacing={6}>INDIA — 1895</text>
            <rect x={800} y={112} width={320} height={3} fill={D.real} />
          </g>
        </g> : null}

        <Letterbox k={1} h={0} />
        <FilmLook f={f} grain={0.08} />
        {f < 20 ? <rect width={1920} height={1080} fill="#000" opacity={1 - f / 20} /> : null}
        {void Person}{void CAST}
      </svg>
    </AbsoluteFill>
  );
};
