import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, mixColor, springish } from "../popup/kit";
import { CAST, NeedIcon, Person, WorldGlobe } from "../popup/shapes";
import { wcue } from "../timing";

const SCRUBS = "#5ab0c8";

// a small rounded "picture card" with an icon inside
const PicCard: React.FC<{ x: number; y: number; w?: number; h?: number; color: string; n?: number; children?: React.ReactNode; rot?: number }> = ({ x, y, w = 150, h = 150, color, n, children, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={PU.card} stroke={PU.ink} strokeWidth={5} />
    <rect x={-w / 2} y={-h / 2} width={w} height={26} rx={12} fill={color} />
    {n !== undefined ? <text x={-w / 2 + 14} y={-h / 2 + 22} fontFamily="Lilita One" fontSize={24} fill={PU.card}>{n}</text> : null}
    <g transform="translate(0 12)">{children}</g>
  </g>
);

export const S4Adapt: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S4");
  const cHealth = c(6, 1), cGov = c(6, 3), cChange = c(6, 7);
  const cClear = c(7, 0), cPract = c(7, 2), cSupp = c(7, 5), cWould = c(7, 7), cMore = c(7, 9), cEver = c(7, 12);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };
  const vis = (a: number, b: number) => Math.min(springish(f - a), 1 - interpolate(f, [b - 6, b], [0, 1], clamp));

  const B1 = cClear - 2; // end of the classroom / hospital / council book
  const hospAt = cHealth + 6, govAt = cGov + 22;

  const labels = (
    <>
      <PopLine f={f} inAt={2} outAt={hospAt - 8} y={300} size={120} fill={PU.yellow} text="EDUCATION" tilt={-2} />
      <PopLine f={f} inAt={hospAt} outAt={govAt - 8} y={300} size={120} fill={PU.cyan} text="HEALTHCARE" tilt={2} />
      <PopLine f={f} inAt={govAt} outAt={B1 - 4} y={300} size={120} fill={PU.card} edgeColor={PU.ink} text="GOVERNMENT" tilt={-2} />
    </>
  );

  if (f < B1) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [B1 - 7, B1], [0, 1], clamp));
    const books = Math.min(springish(f + 2), 1 - interpolate(f, [12, 20], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) }));
    const simple = interpolate(f, [14, 22], [0, 1], clamp);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #2c4466 0%, #101a2c 70%, #070b14 100%)" }}>
        <Book open={open} zoom={interpolate(f, [0, B1], [1.18, 1.26], io)} y={20} top={330} backFill="#2a4258" floorFill="#6a5038">
          {/* ---------- classroom ---------- */}
          <Card z={60} rise={vis(2, hospAt)}>
            <rect x={160} y={190} width={760} height={380} rx={14} fill="#8a5a36" {...edge} />
            <rect x={185} y={215} width={710} height={330} rx={8} fill="#2f5a46" />
            <g opacity={1 - simple}>
              {["f(x) = 3x2 + 7x - 12 / (2n+1)", "x = (-b + VD) / 2a  ;  dy/dx", "P(A|B) = P(B|A)P(A) / P(B)", "E = mc2   F = G m1m2 / r2", "lim n> 8 (1 + 1/n)n = e"].map((tx, i) => (
                <text key={i} x={210} y={262 + i * 58} fontFamily="Lilita One" fontSize={34} fill="#e8f0e8" opacity={0.85}>{tx}</text>
              ))}
            </g>
            <g opacity={simple}>
              {/* a simple picture diagram: sun -> water -> plant -> fruit */}
              <circle cx={300} cy={380} r={52} fill={PU.yellow} stroke={PU.card} strokeWidth={6} />
              <path d="M368,380 H420 M405,365 L420,380 L405,395" stroke={PU.card} strokeWidth={8} fill="none" strokeLinecap="round" />
              <path d="M480,330 C520,380 540,410 500,440 C460,410 470,380 480,330 Z" fill="#6ad0f5" stroke={PU.card} strokeWidth={5} />
              <path d="M558,380 H610 M595,365 L610,380 L595,395" stroke={PU.card} strokeWidth={8} fill="none" strokeLinecap="round" />
              <path d="M680,450 V350 M680,390 C640,370 640,340 660,330 C680,350 680,370 680,390 M680,370 C720,350 720,320 700,310 C680,330 680,350 680,370" stroke={PU.leafL} strokeWidth={8} fill={PU.leafL} />
              <path d="M748,380 H800 M785,365 L800,380 L785,395" stroke={PU.card} strokeWidth={8} fill="none" strokeLinecap="round" />
              <circle cx={850} cy={385} r={34} fill={PU.red} stroke={PU.card} strokeWidth={5} />
              {[1, 2, 3, 4].map((n, i) => <text key={n} x={[300, 490, 680, 850][i]} y={495} textAnchor="middle" fontFamily="Lilita One" fontSize={40} fill={PU.yellow}>{n}</text>)}
            </g>
          </Card>
          <Card z={110} rise={vis(3, hospAt)}>
            <Person x={250} y={880} s={0.7} {...CAST[3]} pose={{ aR: 150, aL: 20 }} smile={1} mouthOpen={0.4 * (0.5 + 0.5 * Math.sin(f * 0.6))} />
          </Card>
          <Card z={130} rise={vis(6, hospAt)}>
            <Person x={560} y={860} s={0.52} {...CAST[1]} pose={{ aL: f > 18 ? 160 : 20 }} />
            <Person x={720} y={860} s={0.52} {...CAST[6]} pose={{ aR: 30 }} />
            <Person x={880} y={860} s={0.52} {...CAST[0]} pose={{ aL: 40 }} />
          </Card>
          <Card z={140} rise={vis(4, hospAt)}>
            <rect x={470} y={760} width={500} height={34} rx={8} fill="#a8764a" {...edge} strokeWidth={8} />
            <path d="M500,794 V880 M940,794 V880" stroke="#8a5a36" strokeWidth={16} />
          </Card>
          {/* thick complex textbooks fold away... */}
          <Card z={150} rise={books}>
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${560 + (i % 2) * 8} ${720 - i * 40})`}>
                <rect x={0} y={0} width={240} height={40} rx={5} fill={[PU.red, "#3f6fb8", PU.leaf, "#8e6bd1"][i]} {...edge} strokeWidth={6} />
                {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${30 + k * 20},10 v20`} stroke={PU.card} strokeWidth={3} opacity={0.6} />)}
              </g>
            ))}
            <text x={680} y={570} textAnchor="middle" fontFamily="Lilita One" fontSize={34} fill={PU.card}>VOL. 1–4</text>
          </Card>
          {/* ...replaced by picture cards and hands-on blocks */}
          <Card z={160} rise={vis(18, hospAt)}>
            <PicCard x={560} y={690} color={PU.orange} rot={-8}><circle r={34} fill={PU.yellow} /></PicCard>
            <PicCard x={700} y={680} color={PU.leaf}><path d="M0,40 V-20 M0,0 C-30,-14 -30,-40 -14,-46 C0,-30 0,-14 0,0" stroke={PU.leafD} strokeWidth={7} fill={PU.leafL} /></PicCard>
            <PicCard x={840} y={690} color={PU.red} rot={8}><circle r={30} fill={PU.red} /><path d="M0,-30 C6,-44 18,-46 24,-44" stroke={PU.leafD} strokeWidth={6} fill="none" /></PicCard>
            {[0, 1, 2].map((i) => <rect key={i} x={900 - i * 2} y={700 - i * 44} width={44} height={44} rx={5} fill={[PU.yellow, PU.turq, PU.coralP][i]} {...edge} strokeWidth={5} />)}
          </Card>

          {/* ---------- hospital ---------- */}
          <Card z={60} rise={vis(hospAt, govAt)}>
            <rect x={120} y={190} width={840} height={420} rx={16} fill="#dff1f5" {...edge} />
            <g transform="translate(220 300)">
              <rect x={-50} y={-50} width={100} height={100} rx={14} fill={PU.card} stroke={PU.ink} strokeWidth={4} />
              <path d="M-12,-36 h24 v24 h24 v24 h-24 v24 h-24 v-24 h-24 v-24 h24 Z" fill={PU.red} />
            </g>
            {/* colour-coded picture steps */}
            <PicCard x={400} y={330} color="#3f8ec9" n={1}><path d="M0,-34 C22,-6 26,14 0,30 C-26,14 -22,-6 0,-34 Z" fill="#6ad0f5" /></PicCard>
            <path d="M485,330 h40 m-14,-14 l14,14 l-14,14" stroke={PU.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
            <PicCard x={610} y={330} color={PU.orange} n={2}><path d="M0,26 C-40,0 -30,-36 0,-18 C30,-36 40,0 0,26 Z" fill={PU.red} /></PicCard>
            <path d="M695,330 h40 m-14,-14 l14,14 l-14,14" stroke={PU.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
            <PicCard x={820} y={330} color={PU.leaf} n={3}><path d="M-28,0 l18,20 l38,-40" stroke={PU.leaf} strokeWidth={12} fill="none" strokeLinecap="round" /></PicCard>
          </Card>
          <Card z={120} rise={vis(hospAt + 3, govAt)}>
            <Person x={260} y={880} s={0.66} {...CAST[1]} shirt={SCRUBS} pants={SCRUBS} pose={{ aR: 70, bR: 40 }} />
            <Person x={430} y={880} s={0.66} {...CAST[5]} shirt={SCRUBS} pants={SCRUBS} pose={{ aL: 60, bL: 30 }} />
          </Card>
          <Card z={150} rise={vis(hospAt + 6, govAt)}>
            <rect x={560} y={740} width={380} height={60} rx={14} fill="#eef1f4" {...edge} strokeWidth={8} />
            <circle cx={610} cy={722} r={30} fill={CAST[7].skinTone} stroke={PU.card} strokeWidth={5} />
            <path d="M650,705 H930 V745 H650 Z" fill="#9fc0d8" stroke={PU.card} strokeWidth={6} />
            <path d="M580,800 V870 M920,800 V870" stroke="#8a96a2" strokeWidth={12} />
          </Card>
          {/* a supportive device with big, clear icons */}
          <Card z={170} rise={vis(hospAt + 9, govAt)}>
            <g transform="translate(700 600)">
              <rect x={-130} y={-90} width={260} height={170} rx={16} fill="#1f2a38" {...edge} strokeWidth={8} />
              <circle cx={-60} cy={-5} r={38} fill={PU.leaf} />
              <path d="M-80,-5 l14,16 l30,-32" stroke={PU.card} strokeWidth={9} fill="none" strokeLinecap="round" />
              <path d="M60,25 C20,0 28,-36 60,-18 C92,-36 100,0 60,25 Z" fill={PU.red} />
              <path d="M0,80 V110" stroke="#8a96a2" strokeWidth={10} />
            </g>
          </Card>

          {/* ---------- government: a council with clear picture signs ---------- */}
          <Card z={60} rise={vis(govAt, B1)}>
            {[["house", 300], ["water", 540], ["bus", 780]].map(([k, x]) => (
              <g key={k as string} transform={`translate(${x} 350)`}>
                <circle r={95} fill={PU.card} stroke={PU.ink} strokeWidth={6} />
                {k === "house" ? <path d="M-50,10 L0,-40 L50,10 V50 H-50 Z" fill={PU.orange} stroke={PU.ink} strokeWidth={4} /> :
                  k === "water" ? <path d="M0,-50 C34,-6 40,24 0,50 C-40,24 -34,-6 0,-50 Z" fill="#6ad0f5" stroke={PU.ink} strokeWidth={4} /> :
                    <g><rect x={-56} y={-36} width={112} height={70} rx={12} fill={PU.yellow} stroke={PU.ink} strokeWidth={4} /><rect x={-44} y={-24} width={88} height={26} fill="#bfe6f5" /><circle cx={-30} cy={40} r={12} fill={PU.ink} /><circle cx={30} cy={40} r={12} fill={PU.ink} /></g>}
                <circle cx={66} cy={-66} r={24} fill={PU.leaf} stroke={PU.card} strokeWidth={4} />
                <path d="M54,-66 l8,9 l14,-16" stroke={PU.card} strokeWidth={5} fill="none" />
              </g>
            ))}
          </Card>
          <Card z={120} rise={vis(govAt + 3, B1)}>
            {[2, 4, 7, 1].map((ci, i) => (
              <Person key={i} x={320 + i * 150} y={860} s={0.56} {...CAST[ci]} pose={i === 1 ? { aR: 140 } : { aL: 20 }} />
            ))}
          </Card>
          <Card z={150} rise={vis(govAt + 5, B1)}>
            <rect x={220} y={770} width={640} height={40} rx={10} fill="#a8764a" {...edge} strokeWidth={8} />
            <path d="M260,810 V880 M820,810 V880" stroke="#8a5a36" strokeWidth={16} />
          </Card>
        </Book>
        {labels}
      </AbsoluteFill>
    );
  }

  // ---------- part 2: what matters more now, then a cooperating world ----------
  const g = f - B1;
  const globeAt = cWould - 4;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const warm = interpolate(f, [globeAt - 10, globeAt + 30], [0, 1], clamp);
  const bgIn = mixColor("#2c4466", "#d9b76a", warm), bgOut = mixColor("#0b1424", "#2f5a3a", warm);
  const split = interpolate(f, [globeAt + 6, globeAt + 30], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const glow = interpolate(f, [cMore, cEver + 10], [0.2, 1], clamp);
  const icon = (x: number, y: number, col: string, label: string, child: React.ReactNode) => (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-125} y={-200} width={250} height={390} rx={24} fill={PU.card} {...edge} />
      <rect x={-125} y={-200} width={250} height={70} rx={22} fill={col} />
      <text y={-150} textAnchor="middle" fontFamily="Lilita One" fontSize={label.length > 9 ? 34 : 44} fill={PU.card}>{label}</text>
      <g transform="translate(0 40) scale(1.15)">{child}</g>
    </g>
  );
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 42%, ${bgIn} 0%, ${bgOut} 75%, #05080f 100%)` }}>
      <Book open={open} zoom={interpolate(g, [0, dur - B1], [1.18, 1.26], io)} y={20} top={330} backFill={mixColor("#26384f", "#f3e3bf", warm)} floorFill={mixColor("#3a4a60", "#6a8a4a", warm)}>
        <Card z={110} rise={vis(B1 + 2, globeAt)}>
          {icon(250, 650, "#3f8ec9", "CLEAR", (
            <g>
              <path d="M-90,-70 H90 V40 H-10 L-50,80 L-40,40 H-90 Z" fill="#dff1f5" stroke={PU.ink} strokeWidth={6} strokeLinejoin="round" />
              <path d="M-36,-14 l26,28 l52,-56" stroke={PU.leaf} strokeWidth={14} fill="none" strokeLinecap="round" />
            </g>
          ))}
        </Card>
        <Card z={130} rise={vis(cPract - 2, globeAt)}>
          {icon(540, 650, PU.orange, "PRACTICAL", (
            <g>
              <g transform={`rotate(${Math.sin(f * 0.25) * 12})`}>
                <path d="M-70,60 L30,-40" stroke="#8a96a2" strokeWidth={26} strokeLinecap="round" />
                <path d="M30,-40 C20,-80 60,-100 86,-82 L62,-58 L72,-36 L96,-46 C110,-18 82,18 48,4 Z" fill="#8a96a2" stroke={PU.ink} strokeWidth={5} />
              </g>
              <path d="M-90,90 C-90,50 -60,40 -40,50 L-20,20 C-10,10 6,18 0,32 L-14,62 H30 C44,62 44,82 30,82 H-40 Z" fill={CAST[2].skinTone} stroke={PU.ink} strokeWidth={5} />
            </g>
          ))}
        </Card>
        <Card z={150} rise={vis(cSupp - 2, globeAt)}>
          {icon(830, 650, PU.leaf, "SUPPORTIVE", (
            <g>
              {[[-70, -50], [70, -50], [-70, 60], [70, 60]].map(([x, y], i) => (
                <g key={i}><path d={`M0,0 L${x},${y}`} stroke={PU.leaf} strokeWidth={6} /><circle cx={x} cy={y} r={22} fill={[PU.yellow, PU.turq, PU.coralP, PU.orange][i]} stroke={PU.card} strokeWidth={4} /></g>
              ))}
              <path d="M0,34 C-46,4 -36,-40 0,-18 C36,-40 46,4 0,34 Z" fill={PU.red} stroke={PU.card} strokeWidth={5} />
            </g>
          ))}
        </Card>

        {/* a cooperating world: the globe connected by glowing lines */}
        <Card z={120} rise={vis(globeAt, dur + 20)}>
          <WorldGlobe cx={540} cy={600} r={270} id="s4g" rot={0.1 + f * 0.0016} borders={0} unify={0.35} split={split} glow={glow} t={f} unified={PU.leafL} />
          <path d="M524,870 L516,1100 L564,1100 L556,870 Z" fill={PU.card} />
        </Card>
        <Card z={200} shadow={false} rise={vis(globeAt + 10, dur + 20)}>
          {([["health", 170, 380], ["science", 910, 380], ["tech", 150, 800], ["climate", 930, 800]] as ["health" | "science" | "tech" | "climate", number, number][]).map(([k, x, y], i) => {
            const p = interpolate(f, [globeAt + 12 + i * 6, globeAt + 30 + i * 6], [0, 1], clamp);
            return (
              <g key={k}>
                <path d={`M540,600 L${540 + (x - 540) * p},${600 + (y - 600) * p}`} stroke="#fff6b0" strokeWidth={14} opacity={0.4} strokeLinecap="round" />
                <path d={`M540,600 L${540 + (x - 540) * p},${600 + (y - 600) * p}`} stroke={PU.yellow} strokeWidth={6} strokeDasharray="14 10" strokeDashoffset={-f * 2} strokeLinecap="round" />
                {p > 0.9 ? <NeedIcon kind={k} x={x} y={y} s={0.95} /> : null}
              </g>
            );
          })}
        </Card>
      </Book>
      <PopLine f={f} inAt={B1 + 4} outAt={dur - 9} y={290} size={130} fill={PU.card} edgeColor={PU.ink} text="SOCIETY" tilt={-2} />
      <PopLine f={f} inAt={B1 + 12} outAt={dur - 7} y={440} size={150} fill={PU.yellow} text="MUST ADAPT!" tilt={2} />
    </AbsoluteFill>
  );
};
