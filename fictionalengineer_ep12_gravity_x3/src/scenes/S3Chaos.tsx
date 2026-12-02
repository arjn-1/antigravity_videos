// S3 — The world goes into chaos (Newsreel). A BREAKING NEWS slam, an anchor at the desk, then quick
// sepia cuts: cars that can barely accelerate, a plane that can't make enough lift, birds sinking out of
// the sky, and a crowded city under emergency announcements — with Sam (the only colour) on his knees.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { inOut, lerp, outCubic, ramp, rnd, shotAt } from "../film/common";
import { Headline, NR, NewsCar, NewsFrame, NewsPerson, NewsPlane, NewsWipe, Skyline } from "../film/news";
import { wcue } from "../timing";

const ORANGE = "#ff7a1f";

// A person bent over / sinking to their knees. k: 0 upright .. 1 on knees.
const Struggler: React.FC<{ x: number; y: number; s?: number; k: number; seed?: number; fall?: number }> = ({ x, y, s = 1, k, seed = 0, fall = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${fall * 80}) translate(${-x} ${-y})`}>
    <g transform={`translate(${x} ${y}) scale(1 ${1 - k * 0.32}) translate(${-x} ${-y}) rotate(${k * 18} ${x} ${y - 200 * s})`}>
      <NewsPerson x={x} y={y} s={s} seed={seed} />
    </g>
  </g>
);

// Sam in the newsreel: sepia, but his shirt stays orange.
const SamNews: React.FC<{ x: number; y: number; s?: number; k: number; f: number }> = ({ x, y, s = 1, k, f }) => {
  const arm = Math.sin(f * 0.3) * 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) scale(1 ${1 - k * 0.3})`}>
      <rect x={-34} y={-150} width={28} height={150} fill={NR.dark} />
      <rect x={6} y={-150} width={28} height={150} fill={NR.dark} />
      <g transform={`rotate(${k * 22} 0 -150)`}>
        <path d="M-56,-330 Q0,-350 56,-330 L56,-140 L-56,-140 Z" fill={ORANGE} stroke={NR.ink} strokeWidth={5} />
        <path d={`M-52,-320 L-80,${-200 + arm}`} stroke={ORANGE} strokeWidth={26} strokeLinecap="round" />
        <path d={`M52,-320 L84,${-200 - arm}`} stroke={ORANGE} strokeWidth={26} strokeLinecap="round" />
        <circle cx={-82} cy={-196 + arm} r={14} fill="#c9a98a" stroke={NR.ink} strokeWidth={3} />
        <circle cx={86} cy={-196 - arm} r={14} fill="#c9a98a" stroke={NR.ink} strokeWidth={3} />
        <circle cy={-385} r={48} fill="#c9a98a" stroke={NR.ink} strokeWidth={5} />
        <path d="M-48,-392 Q-44,-444 0,-442 Q46,-444 48,-392 Q20,-420 -48,-392 Z" fill="#3a2414" />
        <circle cx={-15} cy={-388} r={6} fill={NR.ink} /><circle cx={15} cy={-388} r={6} fill={NR.ink} />
        <path d="M-12,-358 Q0,-370 12,-358" stroke={NR.ink} strokeWidth={5} fill="none" />
        {[0, 1].map((i) => <path key={i} d={`M${-70 + i * 140},-440 l${i ? 14 : -14},-26`} stroke={NR.cream} strokeWidth={5} />)}
      </g>
    </g>
  );
};

// A sepia bird; flap 0..1 phase, struggle makes the wings beat frantically.
const Bird: React.FC<{ x: number; y: number; s?: number; flap: number; rot?: number }> = ({ x, y, s = 1, flap, rot = 0 }) => {
  const w = Math.sin(flap * Math.PI * 2) * 34;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={40} ry={18} fill={NR.mid} stroke={NR.ink} strokeWidth={4} />
      <circle cx={36} cy={-10} r={14} fill={NR.mid} stroke={NR.ink} strokeWidth={4} />
      <path d="M48,-12 L64,-6 L48,-2 Z" fill={NR.light} stroke={NR.ink} strokeWidth={3} />
      <path d={`M-6,-6 Q-30,${-30 - w} -70,${-10 - w * 1.6}`} stroke={NR.dark} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M6,-6 Q20,${-34 - w} 0,${-30 - w * 1.8}`} stroke={NR.mid} strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M-40,0 L-64,10 L-60,-4 Z" fill={NR.dark} />
      <circle cx={40} cy={-13} r={3} fill={NR.cream} />
    </g>
  );
};

// Big newsreel force arrow with a label (cream with ink outline).
const ForceArrow: React.FC<{ x: number; y: number; len: number; up?: boolean; label: string; k: number; dark?: boolean }> = ({ x, y, len, up, label, k, dark }) => {
  if (k <= 0) return null;
  const L = len * k, dir = up ? -1 : 1;
  const fill = dark ? NR.ink : NR.cream, ink = dark ? NR.cream : NR.ink;
  return (
    <g>
      <path d={`M${x - 22},${y} V${y + dir * (L - 50)} H${x - 50} L${x},${y + dir * L} L${x + 50},${y + dir * (L - 50)} H${x + 22} V${y} Z`} fill={fill} stroke={ink} strokeWidth={6} strokeLinejoin="round" />
      <text x={x + 70} y={y + dir * L * 0.55} fontFamily="Anton" fontSize={58} fill={NR.cream} stroke={NR.ink} strokeWidth={8} paintOrder="stroke">{label}</text>
    </g>
  );
};

export const S3Chaos: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S3");
  const cTripled = c(7, 7), cCars = c(8, 0), cStr = c(8, 2), cAir = c(9, 0), cFly = c(9, 6), cBirds = c(10, 1), cAirW = c(10, 5), cSer = c(10, 9);
  const SHOTS = [
    { a: 0, k: "anchor" }, { a: cCars - 6, k: "cars" }, { a: cAir - 6, k: "plane" }, { a: cBirds - 8, k: "birds" }, { a: cSer - 14, k: "city" },
  ];
  const { shot, age } = shotAt(f, SHOTS);
  const talking = f < cTripled + 12;
  const mouth = talking ? 4 + Math.abs(Math.sin(f * 0.9)) * 18 * (rnd(Math.floor(f / 3)) > 0.25 ? 1 : 0.2) : 4;

  let world: React.ReactNode = null, hero: React.ReactNode = null, over: React.ReactNode = null, sc = 1, cx = 540, cy = 860;
  if (shot.k === "anchor") {
    sc = 1.0 + age * 0.0015;
    world = (
      <g>
        <rect width={1080} height={1920} fill={NR.dark} />
        {/* studio screen behind: the globe at 3G */}
        <rect x={560} y={500} width={430} height={330} fill={NR.black} stroke={NR.light} strokeWidth={8} />
        <circle cx={775} cy={665} r={120} fill={NR.mid} stroke={NR.light} strokeWidth={6} />
        <path d="M690,620 q40,-30 80,0 t70,10 M700,700 q50,30 120,-10" stroke={NR.light} strokeWidth={8} fill="none" />
        <text x={775} y={690} textAnchor="middle" fontFamily="Anton" fontSize={86} fill={NR.cream} opacity={0.75 + 0.25 * Math.sin(f * 0.4)}>3G</text>
        <rect x={90} y={500} width={180} height={60} fill={NR.cream} />
        <text x={180} y={545} textAnchor="middle" fontFamily="Anton" fontSize={44} fill={NR.ink}>LIVE</text>
        <circle cx={250} cy={530} r={10} fill="#000" opacity={Math.floor(f / 10) % 2} />
        {/* anchor */}
        <g transform="translate(400 1000)">
          <path d="M-150,0 Q-140,-230 0,-240 Q140,-230 150,0 Z" fill={NR.mid} stroke={NR.ink} strokeWidth={6} />
          <path d="M-30,-236 L0,-170 L30,-236 Z" fill={NR.cream} />
          <path d="M-8,-200 L0,-120 L8,-200 Z" fill={NR.ink} />
          <rect x={-26} y={-290} width={52} height={60} fill="#a59a8a" />
          <ellipse cx={0} cy={-350} rx={78} ry={90} fill="#b8ab98" stroke={NR.ink} strokeWidth={6} />
          <path d="M-84,-350 Q-90,-460 0,-456 Q90,-460 84,-350 Q70,-410 0,-412 Q-60,-410 -84,-350 Z" fill={NR.ink} />
          <circle cx={-28} cy={-360} r={8} fill={NR.ink} /><circle cx={28} cy={-360} r={8} fill={NR.ink} />
          <path d="M-40,-388 L-16,-392 M16,-392 L40,-388" stroke={NR.ink} strokeWidth={6} />
          <ellipse cx={0} cy={-300} rx={22} ry={mouth} fill={NR.black} />
          {/* hand gestures with the paper */}
          <path d={`M110,-110 L${170 + Math.sin(f * 0.3) * 10},-60`} stroke={NR.mid} strokeWidth={34} strokeLinecap="round" />
        </g>
        {/* desk */}
        <path d="M0,980 H1080 V1960 H0 Z" fill={NR.light} stroke={NR.ink} strokeWidth={8} />
        <rect x={0} y={980} width={1080} height={26} fill={NR.stone} />
        <text x={540} y={1150} textAnchor="middle" fontFamily="Archivo Black" fontSize={96} fill={NR.dark} letterSpacing={6}>WORLD NEWS</text>
        <path d="M560,980 L540,880 M540,880 l0,-20" stroke={NR.ink} strokeWidth={10} />
        <circle cx={540} cy={860} r={16} fill={NR.ink} />
        {/* paper on desk */}
        <rect x={560} y={950} width={160} height={40} fill={NR.cream} stroke={NR.ink} strokeWidth={4} />
      </g>
    );
    over = (
      <g>
        <Headline age={f} text="BREAKING NEWS" y={260} size={120} delay={0} tilt={-4} />
        {f > 34 ? <Headline age={f - 34} text="GLOBAL EMERGENCY — GRAVITY AT 3G" y={420} size={62} delay={0} tilt={2} fill={NR.cream} ink={NR.ink} /> : null}
      </g>
    );
  } else if (shot.k === "cars") {
    sc = 1.22 + age * 0.002; cy = 1000;
    const creep = age * 0.6;
    world = (
      <g>
        <rect width={1080} height={1920} fill={NR.light} />
        <Skyline y={980} lit={0.2} night={false} tone={NR.stone} seed={4} />
        <rect x={0} y={980} width={1080} height={940} fill={NR.mid} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 240 + 30} y={1120} width={130} height={14} fill={NR.cream} opacity={0.7} />)}
        {[{ x: 160, y: 1080, s: 1.4, t: NR.stone }, { x: 640, y: 1230, s: 1.7, t: NR.light }].map((cr, i) => {
          const x = cr.x + creep * (i ? 0.5 : 0.8);
          return (
            <g key={i}>
              {/* exhaust smoke: engine roaring, car barely moving */}
              {[0, 1, 2, 3].map((j) => {
                const t = ((age + j * 6 + i * 4) % 24) / 24;
                return <circle key={j} cx={x - 125 * cr.s - t * 140} cy={cr.y - 20 * cr.s - t * 70} r={16 + t * 40} fill={NR.cream} opacity={(1 - t) * 0.7} />;
              })}
              <g transform={`translate(0 ${Math.sin(age * 1.7 + i) * 2})`}><NewsCar x={x} y={cr.y} s={cr.s} tone={cr.t} /></g>
              {/* wheel spin streaks */}
              {[-64, 70].map((wx) => (
                <g key={wx} transform={`translate(${x + wx * cr.s} ${cr.y - 16 * cr.s}) rotate(${age * 40})`}>
                  <path d={`M${-18 * cr.s},0 L${18 * cr.s},0 M0,${-18 * cr.s} L0,${18 * cr.s}`} stroke={NR.cream} strokeWidth={4} />
                </g>
              ))}
            </g>
          );
        })}
        {/* a pedestrian tipping over */}
        <Struggler x={880} y={1060} s={0.75} k={ramp(age, 4, 20)} fall={inOut(ramp(age, 16, 34)) * 0.75} seed={2} />
        <Struggler x={360} y={980} s={0.55} k={0.8} seed={3} />
      </g>
    );
    over = (
      <g>
        <Headline age={age} text="CARS CAN'T ACCELERATE" y={300} size={84} delay={2} tilt={-3} />
        <g transform="translate(860 560)" opacity={ramp(age, 6, 12)}>
          <circle r={110} fill={NR.cream} stroke={NR.ink} strokeWidth={8} />
          {Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.8 + i * 0.175); return <path key={i} d={`M${Math.cos(a) * 80},${Math.sin(a) * 80} L${Math.cos(a) * 98},${Math.sin(a) * 98}`} stroke={NR.ink} strokeWidth={6} />; })}
          <path d={`M0,0 L${Math.cos(Math.PI * (0.85 + 0.04 * Math.sin(age))) * 80},${Math.sin(Math.PI * (0.85 + 0.04 * Math.sin(age))) * 80}`} stroke={NR.ink} strokeWidth={10} strokeLinecap="round" />
          <text y={60} textAnchor="middle" fontFamily="Anton" fontSize={34} fill={NR.ink}>MPH</text>
        </g>
      </g>
    );
  } else if (shot.k === "plane") {
    sc = 1.0 + age * 0.0015;
    const roll = Math.min(1, age / 40);
    const px = lerp(120, 540, outCubic(roll));
    const nose = age < 30 ? -age * 0.5 : -15 + Math.min(1, (age - 30) / 20) * 18 + Math.sin(age * 0.4) * 2;
    const hop = age > 24 && age < 50 ? Math.sin(((age - 24) / 26) * Math.PI) * 40 : 0;
    world = (
      <g>
        <rect width={1080} height={1920} fill={NR.light} />
        <path d="M0,1010 H1080 V1920 H0 Z" fill={NR.stone} />
        <path d="M300,1010 L-200,1920 H1280 L780,1010 Z" fill={NR.mid} />
        {[0, 1, 2, 3].map((i) => { const y = 1040 + ((i * 120 + age * 14) % 480); const w = 12 + (y - 1010) * 0.06; return <rect key={i} x={540 - w / 2} y={y} width={w} height={30 + (y - 1010) * 0.15} fill={NR.cream} />; })}
        <rect x={0} y={760} width={1080} height={10} fill={NR.stone} opacity={0.6} />
        <NewsPlane x={px} y={1000 - hop} s={1.6} rot={nose} />
        {/* tyre smoke on the slam back down */}
        {age > 48 && age < 70 ? [0, 1, 2].map((j) => <circle key={j} cx={px - 120 + j * 60} cy={1010} r={20 + (age - 48) * 3} fill={NR.cream} opacity={(70 - age) / 30} />) : null}
      </g>
    );
    over = (
      <g>
        <Headline age={age} text="FLIGHTS GROUNDED" y={300} size={100} delay={2} tilt={-3} />
        <ForceArrow x={px - 60} y={1000 - hop - 130} len={120} up label="LIFT" k={outCubic(ramp(age, 10, 22))} />
        <g transform={`translate(${px + 60} ${1000 - hop + 20})`}>
          <ForceArrow x={0} y={0} len={230} label="" k={outCubic(ramp(age, cFly - SHOTS[2].a - 14, cFly - SHOTS[2].a))} dark />
          {age > cFly - SHOTS[2].a - 6 ? <text x={-50} y={170} textAnchor="end" fontFamily="Anton" fontSize={62} fill={NR.cream} stroke={NR.ink} strokeWidth={8} paintOrder="stroke">WEIGHT ×3</text> : null}
        </g>
      </g>
    );
  } else if (shot.k === "birds") {
    sc = 1.0 + age * 0.002;
    world = (
      <g>
        <rect width={1080} height={1920} fill={NR.light} />
        <circle cx={820} cy={420} r={110} fill={NR.cream} opacity={0.6} />
        <Skyline y={1220} lit={0.1} night={false} tone={NR.stone} seed={9} />
        <rect x={0} y={1220} width={1080} height={700} fill={NR.mid} />
        {[0, 1, 2, 3, 4].map((i) => {
          const sink = age * (2.4 + i * 0.5) + rnd(i) * 60;
          const y = 520 + i * 90 + sink, x = 120 + i * 200 + Math.sin(age * 0.2 + i) * 30;
          if (y > 1200) return <Bird key={i} x={x} y={1205} s={0.8} flap={0.25} rot={-6} />;
          return <Bird key={i} x={x} y={y} s={0.9 + (i % 2) * 0.2} flap={(age * 0.45 + i * 0.3) % 1} rot={10 + Math.sin(age + i) * 8} />;
        })}
        {/* struggle lines */}
        {[0, 1, 2].map((i) => <path key={i} d={`M${200 + i * 300},${500 + age * 3} q20,-20 40,0`} stroke={NR.ink} strokeWidth={5} fill="none" opacity={0.6} />)}
      </g>
    );
    over = <Headline age={age} text="BIRDS CAN'T STAY UP" y={300} size={92} delay={2} tilt={3} />;
  } else {
    // the crowded city under emergency announcements, Sam on his knees in front
    sc = 1.08 + age * 0.003;
    const siren = Math.floor(f / 6) % 2;
    world = (
      <g>
        <rect width={1080} height={1920} fill={NR.dark} />
        <Skyline y={1000} lit={0.6} night seed={12} />
        <rect x={0} y={1000} width={1080} height={920} fill={NR.mid} />
        {/* loudspeaker pole with sound arcs */}
        <rect x={900} y={520} width={20} height={480} fill={NR.ink} />
        <path d="M910,560 L840,520 L840,620 L910,580 Z" fill={NR.light} stroke={NR.ink} strokeWidth={5} />
        {[0, 1, 2].map((i) => { const r = 40 + ((age * 4 + i * 30) % 90); return <path key={i} d={`M${830 - r * 0.2},${570 - r} A${r},${r} 0 0 0 ${830 - r * 0.2},${570 + r}`} stroke={NR.cream} strokeWidth={6} fill="none" opacity={1 - ((age * 4 + i * 30) % 90) / 90} />; })}
        {/* siren light */}
        <circle cx={140} cy={600} r={50} fill={siren ? NR.cream : NR.stone} stroke={NR.ink} strokeWidth={6} />
        {siren ? <circle cx={140} cy={600} r={150} fill={NR.cream} opacity={0.18} /> : null}
        {/* crowd struggling */}
        {Array.from({ length: 7 }, (_, i) => <Struggler key={i} x={80 + i * 150} y={1060 + (i % 2) * 40} s={0.62} k={0.3 + 0.6 * rnd(i + 3)} seed={i} />)}
      </g>
    );
    hero = <SamNews x={540} y={1240} s={0.95} k={0.55 + 0.1 * Math.sin(f * 0.2)} f={f} />;
    over = <Headline age={age} text="EMERGENCY: STAY INDOORS" y={300} size={80} delay={2} tilt={-2} />;
  }

  // ticker strip just above the subtitles
  const ticker = "SCIENTISTS CONFIRM EARTH'S GRAVITY HAS TRIPLED  •  FLIGHTS GROUNDED WORLDWIDE  •  STAY INDOORS  •  ";
  const tick = (
    <g>
      <rect x={0} y={1190} width={1080} height={74} fill={NR.black} />
      <rect x={0} y={1190} width={220} height={74} fill={NR.cream} />
      <text x={110} y={1243} textAnchor="middle" fontFamily="Anton" fontSize={46} fill={NR.ink}>LIVE</text>
      <clipPath id="s3tick"><rect x={230} y={1190} width={850} height={74} /></clipPath>
      <g clipPath="url(#s3tick)">
        <text x={1080 - ((f * 9) % 2600)} y={1243} fontFamily="Anton" fontSize={44} fill={NR.cream} letterSpacing={2}>{ticker + ticker}</text>
      </g>
    </g>
  );

  const flash = f < 8 ? 1 - f / 8 : 0;
  return (
    <AbsoluteFill>
      <NewsFrame f={f} age={age} sc={sc} cx={cx} cy={cy} world={world} hero={hero} over={<>{over}{tick}</>} />
      {SHOTS.slice(1).map((s) => <NewsWipe key={s.a} f={f} at={s.a} />)}
      {flash > 0 ? <AbsoluteFill style={{ background: NR.cream, opacity: flash }} /> : null}
      {f < 12 ? (
        <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ transform: `rotate(${-8 + f}deg) scale(${2.4 - f * 0.12})`, opacity: 1 - Math.max(0, (f - 8) / 4), fontFamily: "Anton", fontSize: 150, color: NR.cream, background: NR.black, padding: "10px 40px", border: `10px solid ${NR.cream}` }}>BREAKING NEWS</div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
