// "YOU" — the recurring hero: a young adult in an orange hoodie, spiky dark hair, expressive eyes.
// Always drawn in full colour (the only colour in the sepia newsreel world). Feet at (x, y), ~620px tall at s=1.
import React from "react";

export type HeroMood = "neutral" | "sleepy" | "happy" | "ecstatic" | "confused" | "worried" | "shocked" | "determined" | "proud" | "sad";
export const HERO = { skin: "#f2c29b", skinD: "#d9a07a", hair: "#2a1d18", hoodie: "#ff7a2f", hoodieD: "#d65a16", jeans: "#2f4f8f", jeansD: "#233c6e", shoe: "#f4f4f4", ink: "#1b1411", phone: "#1d2433", glow: "#49e8ff", eye: "#ffffff", mouth: "#7a1f1f" };
// the same hero as a white technical line drawing on blueprint blue (Style 06)
export const HERO_BP: typeof HERO = { skin: "#1a4a8f", skinD: "#1a4a8f", hair: "#2a5aa0", hoodie: "#1d5299", hoodieD: "#123f7f", jeans: "#174886", jeansD: "#123f7f", shoe: "#123f7f", ink: "#eef6ff", phone: "#123f7f", glow: "#eef6ff", eye: "#123f7f", mouth: "#123f7f" };

const mkInk = (P: typeof HERO) => ({ stroke: P.ink, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });

const Face: React.FC<{ mood: HeroMood; look?: number; t?: number; P: typeof HERO }> = ({ mood, look = 0, t = 0, P }) => {
  const inkS = mkInk(P);
  const ex = look * 8;
  const blink = Math.floor(t / 70) % 3 === 0 && t % 70 < 4;
  const eye = (x: number) => {
    if (mood === "sleepy" || blink) return <path d={`M${x - 18},-372 Q${x},-362 ${x + 18},-372`} fill="none" {...inkS} strokeWidth={6} />;
    const big = mood === "shocked" || mood === "ecstatic" ? 1.35 : mood === "worried" || mood === "confused" ? 1.1 : 1;
    return (
      <g>
        <ellipse cx={x} cy={-374} rx={17 * big} ry={21 * big} fill={P.eye} stroke={P.ink} strokeWidth={5} />
        <circle cx={x + ex} cy={-372} r={(mood === "shocked" ? 7 : 10) * big} fill={P.ink} />
        <circle cx={x + ex + 4} cy={-377} r={3.5} fill={P.eye} />
        {mood === "ecstatic" ? <path d={`M${x - 8},-378 l8,-8 l8,8 l-8,8 z`} fill="#ffd23f" /> : null}
      </g>
    );
  };
  const brow = (x: number, side: number) => {
    const d = mood === "worried" || mood === "sad" ? `M${x - 20},${-412 + side * 6} L${x + 20},${-412 - side * 6}`
      : mood === "confused" ? (side < 0 ? `M${x - 20},-414 L${x + 20},-406` : `M${x - 20},-420 Q${x},-430 ${x + 20},-418`)
      : mood === "determined" ? `M${x - 20},${-414 - side * 6} L${x + 20},${-414 + side * 6}`
      : mood === "shocked" || mood === "ecstatic" ? `M${x - 20},-424 Q${x},-436 ${x + 20},-424`
      : `M${x - 20},-414 Q${x},-420 ${x + 20},-414`;
    return <path d={d} fill="none" {...inkS} strokeWidth={7} />;
  };
  const mouth = mood === "happy" || mood === "proud" ? <path d="M-26,-326 Q0,-300 26,-326" fill="none" {...inkS} strokeWidth={6} />
    : mood === "ecstatic" ? <path d="M-34,-332 Q0,-280 34,-332 Z" fill={P.mouth} {...inkS} strokeWidth={5} />
    : mood === "shocked" ? <ellipse cx={0} cy={-318} rx={16} ry={22} fill={P.mouth} {...inkS} strokeWidth={5} />
    : mood === "worried" || mood === "sad" ? <path d="M-24,-316 Q0,-334 24,-316" fill="none" {...inkS} strokeWidth={6} />
    : mood === "confused" ? <path d="M-24,-322 Q-8,-330 6,-320 T26,-326" fill="none" {...inkS} strokeWidth={6} />
    : mood === "determined" ? <path d="M-22,-322 H22" {...inkS} strokeWidth={6} />
    : mood === "sleepy" ? <ellipse cx={4} cy={-322} rx={10} ry={7} fill={P.mouth} {...inkS} strokeWidth={4} />
    : <path d="M-18,-324 Q0,-318 18,-324" fill="none" {...inkS} strokeWidth={6} />;
  return (
    <g>
      {eye(-32)}{eye(32)}{brow(-32, -1)}{brow(32, 1)}
      {mouth}
      {mood === "happy" || mood === "ecstatic" || mood === "proud" ? <>
        <ellipse cx={-58} cy={-338} rx={14} ry={9} fill="#ff8a8a" opacity={0.55} />
        <ellipse cx={58} cy={-338} rx={14} ry={9} fill="#ff8a8a" opacity={0.55} />
      </> : null}
      {mood === "worried" || mood === "shocked" ? <path d="M78,-420 q10,18 0,30 q-10,-12 0,-30 z" fill="#8fd6ff" stroke={P.ink} strokeWidth={3} /> : null}
    </g>
  );
};

/**
 * aL/aR: arm angles in degrees from hanging down (positive raises outward). phone: "L" | "R" holds a glowing phone.
 * jump: lifts the whole body (px). lean: rotates the body. look: eyes -1..1.
 */
export type HairStyle = "spiky" | "short" | "bun" | "bald" | "cap" | "long";
/**
 * walk: walk-cycle phase in radians (omit to stand). pal: colour overrides (use for NPCs). hair: hairstyle (NPCs).
 * talk: when true the mouth flaps with t.
 */
export const Hero: React.FC<{ x: number; y: number; s?: number; mood?: HeroMood; aL?: number; aR?: number; phone?: "L" | "R"; jump?: number; lean?: number; look?: number; t?: number; flip?: boolean; sit?: boolean; hold?: React.ReactNode; bp?: boolean; walk?: number; pal?: Partial<typeof HERO>; hair?: HairStyle; talk?: boolean }> = ({ x, y, s = 1, mood = "neutral", aL = 12, aR = 12, phone, jump = 0, lean = 0, look = 0, t = 0, flip, sit, hold, bp, walk, pal, hair = "spiky", talk }) => {
  const P = { ...(bp ? HERO_BP : HERO), ...(pal || {}) };
  const sw = walk === undefined ? 0 : Math.sin(walk);
  const bobW = walk === undefined ? 0 : Math.abs(Math.cos(walk)) * 10;
  if (walk !== undefined) { aL = aL + sw * 22; aR = aR - sw * 22; jump = jump + bobW; }
  if (talk && Math.floor(t / 4) % 2 === 0 && mood !== "shocked" && mood !== "ecstatic") mood = "shocked";
  const inkS = mkInk(P);
  const arm = (side: number, ang: number) => {
    const a = (side * ang * Math.PI) / 180, L1 = 92, L2 = 88;
    const sx = side * 70, sy = -260;
    const ex = sx + Math.sin(a) * L1, ey = sy + Math.cos(a) * L1;
    const hx = ex + Math.sin(a * 1.1) * L2, hy = ey + Math.cos(a * 1.1) * L2;
    return { d: `M${sx},${sy} L${ex.toFixed(1)},${ey.toFixed(1)} L${hx.toFixed(1)},${hy.toFixed(1)}`, hx, hy };
  };
  const L = arm(-1, phone === "L" ? 150 : aL), R = arm(1, phone === "R" ? 150 : aR);
  const ph = phone === "L" ? L : phone === "R" ? R : null;
  return (
    <g transform={`translate(${x} ${y - jump}) scale(${flip ? -s : s} ${s}) rotate(${lean})`}>
      <ellipse cx={0} cy={jump / Math.max(0.3, s) + 4} rx={110} ry={18} fill="#000" opacity={0.25} />
      {/* legs */}
      {sit ? (
        <>
          <path d="M-50,-150 H70 V-110 H-50 Z" fill={P.jeans} {...inkS} />
          <path d="M40,-130 V0 M-20,-130 V0" stroke={P.jeans} strokeWidth={46} strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d={`M-30,-160 L${-36 + sw * 30},${-10 - Math.max(0, sw) * 18}`} stroke={P.ink} strokeWidth={56} strokeLinecap="round" />
          <path d={`M30,-160 L${36 - sw * 30},${-10 - Math.max(0, -sw) * 18}`} stroke={P.ink} strokeWidth={56} strokeLinecap="round" />
          <path d={`M-30,-160 L${-36 + sw * 30},${-10 - Math.max(0, sw) * 18}`} stroke={P.jeans} strokeWidth={42} strokeLinecap="round" />
          <path d={`M30,-160 L${36 - sw * 30},${-10 - Math.max(0, -sw) * 18}`} stroke={P.jeans} strokeWidth={42} strokeLinecap="round" />
          <path d="M-74,6 Q-74,-26 -36,-26 Q-6,-26 -6,6 Z" transform={`translate(${sw * 30} ${-Math.max(0, sw) * 18})`} fill={P.shoe} {...inkS} />
          <path d="M74,6 Q74,-26 36,-26 Q6,-26 6,6 Z" transform={`translate(${-sw * 30} ${-Math.max(0, -sw) * 18})`} fill={P.shoe} {...inkS} />
        </>
      )}
      {/* arms (behind torso) */}
      <path d={L.d} fill="none" stroke={P.ink} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
      <path d={R.d} fill="none" stroke={P.ink} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
      <path d={L.d} fill="none" stroke={P.hoodieD} strokeWidth={33} strokeLinecap="round" strokeLinejoin="round" />
      <path d={R.d} fill="none" stroke={P.hoodieD} strokeWidth={33} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={L.hx} cy={L.hy} r={19} fill={P.skin} {...inkS} strokeWidth={5} />
      <circle cx={R.hx} cy={R.hy} r={19} fill={P.skin} {...inkS} strokeWidth={5} />
      {/* hoodie torso */}
      <path d="M-82,-150 Q-92,-250 -70,-282 Q0,-304 70,-282 Q92,-250 82,-150 Q0,-136 -82,-150 Z" fill={P.hoodie} {...inkS} />
      <path d="M-46,-196 H46 Q48,-160 0,-160 Q-48,-160 -46,-196 Z" fill={P.hoodieD} {...inkS} strokeWidth={5} />
      <path d="M-14,-278 L-18,-226 M14,-278 L18,-226" stroke={P.eye} strokeWidth={6} strokeLinecap="round" />
      <path d="M-56,-290 Q0,-262 56,-290" fill="none" stroke={P.hoodieD} strokeWidth={14} strokeLinecap="round" />
      {/* head */}
      <path d="M-16,-296 V-276 H16 V-296" fill={P.skinD} {...inkS} strokeWidth={5} />
      <ellipse cx={-80} cy={-360} rx={14} ry={20} fill={P.skin} {...inkS} strokeWidth={5} />
      <ellipse cx={80} cy={-360} rx={14} ry={20} fill={P.skin} {...inkS} strokeWidth={5} />
      <ellipse cx={0} cy={-364} rx={80} ry={86} fill={P.skin} {...inkS} />
      {/* spiky hair */}
      {hair === "spiky" ? <path d="M-84,-372 Q-92,-430 -60,-452 L-70,-482 L-30,-464 L-18,-500 L10,-468 L36,-496 L44,-462 L80,-474 L70,-440 Q92,-410 84,-372 Q70,-420 30,-428 Q-20,-436 -50,-420 Q-74,-404 -84,-372 Z" fill={P.hair} {...inkS} />
        : hair === "short" ? <path d="M-84,-370 Q-90,-452 0,-456 Q90,-452 84,-370 Q76,-414 40,-420 Q0,-430 -40,-420 Q-76,-414 -84,-370 Z" fill={P.hair} {...inkS} />
        : hair === "bun" ? <g><circle cx={0} cy={-466} r={34} fill={P.hair} {...inkS} /><path d="M-86,-350 Q-92,-450 0,-454 Q92,-450 86,-350 Q80,-412 40,-422 Q0,-430 -40,-422 Q-80,-412 -86,-350 Z" fill={P.hair} {...inkS} /></g>
        : hair === "long" ? <path d="M-88,-260 Q-100,-452 0,-458 Q100,-452 88,-260 Q70,-300 74,-380 Q40,-424 0,-426 Q-40,-424 -74,-380 Q-70,-300 -88,-260 Z" fill={P.hair} {...inkS} />
        : hair === "cap" ? <g><path d="M-84,-384 Q-84,-462 0,-464 Q84,-462 84,-384 Z" fill={P.hair} {...inkS} /><path d="M20,-392 Q90,-400 124,-384 L84,-378 Z" fill={P.hair} {...inkS} /></g>
        : <path d="M-82,-350 Q-86,-372 -80,-384 M82,-350 Q86,-372 80,-384" fill="none" stroke={P.ink} strokeWidth={10} />}
      <Face mood={mood} look={look} t={t} P={P} />
      {ph ? (
        <g transform={`translate(${ph.hx} ${ph.hy - 34}) rotate(${phone === "L" ? 8 : -8})`}>
          <ellipse cx={0} cy={0} rx={90} ry={110} fill={P.glow} opacity={0.16} />
          <rect x={-30} y={-54} width={60} height={104} rx={10} fill={P.phone} {...inkS} strokeWidth={5} />
          <rect x={-22} y={-44} width={44} height={80} rx={4} fill={P.glow} opacity={0.9} />
        </g>
      ) : null}
      {hold}
    </g>
  );
};
