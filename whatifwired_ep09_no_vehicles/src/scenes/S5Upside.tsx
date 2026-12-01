import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { outCubic, ramp, shotAt, rnd } from "../film/common";
import { SC, StickerFrame, Sticker, WordSticker, BurstSticker, ICar } from "../film/sticker";
import { Hero } from "../film/hero";
import { wcue } from "../timing";

const ink = { stroke: SC.ink, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`;
};

// ---- local sticker drawings ----
const Smog: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-150,40 Q-170,-20 -110,-30 Q-100,-90 -30,-80 Q10,-120 70,-80 Q140,-90 140,-20 Q190,0 160,40 Z" fill="#8a8f99" {...ink} />
    <path d="M-90,0 Q-60,-20 -30,0 M20,-20 Q50,-40 80,-20" stroke="#5f646e" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);
const Bird: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const w = Math.sin(t * 0.5) * 18;
  return <path transform={`translate(${x} ${y}) scale(${s})`} d={`M-40,${-w} Q-20,-10 0,6 Q20,-10 40,${-w}`} fill="none" stroke={SC.ink} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />;
};
const Tree: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <g transform={`scale(${k})`}>
    <rect x={-16} y={-120} width={32} height={120} fill={SC.brown} {...ink} />
    <circle cy={-170} r={78} fill={SC.green} {...ink} />
    <circle cx={-46} cy={-140} r={46} fill="#4fcf5c" {...ink} strokeWidth={6} />
    <circle cx={40} cy={-200} r={30} fill="#6fe07a" stroke="none" />
  </g>
);
const Person: React.FC<{ shirt: string; skin?: string; hair?: string; s?: number; arm?: number; walk?: number; kid?: boolean }> = ({ shirt, skin = "#e8b48a", hair = "#2a1d18", s = 1, arm = 0, walk = 0, kid }) => {
  const k = kid ? 0.78 : 1;
  const l = Math.sin(walk) * 18;
  return (
    <g transform={`scale(${s * k})`}>
      <path d={`M-14,-110 L${-20 - l},0 M14,-110 L${20 + l},0`} stroke={SC.ink} strokeWidth={30} strokeLinecap="round" />
      <path d={`M-14,-110 L${-20 - l},0 M14,-110 L${20 + l},0`} stroke="#3b5bdb" strokeWidth={18} strokeLinecap="round" />
      <path d={`M-40,-200 L${-62 - arm * 30},${-110 - arm * 90} M40,-200 L${62 + arm * 30},${-110 - arm * 90}`} stroke={SC.ink} strokeWidth={28} strokeLinecap="round" />
      <path d={`M-40,-200 L${-62 - arm * 30},${-110 - arm * 90} M40,-200 L${62 + arm * 30},${-110 - arm * 90}`} stroke={shirt} strokeWidth={16} strokeLinecap="round" />
      <rect x={-46} y={-220} width={92} height={120} rx={30} fill={shirt} {...ink} />
      <circle cy={-262} r={42} fill={skin} {...ink} />
      <path d="M-42,-268 Q-40,-312 0,-308 Q40,-312 42,-268 Q20,-290 -42,-268 Z" fill={hair} {...ink} strokeWidth={5} />
      <circle cx={-14} cy={-262} r={5} fill={SC.ink} /><circle cx={14} cy={-262} r={5} fill={SC.ink} />
      <path d="M-14,-244 Q0,-232 14,-244" stroke={SC.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};
const Bike: React.FC<{ spin: number; c?: string }> = ({ spin, c = SC.mint }) => (
  <g>
    {[-110, 110].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={-60} r={60} fill="none" stroke={SC.ink} strokeWidth={14} />
        <circle cx={cx} cy={-60} r={60} fill="none" stroke="#444" strokeWidth={6} />
        {[0, 1, 2, 3].map((j) => { const a = spin + (j * Math.PI) / 4; return <path key={j} d={`M${cx - Math.cos(a) * 54},${-60 - Math.sin(a) * 54} L${cx + Math.cos(a) * 54},${-60 + Math.sin(a) * 54}`} stroke={SC.ink} strokeWidth={3} />; })}
      </g>
    ))}
    <path d="M-110,-60 L-20,-60 L60,-150 L-60,-150 Z M-20,-60 L-50,-170 M60,-150 L110,-60 M50,-175 L66,-140" fill="none" stroke={SC.ink} strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" />
    <path d="M-110,-60 L-20,-60 L60,-150 L-60,-150 Z M-20,-60 L-50,-170 M60,-150 L110,-60 M50,-175 L66,-140" fill="none" stroke={c} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
    <path d="M-74,-176 H-26" stroke={SC.ink} strokeWidth={16} strokeLinecap="round" />
  </g>
);
// colourful sticker skyline along the horizon, base at y
const Town: React.FC<{ y: number; fade?: number }> = ({ y, fade = 0 }) => (
  <g>
    {[SC.pink, SC.yellow, SC.mint, SC.orange, SC.sky, SC.purple, SC.rose, SC.teal].map((c, i) => {
      const w = 120 + rnd(i * 3) * 30, h = 260 + rnd(i * 7) * 260, x = -20 + i * 140;
      return (
        <g key={i}>
          <rect x={x} y={y - h} width={w} height={h} fill={mix("#9aa3b5", c, 1 - fade)} {...ink} strokeWidth={6} />
          {Array.from({ length: Math.floor(h / 70) }, (_, j) => <rect key={j} x={x + 22} y={y - h + 24 + j * 70} width={w - 44} height={30} rx={6} fill="#ffffff" opacity={0.75} />)}
        </g>
      );
    })}
  </g>
);
const Road: React.FC<{ y: number; h?: number; cross?: boolean }> = ({ y, h = 230, cross }) => (
  <g>
    <rect x={-40} y={y} width={1160} height={h} fill="#5a6070" stroke={SC.ink} strokeWidth={8} />
    <rect x={-40} y={y - 26} width={1160} height={26} fill="#d8dde6" stroke={SC.ink} strokeWidth={6} />
    {!cross ? <path d={`M-40,${y + h / 2} H1120`} stroke="#ffffff" strokeWidth={12} strokeDasharray="70 50" /> : null}
    {cross ? Array.from({ length: 8 }, (_, i) => <rect key={i} x={340 + i * 52} y={y + 8} width={30} height={h - 16} fill="#ffffff" />) : null}
  </g>
);
const NoiseMeter: React.FC<{ v: number }> = ({ v }) => (
  <g>
    <rect x={-230} y={-200} width={460} height={340} rx={30} fill={SC.cream} {...ink} />
    <path d="M-170,-80 h40 l60,-50 v160 l-60,-50 h-40 Z" fill={SC.purple} {...ink} strokeWidth={6} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 26},-80 q24,30 0,60`} fill="none" stroke={SC.ink} strokeWidth={7} strokeLinecap="round" opacity={v > i / 3 ? 1 : 0.15} />)}
    {Array.from({ length: 8 }, (_, i) => {
      const on = i / 8 < v;
      return <rect key={i} x={60 + (i % 4) * 36} y={-10 - Math.floor(i / 4) * 0 - i * 14} width={26} height={30 + i * 14} rx={5} fill={on ? (i > 5 ? SC.red : i > 3 ? SC.gold : SC.green) : "#d9dde3"} stroke={SC.ink} strokeWidth={4} transform={`translate(${-(i % 4) * 36 + i * 18 - 60} 0)`} />;
    })}
    <text x={0} y={110} textAnchor="middle" fontFamily="Lilita One" fontSize={54} fill={SC.ink}>NOISE</text>
  </g>
);

export const S5Upside: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S5");
  const cSurp = c(10, 3), cUp = c(10, 4);
  const cWith = c(11, 0), cEng = c(11, 3), cAir = c(11, 6), cPol = c(11, 7), cTraffic = c(11, 9), cNoise = c(11, 10), cDrop = c(11, 12);
  const cCities = c(12, 0), cQuiet = c(12, 3), cSafer = c(12, 5), cPed = c(12, 7);
  const SHOTS = [{ a: 0, k: "pivot" }, { a: cWith - 4, k: "air" }, { a: cTraffic - 4, k: "quiet" }, { a: cCities - 4, k: "street" }];
  const { shot, age } = shotAt(f, SHOTS);
  let view: React.ReactNode;

  if (shot.k === "pivot") {
    // grey, smoggy town → the surprise: colour floods back
    const bright = outCubic(ramp(f, cUp - 6, cUp + 18));
    view = (
      <StickerFrame f={f} bg={mix("#6b7280", "#7cc8ff", bright)}>
        <rect x={0} y={1060} width={1080} height={900} fill={mix("#8b919c", "#7ed957", bright)} />
        <Town y={1080} fade={1 - bright} />
        {[[200, 520, 1.1], [620, 430, 1.3], [880, 640, 0.9]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x + bright * (i % 2 ? 500 : -500)} ${y - bright * 100})`} opacity={1 - bright}><Smog s={s} /></g>
        ))}
        {bright > 0.3 ? <g transform="translate(860 300)" opacity={bright}><circle r={90} fill={SC.yellow} {...ink} />{Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + f * 0.02; return <path key={i} d={`M${Math.cos(a) * 110},${Math.sin(a) * 110} L${Math.cos(a) * 150},${Math.sin(a) * 150}`} stroke={SC.ink} strokeWidth={12} strokeLinecap="round" />; })}</g> : null}
        <WordSticker f={f} t0={2} x={540} y={330} text="BUT THERE'S" fill={SC.yellow} size={120} rot={-5} />
        <WordSticker f={f} t0={cSurp - 6} x={540} y={490} text="A SURPRISE..." fill={SC.pink} size={120} rot={3} />
        <BurstSticker f={f} t0={cUp} x={830} y={760} text="UPSIDE!" r={150} size={56} fill={SC.green} />
        <Sticker f={f} t0={cUp - 2} x={300} y={1240}><Hero x={0} y={0} s={0.72} mood={f > cUp ? "happy" : "confused"} aL={f > cUp ? 150 : 20} aR={f > cUp ? 150 : 20} t={f} /></Sticker>
      </StickerFrame>
    );
  } else if (shot.k === "air") {
    // empty road, fewer engines, the smog peels away and birds return
    const clear = outCubic(ramp(f, cPol - 4, cPol + 30));
    view = (
      <StickerFrame f={f} bg={mix("#9fb3c8", "#7cc8ff", clear)}>
        <rect x={0} y={1000} width={1080} height={900} fill="#7ed957" />
        <Town y={1010} fade={0.3 * (1 - clear)} />
        <Road y={1040} />
        {[[180, 330, 1.2], [560, 260, 1.4], [900, 380, 1.1], [380, 520, 0.9], [760, 560, 1.0]].map(([x, y, s], i) => {
          const k = ramp(f, cPol - 4 + i * 4, cPol + 14 + i * 4);
          return k >= 1 ? null : <g key={i} transform={`translate(${x + (i % 2 ? 1 : -1) * k * 700} ${y - k * 200}) rotate(${(i % 2 ? 1 : -1) * k * 40}) scale(${1 - k * 0.4})`} opacity={1 - k}><Smog s={s} /></g>;
        })}
        {clear > 0.2 ? Array.from({ length: 6 }, (_, i) => <Bird key={i} x={((f - cPol) * (5 + i) + i * 230) % 1300 - 100} y={260 + (i % 3) * 110 + Math.sin(f * 0.1 + i) * 20} t={f + i * 7} s={0.8 + (i % 2) * 0.4} />) : null}
        <Sticker f={f} t0={cEng - 4} x={540} y={830} out={cPol + 6}>
          <g>
            <ICar c={SC.red} />
            <path d="M-170,-120 L170,60 M170,-120 L-170,60" stroke={SC.red} strokeWidth={30} strokeLinecap="round" />
            <path d="M-170,-120 L170,60 M170,-120 L-170,60" stroke={SC.white} strokeWidth={10} strokeLinecap="round" />
          </g>
        </Sticker>
        <WordSticker f={f} t0={cEng} x={540} y={630} text="FEWER ENGINES" fill={SC.orange} size={96} rot={-4} out={cPol + 6} />
        <WordSticker f={f} t0={cAir} x={540} y={760} text="CLEANER AIR?" fill={SC.mint} size={130} rot={-3} />
      </StickerFrame>
    );
  } else if (shot.k === "quiet") {
    const v = 0.95 - outCubic(ramp(f, cNoise - 6, cDrop + 10)) * 0.8;
    view = (
      <StickerFrame f={f} bg={SC.sky}>
        <rect x={0} y={1030} width={1080} height={900} fill="#7ed957" />
        <Town y={1040} />
        <Road y={1070} h={190} />
        <Sticker f={f} t0={age < 2 ? -50 : 0} x={540} y={680} rot={-3} s={1.45}><NoiseMeter v={v} /></Sticker>
        {Array.from({ length: 4 }, (_, i) => <Bird key={i} x={((f * (6 + i)) + i * 300) % 1300 - 100} y={240 + i * 60} t={f + i * 5} s={0.8} />)}
        <WordSticker f={f} t0={cNoise} x={540} y={300} text="QUIETER STREETS?" fill={SC.yellow} size={100} rot={-4} />
      </StickerFrame>
    );
  } else {
    // a greener, quieter street: trees, kids playing, walkers, the hero cycling
    const grow = (i: number) => outCubic(ramp(age, 2 + i * 4, 16 + i * 4));
    const ride = -200 + age * 7.5;
    const ball = Math.abs(Math.sin(age * 0.22)) * 90;
    view = (
      <StickerFrame f={f} bg={SC.sky}>
        <rect x={0} y={960} width={1080} height={1000} fill="#7ed957" />
        <Town y={980} />
        {[80, 330, 760, 1000].map((x, i) => <g key={i} transform={`translate(${x} 1000)`}><Tree k={grow(i)} /></g>)}
        <Road y={1020} h={240} cross={f >= cSafer - 4} />
        {Array.from({ length: 3 }, (_, i) => <Bird key={i} x={((f * (5 + i)) + i * 380) % 1300 - 100} y={250 + i * 70} t={f + i * 9} s={0.7} />)}
        {/* hopscotch chalk and kids playing in the road */}
        {f < cSafer - 4 ? <g>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={150 + i * 70} y={1100} width={60} height={60} fill="none" stroke="#ffffff" strokeWidth={6} />)}
          <Sticker f={f} t0={0} x={250} y={1250}><Person shirt={SC.pink} skin="#8d5a3b" kid arm={0.6} s={0.95} /></Sticker>
          <Sticker f={f} t0={4} x={720} y={1250}><Person shirt={SC.yellow} skin="#f6cfa8" hair="#c98a2a" kid arm={1} s={0.95} /></Sticker>
          <Sticker f={f} t0={4} x={860} y={1250}><Person shirt={SC.purple} skin="#c98a5a" kid arm={0.3} s={0.95} walk={age * 0.4} /></Sticker>
          <g transform={`translate(790 ${1160 - ball})`}><circle r={34} fill={SC.orange} stroke={SC.ink} strokeWidth={7} /><path d="M-34,0 H34 M0,-34 V34" stroke={SC.ink} strokeWidth={4} /></g>
        </g> : (
          // safer for pedestrians: a crosswalk full of walkers
          <g>
            {[{ x: 380, c: SC.teal, sk: "#5e3a26" }, { x: 520, c: SC.orange, sk: "#f1c09a" }, { x: 660, c: SC.purple, sk: "#c98a5a" }, { x: 800, c: SC.pink, sk: "#e8b48a" }].map((p, i) => (
              <Sticker key={i} f={f} t0={cSafer - 4 + i * 3} x={p.x + (age - (cSafer - 4 - SHOTS[3].a)) * 1.2} y={1250}><Person shirt={p.c} skin={p.sk} walk={age * 0.35 + i} s={0.9} kid={i === 2} /></Sticker>
            ))}
          </g>
        )}
        {/* the hero cycling happily across */}
        <g transform={`translate(${ride} 1200)`}>
          <g filter="url(#stk)">
            <Bike spin={age * 0.3} />
            <Hero x={-20} y={-40} s={0.5} sit mood="happy" aL={80} aR={80} t={f} />
          </g>
        </g>
        <WordSticker f={f} t0={cQuiet} x={540} y={330} text="QUIETER" fill={SC.yellow} size={130} rot={-5} />
        <WordSticker f={f} t0={cSafer} x={540} y={490} text="& SAFER?" fill={SC.mint} size={130} rot={3} />
        <BurstSticker f={f} t0={cPed + 4} x={870} y={700} text="WALK!" r={120} size={54} fill={SC.orange} />
      </StickerFrame>
    );
  }
  // a playful sticker-flash transition at each cut
  const cut = SHOTS.slice(1).find((s) => f >= s.a - 3 && f < s.a + 4);
  return (
    <AbsoluteFill>
      {view}
      {cut ? <AbsoluteFill style={{ background: "#ffffff", opacity: 0.55 * (1 - Math.abs(f - cut.a) / 4) }} /> : null}
    </AbsoluteFill>
  );
};
