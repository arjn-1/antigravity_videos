// S1 — THE BIG DISCOVERY (0:00–0:10). 7:00 AM alarm; the hero sits up wide awake; the window sky
// races from morning to midnight while the wall clock spins and the phone clock flies forward; he is
// still awake; surprised close-up. Hook text "NO MORE SLEEP?" lands in the first second.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, cam, ramp, Dust } from "../doc/kit";
import { ArchDefs, ModernSkyline, mix } from "../doc/arch";
import { Person, CAST } from "../doc/people";
import { SANS, SERIF } from "../doc/palette";
import { clamp, ease, eio, eout, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

// sky keyframes over "time of day" h (7 → 24)
const SKY: [number, string, string][] = [
  [7, "#5a7ab0", "#f6c08a"], [10, "#4f8fd0", "#bfe0f2"], [14, "#3f86d0", "#cfe6f4"], [18, "#3a4a8a", "#f08a5a"], [20, "#1a2050", "#7a4a7a"], [24, "#060a1c", "#16204a"],
];
const skyAt = (h: number) => {
  let i = 0;
  while (i < SKY.length - 2 && h > SKY[i + 1][0]) i++;
  const [h0, a0, b0] = SKY[i], [h1, a1, b1] = SKY[i + 1];
  const k = clamp((h - h0) / (h1 - h0));
  return [mix(a0, a1, k), mix(b0, b1, k)];
};
const fmt = (h: number) => {
  const hh = Math.floor(h) % 24, mm = Math.floor((h % 1) * 60);
  const ap = hh < 12 ? "AM" : "PM";
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${h12}:${String(mm).padStart(2, "0")} ${ap}`;
};

export const S1Wake: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cImagine = wcue(1, 0, "S1");
  const cEight = wcue(1, 2, "S1");
  const cTired = wcue(1, 10, "S1");
  // time of day: 7:00 for the first second, then a time-lapse to midnight
  const T0 = 34, T1 = cEight + 20;
  const h = lerp(7, 24, eio(ramp(f, T0, T1)));
  const [skyA, skyB] = skyAt(h);
  const night = ramp(h, 18, 23);
  const sitUp = ease(ramp(f, 8, 26));
  const stretch = Math.sin(Math.PI * clamp((f - 30) / 50)) * 0.9;
  const close = eio(ramp(f, cTired - 14, cTired + 18));      // surprised close-up
  const z = lerp(1.0, 1.06, f / dur) + close * 1.05;
  const fx = lerp(540, 430, close), fy = lerp(980, 720, close);
  const alarm = f < 34 && Math.floor(f / 4) % 2 === 0;
  const shake = f < 30 ? Math.sin(f * 2.3) * 4 : 0;
  const hook = pop(f - 10, 12);
  const hookOut = 1 - ease(ramp(f, cImagine - 6, cImagine + 8));
  const clockSpin = (h - 7) * 360; // minute hand turns once per hour
  return (
    <AbsoluteFill style={{ background: "#05070d" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <DocDefs /><ArchDefs />
          <linearGradient id="s1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={skyA} /><stop offset="1" stopColor={skyB} /></linearGradient>
          <radialGradient id="s1lamp" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd9a0" stopOpacity={0.55} /><stop offset="1" stopColor="#ffd9a0" stopOpacity={0} /></radialGradient>
          <linearGradient id="s1wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a3f4a" /><stop offset="1" stopColor="#262a33" /></linearGradient>
        </defs>
        <g transform={cam(z, fx, fy)}>
          {/* wall */}
          <rect x={-400} y={-400} width={1900} height={2800} fill="url(#s1wall)" />
          {/* big window with the city outside */}
          <g>
            <rect x={120} y={260} width={840} height={760} rx={10} fill="url(#s1sky)" />
            {h < 19 ? <circle cx={lerp(260, 900, ramp(h, 7, 19))} cy={lerp(700, 360, Math.sin(Math.PI * ramp(h, 7, 19)))} r={46} fill="#fff4cc" opacity={0.9 * (1 - ramp(h, 17, 19))} /> : null}
            {night > 0 ? <circle cx={820} cy={380} r={34} fill="#e8ecf6" opacity={night} /> : null}
            <clipPath id="s1win"><rect x={120} y={260} width={840} height={760} rx={10} /></clipPath>
            <g clipPath="url(#s1win)">
              <ModernSkyline x={540} y={1020} s={0.75} lit={night} seed={4} haze={0.25 * (1 - night)} />
              {/* traffic light trails in the time-lapse */}
              {f > T0 ? Array.from({ length: 6 }).map((_, i) => (
                <rect key={i} x={((f * (18 + i * 5) + i * 300) % 1200) - 200} y={985 + (i % 3) * 10} width={140} height={4} fill={i % 2 ? "#ff5a4a" : "#fff2c0"} opacity={0.4 + 0.5 * night} />
              )) : null}
            </g>
            <rect x={120} y={260} width={840} height={760} rx={10} fill="none" stroke="#1b1e25" strokeWidth={26} />
            <path d="M540,260 V1020 M120,640 H960" stroke="#1b1e25" strokeWidth={14} />
            {/* light from the window onto the room */}
            <path d={`M120,1020 L960,1020 L1200,1900 L-200,1900 Z`} fill={skyB} opacity={0.12 * (1 - night)} />
          </g>
          {/* wall clock, spinning */}
          <g transform="translate(992 150) scale(0.8)">
            <circle r={78} fill="#f2efe8" stroke="#1b1e25" strokeWidth={8} />
            {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-3} y={-70} width={6} height={14} fill="#1b1e25" transform={`rotate(${i * 30})`} />)}
            <rect x={-4} y={-46} width={8} height={50} rx={4} fill="#1b1e25" transform={`rotate(${(h % 12) * 30})`} />
            <rect x={-3} y={-64} width={6} height={68} rx={3} fill="#c94a3a" transform={`rotate(${clockSpin})`} />
            <circle r={7} fill="#1b1e25" />
          </g>
          {/* lamp glow at night */}
          <circle cx={930} cy={1220} r={300} fill="url(#s1lamp)" opacity={night} />
          {/* bed */}
          <rect x={-60} y={1250} width={1200} height={700} fill="#1e2129" />
          <rect x={20} y={1160} width={1040} height={200} rx={30} fill="#d9dce4" />
          <rect x={60} y={1000} width={230} height={170} rx={40} fill="#f2f3f6" />
          {/* the hero sitting up in bed */}
          <g transform={`translate(${shake} ${lerp(80, 0, sitUp)})`}>
            <Person {...CAST.hero} x={420} y={1680} h={980} mood={close > 0.3 ? "smile" : f < 30 ? "worried" : "smile"} facing={close > 0.3 ? 0 : -0.3}
              aL={10 + 150 * stretch} eL={20 - 10 * stretch} aR={10 + 150 * stretch} eR={20 - 10 * stretch} t={f} />
          </g>
          {/* blanket over the legs */}
          <path d="M-60,1250 Q300,1180 700,1220 Q1000,1250 1140,1220 L1140,1950 L-60,1950 Z" fill="#3f5f8a" />
          <path d="M-60,1250 Q300,1180 700,1220 Q1000,1250 1140,1220" fill="none" stroke="#5a7aa8" strokeWidth={14} />
          {/* nightstand + phone */}
          <rect x={820} y={1210} width={230} height={330} rx={10} fill="#5a3e2a" />
          <circle cx={1000} cy={1150} r={8} fill="#000" opacity={0} />
          <g transform="translate(935 1195) rotate(-8)">
            <rect x={-60} y={-14} width={120} height={22} rx={8} fill="#111" />
            <rect x={-52} y={-11} width={104} height={14} rx={5} fill={alarm ? "#ffd23f" : "#3fe0ff"} opacity={0.9} />
          </g>
        </g>
        {/* phone screen inset: the time flying forward */}
        <g transform={`translate(${790} ${640}) scale(${pop(f - 2, 10) * (1 - close * 0.25)})`} opacity={1 - close * 0.6}>
          <rect x={-170} y={-280} width={340} height={560} rx={42} fill="#0b0d12" stroke="#3a3f4a" strokeWidth={6} />
          <rect x={-150} y={-260} width={300} height={520} rx={30} fill={night > 0.5 ? "#101a3a" : "#26507a"} />
          <text x={0} y={-150} textAnchor="middle" fontFamily={SANS} fontWeight={300} fontSize={30} fill="#dfe8f6">{h < 23.99 ? (h < 12 ? "Good morning" : h < 18 ? "Afternoon" : "Tonight") : "Midnight"}</text>
          <text x={0} y={-40} textAnchor="middle" fontFamily={SANS} fontWeight={300} fontSize={88} fill="#fff">{fmt(Math.min(h, 23.999)).replace(/ (AM|PM)/, "")}</text>
          <text x={0} y={20} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={36} fill="#dfe8f6">{h >= 23.99 ? "12:00 AM" : fmt(h).slice(-2)}</text>
          {f < 34 ? <g opacity={alarm ? 1 : 0.6}><rect x={-120} y={90} width={240} height={90} rx={45} fill="#ffd23f" /><text x={0} y={147} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={34} fill="#111">ALARM</text></g>
            : <g><text x={0} y={130} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={28} fill="#7fe0ff">AWAKE FOR</text>
              <text x={0} y={190} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={56} fill="#fff">{Math.floor(h - 7)}h {String(Math.floor(((h - 7) % 1) * 60)).padStart(2, "0")}m</text></g>}
        </g>
        {/* hook */}
        {hook > 0 && hookOut > 0 ? (
          <g opacity={hookOut} transform={`translate(540 230) scale(${hook})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={SERIF} fontSize={128} fill="#ffffff" stroke="#000" strokeOpacity={0.55} strokeWidth={10} paintOrder="stroke" letterSpacing={2}>NO MORE</text>
            <text x={0} y={130} textAnchor="middle" fontFamily={SERIF} fontSize={150} fill="#7fe0ff" stroke="#000" strokeOpacity={0.55} strokeWidth={10} paintOrder="stroke" letterSpacing={2}>SLEEP?</text>
          </g>
        ) : null}
        {/* +8 HOURS on "eight extra hours" */}
        {f > cEight - 4 ? (
          <g opacity={1 - ramp(f, cTired + 10, cTired + 24)} transform={`translate(540 260) scale(${pop(f - cEight + 4, 12)})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={150} fill="#ffd23f" stroke="#000" strokeOpacity={0.5} strokeWidth={10} paintOrder="stroke">+8 HOURS</text>
            <text x={0} y={70} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={40} letterSpacing={8} fill="#fff" stroke="#000" strokeOpacity={0.5} strokeWidth={6} paintOrder="stroke">EVERY SINGLE DAY</text>
          </g>
        ) : null}
        <Dust f={f} n={30} op={0.25} />
        <FilmLook f={f} grain={0.06} />
        {f < 5 ? <rect width={1080} height={1920} fill="#fff" opacity={0.7 * (1 - f / 5)} /> : null}
        {f > dur - 8 ? <rect width={1080} height={1920} fill="#fff" opacity={0.5 * (f - (dur - 8)) / 8} /> : null}
        {void eout}
      </svg>
    </AbsoluteFill>
  );
};
