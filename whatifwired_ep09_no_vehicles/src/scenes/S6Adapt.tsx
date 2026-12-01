import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { outCubic, ramp, shotAt } from "../film/common";
import { AXIS, BP, BPBicycle, BPCart, BlueprintFrame, Dim, Label, Trace, thin } from "../film/blueprint";
import { SC, StickerFrame, Sticker, WordSticker, IShop, IWheat } from "../film/sticker";
import { Hero } from "../film/hero";
import { wcue } from "../timing";

// drafted text: revealed left-to-right like a pen writing it
const Drafted: React.FC<{ x: number; y: number; text: string; s: number; k: number; c?: string }> = ({ x, y, text, s, k, c = BP.line }) => {
  if (k <= 0) return null;
  const w = text.length * s * 0.62;
  const id = `dr${Math.round(x)}${Math.round(y)}${text.length}`;
  return (
    <g>
      <clipPath id={id}><rect x={x - w / 2 - 10} y={y - s * 1.1} width={(w + 20) * Math.min(1, k)} height={s * 1.5} /></clipPath>
      <g clipPath={`url(#${id})`}><Label x={x} y={y} text={text} s={s} c={c} /></g>
      {k < 1 ? <circle cx={x - w / 2 + w * k} cy={y - s * 0.3} r={6} fill={BP.accent} /> : null}
    </g>
  );
};

// a plan-view block (building) with hatching
const Block: React.FC<{ x: number; y: number; w: number; h: number; label: string; k: number }> = ({ x, y, w, h, label, k }) => (
  <g>
    <Trace d={`M${x},${y} h${w} v${h} h${-w} Z`} k={k} w={4} />
    {k >= 1 ? <path d={Array.from({ length: Math.floor((w + h) / 22) }, (_, i) => `M${x + i * 22},${y} l${-h},${h}`).join(" ")} {...thin} strokeWidth={1} opacity={0.35} clipPath={`url(#blk${x}${y})`} /> : null}
    <clipPath id={`blk${x}${y}`}><rect x={x} y={y} width={w} height={h} /></clipPath>
    {k >= 1 ? <><rect x={x + w / 2 - label.length * 11 - 8} y={y + h / 2 - 22} width={label.length * 22 + 16} height={40} fill={BP.bg} /><Label x={x + w / 2} y={y + h / 2 + 10} text={label} s={30} /></> : null}
  </g>
);

// a little sticker cyclist with a crate
const CycleSticker: React.FC = () => (
  <g>
    <circle cx={-80} cy={0} r={52} fill="none" stroke={SC.ink} strokeWidth={14} />
    <circle cx={80} cy={0} r={52} fill="none" stroke={SC.ink} strokeWidth={14} />
    <path d="M-80,0 L-10,0 L40,-70 L-50,-70 Z M40,-70 L80,0 M-10,0 L-40,-90" stroke={SC.teal} strokeWidth={14} fill="none" strokeLinejoin="round" />
    <rect x={44} y={-130} width={80} height={60} rx={6} fill={SC.orange} stroke={SC.ink} strokeWidth={7} />
    <circle cx={-20} cy={-190} r={34} fill="#c98a5a" stroke={SC.ink} strokeWidth={7} />
    <path d="M-30,-156 L-40,-90 M-30,-140 L30,-90" stroke={SC.purple} strokeWidth={22} strokeLinecap="round" />
  </g>
);
const Crate: React.FC<{ c?: string }> = ({ c = SC.orange }) => (
  <g>
    <rect x={-60} y={-46} width={120} height={92} rx={8} fill={c} stroke={SC.ink} strokeWidth={8} />
    <path d="M-60,-10 H60 M-20,-46 V46 M20,-46 V46" stroke={SC.ink} strokeWidth={5} />
    <circle cx={-30} cy={-58} r={16} fill={SC.red} stroke={SC.ink} strokeWidth={5} /><circle cx={6} cy={-60} r={16} fill={SC.green} stroke={SC.ink} strokeWidth={5} /><circle cx={36} cy={-56} r={14} fill={SC.yellow} stroke={SC.ink} strokeWidth={5} />
  </g>
);
const CartSticker: React.FC = () => (
  <g>
    <path d="M-150,-120 H110 L95,-40 H-135 Z" fill={SC.brown} stroke={SC.ink} strokeWidth={9} strokeLinejoin="round" />
    <path d="M110,-120 L190,-170 h30" stroke={SC.ink} strokeWidth={12} fill="none" strokeLinecap="round" />
    <circle cx={-20} cy={0} r={46} fill={SC.grey} stroke={SC.ink} strokeWidth={9} />
    <rect x={-130} y={-200} width={90} height={80} rx={6} fill={SC.orange} stroke={SC.ink} strokeWidth={7} />
    <rect x={-30} y={-185} width={80} height={65} rx={6} fill={SC.mint} stroke={SC.ink} strokeWidth={7} />
  </g>
);
// a neighbour (simple sticker person), feet at origin
const Neighbour: React.FC<{ shirt: string; skin: string; arms?: number }> = ({ shirt, skin, arms = 60 }) => (
  <g>
    <path d="M-22,-90 V0 M22,-90 V0" stroke="#2f4f8f" strokeWidth={22} strokeLinecap="round" />
    <path d={`M-40,-180 L${-40 - Math.sin((arms * Math.PI) / 180) * 60},${-180 + Math.cos((arms * Math.PI) / 180) * 60} M40,-180 L${40 + Math.sin((arms * Math.PI) / 180) * 60},${-180 + Math.cos((arms * Math.PI) / 180) * 60}`} stroke={shirt} strokeWidth={22} strokeLinecap="round" />
    <rect x={-44} y={-200} width={88} height={115} rx={26} fill={shirt} stroke={SC.ink} strokeWidth={7} />
    <circle cy={-240} r={40} fill={skin} stroke={SC.ink} strokeWidth={7} />
    <circle cx={-13} cy={-244} r={5} fill={SC.ink} /><circle cx={13} cy={-244} r={5} fill={SC.ink} />
    <path d="M-14,-226 Q0,-214 14,-226" stroke={SC.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

export const S6Adapt: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S6");
  const cAdapt = c(13, 4), cWalk = c(14, 0), cCycle = c(14, 1), cCart = c(14, 2), cEnt = c(14, 4), cSys = c(14, 7), cEss = c(14, 10);
  const cComm = c(15, 0), cProd = c(15, 4), cShare = c(15, 6), cLocal = c(15, 8);
  const SHOTS = [
    { a: 0, k: "title" }, { a: cWalk - 4, k: "walk" }, { a: cCycle - 4, k: "cycle" }, { a: cCart - 4, k: "cart" },
    { a: cEnt - 4, k: "network" }, { a: cComm - 6, k: "community" },
  ];
  const { shot, age } = shotAt(f, SHOTS);
  let view: React.ReactNode;

  if (shot.k === "title") {
    view = (
      <BlueprintFrame f={f} title="PLAN B" sheet="SHEET 01">
        <Drafted x={540} y={250} text="PLAN B:" s={54} k={ramp(age, 2, 10)} />
        <Drafted x={540} y={320} text="MOVING WITHOUT ENGINES" s={44} k={ramp(age, 8, 22)} />
        <Trace d="M150,350 H930" k={ramp(age, 18, 28)} w={3} />
        <Drafted x={540} y={470} text="HUMANITY" s={110} k={ramp(f, cAdapt - 8, cAdapt + 4)} c={BP.accent} />
        <Drafted x={540} y={600} text="MUST ADAPT!" s={100} k={ramp(f, cAdapt, cAdapt + 12)} c={BP.accent} />
        {/* the hero as a technical figure with a height dimension */}
        <path d="M540,660 V1280" {...thin} strokeDasharray={AXIS} opacity={ramp(age, 4, 14)} />
        <g opacity={ramp(age, 6, 16)}><Hero bp x={540} y={1250} s={0.85} mood="determined" aL={20} aR={20} t={f} /></g>
        <Dim a={{ x: 820, y: 1250 }} b={{ x: 820, y: 1250 - 0.85 * 500 }} label="1.75 m" o={ramp(age, 16, 24)} />
        <path d="M300,1250 H780" {...thin} />
      </BlueprintFrame>
    );
  } else if (shot.k === "walk") {
    const swing = Math.sin(age * 0.45) * 28;
    const hx = 220 + outCubic(ramp(age, 0, 60)) * 520;
    view = (
      <BlueprintFrame f={f} title="ON FOOT" sheet="SHEET 02">
        <Drafted x={540} y={250} text="01 · WALKING" s={64} k={ramp(age, 0, 8)} />
        <Block x={90} y={340} w={240} h={200} label="HOME" k={ramp(age, 0, 10)} />
        <Block x={750} y={340} w={240} h={200} label="MARKET" k={ramp(age, 4, 14)} />
        <Trace d="M330,440 C460,380 620,500 750,440" k={ramp(age, 8, 20)} w={4} dashed />
        <Label x={540} y={400} text="1.2 km · 15 min" s={32} o={ramp(age, 16, 22)} />
        <path d="M120,1250 H960" {...thin} />
        <Hero bp x={hx} y={1250} s={0.8} mood="determined" aL={20 + swing} aR={20 - swing} lean={4} t={f} />
        {/* footprints and stride dimension */}
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={hx - 120 - i * 90} cy={1262 + (i % 2) * 10} rx={20} ry={8} {...thin} opacity={0.6} />)}
        <Dim a={{ x: hx - 300, y: 1300 }} b={{ x: hx - 120, y: 1300 }} label="0.7 m" o={ramp(age, 10, 16)} />
      </BlueprintFrame>
    );
  } else if (shot.k === "cycle") {
    view = (
      <BlueprintFrame f={f} title="BY BICYCLE" sheet="SHEET 03">
        <Drafted x={540} y={250} text="02 · CYCLING" s={64} k={ramp(age, 0, 8)} />
        <Label x={540} y={320} text="NO FUEL · 4× WALKING SPEED" s={32} o={ramp(age, 10, 16)} />
        <BPBicycle x={540} y={1140} s={1.3} k={ramp(age, 0, 18)} spin={age * 0.2} />
        <g opacity={ramp(age, 12, 20)}><Hero bp x={180} y={1180} s={0.66} mood="happy" aR={60} aL={14} t={f} /></g>
        <path d="M120,1180 H960" {...thin} />
      </BlueprintFrame>
    );
  } else if (shot.k === "cart") {
    view = (
      <BlueprintFrame f={f} title="HANDCART" sheet="SHEET 04">
        <Drafted x={540} y={250} text="03 · HANDCARTS" s={64} k={ramp(age, 0, 8)} />
        <BPCart x={470} y={1120} s={1.6} k={ramp(age, 0, 16)} />
        <Label x={470} y={560} text="LOAD: 150 KG" s={40} o={ramp(age, 14, 20)} />
        <path d="M470,580 V700" {...thin} strokeDasharray="10 8" opacity={ramp(age, 14, 20)} />
        <g opacity={ramp(age, 10, 18)}><Hero bp x={900} y={1220} s={0.72} mood="determined" aL={70} aR={70} lean={-8} t={f} /></g>
        <path d="M120,1220 H980" {...thin} />
        <Dim a={{ x: 190, y: 1260 }} b={{ x: 820, y: 1260 }} label="2.4 m" o={ramp(age, 16, 22)} />
      </BlueprintFrame>
    );
  } else if (shot.k === "network") {
    // a local loop: neighbourhoods linked by bike lanes, cart paths and footpaths
    const nodes = [
      { x: 160, y: 380, w: 230, h: 150, l: "FARM" }, { x: 700, y: 380, w: 230, h: 150, l: "MARKET" },
      { x: 160, y: 880, w: 230, h: 150, l: "HOMES" }, { x: 700, y: 880, w: 230, h: 150, l: "CLINIC" },
      { x: 430, y: 640, w: 220, h: 130, l: "HUB" },
    ];
    const routes = [
      { d: "M390,455 H700", t: "bike", a: 6 }, { d: "M275,530 V880", t: "cart", a: 12 }, { d: "M815,530 V880", t: "foot", a: 18 },
      { d: "M390,955 H700", t: "bike", a: 24 }, { d: "M390,530 L470,640", t: "cart", a: 30 }, { d: "M610,640 L700,530", t: "foot", a: 34 },
      { d: "M470,770 L390,880", t: "bike", a: 38 }, { d: "M610,770 L700,880", t: "cart", a: 42 },
    ];
    const style = (t: string) => t === "bike" ? { w: 6, dash: "24 12" } : t === "cart" ? { w: 6, dash: "6 10" } : { w: 4, dash: "2 12" };
    view = (
      <BlueprintFrame f={f} title="LOCAL LOOP" sheet="SHEET 05" zoom={1 + outCubic(ramp(age, 0, 90)) * 0.05}>
        <Drafted x={540} y={250} text="04 · NEW LOCAL SYSTEMS" s={50} k={ramp(age, 0, 12)} />
        {nodes.map((n, i) => <Block key={n.l} x={n.x} y={n.y} w={n.w} h={n.h} label={n.l} k={ramp(age, 4 + i * 4, 14 + i * 4)} />)}
        {routes.map((r, i) => {
          const k = ramp(age, 20 + r.a, 34 + r.a);
          const st = style(r.t);
          return k > 0 ? (
            <g key={i}>
              <Trace d={r.d} k={k} w={st.w} />
              {k >= 1 ? <path d={r.d} stroke={BP.accent} strokeWidth={st.w} fill="none" strokeDasharray={st.dash} strokeDashoffset={-f * 3} strokeLinecap="round" /> : null}
            </g>
          ) : null;
        })}
        {/* legend */}
        <g opacity={ramp(age, 50, 60)}>
          <rect x={120} y={1090} width={840} height={170} {...thin} strokeWidth={3} />
          <Label x={150} y={1135} text="LEGEND" s={28} a="start" />
          {[["bike", "BIKE LANE"], ["cart", "CART PATH"], ["foot", "FOOTPATH"]].map(([t, l], i) => (
            <g key={t}>
              <path d={`M${150 + i * 270},1200 h80`} stroke={BP.accent} strokeWidth={style(t).w} strokeDasharray={style(t).dash} strokeLinecap="round" />
              <Label x={245 + i * 270} y={1210} text={l} s={24} a="start" />
            </g>
          ))}
        </g>
        <Label x={540} y={590} text={f >= cEss ? "ESSENTIAL" : ""} s={34} c={BP.accent} />
      </BlueprintFrame>
    );
  } else {
    // into Sticker Explainer: communities organise local food deliveries
    const t0 = shot.a;
    view = (
      <StickerFrame f={f} bg={SC.teal}>
        <WordSticker f={f} t0={t0 + 2} x={540} y={230} text="HUMANITY" fill={SC.yellow} size={110} rot={-4} out={cShare - 4} />
        <WordSticker f={f} t0={t0 + 6} x={540} y={350} text="MUST ADAPT!" fill={SC.pink} size={110} rot={3} out={cShare - 4} />
        <Sticker f={f} t0={t0 + 10} x={190} y={600} rot={-6} s={1.0}><IWheat /></Sticker>
        <Sticker f={f} t0={cProd - 4} x={860} y={600} rot={5} s={0.8}><IShop label="MARKET" c={SC.orange} /></Sticker>
        {/* a chain of neighbours passing crates from farm to market */}
        {[0, 1, 2].map((i) => (
          <Sticker key={i} f={f} t0={cProd + i * 4} x={330 + i * 210} y={890} s={0.72}><Neighbour shirt={[SC.purple, SC.yellow, SC.red][i]} skin={["#8d5a3b", "#f2c29b", "#c98a5a"][i]} arms={70 + 25 * Math.sin((f - i * 6) * 0.25)} /></Sticker>
        ))}
        {f >= cProd + 6 ? [0, 1, 2].map((i) => {
          const p = ((f - cProd - 6) * 0.03 + i / 3) % 1;
          return <g key={i} transform={`translate(${300 + p * 480} ${640 - Math.sin(p * Math.PI) * 70}) scale(0.55)`}><g filter="url(#stk)"><Crate c={[SC.orange, SC.mint, SC.yellow][i]} /></g></g>;
        }) : null}
        <Sticker f={f} t0={t0 + 14} x={200} y={1170} s={0.7} rot={-3}><CartSticker /></Sticker>
        <Sticker f={f} t0={cShare - 4} x={880} y={1180} s={0.75} rot={4}><CycleSticker /></Sticker>
        <Sticker f={f} t0={t0 + 8} x={540} y={1270} s={0.5}><Hero x={0} y={0} mood={f > cShare ? "happy" : "determined"} aL={150} aR={40} t={f} /></Sticker>
        <WordSticker f={f} t0={cShare} x={540} y={250} text="SHARE" fill={SC.yellow} size={120} rot={-4} />
        <WordSticker f={f} t0={cLocal} x={540} y={390} text="LOCALLY!" fill={SC.pink} size={120} rot={3} />
      </StickerFrame>
    );
  }
  // paper-slap flash at the blueprint → sticker switch
  const sw = SHOTS[SHOTS.length - 1].a;
  const flash = f >= sw && f < sw + 6 ? 1 - (f - sw) / 6 : 0;
  return (
    <AbsoluteFill>
      {view}
      {flash > 0 ? <AbsoluteFill style={{ background: "#ffffff", opacity: flash * 0.7 }} /> : null}
      {/* drafting cuts between blueprint sheets: a quick sliding sheet edge */}
      {SHOTS.slice(1, -1).map((s) => (f >= s.a - 4 && f < s.a + 4 ? (
        <AbsoluteFill key={s.a} style={{ background: BP.bg, transform: `translateX(${((f - (s.a - 4)) / 8) * 2200 - 1100}px)`, borderLeft: "6px solid #eef6ff", borderRight: "6px solid #eef6ff" }} />
      ) : null))}
    </AbsoluteFill>
  );
};
