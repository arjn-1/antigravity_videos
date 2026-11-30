import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, clamp, crackPath, edge, hash, mixColor, springish, wavePath } from "../popup/kit";
import { BrainCoral, Coral, Fish, Seaweed, Shark, Sun, Whale } from "../popup/shapes";
import { wcue } from "../timing";

const FISH = [
  { x: 240, y: 520, c: PU.coralY, st: PU.ink, z: 200, s: 0.9, sp: 1.4 },
  { x: 380, y: 600, c: PU.coralO, st: PU.card, z: 200, s: 0.8, sp: 1.6 },
  { x: 520, y: 470, c: PU.coralP, st: PU.card, z: 230, s: 0.7, sp: 1.2 },
  { x: 720, y: 560, c: PU.turq, st: PU.card, z: 230, s: 0.95, sp: 1.5 },
  { x: 860, y: 680, c: PU.coralY, st: PU.red, z: 200, s: 0.75, sp: 1.3 },
  { x: 160, y: 720, c: PU.coralV, st: PU.card, z: 230, s: 0.7, sp: 1.7 },
  { x: 640, y: 760, c: PU.coralO, st: PU.card, z: 200, s: 0.65, sp: 1.2 },
];

export const S2Seabed: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const fb = Math.floor(f / 2) * 2; // paper puppets move on twos
  const cBillions = wcue(3, 2, "S2");
  const cStranded = wcue(3, 8, "S2");
  const cWhales = wcue(4, 0, "S2");
  const cSharks = wcue(4, 1, "S2");
  const cFish = wcue(4, 2, "S2");
  const cCoral = wcue(4, 4, "S2");
  const cWorld = wcue(5, 1, "S2");
  const cCollapse = wcue(5, 5, "S2");

  const open = Math.min(springish(f + 6, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  // the water level falls from the top of the page to the floor
  const drain = interpolate(f, [cBillions - 4, cStranded - 6], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const level = 150 + drain * 1000;
  const dead = interpolate(f, [cStranded - 10, cStranded + 10], [0, 1], clamp);
  const wilt = interpolate(f, [cStranded, cWorld + 20], [0, 1], clamp);
  const fall = (delay: number) => interpolate(f, [cBillions + 10 + delay, cStranded - 4 + delay], [0, 1], { ...clamp, easing: Easing.bezier(0.5, 0, 0.9, 0.6) });
  const bounce = (delay: number) => {
    const t = f - (cStranded - 4 + delay);
    return t > 0 ? Math.abs(Math.sin(t * 0.45)) * 28 * Math.exp(-t / 7) : 0;
  };
  const collapse = (i: number) => 1 - interpolate(f, [cCollapse - 4 + i * 4, cCollapse + 10 + i * 4], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });

  // camera: start close in the water, pull back as it drains, push to whale, then coral, then wide
  const zoom = interpolate(f, [0, cBillions, cStranded, cWhales, cFish, cWorld, dur], [1.12, 1.08, 1.4, 1.65, 1.55, 1.35, 1.3], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const camX = interpolate(f, [cStranded, cWhales, cSharks + 6, cFish, cCoral, cWorld], [0, 30, -80, 60, -60, 0], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const camY = interpolate(f, [0, cBillions, cStranded, cWhales, cFish, cWorld, dur], [40, -40, -250, -300, -280, -240, -230], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const fz = (from: number, d: number) => from + (300 - from) * fall(d);
  const sh = f >= cCollapse ? Math.exp(-(f - cCollapse) / 8) * 14 : 0;
  const sx = (hash(f * 1.7) - 0.5) * sh, sy = (hash(f * 3.1) - 0.5) * sh;
  const cam = interpolate(drain, [0, 1], [-14, -22]);

  const sky = mixColor("#0f5f8a", "#d9945a", drain);
  const whaleX = interpolate(f, [0, cBillions + 10], [1150, 640], clamp);
  const sharkX = interpolate(f, [0, cBillions + 10], [-180, 330], clamp);

  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${mixColor("#2f6f8f", "#6d4a36", drain)} 0%, ${mixColor("#123047", "#2a1c18", drain)} 75%)`, overflow: "hidden" }}>
      <Book open={open} zoom={zoom} x={camX + sx} y={camY + sy + 100} cam={cam} top={150} backFill={sky}
        floorFill={mixColor(PU.oceanD, PU.sandD, drain)}
        back={
          <g>
            {/* exposed sky behind the water: dusty, hot */}
            <rect x={0} y={0} width={1080} height={1100} fill={mixColor("#f0b46a", "#e8955a", drain)} />
            <Sun cx={800} cy={330} r={90} heat={0.4} spin={f * 0.004} />
            {/* the deep water fill with light rays, falling with the level */}
            <path d={wavePath(0, 1080, level, 14, 260, f * 0.12, 1200)} fill={PU.deep} />
            <g opacity={1 - drain}>
              {[0, 1, 2, 3, 4].map((i) => (
                <path key={i} d={`M${160 + i * 200},${level} L${230 + i * 200},${level} L${120 + i * 210},1100 L${40 + i * 210},1100 Z`} fill="#2b7fae" opacity={0.35} />
              ))}
            </g>
            <path d={wavePath(0, 1080, level + 10, 10, 200, -f * 0.1, level + 60)} fill={PU.oceanL} opacity={0.6} />
          </g>
        }>
        {/* far ridges of the ocean floor, revealed as the water goes */}
        <Card z={30} shadow={false}>
          <path d="M58,1100 V760 C160,700 230,720 300,780 C380,690 470,660 560,740 C650,680 760,640 860,720 C930,690 990,700 1022,720 V1100 Z" fill={mixColor("#0c3550", PU.mudD, drain)} />
          <path d="M58,1100 V860 C190,820 300,850 420,880 C560,820 700,830 820,870 C900,840 980,840 1022,850 V1100 Z" fill={mixColor("#0f4363", PU.mud, drain)} />
        </Card>
        <Card z={60} rise={springish(f + 3)}>
          <path d="M58,1100 V930 C150,890 260,900 360,940 C470,900 600,910 700,950 C800,910 930,910 1022,930 V1100 Z" fill={mixColor("#155173", "#a07650", drain)} {...edge} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${120 + i * 200},990 q30,-18 60,0`} fill="none" stroke={mixColor("#2a6a8c", PU.sand, drain)} strokeWidth={5} strokeDasharray="10 8" />)}
        </Card>
        {/* whale */}
        <Card z={fz(90, 0)} rise={springish(f + 4)}>
          <Whale x={whaleX - fall(0) * 90} y={420 + fall(0) * 500 - bounce(0) + Math.sin(fb * 0.08) * 10 * (1 - drain)} s={0.85} rot={interpolate(dead, [0, 1], [-3, 7])} dead={dead} />
        </Card>
        {/* far water veil */}
        <Card z={120} shadow={false} opacity={1 - interpolate(drain, [0.85, 1], [0, 1], clamp)}>
          <path d={wavePath(58, 1022, level + 40, 16, 180, f * 0.15, 1100)} fill={PU.ocean} opacity={0.32} />
          <path d={wavePath(58, 1022, level + 40, 16, 180, f * 0.15, level + 58)} fill={PU.card} opacity={0.6} />
        </Card>
        {/* shark */}
        <Card z={fz(160, 3) - 8} rise={springish(f)}>
          <Shark x={sharkX} y={640 + fall(3) * 340 - bounce(3)} s={0.8} flip rot={interpolate(dead, [0, 1], [2, -6])} dead={dead} />
        </Card>
        {/* the school of fish */}
        {[200, 230].map((z) => (
          <Card key={z} z={fz(z, 1) + 4 + (z - 200) / 10} rise={springish(f + 2)}>
            {FISH.filter((p) => p.z === z).map((p, i) => {
              const fx = (p.x + fb * p.sp * 2.2 * (1 - drain)) % 1100;
              const k = FISH.indexOf(p);
              const fy = p.y + Math.sin(fb * 0.1 + k) * 18 * (1 - dead) + fall(1 + k * 2) * (1012 - p.y) - bounce(1 + k * 2);
              const flop = dead > 0.5 ? (Math.floor(f / 4 + k) % 3 === 0 ? -18 : 8) * (1 - wilt * 0.6) : 0;
              return <Fish key={i} x={fx} y={fy} s={p.s} color={p.c} stripe={p.st} rot={flop + dead * 80 * (k % 2 ? 1 : -1) * 0.2} dead={dead} />;
            })}
          </Card>
        ))}
        {/* bubbles while there is water */}
        <Card z={215} shadow={false} opacity={1 - drain}>
          {Array.from({ length: 12 }, (_, i) => {
            const y = 1050 - ((f * (2 + (i % 3)) + i * 97) % 700);
            return <circle key={i} cx={120 + i * 80 + Math.sin(f * 0.1 + i) * 10} cy={y} r={6 + (i % 4) * 3} fill="#dff6ff" stroke={PU.card} strokeWidth={3} opacity={y > level ? 0.8 : 0} />;
          })}
        </Card>
        {/* coral reef, back row */}
        <Card z={255} rise={springish(f - 2) * collapse(0)}>
          <Coral x={210} y={1070} s={1.05} color={PU.coralP} seed={3} wilt={wilt} />
          <Seaweed x={110} y={1080} h={360} t={f} seed={2} wilt={wilt} />
          <Coral x={760} y={1070} s={1.2} color={PU.coralV} seed={8} wilt={wilt} />
          <Seaweed x={960} y={1080} h={420} t={f} seed={5} wilt={wilt} />
        </Card>
        {/* coral reef, front row */}
        <Card z={285} rise={springish(f - 5) * collapse(1)}>
          <BrainCoral x={430} y={1080} s={1.1} color={PU.coralO} wilt={wilt} />
          <Coral x={590} y={1078} s={0.85} color={PU.coralY} seed={13} wilt={wilt} />
          <Seaweed x={320} y={1080} h={260} t={f} seed={7} color={PU.leafL} wilt={wilt} />
          <BrainCoral x={900} y={1085} s={0.8} color={PU.coralP} wilt={wilt} />
        </Card>
        {/* sand dunes of the seabed, frontmost */}
        <Card z={320} rise={springish(f - 8)}>
          <path d="M40,1100 V1030 C140,990 240,1010 330,1040 C440,990 560,1000 640,1036 C760,990 900,1000 1040,1030 V1100 Z" fill={mixColor(PU.sand, "#c79a60", drain)} {...edge} />
          <path d="M40,1100 V1060 C160,1040 300,1060 380,1080 C520,1050 700,1060 820,1076 C900,1060 980,1060 1040,1070 V1100 Z" fill={PU.sandD} />
          {drain > 0.6 ? Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={crackPath(90 + i * 140, 1068, 120 * Math.min(1, (f - cStranded) / 30 + 0.2), hash(i) * 0.6 - 0.3, i + 21, 5)} fill="none" stroke="#5a3d22" strokeWidth={5} strokeLinecap="round" />
          )) : null}
          {[150, 470, 880].map((x, i) => <path key={i} d={`M${x - 26},1056 Q${x},1030 ${x + 26},1056 Z`} fill={PU.card} stroke="#d8cfba" strokeWidth={3} />)}
        </Card>
      </Book>
    </AbsoluteFill>
  );
};
