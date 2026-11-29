import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

interface CourtBackgroundProps {
  glowColor?: string;
  showThrone?: boolean;
}

export const CourtBackground: React.FC<CourtBackgroundProps> = ({
  glowColor = '#EAB308',
  showThrone = false,
}) => {
  const frame = useCurrentFrame();
  const flamePulse = 1 + Math.sin(frame * 0.2) * 0.15;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {/* Deep Royal Palace Background Gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 25%, #2A153A 0%, #150921 55%, #07030D 100%)',
        }}
      />

      {/* Mughal Palace Arches Vector */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, opacity: 0.35 }}
      >
        <defs>
          <linearGradient id="pillarGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4A2566" />
            <stop offset="50%" stopColor="#6B3394" />
            <stop offset="100%" stopColor="#37174E" />
          </linearGradient>
        </defs>

        {/* Central Royal Mughal Arch */}
        <path
          d="M 140 1350 L 140 600 Q 140 340 380 250 Q 540 180 700 250 Q 940 340 940 600 L 940 1350"
          fill="none"
          stroke="url(#pillarGrad)"
          strokeWidth="28"
        />
        {/* Inner cusped arch detail */}
        <path
          d="M 220 1350 L 220 660 Q 340 500 540 400 Q 740 500 860 660 L 860 1350"
          fill="none"
          stroke="#EAB308"
          strokeWidth="4"
          strokeDasharray="14 10"
          opacity="0.6"
        />

        {/* Left & Right Palace Pillars */}
        <rect x="80" y="520" width="60" height="850" rx="6" fill="url(#pillarGrad)" />
        <rect x="940" y="520" width="60" height="850" rx="6" fill="url(#pillarGrad)" />
        <circle cx="110" cy="500" r="28" fill="#FACC15" opacity="0.6" />
        <circle cx="970" cy="500" r="28" fill="#FACC15" opacity="0.6" />

        {/* Palace Marble Tile Floor */}
        <line x1="0" y1="1350" x2="1080" y2="1350" stroke="#FACC15" strokeWidth="6" opacity="0.5" />
      </svg>

      {/* Royal Torches / Lanterns */}
      <div style={{ position: 'absolute', top: 480, left: 95, transform: `scale(${flamePulse})` }}>
        <div style={{ width: 30, height: 40, borderRadius: '50% 50% 30% 30%', background: '#F59E0B', filter: 'blur(6px)' }} />
      </div>
      <div style={{ position: 'absolute', top: 480, right: 95, transform: `scale(${flamePulse})` }}>
        <div style={{ width: 30, height: 40, borderRadius: '50% 50% 30% 30%', background: '#F59E0B', filter: 'blur(6px)' }} />
      </div>

      {/* Royal Throne (visible in court scenes) */}
      {showThrone && (
        <svg
          width="440"
          height="480"
          viewBox="0 0 440 480"
          style={{ position: 'absolute', left: 320, top: 920, opacity: 0.95 }}
        >
          {/* Throne Backrest Arch */}
          <path d="M 90 320 L 90 120 Q 220 30 350 120 L 350 320 Z" fill="#7E22CE" stroke="#FACC15" strokeWidth="8" />
          <circle cx="220" cy="95" r="32" fill="#EAB308" stroke="#FACC15" strokeWidth="4" />
          <circle cx="220" cy="95" r="14" fill="#EF4444" />
          {/* Royal Cushion */}
          <rect x="70" y="290" width="300" height="70" rx="18" fill="#DC2626" stroke="#FACC15" strokeWidth="6" />
          {/* Throne Legs & Platform */}
          <rect x="50" y="355" width="340" height="35" rx="8" fill="#EAB308" stroke="#CA8A04" strokeWidth="4" />
          <rect x="80" y="390" width="40" height="75" rx="6" fill="#FACC15" />
          <rect x="320" y="390" width="40" height="75" rx="6" fill="#FACC15" />
        </svg>
      )}

      {/* Floating golden aura/sparkles */}
      {Array.from({ length: 12 }).map((_, i) => {
        const seedX = ((i * 187) % 920) + 80;
        const baseY = (i * 241) % 1800;
        const y = ((baseY - frame * 0.8) % 1920 + 1920) % 1920;
        const alpha = interpolate(Math.sin(frame * 0.08 + i), [-1, 1], [0.15, 0.7]);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: seedX,
              top: y,
              width: 5 + (i % 3) * 2,
              height: 5 + (i % 3) * 2,
              borderRadius: '50%',
              background: glowColor,
              opacity: alpha,
              boxShadow: `0 0 14px ${glowColor}`,
            }}
          />
        );
      })}

      {/* Top documentary safe-margin indicator */}
      <div
        style={{
          position: 'absolute',
          top: 85,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            padding: '8px 24px',
            borderRadius: 99,
            background: 'rgba(234, 179, 8, 0.15)',
            border: '1.5px solid rgba(250, 204, 21, 0.5)',
            color: '#FEF08A',
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          Akbar & Birbal • A Field of Gold
        </div>
      </div>
    </div>
  );
};
