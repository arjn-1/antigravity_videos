// S5 — NOT EVERY ANIMAL IS YOUR FRIEND! Darker suspense montage: a lioness stalking zebras ("I'M HUNGRY."),
// a deer bolting ("SOMETHING IS FOLLOWING ME."), a bear warning the protagonist away from her cubs
// ("KEEP YOUR DISTANCE."), then one meadow where animals react differently to the same person.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { AnimalDefs, Decoded, SoundArcs, Elephant } from "../doc/animals";
import { Forest, Deer, Fox } from "../doc/ep22props";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { clamp, ease, eio, lerp } from "../kit/common";
import { wcue } from "../timing";
import { Lioness, Zebra, Bear, TallGrass, DuskSavanna, Meadow, Title, Caption } from "../doc/x_s45";

const scr = (z: number, cx: number, cy: number, x: number, y: number) => [540 + (x - cx) * z, 960 + (y - cy) * z];

export const S5Truth: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cCatch = wcue(10, 3, "S5");
  const cAnim = wcue(11, 0, "S5");
  const cFriend = wcue(11, 4, "S5");
  const cSome = wcue(12, 0, "S5");
  const cScared = wcue(12, 3, "S5");
  const cTerr = wcue(12, 5, "S5");
  const cMeal = wcue(12, 13, "S5");
  const t1 = cAnim - 20;       // lion → deer
  const t2 = cFriend + 4;      // deer → bear
  const t3 = cSome - 6;        // bear → meadow
  const t4 = cMeal + 2;        // meadow → lion eyes + impact

  let shot: React.ReactNode;
  let tag: React.ReactNode = null;
  if (f < t1) {
    const u = ramp(f, 0, t1);
    shot = (
      <g transform={cam(lerp(1.0, 1.25, eio(u)), lerp(540, 420, u), 1150)}>
        <DuskSavanna f={f} y={980} dark={0.15} />
        {[0, 1, 2, 3].map((i) => <Zebra key={i} id={`z${i}`} x={620 + i * 120} y={1060 + (i % 2) * 30} s={0.38} graze={i === 1 ? 0.1 : 0.8 + 0.2 * Math.sin(f * 0.05 + i)} />)}
        <TallGrass f={f} y0={1080} n={90} h={200} seed={2} />
        <Lioness x={lerp(240, 300, u)} y={1260} s={0.85} creep={f * 0.08} breath={Math.sin(f * 0.1)} />
        <TallGrass f={f} y0={1230} n={110} h={240} seed={6} c="#a8803e" />
        {(tag = <Decoded x={540} y={440} text="I'M HUNGRY." k={ramp(f, 34, 56)} ax={scr(lerp(1.0, 1.25, eio(u)), lerp(540, 420, u), 1150, lerp(240, 300, u) + 175, 1150)[0]} ay={scr(lerp(1.0, 1.25, eio(u)), lerp(540, 420, u), 1150, lerp(240, 300, u) + 175, 1150)[1]} c="#ffb070" />) && null}
      </g>
    );
  } else if (f < t2) {
    const u = ramp(f, t1, t2);
    const bolt = ramp(f, t1 + 28, t2);
    const dx = lerp(600, -500, eio(bolt));
    shot = (
      <g transform={cam(1.0 + 0.05 * u, 540 - bolt * 120, 1000)}>
        <Forest f={f} pan={f * 0.5 + bolt * 300} />
        <rect x={-600} y={-600} width={2300} height={3200} fill="#0a1218" opacity={0.25} />
        <g transform={`translate(${dx} 1500) scale(${bolt > 0 ? -1 : 1} 1) translate(${-dx} -1500)`}>
          <g transform={`translate(${dx} 1500) rotate(${bolt > 0 ? -6 + Math.sin(f * 0.6) * 4 : 0}) translate(${-dx} -1500)`}>
            <Deer x={dx} y={1500 - (bolt > 0 ? Math.abs(Math.sin(f * 0.4)) * 40 : 0)} s={1.3} walk={bolt > 0 ? f * 0.6 : 0} />
          </g>
        </g>
        {bolt <= 0 ? <SoundArcs x={dx + 250} y={1050} f={f} dir={-90} k={ramp(f, t1 + 6, t1 + 12)} c="#ffe3c0" spread={40} n={3} speed={0.6} /> : null}
        {(tag = <Decoded x={540} y={420} text="SOMETHING IS FOLLOWING ME." k={ramp(f, t1 + 10, t1 + 32)} ax={scr(1 + 0.05 * u, 540 - bolt * 120, 1000, Math.max(80, dx + 230), 1110)[0]} ay={scr(1 + 0.05 * u, 540 - bolt * 120, 1000, Math.max(80, dx + 230), 1110)[1]} c="#ffd27a" />) && null}
      </g>
    );
  } else if (f < t3) {
    const u = ramp(f, t2, t3);
    const rear = ease(ramp(f, t2 + 14, t2 + 28));
    const back = ease(ramp(f, t2 + 30, t3));
    shot = (
      <g transform={cam(1.0 + 0.06 * rear, 560, 1100)}>
        <Meadow f={f} y={1050} />
        <rect x={-600} y={-600} width={2300} height={3200} fill="#101418" opacity={0.25} />
        <Bear x={720} y={1560} s={0.95} stand={rear} huff={rear > 0.5 ? 0.5 + 0.5 * Math.sin(f * 0.5) : 0} flip />
        <Bear x={900} y={1600} s={0.95} cub walk={f * 0.2} flip />
        <Bear x={1010} y={1580} s={0.95} cub flip />
        <Person {...CAST.listener} x={lerp(180, 250, ramp(f, t2, t2 + 14)) - back * 140} y={1640 + back * 30} h={lerp(620, 600, back)} walk={f * 0.3} t={f} mood={rear > 0.3 ? "worried" : "neutral"} aL={rear > 0.3 ? 40 : undefined} aR={rear > 0.3 ? 40 : undefined} />
        <SoundArcs x={560} y={880} f={f} dir={180} k={rear} c="#ffb070" spread={45} />
        {(tag = <Decoded x={540} y={420} text="KEEP YOUR DISTANCE." k={ramp(f, t2 + 16, t2 + 36)} ax={scr(1 + 0.06 * rear, 560, 1100, 600, 960)[0]} ay={scr(1 + 0.06 * rear, 560, 1100, 600, 960)[1]} c="#ff8a6a" />) && null}
      </g>
    );
  } else if (f < t4) {
    // one person, many reactions
    const sc = ease(ramp(f, cScared - 4, cScared + 20));
    const te = ease(ramp(f, cTerr - 4, cTerr + 10));
    const u = ramp(f, t3, t4);
    shot = (
      <g transform={cam(lerp(1.05, 1.0, u), 540, 1050)}>
        <Meadow f={f} y={1000} />
        <rect x={-600} y={-600} width={2300} height={3200} fill="#101418" opacity={0.2} />
        {/* ignores: grazing zebra */}
        <Zebra id="zm" x={880} y={1140} s={0.45} graze={0.85 + 0.1 * Math.sin(f * 0.06)} flip />
        {/* scared: deer + fox flee */}
        <g transform={`translate(${-sc * 600} 0)`}><g transform="translate(260 1160) scale(-1 1) translate(-260 -1160)"><Deer x={260} y={1160} s={0.6} walk={sc > 0 ? f * 0.6 : 0} /></g></g>
        <g transform={`translate(${-sc * 500} 0)`}><g transform="translate(120 1250) scale(-1 1) translate(-120 -1250)"><Fox x={120} y={1250} s={0.9} walk={sc > 0 ? f * 0.7 : 0} /></g></g>
        {/* territorial: elephant flares its ears */}
        <Elephant x={700} y={1100} s={0.42} ear={te > 0 ? 1.5 + Math.sin(f * 0.3) * 0.6 : f * 0.05} trunk={te * 0.6} flip />
        {/* hungry: lioness eyes low in the grass at the edge */}
        <TallGrass f={f} y0={1660} n={70} h={220} seed={9} x0={700} x1={1180} c="#7a8a44" />
        <Person {...CAST.listener} x={500} y={1700} h={640} t={f} mood="worried" />
        <Caption x={200} y={1080} text="SCARED" k={ramp(f, cScared, cScared + 8)} c="#9fe8ff" />
        <Caption x={700} y={880} text="TERRITORIAL" k={ramp(f, cTerr, cTerr + 8)} c="#ffb070" />
        <Caption x={900} y={1270} text="NOT INTERESTED" k={ramp(f, cTerr + 14, cTerr + 22)} c="#cfd8e4" size={20} />
        {f > cMeal - 14 ? <g opacity={ramp(f, cMeal - 14, cMeal - 4)}>
          <ellipse cx={880} cy={1720} rx={14} ry={9} fill="#e8b020" /><ellipse cx={930} cy={1720} rx={14} ry={9} fill="#e8b020" />
          <ellipse cx={880} cy={1720} rx={4} ry={8} fill="#120a04" /><ellipse cx={930} cy={1720} rx={4} ry={8} fill="#120a04" />
        </g> : null}
      </g>
    );
  } else {
    // impact: lioness close-up, eyes on us
    const u = ramp(f, t4, dur);
    shot = (
      <g transform={cam(lerp(2.2, 2.6, u), 600, 1150)}>
        <DuskSavanna f={f} y={980} dark={0.45} />
        <Lioness x={420} y={1260} s={0.85} creep={f * 0.04} low={1.2} />
        <TallGrass f={f} y0={1290} n={110} h={140} seed={6} c="#8a6a34" />
      </g>
    );
  }

  const titleK = ramp(f, cCatch - 2, cCatch + 10) * (1 - ramp(f, t1 + 6, t1 + 14));
  const fl = f >= t4 && f < t4 + 8 ? 1 - (f - t4) / 8 : 0;
  const endDark = ramp(f, dur - 14, dur);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><AnimalDefs /></defs>
        {shot}
        <rect x={-600} y={-600} width={2300} height={3200} fill="#05060a" opacity={0.12} />
        <Title k={titleK} text={"NOT EVERY ANIMAL\nIS YOUR FRIEND!"} y={230} size={74} c="#ffd0b0" />
        {tag}
        {fl > 0 ? <rect width={1080} height={1920} fill="#fff" opacity={fl * 0.85} /> : null}
        {endDark > 0 ? <rect width={1080} height={1920} fill="#000" opacity={endDark} /> : null}
        <FilmLook f={f} grain={0.06} />
      </svg>
    </AbsoluteFill>
  );
};
