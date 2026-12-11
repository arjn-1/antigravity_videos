// Ep.16 human figures — realistic proportions (~7.5 heads tall), period clothing of 1890s–1910s India
// and Britain, painterly flat shading (light from the left). Feet at (x, y); h = standing height in px.
// Recurring FICTIONAL characters are in CAST so they look identical in every scene.
import React from "react";
import { D } from "./palette";
import { rng } from "../kit/common";

export type Outfit = "kurta" | "achkan" | "frock" | "dhoti" | "sari" | "soldier" | "worker" | "student" | "modern" | "suitM";
export type HeadWear = "none" | "pagri" | "topi" | "helmet" | "tophat" | "bowler" | "cap" | "veil" | "khakiPagri";
export type Beard = "none" | "mustache" | "full" | "grey" | "greyMustache";
export type PersonProps = {
  x: number; y: number; h?: number; outfit?: Outfit; skin?: string; hair?: string; head?: HeadWear; headC?: string;
  beard?: Beard; c?: string; c2?: string; facing?: number; aL?: number; aR?: number; eL?: number; eR?: number;
  walk?: number; talk?: boolean; t?: number; specs?: boolean; hold?: "paper" | "book" | "none" | "tool" | "bowl"; lod?: "near" | "far";
  flip?: boolean; op?: number; mood?: "neutral" | "smile" | "worried" | "stern";
  /** evolved gill slits on both sides of the neck, behind the jaw: 0 closed … 1 open */
  gills?: number;
  /** long hair falling to the shoulders */
  hairLong?: boolean;
};

export const SKIN = ["#8a5a3a", "#9a6a46", "#7a4e30", "#a87650", "#6a4228", "#b8865a"];
export const BRIT_SKIN = "#e8c4a4";

const darken = (hex: string, k = 0.75) => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k), g = Math.round(((n >> 8) & 255) * k), b = Math.round((n & 255) * k);
  return `rgb(${r},${g},${b})`;
};

const Arm: React.FC<{ sx: number; sy: number; ang: number; bend: number; side: 1 | -1; sleeve: string; skin: string; sleeveTo?: number; w?: number; hold?: string }> = ({ sx, sy, ang, bend, side, sleeve, skin, sleeveTo = 1, w = 34, hold }) => {
  const a1 = ((side * ang) * Math.PI) / 180;
  const ex = sx + Math.sin(a1) * 135, ey = sy + Math.cos(a1) * 135;
  const a2 = a1 + ((side * bend) * Math.PI) / 180;
  const hx = ex + Math.sin(a2) * 125, hy = ey + Math.cos(a2) * 125;
  const ux = sx + (hx - sx) * 1, uy = sy + (hy - sy) * 1;
  void ux; void uy;
  return (
    <g>
      <path d={`M${sx},${sy} L${ex},${ey}`} stroke={sleeve} strokeWidth={w} strokeLinecap="round" />
      {sleeveTo >= 1 ? <path d={`M${ex},${ey} L${ex + (hx - ex) * 0.82},${ey + (hy - ey) * 0.82}`} stroke={sleeve} strokeWidth={w * 0.85} strokeLinecap="round" />
        : <path d={`M${ex},${ey} L${ex + (hx - ex) * 0.82},${ey + (hy - ey) * 0.82}`} stroke={skin} strokeWidth={w * 0.62} strokeLinecap="round" />}
      <ellipse cx={hx} cy={hy} rx={15} ry={19} fill={skin} />
      {hold === "paper" ? <rect x={hx - 30} y={hy - 50} width={60} height={78} fill={D.paper} stroke={D.paperD} strokeWidth={2} transform={`rotate(${-side * 10} ${hx} ${hy})`} /> : null}
      {hold === "book" ? <rect x={hx - 26} y={hy - 34} width={52} height={64} rx={3} fill={D.maroon} transform={`rotate(${-side * 8} ${hx} ${hy})`} /> : null}
      {hold === "tool" ? <path d={`M${hx},${hy} l${side * 40},-70`} stroke={D.iron} strokeWidth={8} strokeLinecap="round" /> : null}
      {hold === "bowl" ? <path d={`M${hx - 34},${hy - 6} q34,40 68,0 Z`} fill={D.brass} /> : null}
    </g>
  );
};

const Face: React.FC<{ skin: string; hair: string; beard: Beard; facing: number; talk: boolean; t: number; specs?: boolean; mood: string; head: HeadWear }> = ({ skin, hair, beard, facing, talk, t, specs, mood, head }) => {
  const fx = facing * 14;
  const open = talk && Math.floor(t / 4) % 2 === 0;
  const beardC = beard === "grey" || beard === "greyMustache" ? "#cfcac0" : hair;
  return (
    <g>
      {/* hair back */}
      {head === "none" || head === "cap" || head === "topi" ? <path d="M-50,-690 Q-56,-752 0,-756 Q56,-752 50,-690 Q40,-728 0,-730 Q-40,-728 -50,-690 Z" fill={hair} /> : null}
      <ellipse cx={0} cy={-690} rx={46} ry={56} fill={skin} />
      <path d={`M${-46 + 4},-690 Q-46,-640 -10,-636`} fill="none" stroke={darken(skin, 0.85)} strokeWidth={10} opacity={0.0} />
      {/* shadow side */}
      <path d="M8,-744 Q50,-730 46,-690 Q44,-650 10,-636 Q30,-690 8,-744 Z" fill="#000" opacity={0.14} />
      <ellipse cx={-44 + fx * 0.2} cy={-686} rx={8} ry={13} fill={darken(skin, 0.9)} />
      <ellipse cx={44 + fx * 0.2} cy={-686} rx={8} ry={13} fill={darken(skin, 0.8)} />
      {/* brows, eyes, nose, mouth */}
      <path d={`M${-26 + fx},${mood === "worried" ? -712 : -716} l18,${mood === "worried" ? -4 : mood === "stern" ? 3 : 0}`} stroke={hair === "#d8d2c8" ? "#9a948a" : darken(hair, 0.9)} strokeWidth={5} strokeLinecap="round" />
      <path d={`M${8 + fx},${mood === "stern" ? -713 : -716} l18,${mood === "worried" ? 4 : 0}`} stroke={hair === "#d8d2c8" ? "#9a948a" : darken(hair, 0.9)} strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={-17 + fx} cy={-700} rx={5} ry={4} fill="#1b1410" />
      <ellipse cx={17 + fx} cy={-700} rx={5} ry={4} fill="#1b1410" />
      {specs ? <g fill="none" stroke="#c9b27a" strokeWidth={3}><circle cx={-17 + fx} cy={-700} r={13} /><circle cx={17 + fx} cy={-700} r={13} /><path d={`M${-4 + fx},-701 h8`} /></g> : null}
      <path d={`M${2 + fx * 1.2},-698 q${6 + facing * 4},18 ${-4},24`} fill="none" stroke={darken(skin, 0.7)} strokeWidth={4} strokeLinecap="round" />
      {beard === "full" || beard === "grey" ? <path d={`M-42,-680 Q-44,-610 0,-600 Q44,-610 42,-680 Q30,-650 0,-648 Q-30,-650 -42,-680 Z`} fill={beardC} /> : null}
      {beard !== "none" ? <path d={`M${-22 + fx},-664 Q${fx},-676 ${22 + fx},-664 Q${fx},-668 ${-22 + fx},-664 Z`} fill={beardC} stroke={beardC} strokeWidth={6} strokeLinejoin="round" /> : null}
      {beard === "full" || beard === "grey" ? null : (
        open ? <ellipse cx={fx} cy={-652} rx={9} ry={6} fill="#3a1a14" />
          : <path d={`M${-10 + fx},-652 q10,${mood === "smile" ? 7 : mood === "worried" ? -3 : 2} 20,0`} fill="none" stroke="#5a2a20" strokeWidth={4} strokeLinecap="round" />
      )}
      {(beard === "full" || beard === "grey") && open ? <ellipse cx={fx} cy={-650} rx={8} ry={4} fill="#3a1a14" /> : null}
    </g>
  );
};

const HeadGear: React.FC<{ head: HeadWear; c: string }> = ({ head, c }) => {
  switch (head) {
    case "pagri": case "khakiPagri":
      return <g>
        <path d="M-54,-712 Q-60,-772 0,-780 Q60,-772 54,-712 Q30,-728 0,-728 Q-30,-728 -54,-712 Z" fill={c} />
        <path d="M-52,-724 Q0,-760 52,-736 M-50,-746 Q0,-778 50,-752" fill="none" stroke={darken(c, 0.8)} strokeWidth={5} />
        <path d="M20,-770 Q40,-790 34,-806" stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" />
      </g>;
    case "topi": return <path d="M-46,-730 L-40,-770 Q0,-778 40,-770 L46,-730 Q0,-738 -46,-730 Z" fill={c} />;
    case "cap": return <path d="M-48,-728 Q-46,-774 0,-778 Q46,-774 48,-728 Q0,-736 -48,-728 Z M30,-732 q36,-2 46,10 l-40,0 Z" fill={c} />;
    case "helmet": return <g><ellipse cx={0} cy={-730} rx={78} ry={16} fill={c} /><path d="M-52,-732 Q-50,-800 0,-806 Q50,-800 52,-732 Z" fill={c} /><path d="M-52,-740 Q0,-752 52,-740" stroke={darken(c, 0.8)} strokeWidth={6} fill="none" /></g>;
    case "tophat": return <g><ellipse cx={0} cy={-734} rx={68} ry={12} fill={c} /><rect x={-42} y={-840} width={84} height={108} rx={6} fill={c} /><rect x={-42} y={-760} width={84} height={14} fill={darken(c, 0.6)} /></g>;
    case "bowler": return <g><ellipse cx={0} cy={-734} rx={64} ry={12} fill={c} /><path d="M-44,-734 Q-46,-800 0,-804 Q46,-800 44,-734 Z" fill={c} /></g>;
    case "veil": return <path d="M-60,-620 Q-70,-770 0,-780 Q70,-770 60,-620 Q50,-690 46,-700 Q40,-736 0,-740 Q-40,-736 -46,-700 Q-50,-690 -60,-620 Z" fill={c} />;
    default: return null;
  }
};

export const Person: React.FC<PersonProps> = (p) => {
  const {
    x, y, h = 420, outfit = "kurta", skin = SKIN[0], hair = "#1b1410", head = "none", headC = D.cotton, beard = "none",
    c = D.cotton, c2 = D.cotton, facing = 0, aL = 8, aR = 8, eL = 8, eR = 8, walk, talk = false, t = 0, specs, hold = "none",
    lod = "near", flip, op = 1, mood = "neutral", gills, hairLong,
  } = p;
  const s = h / 790;
  const sw = walk === undefined ? 0 : Math.sin(walk);
  const bob = walk === undefined ? 0 : Math.abs(Math.cos(walk)) * 6;
  const aLL = aL + sw * 16, aRR = aR - sw * 16;
  const legL = sw * 18, legR = -sw * 18;
  if (lod === "far") {
    // cheap silhouette for distant crowds
    const long = outfit === "kurta" || outfit === "achkan" || outfit === "sari" || outfit === "dhoti";
    return (
      <g transform={`translate(${x} ${y - bob * s}) scale(${s})`} opacity={op}>
        <path d={`M-22,0 L${-20 + legL},-360 M22,0 L${20 + legR},-360`} stroke={outfit === "dhoti" ? skin : c2} strokeWidth={34} strokeLinecap="round" />
        <path d={`M-70,-600 Q-80,-470 ${long ? -66 : -56},${long ? -200 : -360} L${long ? 66 : 56},${long ? -200 : -360} Q80,-470 70,-600 Q0,-630 -70,-600 Z`} fill={c} />
        <path d={`M-70,-596 L${-84 - aLL},-330 M70,-596 L${84 + aRR},-330`} stroke={c} strokeWidth={30} strokeLinecap="round" />
        <ellipse cx={0} cy={-690} rx={44} ry={54} fill={skin} />
        <HeadGear head={head} c={headC} />
      </g>
    );
  }
  const shoe = outfit === "dhoti" || outfit === "worker" ? skin : "#2a1d14";
  const legC = outfit === "dhoti" || outfit === "worker" ? D.cotton : c2;
  const shinC = outfit === "dhoti" || outfit === "worker" ? skin : outfit === "soldier" ? D.khaki : legC;
  const isLong = outfit === "kurta" || outfit === "achkan" || outfit === "student";
  const hem = outfit === "achkan" ? -230 : outfit === "kurta" || outfit === "student" ? -250 : outfit === "frock" ? -300 : outfit === "sari" ? -20 : outfit === "dhoti" ? -380 : -380;
  const sleeve = outfit === "dhoti" || outfit === "worker" ? skin : c;
  return (
    <g transform={`translate(${x} ${y - bob * s}) scale(${flip ? -s : s} ${s})`} opacity={op}>
      {/* ground shadow */}
      <ellipse cx={30} cy={2} rx={110} ry={16} fill="#000" opacity={0.22} />
      {/* legs */}
      {outfit !== "sari" ? <g>
        {[[-26, legL], [26, legR]].map(([lx, sx], i) => (
          <g key={i}>
            <path d={`M${lx},-380 L${lx + sx * 0.5},-190`} stroke={legC} strokeWidth={outfit === "dhoti" ? 70 : 46} strokeLinecap="round" />
            <path d={`M${lx + sx * 0.5},-190 L${lx + sx},-24`} stroke={shinC} strokeWidth={outfit === "dhoti" || outfit === "worker" ? 30 : 40} strokeLinecap="round" />
            {outfit === "soldier" ? [0, 1, 2, 3].map((k) => <path key={k} d={`M${lx + sx * 0.6 - 20},${-160 + k * 34} l40,-10`} stroke={darken(D.khaki, 0.8)} strokeWidth={4} />) : null}
            <path d={`M${lx + sx - 26},0 Q${lx + sx - 26},-30 ${lx + sx},-30 Q${lx + sx + 40},-30 ${lx + sx + 44},0 Z`} fill={shoe} />
          </g>
        ))}
        {outfit === "dhoti" || outfit === "worker" ? <path d={`M-74,-400 L-60,${outfit === "worker" ? -230 : -150} Q0,${outfit === "worker" ? -210 : -120} 60,${outfit === "worker" ? -230 : -150} L74,-400 Z`} fill={D.cotton} /> : null}
      </g> : (
        <g>
          <path d={`M-80,-420 Q-100,-200 -110,-6 Q0,10 110,-6 Q100,-200 80,-420 Z`} fill={c} />
          <path d="M-100,-80 Q0,-60 104,-80 L108,-6 Q0,10 -110,-6 Z" fill={c2} />
          <path d="M-30,-420 Q-10,-200 -20,-6" stroke={darken(c, 0.8)} strokeWidth={5} fill="none" />
          <path d="M10,-420 Q30,-220 40,-6" stroke={darken(c, 0.8)} strokeWidth={5} fill="none" />
          <path d="M-40,0 q-30,-24 0,-26 h30 v26 Z" fill={skin} />
        </g>
      )}
      {/* torso garment */}
      {outfit === "sari" ? (
        <g>
          <path d="M-62,-606 Q-74,-500 -70,-420 L70,-420 Q74,-500 62,-606 Q0,-630 -62,-606 Z" fill={c2} />
          <path d="M-70,-470 Q0,-450 70,-470 L70,-420 L-70,-420 Z" fill={skin} opacity={0.9} />
          <path d="M40,-612 Q-40,-520 -80,-380 L-40,-380 Q0,-500 70,-590 Z" fill={c} />
        </g>
      ) : (
        <g>
          <path d={`M-74,-604 Q-84,-500 ${isLong ? -78 : -64},${isLong ? hem : -380} L${isLong ? 78 : 64},${isLong ? hem : -380} Q84,-500 74,-604 Q0,-632 -74,-604 Z`} fill={outfit === "dhoti" ? D.cotton : c} />
          {outfit === "frock" ? <g>
            <path d="M-74,-604 Q-80,-460 -70,-300 L-14,-300 L-10,-600 Z" fill={c} />
            <path d="M74,-604 Q80,-460 70,-300 L14,-300 L10,-600 Z" fill={c} />
            <path d="M-26,-610 L0,-520 L26,-610 Z" fill={D.cotton} />
            <path d="M-18,-560 L0,-430 L18,-560 Z" fill={c2} />
          </g> : null}
          {outfit === "achkan" ? <g>
            <path d="M0,-620 V-240" stroke={darken(c, 0.7)} strokeWidth={4} />
            {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={6} cy={-590 + k * 40} r={5} fill={D.brass} />)}
            <rect x={-26} y={-628} width={52} height={22} rx={6} fill={c} stroke={darken(c, 0.7)} strokeWidth={3} />
          </g> : null}
          {outfit === "kurta" || outfit === "student" ? <path d="M0,-618 V-520" stroke={darken(c, 0.82)} strokeWidth={4} /> : null}
          {outfit === "student" ? <path d="M-74,-600 Q-20,-500 60,-380 L74,-420 Q20,-520 -40,-610 Z" fill={c2} /> : null}
          {outfit === "soldier" ? <g>
            <rect x={-70} y={-430} width={140} height={22} fill="#6a4a2a" />
            <rect x={-60} y={-560} width={44} height={34} rx={4} fill={darken(c, 0.88)} />
            <rect x={16} y={-560} width={44} height={34} rx={4} fill={darken(c, 0.88)} />
            <path d="M-70,-600 L60,-420" stroke="#6a4a2a" strokeWidth={10} />
          </g> : null}
          {outfit === "dhoti" ? <path d="M-74,-600 Q-10,-520 60,-400 L74,-430 Q10,-540 -50,-612 Z" fill={c} /> : null}
          {outfit === "modern" || outfit === "suitM" ? <g>
            <path d="M-22,-614 L0,-570 L22,-614 Z" fill={outfit === "suitM" ? D.cotton : darken(c, 0.85)} />
            {outfit === "suitM" ? <path d="M-6,-580 L0,-460 L6,-580 Z" fill={D.maroon} /> : null}
          </g> : null}
          {/* shadow side of the torso */}
          <path d={`M10,-626 Q84,-600 ${isLong ? 78 : 64},${isLong ? hem : -380} L20,${isLong ? hem : -380} Q40,-500 10,-626 Z`} fill="#000" opacity={0.15} />
        </g>
      )}
      {/* neck */}
      <rect x={-17} y={-646} width={34} height={36} fill={skin} />
      <rect x={-17} y={-646} width={14} height={36} fill="#000" opacity={0.0} />
      {/* arms */}
      <Arm sx={-70} sy={-596} ang={-aLL} bend={-eL} side={1} sleeve={sleeve} skin={skin} sleeveTo={outfit === "dhoti" || outfit === "worker" ? 0 : 1} hold={hold !== "none" && aL > 30 ? hold : undefined} />
      <Arm sx={70} sy={-596} ang={aRR} bend={eR} side={1} sleeve={sleeve} skin={skin} sleeveTo={outfit === "dhoti" || outfit === "worker" ? 0 : 1} hold={hold !== "none" && aL <= 30 ? hold : undefined} />
      {hairLong ? <path d="M-60,-700 Q-74,-600 -70,-520 Q-40,-540 -30,-560 L30,-560 Q40,-540 70,-520 Q74,-600 60,-700 Q52,-768 0,-770 Q-52,-768 -60,-700 Z" fill={hair} /> : null}
      <Face skin={skin} hair={hair} beard={beard} facing={facing} talk={talk} t={t} specs={specs} mood={mood} head={head} />
      {hairLong ? <path d={`M-50,-712 Q-46,-762 0,-764 Q50,-762 52,-708 Q30,-736 ${8 + facing * 10},-738 Q-20,-728 -50,-712 Z`} fill={hair} /> : null}
      {gills !== undefined ? <g>
        {[-1, 1].map((sd) => [0, 1, 2].map((k) => (
          <path key={`${sd}${k}`} d={`M${sd * (30 - k * 3)},${-664 + k * 13} q${sd * 14},${4 + gills * 4} ${sd * 2},${12}`} fill={gills > 0.15 ? "#7a2a3a" : "none"}
            stroke={darken(skin, 0.6)} strokeWidth={3 + gills * 2} strokeLinecap="round" />
        )))}
      </g> : null}
      <HeadGear head={head} c={headC} />
    </g>
  );
};

/** The recurring FICTIONAL cast (identical in every scene). Spread into <Person {...CAST.premier} x y h />. */
export const CAST = {
  // the fictional first Premier of self-governing India (dramatisation)
  premier: { outfit: "achkan", skin: "#8a5a3a", hair: "#d8d2c8", head: "pagri", headC: "#f2ede2", beard: "grey", c: "#23211f", c2: "#efe8da", specs: true } as Partial<PersonProps>,
  // a young (fictional) engineer
  engineer: { outfit: "kurta", skin: "#9a6a46", hair: "#1b1410", head: "topi", headC: "#3a3a46", beard: "mustache", c: "#e2d6bc", c2: "#efe8da" } as Partial<PersonProps>,
  // a (fictional) Deccan farmer
  farmer: { outfit: "dhoti", skin: "#6a4228", hair: "#3a3a3a", head: "pagri", headC: "#a8503a", beard: "greyMustache", c: "#c9b28a" } as Partial<PersonProps>,
  // a (fictional) schoolteacher
  teacher: { outfit: "sari", skin: "#9a6a46", hair: "#1b1410", head: "none", c: "#2f3f6a", c2: "#d98a2a" } as Partial<PersonProps>,
  // a (fictional) British official
  official: { outfit: "frock", skin: BRIT_SKIN, hair: "#8a7a6a", head: "none", beard: "greyMustache", c: "#23262e", c2: "#6a6458" } as Partial<PersonProps>,
  // Ep.33: Ethan (dark navy jacket, charcoal tee, dark jeans, messy dark-brown hair) and Maya (beige jacket, white top, blue jeans, shoulder-length dark hair).
  ethan: { outfit: "modern", skin: "#b9805c", hair: "#3a2416", head: "none", beard: "none", c: "#1d2a44", c2: "#2a3448" } as Partial<PersonProps>,
  maya: { outfit: "modern", skin: "#c48e6a", hair: "#21150e", head: "none", beard: "none", hairLong: true, c: "#d8c4a4", c2: "#4a6a9a" } as Partial<PersonProps>,
  // Ep.31 main character: a young man in a maroon hoodie, beige chinos, short black hair.
  foresight: { outfit: "modern", skin: "#9a6a46", hair: "#120c08", head: "none", beard: "none", c: "#7a2a3a", c2: "#c8b48a" } as Partial<PersonProps>,
  // Ep.30 main character: a young woman with a dark bob, teal knit sweater, charcoal trousers.
  mind: { outfit: "modern", skin: "#a87650", hair: "#4a2a1a", head: "none", beard: "none", hairLong: true, c: "#1e6a6a", c2: "#2a2c32" } as Partial<PersonProps>,
  // Ep.29 main character: a young man in a slate-blue bomber jacket, black trousers, short dark hair.
  phaser: { outfit: "modern", skin: "#c89068", hair: "#1a120c", head: "none", beard: "none", c: "#3e5068", c2: "#1a1a1e" } as Partial<PersonProps>,
  // Ep.28 main character: a young woman in a burgundy raincoat, dark jeans, long dark hair.
  still: { outfit: "modern", skin: "#b07a56", hair: "#16100c", head: "none", beard: "none", hairLong: true, c: "#7a1e2a", c2: "#2a3040" } as Partial<PersonProps>,
  // Ep.27 main character: a young man in a white tech jacket with orange accents, charcoal trousers, curly black hair.
  maker: { outfit: "modern", skin: "#9a6a46", hair: "#120c08", head: "none", beard: "none", c: "#e8e6e0", c2: "#2e3036" } as Partial<PersonProps>,
  // Ep.26 main character: a young woman in an olive field jacket, black trousers, long dark hair.
  iron: { outfit: "modern", skin: "#c08a64", hair: "#2a1a10", head: "none", beard: "none", hairLong: true, c: "#5a6a3a", c2: "#1e1e22" } as Partial<PersonProps>,
  // Ep.25 main character: a young man in a navy hoodie, grey trousers, short black hair, short beard.
  volt: { outfit: "modern", skin: "#b07a56", hair: "#141010", head: "none", beard: "full", c: "#1e2a44", c2: "#4a4e56" } as Partial<PersonProps>,
  // Ep.24 main character: a young woman in a red jacket over a white top, dark grey trousers, dark hair in a ponytail-length bob.
  shifter: { outfit: "modern", skin: "#b07a56", hair: "#1e140e", head: "none", beard: "none", hairLong: true, c: "#b8322a", c2: "#34363c" } as Partial<PersonProps>,
  // Ep.23 main character: a young man in a mustard-yellow overshirt, denim-blue trousers, short dark hair, light stubble-free.
  listener: { outfit: "modern", skin: "#8a5a3a", hair: "#1a120c", head: "none", beard: "none", c: "#c8962e", c2: "#2e4a6a" } as Partial<PersonProps>,
  // Ep.22 main character: a young woman in a dark teal jacket over a charcoal top, black trousers, long dark hair.
  seer: { outfit: "modern", skin: "#9a6a46", hair: "#14100c", head: "none", beard: "none", hairLong: true, c: "#1f4a52", c2: "#2a2a30" } as Partial<PersonProps>,
  // Ep.21 main character: an explorer in a light grey expedition shirt with an orange collar, olive trousers,
  // short dark hair and a short beard — same look in desert, blizzard, lava field and lab.
  thermo: { outfit: "modern", skin: "#a87650", hair: "#1e1410", head: "none", beard: "mustache", c: "#8a8f96", c2: "#4a5038" } as Partial<PersonProps>,
  // Ep.20 main character: forever 25 — a young man, short dark hair, light stubble-free face. Clothes change with
  // the decades (pass c/c2 per era) but face, skin and hair never change.
  ageless: { outfit: "modern", skin: "#b8865a", hair: "#241812", head: "none", beard: "none", c: "#3a4a6a", c2: "#2a2e38" } as Partial<PersonProps>,
  // Ep.19 main character: a young woman, long dark hair, rust jacket over a cream top, dark jeans
  memo: { outfit: "modern", skin: "#9a6a46", hair: "#1e1410", head: "none", beard: "none", c: "#a8483a", c2: "#26324a", hairLong: true } as Partial<PersonProps>,
  // Ep.18 main character: young explorer in a simple dark-teal dive suit with orange seams
  explorer: { outfit: "modern", skin: "#a87650", hair: "#2a1a10", head: "none", beard: "none", c: "#1d4a5a", c2: "#183844" } as Partial<PersonProps>,
  // Ep.17 main character (fictional): a young man in a teal shirt and dark jeans
  hero: { outfit: "modern", skin: "#9a6a46", hair: "#1b1410", head: "none", beard: "none", c: "#2f7f8f", c2: "#2b3a55" } as Partial<PersonProps>,
  soldier: { outfit: "soldier", skin: "#7a4e30", hair: "#1b1410", head: "khakiPagri", headC: "#a8946a", beard: "full", c: "#a8946a", c2: "#a8946a" } as Partial<PersonProps>,
};

const OUTFITS: Outfit[] = ["kurta", "kurta", "dhoti", "sari", "achkan", "worker", "student"];
const OUTFITS_MODERN: Outfit[] = ["modern", "modern", "modern", "suitM", "sari", "modern", "suitM"];
const CLOTH_MODERN = ["#2f3f6a", "#8a2a3a", "#e8e2d6", "#3a3a3a", "#c98a2a", "#4a7a6a", "#6a4a8a", "#d9d2c4", "#2a5a8a"];
const CLOTH = [D.cotton, D.khadi, D.saffron, D.indigo, D.maroon, D.ochre, "#7a8a5a", "#e8dcc4", "#5a4a6a"];
const HEADS: HeadWear[] = ["pagri", "pagri", "topi", "none", "cap", "veil"];

/** Procedural crowd. Rows go back in depth (smaller, hazier). walk: phase or undefined. */
export const Crowd: React.FC<{ x: number; y: number; w: number; n?: number; rows?: number; h?: number; seed?: number; f?: number; walk?: boolean; haze?: string; lodNear?: boolean; face?: number; gesture?: boolean; modern?: boolean }> = ({ x, y, w, n = 30, rows = 3, h = 260, seed = 1, f = 0, walk, haze = D.haze, lodNear = false, face = 0, gesture, modern }) => {
  const r = rng(seed);
  const people: React.ReactNode[] = [];
  for (let row = rows - 1; row >= 0; row--) {
    const k = 1 - row * 0.22;
    const per = Math.ceil(n / rows);
    for (let i = 0; i < per; i++) {
      const px = x + (i + r() * 0.8) * (w / per);
      const py = y - row * h * 0.16;
      const outfit = (modern ? OUTFITS_MODERN : OUTFITS)[Math.floor(r() * 7)];
      const head = modern ? (r() < 0.12 ? "cap" : "none") : outfit === "sari" ? (r() < 0.5 ? "veil" : "none") : HEADS[Math.floor(r() * 5)];
      const CL = modern ? CLOTH_MODERN : CLOTH;
      const wph = walk ? f * 0.18 + r() * 6 : undefined;
      const g = gesture && r() < 0.25 ? 60 + Math.sin(f * 0.1 + i) * 30 : 6 + r() * 10;
      people.push(
        <Person key={`${row}-${i}`} x={px + (walk ? ((f * (r() < 0.5 ? 0.6 : -0.6)) % 200) : 0)} y={py} h={h * k * (0.9 + r() * 0.15)} outfit={outfit} head={head as HeadWear}
          headC={CL[Math.floor(r() * CL.length)]} c={CL[Math.floor(r() * CL.length)]} c2={modern ? (r() < 0.6 ? "#2b3a55" : "#3a3a3a") : r() < 0.5 ? D.cotton : D.khadi}
          skin={SKIN[Math.floor(r() * SKIN.length)]} beard={r() < 0.4 ? "mustache" : r() < 0.15 ? "full" : "none"} facing={face + (r() - 0.5) * 0.6}
          walk={wph} aR={g} lod={lodNear && row === 0 ? "near" : "far"} t={f + i * 3} />
      );
    }
    if (row > 0) people.push(<rect key={`hz${row}`} x={x - 200} y={py0(y, row, h) - h * 1.2} width={w + 400} height={h * 1.3} fill={haze} opacity={0.12} />);
  }
  return <g>{people}</g>;
};
const py0 = (y: number, row: number, h: number) => y - row * h * 0.16;
