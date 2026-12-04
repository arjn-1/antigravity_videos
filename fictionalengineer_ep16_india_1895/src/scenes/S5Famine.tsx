// S5 — WOULD FAMINES AND POVERTY HAVE CHANGED? Respectful, restrained, muted and dusty.
// A dry field and the (fictional) farmer → REAL history: a sparse Deccan village market (1899, reconstruction) →
// ALTERNATE: a (fictional) cabinet orders relief → grain moving by rail and bullock cart → a relief kitchen at dusk.
// No graphic suffering: worry, empty baskets, dry land, care.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Chapter, Badge, Shafts, Dust, Lower, Typed, cam, ramp } from "../doc/kit";
import { Person, CAST, Crowd, SKIN } from "../doc/people";
import { ArchDefs, Sky, Hills, Ground, DryField, GrainSacks, ReliefKitchen, BullockCart, SteamTrain, Track, Village, NeemTree, Well, MarketStreet, Desk, Lamp, IrrigationCanal } from "../doc/arch";
import { IndiaMap } from "../doc/map";
import { D, SERIF, SANS, MONO } from "../doc/palette";
import { clamp, ease, eio, rng } from "../kit/common";
import { wcue } from "../timing";

const vis = (f: number, a: number, b: number, fi = 20, fo = 20) => Math.min(fi ? clamp((f - a) / fi) : 1, fo ? 1 - clamp((f - b) / fo) : 1);

const Chip: React.FC<{ x: number; y: number; k: number; text: string; c?: string }> = ({ x, y, k, text, c = D.alt }) => {
  if (k <= 0) return null;
  const w = text.length * 23 + 56;
  return (
    <g opacity={ease(k)} transform={`translate(${x} ${y + (1 - ease(k)) * 20})`}>
      <rect x={0} y={-40} width={w} height={56} rx={4} fill="rgba(10,8,6,0.66)" stroke={c} strokeWidth={2} />
      <text x={25} y={-3} fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={4} fill={c}>{text}</text>
    </g>
  );
};

/** dust trickling from the farmer's hand */
const Trickle: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => {
  const r = rng(4);
  return <g>{Array.from({ length: 16 }).map((_, i) => {
    const ph = ((f * 0.9 + i * 9) % 60) / 60;
    return <circle key={i} cx={x + (r() - 0.5) * 18 + ph * 10} cy={y + ph * 130} r={2 + r() * 2} fill={D.earthD} opacity={0.8 * (1 - ph)} />;
  })}</g>;
};

export const S5Famine: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cB = wcue(17, 0, "S5");
  const c1899 = wcue(17, 16, "S5");
  const cC = wcue(18, 0, "S5");
  const cC2 = wcue(18, 13, "S5");
  const cFood = wcue(18, 14, "S5"), cIrr = wcue(18, 16, "S5"), cRural = wcue(18, 18, "S5");
  const cD = wcue(19, 0, "S5");
  const cRain = wcue(19, 6, "S5");
  const c20 = wcue(20, 0, "S5");

  const oA = vis(f, -1, cB - 12, 0);
  const oB = vis(f, cB - 12, cC - 12);
  const oC = vis(f, cC - 12, cC2 - 12);
  const oC2 = vis(f, cC2 - 12, cD - 12);
  const oD = vis(f, cD - 12, dur + 40, 20, 0);

  const realK = ramp(f, cB - 6, cB + 12) * (1 - ramp(f, cC - 12, cC));
  const altK = ramp(f, cC - 6, cC + 12);

  return (
    <AbsoluteFill style={{ background: "#120e0a" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs><DocDefs /><ArchDefs /></defs>

        {/* A — the dry field */}
        {oA > 0 ? <g opacity={oA}>
          <g transform={cam(1 + 0.1 * eio(ramp(f, 0, cB)), 1000, 560)}>
            <Sky tone="day" sun={{ x: 1450, y: 220 }} drift={f * 0.08} />
            <rect width={1920} height={1080} fill="#e8c89a" opacity={0.35} />
            <Hills y={560} c={D.earth} haze={0.7} seed={11} />
            <DryField x={0} y={600} h={480} seed={7} />
            <NeemTree x={300} y={700} s={0.8} haze={0.4} />
            <Well x={520} y={720} s={0.8} haze={0.3} />
            <Person {...CAST.farmer} x={1120} y={1000} h={600} aR={50} eR={30} facing={0.6} mood="worried" t={f} />
            <Trickle x={1345} y={645} f={f} />
          </g>
          <Dust f={f} n={40} seed={9} c="#f0d8a8" op={0.5} />
        </g> : null}

        {/* B — REAL: a sparse village market, 1899 (reconstruction) */}
        {oB > 0 ? <g opacity={oB}>
          <g transform={cam(1.05 + 0.06 * eio(ramp(f, cB, cC)), 960 - 60 * eio(ramp(f, cB, cC)), 560)}>
            <Sky tone="day" sun={{ x: 300, y: 180 }} />
            <Ground y={760} c={D.dust} />
            <MarketStreet x={-60} y={800} s={0.9} seed={3} n={8} f={f} />
            <GrainSacks x={1400} y={900} s={0.8} n={2} />
            <Crowd x={150} y={1000} w={1600} n={10} rows={2} h={300} f={f} seed={31} face={0.2} />
          </g>
          <rect width={1920} height={1080} fill="#8a6a44" opacity={0.28} style={{ mixBlendMode: "multiply" }} />
          <rect width={1920} height={1080} fill="#d8c8a8" opacity={0.12} />
          <Lower f={f} t0={cB + 10} dur={cC - cB - 30} text="DECCAN · 1899" sub="REAL HISTORY · STYLISED RECONSTRUCTION" y={200} />
          {f > c1899 - 6 ? <g opacity={ramp(f, c1899 - 6, c1899 + 10)}>
            <text x={1780} y={260} textAnchor="end" fontFamily={SERIF} fontSize={120} fill={D.text} stroke="#000" strokeOpacity={0.35} strokeWidth={6} paintOrder="stroke">1899</text>
            <text x={1780} y={310} textAnchor="end" fontFamily={SANS} fontWeight={700} fontSize={22} letterSpacing={5} fill={D.real}>DROUGHT AND FAMINE</text>
          </g> : null}
        </g> : null}

        {/* C — ALTERNATE: the (fictional) cabinet orders relief */}
        {oC > 0 ? <g opacity={oC}>
          <g transform={cam(1 + 0.06 * eio(ramp(f, cC, cC2)), 960, 540)}>
            <rect width={1920} height={1080} fill="#3a2a1e" />
            {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 170} y={0} width={8} height={760} fill="#2a1e14" />)}
            <rect x={0} y={740} width={1920} height={340} fill="#2a1e14" />
            {/* tall window */}
            <rect x={140} y={110} width={260} height={440} rx={130} fill="#f0d8a8" opacity={0.9} />
            <rect x={266} y={110} width={8} height={440} fill="#3a2a1e" />
            {/* wall map highlighting the Deccan */}
            <rect x={1180} y={90} width={560} height={520} fill="#1c1712" />
            <IndiaMap x={1460} y={350} s={0.52} style="vintage" highlight={["bombay", "cp", "hyderabad"]} hl={D.redD} labels={false} cartouche={false} compass={false} grid={false} f={f} id="s5map" />
            <Desk x={960} y={900} s={1.6} lamp papers={6} />
            <Person {...CAST.premier} x={820} y={1000} h={600} aL={50} eL={40} hold="paper" facing={0.2} talk={false} t={f} />
            <Person {...CAST.engineer} x={430} y={1010} h={560} facing={0.5} aR={14} t={f} />
            <Person {...CAST.teacher} x={1180} y={1010} h={540} facing={-0.4} aL={20} t={f} />
          </g>
          <Shafts x={160} y={100} n={3} w={90} ang={28} op={0.7} f={f} />
          <Dust f={f} n={35} seed={13} op={0.4} area={[100, 100, 900, 700]} />
          <g transform="translate(1260 700) rotate(-3)" opacity={ramp(f, cC + 20, cC + 40)}>
            <rect x={0} y={0} width={520} height={150} fill={D.paper} stroke={D.paperD} strokeWidth={3} />
            <Typed f={f} a={cC + 30} b={cC + 110} text="RELIEF ORDER No. 1" x={24} y={50} s={30} />
            <Typed f={f} a={cC + 110} b={cC + 190} text="grain · work · water" x={24} y={96} s={24} caret={false} />
            <text x={24} y={134} fontFamily={SANS} fontWeight={700} fontSize={15} letterSpacing={2} fill={D.altD}>DRAMATISATION · FICTIONAL CABINET</text>
          </g>
        </g> : null}

        {/* C2 — grain moving by rail and cart */}
        {oC2 > 0 ? <g opacity={oC2}>
          <g transform={cam(1.08, 960 + 70 * eio(ramp(f, cC2, cD)), 540)}>
            <Sky tone="day" sun={{ x: 1600, y: 200 }} />
            <Hills y={560} c={D.earth} haze={0.65} seed={5} />
            <Ground y={600} c={D.dust} />
            <Track y={720} x0={-200} x1={2200} />
            <SteamTrain x={250 + (f - cC2) * 3.2} y={720} s={0.7} f={f} wheelPhase={f * 0.2} cars={4} />
            <IrrigationCanal y={810} x0={-200} x1={2200} flow={f} w={36} fill={ease(ramp(f, cIrr - 10, cIrr + 40)) * 0.8 + 0.1} />
            <BullockCart x={500 + (f - cC2) * 0.9} y={990} s={1.0} wheel={(f - cC2) * 0.05} walk={f * 0.15} load="sacks" />
            <GrainSacks x={1500} y={990} s={1} n={5} />
            <Person {...CAST.engineer} x={1760} y={1010} h={500} facing={-0.6} aL={40} eL={40} hold="paper" t={f} />
          </g>
          <Chip x={110} y={200} k={ramp(f, cFood - 4, cFood + 10)} text="FOOD DISTRIBUTION" />
          <Chip x={110} y={272} k={ramp(f, cIrr - 4, cIrr + 10)} text="IRRIGATION" />
          <Chip x={110} y={344} k={ramp(f, cRural - 4, cRural + 10)} text="RURAL SUPPORT" />
        </g> : null}

        {/* D — relief kitchen at dusk; the sky stays dry */}
        {oD > 0 ? <g opacity={oD}>
          <g transform={cam(1 + 0.2 * eio(ramp(f, c20 - 30, dur)), 960 + 160 * eio(ramp(f, c20 - 30, dur)), 600)}>
            <Sky tone="dusk" sun={{ x: 1500, y: 470 }} drift={f * 0.1} />
            <Hills y={600} c={D.earthD} haze={0.5} seed={6} />
            <DryField x={0} y={640} h={440} seed={12} />
            <ReliefKitchen x={1000} y={860} s={0.95} f={f} />
            <GrainSacks x={300} y={880} s={0.8} n={4} />
            <Crowd x={60} y={960} w={760} n={8} rows={2} h={300} f={f} seed={41} face={0.4} />
            <Person {...CAST.teacher} x={1180} y={1000} h={520} aL={70} eL={30} hold="bowl" facing={-0.3} mood="smile" t={f} />
            <Person {...CAST.farmer} x={1420} y={1010} h={540} aR={50} eR={30} facing={-0.5} mood="neutral" t={f} />
            <Person outfit="kurta" skin={SKIN[3]} head="none" c={D.khadi} x={1600} y={1010} h={330} facing={-0.4} aR={40} t={f} />
          </g>
          <Chip x={110} y={200} k={ramp(f, cRain - 4, cRain + 10) * (1 - ramp(f, c20, c20 + 15))} text="NO GUARANTEES" c={D.real} />
        </g> : null}

        <Chapter f={f} t0={10} dur={cB - 40} kicker="CHAPTER FIVE · FAMINE AND RELIEF" title={"WOULD INDIA HANDLE\nCRISES DIFFERENTLY?"} />
        <Badge kind="real" k={realK} x={1610} y={60} />
        <Badge kind="alt" k={altK} x={1380} y={60} />
        <FilmLook f={f} warm={0.6} />
        {f < 12 ? <rect width={1920} height={1080} fill="#000" opacity={1 - f / 12} /> : null}
        {f > dur - 14 ? <rect width={1920} height={1080} fill="#000" opacity={(f - (dur - 14)) / 14} /> : null}
        {void Lamp}{void Village}{void MONO}
      </svg>
    </AbsoluteFill>
  );
};
