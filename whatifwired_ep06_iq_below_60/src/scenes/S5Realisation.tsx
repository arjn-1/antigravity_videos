import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, mixColor, springish } from "../popup/kit";
import { AlertSign, Building, CAST, Flower, Gear, Person, Sun, Tree, WorldGlobe } from "../popup/shapes";
import { wcue } from "../timing";

// a small open book (shared notes)
const OpenBook: React.FC<{ x: number; y: number; s?: number; rot?: number; color?: string }> = ({ x, y, s = 1, rot = 0, color = "#3f6fb8" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-70,-40 L0,-30 L70,-40 L70,30 L0,40 L-70,30 Z" fill={color} stroke={PU.card} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-62,-34 L-4,-26 L-4,32 L-62,24 Z M62,-34 L4,-26 L4,32 L62,24 Z" fill={PU.card} />
    {[0, 1, 2].map((i) => <path key={i} d={`M-52,${-16 + i * 14} L-14,${-12 + i * 14} M14,${-12 + i * 14} L52,${-16 + i * 14}`} stroke="#9aa6b2" strokeWidth={3} />)}
    <circle cx={-34} cy={22} r={0} />
  </g>
);

export const S5Realisation: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S5");
  const cSimply = c(8, 2), cBut = c(9, 0), cRebuild = c(9, 1), cKnow = c(9, 2), cPreserve = c(9, 3), cExpert = c(9, 4);
  const cHelp = c(9, 6), cComm = c(9, 7), cAdapt = c(9, 8), cCould = c(9, 9), cGreat = c(9, 12), cChal = c(9, 13);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };
  const vis = (a: number, b: number) => Math.min(springish(f - a), 1 - interpolate(f, [b - 6, b], [0, 1], clamp));

  const B1 = cBut - 2;          // city + machine-vs-teamwork book
  const B2 = cCould - 4;        // knowledge + community book
  const swapAt = cHelp - 4;     // inside book 2: knowledge sharing → community places

  const titles = (
    <>
      <PopLine f={f} inAt={cRebuild} outAt={dur - 9} y={290} size={118} fill={PU.card} edgeColor={PU.ink} text="KNOWLEDGE KEEPS" tilt={-2} />
      <PopLine f={f} inAt={cKnow} outAt={dur - 7} y={430} size={94} fill={PU.yellow} text="CIVILISATION ALIVE!" tilt={2} />
    </>
  );

  // ---------- part A: a city with fewer automated systems; people step in together ----------
  if (f < B1) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [B1 - 7, B1], [0, 1], clamp));
    const city = vis(0, cSimply + 2);
    const team = vis(cSimply - 4, B1 + 20);
    const pull = Math.max(0, Math.sin((f - cSimply) * 0.16)) * (f > cSimply ? 1 : 0);
    const lift = interpolate(f, [cSimply + 6, B1 - 6], [0, 120], clamp);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #2d4a48 0%, #121e24 70%, #070b10 100%)" }}>
        <Book open={open} zoom={interpolate(f, [0, B1], [1.04, 1.1], io)} y={20} top={330} backFill="#22343c" floorFill="#4a5a52">
          {/* the city: some buildings dark, an automated arm stopped */}
          <Card z={60} rise={city}>
            <Building x={110} w={170} h={620} color="#5a6a7a" seed={2} lit={0.6} base={900} />
            <Building x={300} w={150} h={480} color="#4a5662" seed={3} lit={0} base={900} />
            <Building x={470} w={190} h={700} color="#5f6f80" seed={4} lit={0.15} base={900} />
            <Building x={680} w={140} h={520} color="#4a5662" seed={5} lit={0} base={900} />
            <Building x={840} w={150} h={600} color="#56687a" seed={6} lit={0.5} base={900} />
          </Card>
          <Card z={140} rise={city}>
            <rect x={200} y={760} width={680} height={40} rx={10} fill="#3a4450" {...edge} strokeWidth={8} />
            {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={250 + i * 145} cy={780} r={14} fill="#8a96a2" />)}
            <rect x={300} y={700} width={70} height={60} fill="#c9a04c" {...edge} strokeWidth={5} />
            <rect x={560} y={700} width={70} height={60} fill="#c9a04c" {...edge} strokeWidth={5} />
            <path d="M780,760 V600 L700,520 L640,560" stroke="#8a96a2" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M780,760 V600 L700,520 L640,560" stroke="#5a6470" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <Gear x={780} y={600} r={40} rot={8} color="#6a7480" />
            <AlertSign x={850} y={470} s={0.9 + 0.08 * Math.sin(f * 0.5)} mark="!" color={PU.orange} />
          </Card>
          {/* contrast: the complicated machine (dark) vs a simple pulley pulled together */}
          <Card z={80} rise={team}>
            <g transform="translate(260 560)">
              <rect x={-170} y={-260} width={340} height={360} rx={16} fill="#2e3742" {...edge} />
              {Array.from({ length: 9 }, (_, i) => (
                <g key={i} transform={`translate(${-110 + (i % 3) * 110} ${-180 + Math.floor(i / 3) * 90})`}>
                  <circle r={30} fill="#1c232b" stroke="#55606a" strokeWidth={5} />
                  <path d={`M0,0 L${Math.cos(i) * 22},${Math.sin(i) * 22}`} stroke="#55606a" strokeWidth={5} />
                </g>
              ))}
              <circle cx={130} cy={70} r={14} fill={PU.red} opacity={0.5 + 0.5 * Math.sin(f * 0.6)} />
              <text y={84} textAnchor="middle" fontFamily="Lilita One" fontSize={34} fill="#7a8692">OFFLINE</text>
            </g>
          </Card>
          <Card z={90} rise={team}>
            <g transform="translate(720 0)">
              <path d="M-180,240 H200" stroke="#8a5a36" strokeWidth={22} strokeLinecap="round" />
              <path d="M150,240 V860" stroke="#8a5a36" strokeWidth={18} />
              <circle cx={0} cy={260} r={36} fill="#c9a04c" {...edge} strokeWidth={8} />
              <path d={`M0,260 V${600 - lift}`} stroke="#6b4a2e" strokeWidth={6} />
              <rect x={-60} y={600 - lift} width={120} height={90} rx={8} fill="#c9a04c" {...edge} strokeWidth={8} />
              <path d={`M-30,${625 - lift} h60 M-30,${660 - lift} h60`} stroke="#8a6440" strokeWidth={5} />
              <path d={`M36,260 L${-40 - pull * 10},640`} stroke="#6b4a2e" strokeWidth={6} />
            </g>
          </Card>
          <Card z={170} rise={team}>
            {[0, 1, 2].map((i) => (
              <Person key={i} x={560 + i * 70 - pull * 8} y={880} s={0.5} {...CAST[[4, 0, 6][i]]} pose={{ aL: 110 + pull * 20, aR: 120 + pull * 20, bL: 20, bR: 20 }} />
            ))}
            {/* a simple picture instruction: 1 pull together, 2 lift */}
            <g transform="translate(400 620)">
              <rect x={-80} y={-60} width={160} height={120} rx={12} fill={PU.card} stroke={PU.ink} strokeWidth={5} />
              <text x={-50} y={-22} fontFamily="Lilita One" fontSize={30} fill={PU.orange}>1</text>
              <path d="M-40,20 h50 m-14,-14 l14,14 l-14,14" stroke={PU.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
              <text x={30} y={-22} fontFamily="Lilita One" fontSize={30} fill={PU.leaf}>2</text>
              <path d="M44,34 v-44 m-14,14 l14,-14 l14,14" stroke={PU.leaf} strokeWidth={7} fill="none" strokeLinecap="round" />
            </g>
          </Card>
        </Book>
      </AbsoluteFill>
    );
  }

  // ---------- part B: knowledge shared hand to hand; then community places ----------
  if (f < B2) {
    const g = f - B1;
    const open = Math.min(springish(g, 150, 14), 1 - interpolate(f, [B2 - 7, B2], [0, 1], clamp));
    const k1 = vis(B1 + 2, swapAt - 2);
    const pass = interpolate(f, [cPreserve - 4, cExpert + 8], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const bx = 400 + pass * 260, by = 600 - Math.sin(pass * Math.PI) * 120;
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, #f3dca8 0%, #b88a4e 55%, #3a2a1a 100%)" }}>
        <Book open={open} zoom={interpolate(g, [0, B2 - B1], [1.18, 1.26], io)} y={20} top={330} backFill="#f0dcb0" floorFill="#8a6a44">
          {/* a library wall of saved knowledge */}
          <Card z={50} rise={k1}>
            {[0, 1, 2].map((r) => (
              <g key={r}>
                <rect x={130} y={230 + r * 130} width={820} height={18} fill="#8a5a36" />
                {Array.from({ length: 22 }, (_, i) => (
                  <rect key={i} x={140 + i * 36} y={150 + r * 130 + (i % 4) * 6} width={30} height={80 - (i % 4) * 6} rx={3}
                    fill={[PU.red, "#3f6fb8", PU.leaf, PU.yellow, "#8e6bd1", PU.turq][(i + r * 2) % 6]} stroke={PU.card} strokeWidth={3} />
                ))}
              </g>
            ))}
          </Card>
          {/* an experienced elder teaching a younger person */}
          <Card z={120} rise={k1}>
            <Person x={300} y={880} s={0.72} {...CAST[7]} shirt="#7a5a9a" pose={{ aR: 70, bR: 50 }} mouthOpen={0.35 * (0.5 + 0.5 * Math.sin(f * 0.5))} />
            <Person x={780} y={880} s={0.62} {...CAST[4]} shirt={PU.turq} pose={{ aL: f > cExpert ? 75 : 20, bL: 40 }} />
          </Card>
          <Card z={180} shadow={false} rise={k1}>
            <OpenBook x={bx} y={by} s={1.1} rot={-6 + pass * 12} />
            {[0, 1, 2].map((i) => {
              const p = interpolate(f, [cKnow + i * 5, cKnow + 20 + i * 5], [0, 1], clamp);
              return p > 0 && p < 1 ? <circle key={i} cx={360 + p * 120} cy={520 - i * 30 - p * 40} r={8} fill={PU.yellow} opacity={1 - p} /> : null;
            })}
          </Card>

          {/* community places: a garden, a workshop and a support centre */}
          <Card z={60} rise={vis(swapAt - 9, B2 + 20)}>
            <Sun cx={880} cy={260} r={70} spin={f} />
            {[[200, "GARDEN", PU.leaf], [540, "WORKSHOP", PU.orange], [870, "SUPPORT", PU.coralP]].map(([x, t, col]) => (
              <g key={t as string} transform={`translate(${x} 420)`}>
                <rect x={-150} y={-46} width={300} height={70} rx={12} fill={col as string} stroke={PU.card} strokeWidth={6} />
                <text y={2} textAnchor="middle" fontFamily="Lilita One" fontSize={(t as string).length > 7 ? 40 : 46} fill={PU.card}>{t as string}</text>
              </g>
            ))}
          </Card>
          <Card z={110} rise={vis(swapAt - 6, B2 + 20)}>
            {/* garden */}
            <rect x={70} y={760} width={260} height={60} rx={8} fill="#6b4a2e" {...edge} strokeWidth={6} />
            {[0, 1, 2].map((i) => <Flower key={i} x={110 + i * 90} y={770} h={150} s={0.7} color={[PU.coralP, PU.yellow, PU.orange][i]} sway={Math.sin(f * 0.1 + i) * 4} />)}
            {/* workshop */}
            <rect x={420} y={520} width={240} height={250} rx={8} fill="#a8764a" {...edge} strokeWidth={8} />
            <Gear x={490} y={600} r={34} rot={f * 3} color="#c9a04c" />
            <Gear x={570} y={650} r={26} rot={-f * 4} color="#8a96a2" />
            <path d="M600,560 l40,40 M640,560 l-40,40" stroke={PU.ink} strokeWidth={8} strokeLinecap="round" />
            {/* support centre */}
            <path d="M740,780 V560 L870,490 L1000,560 V780 Z" fill="#f6d9c0" {...edge} />
            <path d="M870,640 C820,600 832,560 870,584 C908,560 920,600 870,640 Z" fill={PU.red} />
            <rect x={840} y={690} width={60} height={90} rx={6} fill="#8a5a36" />
          </Card>
          <Card z={170} rise={vis(cComm - 4, B2 + 20)}>
            <Person x={170} y={880} s={0.5} {...CAST[2]} pose={{ aR: 60, bR: 50 }} />
            <Person x={290} y={880} s={0.5} {...CAST[3]} pose={{ aL: 50 }} />
            <Person x={480} y={880} s={0.5} {...CAST[5]} pose={{ aR: 80, bR: 40 }} />
            <Person x={610} y={880} s={0.5} {...CAST[0]} pose={{ aL: 70, bL: 40 }} />
            <Person x={810} y={880} s={0.5} {...CAST[7]} pose={{ aR: 30 }} />
            <Person x={930} y={880} s={0.5} {...CAST[1]} pose={{ aL: 30, aR: 150 }} />
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  // ---------- part C: the Earth glows again ----------
  const g = f - B2;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const glow = interpolate(f, [cGreat - 10, cChal + 10], [0.15, 1], clamp);
  const unify = interpolate(f, [B2, cChal + 6], [0.2, 0.85], clamp);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 42%, ${mixColor("#6a7a4a", "#ffe28a", glow)} 0%, ${mixColor("#1e2a1e", "#4a7a3a", glow)} 60%, #0a120a 100%)` }}>
      <Book open={open} zoom={interpolate(g, [0, dur - B2], [1.18, 1.26], io)} y={20} top={330} backFill={mixColor("#2a3a2a", "#3a6a3a", glow)} floorFill="#5a7a3a">
        <Card z={120} rise={springish(g - 2)}>
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2 + f * 0.01;
            return <path key={i} d={`M540,600 L${540 + Math.cos(a) * 420},${600 + Math.sin(a) * 420}`} stroke="#fff3b0" strokeWidth={10} opacity={0.18 * glow} strokeLinecap="round" />;
          })}
          <WorldGlobe cx={540} cy={600} r={270} id="s5g" rot={0.4 + f * 0.0016} borders={0} unify={unify} glow={glow} t={f} unified={PU.leafL} />
          <path d="M524,870 L516,1100 L564,1100 L556,870 Z" fill={PU.card} />
        </Card>
        <Card z={180} rise={springish(g - 8)}>
          <Tree x={130} y={880} s={0.55} seed={3} />
          <Tree x={950} y={880} s={0.5} seed={5} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Person key={i} x={250 + i * 116} y={890} s={0.46} {...CAST[i]} pose={{ aL: 150 * glow, aR: 150 * glow }} />
          ))}
        </Card>
      </Book>
      {titles}
    </AbsoluteFill>
  );
};
