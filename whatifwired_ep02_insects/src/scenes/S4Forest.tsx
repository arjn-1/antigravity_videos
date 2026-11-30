import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PaperText, clamp, edge, hash, mixColor, springish } from "../popup/kit";
import { Bat, Bird, Frog, Hedgehog, Leaf, Lizard, Question, Tree } from "../popup/shapes";
import { wcue } from "../timing";

const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number, rr: number) => `${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`;
  const w = 30, tip = a1 + 0.25;
  return `M${p(a0, r - w)} A${r - w},${r - w} 0 0 1 ${p(a1, r - w)} L${p(a1, r - w - 26)} L${p(tip, r)} L${p(a1, r + w + 26)} L${p(a1, r + w)} A${r + w},${r + w} 0 0 0 ${p(a0, r + w)} Z`;
};

export const S4Forest: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const fb = Math.floor(f / 2) * 2;
  const c = (l: number, w: number) => wcue(l, w, "S4");
  const cFrogs = c(7, 1), cBats = c(7, 2), cCount = c(7, 4), cDepend = c(7, 7), cFood = c(7, 11);
  const cWithout = c(8, 0), cPop = c(8, 3), cCrash = c(8, 5);
  const cEven = c(9, 0), cNutr = c(9, 3), cSlow = c(9, 6), cDamage = c(9, 8), cEvery = c(9, 10);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };

  const open = Math.min(springish(f + 4, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const decay = interpolate(f, [cEven, cEvery + 20], [0, 1], clamp); // the forest growing sick
  const animalsOut = (i: number) => 1 - interpolate(f, [cEven + 4 + i * 3, cEven + 14 + i * 3], [0, 1], clamp);
  const crash = interpolate(f, [cPop, cCrash + 12], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const sh = f >= cCrash ? Math.exp(-(f - cCrash) / 7) * 14 : 0;
  const sx = (hash(f * 1.7) - 0.5) * sh, sy = (hash(f * 3.1) - 0.5) * sh;

  // camera: tour the animals, push in for the search, pull back for the crash, down to the forest floor, then a big zoom-out
  const zoom = interpolate(f, [0, cBats, cCount, cDepend, cWithout, cEven, cNutr, cDamage, dur], [1.35, 1.35, 1.15, 1.3, 1.1, 1.35, 1.25, 1.2, 0.92], io);
  const camX = interpolate(f, [0, cFrogs, cBats, cCount, cDepend], [140, -80, -110, 0, 0], io);
  const camY = interpolate(f, [0, cFrogs, cBats, cCount, cWithout, cEven, cNutr, cDamage, dur], [380, 80, 400, 200, 240, 40, 160, 180, 260], io);

  const sky = mixColor("#a6dcef", "#c9b89a", decay);
  const ring = springish(f - cNutr + 6);
  const spin = f < cSlow ? f * 0.06 : cSlow * 0.06 + (1 - Math.exp(-(f - cSlow) / 20)) * 1.2;
  const ringGrey = interpolate(f, [cSlow, cDamage], [0, 1], clamp);

  // a flock and a row of frogs: their numbers fall one by one
  const flockLeft = Math.round(interpolate(crash, [0, 1], [9, 2]));
  const frogsLeft = Math.round(interpolate(crash, [0, 1], [6, 1]));
  const popUp = springish(f - cWithout + 4);
  const popOut = 1 - interpolate(f, [cEven + 6, cEven + 16], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${mixColor("#3f6f52", "#5a4a3a", decay)} 0%, ${mixColor("#142a20", "#1c140e", decay)} 75%)` }}>
      <Book open={open} zoom={zoom} x={camX + sx} y={camY + sy} top={150} backFill={sky}
        floorFill={mixColor("#4f8a4a", "#7a5a36", decay)}
        back={<g>
          <rect x={0} y={0} width={1080} height={1100} fill={sky} />
          <path d="M58,1100 V780 C220,730 380,760 540,780 C700,740 860,720 1022,760 V1100 Z" fill={mixColor("#6fae74", "#9a8a5a", decay)} />
        </g>}>
        {/* far and near rows of trees */}
        <Card z={30} shadow={false}>
          {[120, 330, 560, 780, 980].map((x, i) => <Tree key={i} x={x} y={1000} s={0.85} seed={i + 11} dry={decay} />)}
        </Card>
        <Card z={90} rise={springish(f + 2)}>
          {[90, 990].map((x, i) => <Tree key={i} x={x} y={1090} s={1.35} seed={i + 5} dry={decay} bend={decay * (i ? 6 : -6)} />)}
        </Card>
        {/* the insect-eaters */}
        <Card z={170} rise={springish(f + 3) * animalsOut(0)}>
          <Bird x={300 + Math.sin(fb * 0.04) * 40} y={330} s={1.3} flap={fb * 0.5} look={f > cDepend ? Math.sin(f * 0.3) * 25 : 0} />
          {f > cDepend + 4 ? <Question x={330} y={200} s={Math.min(1, springish(f - cDepend - 4))} /> : null}
        </Card>
        <Card z={150} rise={springish(f - cBats + 4) * animalsOut(1)}>
          <Bat x={790 + Math.sin(fb * 0.05) * 30} y={300} s={1.3} flap={fb * 0.6} />
          {f > cDepend + 10 ? <Question x={800} y={180} s={Math.min(1, springish(f - cDepend - 10))} /> : null}
        </Card>
        <Card z={250} rise={springish(f - cFrogs + 4) * animalsOut(2)}>
          <path d="M520,1100 C540,1060 640,1050 720,1060 C800,1050 860,1070 880,1100 Z" fill="#7a5a3a" {...edge} />
          <Frog x={700} y={1065} s={1.25} tongue={interpolate(f, [cFood - 6, cFood, cFood + 6], [0, 1, 0], clamp)} sad={f > cFood + 6 ? 1 : 0} />
          {f > cDepend + 16 ? <Question x={760} y={860} s={Math.min(1, springish(f - cDepend - 16))} /> : null}
        </Card>
        <Card z={270} rise={springish(f - cCount + 2) * animalsOut(3)}>
          <Hedgehog x={250} y={1075} s={1.1} />
          <Lizard x={470} y={1040} s={0.8} />
          <Bird x={900} y={1020} s={0.7} color="#e0a43a" flip look={Math.sin(f * 0.25) * 20} />
        </Card>
        {/* population crash: a flock and a row of frogs thinning out, and a falling graph */}
        <Card z={120} rise={popUp * popOut}>
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i} opacity={i < flockLeft ? 1 : 0}>
              <Bird x={160 + i * 92} y={200 + (i % 2) * 50} s={0.42} flap={fb * 0.5 + i} />
            </g>
          ))}
        </Card>
        <Card z={300} rise={popUp * popOut}>
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i} opacity={i < frogsLeft ? 1 : 0}><Frog x={140 + i * 160} y={1090} s={0.6} sad={crash} /></g>
          ))}
        </Card>
        <Card z={200} rise={springish(f - cPop + 4) * popOut}>
          <g transform="translate(540 560)">
            <rect x={-260} y={-170} width={520} height={330} rx={18} fill={PU.card} stroke={PU.ink} strokeWidth={5} />
            <path d="M-220,120 H230 M-220,120 V-140" stroke={PU.ink} strokeWidth={6} />
            {(() => {
              const pts = Array.from({ length: 9 }, (_, i) => {
                const t = i / 8;
                const y = -100 + (t > 0.45 ? Math.pow((t - 0.45) / 0.55, 1.4) * 200 : 0) + Math.sin(i * 2) * 10;
                return [-200 + t * 420, y];
              });
              const n = Math.max(2, Math.ceil(interpolate(f, [cPop, cCrash + 10], [2, 9], clamp)));
              return <polyline points={pts.slice(0, n).map((p) => p.join(",")).join(" ")} fill="none" stroke={PU.red} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />;
            })()}
            {f > cCrash ? (
              <g transform={`translate(190 30) scale(${Math.min(1.1, springish(f - cCrash, 260, 12))})`}>
                <path d="M-34,-60 L34,-60 L34,10 L60,10 L0,80 L-60,10 L-34,10 Z" fill={PU.red} stroke={PU.card} strokeWidth={8} />
              </g>
            ) : null}
          </g>
        </Card>
        {/* nutrient recycling ring — slowing, stopping, going grey */}
        <Card z={180} rise={ring} opacity={1 - interpolate(f, [cEvery + 4, cEvery + 16], [0, 1], clamp)}>
          <g transform={`rotate(${spin * 57.3} 540 560)`}>
            {[0, 1, 2].map((i) => (
              <path key={i} d={arc(540, 560, 190, i * 2.09 + 0.2, i * 2.09 + 1.7)} fill={mixColor([PU.leafL, "#c58a4e", PU.leaf][i], "#9a948a", ringGrey)} {...edge} />
            ))}
          </g>
          <PaperText x={540} y={548} size={52} fill={mixColor(PU.leafD, "#7a746a", ringGrey)}>NUTRIENT</PaperText>
          <PaperText x={540} y={606} size={52} fill={mixColor(PU.leafD, "#7a746a", ringGrey)}>CYCLE</PaperText>
        </Card>
        {/* dead leaves piling up on the forest floor */}
        <Card z={290} rise={1}>
          {Array.from({ length: 30 }, (_, i) => {
            const t0 = cEven + 4 + i * 5;
            const p = interpolate(f, [t0, t0 + 40], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
            if (p <= 0) return null;
            const x0 = 80 + hash(i * 3.1) * 920;
            const restY = 1075 - Math.floor(i / 10) * 18 - hash(i) * 10;
            const y = 200 + (restY - 200) * p;
            const x = x0 + Math.sin(p * 9 + i) * 40 * (1 - p);
            const col = [PU.orange, "#c9702e", "#a8562a", PU.dryGrass][i % 4];
            return <Leaf key={i} x={x} y={y} s={0.75} rot={p * 360 * (i % 2 ? 1 : -1) + i * 20} color={col} />;
          })}
        </Card>
      </Book>
    </AbsoluteFill>
  );
};
