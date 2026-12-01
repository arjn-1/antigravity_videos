// Scene 7 — THE FINAL QUESTION (Watercolour -> Ukiyo-e diptych -> end card).
// Adam and Eve walk hand in hand; the camera pulls back over a vast watercolour paradise; an ink
// line splits the view and the land re-prints itself as two woodblock panels: Eden untouched,
// and a distant civilisation. Then the FictionalEngineer end card on an ukiyo-e night.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Figure, FruitGlowDef } from "../kit/chars";
import { H, W, blob, cam, ease, eio, eout, full, lerp, ramp, stepF } from "../kit/common";
import { Prop, birdD, deerParts, flowerParts, lambParts, rabbitParts, treeParts } from "../kit/props";
import { Title } from "../kit/text";
import { LightCut } from "../kit/trans";
import { Mountain, UK, UK_MIST, UkiDefs, UkiPrint, WaveCrest, ink } from "../kit/uki";
import { Wash, WcDefs, WcPaper } from "../kit/wc";
import { S23Defs, wcF } from "../kit/x_s23";
const OBJ7 = { x: "-30%", y: "-20%", width: "160%", height: "140%" };
import { Boat, Bridge, Crane, Lighthouse, Observatory, Pagoda, Seal, Village } from "../kit/x_s67";

const WIPE0 = 146, WIPE1 = 214, END = 352;

/* ---------- Watercolour paradise ---------- */
const WcParadise: React.FC<{ f: number }> = ({ f }) => {
  const pull = eio(ramp(f, 0, 150));
  const walkX = lerp(360, 500, ramp(f, 0, 200));
  const tf = cam(lerp(2.1, 1.0, pull), lerp(walkX + 100, 540, pull), lerp(1100, 960, pull), 540, lerp(1000, 960, pull));
  const ph = f * 0.22;
  const fall = (f * 9) % 120;
  return (
    <g transform={tf}>
      <Wash f="s7-bg">
        <rect x={-200} y={-200} width={W + 400} height={1500} fill="url(#wc-dawn)" />
        <circle cx={820} cy={430} r={80} fill="#ffc85a" opacity={0.9} />
      </Wash>
      <Wash f="s7-mid">
        <path d="M-200,960 L60,700 L200,820 L380,640 L560,860 L740,620 L920,800 L1080,690 L1300,900 V1100 H-200 Z" fill="#6f8fc4" opacity={0.8} />
        <path d="M-200,1060 Q150,900 420,980 Q700,1050 900,940 Q1100,860 1300,960 V1400 H-200 Z" fill="#6fae4a" opacity={0.95} />
        <path d="M-200,1180 Q240,1080 560,1150 Q860,1210 1300,1110 V2200 H-200 Z" fill="#4f9a3e" opacity={0.95} />
        {/* cliff + river */}
        <path d="M-200,880 Q-40,780 120,800 Q200,812 214,900 L236,1160 Q60,1200 -200,1210 Z" fill="#7a8a80" opacity={0.9} />
        <path d="M-200,880 Q-40,770 120,790 Q190,800 210,850 Q120,830 -200,920 Z" fill="#4f8a3e" opacity={0.9} />
        <path d="M150,1150 Q260,1260 220,1400 Q180,1560 420,1700 Q620,1820 900,1900 L1300,1960 V2100 L860,2060 Q520,1960 330,1780 Q120,1580 160,1400 Q190,1270 110,1170 Z" fill="url(#wc-water)" opacity={0.95} />
      </Wash>
      {/* rays */}
      <g style={{ mixBlendMode: "screen" }} opacity={0.16 + 0.06 * Math.sin(f * 0.05)}>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${760 + i * 40},300 L${300 + i * 170},1300 L${400 + i * 170},1300 Z`} fill="url(#wc-ray)" opacity={0.5} />)}
      </g>
      <Wash f="s7-obj">
        <path d="M150,840 Q176,1000 168,1160 L232,1160 Q226,1000 206,840 Z" fill="#a8d8ea" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${160 + i * 14},840 Q${176 + i * 14},1000 ${172 + i * 14},1160`} fill="none" stroke={i % 2 ? "#ffffff" : "#5aa8cc"} strokeWidth={7} strokeDasharray="40 70" strokeDashoffset={-f * 9 - i * 37} />
        ))}
        <ellipse cx={190} cy={1160} rx={110} ry={26} fill="#e8f4f8" opacity={0.8} />
      </Wash>
      <Wash f="s7-obj">
      <Prop parts={treeParts("eden", 11, "wc")} mode="wc" x={900} y={1170} s={0.8} />
      <Prop parts={treeParts("eden", 12, "wc")} mode="wc" x={640} y={1050} s={0.42} />
      <Prop parts={treeParts("eden", 13, "wc")} mode="wc" x={380} y={1010} s={0.34} />
      <Prop parts={treeParts("life", 14, "wc")} mode="wc" x={60} y={1250} s={0.6} />
      <Prop parts={deerParts("wc", 0, 0.8)} mode="wc" x={760} y={1230} s={0.5} />
      <Prop parts={lambParts("wc")} mode="wc" x={250} y={1300} s={0.5} />
      <Prop parts={rabbitParts("wc", f * 0.2)} mode="wc" x={660} y={1300} s={0.45} />
      {[[300, 1340, "pink"], [440, 1360, "yellow"], [720, 1350, "violet"], [860, 1320, "white"], [980, 1380, "pink"], [560, 1420, "yellow"], [120, 1440, "violet"], [380, 1520, "white"], [800, 1500, "pink"]].map(([x, y, c], i) => (
        <Prop key={i} parts={flowerParts("wc", 0, 0, 1.1, c as "pink", Math.sin(f * 0.1 + i))} mode="wc" x={x as number} y={y as number} />
      ))}
      </Wash>
      <g style={{ isolation: "isolate" }} filter="url(#s7-res)">
        <Figure who="eve" mode="wc" x={walkX} y={1300} s={0.5} filter="url(#s7-fig)" pose={{ walk: ph, armR: 40, elbR: 10 }} />
        <Figure who="adam" mode="wc" x={walkX + 207} y={1302} s={0.5} filter="url(#s7-fig)" pose={{ walk: ph + Math.PI, armL: 40, elbL: 10 }} />
      </g>
      <Figure who="eve" mode="wc" x={walkX} y={1300} s={0.5} filter="url(#s7-fig)" detailFilter="url(#wc-fine)"
        pose={{ walk: ph, armR: 40, elbR: 10, look: 0.4, mouth: "smile" }} />
      <Figure who="adam" mode="wc" x={walkX + 207} y={1302} s={0.5} filter="url(#s7-fig)" detailFilter="url(#wc-fine)"
        pose={{ walk: ph + Math.PI, armL: 40, elbL: 10, look: -0.4, mouth: "smile" }} />
      <Wash f="wc-fine">
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={birdD(0.3 + 0.7 * Math.abs(Math.sin(f * 0.2 + i)))} transform={`translate(${((f * 2.4 + i * 230) % 1300) - 100} ${520 + i * 50 + Math.sin(f * 0.05 + i) * 20}) scale(0.8)`}
            stroke="#3a4a6a" strokeWidth={6} fill="none" strokeLinecap="round" />
        ))}
      </Wash>
    </g>
  );
};

/* ---------- Ukiyo-e diptych ---------- */
const Diptych: React.FC<{ s: number }> = ({ s }) => {
  const st = stepF(s, 3);
  const PL = { x: 40, y: 380, w: 490, h: 900 };
  const PR = { x: 550, y: 380, w: 490, h: 900 };
  return (
    <g>
      <rect width={W} height={H} fill={UK.cream} />
      <defs>
        <clipPath id="s7-L"><rect x={PL.x} y={PL.y} width={PL.w} height={PL.h} /></clipPath>
        <clipPath id="s7-R"><rect x={PR.x} y={PR.y} width={PR.w} height={PR.h} /></clipPath>
      </defs>
      {/* Shared sky behind both panels */}
      {[PL, PR].map((P, i) => (
        <g key={i} clipPath={`url(#s7-${i ? "R" : "L"})`}>
          <rect x={P.x} y={P.y} width={P.w} height={P.h} fill={UK.cream} />
          <rect x={0} y={P.y} width={W} height={700} fill="url(#uk-sky)" />
          <rect x={0} y={P.y + 380} width={W} height={340} fill="url(#uk-dusk)" />
          <circle cx={540} cy={600 - Math.min(40, st * 0.2)} r={120} fill={UK.ver} />
        </g>
      ))}
      {/* Left: Eden untouched */}
      <g clipPath="url(#s7-L)">
        <g transform={`translate(${-(st * 0.3) % 200} 0)`}>
          <path d={UK_MIST[0]} transform="translate(-60 160) scale(0.8)" fill={UK.cream} />
          <path d={UK_MIST[0]} transform="translate(-60 160) scale(0.8)" {...ink} strokeWidth={2.5} opacity={0.6} />
        </g>
        <Mountain x={250} y={1040} w={560} h={430} />
        <path d="M0,1060 Q160,960 320,1000 Q460,1040 560,980 V1300 H0 Z" fill="url(#uk-hill)" />
        <path d="M0,1060 Q160,960 320,1000 Q460,1040 560,980" {...ink} strokeWidth={3} />
        <path d="M40,1250 L52,1010 Q70,960 100,970 L118,1240 Z" fill="#8a8f86" stroke={UK.sumi} strokeWidth={3} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${82 + i * 8},${970 + ((st * 4 + i * 30) % 60)} V1240`} stroke={UK.cream} strokeWidth={4} strokeDasharray="24 14" />)}
        <Prop parts={treeParts("pine", 21, "uki")} mode="uki" x={460} y={1150} s={0.7} flip />
        <Prop parts={treeParts("eden", 22, "uki")} mode="uki" x={210} y={1200} s={0.42} />
        <Prop parts={treeParts("life", 23, "uki")} mode="uki" x={380} y={1080} s={0.26} />
        <Prop parts={deerParts("uki", 0, 0.7)} mode="uki" x={160} y={1270} s={0.42} />
        <Prop parts={lambParts("uki")} mode="uki" x={470} y={1272} s={0.36} />
        <Figure who="eve" mode="uki" x={280} y={1268} s={0.26} pose={{ armR: 40, elbR: 10, mouth: "smile" }} />
        <Figure who="adam" mode="uki" x={280 + 108} y={1266} s={0.26} pose={{ armL: 40, elbL: 10, mouth: "smile" }} />
        <Crane x={((st * 1.6) % 600) - 60} y={720} s={0.7} flap={Math.sin(st * 0.25) * 0.8 + 0.2} />
      </g>
      {/* Right: a distant civilisation */}
      <g clipPath="url(#s7-R)">
        <g transform={`translate(${(st * 0.3) % 200} 0)`}>
          <path d={UK_MIST[1]} transform="translate(20 120) scale(0.8)" fill={UK.cream} />
          <path d={UK_MIST[1]} transform="translate(20 120) scale(0.8)" {...ink} strokeWidth={2.5} opacity={0.6} />
        </g>
        <Mountain x={900} y={1000} w={420} h={280} snow={false} />
        <path d="M540,1040 Q700,980 860,1010 Q960,1030 1060,990 V1300 H540 Z" fill="#d7c08a" />
        <g transform={`translate(${-(st * 0.5) % 92} 0)`}><rect x={540} y={1150} width={700} height={160} fill="url(#uk-sei)" /></g>
        <path d="M540,1150 H1060" {...ink} strokeWidth={3} />
        <Pagoda x={700} y={1060} s={0.7} tiers={5} />
        <Observatory x={900} y={1050} s={0.6} />
        <Village x={820} y={1090} s={0.55} lit={1} />
        <Lighthouse x={1010} y={1150} s={0.5} beam={st * 0.05} />
        <Bridge x={640} y={1180} w={180} />
        <Boat x={((st * 1.2 + 300) % 600) + 520} y={1260} s={0.5} rock={Math.sin(st * 0.12) * 4} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${640 + i * 120},${1000 - i * 20} q${10 + 6 * Math.sin(st * 0.1 + i)},-30 0,-60 q-10,-30 6,-70`} fill="none" stroke={UK.iron} strokeWidth={4} opacity={0.5} />
        ))}
      </g>
      {/* Panel frames */}
      {[PL, PR].map((P, i) => (
        <g key={i}>
          <rect x={P.x} y={P.y} width={P.w} height={P.h} fill="none" stroke={UK.sumi} strokeWidth={7} />
          <rect x={P.x - 10} y={P.y - 10} width={P.w + 20} height={P.h + 20} fill="none" stroke={UK.sumi} strokeWidth={2} />
        </g>
      ))}
      <rect x={PL.x + 16} y={PL.y + 16} width={130} height={56} fill={UK.cream} stroke={UK.sumi} strokeWidth={3} />
      <text x={PL.x + 81} y={PL.y + 56} textAnchor="middle" fontFamily="Gloock" fontSize={32} fill={UK.sumi}>EDEN</text>
      <rect x={PR.x + PR.w - 266} y={PR.y + 16} width={250} height={56} fill={UK.ver} stroke={UK.sumi} strokeWidth={3} />
      <text x={PR.x + PR.w - 141} y={PR.y + 56} textAnchor="middle" fontFamily="Gloock" fontSize={30} fill={UK.cream}>A WORLD BUILT</text>
      {/* Sea strip under the subtitles */}
      <g transform={`translate(${-(st * 0.6) % 92} 0)`}><rect x={0} y={1580} width={W + 200} height={400} fill="url(#uk-sei)" /></g>
      <path d="M0,1580 H1080" {...ink} strokeWidth={3} />
      <WaveCrest x={180} y={1880} s={1.1} />
      <WaveCrest x={900} y={1900} s={1.0} flip />
      <Boat x={((st * 1.6 + 400) % 1400) - 160} y={1700} s={0.9} rock={Math.sin(st * 0.1) * 5} />
    </g>
  );
};

/* ---------- End card ---------- */
const EndCard: React.FC<{ f: number }> = ({ f }) => {
  const s = f - END;
  const st = stepF(s, 3);
  const k = ease(ramp(s, 0, 18));
  const sun = eout(ramp(s, 0, 50));
  return (
    <AbsoluteFill style={{ opacity: k }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <UkiDefs f={f} />
          <linearGradient id="s7-night" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0b1426" />
            <stop offset="0.55" stopColor="#172f52" />
            <stop offset="1" stopColor="#20406b" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#s7-night)" />
        <circle cx={540} cy={lerp(760, 620, sun)} r={170} fill={UK.ver} />
        {UK_MIST.map((d, i) => (
          <g key={i} transform={`translate(${(i % 2 ? -1 : 1) * st * 0.8} ${[150, 260, -60, 40][i]})`} opacity={0.9}>
            <path d={d} fill="#2a4a78" /><path d={d} fill="none" stroke="#8fa8b4" strokeWidth={2.5} opacity={0.6} />
          </g>
        ))}
        <g opacity={0.35}><rect x={0} y={1600} width={W} height={330} fill="url(#uk-sei)" /></g>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${((st * 2 + i * 300) % 1400) - 160} ${470 + i * 60})`}>
            <path d={`M-40,0 Q-20,${-30 * (Math.sin(st * 0.25 + i) * 0.8 + 0.2)} 0,-4 Q20,${-30 * (Math.sin(st * 0.25 + i) * 0.8 + 0.2)} 40,0`} fill="none" stroke={UK.cream} strokeWidth={5} strokeLinecap="round" />
          </g>
        ))}
        <Seal x={540} y={1440} s={lerp(0, 1, eout(ramp(s, 30, 44)))} />
        <UkiPrint />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 220, textAlign: "center", fontFamily: "Gloock", fontSize: 66, letterSpacing: 3, color: UK.cream, opacity: ease(ramp(s, 4, 20)) }}>
        WHAT DO YOU THINK?
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontFamily: "Montserrat", fontWeight: 800, fontSize: 30, letterSpacing: 9, color: "#efe2c5", opacity: ease(ramp(s, 10, 26)) }}>
        A WHAT-IF STORY BY
      </div>
      {[["Fictional", "#ffd23f", 915, 14], ["Engineer", "#3fe0ff", 1060, 22]].map(([t, c, y, d]) => {
        const kk = eout(ramp(s, d as number, (d as number) + 16));
        return (
          <div key={t as string} style={{
            position: "absolute", left: 0, right: 0, top: y as number, textAlign: "center", fontFamily: "Lilita One", fontSize: 150, lineHeight: 1,
            color: c as string, WebkitTextStroke: "12px #0b1426", paintOrder: "stroke fill", textShadow: "0 10px 0 rgba(5,10,20,0.6)",
            opacity: kk, transform: `translateY(${(1 - kk) * 40}px) scale(${0.85 + 0.15 * kk})`,
          }}>{t}</div>
        );
      })}
      <div style={{ position: "absolute", left: 340, right: 340, top: 1232, height: 5, background: UK.ver, transform: `scaleX(${eout(ramp(s, 30, 46))})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1262, textAlign: "center", fontFamily: "Montserrat", fontWeight: 800, fontSize: 30, letterSpacing: 4, color: "#efe2c5", opacity: ease(ramp(s, 36, 52)) }}>
        QUESTION REALITY. EXPLORE POSSIBILITIES.
      </div>
    </AbsoluteFill>
  );
};

export const S7Question: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const wipe = eio(ramp(f, WIPE0 + 10, WIPE1));
  const line = eout(ramp(f, WIPE0, WIPE0 + 16));
  const push = lerp(1.0, 1.06, eio(ramp(f, 220, END)));
  const showWc = f < WIPE1 + 1;
  const showUk = f >= WIPE0 && f < END + 20;
  return (
    <AbsoluteFill style={{ background: "#fbf8f0" }}>
      {f < END + 20 ? (
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          <defs>
            {showWc ? <><WcDefs se={Math.floor(f / 6) % 3} /><S23Defs se={Math.floor(f / 6) % 3} />{wcF("s7-bg", 4, 34, 3.5, 0.3, full, 0.011, [1, 0.62])}{wcF("s7-mid", 6 + (Math.floor(f / 6) % 3), 22, 2.6, 0.36, full, 0.011, [1, 0.62])}{wcF("s7-obj", 9 + (Math.floor(f / 6) % 3), 12, 2, 0.4, OBJ7, 0.011, [1, 0.62])}{wcF("s7-fig", 20 + (Math.floor(f / 6) % 3), 9, 1.4, 0.42, OBJ7, 0.02, [1, 0.62])}</> : null}
            {showUk ? <UkiDefs f={f} /> : null}
            <FruitGlowDef />
            <filter id="s7-res" x="-20%" y="-10%" width="140%" height="120%"><feFlood floodColor="#fbf8f0" /><feComposite in2="SourceAlpha" operator="in" /></filter>
            <clipPath id="s7-wipe"><rect x={540 - 560 * wipe} y={-100} width={1120 * wipe} height={H + 200} /></clipPath>
          </defs>
          {showWc ? (
            <g>
              <rect width={W} height={H} fill="#fbf8f0" />
              <WcParadise f={f} />
              <WcPaper opacity={0.42} />
            </g>
          ) : null}
          {showUk ? (
            <g clipPath="url(#s7-wipe)">
              <g transform={cam(push, 540, 900, 540, 900)}>
                <g filter="url(#uk-line)"><Diptych s={f - WIPE0} /></g>
              </g>
              <UkiPrint />
            </g>
          ) : null}
          {showUk && f < WIPE1 + 6 ? (
            <g filter="url(#uk-line)">
              {[-1, 1].map((d) => (
                <path key={d} d={`M${540 + d * 560 * wipe},${-50} V${H + 50}`} stroke={UK.sumi} strokeWidth={14}
                  strokeDasharray={H + 100} strokeDashoffset={(H + 100) * (1 - line)} opacity={1 - ease(ramp(f, WIPE1 - 4, WIPE1 + 6))} />
              ))}
            </g>
          ) : null}
        </svg>
      ) : null}
      <Title text="PARADISE FOREVER?" f={f} from={112} to={160} look="wc" size={80} />
      <Title text="OR A WORLD THAT NEVER EXISTED?" f={f} from={168} to={298} look="uki" size={64} y={200} />
      <Title text="WHAT DO YOU THINK?" f={f} from={307} to={END - 4} look="uki" size={74} y={215} />
      {f >= END ? <EndCard f={f} /> : null}
      <LightCut f={f} dur={dur} outF={0} />
    </AbsoluteFill>
  );
};
