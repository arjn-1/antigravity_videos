// S7 — THE GAME ECONOMY (Hologram HUD 84 + Blueprint 06).
// A: the hero checks his holographic wallet; a mission reward lands (+$200) and he levels up.
// B: a hologram café — floating prices; the cashier asks for $4.50, he proudly pays with XP… DECLINED.
// C: blueprint diagram: GAME MONEY ≠ REAL MONEY, and the arrow to RENT / BILLS gets crossed out.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { wcue } from "../timing";
import { clamp, ease, eio, eout, lerp, pop, ramp } from "../kit/common";
import { HudFrame, HoloPhone, HudPanel, HC, HT } from "../film/hud";
import { BlueprintFrame, BP, Label, Trace, Arrow } from "../film/blueprint";
import { GameDefs, MissionPop, GT, GU, GlitchBars, BIG, Star } from "../game/ui";
import { NPCS } from "../game/city";
import { Hero } from "../film/hero";

const S = "S7";
const T = {
  mission: wcue(28, 3, S), rewards: wcue(28, 4, S), money: wcue(28, 6, S), progress: wcue(28, 8, S), levels: wcue(28, 9, S),
  thatll: wcue(29, 0, S), four: wcue(29, 2, S),
  sorry: wcue(30, 0, S), real: wcue(30, 4, S),
  what: wcue(31, 0, S), xp: wcue(31, 8, S),
  yep: wcue(32, 0, S), catch: wcue(32, 3, S), game: wcue(32, 5, S), doesnt: wcue(32, 7, S), pay: wcue(32, 9, S), rent: wcue(32, 12, S),
};
const CUT_B = T.levels + 32;   // wallet → café
const CUT_C = T.yep - 10;      // café → blueprint
const er = (f: number, a: number, b: number) => eio(ramp(f, a, b));
const shake = (f: number, k: number) => (k > 0 ? Math.sin(f * 2.7) * 14 * k : 0);

// ---------------- A: wallet ----------------
const WalletShot: React.FC<{ f: number }> = ({ f }) => {
  const money = lerp(1250, 1450, eout(ramp(f, T.rewards, T.rewards + 24)));
  const xp = lerp(3400, 3850, eout(ramp(f, T.progress - 6, T.progress + 18)));
  const lvlUp = f >= T.levels;
  const lvlK = f - T.levels;
  const bar = lvlUp ? clamp(lvlK / 20) * 0.12 : lerp(0.68, 0.97, eout(ramp(f, T.progress - 6, T.progress + 18)));
  const z = lerp(0.96, 1.08, ease(f / CUT_B));
  const phoneIn = eout(ramp(f, 0, 14));
  return (
    <AbsoluteFill>
      <HudFrame f={f} zoom={z} cx={600} cy={860}>
        <g opacity={phoneIn} transform={`translate(0 ${(1 - phoneIn) * 120})`}>
          <HoloPhone x={650} y={820} w={560} h={940}>
            <HT x={280} y={110} s={30} a="middle" c={HC.dim} ls={6}>VISTA BAY WALLET</HT>
            <HT x={280} y={200} s={26} a="middle" c={HC.dim} ls={4}>GAME CASH</HT>
            <HT x={280} y={300} s={104} a="middle" c={HC.green} mono ls={0}>${Math.round(money).toLocaleString("en-US")}</HT>
            {f > T.rewards ? <HT x={280} y={360} s={40} a="middle" c={HC.green} op={1 - ramp(f, T.rewards + 50, T.rewards + 70)}>+$200 REWARD</HT> : null}
            <path d="M60,410 H500" stroke={HC.dim} strokeWidth={2} />
            <HT x={70} y={480} s={30} c={HC.dim} ls={4}>EXPERIENCE</HT>
            <HT x={490} y={480} s={44} a="end" c={GU.pink} mono ls={0}>{Math.round(xp).toLocaleString("en-US")} XP</HT>
            <HT x={70} y={580} s={30} c={HC.dim} ls={4}>LEVEL</HT>
            <HT x={490} y={590} s={72} a="end" c={GU.yel} mono ls={0}>{lvlUp ? 8 : 7}</HT>
            <rect x={70} y={630} width={420} height={30} rx={8} fill="none" stroke={GU.pink} strokeWidth={3} />
            <rect x={76} y={636} width={408 * bar} height={18} rx={5} fill={GU.pink} />
            <HT x={70} y={730} s={26} c={HC.dim} ls={3}>MISSIONS DONE  12</HT>
            <HT x={70} y={780} s={26} c={HC.dim} ls={3}>RESPECT  ★★★☆☆</HT>
          </HoloPhone>
        </g>
        {lvlUp ? <g transform={`translate(650 760)`} opacity={1 - ramp(lvlK, 26, 40)}>
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (i / 16) * Math.PI * 2, r0 = 120 + lvlK * 14, r1 = r0 + 90;
            return <path key={i} d={`M${Math.cos(a) * r0},${Math.sin(a) * r0} L${Math.cos(a) * r1},${Math.sin(a) * r1}`} stroke={GU.yel} strokeWidth={8} strokeLinecap="round" />;
          })}
          <circle r={110 + lvlK * 16} fill="none" stroke={GU.pink} strokeWidth={6} />
        </g> : null}
      </HudFrame>
      <AbsoluteFill>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs><GameDefs /></defs>
          <Hero x={250} y={1290} s={0.72} phone="R" mood={lvlUp ? "ecstatic" : f > T.rewards ? "happy" : "neutral"} t={f} look={1} />
          <MissionPop f={f} t0={T.mission - 6} dur={T.levels - T.mission} title="+$200  ·  +450 XP" sub="Breakfast run complete" tag="MISSION COMPLETE" c={GU.grn} y={150} x={60} w={700} />
          {lvlUp ? <g transform={`translate(650 330) scale(${pop(lvlK, 14)})`}>
            <GT x={0} y={0} s={110} a="middle" c={GU.yel} big ls={6} stroke="#1a1200" glow>LEVEL UP!</GT>
          </g> : null}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------- B: hologram café ----------------
const PRICES = [{ t: "LATTE", p: "$4.50", x: 700, y: 520 }, { t: "MUFFIN", p: "$3.00", x: 900, y: 640 }, { t: "BAGEL", p: "$2.75", x: 560, y: 690 }];
const CafeShot: React.FC<{ f: number }> = ({ f }) => {
  const declined = f >= T.sorry;
  const dk = f - T.sorry;
  const red = declined ? clamp(1 - (dk - 50) / 40) * (0.6 + 0.4 * Math.sin(dk * 0.8)) : 0;
  const k3 = er(f, T.what - 14, T.what + 4);
  const z = lerp(lerp(1.0, 1.06, ease(ramp(f, CUT_B, T.what))), 1.45, k3);
  const cx = lerp(560, 330, k3), cy = lerp(900, 960, k3);
  const sx = shake(f, declined ? clamp(1 - dk / 18) : 0) + shake(f + 3, f > T.what && f < T.what + 14 ? 0.6 : 0);
  const camT = `translate(${sx} 0) translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`;
  const payK = ramp(f, T.four + 10, T.four + 22);
  const pressed = f > T.sorry - 14 && !declined;
  const heroMood = f > T.what - 6 ? "shocked" : declined ? "confused" : payK > 0 ? "proud" : "happy";
  const intro = ramp(f, CUT_B, CUT_B + 14);
  return (
    <AbsoluteFill>
      <HudFrame f={f} zoom={z} cx={cx} cy={cy} red={red}>
        <g opacity={intro}>
          {/* wireframe café */}
          <path d="M120,1200 H1040 M120,1200 L40,1500 M1040,1200 L1080,1500" stroke={HC.dim} strokeWidth={3} fill="none" />
          {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${120 + i * 131},1200 L${40 + i * 148},1500`} stroke={HC.dim} strokeWidth={1.5} opacity={0.6} />)}
          <rect x={560} y={330} width={420} height={110} rx={10} fill="none" stroke={HC.cy} strokeWidth={4} />
          <HT x={770} y={405} s={56} a="middle" c={HC.cy}>BREW &amp; CO.</HT>
          {/* espresso machine */}
          <rect x={870} y={800} width={150} height={190} rx={14} fill="none" stroke={HC.cy} strokeWidth={4} />
          <path d="M900,990 V1020 M990,990 V1020 M915,900 h30 v40 h-30 Z" stroke={HC.cy} strokeWidth={4} fill="none" />
          {[0, 1, 2].map((i) => <path key={i} d={`M${935 + i * 14},${790 - ((f * 2 + i * 20) % 60)} q8,-16 0,-30`} stroke={HC.white} strokeWidth={3} fill="none" opacity={0.6} />)}
          {/* shelves */}
          <path d="M560,560 H860 M560,700 H860" stroke={HC.dim} strokeWidth={3} />
          {[600, 660, 720, 780].map((x) => <rect key={x} x={x} y={500} width={36} height={60} rx={6} fill="none" stroke={HC.dim} strokeWidth={3} />)}
        </g>
      </HudFrame>
      <AbsoluteFill>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs><GameDefs /></defs>
          <g transform={camT} opacity={intro}>
            {/* cashier behind the counter */}
            <Hero x={770} y={1070} s={0.6} pal={NPCS[2].pal} hair="long" mood={declined ? "determined" : "happy"} t={f}
              talk={(f > T.thatll && f < T.four + 30) || (f > T.sorry && f < T.real + 18)} aL={14} aR={declined ? 60 : 14} />
            {/* counter (holo glass front) */}
            <rect x={520} y={1000} width={560} height={200} rx={10} fill="#0b3a4c" fillOpacity={0.85} stroke={HC.cy} strokeWidth={5} />
            <path d="M540,1040 H1060" stroke={HC.cy} strokeWidth={2} opacity={0.6} />
            {/* payment terminal */}
            <g transform="translate(600 990)">
              <rect x={-40} y={-90} width={80} height={90} rx={10} fill="#132530" stroke={HC.cy} strokeWidth={3} />
              <rect x={-30} y={-80} width={60} height={34} rx={4} fill={declined ? GU.red : f > T.four ? GU.grn : HC.dim} />
              <GT x={0} y={-56} s={20} a="middle" c={GU.ink} mono ls={0}>{declined ? "NO" : "$4.50"}</GT>
            </g>
            {/* hero */}
            <Hero x={300} y={1250} s={0.62} mood={heroMood} t={f} look={1}
              aR={payK > 0 && !declined ? 100 : f > T.what ? 140 : 14} aL={f > T.what ? 140 : 14}
              talk={f > T.what && f < T.xp + 14} jump={f > T.what && f < T.what + 10 ? 20 : 0} />
          </g>
          {/* floating prices */}
          {PRICES.map((p, i) => {
            const k = pop(f - CUT_B - 8 - i * 6, 14);
            const hi = i === 0 && f > T.four - 4;
            return <g key={i} transform={`translate(${p.x} ${p.y + Math.sin(f * 0.08 + i) * 12}) scale(${k * (hi ? 1.15 : 1)})`} opacity={intro}>
              <rect x={-120} y={-50} width={240} height={86} rx={14} fill={GU.panel} stroke={hi ? GU.yel : GU.cy} strokeWidth={hi ? 5 : 3} />
              <GT x={0} y={-14} s={24} a="middle" c={GU.white} mono>{p.t}</GT>
              <GT x={0} y={24} s={36} a="middle" c={hi ? GU.yel : GU.money} big ls={2}>{p.p}</GT>
            </g>;
          })}
          {/* pay with XP button */}
          {payK > 0 && f < T.what ? <g transform={`translate(540 1180) scale(${pop((f - T.four - 10), 14) * (pressed ? 0.92 : 1)})`}>
            <rect x={-260} y={-56} width={520} height={100} rx={50} fill={declined ? "#3a0b12" : GU.pink} stroke="#fff" strokeWidth={4} filter="url(#g-glow)" />
            <GT x={0} y={12} s={44} a="middle" c={declined ? GU.red : GU.ink} big ls={3}>PAY WITH 450 XP</GT>
          </g> : null}
          {declined ? <g transform={`translate(540 640) scale(${pop(dk, 12)}) rotate(-3)`}>
            <rect x={-400} y={-110} width={800} height={200} rx={20} fill="#2a0208" stroke={GU.red} strokeWidth={8} />
            <GT x={0} y={-10} s={90} a="middle" c={GU.red} big ls={6}>DECLINED</GT>
            <GT x={0} y={60} s={30} a="middle" c="#ffd0d5" mono>XP IS NOT ACCEPTED HERE</GT>
          </g> : null}
          {f > T.what ? <g transform={`translate(560 420) scale(${pop(f - T.what, 12)})`}>
            <GT x={0} y={0} s={150} a="middle" c={GU.yel} big stroke="#1a1200">?!</GT>
          </g> : null}
          <GlitchBars f={f} k={f > CUT_C - 14 ? ramp(f, CUT_C - 14, CUT_C) : 1 - ramp(f, CUT_B, CUT_B + 12)} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------- C: blueprint ----------------
const coin = (x: number, y: number) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={120} fill="none" stroke={BP.line} strokeWidth={6} />
    <circle r={96} fill="none" stroke={BP.line} strokeWidth={3} strokeDasharray="10 8" />
    <Star x={0} y={-18} r={46} on c={BP.accent} glow={false} />
    <text x={0} y={72} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={34} fill={BP.line}>XP</text>
  </g>
);
const note = (x: number, y: number) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-150} y={-85} width={300} height={170} rx={10} fill="none" stroke={BP.line} strokeWidth={6} />
    <rect x={-130} y={-65} width={260} height={130} rx={6} fill="none" stroke={BP.line} strokeWidth={2} />
    <circle r={44} fill="none" stroke={BP.line} strokeWidth={4} />
    <text x={0} y={16} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={44} fill={BP.line}>$</text>
    <text x={-118} y={-36} fontFamily="JetBrains Mono" fontSize={22} fill={BP.line}>10</text>
    <text x={118} y={56} textAnchor="end" fontFamily="JetBrains Mono" fontSize={22} fill={BP.line}>10</text>
  </g>
);
const BlueShot: React.FC<{ f: number }> = ({ f }) => {
  const k0 = ramp(f, CUT_C, CUT_C + 22);
  const neq = ramp(f, T.catch - 4, T.catch + 10);
  const arrowK = ramp(f, T.game, T.game + 16);
  const xK = ramp(f, T.doesnt, T.doesnt + 10);
  const rentK = f - T.rent;
  const z = lerp(1.06, 1.0, ease(ramp(f, CUT_C, CUT_C + 40)));
  return (
    <BlueprintFrame f={f} zoom={z} cx={540} cy={900} title="ECONOMY CHECK" sheet="SHEET 07"
      clean={<g>
        <g transform={`translate(540 210) scale(${pop(f - T.yep, 14)})`}>
          <GT x={0} y={0} s={100} a="middle" c={BP.accent} big ls={4} stroke="#0b2a57">VIRTUAL MONEY</GT>
          <g transform="translate(0 52)" stroke="#0b2a57" strokeWidth={26} strokeLinecap="round"><path d="M-50,-14 H50 M-50,14 H50 M22,-40 L-22,40" /></g>
          <g transform="translate(0 52)" stroke={BP.accent} strokeWidth={12} strokeLinecap="round"><path d="M-50,-14 H50 M-50,14 H50 M22,-40 L-22,40" /></g>
          <GT x={0} y={190} s={100} a="middle" c={BP.accent} big ls={4} stroke="#0b2a57">REAL MONEY</GT>
        </g>
        {rentK > 0 ? <g transform={`translate(800 1180) rotate(-10) scale(${pop(rentK, 12)})`}>
          <rect x={-170} y={-55} width={340} height={100} rx={10} fill="none" stroke="#ff6b7a" strokeWidth={8} />
          <text x={0} y={22} textAnchor="middle" fontFamily={BIG} fontSize={64} fill="#ff6b7a" letterSpacing={4}>RENT DUE</text>
        </g> : null}
      </g>}>
      <g opacity={k0} transform="translate(0 60)">
        {coin(260, 600)}
        {note(820, 600)}
        <Label x={260} y={780} text="GAME MONEY" s={34} />
        <Label x={820} y={730} text="REAL MONEY" s={34} />
        {/* ≠ */}
        <g opacity={neq} transform={`translate(540 600) scale(${0.6 + 0.4 * neq})`}>
          <path d="M-60,-24 H60 M-60,24 H60 M30,-70 L-30,70" stroke={BP.accent} strokeWidth={12} strokeLinecap="round" />
        </g>
        {/* game money → rent/bills */}
        <Arrow d="M260,840 C260,980 420,1060 600,1080" end={{ x: 600, y: 1080, a: 0.1 }} draw={arrowK} w={5} />
        {/* house */}
        <Trace d="M650,1200 V1060 L780,960 L910,1060 V1200 Z M750,1200 V1120 H810 V1200" k={ramp(f, T.game + 4, T.game + 24)} w={5} />
        <Label x={780} y={1250} text="RENT / BILLS" s={30} o={ramp(f, T.game + 10, T.game + 20)} />
        {xK > 0 ? <g stroke="#ff6b7a" strokeWidth={14} strokeLinecap="round">
          <path d={`M330,880 L${330 + 230 * xK},${880 + 230 * xK}`} />
          <path d={`M560,880 L${560 - 230 * clamp(xK * 1.4 - 0.4)},${880 + 230 * clamp(xK * 1.4 - 0.4)}`} />
        </g> : null}
        <Hero x={190} y={1180} s={0.5} bp mood="worried" t={f} look={1} />
      </g>
    </BlueprintFrame>
  );
};

export const S7Economy: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: HC.bg2 }}>
      {f < CUT_B + 14 ? <WalletShot f={f} /> : null}
      {f >= CUT_B && f < CUT_C + 12 ? <AbsoluteFill style={{ opacity: clamp((f - CUT_B) / 10) }}><CafeShot f={f} /></AbsoluteFill> : null}
      {f >= CUT_C ? <AbsoluteFill style={{ opacity: clamp((f - CUT_C) / 12) }}><BlueShot f={f} /></AbsoluteFill> : null}
    </AbsoluteFill>
  );
};
