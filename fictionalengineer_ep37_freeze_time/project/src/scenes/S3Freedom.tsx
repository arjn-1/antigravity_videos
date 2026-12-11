// S3 THE ULTIMATE FREEDOM — montage: frozen mall, catching a falling cup (touched objects join his time field), ducking a ball
// hanging over a frozen basketball game, walking through a frozen fountain, a square of suspended objects; then an overhead of the
// city turns into a Style 39 Memphis diorama (golden dot = Kai) and a quick Style 01 Whiteboard explanation of the time field.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand } from "../components/cel";
import { ramp, sm, lerp, clamp, hash } from "../styles/ep37/kit";
import { Body } from "../styles/ep37/mat";
import { BigDrop, Bird, Block, CutDefs, FreezeGrade, MM, Marker, MarkerPen, MemphisDefs, NightCity, PaperGrain, PaperPerson, Rain, Vignette, WB, Wave } from "../styles/ep37/time";
import { Balloon, Ball, Escalator, Fountain, Hoop, KaiWalker, Leaf, Mall, PL, Sheet, circlePL, plAt, plD } from "../components/x_s23";

const W = 1080, H = 1920;
const FROZEN: Wave[] = [{ f0: -100000, cx: 540, cy: 960, speed: 1000, kind: "stop" }];
const B = { mall: 0, cup: 58, ball: 100, fount: 135, square: 175, over: 212, mem: 228, wb: 290 };

// ---------- whiteboard strokes (polylines) ----------
const clock = circlePL(300, 560, 170);
const handH: PL = [[300, 560], [300, 450]];
const handM: PL = [[300, 560], [400, 610]];
const stick = (x: number, y: number): PL[] => [circlePL(x, y - 150, 34, 20), [[x, y - 116], [x, y - 30]], [[x - 46, y - 96], [x, y - 80], [x + 46, y - 70]], [[x - 36, y + 40], [x, y - 30], [x + 40, y + 40]]];
const people = [stick(160, 1090), stick(330, 1110), stick(500, 1090)].flat();
const kaiFig = stick(800, 1100);
const field = circlePL(800, 1060, 190, 60);
const arrow: PL = [[600, 820], [740, 900]];
const arrowHead: PL = [[700, 870], [740, 900], [706, 920]];
const pauses = [[160, 860], [330, 880], [500, 860]].map(([x, y]) => [[[x - 10, y - 20], [x - 10, y + 20]] as PL, [[x + 10, y - 20], [x + 10, y + 20]] as PL]).flat();
type SK = { p: PL; a: number; b: number; c?: string; w?: number; dash?: boolean };
const SKS: SK[] = (() => {
  const out: SK[] = [];
  let t = B.wb + 2;
  const add = (p: PL, d: number, c?: string, w?: number, dash?: boolean) => { out.push({ p, a: t, b: t + d, c, w, dash }); t += d + 1; };
  add(clock, 10); add(handH, 3, WB.red, 10); add(handM, 3, WB.red, 10);
  people.forEach((p) => add(p, 1));
  pauses.forEach((p) => add(p, 0.6, WB.red, 8));
  kaiFig.forEach((p) => add(p, 1.2, WB.blue, 8));
  add(field, 8, WB.blue, 6, true);
  add(arrow, 3); add(arrowHead, 2);
  return out;
})();

export const S3Freedom: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const ph = f * 0.21;
  let body: React.ReactNode = null;
  let grade = 1;
  if (f < B.cup) {
    // mall: frozen shoppers on the floors and escalator; Kai strolls through with his errands done
    const g = f - B.mall;
    body = (
      <g>
        <Mall px={-g * 3} />
        <Escalator x0={-40 - g * 3} y0={1300} x1={700 - g * 3} y1={880} />
        {[[90, 1260, "#3d6b4f"], [300, 1140, "#8c4a3a"], [520, 1010, "#2c4a7a"]].map(([x, y, c], i) => <PaperPerson key={i} x={(x as number) - g * 3} y={y as number} s={0.48} t={20 + i * 11} pose="stand" coat={c as string} seed={i} frozen />)}
        {[[880, 870, "walk"], [1050, 430, "phone"], [180, 430, "talk"], [620, 430, "walk"]].map(([x, y, p], i) => <PaperPerson key={i} x={(x as number) - g * 3} y={y as number} s={0.5} t={30 + i * 13} pose={p as any} coat={["#a33a3a", "#6a4c8c", "#c9a227", "#1f6f8b"][i]} seed={i + 7} frozen flip={i % 2 === 0} />)}
        {[[260, 1700, "#c9a227"], [980, 1720, "#3a5a8a"]].map(([x, y, c], i) => <PaperPerson key={i} x={(x as number) - g * 4} y={y as number} s={0.95} t={17 + i * 23} pose={i ? "phone" : "walk"} coat={c as string} seed={i + 12} frozen flip={i === 1} />)}
        <KaiWalker x={-100 + g * 11} y={1830} h={820} phase={ph} f={f} id="s3km" expr="excited" look={[1, -0.2]} />
      </g>
    );
    grade = 0.6;
  } else if (f < B.ball) {
    // cup: a coffee cup tumbling mid-fall, coffee hanging as a frozen ribbon; Kai's hand catches it and it moves with him
    const g = f - B.cup;
    const grab = 22;
    const hx = lerp(1250, 620, sm(clamp(g / grab))), hy = lerp(1500, 1120, sm(clamp(g / grab))) - (g > grab ? (g - grab) * 6 : 0);
    const held = g >= grab;
    const cupX = held ? hx - 30 : 590, cupY = held ? hy - 250 : 860, cupR = held ? lerp(38, 0, sm(clamp((g - grab) / 10))) : 38;
    body = (
      <g>
        <rect width={W} height={H} fill="#2a1e18" />
        <rect y={1350} width={W} height={570} fill="#4a3426" />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 140} y={1350} width={4} height={570} fill="#3a281c" />)}
        {[[180, 400], [560, 330], [900, 420]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={160} fill="#ffcf8a" opacity={0.12} />)}
        <rect x={0} y={1180} width={W} height={60} fill="#5a3e2c" />
        <PaperPerson x={160} y={1350} s={1.1} t={44} pose="cupdrop" coat="#8c4a3a" seed={4} frozen />
        {/* frozen coffee spill: beads + ribbon (untouched — it stays) */}
        <path d="M600,900 C640,980 610,1060 660,1140" stroke="#5a2e14" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.95} />
        {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={620 + Math.sin(i * 1.3) * 60 + i * 6} cy={980 + i * 22} r={6 + hash(i) * 8} fill="#6a3818" />)}
        {Array.from({ length: 16 }, (_, i) => <circle key={`h${i}`} cx={617 + Math.sin(i * 1.3) * 60 + i * 6} cy={976 + i * 22} r={2.5} fill="#ffd9a0" opacity={0.7} />)}
        <g transform={`translate(${cupX} ${cupY}) rotate(${cupR})`}>
          <path d="M-60,-80 L60,-80 L44,80 L-44,80 Z" fill="#f4efe6" stroke="#5a4a3a" strokeWidth={5} />
          <rect x={-66} y={-104} width={132} height={28} rx={8} fill="#3a2a22" />
          <rect x={-56} y={-20} width={112} height={44} fill="#c0392b" />
        </g>
        {held ? <circle cx={cupX} cy={cupY} r={140} fill="none" stroke="#9fdcff" strokeWidth={3} strokeDasharray="6 12" opacity={0.5} /> : null}
        <Hand x={hx} y={hy} s={1.15} rot={-20} curl={held ? [0.5, 0.55, 0.6, 0.6, 0.6] : [0.1, 0.05, 0.05, 0.08, 0.1]} spread={held ? 0.2 : 0.6} watch />
        <rect x={hx - 80} y={hy + 120} width={180} height={700} rx={40} fill="#1f2a48" stroke="#141820" strokeWidth={6} transform={`rotate(-20 ${hx} ${hy})`} />
      </g>
    );
    grade = 0.5;
  } else if (f < B.fount) {
    // basketball: players frozen mid-jump, the ball hanging at head height; Kai leans back and walks under it
    const g = f - B.ball;
    const kx = -80 + g * 18;
    const near = Math.max(0, 1 - Math.abs(kx - 560) / 220);
    body = (
      <g>
        <rect width={W} height={H} fill="#0f1a2c" />
        {[200, 880].map((x, i) => <g key={i}><rect x={x - 6} y={200} width={12} height={1200} fill="#1c2740" /><ellipse cx={x} cy={220} rx={220} ry={90} fill="#fff6dd" opacity={0.18} /></g>)}
        <rect y={1350} width={W} height={570} fill="#a8653a" />
        <path d="M0,1500 H1080 M540,1350 V1920" stroke="#f2e6d6" strokeWidth={8} opacity={0.6} />
        <ellipse cx={540} cy={1640} rx={260} ry={80} fill="none" stroke="#f2e6d6" strokeWidth={8} opacity={0.6} />
        <Hoop x={940} y={640} s={1.4} />
        <PaperPerson x={720} y={1220} s={1} t={10} pose="jump" coat="#c0392b" pants="#222" seed={2} frozen />
        <PaperPerson x={380} y={1320} s={0.95} t={33} pose="hands" coat="#1f6f8b" pants="#222" seed={5} frozen flip />
        <PaperPerson x={140} y={1380} s={0.9} t={48} pose="run" coat="#c0392b" pants="#222" seed={8} frozen />
        <Ball x={560} y={1000} r={58} rot={38} />
        <path d="M560,1000 C460,900 300,920 260,1060" stroke="#fff" strokeWidth={3} strokeDasharray="6 12" opacity={0.3} fill="none" />
        <KaiWalker x={kx} y={1820} h={900} phase={ph} f={f} id="s3kb" expr={near > 0.2 ? "surprised" : "excited"} look={[0.6, -0.6]} headTilt={-near * 18} />
      </g>
    );
    grade = 0.7;
  } else if (f < B.square) {
    // fountain: arcs of water hang as beads; the ones Kai walks through part around his time field
    const g = f - B.fount;
    const kx = -60 + g * 16;
    const touch = (x: number, y: number): [number, number] => {
      const dx = x - kx, dy = y - 1300, d = Math.hypot(dx, dy);
      return d < 260 ? [dx / (d || 1) * (260 - d) * 0.5, dy / (d || 1) * (260 - d) * 0.3] : [0, 0];
    };
    body = (
      <g>
        <NightCity f={f} ground={1000} px={-200 - g * 2} id="s3f" />
        <rect y={1000} width={W} height={920} fill="#232c3a" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-200 + i * 160},1000 L${-600 + i * 260},1920`} stroke="#2f3a4c" strokeWidth={4} />)}
        <Fountain cx={540} cy={1500} s={1.35} f={f} touch={touch} />
        <KaiWalker x={kx} y={1800} h={760} phase={ph} f={f} id="s3kf" expr="happy" look={[1, -0.3]} />
        <Rain f={f} waves={FROZEN} n={90} seed={61} size={1.2} op={0.6} y0={0} y1={1400} />
      </g>
    );
    grade = 0.8;
  } else if (f < B.over) {
    // a square full of suspended things; Kai stands among them, arms open
    const g = f - B.square;
    const sc = 1.15 - g * 0.004;
    body = (
      <g>
        <NightCity f={f} ground={1250} px={-500} id="s3s" />
        <g transform={`translate(540 1100) scale(${sc}) translate(-540 -1100)`}>
          {Array.from({ length: 7 }, (_, i) => <Balloon key={i} x={80 + i * 150 + hash(i) * 40} y={360 + hash(i * 3) * 420} c={["#e4432a", "#f3a61f", "#18c2b8", "#6a4cff", "#ff4f9a", "#e4432a", "#ffd23f"][i]} s={0.9 + hash(i * 5) * 0.5} />)}
          {Array.from({ length: 22 }, (_, i) => <Leaf key={i} x={hash(i * 7.1) * 1080} y={500 + hash(i * 2.9) * 900} r={hash(i) * 360} c={["#d98a2b", "#c0562a", "#e0b43a"][i % 3]} />)}
          {Array.from({ length: 6 }, (_, i) => <Sheet key={i} x={100 + hash(i * 4.4) * 880} y={700 + hash(i * 6.6) * 600} r={hash(i * 9) * 70 - 35} />)}
          {Array.from({ length: 5 }, (_, i) => <Bird key={i} x={150 + i * 200} y={520 + Math.sin(i * 2) * 120} s={1.6} t={i * 5 + 3} />)}
          <Rain f={f} waves={FROZEN} n={80} seed={71} size={1.2} op={0.6} y0={0} y1={1400} />
          <Body f={f} x={540} y={1700} s={0.62} pose={{ la: 70, ra: 70, lb: -10, rb: -10, ll: 8, rl: 8 }} expr="excited" id="s3b" look={[0.3, -0.6]} />
          {[[200, 1720], [900, 1700], [380, 1300]].map(([x, y], i) => <PaperPerson key={i} x={x} y={y} s={0.75} t={i * 21} pose={["walk", "phone", "talk"][i] as any} coat={["#3d6b4f", "#2c4a7a", "#8c4a3a"][i]} seed={i + 31} frozen />)}
        </g>
      </g>
    );
    grade = 0.8;
  } else if (f < B.wb) {
    const g = f - B.over;
    if (f < B.mem) {
      // overhead: the real city seen straight down, everything stopped; one golden dot moves
      const z = 1 + g * 0.03;
      body = (
        <g>
          <rect width={W} height={H} fill="#0c121c" />
          <g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}>
            {Array.from({ length: 6 }, (_, r) => Array.from({ length: 4 }, (_, c) => (
              <g key={`${r}${c}`}>
                <rect x={30 + c * 270} y={40 + r * 320} width={210} height={250} fill="#1a2434" />
                {Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 + c * 270 + (k % 3) * 66} y={52 + r * 320 + Math.floor(k / 3) * 110} width={56} height={96} fill="#22304a" stroke="#2c3c5a" strokeWidth={2} />)}
              </g>
            )))}
            {Array.from({ length: 18 }, (_, i) => { const c = i % 3, r = Math.floor(i / 3); return <g key={i}><rect x={250 + c * 270} y={80 + r * 320 + hash(i) * 150} width={22} height={40} fill="#c0392b" /><rect x={252 + c * 270} y={80 + r * 320 + hash(i) * 150 - 8} width={6} height={6} fill="#fff4d0" /><rect x={264 + c * 270} y={80 + r * 320 + hash(i) * 150 - 8} width={6} height={6} fill="#fff4d0" /></g>; })}
            {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={hash(i * 3.3) * 1080} cy={hash(i * 5.1) * 1920} r={4} fill="#9aa4b4" />)}
            <circle cx={540} cy={1000 - g * 6} r={10} fill="#ffd23f" />
            <circle cx={540} cy={1000 - g * 6} r={26} fill="#ffd23f" opacity={0.3} />
          </g>
          <rect width={W} height={H} fill="#fff" opacity={sm(ramp(f, B.mem - 6, B.mem))} />
        </g>
      );
      grade = 0.4;
    } else {
      // Memphis diorama: the city as a loud miniature; golden dot = Kai, the only thing moving
      const k = f - B.mem;
      const path: PL = [[170, 1500], [170, 1140], [540, 1140], [540, 780], [910, 780], [910, 460]];
      const dot = plAt(path, clamp(k / 64));
      const lbl = sm(ramp(k, 6, 16));
      body = (
        <g>
          <rect width={W} height={H} fill="#222" />
          <rect x={40} y={220} width={1000} height={1460} fill="url(#mm-check)" stroke={MM.black} strokeWidth={10} />
          {/* streets */}
          {[170, 540, 910].map((x) => <rect key={x} x={x - 40} y={220} width={80} height={1460} fill={MM.cream} stroke={MM.black} strokeWidth={5} />)}
          {[460, 780, 1140, 1500].map((y) => <rect key={y} x={40} y={y - 40} width={1000} height={80} fill={MM.cream} stroke={MM.black} strokeWidth={5} />)}
          {[[250, 260, MM.pink, "url(#mm-zig)"], [620, 260, MM.teal, MM.yellow], [250, 560, MM.yellow, "url(#mm-stripe)"], [620, 560, MM.purple, MM.pink], [250, 880, MM.teal, "url(#mm-dots)"], [620, 880, MM.pink, MM.teal], [250, 1220, MM.purple, MM.yellow], [620, 1220, MM.yellow, "url(#mm-zig)"], [960, 560, MM.teal, MM.pink], [960, 880, MM.yellow, MM.purple], [960, 1220, MM.pink, "url(#mm-stripe)"]].map(([x, y, top, front], i) => (
            <Block key={i} x={(x as number) - 20} y={(y as number) + 40} w={x === 960 ? 50 : 200} d={150} h={110 + (i % 3) * 40} top={top as string} front={front as string} />
          ))}
          {/* tiny frozen cars on the streets */}
          {[[540, 620, 0], [170, 960, 0], [910, 1320, 0], [360, 1140, 90], [740, 460, 90], [700, 1500, 90]].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-18} y={-30} width={36} height={60} rx={8} fill={[MM.pink, MM.teal, MM.purple, MM.orange, MM.yellow, MM.pink][i]} stroke={MM.black} strokeWidth={4} /><rect x={-12} y={-18} width={24} height={14} fill={MM.black} /></g>
          ))}
          <path d={plD(path)} fill="none" stroke={MM.yellow} strokeWidth={10} strokeDasharray="4 18" strokeLinecap="round" opacity={0.9} />
          <circle cx={dot[0]} cy={dot[1]} r={34} fill={MM.yellow} opacity={0.35} />
          <circle cx={dot[0]} cy={dot[1]} r={20} fill="#ffcf3a" stroke={MM.black} strokeWidth={5} />
          <g opacity={lbl} transform={`translate(0 ${(1 - lbl) * 30})`}>
            <rect x={90} y={90} width={460} height={96} fill={MM.pink} stroke={MM.black} strokeWidth={7} transform="rotate(-3 320 138)" />
            <text x={320} y={156} textAnchor="middle" fontFamily="Archivo Black" fontSize={46} fill={MM.black} transform="rotate(-3 320 138)">TIME: STOPPED</text>
            <rect x={560} y={1730} width={440} height={96} fill={MM.yellow} stroke={MM.black} strokeWidth={7} transform="rotate(2 780 1778)" />
            <text x={780} y={1796} textAnchor="middle" fontFamily="Archivo Black" fontSize={46} fill={MM.black} transform="rotate(2 780 1778)">KAI: MOVING</text>
            <path d={`M${dot[0] + 30},${dot[1] + 30} Q${(dot[0] + 780) / 2 + 80},${(dot[1] + 1730) / 2} 780,1730`} fill="none" stroke={MM.black} strokeWidth={6} strokeDasharray="10 10" />
          </g>
          <rect width={W} height={H} fill="#fff" opacity={1 - sm(ramp(k, 0, 6))} />
        </g>
      );
      grade = 0;
    }
  } else {
    // Whiteboard: clock stopped, everyone paused, Kai inside his time field
    let pen: [number, number] = [1000, 1500];
    let lift = 1;
    for (const s of SKS) { if (f >= s.a && f <= s.b) { pen = plAt(s.p, (f - s.a) / (s.b - s.a)); lift = 0; } }
    const lastB = SKS[SKS.length - 1].b;
    if (f > lastB) { lift = clamp((f - lastB) / 6); pen = SKS[SKS.length - 1].p.slice(-1)[0] as [number, number]; }
    const txt = (s: string, x: number, y: number, a: number, size = 54, c = WB.ink) => (f >= a ? <text x={x} y={y} textAnchor="middle" fontFamily="Lilita One" fontSize={size} fill={c} opacity={sm(clamp((f - a) / 6))}>{s}</text> : null);
    const tick = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `M${300 + Math.cos(a) * 150},${560 + Math.sin(a) * 150} L${300 + Math.cos(a) * 168},${560 + Math.sin(a) * 168}`; }).join(" ");
    body = (
      <g>
        <rect width={W} height={H} fill={WB.board} />
        <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke="#c9c6bc" strokeWidth={14} />
        {SKS.map((s, i) => <Marker key={i} d={plD(s.p)} f={f} a={s.a} b={s.b} c={s.c ?? WB.ink} w={s.w ?? 7} />)}
        {f > SKS[0].b ? <path d={tick} stroke={WB.ink} strokeWidth={5} opacity={sm(clamp((f - SKS[0].b) / 4))} /> : null}
        {txt("TIME", 720, 520, SKS[2].b, 70, WB.red)}
        {txt("STOPPED", 720, 600, SKS[2].b + 2, 70, WB.red)}
        {txt("frozen", 330, 1250, SKS[3 + people.length + pauses.length - 1].b, 50)}
        {txt("TIME FIELD", 800, 1320, SKS[SKS.length - 3].b, 56, WB.blue)}
        {txt("KAI", 800, 870, SKS[SKS.length - 3].b + 2, 48, WB.blue)}
        <MarkerPen x={pen[0]} y={pen[1]} lift={lift} />
      </g>
    );
    grade = 0;
  }
  return (
    <AbsoluteFill style={{ background: "#05080e" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><CutDefs seed={3} /><MemphisDefs /></defs>
        {body}
        <FreezeGrade k={grade} />
        {grade > 0 ? <Vignette k={0.45} /> : null}
        {grade > 0 ? <PaperGrain op={0.1} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
