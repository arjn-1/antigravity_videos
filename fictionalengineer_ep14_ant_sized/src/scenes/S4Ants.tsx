// S4 — Ants become your neighbours. Claymation garden floor with sticker callouts slapped over it.
// A giant ant marches up to tiny Leo, he waves hello, more ants arrive, one hauls a crumb many times its
// own weight while Leo strains with a smaller one… and he realises he's in THEIR world.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClayDefs, twos } from "../kit/clay";
import { Ant, Leo } from "../kit/leo";
import { SC, Sticker, StickerDefs, WordSticker, BurstSticker } from "../film/sticker";
import { clamp01, inOut, lerp, ramp, rnd, shotAt } from "../film/common";
import { wcue } from "../timing";

const Crumb: React.FC<{ s?: number; filter?: string }> = ({ s = 1, filter = "url(#clay-m)" }) => (
  <g transform={`scale(${s})`} filter={filter}>
    <path d="M-60,-10 L-40,-52 L10,-60 L58,-34 L62,8 L20,30 L-44,22 Z" fill="#d9a05a" />
    {[[-30, -30], [6, -40], [30, -10], [-10, 4]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#a86a2e" />)}
  </g>
);

// clay garden floor: backdrop + soil + pebbles + tall grass blades
const Floor: React.FC<{ f: number; pan: number }> = ({ f, pan }) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={1200} fill="url(#clay-sky)" />
    <g filter="url(#clay-bg)">
      <ellipse cx={820 - pan * 0.3} cy={920} rx={360} ry={210} fill="#a66b3a" />
      <ellipse cx={820 - pan * 0.3} cy={760} rx={70} ry={30} fill="#5a3418" />
      <rect x={-200} y={900} width={1480} height={1200} fill="#8a5a32" />
    </g>
    <g filter="url(#clay-l)">
      {Array.from({ length: 9 }, (_, i) => {
        const x = ((i * 157 + 40 - pan * (0.6 + (i % 3) * 0.2)) % 1400 + 1400) % 1400 - 160;
        const sway = Math.sin(twos(f) * 0.05 + i) * 14;
        return <path key={i} d={`M${x - 22},1000 Q${x - 10 + sway / 2},${560} ${x + sway},${300 + (i % 3) * 120} Q${x + 14 + sway / 2},560 ${x + 22},1000 Z`} fill={["#5daa4a", "#3f8a3a", "#7cc35a"][i % 3]} />;
      })}
    </g>
    <g filter="url(#clay-m)">
      {[[120, 1230, 60], [430, 1290, 40], [760, 1250, 70], [980, 1300, 46], [300, 1600, 90], [860, 1650, 80]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x - pan} cy={y} rx={r} ry={r * 0.6} fill={["#9aa3b5", "#b9a68a", "#8b8f99"][i % 3]} />
      ))}
    </g>
  </g>
);

export const S4Ants: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const t = twos(f);
  const cAnts = Math.max(8, wcue(11, 4, "S4")), cThey = wcue(12, 0, "S4"), cStrong = wcue(12, 3, "S4");
  const cYou = wcue(12, 7, "S4"), cPow = wcue(12, 10, "S4"), cSudden = wcue(12, 12, "S4"), cWorld = wcue(12, 16, "S4");
  const cOkay = wcue(13, 0, "S4"), cNeigh = wcue(13, 7, "S4"), lineEnd = cNeigh + 24;
  const { shot, age } = shotAt(f, [{ a: 0, k: "meet" }, { a: cThey - 4, k: "wave" }, { a: cStrong - 8, k: "carry" }, { a: cOkay - 6, k: "neigh" }]);
  const k = shot.k;
  const talking = f >= cOkay && f < lineEnd;
  const pan = k === "meet" ? lerp(0, 60, inOut(ramp(f, 0, cThey))) : k === "carry" ? lerp(60, 200, inOut(ramp(f, cStrong - 8, cOkay))) : 60;
  const zoom = k === "meet" ? lerp(1.25, 1.05, inOut(ramp(f, 0, cThey))) : k === "wave" ? 1.15 : k === "carry" ? 1.0 : lerp(1.0, 1.3, inOut(ramp(f, cOkay - 6, dur)));
  const cx = k === "neigh" ? 420 : 540, cy = 1000;
  // the first giant ant marches in from the right and stops in front of Leo
  const ant1X = k === "meet" ? lerp(1300, 700, inOut(ramp(age, 0, 50))) : 700;
  const ant1Walk = k === "meet" && age < 50 ? t * 0.35 : 0;
  return (
    <AbsoluteFill style={{ background: "#cfe6ee" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs><ClayDefs f={f} /></defs>
        <StickerDefs />
        <g transform={`translate(${cx} ${cy}) scale(${zoom}) translate(${-cx} ${-cy})`}>
          <Floor f={f} pan={pan} />
          {k === "meet" || k === "wave" ? (
            <g>
              {/* more ants arrive during "wave" */}
              {k === "wave" ? [0, 1, 2].map((i) => {
                const st = age - i * 10;
                const x = lerp(-300 - i * 120, 60 + i * 120, inOut(ramp(st, 0, 40)));
                return <Ant key={i} x={x} y={1240 + (i % 2) * 70} s={1.35 - i * 0.12} walk={st < 40 ? t * 0.35 + i : 0} look={0.5} />;
              }) : null}
              <g filter="url(#clay-m)"><Ant x={ant1X} y={1220} s={2.6} flip walk={ant1Walk} look={-1} filter="none" /></g>
              <Leo x={330} y={1225} s={1.15} face={k === "meet" ? "proud" : "grin"}
                armL={k === "wave" ? 20 : -10} armR={k === "wave" ? 150 + Math.sin(t * 0.45) * 25 : -10} blink={t % 80 > 76} />
            </g>
          ) : null}
          {k === "carry" ? (
            <g>
              {/* a marching line of ants hauling food far bigger than themselves */}
              {[0, 1, 2, 3].map((i) => {
                const x = ((i * 330 + t * 3.2) % 1500) - 260;
                return <Ant key={i} x={x} y={1100 + (i % 2) * 40} s={0.9} walk={t * 0.4 + i} carry={<Crumb s={0.9 + (i % 2) * 0.3} filter="none" />} />;
              })}
              <Ant x={700} y={1250} s={1.6} walk={0} look={1} carry={<g transform="translate(0 -40)"><Crumb s={2.2} filter="none" /></g>} />
              {/* Leo strains with a much smaller crumb, then hoists it proudly on "powerful" */}
              <g transform={`translate(${f < cPow ? (rnd(Math.floor(t / 2)) - 0.5) * 6 : 0} 0)`}>
                <Leo x={330} y={1260} s={1.1} face={f < cPow ? "scared" : f < cSudden ? "proud" : "shock"} armL={160} armR={160} />
                <g transform={`translate(330 ${1260 - 1.1 * 360 - (f >= cPow ? 30 : 0)})`}><Crumb s={0.9} /></g>
              </g>
            </g>
          ) : null}
          {k === "neigh" ? (
            <g>
              {/* surrounded: ants all around, Leo backs away sheepishly */}
              {[[-60, 1180, 1.5, false], [980, 1200, 1.7, true], [140, 1420, 1.2, false], [860, 1440, 1.3, true]].map(([x, y, s, fl], i) => (
                <g key={i} filter="url(#clay-m)"><Ant x={x as number} y={y as number} s={s as number} flip={fl as boolean} walk={Math.sin(t * 0.1 + i) * 0.6} look={fl ? -1 : 1} filter="none" /></g>
              ))}
              <Leo x={lerp(500, 420, ramp(f, cOkay, lineEnd))} y={1250} s={1.25} face={talking ? "talk" : "think"} talk={talking} t={f}
                armL={30} armR={110 + Math.sin(t * 0.2) * 10} />
            </g>
          ) : null}
        </g>
        {/* sticker callouts over the clay world */}
        <WordSticker f={f} t0={cAnts} x={540} y={250} size={84} text="WELCOME TO THE" fill={SC.cream} rot={-3} out={cStrong - 10} />
        <WordSticker f={f} t0={cAnts + 6} x={540} y={370} size={100} text="INSECT WORLD!" fill={SC.yellow} rot={2} out={cStrong - 10} />
        {k === "wave" ? (
          <>
            <Sticker f={f} t0={cThey + 6} x={300} y={620} rot={-8} s={0.9}>
              <g><rect x={-90} y={-70} width={180} height={130} rx={40} fill="#fff" stroke={SC.ink} strokeWidth={6} />
                <path d="M-30,60 l-10,40 l40,-40" fill="#fff" stroke={SC.ink} strokeWidth={6} strokeLinejoin="round" />
                <text x={0} y={22} textAnchor="middle" fontFamily="Lilita One" fontSize={80} fill={SC.blue}>HI?</text></g>
            </Sticker>
            <Sticker f={f} t0={cThey + 22} x={780} y={560} rot={10} s={0.9}>
              <g><circle r={70} fill={SC.cream} stroke={SC.ink} strokeWidth={6} /><text y={30} textAnchor="middle" fontFamily="Lilita One" fontSize={100} fill={SC.red}>?</text></g>
            </Sticker>
          </>
        ) : null}
        {k === "carry" ? (
          <>
            <Sticker f={f} t0={cStrong} x={540} y={330} rot={-3}>
              <g><rect x={-420} y={-110} width={840} height={220} rx={30} fill={SC.cream} stroke={SC.ink} strokeWidth={7} />
                <text x={0} y={-24} textAnchor="middle" fontFamily="Lilita One" fontSize={66} fill={SC.ink}>ANTS CARRY</text>
                <text x={0} y={62} textAnchor="middle" fontFamily="Lilita One" fontSize={76} fill={SC.red}>10–50× BODY WEIGHT</text></g>
            </Sticker>
            <BurstSticker f={f} t0={cPow} x={200} y={760} text="AND YOU?" size={44} r={130} fill={SC.mint} textFill={SC.ink} out={cWorld - 4} />
            <WordSticker f={f} t0={cWorld - 2} x={540} y={620} size={96} text="THEIR WORLD!" fill={SC.pink} rot={-4} />
          </>
        ) : null}
        {k === "neigh" ? (
          <Sticker f={f} t0={cNeigh - 10} x={800} y={600} rot={8}>
            <g><rect x={-180} y={-60} width={360} height={110} rx={14} fill={SC.green} stroke={SC.ink} strokeWidth={7} />
              <text x={-20} y={20} textAnchor="middle" fontFamily="Lilita One" fontSize={48} fill="#fff">ANT COLONY</text>
              <path d="M120,-14 h30 v-16 l30,30 l-30,30 v-16 h-30 Z" fill="#fff" stroke={SC.ink} strokeWidth={4} /></g>
          </Sticker>
        ) : null}
        <rect width={1080} height={1920} fill="url(#clay-vig)" />
        {/* sticker-peel transition out: a blue sticker sheet peels across the frame */}
        {f > dur - 12 ? (() => {
          const p = clamp01((f - (dur - 12)) / 12);
          const x = lerp(1180, -200, p);
          return <g><path d={`M${x},0 H1300 V1920 H${x - 160} Z`} fill={SC.blue} /><path d={`M${x},0 L${x - 160},1920 L${x - 80},1920 L${x + 40},0 Z`} fill="#fff" opacity={0.9} /></g>;
        })() : null}
      </svg>
    </AbsoluteFill>
  );
};
