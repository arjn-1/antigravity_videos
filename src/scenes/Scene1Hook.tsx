import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { StickCharacter } from '../components/StickCharacter';

export const Scene1Hook: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dramatic camera zoom toward the golden seed
  const camScale = interpolate(frame, [0, durationInFrames], [0.95, 1.25], { extrapolateRight: 'clamp' });
  const seedZoom = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 12, stiffness: 160 } });

  // Pulsing glow for the seed
  const pulse = 1 + Math.sin(frame * 0.18) * 0.15;
  const rayRotation = frame * 1.5;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `scale(${camScale})`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Title Card */}
      <div
        style={{
          position: 'absolute',
          top: 220,
          textAlign: 'center',
          opacity: interpolate(frame, [0, 15], [0, 1]),
        }}
      >
        <div
          style={{
            fontSize: 78,
            fontWeight: 900,
            color: '#FFFFFF',
            fontFamily: 'Inter Tight, Inter, sans-serif',
            letterSpacing: '0.04em',
            textShadow: '0 0 32px rgba(250, 204, 21, 0.8), 0 4px 12px #000',
          }}
        >
          A FIELD OF <span style={{ color: '#FACC15' }}>GOLD</span>
        </div>
      </div>

      {/* Central Glowing Golden Seed with Majestic Radiance */}
      <div
        style={{
          position: 'relative',
          width: 300,
          height: 300,
          marginTop: -60,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${interpolate(seedZoom, [0, 1], [0.6, 1.45])})`,
        }}
      >
        {/* Sunburst Rays */}
        <svg
          width="420"
          height="420"
          viewBox="0 0 420 420"
          style={{
            position: 'absolute',
            transform: `rotate(${rayRotation}deg)`,
            opacity: 0.65,
          }}
        >
          {Array.from({ length: 16 }).map((_, i) => (
            <line
              key={i}
              x1="210"
              y1="210"
              x2={210 + Math.cos((i * Math.PI) / 8) * 200}
              y2={210 + Math.sin((i * Math.PI) / 8) * 200}
              stroke="#FACC15"
              strokeWidth="4"
              strokeDasharray="12 18"
            />
          ))}
        </svg>

        {/* Outer Aura */}
        <div
          style={{
            position: 'absolute',
            width: 220 * pulse,
            height: 220 * pulse,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(250, 204, 21, 0.6) 0%, rgba(202, 138, 4, 0.2) 60%, transparent 80%)',
            filter: 'blur(16px)',
          }}
        />

        {/* The Golden Seed Vector */}
        <svg width="140" height="180" viewBox="0 0 140 180" style={{ filter: 'drop-shadow(0 0 24px #FACC15)' }}>
          <defs>
            <linearGradient id="seedGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="45%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#A16207" />
            </linearGradient>
          </defs>
          {/* Seed droplet geometry */}
          <path
            d="M 70 20 C 100 70 125 110 120 140 A 50 50 0 1 1 20 140 C 15 110 40 70 70 20 Z"
            fill="url(#seedGrad)"
            stroke="#FEF08A"
            strokeWidth="4"
          />
          {/* Inner golden veins */}
          <path d="M 70 45 Q 60 110 70 160" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.8" />
          <path d="M 66 90 Q 85 105 105 110" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.6" />
        </svg>
      </div>

      {/* Amazed Stick Figure Observer looking at the seed */}
      <div
        style={{
          position: 'absolute',
          bottom: 460,
          left: 140,
          transform: 'rotate(-6deg)',
        }}
      >
        <StickCharacter
          type="courtier"
          emotion="amazed"
          armPosition="hands_raised"
          facing="right"
          scale={1.05}
        />
      </div>
    </div>
  );
};
