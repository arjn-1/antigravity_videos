// S3 THE WORLD BECOMES YOUR PLAYGROUND — Flat vector (style 17) shape-change explainer; a stream through a narrow gap between
// walls; splitting into connected droplets around a pillar and reuniting; a 2–3 s Pixel art RPG (style 64) pipe maze;
// real glass pipes; he pours out and rebuilds himself.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ramp } from "../styles/ep38/kit";
import { Body } from "../styles/ep38/mat";
import { Vignette } from "../styles/ep38/time";
import { Drop, FV, FVPerson, Liquid, LiquidDefs, PX_FONT, Ripples, Splash, Stream, clamp, fbToURL, hash, lerp, sm } from "../styles/ep38/water";

const W = 1080, H = 1920;
// ---------- pixel maze (108×192 framebuffer, the repo's 24-colour palette) ----------
const GW = 108, GH = 192;
const MAZE = [
  "###########",
  "#S..#.....#",
  "###.#.###.#",
  "#...#...#.#",
  "#.#####.#.#",
  "#.....#.#.#",
  "#####.#.#.#",
  "#.....#...#",
  "#.#########",
  "#.......#E#",
  "#######...#",
  "###########",
];
const ROUTE: [number, number][] = [[1, 1], [2, 1], [3, 1], [3, 2], [3, 3], [2, 3], [1, 3], [1, 4], [1, 5], [2, 5], [3, 5], [4, 5], [5, 5], [5, 6], [5, 7], [4, 7], [3, 7], [2, 7], [1, 7], [1, 8], [1, 9], [2, 9], [3, 9], [4, 9], [5, 9], [6, 9], [7, 9], [7, 10], [8, 10], [9, 10], [9, 9]];
const CELL = 9, OX = 4, OY = 30;
let mazeBg: Uint8Array | null = null;
const put = (fb: Uint8Array, x: number, y: number, c: number) => { if (x >= 0 && y >= 0 && x < GW && y < GH) fb[y * GW + x] = c; };
const rect = (fb: Uint8Array, x: number, y: number, w: number, h: number, c: number) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) put(fb, i, j, c); };
const text = (fb: Uint8Array, s: string, x: number, y: number, c: number) => { for (let i = 0; i < s.length; i++) { const g = PX_FONT[s[i]] ?? PX_FONT[" "]; for (let k = 0; k < 15; k++) if (g[k] === "1") put(fb, x + i * 4 + (k % 3), y + Math.floor(k / 3), c); } };
const buildMaze = () => {
  const fb = new Uint8Array(GW * GH);
  rect(fb, 0, 0, GW, GH, 23);
  for (let r = 0; r < MAZE.length; r++) for (let c = 0; c < MAZE[r].length; c++) {
    const x = OX + c * CELL, y = OY + r * CELL;
    if (MAZE[r][c] === "#") { rect(fb, x, y, CELL, CELL, 17); rect(fb, x, y, CELL, 1, 18); rect(fb, x, y + CELL - 1, CELL, 1, 1); if ((r + c) % 3 === 0) rect(fb, x + 3, y + 3, 2, 2, 18); }
    else { rect(fb, x, y, CELL, CELL, 2); rect(fb, x + 1, y + 1, CELL - 2, CELL - 2, 1); }
  }
  // exit door
  rect(fb, OX + 9 * CELL + 2, OY + 9 * CELL + 1, 5, 7, 9);
  // title bar + dialogue box
  rect(fb, 2, 4, GW - 4, 18, 0); rect(fb, 3, 5, GW - 6, 16, 23);
  text(fb, "PIPE MAZE", 36, 11, 22);
  rect(fb, 2, 146, GW - 4, 40, 10); rect(fb, 4, 148, GW - 8, 36, 0);
  return fb;
};
const mazeFrame = (k: number) => {
  mazeBg ??= buildMaze();
  const fb = mazeBg.slice();
  // stepped sprite: moves one cell every 2 frames; leaves a water trail
  const step = Math.min(ROUTE.length - 1, Math.floor(k / 2));
  for (let i = 0; i <= step; i++) { const [c, r] = ROUTE[i]; rect(fb, OX + c * CELL + 2, OY + r * CELL + 2, CELL - 4, CELL - 4, i === step ? 19 : 18); }
  const [c, r] = ROUTE[step];
  const x = OX + c * CELL, y = OY + r * CELL;
  rect(fb, x + 1, y + 2, 7, 6, 19); rect(fb, x + 2, y + 1, 5, 1, 20); put(fb, x + 3, y + 4, 0); put(fb, x + 5, y + 4, 0); rect(fb, x + 2, y + 3, 1, 2, 20);
  const msg = step >= ROUTE.length - 1 ? ["WATER FINDS", "A WAY OUT!"] : ["NO WALL CAN", "HOLD WATER."];
  const shown = Math.min(22, Math.floor(k * 1.2));
  let n = 0;
  msg.forEach((m, li) => { const part = m.slice(0, Math.max(0, shown - n)); n += m.length; text(fb, part, 10, 156 + li * 9, 10); });
  if ((k >> 2) % 2 === 0) rect(fb, GW - 12, 178, 4, 3, 9);
  return fb;
};
const PixelMaze: React.FC<{ k: number }> = ({ k }) => {
  const url = fbToURL(mazeFrame(k), GW, GH);
  return <image href={url} x={0} y={0} width={W} height={H} style={{ imageRendering: "pixelated" }} preserveAspectRatio="none" />;
};

// ---------- realistic pieces ----------
const Concrete: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g><rect x={x} y={y} width={w} height={h} fill="#3a4250" stroke="#20252e" strokeWidth={6} />{Array.from({ length: Math.floor(h / 90) }, (_, i) => <rect key={i} x={x} y={y + i * 90} width={w} height={3} fill="#2a303a" />)}<rect x={x} y={y} width={18} height={h} fill="#4c5666" /></g>
);
const Room: React.FC<{ tone?: string }> = ({ tone = "#16202e" }) => (
  <g>
    <rect width={W} height={H} fill={tone} />
    <rect y={1500} width={W} height={420} fill="#202a38" />
    <rect y={1500} width={W} height={6} fill="#4a5a70" />
    <rect y={1506} width={W} height={414} fill="url(#s3-floor)" />
  </g>
);

export const S3Playground: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const A1 = 62, B1 = 120, C1 = 186, D1 = 262;
  return (
    <AbsoluteFill style={{ background: "#0a0f18" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <LiquidDefs id="s3lq" lx={300} ly={700} blur={10} />
          <linearGradient id="s3-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb8d8" stopOpacity={0.18} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient>
        </defs>
        {f < A1 ? (
          // Flat vector: one body, any shape
          <g>
            <rect width={W} height={H} fill={FV.bg} />
            <circle cx={540} cy={900} r={460} fill={FV.halo} />
            <rect y={1260} width={W} height={H - 1260} fill={FV.table} />
            <rect y={1260} width={W} height={18} fill={FV.edge} />
            {[0, 1, 2].map((i) => {
              const L = i === 0 ? sm(ramp(f, 6, 30)) * 0 : i === 1 ? sm(ramp(f, 8, 36)) : 0.5 + 0.5 * sm(ramp(f, 14, 44));
              const x = 190 + i * 350;
              return <g key={i}>
                <FVPerson x={x} y={1250} s={1.15} liquid={i === 0 ? 0 : L} f={f} />
                <text x={x} y={1360} textAnchor="middle" fontFamily="Lilita One" fontSize={46} fill={FV.steam}>{["HUMAN", "FLOWING", "ANY SHAPE"][i]}</text>
              </g>;
            })}
            {[0, 1].map((i) => <path key={i} d={`M${335 + i * 350},1000 h60 l-16,-16 M${395 + i * 350},1000 l-16,16`} stroke={FV.kettle} strokeWidth={12} strokeLinecap="round" fill="none" opacity={sm(ramp(f, 10 + i * 8, 18 + i * 8))} />)}
            <text x={540} y={300} textAnchor="middle" fontFamily="Lilita One" fontSize={72} fill={FV.kettle}>CHANGE YOUR SHAPE</text>
          </g>
        ) : f < B1 ? (
          // squeeze through a narrow gap between two walls
          (() => {
            const g = f - A1; const head = lerp(-100, 1200, sm(ramp(g, 0, 50))), tail = lerp(-300, 900, sm(ramp(g, 10, 58)));
            const pts: [number, number][] = Array.from({ length: 34 }, (_, i) => { const x = lerp(tail, head, i / 33); return [x, 1000 + (Math.abs(x - 540) < 170 ? 0 : Math.sin(x * 0.01 + g * 0.2) * 20)]; });
            const r = (i: number, n: number) => { const x = lerp(tail, head, i / (n - 1)); return Math.abs(x - 540) < 170 ? 16 : 46; };
            return <g>
              <Room />
              <Concrete x={380} y={0} w={320} h={975} />
              <Concrete x={380} y={1025} w={320} h={895} />
              <rect x={380} y={975} width={320} height={50} fill="#06090e" />
              <text x={540} y={880} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={34} fill="#9fb2c6" opacity={0.8}>5 cm GAP</text>
              <Liquid id="s3lq"><Stream pts={pts} r={r} f={f} wob={4} /><Splash x={600} y={1000} t={g - 20} n={6} speed={7} size={8} /></Liquid>
            </g>;
          })()
        ) : f < C1 ? (
          // floor-level: the stream splits around a pillar into connected droplets and rejoins
          (() => {
            const g = f - B1; const k = sm(ramp(g, 0, 60));
            const mk = (off: number): [number, number][] => Array.from({ length: 30 }, (_, i) => { const t = i / 29; const x = lerp(-200, 1300, t) + lerp(-500, 400, k); const near = Math.exp(-((x - 540) ** 2) / (2 * 140 ** 2)); return [x, 1560 + off * near * 150]; });
            return <g>
              <Room tone="#1b2533" />
              <ellipse cx={540} cy={1580} rx={110} ry={30} fill="#000" opacity={0.4} />
              <Liquid id="s3lq">
                <Stream pts={mk(-1)} r={(i) => 24 + 8 * Math.sin(i * 0.9 + f * 0.3)} f={f} wob={5} />
                <Stream pts={mk(1)} r={(i) => 24 + 8 * Math.sin(i * 0.9 + f * 0.3 + 1)} f={f} wob={5} />
                {Array.from({ length: 6 }, (_, i) => { const t = ((g * 1.4 + i * 17) % 60) / 60; return <circle key={i} cx={lerp(300, 800, t)} cy={1460 - Math.sin(t * Math.PI) * 120} r={12} fill="#fff" />; })}
              </Liquid>
              <rect x={470} y={700} width={140} height={880} fill="#5a6476" stroke="#2a303a" strokeWidth={6} />
              <rect x={470} y={700} width={28} height={880} fill="#7a8496" />
              <Ripples x={540} y={1590} t={g} sx={2.2} sy={0.18} />
            </g>;
          })()
        ) : f < D1 ? (
          <g>
            <PixelMaze k={f - C1} />
          </g>
        ) : (
          // real glass pipes: water rushes through the bends and pours out, then he rebuilds
          (() => {
            const g = f - D1;
            const pipe = "M-60,420 H700 Q860,420 860,580 V760 Q860,900 720,900 H340 Q200,900 200,1040 V1180 Q200,1300 340,1300 H540";
            const flowK = sm(ramp(g, 0, 50));
            const pour = sm(ramp(g, 40, 70)) * (1 - sm(ramp(g, 78, 92)));
            const rise = sm(ramp(g, 80, 118)), skin = sm(ramp(g, 112, 142));
            return <g>
              <Room tone="#121c2a" />
              <path d={pipe} fill="none" stroke="#9fb7cc" strokeWidth={130} opacity={0.18} />
              <path d={pipe} fill="none" stroke="#dff2ff" strokeWidth={132} strokeOpacity={0.35} strokeDasharray="0" style={{ mixBlendMode: "screen" }} />
              <path d={pipe} fill="none" stroke="#0e1622" strokeWidth={104} opacity={0.8} />
              <Liquid id="s3lq">
                <path d={pipe} fill="none" stroke="#fff" strokeWidth={70} pathLength={1} strokeDasharray={`${flowK} 1`} strokeLinecap="round" />
                {pour > 0.01 ? <path d={`M540,1300 Q600,1310 610,1400 V1500`} fill="none" stroke="#fff" strokeWidth={50 * pour} strokeLinecap="round" /> : null}
                <ellipse cx={620} cy={1500} rx={60 + 120 * sm(ramp(g, 50, 80)) * (1 - rise * 0.6)} ry={24} fill="#fff" />
              </Liquid>
              {[0, 1, 2, 3].map((i) => <path key={i} d={pipe} fill="none" stroke="#ffffff" strokeWidth={6} opacity={0.35} pathLength={1} strokeDasharray={`0.04 0.21`} strokeDashoffset={-((g * 0.01 + i * 0.25) % 1)} transform="translate(0 -40)" />)}
              <path d={pipe} fill="none" stroke="#ffffff" strokeWidth={8} opacity={0.5} transform="translate(0 -52)" />
              <rect x={520} y={1250} width={40} height={100} fill="#6a7a8e" />
              <Liquid id="s3lq"><Splash x={620} y={1490} t={g - 46} n={12} speed={9} /></Liquid>
              {rise > 0.01 ? (
                <g>
                  <mask id="s3-rise" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}><rect x={0} y={1500 - 900 * rise - 60} width={W} height={H} fill="#fff" /></mask>
                  <g mask="url(#s3-rise)"><Body who="elias" f={f} x={620} y={1500} s={0.9} from="water" to="human" wave={skin} src={[0, -10]} id="s3r" pose={{ la: lerp(30, 150, skin), ra: lerp(30, 150, skin), lb: 10, rb: 10 }} expr="excited" mood="happy" /></g>
                </g>
              ) : null}
            </g>;
          })()
        )}
        <Vignette k={0.45} />
      </svg>
    </AbsoluteFill>
  );
};
