// S9 "WOULD YOU WANT THIS WORLD?" — Ukiyo-e (33) golden-hour panorama of Vista Bay seen from a rooftop,
// with the Hologram HUD (84) gently returning: a big holographic map unfolds in the sky, markers and
// side-quest icons dot the city, tiny cars cross the bridge. Slow pull-back from the hero to the whole city.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { wcue } from "../timing";
import { clamp, ease, eio, lerp, ramp, rng } from "../kit/common";
import { UkiDefs, UkiPrint, Mountain, UK, UK_MIST, ink } from "../kit/uki";
import { GameDefs, HudLayer, Marker, GT, GU } from "../game/ui";
import { Hero } from "../film/hero";

// ---- static ukiyo-e world (base coordinates 1080x1920) ----
const towers = (() => {
  const r = rng(91);
  const out: { x: number; w: number; h: number; c: string; roof: number }[] = [];
  let x = -120;
  while (x < 1500) {
    const w = 60 + r() * 70;
    out.push({ x, w, h: 120 + r() * 260, c: [UK.indigo, UK.cream, UK.ver, UK.tan, UK.sage, UK.iron][Math.floor(r() * 6)], roof: r() });
    x += w + 6 + r() * 14;
  }
  return out;
})();
const near = (() => {
  const r = rng(17);
  const out: { x: number; w: number; h: number; c: string }[] = [];
  let x = -160;
  while (x < 1560) {
    const w = 110 + r() * 120;
    out.push({ x, w, h: 160 + r() * 260, c: [UK.cream, UK.tan, UK.rose, UK.sage, UK.ochre][Math.floor(r() * 5)] });
    x += w + 10;
  }
  return out;
})();

const World: React.FC = () => (
  <g>
    {/* golden-hour bokashi sky */}
    <rect x={-400} y={-400} width={2200} height={1500} fill="#f3c98a" />
    <rect x={-400} y={-400} width={2200} height={1500} fill="url(#uk-sky)" />
    <rect x={-400} y={300} width={2200} height={800} fill="url(#uk-dusk)" />
    <circle cx={760} cy={760} r={150} fill={UK.ver} />
    <circle cx={760} cy={760} r={150} {...ink} strokeWidth={3} />
    {/* mist curls */}
    {UK_MIST.slice(0, 2).map((d, i) => <path key={i} d={d} transform={`translate(0 ${120 + i * 40})`} fill={UK.cream} opacity={0.85} stroke={UK.sumi} strokeWidth={2.5} />)}
    {/* far mountains */}
    <Mountain x={180} y={1000} w={760} h={420} />
    <Mountain x={980} y={1000} w={620} h={300} snow={false} />
    {/* far shore skyline */}
    <g>
      {towers.map((t, i) => (
        <g key={i}>
          <rect x={t.x} y={1010 - t.h} width={t.w} height={t.h} fill={t.c} stroke={UK.sumi} strokeWidth={2.5} />
          {Array.from({ length: Math.floor(t.h / 46) }).map((_, j) => <path key={j} d={`M${t.x + 10},${1010 - t.h + 26 + j * 46} H${t.x + t.w - 10}`} stroke={UK.sumi} strokeWidth={2} opacity={0.5} />)}
          {t.roof > 0.7 ? <path d={`M${t.x - 8},${1010 - t.h} L${t.x + t.w / 2},${1010 - t.h - 34} L${t.x + t.w + 8},${1010 - t.h} Z`} fill={UK.ver} stroke={UK.sumi} strokeWidth={2.5} /> : null}
        </g>
      ))}
      <path d="M520,1010 V700 M500,1010 L520,700 L540,1010" stroke={UK.sumi} strokeWidth={4} fill="none" />
      <circle cx={520} cy={690} r={12} fill={UK.ver} stroke={UK.sumi} strokeWidth={3} />
    </g>
    {/* the bay */}
    <rect x={-400} y={1000} width={2200} height={200} fill="url(#uk-sei)" />
    <path d="M-400,1000 H1800" stroke={UK.sumi} strokeWidth={4} />
    <rect x={560} y={1000} width={400} height={200} fill="#f2c45a" opacity={0.35} />
    {/* bridge */}
    <g>
      <path d="M-400,1120 H1800" stroke={UK.ver} strokeWidth={16} />
      <path d="M-400,1120 H1800" stroke={UK.sumi} strokeWidth={3} transform="translate(0 -8)" />
      <path d="M-400,1128 H1800" stroke={UK.sumi} strokeWidth={3} />
      {[200, 860].map((px) => (
        <g key={px}>
          <rect x={px - 14} y={960} width={28} height={240} fill={UK.ver} stroke={UK.sumi} strokeWidth={3} />
          <path d={`M${px},962 Q${px - 300},1110 ${px - 560},1112 M${px},962 Q${px + 300},1110 ${px + 560},1112`} fill="none" stroke={UK.sumi} strokeWidth={3} />
        </g>
      ))}
    </g>
    {/* near city rooftops */}
    {near.map((b, i) => (
      <g key={i}>
        <rect x={b.x} y={1600 - b.h} width={b.w} height={b.h + 400} fill={b.c} stroke={UK.sumi} strokeWidth={3} />
        {Array.from({ length: 6 }).map((_, j) => <rect key={j} x={b.x + 16 + (j % 3) * (b.w - 32) / 3} y={1600 - b.h + 30 + Math.floor(j / 3) * 70} width={(b.w - 32) / 3 - 12} height={40} fill={j % 4 === 1 ? "#f2c45a" : UK.indigo} opacity={0.85} stroke={UK.sumi} strokeWidth={2} />)}
      </g>
    ))}
    {/* our rooftop: concrete deck + safety railing */}
    <rect x={-400} y={1780} width={2200} height={1000} fill={UK.iron} />
    <rect x={-400} y={1780} width={2200} height={20} fill="#5a5f66" stroke={UK.sumi} strokeWidth={3} />
    <path d="M-400,1690 H1800" stroke={UK.sumi} strokeWidth={10} />
    <path d="M-400,1735 H1800" stroke={UK.sumi} strokeWidth={6} />
    {Array.from({ length: 36 }).map((_, i) => <rect key={i} x={-380 + i * 64} y={1690} width={8} height={92} fill={UK.sumi} />)}
    <rect x={720} y={1640} width={170} height={150} fill={UK.cream} stroke={UK.sumi} strokeWidth={3} />
    <path d="M720,1640 L805,1600 L890,1640 Z" fill={UK.ver} stroke={UK.sumi} strokeWidth={3} />
  </g>
);
const WorldMemo = React.memo(World);

// game life dotted across the panorama (base coordinates)
const SPOTS = [
  { x: 130, y: 1010, c: GU.yel, label: "!" }, { x: 420, y: 1010, c: GU.cy, label: "?" }, { x: 640, y: 1010, c: GU.pink, label: "$" },
  { x: 930, y: 1010, c: GU.grn, label: "!" }, { x: 260, y: 1440, c: GU.yel, label: "?" }, { x: 560, y: 1400, c: GU.cy, label: "!" }, { x: 1000, y: 1420, c: GU.pink, label: "★" },
];

const HoloMap: React.FC<{ f: number; k: number }> = ({ f, k }) => {
  if (k <= 0) return null;
  const sy = ease(k);
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.2);
  return (
    <g transform={`translate(560 780) scale(0.82 ${0.82 * sy})`} opacity={clamp(k * 1.4)}>
      <g transform="skewX(-12)">
        <rect x={-380} y={-220} width={760} height={440} rx={24} fill="rgba(4,30,44,0.55)" stroke={GU.cy} strokeWidth={4} filter="url(#g-glow)" />
        {/* coastline + districts of Vista Bay (fictional) */}
        <path d="M-380,40 C-260,10 -200,90 -80,60 C40,30 120,110 240,70 C300,50 340,70 380,60 V220 H-380 Z" fill="rgba(73,232,255,0.16)" stroke={GU.cy} strokeWidth={3} />
        {/* districts */}
        {[[-360, -200, 200, 110, GU.yel, "OLD TOWN"], [-140, -200, 230, 120, GU.pink, "DOWNTOWN"], [110, -200, 250, 100, GU.grn, "PARKSIDE"], [-360, -80, 260, 110, GU.cy, "MARKET"], [-80, -70, 200, 100, GU.yel, "UPTOWN"], [140, -90, 220, 130, GU.pink, "HARBOR"]].map(([x, y, w, h, c, n], i) => (
          <g key={`d${i}`} opacity={ramp(k, 0.2 + i * 0.06, 0.45 + i * 0.06)}>
            <rect x={x as number} y={y as number} width={w as number} height={h as number} rx={10} fill={c as string} opacity={0.13} stroke={c as string} strokeWidth={2} />
            <text x={(x as number) + 12} y={(y as number) + 30} fontFamily="Tektur" fontSize={22} fill={c as string} letterSpacing={2}>{n}</text>
          </g>
        ))}
        {Array.from({ length: 9 }).map((_, i) => <path key={`v${i}`} d={`M${-340 + i * 85},-200 V40`} stroke={GU.cy} strokeWidth={2} opacity={0.45} />)}
        {Array.from({ length: 5 }).map((_, i) => <path key={`h${i}`} d={`M-370,${-180 + i * 50} H370`} stroke={GU.cy} strokeWidth={2} opacity={0.45} />)}
        <path d="M-320,-150 L-120,-60 L60,-120 L250,-20" fill="none" stroke={GU.yel} strokeWidth={8} strokeLinecap="round" strokeDasharray={`${700 * ramp(k, 0.3, 1)} 900`} />
        {[[-320, -150, GU.yel], [-120, -60, GU.pink], [60, -120, GU.grn], [250, -20, GU.yel], [-200, 140, GU.cy], [170, 150, GU.pink]].map(([x, y, c], i) => (
          <circle key={i} cx={x as number} cy={y as number} r={14 + pulse * 6} fill={c as string} stroke="#fff" strokeWidth={3} opacity={ramp(k, 0.4 + i * 0.08, 0.6 + i * 0.08)} />
        ))}
      </g>
      <GT x={0} y={-250} s={40} a="middle" c={GU.cy} ls={10} glow>VISTA BAY · OPEN WORLD</GT>
    </g>
  );
};

export const S9Rooftop: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cEndless = wcue(39, 3, "S9");
  const cGame = wcue(40, 12, "S9");
  const cHaving = wcue(41, 0, "S9");
  const cLive = wcue(41, 14, "S9");

  // camera: close on the hero -> whole city
  const pull = eio(ramp(f, 0, dur - 40));
  // the hero's face stays above the subtitle band (y 1300-1530) for the whole pull-back
  const z = lerp(1.9, 0.8, pull);
  const fx = 300, fy = 1610;
  const sx = lerp(540, 300, pull), sy = lerp(1080, 1150, pull);
  const camT = `translate(${sx} ${sy}) scale(${z}) translate(${-fx} ${-fy})`;

  const hudK = ramp(f, 14, 44);
  const mapK = clamp(ramp(f, cEndless - 6, cEndless + 36) - ramp(f, cHaving + 30, cLive));
  const spotsK = ramp(f, cEndless + 20, cEndless + 60) * (1 - 0.6 * ramp(f, cHaving + 20, cLive));
  const smile = f > cGame - 20;
  const fadeIn = clamp(f / 10);
  const carX = (i: number) => ((f * (3 + i) + i * 400) % 1900) - 400;

  return (
    <AbsoluteFill style={{ background: UK.cream }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><UkiDefs f={f} /><GameDefs /></defs>
        <g transform={camT}>
          <g filter="url(#uk-line)"><WorldMemo /></g>
          <rect x={-400} y={2060} width={2200} height={1000} fill={UK.iron} />
          {/* tiny traffic on the bridge */}
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={i % 2 ? 1480 - carX(i) : carX(i)} y={1100} width={34} height={16} rx={5} fill={[UK.indigo, UK.cream, UK.ochre, UK.sage][i]} stroke={UK.sumi} strokeWidth={2} />
          ))}
          {/* side quests & markers in the city */}
          {spotsK > 0 ? SPOTS.map((p, i) => (
            <g key={i} opacity={spotsK}>
              <Marker x={p.x} y={p.y} f={f + i * 9} c={p.c} s={0.32} k={ramp(f, cEndless + 20 + i * 5, cEndless + 40 + i * 5)} />
              <g transform={`translate(${p.x} ${p.y - 160 + Math.sin(f * 0.12 + i) * 6})`} opacity={ramp(f, cEndless + 30 + i * 5, cEndless + 45 + i * 5)}>
                <circle r={22} fill={GU.panel} stroke={p.c} strokeWidth={3} />
                <GT x={0} y={10} s={28} a="middle" c={p.c} ls={0}>{p.label}</GT>
              </g>
            </g>
          )) : null}
          {/* the hero, sitting safely behind the railing */}
          <g filter="url(#uk-lineO)">
            <Hero x={300} y={1800} s={0.5} mood={smile ? "happy" : "neutral"} look={1} t={f} aL={18} aR={18} />
          </g>
          <path d="M-400,1735 H1800" stroke={UK.sumi} strokeWidth={6} opacity={0} />
          {/* rooftop deck: tiles, a warm sunset puddle, potted pines, a bench, an AC unit, paper lanterns */}
          <g filter="url(#uk-line)">
            {Array.from({ length: 7 }).map((_, i) => <path key={`t${i}`} d={`M-400,${1880 + i * 110} H1800`} stroke="#2a2d31" strokeWidth={4} />)}
            {Array.from({ length: 14 }).map((_, i) => <path key={`u${i}`} d={`M${-300 + i * 130},1800 V2600`} stroke="#2a2d31" strokeWidth={3} opacity={0.6} />)}
            <ellipse cx={700} cy={2120} rx={260} ry={40} fill="#e9a35a" opacity={0.55} />
            <ellipse cx={700} cy={2120} rx={160} ry={22} fill={UK.ver} opacity={0.35} />
            {[[40, 2200, 1.1], [1180, 2260, 1.0]].map(([x, y, k], i) => (
              <g key={`p${i}`} transform={`translate(${x} ${y}) scale(${k})`}>
                <path d="M-70,0 L-56,-110 H56 L70,0 Z" fill={UK.tan} stroke={UK.sumi} strokeWidth={4} />
                <path d="M-62,-110 H62" stroke={UK.sumi} strokeWidth={8} />
                <path d="M0,-110 C-10,-170 20,-210 0,-260" stroke={UK.sumi} strokeWidth={10} fill="none" />
                <ellipse cx={-40} cy={-200} rx={70} ry={30} fill={UK.pine} stroke={UK.sumi} strokeWidth={3} />
                <ellipse cx={40} cy={-250} rx={60} ry={26} fill={UK.pine} stroke={UK.sumi} strokeWidth={3} />
                <ellipse cx={-10} cy={-290} rx={46} ry={20} fill={UK.sage} stroke={UK.sumi} strokeWidth={3} />
              </g>
            ))}
            <g transform="translate(560 2000)">
              <rect x={-170} y={-60} width={340} height={26} fill={UK.ochre} stroke={UK.sumi} strokeWidth={3} />
              <rect x={-170} y={-110} width={340} height={22} fill={UK.ochre} stroke={UK.sumi} strokeWidth={3} />
              <path d="M-150,-34 V20 M150,-34 V20 M-150,-110 V-34 M150,-110 V-34" stroke={UK.sumi} strokeWidth={10} />
            </g>
            <g transform="translate(960 2000)">
              <rect x={-110} y={-150} width={220} height={150} fill="#9aa3a8" stroke={UK.sumi} strokeWidth={4} />
              <circle cx={0} cy={-75} r={52} fill="#6f777c" stroke={UK.sumi} strokeWidth={4} />
              {[0, 1, 2].map((j) => <path key={j} d={`M0,-75 L${Math.cos(j * 2.1) * 46},${-75 + Math.sin(j * 2.1) * 46}`} stroke={UK.sumi} strokeWidth={6} />)}
            </g>
            <path d="M-300,1640 Q300,1720 900,1650 T1700,1660" fill="none" stroke={UK.sumi} strokeWidth={3} />
            {Array.from({ length: 9 }).map((_, i) => {
              const x = -200 + i * 200, y = 1680 + Math.sin(i * 1.3) * 18;
              return <g key={`l${i}`}><path d={`M${x},${y - 30} V${y - 12}`} stroke={UK.sumi} strokeWidth={3} /><ellipse cx={x} cy={y + 10} rx={20} ry={26} fill={i % 2 ? UK.ver : "#f2c45a"} stroke={UK.sumi} strokeWidth={3} /></g>;
            })}
          </g>
        </g>
        <HoloMap f={f} k={mapK} />
        <g opacity={0.9}><HudLayer f={f} k={hudK * (1 - 0.7 * ramp(f, cHaving + 20, cLive))} stars={0} money={1340} map={{ heading: f * 0.15, markers: [{ dx: 40, dy: -60, label: "!" }, { dx: -80, dy: 20, c: GU.pink }, { dx: 90, dy: 70, c: GU.cy }] }} /></g>
        <UkiPrint />
        <rect width={1080} height={1920} fill="#000" opacity={1 - fadeIn} />
      </svg>
    </AbsoluteFill>
  );
};
