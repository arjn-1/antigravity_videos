// S2 — Your body becomes a weightlifter's nightmare (Crayon Book).
// Sam sinks into his mattress; a scale shows MASS stays 70 kg while the WEIGHT he feels is 210 kg
// (three 70 kg blocks stacking up); he climbs stairs painfully slowly; a backpack slams to the floor;
// finally he lies flat on the floor reaching up: "Someone… please… help me stand!"
import React from "react";
import { C, CText, INK, Ink, Kid, Oval, Page, Rect, SKINS, Shape, Stroke, Title, WaxFill, Wipe, arc, polyP, prog, rectP, springish, useBoil } from "../crayon/kit";
import { Pt } from "../crayon/core";
import { wcue } from "../timing";

const SAM = { skin: SKINS[0], hair: "#3a2414", shirt: C.orange, pants: C.blue, hairStyle: "short" as const };
type Mood = "happy" | "sad" | "wow" | "neutral" | "think" | "worried";
const Sam: React.FC<{ x: number; y: number; s?: number; mood?: Mood; aL?: number; aR?: number; blink?: boolean; rot?: number; sit?: boolean; seed?: number }> = ({ x, y, s = 1, mood = "worried", aL = 15, aR = 15, blink, rot = 0, sit, seed = 301 }) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <Kid x={x} y={y} s={s} adult skin={SAM.skin} hair={SAM.hair} shirt={SAM.shirt} pants={SAM.pants} hairStyle={SAM.hairStyle} mood={mood} aL={aL} aR={aR} blink={blink} sit={sit} seed={seed} />
  </g>
);

// sweat drop
const Sweat: React.FC<{ x: number; y: number; f: number; off?: number; s?: number }> = ({ x, y, f, off = 0, s = 1 }) => {
  const t = ((f + off) % 24) / 24;
  return <g opacity={1 - t} transform={`translate(${x + t * 14 * s} ${y + t * 60 * s}) scale(${s})`}><Shape pts={[...arc(0, 0, 11, 0, 180, 8), { x: 0, y: -26 }, { x: 11, y: 0 }]} c={C.sky} ink={5} seed={9} gap={6} w={7} /></g>;
};
// strain lines around a point
const Strain: React.FC<{ x: number; y: number; r: number; f: number }> = ({ x, y, r, f }) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => {
      const a = -Math.PI * (0.15 + i * 0.17), j = (Math.floor(f / 3) % 2) * 8;
      return <Ink key={i} pts={[{ x: x + Math.cos(a) * (r + j), y: y + Math.sin(a) * (r + j) }, { x: x + Math.cos(a) * (r + 40 + j), y: y + Math.sin(a) * (r + 40 + j) }]} w={7} seed={40 + i} />;
    })}
  </g>
);
// a puff of dust when something heavy lands
const Dust: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => {
  if (k <= 0 || k >= 1) return null;
  return (
    <g opacity={1 - k}>
      {[-1, 1].map((d) => [0, 1].map((j) => <Oval key={`${d}${j}`} cx={x + d * (40 + k * 120 + j * 40) * s} cy={y - 18 - j * 14} rx={(26 + k * 30) * s} ry={(16 + k * 16) * s} c={C.cream} ink={5} seed={60 + j + (d > 0 ? 3 : 0)} gap={8} w={8} />))}
    </g>
  );
};
// a 70 kg block
const Block: React.FC<{ x: number; y: number; c: string; seed: number }> = ({ x, y, c, seed }) => (
  <g>
    <Rect x={x - 95} y={y - 90} w={190} h={90} r={10} c={c} seed={seed} />
    <text x={x} y={y - 30} textAnchor="middle" fontFamily="Lilita One" fontSize={50} fill={INK}>70 KG</text>
  </g>
);

export const S2Body: React.FC<{ dur: number }> = ({ dur }) => {
  const { f } = useBoil();
  const c = (l: number, w: number) => wcue(l, w, "S2");
  const cSev = c(4, 1), cMass = c(4, 4), cWeight = c(4, 8), cTwo = c(4, 12), cKilos = c(4, 16);
  const cWalk = c(5, 0), cStand = c(5, 3), cExh = c(5, 6), cSome = c(6, 0), cHelp = c(6, 2);
  const B = cMass - 2, Cc = cWalk - 4, D = cExh - 6, E = cSome - 6;
  const shot = f < B ? "bed" : f < Cc ? "scale" : f < D ? "stairs" : f < E ? "bag" : "floor";
  const shake = (amt: number, t0: number) => (f > t0 && f < t0 + 8 ? Math.sin(f * 3.3) * amt * (1 - (f - t0) / 8) : 0);

  return (
    <Page bg="#fffaf0">
      {shot === "bed" ? <><BedShot f={f} cSev={cSev} /><Title f={f} inAt={cSev - 2} y={260} size={120} c={C.yellow} text="70 KG PERSON" rot={-3} /></> : null}
      {shot === "scale" ? <ScaleShot f={f} t0={B} cWeight={cWeight} cTwo={cTwo} cKilos={cKilos} shake={shake} /> : null}
      {shot === "stairs" ? <><StairsShot f={f} t0={Cc} cStand={cStand} />
        <Title f={f} inAt={Cc + 4} outAt={cStand - 4} y={250} size={90} c={C.orange} text="SO... SLOW..." rot={-3} />
        <Title f={f} inAt={cStand} y={250} size={100} c={C.red} text="EXHAUSTING!" rot={2} /></> : null}
      {shot === "bag" ? <BagShot f={f} t0={D} shake={shake} /> : null}
      {shot === "floor" ? <><FloorShot f={f} t0={E} cHelp={cHelp} /><Title f={f} inAt={cHelp - 2} y={280} size={120} c={C.yellow} text="HELP!" rot={-4} /></> : null}
      <Wipe f={f} dur={dur} c={C.orange} />
    </Page>
  );
};

// A — Sam can't get out of bed: the mattress sags, the frame bows.
const BedShot: React.FC<{ f: number; cSev: number }> = ({ f, cSev }) => {
  const sag = 40 + 30 * Math.sin(Math.min(1, f / 30) * Math.PI * 0.5) + Math.sin(f * 0.4) * 4;
  const lift = Math.max(0, Math.sin(f * 0.18)) * 10;
  const z = 1.22 + f * 0.002;
  const mattress: Pt[] = [{ x: 140, y: 920 }, { x: 330, y: 920 + sag * 0.6 }, { x: 540, y: 920 + sag }, { x: 750, y: 920 + sag * 0.6 }, { x: 940, y: 920 }, { x: 940, y: 1010 }, { x: 140, y: 1010 }, { x: 140, y: 920 }];
  return (
    <g transform={`translate(540 880) scale(${z}) translate(-470 -900)`}>
      <WaxFill pts={rectP(-400, -400, 1900, 1500)} c={C.cream} gap={40} ang={14} w={30} bg seed={201} />
      <Rect x={160} y={360} w={260} h={220} r={8} c={C.sky} seed={202} />
      <Ink pts={[{ x: 290, y: 360 }, { x: 290, y: 580 }]} w={8} seed={203} />
      <WaxFill pts={rectP(-400, 1060, 1900, 900)} c={C.brown} gap={34} ang={10} w={26} bg seed={204} />
      {/* bed frame bowing under the load */}
      <Shape pts={[{ x: 110, y: 1000 }, { x: 540, y: 1010 + sag * 0.35 }, { x: 970, y: 1000 }, { x: 970, y: 1060 }, { x: 540, y: 1070 + sag * 0.35 }, { x: 110, y: 1060 }, { x: 110, y: 1000 }]} c={C.purple} seed={205} />
      <Rect x={110} y={820} w={40} h={300} r={6} c={C.purple} seed={206} />
      <Rect x={930} y={880} w={40} h={240} r={6} c={C.purple} seed={207} />
      <Shape pts={mattress} c={C.white} seed={208} />
      <Rect x={160} y={860 - 10} w={150} h={70} r={30} c={C.yellow} seed={209} />
      {/* Sam lying, straining to sit up */}
      <g transform={`rotate(${-80 + lift} 330 ${930 + sag * 0.6})`}>
        <Sam x={330} y={930 + sag * 0.6} s={0.72} mood="worried" aL={20} aR={95 + lift * 2} />
      </g>
      <WaxFill pts={[{ x: 380, y: 940 + sag * 0.7 }, { x: 900, y: 930 + sag * 0.6 }, { x: 900, y: 1000 }, { x: 380, y: 1000 }, { x: 380, y: 940 + sag * 0.7 }]} c={C.teal} gap={16} w={14} seed={210} />
      <Ink pts={[{ x: 380, y: 940 + sag * 0.7 }, { x: 640, y: 930 + sag * 0.9 }, { x: 900, y: 930 + sag * 0.6 }]} w={10} seed={211} />
      <Strain x={260} y={760} r={70} f={f} />
      <Sweat x={250} y={700} f={f} /><Sweat x={300} y={690} f={f} off={11} />
      {/* creak marks under the bed */}
      {[0, 1].map((i) => <Ink key={i} pts={[{ x: 470 + i * 140, y: 1100 }, { x: 490 + i * 140, y: 1125 }, { x: 475 + i * 140, y: 1145 }]} w={6} seed={212 + i} />)}
      </g>
  );
};

// B — mass vs weight: the label stays "MASS 70 KG"; the scale needle and three blocks show 210 kg weight.
const ScaleShot: React.FC<{ f: number; t0: number; cWeight: number; cTwo: number; cKilos: number; shake: (a: number, t: number) => number }> = ({ f, t0, cWeight, cTwo, cKilos, shake }) => {
  const age = f - t0;
  const blocks = [cWeight + 4, cTwo - 4, cTwo + 10];
  const landed = blocks.filter((b) => f >= b + 6).length;
  const needle = -70 + Math.min(1, landed / 3 + prog(f, cTwo, 30) * 0.0) * 140 + Math.sin(f * 0.9) * (landed ? 4 : 0);
  const sh = blocks.reduce((a, b) => a + shake(10, b + 6), 0);
  const z = 1 + age * 0.0006;
  const kneeBend = landed * 6;
  return (
    <g transform={`translate(${540 + sh} 900) scale(${z}) translate(-540 -900)`}>
      <WaxFill pts={rectP(-100, -100, 1280, 2100)} c={C.lime} gap={40} ang={14} w={30} bg seed={220} />
      <WaxFill pts={rectP(-40, 1160, 1160, 800)} c={C.grey} gap={34} ang={10} w={26} bg seed={221} />
      {/* MASS tag (left): never changes */}
      <g transform={`translate(0 ${(1 - Math.min(1, springish(age - 2, 150, 12))) * -300})`}>
        <Rect x={70} y={430} w={330} h={170} r={20} c={C.white} seed={222} />
        <text x={235} y={495} textAnchor="middle" fontFamily="Lilita One" fontSize={44} fill={INK}>MASS</text>
        <text x={235} y={570} textAnchor="middle" fontFamily="Lilita One" fontSize={72} fill={C.blue} stroke={INK} strokeWidth={3}>70 KG</text>
        {f > cWeight ? <g transform="translate(360 440)"><Oval cx={0} cy={0} rx={34} c={C.grass} ink={7} seed={223} gap={8} /><Ink pts={[{ x: -14, y: 0 }, { x: -3, y: 12 }, { x: 16, y: -12 }]} w={7} seed={224} /></g> : null}
      </g>
      {/* WEIGHT tag (right) */}
      {f > cWeight - 2 ? (
        <g transform={`translate(0 ${(1 - Math.min(1, springish(f - cWeight + 2, 150, 12))) * -300})`}>
          <Rect x={640} y={430} w={370} h={170} r={20} c={C.yellow} seed={225} />
          <text x={825} y={495} textAnchor="middle" fontFamily="Lilita One" fontSize={38} fill={INK}>WEIGHT FEELS LIKE</text>
          <text x={825} y={572} textAnchor="middle" fontFamily="Lilita One" fontSize={74} fill={C.red} stroke={INK} strokeWidth={3}>{Math.max(70, landed * 70)} KG</text>
        </g>
      ) : null}
      {/* bathroom scale with Sam on it */}
      <Rect x={250} y={1110} w={300} h={70} r={20} c={C.white} seed={226} />
      <g transform="translate(400 1145)">
        <Oval cx={0} cy={0} rx={26} c={C.cream} ink={6} seed={227} gap={8} />
        <Ink pts={[{ x: 0, y: 0 }, { x: Math.sin((needle * Math.PI) / 180) * 22, y: -Math.cos((needle * Math.PI) / 180) * 22 }]} w={5} c={C.red} seed={228} />
      </g>
      <Sam x={400} y={1112 + kneeBend} s={0.85} mood={landed >= 2 ? "worried" : "wow"} aL={landed ? 150 : 20} aR={landed ? 150 : 20} />
      {landed >= 2 ? <><Sweat x={330} y={640} f={f} /><Sweat x={470} y={650} f={f} off={9} /></> : null}
      {/* three 70 kg blocks stack beside him */}
      {blocks.map((b, i) => {
        if (f < b) return null;
        const k = Math.min(1, (f - b) / 6);
        const yy = 1160 - i * 92;
        return (
          <g key={i}>
            <g transform={`translate(0 ${(1 - k) * -900})`}><Block x={760} y={yy} c={[C.red, C.orange, C.pink][i]} seed={230 + i} /></g>
            <Dust_ x={760} y={yy} k={(f - b - 6) / 14} />
          </g>
        );
      })}
      {landed >= 3 ? (
        <g transform={`translate(930 ${1100 - 92 * 1.5}) scale(${Math.min(1, springish(f - blocks[2] - 6, 160, 10))})`}>
          <CText x={0} y={20} size={80} c={C.yellow} text="×3" rot={-8} />
        </g>
      ) : null}
      {/* the on-screen equation */}
      <Title f={f} inAt={cTwo - 6} y={230} size={100} c={C.orange} text="70 KG → 210 KG" rot={-2} />
      {f > cTwo + 6 ? <Title f={f} inAt={cTwo + 6} y={340} size={62} c={C.white} text="EFFECTIVE WEIGHT" rot={1} /> : null}
      {f < cWeight - 2 ? <Title f={f} inAt={t0 + 2} y={260} size={92} c={C.blue} text="SAME MASS..." rot={-2} /> : null}
    </g>
  );
};
const Dust_ = Dust;

// C — climbing stairs painfully slowly: each step lands with a heavy dust puff.
const StairsShot: React.FC<{ f: number; t0: number; cStand: number }> = ({ f, t0, cStand }) => {
  const age = f - t0;
  const STEP = 26; // frames per step: painfully slow
  const n = Math.floor(age / STEP), ph = (age % STEP) / STEP;
  const lift = ph < 0.6 ? Math.sin((ph / 0.6) * Math.PI) * 22 : 0;
  const x = 230 + n * 120 + ph * 40, y = 1180 - n * 80 - (ph > 0.6 ? 0 : 0);
  const z = 1.12;
  return (
    <g transform={`translate(${540 - (n * 60)} 900) scale(${z}) translate(-540 -900)`}>
      <WaxFill pts={rectP(-200, -40, 1600, 2000)} c={C.sky} gap={40} ang={14} w={30} bg seed={240} />
      {Array.from({ length: 8 }, (_, i) => (
        <Rect key={i} x={170 + i * 120} y={1180 - i * 80} w={130 + (7 - i) * 0} h={80 + i * 80 + 700} r={4} c={i % 2 ? C.yellow : C.orange} seed={241 + i} />
      ))}
      <Sam x={x} y={y - lift * 0.3} s={0.8} mood="worried" aL={30 + lift} aR={60} />
      {/* heavy footstep dust on landing */}
      <Dust x={x} y={y} k={ph < 0.6 ? 1 : (ph - 0.6) / 0.4} s={0.8} />
      <Strain x={x} y={y - 300} r={70} f={f} />
      <Sweat x={x - 50} y={y - 400} f={f} /><Sweat x={x + 40} y={y - 410} f={f} off={8} />
    </g>
  );
};

// D — dropping a backpack: it slams into the floor, cracks spread, "THUD!".
const BagShot: React.FC<{ f: number; t0: number; shake: (a: number, t: number) => number }> = ({ f, t0, shake }) => {
  const age = f - t0;
  const drop = 10;
  const k = Math.min(1, Math.max(0, (age - drop) / 4));
  const by = 760 + k * 380;
  const crack = Math.min(1, Math.max(0, (age - drop - 4) / 10));
  const sh = shake(16, t0 + drop + 4);
  return (
    <g transform={`translate(${540 + sh} 900) scale(${1.1 + age * 0.003}) translate(-540 -900)`}>
      <WaxFill pts={rectP(-40, -40, 1160, 1300)} c={C.cream} gap={40} ang={14} w={30} bg seed={250} />
      <WaxFill pts={rectP(-40, 1180, 1160, 800)} c={C.brown} gap={34} ang={10} w={26} bg seed={251} />
      <Sam x={300} y={1180} s={0.9} mood={age > drop ? "wow" : "worried"} aL={20} aR={age < drop ? 70 : 40} />
      {/* backpack */}
      <g transform={`translate(${age < drop ? 520 : 560} ${by}) rotate(${k * 12})`}>
        <Rect x={-90} y={-140} w={180} h={150} r={30} c={C.red} seed={252} />
        <Rect x={-60} y={-80} w={120} h={60} r={16} c={C.pink} seed={253} />
        <Ink pts={arc(0, -140, 50, 180, 360, 10)} w={12} seed={254} />
      </g>
      {age < drop ? <Strain x={520} y={700} r={60} f={f} /> : null}
      {crack > 0 ? (
        <g>
          {[[-1, -0.3], [1, -0.2], [-0.4, 1], [0.6, 1]].map(([dx, dy], i) => (
            <Ink key={i} pts={[{ x: 560, y: 1185 }, { x: 560 + dx * 90 * crack, y: 1190 + dy * 30 * crack + 20 }, { x: 560 + dx * 200 * crack, y: 1195 + dy * 60 * crack + 10 }]} w={8} seed={255 + i} />
          ))}
          <Dust x={560} y={1185} k={crack * 0.8} />
          <g transform={`translate(780 820) scale(${Math.min(1, springish(age - drop - 4, 200, 10))}) rotate(-8)`}>
            <CText x={0} y={0} size={140} c={C.yellow} text="THUD!" />
          </g>
        </g>
      ) : null}
    </g>
  );
};

// E — flat on the floor, reaching up for help.
const FloorShot: React.FC<{ f: number; t0: number; cHelp: number }> = ({ f, t0, cHelp }) => {
  const age = f - t0;
  const reach = 150 + Math.sin(f * 0.25) * 18 + (f > cHelp ? 12 : 0);
  const z = 1.3 + age * 0.004;
  return (
    <g transform={`translate(540 980) scale(${z}) translate(-480 -960)`}>
      <WaxFill pts={rectP(-300, -300, 1700, 1600)} c={C.pink} gap={40} ang={14} w={30} bg seed={260} />
      <WaxFill pts={rectP(-300, 1080, 1700, 900)} c={C.brown} gap={34} ang={10} w={26} bg seed={261} />
      {/* dent in the floor */}
      <Shape pts={[{ x: 180, y: 1085 }, { x: 540, y: 1135 }, { x: 900, y: 1085 }, { x: 180, y: 1085 }]} c={C.dark} seed={262} ink={8} />
      <g transform="rotate(-88 540 1095)">
        <Sam x={540} y={1095} s={0.95} mood={f > cHelp ? "wow" : "sad"} aL={15} aR={reach - 55} blink={Math.floor(f / 40) % 3 === 2} />
      </g>
      <Sweat x={250} y={940} f={f} /><Sweat x={300} y={960} f={f} off={12} />
      </g>
  );
};
