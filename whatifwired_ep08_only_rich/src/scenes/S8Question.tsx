import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HERO_BALANCE, money, outCubic, ramp, rnd, springish } from "../film/common";
import { HC, HT, HudDefs } from "../film/hud";
import { NR, NewsFrame, NewsWipe, Skyline } from "../film/news";
import { Hero } from "../film/hero";
import { wcue } from "../timing";

// the recovering city seen from a rooftop: lit windows, smoke from a working factory, trucks on the road
const City: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-900} y={-900} width={2900} height={2900} fill="#3a322a" />
    <circle cx={820} cy={360} r={120} fill="#e8dcc0" opacity={0.55} />
    <Skyline y={1060} lit={0.75} seed={9} tone="#5c5144" night />
    <g transform="translate(-700 0)"><Skyline y={1060} lit={0.7} seed={4} tone="#4a4036" night /></g>
    <g transform="translate(700 0)"><Skyline y={1060} lit={0.7} seed={6} tone="#4a4036" night /></g>
    {/* factory with smoke = the economy is moving again */}
    <rect x={-560} y={860} width={260} height={200} fill="#2b2520" />
    <rect x={-380} y={700} width={46} height={170} fill="#2b2520" />
    {[0, 1, 2].map((i) => <circle key={i} cx={-357 + Math.sin(t * 0.05 + i) * 20} cy={660 - i * 60 - ((t * 0.8) % 60)} r={34 + i * 14} fill={NR.light} opacity={0.5} />)}
    <rect x={-900} y={1060} width={2900} height={120} fill="#1c1712" />
    <path d="M-900,1120 H2000" stroke={NR.light} strokeWidth={6} strokeDasharray="40 30" strokeDashoffset={-t * 6} />
    {[0, 1, 2, 3].map((i) => {
      const x = ((t * (4 + i) + i * 600) % 2600) - 900;
      return <g key={i} transform={`translate(${x} ${1100 - (i % 2) * 20})`}><rect x={-60} y={-46} width={90} height={46} fill={NR.stone} stroke={NR.black} strokeWidth={4} /><rect x={30} y={-34} width={34} height={34} fill={NR.light} stroke={NR.black} strokeWidth={4} /><circle cx={-36} cy={2} r={10} fill={NR.black} /><circle cx={44} cy={2} r={10} fill={NR.black} /></g>;
    })}
    {/* the rooftop the hero stands on */}
    <rect x={-200} y={1240} width={1480} height={500} fill="#2b2520" stroke={NR.black} strokeWidth={6} />
    <path d="M-200,1240 H1280" stroke={NR.stone} strokeWidth={14} />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-200 + i * 95} y={1180} width={12} height={60} fill={NR.stone} />)}
    <path d="M-200,1186 H1280" stroke={NR.stone} strokeWidth={8} />
  </g>
);

// the FictionalEngineer end card as a vintage film title card, "Engineer" in hologram cyan
const EndCard: React.FC<{ f: number; L0: number }> = ({ f, L0 }) => {
  const a = outCubic(ramp(f, L0, L0 + 10));
  const tag = springish(f - (L0 + 16), 120, 16);
  return (
    <g opacity={a}>
      <rect x={90} y={560} width={900} height={620} fill="#1c1712" stroke={NR.cream} strokeWidth={6} />
      <rect x={112} y={582} width={856} height={576} fill="none" stroke={NR.cream} strokeWidth={2} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={i % 2 ? 950 : 130} cy={i < 2 ? 600 : 1140} r={10} fill={NR.cream} />)}
      <text x={540} y={655} textAnchor="middle" fontFamily="Anton" fontSize={34} letterSpacing={10} fill={NR.light}>A WHAT-IF STORY BY</text>
      <g transform={`translate(540 860) scale(${0.85 + 0.15 * Math.min(1, a)}) translate(-540 -860)`}>
        <text x={540} y={800} textAnchor="middle" fontFamily="Archivo Black" fontSize={130} letterSpacing={1} fill={NR.cream}>Fictional</text>
        <text x={540} y={935} textAnchor="middle" fontFamily="Archivo Black" fontSize={130} letterSpacing={1} fill={HC.cy}>Engineer</text>
      </g>
      <rect x={250} y={972} width={580 * Math.min(1, tag)} height={6} fill={NR.cream} opacity={0.7} />
      <text x={540} y={1040} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={27} letterSpacing={2} fill={NR.cream} opacity={Math.min(1, tag)}>QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
      <text x={540} y={1125} textAnchor="middle" fontFamily="Anton" fontSize={40} letterSpacing={14} fill={NR.light} opacity={Math.min(1, tag)}>THE END?</text>
    </g>
  );
};

export const S8Question: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S8");
  const cOnly = c(34, 7), cKnow = c(35, 0), cWhat = c(36, 0), cDo = c(36, 3);
  const freezeAt = cOnly - 2;
  const L0 = cDo + 22;
  const frozen = f >= freezeAt;
  const t = Math.min(f, freezeAt);
  const zoom = 1.45 - outCubic(ramp(t, 0, freezeAt)) * 0.5;
  const flash = frozen ? Math.max(0, 0.6 - (f - freezeAt) * 0.08) : 0;
  const holo = (
    <g>
      <HudDefs />
      <g filter="url(#hu-glow)" transform={`translate(0 ${Math.sin(t * 0.08) * 8})`}>
        <path d="M470,1010 L620,960" stroke={HC.cy} strokeWidth={3} opacity={0.5} />
        <rect x={620} y={840} width={400} height={200} rx={18} fill={HC.cy} fillOpacity={0.1} stroke={HC.cy} strokeWidth={4} />
        <HT x={820} y={892} s={24} a="middle" c={HC.dim} ls={6}>YOUR BALANCE</HT>
        <HT x={820} y={970} s={52} a="middle" c={HC.cy} mono ls={0}>{money(HERO_BALANCE)}</HT>
        <HT x={820} y={1015} s={22} a="middle" c={HC.green} ls={4}>✓ UNTOUCHED</HT>
      </g>
    </g>
  );

  if (f >= L0 - 2) {
    return (
      <AbsoluteFill>
        <NewsFrame f={f} still={false} world={<rect x={-900} y={-900} width={2900} height={3000} fill="#0f0c09" />} over={<EndCard f={f} L0={L0} />} />
        <NewsWipe f={f} at={L0 - 2} />
      </AbsoluteFill>
    );
  }
  const q = (text: string, y: number, size: number, d: number, fill = NR.cream) => {
    const k = outCubic(ramp(f, freezeAt + d, freezeAt + d + 8));
    return k > 0 ? (
      <text x={540} y={y} textAnchor="middle" fontFamily="Anton" fontSize={size} letterSpacing={2} fill={fill} stroke={NR.black} strokeWidth={size * 0.12} paintOrder="stroke" opacity={k} transform={`translate(0 ${(1 - k) * 30})`}>{text}</text>
    ) : null;
  };
  const whatK = f >= cWhat - 2;
  return (
    <AbsoluteFill>
      <NewsFrame f={frozen ? freezeAt : f} still={frozen} sc={zoom} cx={540} cy={1000} dark={frozen ? 0.35 : 0}
        world={<City t={t} />}
        hero={<g>{holo}<Hero x={330} y={1240} s={0.95} mood={f > cKnow ? "determined" : "proud"} aL={14} aR={40} look={0.6} t={t} /></g>}
        over={
          <g>
            {!whatK ? <>
              {q("WOULD YOU WANT TO BE", 300, 104, 0)}
              {q("THE ONLY RICH PERSON", 430, 104, 6, "#ffd23f")}
              {q("ON EARTH?", 560, 120, 12)}
            </> : <>
              {q("WHAT WOULD", 360, 160, cWhat - freezeAt - 2, "#ffd23f")}
              {q("YOU DO?", 540, 180, cWhat - freezeAt + 4, "#ffd23f")}
            </>}
          </g>
        } />
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
      {frozen && f - freezeAt < 8 ? <AbsoluteFill style={{ border: `${Math.round(rnd(f) * 0) + 26}px solid #efe9dc`, opacity: 1 - (f - freezeAt) / 8 }} /> : null}
    </AbsoluteFill>
  );
};
