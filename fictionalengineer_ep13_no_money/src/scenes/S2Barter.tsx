// S2 — The world of barter. A bustling woodblock marketplace: bread ⇄ vegetables, the shoemaker's stall,
// the farmer's ten potatoes, the shoemaker's own mountain of potatoes, and the never-closing loop of wants.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { UK, UK_MIST, Mountain, UkiDefs, UkiPrint } from "../kit/uki";
import { Basket, Bread, Chair, Fish, Kai, Person, Potato, Shoes } from "../kit/people";
import { Banner, MistWipe, PotatoPile, Rooftops, Stall, Thought } from "../kit/x13_s23";
import { Cartouche, Seal } from "../kit/x_s67";
import { cam, clamp, ease, eio, lerp, pop, ramp } from "../kit/common";
import { Title } from "../kit/text";
import { fr, sceneFrom, timing, wcue } from "../timing";

const lineEnd = (l: number, scene: string) => fr(timing.lines[l].end) - sceneFrom(scene);
// approximate hand position of a Person (feet at x,y) for arm side (-1 left / +1 right) and angle a
const hand = (x: number, y: number, s: number, side: number, a: number, flip = false) => {
  const r = (a * Math.PI) / 180, sd = flip ? -side : side;
  return { x: x + s * sd * (40 + Math.sin(r) * 110), y: y + s * (-238 + Math.cos(r) * 110) };
};
const arc = (a: { x: number; y: number }, b: { x: number; y: number }, t: number, h = 120) => ({
  x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) - Math.sin(Math.PI * t) * h,
});

// cast (consistent look)
const FARMER = { robe: UK.sage, robe2: "#5d7a5b", hat: "kasa" as const, hatC: UK.ochre, hair: "topknot" as const, skin: "#e8b890" };
const BAKER = { robe: UK.ochre, robe2: "#c49a52", outfit: "apron" as const, hair: "bun" as const, skin: "#f0c6a0", pants: UK.iron };
const SHOE = { robe: UK.ver, robe2: "#a83a24", outfit: "apron" as const, hair: "short" as const, hat: "band" as const, hatC: UK.indigo, skin: "#e2b088", pants: UK.iron };
const FISHER = { robe: UK.indigo, pattern: "waves" as const, hat: "band" as const, hatC: UK.ver, hair: "short" as const, skin: "#d9a57a" };
const CARP = { robe: "#7a5a3a", robe2: "#5e442c", outfit: "coat" as const, hair: "topknot" as const, skin: "#e8b890", pants: UK.iron };


export const S2Barter: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S2");
  const cBarter = c(4, 4), cWant = c(5, 0), cExch = c(5, 2), cNeed = c(5, 5), cOffer = c(5, 7), cWants = c(5, 12);
  const cFarm = c(6, 0), cTen = c(6, 3), cFarmEnd = lineEnd(6, "S2");
  const cShoe = c(7, 0), cAlready = c(7, 1), cGot = c(7, 4), cShoeEnd = lineEnd(7, "S2");
  const cAnd = c(8, 0), cProb = c(8, 3), cFind = c(8, 4), cExact = c(8, 8);

  const shot = f < cWant ? "A" : f < cNeed ? "B" : f < cFarm ? "C" : f < cShoe ? "D" : f < cAnd - 2 ? "E" : "F";
  const age = shot === "A" ? f : shot === "B" ? f - cWant : shot === "C" ? f - cNeed : shot === "D" ? f - cFarm : shot === "E" ? f - cShoe : f - cAnd;

  // camera per shot (world coords; ground ≈ 1220)
  let z = 1, fx = 1000, fy = 980;
  if (shot === "A") { z = lerp(0.72, 0.84, eio(ramp(f, 0, cWant))); fx = lerp(900, 1150, eio(ramp(f, 0, cWant))); fy = 1000; }
  if (shot === "B") { z = lerp(1.55, 1.65, ramp(age, 0, 60)); fx = 525; fy = 1060; }
  if (shot === "C") { z = lerp(1.15, 1.25, ramp(age, 0, 95)); fx = lerp(1360, 1440, ramp(age, 0, 95)); fy = 1060; }
  if (shot === "D") { z = lerp(1.35, 1.5, ramp(age, 0, 70)); fx = 1390; fy = 1010; }
  if (shot === "E") { z = lerp(1.25, 1.15, ramp(age, 0, 90)); fx = 1560; fy = 1050; }
  if (shot === "F") { z = 0.7; fx = 1300; fy = 980; }
  const tf = cam(z, fx, fy, 540, 880);
  const tfBack = cam(z * 0.85, fx * 0.9 + 100, fy, 540, 880); // parallax for distant layers

  // characters' world positions
  const swapT = eio(ramp(f, cExch, cExch + 22));
  const farmerX = shot === "B" ? 650 : shot === "C" ? lerp(1120, 1300, eio(ramp(age, 20, 80))) : 1300;
  const farmerWalk = shot === "C" && age > 20 && age < 80 ? f * 0.3 : undefined;
  const potatoK = shot === "D" || shot === "E" ? clamp((f - cTen) / (cFarmEnd - cTen)) : 0;
  const pileK = clamp((f - cAlready) / 18);
  const shrug = f >= cGot && f < cShoeEnd + 6 ? ease(ramp(f, cGot, cGot + 6)) : 0;
  const farmTalk = f >= cFarm && f < cFarmEnd;
  const shoeTalk = f >= cShoe && f < cShoeEnd;

  const bg = (
    <g>
      <rect x={0} y={0} width={1080} height={1150} fill="url(#uk-sky)" />
      <rect x={0} y={0} width={1080} height={1150} fill="url(#uk-dusk)" opacity={0.35} />
      <circle cx={1700} cy={330} r={90} fill={UK.ver} />
      <g transform={tfBack}>
        <Mountain x={1100} y={860} w={1700} h={560} />
        {UK_MIST.slice(0, 2).map((d, i) => <path key={i} d={d} fill={UK.cream} transform={`translate(${200 + i * 900 + Math.sin(f * 0.02 + i) * 30} ${280})`} stroke={UK.sumi} strokeWidth={2} />)}
      </g>
    </g>
  );

  // walkers in the market (background crowd), moving with the camera
  const crowd = Array.from({ length: 9 }, (_, i) => {
    const dir = i % 2 ? 1 : -1;
    const x = ((i * 330 + f * 1.6 * dir) % 2600 + 2600) % 2600 - 200;
    const robes = [UK.indigo, UK.rose, UK.sage, UK.tan, UK.ver, "#5a2a4a"];
    return <Person key={i} x={x} y={945} s={0.42} flip={dir < 0} robe={robes[i % robes.length]} hair={i % 3 ? "short" : "bun"} hat={i % 4 === 0 ? "kasa" : "none"} walk={f * 0.3 + i} face="calm" />;
  });

  const world = (
    <g>
      <Rooftops y={860} seed={4} c={UK.iron} n={9} />
      <Rooftops y={900} seed={9} c={UK.indigo} n={8} s={0.8} />
      {/* ground */}
      <rect x={-600} y={930} width={3800} height={1600} fill="#dcc79c" stroke={UK.sumi} strokeWidth={3} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-600 + i * 330},${1000 + (i % 3) * 120} q40,-8 80,0`} fill="none" stroke={UK.sumi} strokeWidth={2} opacity={0.5} />)}
      {crowd}
      {[200, 760, 1260, 1900].map((x, i) => <Banner key={x} x={x} y={640} c={[UK.indigo, UK.ver, UK.sage, UK.indigo][i]} sway={Math.sin(f * 0.06 + i) * 4} glyph={["市", "米", "靴", "魚"][i]} />)}
      {/* stalls */}
      <Stall x={380} y={1040} w={320} c={UK.ochre} sign="BREAD">
        {[-90, -30, 30, 90].map((px) => <g key={px} transform={`translate(${px} -16)`}><Bread s={0.8} /></g>)}
      </Stall>
      <Stall x={820} y={1040} w={300} c={UK.sage} sign="GREENS">
        {[-100, -55, -10, 35, 80].map((px, i) => <circle key={px} cx={px} cy={-14} r={18} fill={i % 2 ? UK.sage : "#8aa878"} stroke={UK.sumi} strokeWidth={2.6} />)}
      </Stall>
      <Stall x={1500} y={1040} w={360} c={UK.ver} sign="SHOES">
        {[-120, -40, 40, 120].map((px) => <g key={px} transform={`translate(${px} -6)`}><Shoes s={0.7} /></g>)}
        {potatoK > 0 ? Array.from({ length: 10 }, (_, i) => {
          const k = clamp(potatoK * 10 - i);
          return k > 0 ? <g key={i} transform={`translate(${-150 + (i % 5) * 36} ${-60 - Math.floor(i / 5) * 26 - (1 - k) * 50})`} opacity={k}><Potato s={1.1} /></g> : null;
        }) : null}
      </Stall>
      <Stall x={2050} y={1040} w={300} c={UK.indigo} sign="FISH">
        {[-80, 0, 80].map((px) => <g key={px} transform={`translate(${px} -14)`}><Fish s={0.9} /></g>)}
      </Stall>
      {/* the shoemaker's own mountain of potatoes, behind his stall */}
      <PotatoPile x={1720} y={1010} k={pileK} n={46} />
      {pileK > 0.5 ? <g transform="translate(1720 860)"><rect x={-70} y={-28} width={140} height={44} fill={UK.cream} stroke={UK.sumi} strokeWidth={3} /><text x={0} y={4} textAnchor="middle" fontFamily="Gloock" fontSize={24} fill={UK.sumi}>MY POTATOES</text></g> : null}
      {f >= cNeed ? <Person {...CARP} x={lerp(1700, 1180, ramp(f, cNeed, cAnd))} y={1150} s={0.82} flip walk={f * 0.26} holdL={<g transform="translate(0 -40)"><Chair s={0.7} /></g>} armL={150} face="calm" /> : null}
      {/* baker */}
      <Person {...BAKER} x={400} y={1230} s={1} face={swapT > 0.6 ? "smile" : "calm"}
        armR={lerp(20, 70, ease(ramp(f, cExch - 8, cExch)))} holdR={swapT === 0 ? <Bread s={0.9} /> : undefined} holdL={swapT >= 1 ? <g transform="translate(0 10)"><Basket s={0.7} /></g> : undefined} armL={swapT >= 1 ? 25 : 12} t={f} />
      {/* shoemaker */}
      <Person {...SHOE} x={1520} y={1230} s={1.05} talk={shoeTalk} t={f}
        face={shoeTalk ? (shrug > 0 ? "laugh" : "talk") : shot === "C" && f > cOffer ? "think" : f > cTen && f < cShoe ? "shock" : "calm"}
        armR={shrug > 0 ? lerp(100, 75, shrug) : f >= cAlready && f < cGot ? 125 : 15} armL={shrug > 0 ? 75 * shrug : 15}
        holdL={shot === "C" ? <Shoes s={0.6} /> : undefined} />
      {/* farmer */}
      <Person {...FARMER} x={farmerX} y={1235} s={1} walk={farmerWalk} talk={farmTalk} t={f}
        face={farmTalk ? "talk" : f >= cAlready && f < cAnd ? "shock" : swapT > 0.6 && shot === "B" ? "smile" : "calm"}
        armL={shot === "B" ? lerp(20, 70, ease(ramp(f, cExch - 8, cExch))) : farmTalk ? 60 + Math.sin(f * 0.4) * 15 : 15}
        holdL={shot === "B" && swapT === 0 ? <g transform="translate(0 10)"><Basket s={0.7} /></g> : undefined}
        holdR={shot === "B" && swapT >= 1 ? <Bread s={0.9} /> : farmTalk ? <Potato s={1.2} /> : undefined}
        armR={farmTalk ? 40 : 12} />
      {/* items flying in the swap */}
      {shot === "B" && swapT > 0 && swapT < 1 ? (
        <g>
          {(() => {
            const a = hand(400, 1230, 1, 1, 70), b = hand(650, 1235, 1, -1, 70);
            const p1 = arc(a, b, swapT), p2 = arc(b, a, swapT, 160);
            return (<><g transform={`translate(${p1.x} ${p1.y}) rotate(${swapT * 360})`}><Bread s={0.9} /></g><g transform={`translate(${p2.x} ${p2.y})`}><Basket s={0.7} /></g></>);
          })()}
        </g>
      ) : null}
      {/* fisherman and carpenter crossing (shot C onwards) */}
      <Person {...FISHER} x={lerp(2300, 1850, ramp(f, cNeed, cFarm))} y={1250} s={0.95} flip walk={f * 0.28} holdR={<Fish />} armR={35} face="calm" />
    </g>
  );

  // shot F: the loop of wants that never closes
  const loop = () => {
    const cx = 540, cy = 860, R = 300;
    const nodes = [
      { a: -90, who: "shoe", has: <Shoes s={0.6} />, want: <Fish s={0.8} /> },
      { a: 0, who: "fish", has: <Fish s={0.7} />, want: <Chair s={0.5} /> },
      { a: 90, who: "carp", has: <Chair s={0.45} />, want: <Bread s={0.8} /> },
      { a: 180, who: "farm", has: <Potato s={1.4} />, want: <Shoes s={0.6} /> },
    ];
    const pos = nodes.map((n) => ({ x: cx + Math.cos((n.a * Math.PI) / 180) * R, y: cy + Math.sin((n.a * Math.PI) / 180) * R }));
    const step = (i: number) => clamp((f - (cProb + i * 12)) / 10);
    const cast = [SHOE, FISHER, CARP, FARMER];
    return (
      <g>
        <rect x={60} y={420} width={960} height={880} fill={UK.cream} stroke={UK.sumi} strokeWidth={6} opacity={ease(ramp(age, 0, 8))} />
        <rect x={72} y={432} width={936} height={856} fill="none" stroke={UK.sumi} strokeWidth={2} opacity={ease(ramp(age, 0, 8))} />
        {/* arrows: farmer→shoemaker(shoes) ... */}
        {[3, 0, 1].map((from, k) => {
          const to = (from + 1) % 4;
          const t = step(k);
          if (t <= 0) return null;
          const a = pos[from], b = pos[to];
          const mx = (a.x + b.x) / 2 + (cx - (a.x + b.x) / 2) * -0.45, my = (a.y + b.y) / 2 + (cy - (a.y + b.y) / 2) * -0.45;
          const ex = lerp(a.x, b.x, t), ey = lerp(a.y, b.y, t);
          return <g key={k}><path d={`M${a.x},${a.y} Q${mx},${my} ${ex},${ey}`} fill="none" stroke={UK.indigo} strokeWidth={9} strokeDasharray="22 12" />{t >= 1 ? <circle cx={b.x} cy={b.y} r={12} fill={UK.indigo} /> : null}</g>;
        })}
        {/* the broken last link: carpenter doesn't want potatoes */}
        {step(3) > 0 ? (() => {
          const a = pos[2], b = pos[3], t = step(3);
          const mx = (a.x + b.x) / 2 + 130, my = (a.y + b.y) / 2 + 130;
          return (<g><path d={`M${a.x},${a.y} Q${mx},${my} ${lerp(a.x, (a.x + b.x) / 2 + 60, t)},${lerp(a.y, (a.y + b.y) / 2 + 60, t)}`} fill="none" stroke={UK.ver} strokeWidth={9} strokeDasharray="22 12" />
            {f > cExact ? <g transform={`translate(${(a.x + b.x) / 2 + 70} ${(a.y + b.y) / 2 + 70}) scale(${pop(f - cExact, 10)})`}><path d="M-34,-34 L34,34 M34,-34 L-34,34" stroke={UK.ver} strokeWidth={14} strokeLinecap="round" /></g> : null}</g>);
        })() : null}
        {nodes.map((n, i) => {
          const p = pos[i];
          const k = clamp((age - i * 4) / 8);
          return (
            <g key={i} opacity={k}>
              <Person {...cast[i]} x={p.x} y={p.y + 140} s={0.6} face={f > cExact ? "sad" : "think"} armR={i === 3 ? 40 : 15} holdR={i === 3 ? <Potato s={1.3} /> : undefined} />
              <Thought x={p.x + (i === 1 ? -80 : 100)} y={p.y - 150} k={k * 0.95}>{n.want}</Thought>
            </g>
          );
        })}
        <Kai x={cx} y={cy + 150} s={0.6} face={f > cExact ? "shock" : "think"} armR={150} armL={15} />
        {f > cFind ? [0, 1, 2].map((i) => <text key={i} x={cx + 40 + i * 26} y={cy - 70 - i * 18 + Math.sin(f * 0.3 + i) * 4} fontFamily="Gloock" fontSize={44} fill={UK.ver}>?</text>) : null}
      </g>
    );
  };

  // count-up badge for the ten potatoes
  const count = Math.min(10, Math.floor(potatoK * 10 + 0.0001));
  const fadeIn = 1 - ease(ramp(f, 0, 14));
  const fadeOut = ease(ramp(f, dur - 12, dur));

  return (
    <AbsoluteFill style={{ background: UK.cream }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs><UkiDefs f={f} /></defs>
        {bg}
        <g transform={tf}>{world}</g>
        {/* foreground passers-by for parallax (screen space) */}
        {shot !== "F" ? [0, 1].map((i) => {
          const x = ((f * (i ? -9 : 8) + i * 900) % 2600 + 2600) % 2600 - 400;
          return <Person key={i} x={x} y={2170} s={1.8} flip={!!i} robe={i ? UK.rose : UK.indigo} pattern={i ? "dots" : "stripes"} hair={i ? "bun" : "topknot"} walk={f * 0.25 + i} face="calm" />;
        }) : null}
        {/* Kai, the modern traveller, enters the market in the opening shot */}
        {shot === "A" ? (
          <Kai x={lerp(-80, 230, eio(ramp(f, 4, 50)))} y={1290} s={1.15} walk={f < 50 ? f * 0.3 : undefined}
            face={f < 30 ? "shock" : "smile"} armR={f > 30 ? 60 + Math.sin(f * 0.2) * 10 : 15} />
        ) : null}
        {shot === "D" && count > 0 ? (
          <g transform={`translate(840 520) scale(${pop(f - cTen, 8)})`}>
            <circle r={84} fill={UK.ver} stroke={UK.sumi} strokeWidth={5} />
            <text y={22} textAnchor="middle" fontFamily="Gloock" fontSize={84} fill={UK.cream}>{count}</text>
            <text y={128} textAnchor="middle" fontFamily="Gloock" fontSize={34} fill={UK.sumi}>POTATOES</text>
          </g>
        ) : null}
        {shot === "C" && f > cOffer ? <Thought x={780} y={470} k={pop(f - cOffer, 10) * 0.9}><text y={18} textAnchor="middle" fontFamily="Gloock" fontSize={60} fill={UK.sumi}>?</text></Thought> : null}
        {shot === "F" ? loop() : null}
        {shot === "F" ? <Seal x={940} y={1220} s={0.8} text="物" /> : null}
        {shot === "A" ? <Cartouche x={970} y={330} text="MARKET" k={ease(ramp(f, 6, 26))} /> : null}
        <UkiPrint />
        <MistWipe k={Math.max(fadeIn, fadeOut)} />
      </svg>
      <Title text="NO MONEY? BARTER!" f={f} from={cBarter - 4} to={cWant - 6} look="uki" y={200} size={76} />
      <Title text="TEN POTATOES?" f={f} from={cTen} to={cShoe - 4} look="uki" y={200} size={76} />
      <Title text="THE BARTER PROBLEM" f={f} from={cAnd} to={dur - 14} look="uki" y={200} size={76} />
    </AbsoluteFill>
  );
};
